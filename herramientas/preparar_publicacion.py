"""Copia solo los archivos utilizados por las páginas al directorio de publicación."""
from pathlib import Path
import shutil
import sys
import re
from hashlib import sha256
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from integridad_r07 import EDICION, preparar_ficha, proteger_worker, publicar_datos
from verificar_sitio import local_path
from verificar_sitio import ROOT, published_files, verify

if __name__ == '__main__':
    if verify():
        sys.exit(1)
    destination = Path(sys.argv[1] if len(sys.argv) > 1 else '_site').resolve()
    if destination == ROOT or destination.is_relative_to(ROOT / '.git'):
        sys.exit('El destino debe ser una carpeta de publicación independiente.')
    if destination.exists() and any(destination.iterdir()):
        sys.exit('Usa una carpeta de publicación vacía para evitar archivos antiguos.')
    files = published_files()
    digest = sha256()
    for source in sorted(files):
        digest.update(str(source.relative_to(ROOT)).encode())
        digest.update(source.read_bytes())
    digest.update((ROOT / 'herramientas/integridad_r07.py').read_bytes())
    version = digest.hexdigest()[:12]
    publicar_datos(ROOT, destination)
    # Generar el trabajador al final para medir los bytes de la copia publicable.
    worker_source = ROOT / 'service-worker.js'
    for source in sorted(files, key=lambda path: path == worker_source):
        target = destination / source.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        if source.relative_to(ROOT).as_posix() in EDICION:
            continue
        if source.suffix == '.html':
            html = source.read_text(encoding='utf-8')
            html = re.sub(r'(<html\b[^>]*)(>)', lambda m: m[1] + ' data-eco-version="' + version + '"' + m[2], html, count=1)

            # El manifiesto debe estar en el documento publicado antes de ejecutar JS,
            # pero no altera las fuentes generadas ni sus comprobaciones de sincronía.
            if not re.search(r'<link\b[^>]*\brel=["\']manifest["\'][^>]*>', html, re.I):
                depth = len(source.relative_to(ROOT).parent.parts)
                manifest = '<link rel="manifest" href="' + ('../' * depth) + 'manifest.json">'
                html = html.replace('</head>', manifest + '\n</head>', 1)

            def version_asset(match):
                reference = match[2]
                asset = local_path(reference, source.parent)
                if asset in files and asset.suffix in ('.css', '.js'):
                    url = urlsplit(reference)
                    query = [(key, value) for key, value in parse_qsl(url.query, keep_blank_values=True) if key != 'v']
                    query.append(('v', version))
                    reference = urlunsplit(url._replace(query=urlencode(query)))
                return match[1] + reference + match[3]

            html = re.sub(r'((?:src|href)=")([^"]+)(")', version_asset, html)
            if source == ROOT / 'fichas/castana.html':
                html = preparar_ficha(html, ROOT, version)
            target.write_text(html, encoding='utf-8', newline='\n')
        elif source == worker_source:
            worker = source.read_text(encoding='utf-8')
            css_digest = sha256((destination / 'assets/eco-portada.css').read_bytes()).hexdigest()
            for name, value in (('SITE_VERSION', version), ('PORTADA_CSS_SHA256', css_digest)):
                placeholder = f'const {name} = null;'
                if worker.count(placeholder) != 1:
                    raise ValueError(f'El worker debe declarar una única constante pendiente para {name}.')
                worker = worker.replace(placeholder, f"const {name} = '{value}';")
            worker = proteger_worker(worker, destination)
            target.write_text(worker, encoding='utf-8', newline='\n')
        else:
            shutil.copy2(source, target)
    (destination / '.nojekyll').touch()
    print(f'Publicación preparada en {destination}. Las copias de recuperación y herramientas permanecen fuera del sitio.')
