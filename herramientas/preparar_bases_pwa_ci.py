"""Reconstruye y verifica las dos bases históricas de la prueba PWA en CI."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import sys
import tarfile
from tempfile import TemporaryDirectory, TemporaryFile


ROOT = Path(__file__).resolve().parents[1]
# Huellas cotejadas contra la copia HTTP y el TAR de Pages, respectivamente.
# Cada manifiesto incluye también el marcador vacío .nojekyll del generador.
RELEASES = {
    'anterior': (
        'c0ad648b1d1235776ac4873161c549df6e3cee79',
        '7f5658f51237',
        125,
        '6d66ca6813ae61dab0f13cfa8f7c400783445aa868219a75c982bb66ca159af1',
    ),
    'piloto': (
        '598206b49b99b8f2f1246550d1069351b6e2b24b',
        '8b34ceea7b71',
        145,
        'd3430c138dcc4416fc6e1de2894d72ba6bc50af71b622251b743ed0398f4fd9b',
    ),
}


def extract_sources(commit, destination):
    # El archivo queda acotado a blobs del commit fijado y usa el filtro
    # de extracción que protege la carpeta de trabajo.
    with TemporaryFile() as archive:
        subprocess.run(
            ['git', '-c', 'core.autocrlf=false', '-c', 'core.eol=lf', 'archive', '--format=tar', commit],
            cwd=ROOT,
            stdout=archive,
            check=True,
        )
        archive.seek(0)
        with tarfile.open(fileobj=archive) as source:
            source.extractall(destination, filter='data')


def build_release(name, spec, output):
    commit, expected_version, expected_count, expected_digest = spec
    target = output / name
    with TemporaryDirectory(prefix=f'fuentes-{name}-', dir=output) as temporary:
        sources = Path(temporary)
        extract_sources(commit, sources)
        subprocess.run(
            [sys.executable, '-B', 'herramientas/actualizar_sitio.py'],
            cwd=sources,
            check=True,
        )
        subprocess.run(
            [sys.executable, '-B', 'herramientas/preparar_publicacion.py', str(target)],
            cwd=sources,
            check=True,
        )

    marker = re.search(
        rb'<html\b[^>]*\bdata-eco-version="([a-f0-9]{12})"',
        (target / 'index.html').read_bytes(),
    )
    version = marker[1].decode('ascii') if marker else None
    if version != expected_version:
        raise ValueError(f'{name}: versión {version!r}, se esperaba {expected_version}.')

    files = sorted(file.relative_to(target).as_posix() for file in target.rglob('*') if file.is_file())
    manifest = ''.join(f'{sha256((target / file).read_bytes()).hexdigest()}  {file}\n' for file in files)
    manifest_bytes = manifest.encode('utf-8')
    digest = sha256(manifest_bytes).hexdigest()
    manifest_name = f'huellas-{name}.sha256'
    (output / manifest_name).write_bytes(manifest_bytes)
    if len(files) != expected_count or digest != expected_digest:
        raise ValueError(f'{name}: no coincide el manifiesto histórico ({len(files)} archivos, SHA-256 {digest}).')

    tree = subprocess.check_output(
        ['git', 'rev-parse', f'{commit}^{{tree}}'],
        cwd=ROOT,
        text=True,
    ).strip()
    print(f'Base PWA verificada: {name}, {version}, {len(files)} archivos, {commit}.')
    return {
        'commit': commit,
        'arbol_git': tree,
        'version': version,
        'archivos': len(files),
        'huellas': manifest_name,
        'sha256_manifiesto': digest,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destino', type=Path, help='Directorio nuevo para las dos bases de prueba.')
    output = parser.parse_args().destino.resolve()
    output.mkdir(parents=True)
    releases = {name: build_release(name, spec, output) for name, spec in RELEASES.items()}
    (output / 'procedencia-bases.json').write_text(
        json.dumps(releases, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
        newline='\n',
    )


if __name__ == '__main__':
    main()
