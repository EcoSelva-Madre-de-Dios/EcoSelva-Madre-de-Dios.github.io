"""Verifica e inventaría el artefacto creado por GitHub Actions."""

import argparse
from base64 import b64encode
from integridad_r07 import EDICION, ruta_publica
import csv
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree as ET

from verificar_sitio import ORIGIN, PAGES, ROOT, Page, published_files


PILOTO = '598206b49b99b8f2f1246550d1069351b6e2b24b'
CATALOGOS = ('datos/fuentes.json', 'datos/biblioteca/documentos.json')

# INI-10-R07. La base histórica sigue siendo el piloto. Las adiciones y
# sustituciones se fijan por nombre y por bytes, nunca por el recuento solo.
BOSQUE = '972080cd1c66a1b4cc26ca4411fb132b93ddb9ed'
# SHA-256 de los 145 nombres del piloto en orden Unicode, cada uno con LF.
RUTAS_PILOTO = 'aac681d663fafa7eb66206f67d66229a98fa043478f07b6f1d842204955a3c43'
FICHA = 'fichas/castana.html'
IDS_R07 = (
    'densidad-alegria', 'doc-alegria', 'doc-anuario-2024', 'doc-anuario-2025',
    'doc-claros', 'doc-jansen', 'doc-plantulas', 'registro-2024', 'registro-2025', 'termino-dap',
)
# Huellas de la entrega aprobada beb0deafcdd9, sin finales de línea variables.
RECURSOS_R07 = {
    'fichas/castana.css': '9aa2c887874d158ce9f5e88323b1ffaaabf36f3b52f7ee5f22b511779d60071b',
    'fichas/castana_calendario_fenologico_v2.png': '041ee4e94d28293a8e61d9b9b95b078c2649ccac8a7eba2853e8defd28b3a6fd',
    'fichas/castana_densidad_alegria_v2.png': 'c0a213e650b08c301b21bc59112d0ed66891dbba3007318131bf05d4b7a9c2b9',
    'fichas/castana_produccion_serfor_2021_2025.png': 'c8f54e5dff605d0b0b22c0c49f61ab3ff50f47c9d4bbb9832928c84c681d22cb',
    'fichas/castana_regeneracion_claro_sotobosque.png': 'a136fc4c8aad5d1d0a4a1596d47341b2e7efe17d52e3e721a98b368ed8659db4',
}
DATOS_R07 = {
    'datos/biblioteca/documentos.json': '848728b1a5288cb29aa07f656d87677b7db534c2994dd08b624161569174ee29',
    'datos/fichas/castana-indicadores.csv': '1cd4ccc0e7e5eb02c5a6160457093f097157589816bc179f9f07661f31e1f01e',
    'datos/fichas/castana.json': 'c443a00925228bdbaf3d7026c515de6c17a3ec853e0267286de316c3c34fc794',
    'datos/fuentes.json': '6c7847b3b65d54e17f279c807b89363221c1648fedcf49e30ab27233d5e5eed9',
}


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
    adicionales = {ruta_publica(ruta) for ruta in EDICION}
    if len(adicionales) != 2 or adicionales & previstas:
        raise ValueError('R07 exige dos direcciones exclusivas para la edición actual.')
    previstas |= adicionales
    if set(contenido) != previstas:
        faltan = sorted(previstas - contenido.keys())
        sobran = sorted(contenido.keys() - previstas)
        raise ValueError(f'Inventario publicable distinto. Faltan {faltan}. Sobran {sobran}.')
    anteriores = sorted(contenido.keys() - RECURSOS_R07.keys() - adicionales)
    if len(anteriores) != 145 or huella(('\n'.join(anteriores) + '\n').encode()) != RUTAS_PILOTO:
        raise ValueError('Deben conservarse exactamente las 145 rutas del piloto.')
    if len(contenido) != 152 or contenido['.nojekyll']:
        raise ValueError('Se esperan 152 archivos y el marcador .nojekyll vacío.')
    for ruta, esperada in RECURSOS_R07.items():
        origen = ROOT / ruta
        if (origen.is_symlink() or huella(origen.read_bytes()) != esperada
                or huella(contenido[ruta]) != esperada):
            raise ValueError(f'Recurso de R07 distinto del aprobado: {ruta}.')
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
        esperados = referencia.ids + (list(IDS_R07) if ruta == FICHA else [])
        if len(set(pagina.ids)) != len(pagina.ids) or sorted(pagina.ids) != sorted(esperados):
            raise ValueError(f'Cambió el conjunto de identificadores de {ruta}.')
        identificadores[ruta] = len(pagina.ids)
    if sum(identificadores.values()) != 837 + 10:
        raise ValueError('Se esperan los 837 identificadores del piloto y los 10 nuevos de R07.')
    return version, identificadores


def verificar_revision():
    carpetas = ('--', 'datos/', 'images/mapas/')
    def arbol(revision):
        filas = git('ls-tree', '-rz', revision, *carpetas).decode().split('\0')
        return dict(fila.split('\t', 1)[::-1] for fila in filas if fila)

    piloto = arbol(PILOTO)
    actual = arbol('HEAD')
    if len(piloto) != 48 or not DATOS_R07.keys() <= piloto.keys():
        raise ValueError('El inventario histórico debe contener los 48 insumos, incluidos los cuatro de R07.')
    if actual.keys() != piloto.keys() or git('ls-files', '--others', '-z', *carpetas):
        raise ValueError('Cambió la lista de insumos científicos o cartográficos.')
    cambios = {ruta for ruta in piloto if actual[ruta] != piloto[ruta]}
    # Una preparación local sobre Bosque aún carece de commit. En Actions
    # siempre se exige que los cuatro blobs aprobados estén en el propio HEAD.
    local = (not os.environ.get('GITHUB_ACTIONS') and git('rev-parse', 'HEAD').decode().strip() == BOSQUE)
    if cambios != (set() if local else set(DATOS_R07)):
        raise ValueError('El árbol Git no corresponde a la revisión científica esperada.')
    for ruta in cambios:
        if (actual[ruta].split()[:2] != piloto[ruta].split()[:2]
                or huella(git('show', f'HEAD:{ruta}')) != DATOS_R07[ruta]):
            raise ValueError(f'Insumo Git no aprobado: {ruta}.')
    return piloto


def verificar_edicion(contenido, version):
    pagina = contenido[FICHA].decode()
    worker = contenido['service-worker.js'].decode()
    controles = re.findall(r'^const R07_SHA256 = (.+);$', worker, re.MULTILINE)
    esperadas = {'/' + k: huella(contenido[k]) for k in (FICHA, 'fichas/ficha.js')}
    rutas = {'datos/fichas/castana.json', 'datos/fichas/castana-indicadores.csv'}
    if set(EDICION) != rutas or pagina.count('data-r07=') != 2:
        raise ValueError('Deben existir los dos enlaces de R07.')
    for ruta in rutas:
        actual = ruta_publica(ruta)
        legado = git('show', f'{BOSQUE}:{ruta}')
        if contenido[ruta] != legado or (ROOT / 'herramientas/bosque' / Path(ruta).name).read_bytes() != legado:
            raise ValueError(f'Compatibilidad de Bosque alterada: {ruta}.')
        digest = DATOS_R07[ruta]
        esperadas['/' + actual] = digest
        mime = 'text/csv' if ruta.endswith('.csv') else 'application/json'
        datos = b64encode(contenido[actual]).decode()
        patron = (f'href="data:{mime};base64,{datos}" download="{Path(ruta).name}" '
                  f'data-r07="../{actual}?v={version}" data-sha256="{digest}"')
        if (pagina.count(patron) != 1 or worker.count(f"'/{actual}'") != 1
                or f"'/{ruta}'" in worker or EDICION[ruta] != digest
                or (ruta.endswith('.json') and f'href="../{actual}?v={version}"' not in pagina)):
            raise ValueError(f'Enlace o precarga R07 no corresponde a su edición: {ruta}.')
    if len(controles) != 1 or json.loads(controles[0]) != esperadas:
        raise ValueError('Huellas del trabajador no corresponden a R07.')


def verificar_datos(contenido):
    fuentes = verificar_revision()
    insumos = {}
    for ruta in fuentes:
        anterior = git('show', f'{PILOTO}:{ruta}')
        origen = ROOT / ruta
        publicable = contenido.get(ruta_publica(ruta))
        if origen.is_symlink():
            raise ValueError(f'Enlace simbólico en insumo: {ruta}.')
        fuente = origen.read_bytes()
        if ruta in DATOS_R07:
            esperada = DATOS_R07[ruta]
            if huella(fuente) != esperada or publicable is None or huella(publicable) != esperada:
                raise ValueError(f'Insumo de R07 distinto del aprobado: {ruta}.')
        else:
            if normalizar_finales(fuente) != normalizar_finales(anterior):
                raise ValueError(f'La generación modificó el insumo del piloto {ruta}.')
            if publicable is not None and normalizar_finales(publicable) != normalizar_finales(anterior):
                raise ValueError(f'La copia publicable modificó el insumo del piloto {ruta}.')
        insumos[ruta] = {
            'sha256_piloto': huella(anterior),
            'ruta_publicable': ruta_publica(ruta),
            'sha256_fuente': huella(fuente),
            'sha256_aprobado_r07': DATOS_R07.get(ruta),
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
    verificar_edicion(contenido, version)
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
        'recursos_nuevos_r07': RECURSOS_R07,
        'identificadores_nuevos_r07': IDS_R07,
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
    print(f'Artefacto {version}, {len(contenido)} archivos, 15 rutas y 847 identificadores verificados.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('artefacto', type=Path)
    parser.add_argument('salida', type=Path)
    args = parser.parse_args()
    generar_inventario(args.artefacto, args.salida)
