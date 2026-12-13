"""Cabecera y pie compartidos, con navegación temática y enlaces relativos."""
from pathlib import Path
from html import escape
import re
import json
from datetime import date

ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    'ambiente.html', 'naturaleza.html', 'flora.html', 'fauna.html', 'territorio.html', 'historia.html', 'region.html',
    'areas-protegidas.html', 'ciencia.html', 'biblioteca.html', 'aula.html', 'sobre-ecoselva.html', 'fuentes-metodologia.html', 'fichas/castana.html',
)

SECTIONS = (
    ('region', 'Nuestra región', (
        ('region.html', 'Ubicación y provincias', 'Localizador, capitales y distritos.', 'mapas'),
        ('region.html#conoce-geografia', 'Geografía y clima', 'Relieve, cuencas y climas de Madre de Dios.', 'mapas'),
        ('historia.html', 'Historia regional', 'Pueblos, economía y cambios en el territorio.', 'documentos'),
        ('region.html#conoce-personas', 'Pueblos y cultura', 'Lenguas, comunidades y saberes del bosque.', 'educacion'),
    )),
    ('naturaleza', 'Naturaleza', (
        ('naturaleza.html', 'Biodiversidad', 'Flora, fauna y ambientes amazónicos.', 'biodiversidad'),
        ('flora.html', 'Flora', 'Plantas, productos y usos del bosque.', 'flora'),
        ('fauna.html', 'Fauna', 'Grupos y ejemplos de animales amazónicos.', 'fauna'),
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
        ('ambiente.html', 'Ambiente de Madre de Dios', 'Presiones, evidencia científica y respuestas de conservación.', 'conservacion'),
        ('areas-protegidas.html', 'Áreas protegidas', 'Seis fichas nacionales, formas de gestión y visor.', 'conservacion'),
        ('flora.html#flora-manejo', 'Manejo del bosque', 'Regeneración y aprovechamiento de recursos.', 'bosques'),
    )),
    ('ciencia', 'Ciencia', (
        ('ciencia.html', 'Ciencia e investigaciones', 'Estudios de Madre de Dios, métodos y datos.', 'ciencia'),
        ('biblioteca.html', 'Biblioteca', 'Estudios, informes y mapas con sus fuentes.', 'biblioteca'),
        ('ambiente.html#monitoreo', 'Cómo se investiga', 'Campo, mapas e imágenes satelitales.', 'satelite'),
        ('fuentes-metodologia.html', 'Fuentes y metodología', 'Criterios, alcances y referencias.', 'datos'),
    )),
    ('aprende', 'Aprende', (
        ('aula.html', 'Aula EcoSelva', 'Recorridos, actividades, glosario y recursos para docentes.', 'educacion'),
        ('territorio.html#territorio-actividades', 'Leer un paisaje', 'Práctica de observación e interpretación en tres pasos.', 'mapas'),
        ('flora.html#flora-recorrido', 'Recorridos de flora', 'Aprende cómo se usan y manejan las plantas.', 'flora'),
        ('historia.html#memoria', 'Preguntas de historia', 'Reflexiona a partir de la memoria y las fuentes.', 'documentos'),
        ('fichas/castana.html#glosario', 'Glosario de la castaña', 'Términos de la ficha de especie.', 'educacion'),
    )),
)

# Fragmentos que corresponden al destino principal de Nuestra región.
LINK_ALIASES = {
    'region.html': ('conoce-madre-de-dios', 'conoce-ubicacion', 'conoce-provincias', 'conoce-fuentes-comunes'),
}


def _target(href, prefix, home):
    if home and href.startswith('index.html#'):
        return href[len('index.html'):]
    return prefix + href


def _item(prefix, page, home, href, title, description, _icon):
    current = ' data-nav-page aria-current="page"' if href == page else ''
    aliases = LINK_ALIASES.get(href)
    alias_attr = f' data-nav-aliases="{" ".join(aliases)}"' if aliases else ''
    target = escape(_target(href, prefix, home), quote=True)
    return (
        '<li><a class="selva-nav-mega-link" href="' + target + '"' + current + alias_attr + '>'
        '<strong>' + escape(title) + '</strong><small>' + escape(description) + '</small></a></li>'
    )


def _dropdown(prefix, page, home, section, label, links):
    items = ''.join(_item(prefix, page, home, *item) for item in links)
    active = ' aria-current="true"' if any(item[0] == page for item in links) else ''
    return (
        f'<li class="selva-nav-desplegable selva-nav-desplegable--{section}" data-nav-section="{section}"><details name="eco-menu-tematico">'
        f'<summary{active}><span class="selva-nav-label">{escape(label)}</span></summary>'
        '<div class="selva-nav-mega-panel"><ul>' + items + '</ul></div></details></li>'
    )


def _search_trigger(prefix):
    return (
        '<button class="eco-search-trigger" type="button" aria-haspopup="dialog" '
        'aria-controls="eco-search-dialog" aria-label="Buscar en EcoSelva" '
        'aria-keyshortcuts="Control+K Meta+K" aria-expanded="false" hidden>'
        '<span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="5.8"/>'
        '<path d="m15.2 15.2 4 4"/></svg></span><span>Buscar</span></button>'
        f'<noscript><a class="eco-search-fallback" href="{prefix}biblioteca.html">Biblioteca</a></noscript>'
    )


def brand(prefix='', classes='eco-marca-v2', current='', motto=False):
    lema = '<em>Educar para preservar</em>' if motto else ''
    return (
        f'<a href="{prefix}index.html" class="{classes}"{current} aria-label="EcoSelva Madre de Dios · inicio">'
        f'<span class="eco-brand-symbol"><img width="256" height="256" src="{prefix}'
        'images/logo-ecoselva-educacion-256.webp" alt="" decoding="async"></span>'
        f'<span class="eco-brand-name"><strong>EcoSelva</strong><span>Madre de Dios</span>{lema}</span></a>'
    )


def navigation(prefix='', page='index.html', home=False):
    home_current = ' data-nav-page aria-current="page"' if home else ''
    about_href = prefix + 'sobre-ecoselva.html'
    about_current = ' data-nav-page aria-current="page"' if page == 'sobre-ecoselva.html' else ''
    menu = '<ul class="selva-nav-principal">' + ''.join(
        _dropdown(prefix, page, home, *section) for section in SECTIONS
    ) + f'<li><a class="eco-nav-secondary" href="{about_href}"{about_current}>Sobre EcoSelva</a></li></ul>'
    return (
        '<header class="menu container eco-menu-v2">'
        + brand(prefix, classes='logo eco-marca-v2', current=home_current)
        + _search_trigger(prefix)
        + '<input class="selva-menu-toggle" type="checkbox" id="menu" aria-label="Menú principal" aria-controls="selva-menu-navegacion">'
        '<label class="selva-menu-control" for="menu">'
        '<span class="selva-menu-control-lineas" aria-hidden="true"></span><span>Menú</span></label>'
        '<nav class="navbar" id="selva-menu-navegacion" aria-label="Navegación principal">' + menu + '</nav></header>'
        + pilot()
    )


def pilot():
    return """\n<aside class="eco-pilot-notice" aria-label="Comunicado piloto">
  <div class="eco-pilot-notice__inner">
    <details><summary id="eco-pilot-title"><strong>EcoSelva está en etapa piloto</strong><span>Ver comunicado</span></summary>
      <div class="eco-pilot-notice__text">
        <p>Estamos revisando contenidos, fuentes y herramientas para mejorar esta experiencia educativa sobre Madre de Dios. Si encuentras un error o deseas sugerir una mejora, puedes escribirnos.</p>
        <a href="mailto:ecoselvamadrededios@gmail.com?subject=Sugerencia%20para%20EcoSelva">Enviar una sugerencia</a>
      </div>
    </details>
    <button class="eco-pilot-close" type="button" aria-label="Cerrar comunicado piloto" hidden>×</button>
  </div>
</aside>"""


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
<footer class="eco-global-footer">{brand(prefix, motto=True)}<span class="eco-footer-review">Revisión de fuentes: <time datetime="{review}">{review_text}</time></span><nav aria-label="Enlaces del sitio"><a href="{prefix}index.html">Inicio</a><a href="{prefix}aula.html">Aula EcoSelva</a><a href="{prefix}biblioteca.html">Biblioteca</a><a href="{prefix}fuentes-metodologia.html">Fuentes y metodología</a><a href="{prefix}sobre-ecoselva.html">Sobre EcoSelva</a><a href="{prefix}sobre-ecoselva.html#colabora">Colabora</a><a href="{prefix}sobre-ecoselva.html#privacidad">Estadísticas y privacidad</a><a href="mailto:ecoselvamadrededios@gmail.com">Contacto</a><a class="eco-pilot-reopen" href="#eco-pilot-title">Ver comunicado piloto</a><a href="#contenido">Volver al comienzo ↑</a></nav></footer>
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
    total = len(json.loads((ROOT / 'datos/biblioteca/documentos.json').read_text(encoding='utf-8'))['documentos'])
    html = re.sub(r'(<span id="portada-total-biblioteca">)\d+(</span>)',
                  lambda match: f'{match[1]}{total}{match[2]}', html, count=1)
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
    total = len(json.loads((ROOT / 'datos/biblioteca/documentos.json').read_text(encoding='utf-8'))['documentos'])
    if f'<span id="portada-total-biblioteca">{total}</span>' not in index:
        raise ValueError('Inicio: total de recursos desincronizado del catálogo.')
    if navigation(home=True) not in index:
        raise ValueError('Menú principal desincronizado: index.html')
    for page in PAGES:
        html = (ROOT / page).read_text(encoding='utf-8')
        if not all(fragment in html for fragment in fragments(page)):
            raise ValueError('Navegación desincronizada: ' + page)


if __name__ == '__main__':
    update()
    print('Cabeceras y pies comunes actualizados.')
