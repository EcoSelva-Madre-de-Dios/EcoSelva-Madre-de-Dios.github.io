"""Cabecera y pie compartidos, con navegación temática y enlaces relativos."""
from pathlib import Path
from html import escape
import re
import json
from datetime import date

ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    'ambiente.html', 'flora.html', 'territorio.html', 'historia.html',
    'areas-protegidas.html', 'biblioteca.html', 'fuentes-metodologia.html', 'fichas/castana.html',
)

SECTIONS = (
    ('region', 'Nuestra región', (
        ('index.html#conoce-madre-de-dios', 'Ubicación y provincias', 'Localizador, capitales y distritos.', 'mapas'),
        ('territorio.html#conoce-geografia', 'Geografía y clima', 'Relieve, cuencas y climas de Madre de Dios.', 'mapas'),
        ('historia.html', 'Historia regional', 'Pueblos, economía y cambios en el territorio.', 'documentos'),
        ('territorio.html#conoce-personas', 'Pueblos y cultura', 'Lenguas, comunidades y saberes del bosque.', 'educacion'),
    )),
    ('naturaleza', 'Naturaleza', (
        ('index.html#biodiversidad', 'Biodiversidad', 'Flora y fauna en cifras, con sus fuentes.', 'biodiversidad'),
        ('flora.html', 'Flora', 'Plantas, productos y usos del bosque.', 'flora'),
        ('index.html#selva-biodiversidad-panel-fauna', 'Fauna', 'Grupos y ejemplos de animales amazónicos.', 'fauna'),
        ('territorio.html#territorio-bosques', 'Bosques amazónicos', 'Cobertura vegetal, castañales y otros ambientes.', 'bosques'),
        ('territorio.html#territorio-rios', 'Ríos', 'Trazados, cuencas y dinámica fluvial.', 'mapas'),
        ('territorio.html#territorio-humedales', 'Humedales', 'Lagunas, pantanos y aguajales.', 'mapas'),
        ('fichas/castana.html', 'Ficha de castaña', 'Ecología, recolección y datos regionales.', 'flora'),
    )),
    ('atlas', 'Atlas', (
        ('territorio.html', 'Atlas regional', 'Provincias, distritos, bosques, ríos y humedales.', 'mapas'),
        ('areas-protegidas.html#explorar', 'Mapa de áreas protegidas', 'Visor temático de conservación.', 'conservacion'),
        ('fuentes-metodologia.html#metodologia-cartografica', 'Fuentes de los mapas', 'Procedencia, escalas y límites de interpretación.', 'datos'),
    )),
    ('conservacion', 'Conservación', (
        ('ambiente.html', 'Ambiente de Madre de Dios', 'Cambios en el bosque y el agua, minería e incendios.', 'conservacion'),
        ('areas-protegidas.html', 'Áreas protegidas', 'Espacios, categorías y formas de gestión.', 'conservacion'),
        ('flora.html#flora-manejo', 'Manejo del bosque', 'Regeneración y aprovechamiento de recursos.', 'bosques'),
    )),
    ('ciencia', 'Ciencia', (
        ('index.html#investigaciones', 'Investigaciones', 'Estudios sobre el uso del bosque y la castaña.', 'ciencia'),
        ('biblioteca.html', 'Biblioteca', 'Estudios, informes y mapas con sus fuentes.', 'biblioteca'),
        ('ambiente.html#monitoreo', 'Cómo se investiga', 'Campo, mapas e imágenes satelitales.', 'satelite'),
        ('fuentes-metodologia.html', 'Fuentes y metodología', 'Criterios, alcances y referencias.', 'datos'),
    )),
    ('aprende', 'Aprende', (
        ('territorio.html#territorio-actividades', 'Leer un paisaje', 'Práctica de observación e interpretación en tres pasos.', 'mapas'),
        ('flora.html#flora-recorrido', 'Recorridos de flora', 'Aprende cómo se usan y manejan las plantas.', 'flora'),
        ('historia.html#memoria', 'Preguntas de historia', 'Reflexiona a partir de la memoria y las fuentes.', 'documentos'),
        ('fichas/castana.html#glosario', 'Glosario de la castaña', 'Términos de la ficha de especie.', 'educacion'),
    )),
)

# Estos fragmentos históricos de la portada abren el contenido de Naturaleza.
LINK_ALIASES = {
    'index.html#biodiversidad': ('programas',),
}


def _target(href, prefix, home):
    if home and href.startswith('index.html#'):
        return href[len('index.html'):]
    return prefix + href


def _item(prefix, page, home, href, title, description, icon):
    current = ' data-nav-page aria-current="page"' if href == page else ''
    aliases = LINK_ALIASES.get(href)
    alias_attr = f' data-nav-aliases="{" ".join(aliases)}"' if aliases else ''
    target = escape(_target(href, prefix, home), quote=True)
    return (
        '<li><a class="selva-nav-mega-link" href="' + target + '"' + current + alias_attr + '>'
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="' + prefix
        + 'images/ecoselva-iconos.svg#' + icon + '"></use></svg>'
        '<span><strong>' + escape(title) + '</strong><small>' + escape(description) + '</small></span>'
        '<b aria-hidden="true">→</b></a></li>'
    )


def _dropdown(prefix, page, home, section, label, links):
    items = ''.join(_item(prefix, page, home, *item) for item in links)
    active = ' aria-current="true"' if any(item[0] == page for item in links) else ''
    return (
        f'<li class="selva-nav-desplegable selva-nav-desplegable--{section}" data-nav-section="{section}"><details name="eco-menu-tematico">'
        f'<summary{active}><span class="selva-nav-label">{escape(label)}</span></summary>'
        '<div class="selva-nav-mega-panel"><ul>' + items + '</ul></div></details></li>'
    )


def _search_trigger():
    return (
        '<button class="eco-search-trigger" type="button" aria-haspopup="dialog" '
        'aria-controls="eco-search-dialog" aria-label="Buscar en EcoSelva" '
        'aria-keyshortcuts="Control+K Meta+K" aria-expanded="false">'
        '<span aria-hidden="true">⌕</span><span>Buscar en EcoSelva…</span><kbd>Ctrl K</kbd></button>'
    )


def navigation(prefix='', page='index.html', home=False):
    home_current = ' data-nav-page aria-current="page"' if home else ''
    menu = '<ul class="selva-nav-principal">' + ''.join(
        _dropdown(prefix, page, home, *section) for section in SECTIONS
    ) + '</ul>'
    logo_href = 'index.html' if home else prefix + 'index.html'
    about_href = _target('index.html#quienes-somos', prefix, home)
    logo_loading = ' fetchpriority="high"' if home else ''
    wrapper = 'div' if home else 'header'
    classes = 'menu container eco-home-header' if home else 'menu container eco-global-header'
    return (
        f'<{wrapper} class="{classes}">'
        f'<a href="{logo_href}" class="logo"{home_current} aria-label="EcoSelva Madre de Dios · inicio">'
        f'<img width="256" height="256" src="{prefix}images/logo-ecoselva-educacion-256.webp" '
        f'alt="EcoSelva Madre de Dios" decoding="async"{logo_loading}></a>'
        '<input class="selva-menu-toggle" type="checkbox" id="menu" aria-label="Menú principal" aria-controls="selva-menu-navegacion">'
        '<label class="selva-menu-control" for="menu">'
        '<span class="selva-menu-control-lineas" aria-hidden="true"></span><span>Menú</span></label>'
        '<nav class="navbar" id="selva-menu-navegacion" aria-label="Navegación principal">' + menu + '</nav>'
        + f'<a class="eco-nav-secondary" href="{about_href}">Sobre EcoSelva</a>'
        + _search_trigger()
        + f'</{wrapper}>'
    )


def fragments(page):
    prefix = '../' if '/' in page else ''
    review = json.loads((ROOT / 'datos/fuentes.json').read_text(encoding='utf-8'))['revision_editorial']
    if page == 'fichas/castana.html':
        review = json.loads((ROOT / 'datos/fichas/castana.json').read_text(encoding='utf-8'))['fecha_revisión']
    elif page == 'areas-protegidas.html':
        model = re.search(r'<script type="application/json" id="anp-datos">(.*?)</script>', (ROOT / page).read_text(encoding='utf-8'), re.S)
        review = json.loads(model[1])['revision']
    day = date.fromisoformat(review)
    months = ('enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre')
    review_text = f'{day.day} de {months[day.month-1]} de {day.year}'
    header = '<!-- sitio:cabecera -->\n' + navigation(prefix, page) + '\n<!-- /sitio:cabecera -->'
    footer = f'''<!-- sitio:pie -->
<footer class="eco-global-footer eco-wide"><span>EcoSelva Madre de Dios</span><span class="eco-footer-review">Revisión de fuentes: <time datetime="{review}">{review_text}</time></span><nav aria-label="Enlaces del sitio"><a href="{prefix}index.html">Inicio</a><a href="{prefix}biblioteca.html">Biblioteca</a><a href="{prefix}fuentes-metodologia.html">Fuentes y metodología</a><a href="{prefix}index.html#quienes-somos">Sobre EcoSelva</a><a href="{prefix}index.html#colabora">Colabora</a><a href="mailto:ecoselvamadrededios@gmail.com">Contacto</a><a href="#contenido">Volver al comienzo ↑</a></nav></footer>
<!-- /sitio:pie -->'''
    return header, footer


def update():
    index = ROOT / 'index.html'
    html = index.read_text(encoding='utf-8')
    home_header = '<!-- sitio:menu-principal -->\n' + navigation(home=True) + '\n<!-- /sitio:menu-principal -->'
    if '<!-- sitio:menu-principal -->' in html:
        html = re.sub(r'<!-- sitio:menu-principal -->.*?<!-- /sitio:menu-principal -->', lambda _: home_header, html, flags=re.S)
    else:
        html, count = re.subn(r'<div class="menu container">.*?</div>\s*<main id="contenido"', lambda _: home_header + '\n    <main id="contenido"', html, count=1, flags=re.S)
        if count != 1:
            raise ValueError('Menú principal no encontrado en index.html')
    index.write_text(html, encoding='utf-8', newline='\n')

    for page in PAGES:
        path = ROOT / page
        html = path.read_text(encoding='utf-8')
        header, footer = fragments(page)
        if '<!-- sitio:cabecera -->' in html:
            html = re.sub(r'<!-- sitio:cabecera -->.*?<!-- /sitio:cabecera -->', lambda _: header, html, flags=re.S)
        else:
            raise ValueError('Cabecera no encontrada: ' + page)
        if '<!-- sitio:pie -->' in html:
            html = re.sub(r'<!-- sitio:pie -->.*?<!-- /sitio:pie -->', lambda _: footer, html, flags=re.S)
        elif page == 'fichas/castana.html':
            html = html.replace('</main>', '</main>\n' + footer, 1)
        else:
            raise ValueError('Pie no encontrado: ' + page)
        path.write_text(html, encoding='utf-8', newline='\n')


def check_generated():
    index = (ROOT / 'index.html').read_text(encoding='utf-8')
    if navigation(home=True) not in index:
        raise ValueError('Menú principal desincronizado: index.html')
    for page in PAGES:
        html = (ROOT / page).read_text(encoding='utf-8')
        if not all(fragment in html for fragment in fragments(page)):
            raise ValueError('Navegación desincronizada: ' + page)


if __name__ == '__main__':
    update()
    print('Cabeceras y pies comunes actualizados.')
