"""Verifica e inventaría el artefacto creado por GitHub Actions."""

import argparse
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree as ET

from verificar_sitio import ORIGIN, PAGES, ROOT, Page, published_files


PILOTO = '598206b49b99b8f2f1246550d1069351b6e2b24b'
CATALOGOS = ('datos/fuentes.json', 'datos/biblioteca/documentos.json')


class PaginaPublicada(Page):
    def __init__(self, contenido):
        super().__init__()
        self.version = None
        self.feed(contenido.decode('utf-8'))
        self.close()

    def handle_starttag(self, tag, attributes):
        super().handle_starttag(tag, attributes)
        if tag == 'html':
            self.version = dict(attributes).get('data-eco-version')


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def huella(contenido):
    return sha256(contenido).hexdigest()


def normalizar_finales(contenido):
    return contenido.replace(b'\r\n', b'\n')


def inventario_publicable(artefacto):
    contenido = {}
    for ruta in sorted(artefacto.rglob('*')):
        if ruta.is_symlink():
            raise ValueError(f'Enlace simbólico en el artefacto: {ruta}')
        if ruta.is_file():
            contenido[ruta.relative_to(artefacto).as_posix()] = ruta.read_bytes()

    previstas = {ruta.relative_to(ROOT).as_posix() for ruta in published_files()} | {'.nojekyll'}
    if set(contenido) != previstas:
        faltan = sorted(previstas - contenido.keys())
        sobran = sorted(contenido.keys() - previstas)
        raise ValueError(f'Inventario publicable distinto. Faltan {faltan}. Sobran {sobran}.')
    if len(contenido) != 145 or contenido['.nojekyll']:
        raise ValueError('Se esperan 145 archivos y el marcador .nojekyll vacío.')
    return contenido


def verificar_paginas(contenido):
    ubicaciones = ET.fromstring(contenido['sitemap.xml']).findall('.//{*}loc')
    esperadas = {ORIGIN + ('/' if ruta == 'index.html' else '/' + ruta) for ruta in PAGES}
    if len(ubicaciones) != 15 or {ubicacion.text for ubicacion in ubicaciones} != esperadas:
        raise ValueError('El sitemap debe conservar las 15 rutas principales.')

    paginas = {ruta: PaginaPublicada(contenido[ruta]) for ruta in PAGES}
    version = paginas['index.html'].version
    if not re.fullmatch(r'[0-9a-f]{12}', version or ''):
        raise ValueError('Falta un identificador de compilación válido en index.html.')
    versiones_worker = re.findall(
        rb"^const SITE_VERSION = '([0-9a-f]{12})';$", contenido['service-worker.js'], re.MULTILINE
    )
    if versiones_worker != [version.encode('ascii')]:
        raise ValueError('La versión del service worker difiere de la portada.')

    identificadores = {}
    for ruta, pagina in paginas.items():
        if pagina.version != version:
            raise ValueError(f'El marcador de compilación es distinto en {ruta}.')
        referencia = PaginaPublicada(git('show', f'{PILOTO}:{ruta}'))
        if sorted(pagina.ids) != sorted(referencia.ids):
            raise ValueError(f'Cambió el conjunto de identificadores de {ruta}.')
        identificadores[ruta] = len(pagina.ids)
    if sum(identificadores.values()) != 837:
        raise ValueError('Las 15 rutas deben conservar los 837 identificadores del piloto.')
    return version, identificadores


def verificar_datos(contenido):
    rutas = git('ls-tree', '-rz', '--name-only', PILOTO, '--', 'datos/', 'images/mapas/')
    fuentes = rutas.decode('utf-8').rstrip('\0').split('\0')
    if len(fuentes) != 48:
        raise ValueError('El inventario histórico debe contener 48 insumos científicos y cartográficos.')
    if git('diff', '--name-only', PILOTO, 'HEAD', '--', 'datos/', 'images/mapas/'):
        raise ValueError('El checkout modifica los insumos científicos o cartográficos del piloto.')

    insumos = {}
    for ruta in fuentes:
        anterior = git('show', f'{PILOTO}:{ruta}')
        if normalizar_finales((ROOT / ruta).read_bytes()) != normalizar_finales(anterior):
            raise ValueError(f'La generación modificó el insumo del piloto {ruta}.')
        publicable = contenido.get(ruta)
        if publicable is not None and normalizar_finales(publicable) != normalizar_finales(anterior):
            raise ValueError(f'La copia publicable modificó el insumo del piloto {ruta}.')
        insumos[ruta] = {
            'sha256_piloto': huella(anterior),
            'sha256_publicable': huella(publicable) if publicable is not None else None,
        }

    copias_publicables = sum(datos['sha256_publicable'] is not None for datos in insumos.values())
    if copias_publicables != 32:
        raise ValueError('El artefacto debe conservar las 32 copias publicables de los insumos.')
    bibliografia = {}
    for ruta in CATALOGOS:
        registros = json.loads(contenido[ruta])['documentos']
        if len(registros) != 78 or len({registro['id'] for registro in registros}) != 78:
            raise ValueError(f'El catálogo {ruta} debe conservar 78 registros con ID único.')
        bibliografia[ruta] = len(registros)
    return insumos, copias_publicables, bibliografia


def generar_inventario(artefacto, salida):
    artefacto = artefacto.resolve()
    salida = salida.resolve()
    if salida.is_relative_to(artefacto):
        raise ValueError('Las evidencias deben quedar fuera del artefacto publicable.')

    contenido = inventario_publicable(artefacto)
    version, identificadores = verificar_paginas(contenido)
    insumos, copias_publicables, bibliografia = verificar_datos(contenido)
    salida.mkdir(parents=True, exist_ok=True)
    tabla = salida / 'huellas-publicable.csv'
    with tabla.open('w', encoding='utf-8', newline='') as archivo:
        writer = csv.writer(archivo, lineterminator='\n')
        writer.writerow(('ruta', 'bytes', 'sha256'))
        for ruta, datos in sorted(contenido.items()):
            writer.writerow((ruta, len(datos), huella(datos)))

    evidencia = {
        'version': version,
        'sha_git': git('rev-parse', 'HEAD').decode('ascii').strip(),
        'arbol': git('rev-parse', 'HEAD^{tree}').decode('ascii').strip(),
        'sha_git_piloto': PILOTO,
        'archivos': len(contenido),
        'sha256_inventario': huella(tabla.read_bytes()),
        'sha256_worker': huella(contenido['service-worker.js']),
        'sha256_manifest': huella(contenido['manifest.json']),
        'rutas': sorted(identificadores),
        'identificadores_por_ruta': identificadores,
        'identificadores': sum(identificadores.values()),
        'bibliografia': bibliografia,
        'copias_publicables': copias_publicables,
        'insumos_cientificos_y_cartograficos': insumos,
    }
    (salida / 'inventario-publicable.json').write_text(
        json.dumps(evidencia, ensure_ascii=False, indent=2) + '\n', encoding='utf-8'
    )
    print(f'Artefacto {version}, {len(contenido)} archivos, 15 rutas y 837 identificadores verificados.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('artefacto', type=Path)
    parser.add_argument('salida', type=Path)
    args = parser.parse_args()
    generar_inventario(args.artefacto, args.salida)
