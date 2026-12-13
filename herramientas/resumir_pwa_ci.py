"""Resume la evidencia de CI con datos que se pueden consultar sin credenciales."""

import csv
import json
import os
from pathlib import Path
import sys


def leer_json(ruta):
    return json.loads(ruta.read_text(encoding='utf-8')) if ruta.is_file() else {}


def resumir(directorio):
    inventario = leer_json(directorio / 'inventario-publicable.json')
    migracion = leer_json(directorio / 'migracion-pwa.json')
    ruta_suites = directorio / 'resultados-suites.tsv'
    with ruta_suites.open(encoding='utf-8', newline='') as archivo:
        suites = {fila['suite']: int(fila['codigo']) for fila in csv.DictReader(archivo, delimiter='\t')}

    claves_inventario = (
        'version', 'sha_git', 'arbol', 'archivos', 'sha256_inventario', 'sha256_worker',
        'sha256_manifest', 'identificadores', 'bibliografia', 'copias_publicables',
    )
    resumen = {
        'build': {clave: inventario[clave] for clave in claves_inventario if clave in inventario},
        'cotejo_artifact_descargado': os.environ['ECOSELVA_COTEJO_DESCARGADO'],
        'bases': leer_json(directorio / 'procedencia-bases.json'),
        'suites': suites,
        'versiones_probadas': migracion.get('versiones', {}),
        'vigencia_http_segundos': migracion.get('maxAgeObservado'),
        'escenarios': {
            nombre: {
                'resultado': caso['resultado'],
                'rutas_offline': len(caso.get('rutasOffline', [])),
                'versiones_offline': sorted({ruta['version'] for ruta in caso.get('rutasOffline', [])}),
            }
            for nombre, caso in migracion.get('escenarios', {}).items()
        },
    }
    (directorio / 'resumen-ci.json').write_text(
        json.dumps(resumen, ensure_ascii=False, indent=2) + '\n', encoding='utf-8',
    )
    linea = json.dumps(resumen, ensure_ascii=True, separators=(',', ':'))
    print('::notice file=.github/workflows/publicar.yml,line=1,title=EcoSelva evidencia CI::' + linea)


if __name__ == '__main__':
    resumir(Path(sys.argv[1]))
