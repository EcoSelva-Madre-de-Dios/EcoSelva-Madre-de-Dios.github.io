"Publicación de R07. Las direcciones originales quedan reservadas para Bosque."
from base64 import b64encode
from hashlib import sha256
from pathlib import Path

BOSQUE = {
    "datos/fichas/castana.json": "d6d106b6db2b9cd5dd988e4d8f84d703ec934078d41db42d0f1cbb5efb6242ca",
    "datos/fichas/castana-indicadores.csv": "56a76b5b3266a080f34cf404f048837f0b145081a6456aece4bde9d4232017dc"
}
EDICION = {
    "datos/fichas/castana.json": "c443a00925228bdbaf3d7026c515de6c17a3ec853e0267286de316c3c34fc794",
    "datos/fichas/castana-indicadores.csv": "1cd4ccc0e7e5eb02c5a6160457093f097157589816bc179f9f07661f31e1f01e"
}
CARPETA = 'r07-58c0ea7a13d4012e'


def ruta_publica(ruta):
    return ruta.replace('datos/fichas/', f'datos/fichas/{CARPETA}/') if ruta in EDICION else ruta


def verificar(datos, esperada):
    if sha256(datos).hexdigest() != esperada:
        raise ValueError('R07: datos distintos de la edición aprobada.')


def publicar_datos(raiz, destino):
    for ruta, esperada in EDICION.items():
        datos = (raiz / ruta).read_bytes()
        verificar(datos, esperada)
        objetivo = destino / ruta_publica(ruta)
        objetivo.parent.mkdir(parents=True, exist_ok=True)
        objetivo.write_bytes(datos)
        # Un cliente instalado antes de la transición conserva estas URL.
        anterior = (raiz / 'herramientas' / 'bosque' / Path(ruta).name).read_bytes()
        verificar(anterior, BOSQUE[ruta])
        (destino / ruta).write_bytes(anterior)


def preparar_ficha(html, raiz, version):
    for ruta, huella in EDICION.items():
        nombre = Path(ruta).name
        original = f'href="../{ruta}"'
        es_csv = ruta.endswith('.csv')
        mime = 'text/csv' if es_csv else 'application/json'
        patron = original + (' download' if es_csv else '') + '>'
        if html.count(patron) != 1:
            raise ValueError(f'R07: enlace no unívoco para {nombre}.')
        datos = (raiz / ruta).read_bytes()
        verificar(datos, huella)
        # Sin JavaScript la descarga nativa usa los bytes de esta misma ficha.
        embebido = b64encode(datos).decode('ascii')
        url = f'../{ruta_publica(ruta)}'
        html = html.replace(patron, (
            f'href="data:{mime};base64,{embebido}" download="{nombre}" '
            f'data-r07="{url}?v={version}" data-sha256="{huella}">'
        ))
        html = html.replace(original, f'href="{url}?v={version}"')
    return html


def proteger_worker(worker, destino):
    rutas = {}
    for ruta, esperada in EDICION.items():
        publica = ruta_publica(ruta)
        datos = (destino / publica).read_bytes()
        verificar(datos, esperada)
        rutas['/' + publica] = sha256(datos).hexdigest()
        if worker.count(f"'/{ruta}'") != 1:
            raise ValueError(f'R07: precarga no unívoca para {ruta}.')
        worker = worker.replace(f"'/{ruta}'", f"'/{publica}'")
    for ruta in ('fichas/castana.html', 'fichas/ficha.js'):
        rutas['/' + ruta] = sha256((destino / ruta).read_bytes()).hexdigest()
    patron = 'const R07_SHA256 = null;'
    if worker.count(patron) != 1:
        raise ValueError('Falta el marcador de integridad de R07.')
    import json
    return worker.replace(patron, 'const R07_SHA256 = ' + json.dumps(rutas, sort_keys=True) + ';')
