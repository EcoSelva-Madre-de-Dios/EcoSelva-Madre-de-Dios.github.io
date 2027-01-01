"""Retorno fijo R07. Python 3.12+ sin dependencias. No extrae ni ejecuta el sitio."""
import argparse
import hashlib
import io
import json
import os
import re
import stat
import tarfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VERSION = '5a0a73ab9a42'
ZIP = '9e3fde334e0c3f594c315ae6de91e32010f97bf3656f916f7c9d3510eb8b0f7e'
MANIFEST = 'eaaaba3d6d06700d476234105614f5fdfedb610938485701d44bef8e3978e8b4'
TAR = '63242cef864fad7e2e4035445b65ee4990fbb3a4ceede4f3804e3854afd6ec35'
REPO = 'EcoSelva-Madre-de-Dios/EcoSelva-Madre-de-Dios.github.io'
OWNER_ID = '337480644'
OWNER = REPO.split('/')[0]
ENV = 'github-pages-retorno-r07'


def require(ok, what):
    if not ok:
        raise ValueError(what)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def pinned(path, expected):
    require(path.is_file() and not path.is_symlink(), 'Falta archivo regular ' + path.name)
    data = path.read_bytes()
    require(digest(data) == expected, 'SHA-256 incorrecto de ' + path.name)
    return data


def inventory(raw):
    rows = {}
    for line in raw.decode('ascii').splitlines():
        require(re.fullmatch(r'[a-f0-9]{64}  [a-zA-Z0-9._/-]+', line), 'Formato del manifiesto')
        name = line[66:]
        require(not set(name.split('/')).intersection(('', '.', '..', '.git', '.github')), 'Ruta no permitida')
        require(name not in rows, 'Nombre repetido')
        rows[name] = line[:64]
    require(len(rows) == len(set(k.lower() for k in rows)) == 147, 'Inventario incompleto o ambiguo')
    require('.nojekyll' in rows and 'index.html' in rows, 'Faltan entradas de Pages')
    return rows


def validate_entries(items, expected):
    data = {}
    for name, regular, read in items:
        require(regular and name in expected and name not in data, 'Entrada inesperada ' + name)
        b = read()
        require(digest(b) == expected[name], 'Contenido distinto ' + name)
        data[name] = b
    require(data.keys() == expected.keys(), 'Faltan archivos')
    return data


def unzip(raw, expected):
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        return validate_entries(((i.filename, stat.S_ISREG(i.external_attr >> 16) and
                                  i.orig_filename == i.filename and not i.is_dir() and not (i.flag_bits & 1),
                                  lambda: archive.read(i)) for i in archive.infolist()), expected)


def approved(root=ROOT):
    stem = root / ('Bosque-' + VERSION)
    expected = inventory(pinned(stem.with_suffix('.sha256'), MANIFEST))
    raw = pinned(stem.with_suffix('.zip'), ZIP)
    return expected, unzip(raw, expected)


def tar_bytes(files):
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode='w', format=tarfile.USTAR_FORMAT) as archive:
        for name, data in sorted(files.items()):
            item = tarfile.TarInfo(name)
            item.mode, item.mtime, item.size = 0o644, 0, len(data)
            archive.addfile(item, io.BytesIO(data))
    return buf.getvalue()


def check_tar(raw, expected):
    with tarfile.open(fileobj=io.BytesIO(raw), mode='r:') as archive:
        return validate_entries(((i.name, i.type == tarfile.REGTYPE and not i.linkname,
                                  lambda: archive.extractfile(i).read()) for i in archive), expected)


def verify(folder, create=False):
    expected, files = approved()
    target = folder / 'artifact.tar'
    if create:
        data = tar_bytes(files)
        require(digest(data) == TAR, 'TAR no reproducible')
        folder.mkdir(exist_ok=False)
        with target.open('xb') as output:
            output.write(data)
    require(not folder.is_symlink() and list(folder.iterdir()) == [target], 'Paquete ajeno o incompleto')
    require(check_tar(pinned(target, TAR), expected) == files, 'El transporte modificó bytes')
    print(json.dumps(dict(version=VERSION, archivos=len(files), bytes=sum(map(len, files.values())),
                          zip=ZIP, manifiesto=MANIFEST, tar=TAR)))


def authorize(ctx, get):
    # Solo después de pasar la protección del entorno. Nunca confía solo en el formulario.
    require(ctx['GITHUB_EVENT_NAME'] == 'workflow_dispatch' and ctx['MODO'] == 'revertir', 'Modo de ensayo')
    require(ctx['GITHUB_REPOSITORY'] == REPO and ctx['GITHUB_REPOSITORY_ID'] == '1403640174', 'Repositorio')
    require(ctx['GITHUB_REF'] == 'refs/heads/main' and ctx['GITHUB_RUN_ATTEMPT'] == '1', 'Referencia o reintento')
    run, commit = ctx['GITHUB_RUN_ID'], ctx['GITHUB_SHA']
    require(run.isdigit() and re.fullmatch('[a-f0-9]{40}', commit), 'Ejecución incompleta')
    require(ctx['CONFIRMACION'] == 'REVERTIR ' + VERSION + ' ' + commit, 'Confirmación incorrecta')
    # La misma cuenta debe solicitar el retorno y aprobarlo después en el entorno.
    require(ctx['GITHUB_REPOSITORY_OWNER_ID'] == OWNER_ID == ctx['GITHUB_ACTOR_ID']
            and ctx['GITHUB_REPOSITORY_OWNER'] == OWNER == ctx['GITHUB_ACTOR']
            and ctx['GITHUB_TRIGGERING_ACTOR'] == OWNER, 'Titular o solicitante incorrecto')
    repository = get('')
    require(str(repository['id']) == ctx['GITHUB_REPOSITORY_ID'] and repository['full_name'] == REPO
            and repository['owner']['type'] == 'User' and repository['owner']['login'] == OWNER
            and str(repository['owner']['id']) == OWNER_ID, 'Ha cambiado la titularidad del repositorio')
    reviews = get('/actions/runs/' + run + '/approvals')
    relevant = [r for r in reviews if any(e['name'] == ENV for e in r['environments'])]
    require(len(relevant) == 1, 'Falta la aprobación del entorno o hay decisiones ambiguas')
    review = relevant[0]
    require(review['state'] == 'approved' and str(review['user']['id']) == OWNER_ID
            and review['user']['login'] == OWNER and review['user']['type'] == 'User'
            and review['comment'] == 'AUTORIZO ' + VERSION + ' ' + run + ' ' + commit,
            'Aprobación no válida para esta ejecución')
    result = get('/actions/runs/' + run + '/artifacts?per_page=100')
    require(result['total_count'] == len(result['artifacts']) == 1, 'Conjunto de artefactos inesperado')
    item = result['artifacts'][0]
    require(item['name'] == 'bosque-' + VERSION + '-' + run and str(item['id']) == ctx['ARCHIVO_ID']
            and not item['expired'] and re.fullmatch('[a-f0-9]{64}', ctx['HUELLA'])
            and item['digest'] == 'sha256:' + ctx['HUELLA'], 'Identidad del transporte')
    require(get('/git/ref/heads/main')['object']['sha'] == commit, 'main ha cambiado')
    print(json.dumps(dict(titular=OWNER_ID, entorno=ENV, version=VERSION, ejecucion=run,
                          commit=commit, artefacto=item['id'], aprobacion=review['state'])))


def github(path):
    from urllib.request import Request, urlopen
    req = Request('https://api.github.com/repos/' + REPO + path, headers={
        'Authorization': 'Bearer ' + os.environ['GH_TOKEN'], 'Accept': 'application/vnd.github+json'})
    with urlopen(req, timeout=20) as res:
        require(res.geturl() == req.full_url, 'Redirección de la API')
        return json.load(res)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('accion', choices=['crear', 'cotejar', 'autorizar'])
    parser.add_argument('directorio', type=Path)
    args = parser.parse_args()
    verify(args.directorio, args.accion == 'crear')
    if args.accion == 'autorizar':
        authorize(os.environ, github)
