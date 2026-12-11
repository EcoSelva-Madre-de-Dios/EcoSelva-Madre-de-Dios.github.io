"""Genera la biblioteca y comprueba su sincronía con el registro de fuentes."""
import json
import sys
from html import escape
from pathlib import Path

from actualizar_navegacion import fragments

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = json.loads((ROOT / 'datos/fuentes.json').read_text(encoding='utf-8'))
DOCUMENTS = REGISTRY['documentos']
CATALOG = {'revision': REGISTRY['revision_editorial'], 'documentos': DOCUMENTS}
TOPICS = {
    'bosques': 'Bosques',
    'mapas': 'Mapas',
    'conservacion': 'Conservación',
    'historia': 'Historia',
    'ciencia': 'Ciencia',
}

# Metadatos adicionales cotejados con la cabecera y la cita de cada artículo de PLOS ONE.
# Las URL originales, los registros y el catálogo derivado se mantienen intactos.
VERIFIED_ARTICLES = {
    'doc-rockwell': {
        'doi': '10.1371/journal.pone.0135464',
        'date': '2015/08/13', 'journal': 'PLOS ONE', 'volume': '10', 'issue': '8',
        'article': 'e0135464',
        'authors': [
            'Rockwell, Cara A.', 'Guariguata, Manuel R.', 'Menton, Mary', 'Arroyo Quispe, Eriks',
            'Quaedvlieg, Julia', 'Warren-Thomas, Eleanor', 'Fernandez Silva, Harol',
            'Jurado Rojas, Edwin Eduardo', 'Kohagura Arrunátegui, José Andrés Hideki',
            'Meza Vega, Luis Alberto', 'Revilla Vera, Olivia', 'Quenta Hancco, Roger',
            'Valera Tito, Jonatan Frank', 'Villarroel Panduro, Betxy Tabita', 'Yucra Salas, Juan José',
        ],
    },
    'doc-thomas': {
        'doi': '10.1371/journal.pone.0183743',
        'date': '2017/08/24', 'journal': 'PLOS ONE', 'volume': '12', 'issue': '8',
        'article': 'e0183743',
        'authors': [
            'Thomas, Evert', 'Valdivia, Jheyson', 'Alcázar Caicedo, Carolina',
            'Quaedvlieg, Julia', 'Wadt, Lucia Helena O.', 'Corvera, Ronald',
        ],
    },
}


def topics(document):
    """Usa solo las etiquetas temáticas declaradas por el registro."""
    return list(dict.fromkeys([document['tema'], *document.get('temas', [])]))


def options(items):
    return ''.join(f'<option value="{escape(key)}">{escape(label)}</option>' for key, label in items)


def citation(document, verified):
    if verified:
        authors = ', '.join(f'{given} {family}' for family, given in (
            author.split(', ', 1) for author in verified['authors']
        ))
        return (
            f'{authors} ({document["anio"]}). {document["titulo"]}. '
            f'{verified["journal"]} {verified["volume"]}({verified["issue"]}), '
            f'{verified["article"]}. https://doi.org/{verified["doi"]}'
        )
    return f'{document["autor"]} ({document["anio"] or "s. f."}). {document["titulo"]}. {document["url"]}'


def bibliography_options(document):
    item = document['id']
    verified = VERIFIED_ARTICLES.get(item)
    availability = (
        'Referencia completa verificada en la publicación original. Disponible en formato RIS.'
        if verified else
        'Referencia del registro. Consulta el original para confirmar o completar sus datos bibliográficos.'
    )
    export = ''
    if verified:
        export = f'''<button class="biblioteca-control-texto" type="button" data-biblioteca-ris hidden>Descargar RIS</button>
<label class="biblioteca-marcar" data-biblioteca-interactivo hidden><input type="checkbox" data-biblioteca-marcar aria-describedby="titulo-{item}"> Incluir en selección RIS</label>'''
    return f'''<details class="biblioteca-referencia">
<summary>Ver referencia</summary>
<p data-biblioteca-cita>{escape(citation(document, verified))}</p>
<p class="biblioteca-nota">{availability}</p>
<div class="biblioteca-acciones"><button class="biblioteca-control-texto" type="button" data-biblioteca-copiar hidden>Copiar referencia</button>{export}</div>
<p class="biblioteca-nota" role="status" data-biblioteca-aviso></p>
<label data-biblioteca-manual hidden>Referencia para copiar manualmente<textarea readonly rows="4"></textarea></label>
</details>'''


def context_links(document):
    additional = [url for url in document.get('contextos', []) if url != document['contexto']]
    if not additional:
        return ''
    labels = {'historia.html': 'Historia de Madre de Dios', 'areas-protegidas.html': 'Áreas protegidas',
              'fichas/castana.html': 'Ficha de castaña', 'flora.html': 'Flora',
              'territorio.html': 'Atlas regional', 'ambiente.html': 'Ambiente'}
    items = ''.join(
        f'<li><a href="{escape(url)}">{labels.get(url.split("#", 1)[0], "Otra lectura de EcoSelva")}</a></li>'
        for url in additional
    )
    return '<details class="biblioteca-contextos"><summary>Otros usos en EcoSelva</summary><ul>' + items + '</ul></details>'


def card(document):
    item = document['id']
    title = escape(document['titulo'])
    lang = f' lang="{escape(document["lang"])}"' if document.get('lang') else ''
    info = f'<p class="biblioteca-nota">{escape(document["fecha_documento"])}</p>' if document.get('fecha_documento') else ''
    cover = ''
    pdf = ''
    if document.get('pdf'):
        cover = (
            f'<img class="biblioteca-portada" src="{escape(document["portada"])}" width="{document["ancho"]}" '
            f'height="{document["alto"]}" loading="lazy" decoding="async" alt="Primera página de {title}">'
        )
        file_size = f'{document["bytes"] / 1000000:.1f}'.replace('.', ',')
        pages = 'página' if document['paginas'] == 1 else 'páginas'
        pdf = (
            f'<a href="{escape(document["pdf"])}" target="_blank" rel="noopener noreferrer">Ver PDF</a>'
            f'<span class="biblioteca-nota">{document["paginas"]} {pages} · {file_size} MB</span>'
        )
    cover_class = 'biblioteca-con-portada' if cover else ''
    tags = topics(document)
    theme_text = escape(' · '.join(TOPICS.get(tag, tag) for tag in tags))
    preview_text = 'Previsualizar' if cover else 'Contexto y fuente'
    return f'''<article class="biblioteca-registro {cover_class}" data-eco-library-item data-tema="{escape(document['tema'])}" data-temas="{escape(' '.join(tags))}" data-tipo="{escape(document['tipo'])}" data-anio="{document['anio'] or ''}" data-document-id="{item}" aria-labelledby="titulo-{item}">
{cover}<div class="biblioteca-registro-texto">
<p class="biblioteca-meta">{escape(document['tipo'])} · {document['anio'] or 'Sin fecha indicada'} <span data-biblioteca-temas>{theme_text}</span></p>
<h3 id="titulo-{item}" data-biblioteca-titulo{lang}>{title}</h3>
<p class="biblioteca-autor" data-biblioteca-autor>{escape(document['autor'])}</p>
<p class="biblioteca-alcance" data-biblioteca-alcance>{escape(document['alcance'])}</p>
{info}
<div class="biblioteca-acciones">
<a class="biblioteca-original" data-biblioteca-original href="{escape(document['url'])}" target="_blank" rel="noopener noreferrer">Consultar original <span aria-hidden="true">↗</span></a>{pdf}
<button class="biblioteca-control-texto" type="button" data-eco-document="{item}" aria-haspopup="dialog" hidden>{preview_text}</button>
</div>
<p class="biblioteca-uso">{escape(document['uso'])} <a href="{escape(document['contexto'])}">Ver el contexto en EcoSelva</a></p>
{context_links(document)}
{bibliography_options(document)}
</div>
</article>'''


def render():
    analytics = (ROOT / 'index.html').read_text(encoding='utf-8').split('<head>', 1)[1].split('<meta', 1)[0]
    header, footer = fragments('biblioteca.html')
    types = sorted({doc['tipo'] for doc in DOCUMENTS}, key=str.casefold)
    metadata = json.dumps(VERIFIED_ARTICLES, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return f'''<!DOCTYPE html>
<html lang="es-PE"><head>{analytics}<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="theme-color" content="#173c2d">
<title>Biblioteca digital | EcoSelva Madre de Dios</title><meta name="description" content="Consulta estudios, mapas y documentos que respaldan las lecturas de EcoSelva sobre Madre de Dios.">
<link rel="canonical" href="https://ecoselva-madre-de-dios.github.io/biblioteca.html">
<meta property="og:url" content="https://ecoselva-madre-de-dios.github.io/biblioteca.html"><meta property="og:type" content="website"><meta property="og:title" content="Biblioteca digital | EcoSelva Madre de Dios"><meta property="og:description" content="Estudios, mapas y documentos con sus fuentes originales y el contexto donde se citan."><meta property="og:image" content="https://ecoselva-madre-de-dios.github.io/images/bg-hero.jpg"><meta property="og:image:width" content="2560"><meta property="og:image:height" content="1439"><meta property="og:image:alt" content="Vista de un lago rodeado de bosque, con una embarcación en primer plano."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://ecoselva-madre-de-dios.github.io/images/bg-hero.jpg"><meta name="twitter:image:alt" content="Vista de un lago rodeado de bosque, con una embarcación en primer plano."><meta property="og:locale" content="es_PE"><link rel="icon" href="images/favicon-64.png" type="image/png">
<link rel="stylesheet" href="assets/eco-tokens.css"><link rel="stylesheet" href="assets/eco-editorial.css"><link rel="stylesheet" href="assets/eco-patterns.css"><link rel="stylesheet" href="biblioteca.css"><script src="assets/eco-editorial.js" defer></script><script src="biblioteca.js" defer></script></head>
<body class="eco-site eco-library-page"><a class="eco-saltar" href="#contenido">Saltar al contenido</a>
{header}
<main id="contenido" tabindex="-1" data-biblioteca>
<nav class="eco-migas eco-wide" aria-label="Ruta de navegación"><ol><li><a href="index.html">Inicio</a></li><li><a href="ciencia.html">Ciencia</a></li><li aria-current="page">Biblioteca</li></ol></nav>
<header class="biblioteca-apertura eco-wide">
<div>
<h1>Biblioteca digital</h1>
<p>Consulta los estudios, mapas y documentos que respaldan las lecturas de EcoSelva. Cada ficha indica dónde se usa la fuente y te lleva a su publicación original.</p>
<a class="eco-button" href="#catalogo" data-biblioteca-ir-busqueda>Buscar documentos <span aria-hidden="true">↓</span></a>
</div>
<p class="biblioteca-total"><strong>{len(DOCUMENTS)}</strong> fuentes sobre Madre de Dios y su contexto peruano</p>
</header>
<section class="biblioteca-catalogo eco-wide" id="catalogo" aria-labelledby="catalogo-titulo">
<h2 id="catalogo-titulo">Documentos para consultar</h2>
<form class="biblioteca-filtros" data-biblioteca-filtros hidden>
<label class="biblioteca-busqueda" for="biblioteca-busqueda">Buscar en la biblioteca
<input type="search" id="biblioteca-busqueda" name="busqueda" placeholder="Título, autor, institución o año" autocomplete="off"></label>
<details class="biblioteca-filtros-secundarios" data-biblioteca-filtros-secundarios open>
<summary>Filtros y orden <span data-biblioteca-filtros-activos hidden></span></summary>
<div class="biblioteca-criterios">
<label for="biblioteca-tema">Tema<select name="tema" id="biblioteca-tema"><option value="">Todos los temas</option>{options(TOPICS.items())}</select></label>
<label for="biblioteca-tipo">Tipo documental<select name="tipo" id="biblioteca-tipo"><option value="">Todos los tipos</option>{options((kind, kind) for kind in types)}</select></label>
<label for="biblioteca-orden">Orden<select name="orden" id="biblioteca-orden"><option value="catalogo">Orden del catálogo</option><option value="anio">Publicación más reciente</option><option value="titulo">Título de A a Z</option></select></label>
<button type="reset" class="biblioteca-control-texto" data-eco-clear>Restablecer</button>
</div>
</details>
<div class="biblioteca-resultados">
<p role="status" data-biblioteca-conteo></p>
<div class="biblioteca-seleccion"><p role="status" data-biblioteca-total-seleccion></p><button type="button" id="biblioteca-exportar" class="biblioteca-control-texto" data-biblioteca-exportar disabled>Exportar selección RIS</button></div>
</div>
</form>
<details class="biblioteca-guia">
<summary>Cómo leer estas fuentes</summary>
<p>El año indica cuándo se publicó el documento. La fecha de observación o del dato puede ser distinta. El ámbito señala los lugares o temas que cubre la fuente.</p>
<p>Las miniaturas muestran la primera página de los PDF comprobados. Los documentos completos se consultan en las publicaciones originales.</p>
<p><a href="fuentes-metodologia.html">Fuentes y metodología</a></p>
</details>
<div class="biblioteca-vacio" data-eco-library-empty hidden>
<h3>Sin resultados</h3>
<p>Ningún documento coincide con la búsqueda y los filtros aplicados. Prueba otra palabra o restablece la búsqueda para ver el catálogo completo.</p>
<button type="button" class="biblioteca-control-texto" data-biblioteca-restablecer-vacio>Restablecer búsqueda y filtros</button>
</div>
<div data-biblioteca-lista>
{chr(10).join(card(document) for document in DOCUMENTS)}
</div>
<p class="biblioteca-pie-catalogo">Las miniaturas se acreditan a la institución de cada ficha. La fecha de comprobación se conserva en el <a href="datos/fuentes.json">registro de fuentes</a>.</p>
</section>
<section class="biblioteca-rutas eco-wide" aria-labelledby="rutas-titulo">
<h2 id="rutas-titulo">De la fuente al territorio</h2>
<ul><li><a href="ciencia.html">Ciencia e investigaciones</a></li><li><a href="fichas/castana.html">Ficha de castaña amazónica</a></li><li><a href="areas-protegidas.html">Áreas protegidas</a></li><li><a href="territorio.html">Atlas regional</a></li></ul>
</section>
<script type="application/json" data-biblioteca-articulos>{metadata}</script>
</main>
{footer}
</body></html>
'''


PAGE = ROOT / 'biblioteca.html'
DATA = ROOT / 'datos/biblioteca/documentos.json'


def check_generated():
    if json.loads(DATA.read_text(encoding='utf-8')) != CATALOG:
        raise ValueError('Biblioteca: catálogo derivado desincronizado del registro único.')
    if PAGE.read_text(encoding='utf-8') != render():
        raise ValueError('Biblioteca desincronizada: ejecuta herramientas/actualizar_biblioteca.py.')


if __name__ == '__main__':
    if sys.argv[1:] == ['--check']:
        check_generated()
        print('Biblioteca sincronizada con el catálogo.')
    elif not sys.argv[1:]:
        PAGE.write_text(render(), encoding='utf-8', newline='\n')
        catalog_json = json.dumps(CATALOG, ensure_ascii=False, indent=2) + '\n'
        if not DATA.is_file() or DATA.read_text(encoding='utf-8') != catalog_json:
            DATA.write_text(catalog_json, encoding='utf-8', newline='\n')
        print('Biblioteca actualizada.')
    else:
        sys.exit('Uso: python herramientas/actualizar_biblioteca.py [--check]')
