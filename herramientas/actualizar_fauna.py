"""Genera las fichas HTML y los créditos de fauna desde su modelo público."""
from html import escape
from pathlib import Path
import json
import re
import sys
from unicodedata import normalize

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'fauna.html'
MODEL = ROOT / 'datos/fauna/fichas.json'
# Transcripción de CEPLAN (2024, p. 23) y de la Estrategia Regional (p. 14).
CIFRAS_DOCUMENTALES = {
    'mamiferos': (214, 214),
    'aves': (755, 755),
    'reptiles': (132, 123),
    'anfibios': (124, 124),
}


def species_id(name):
    """Identificador estable derivado del nombre común del registro."""
    plain = normalize('NFKD', name).encode('ascii', 'ignore').decode().lower()
    return 'fauna-' + re.sub(r'[^a-z0-9]+', '-', plain).strip('-')


def ext_link(label, url):
    return f'<a href="{escape(url)}">{escape(label)}</a>'


def record(key, group, species):
    name, scientific, *context = species
    place, source, reference = (context + [None, None, None])[:3]
    place = place or group['place']
    source = source or group['source']
    reference = reference or group['reference']
    has_photo = name == group['species'][0][0]
    photo_attribute = ' data-fauna-foto-individual' if has_photo else ''
    photo_note = (
        '' if has_photo else
        '              <p class="fauna-nota-foto">Esta ficha no dispone de una fotografía individual documentada.</p>\n'
    )
    return (
        f'          <details class="fauna-registro" name="fauna-fichas-{escape(key)}" data-fauna-grupo="{escape(key)}" data-fauna-especie="{escape(name)}"{photo_attribute}>\n'
        f'            <summary id="{species_id(name)}"><span><strong>{escape(name)}</strong>'
        f'<em>{escape(scientific)}</em></span><span class="fauna-indicador" aria-hidden="true"></span></summary>\n'
        '            <div class="fauna-detalle">\n'
        f'              <dl><dt>Lugar del registro</dt><dd>{escape(place)}</dd></dl>\n'
        f'              <p>Fuente: {ext_link(reference, source)}</p>\n'
        f'{photo_note}'
        '            </div>\n'
        '          </details>'
    )


def group_section(key, group):
    records = '\n'.join(record(key, group, species) for species in group['species'])
    photo_name, photo_scientific = group['species'][0][:2]
    author = escape(group['author'])
    original = ext_link('Wikimedia Commons', group['photoSource'])
    license_link = ext_link(group['license'], group['licenseUrl'])
    return (
        f'    <section class="fauna-grupo" id="fauna-{escape(key)}" data-fauna-grupo-seccion="{escape(key)}" aria-labelledby="fauna-{escape(key)}-titulo">\n'
        '      <div class="fauna-grupo-texto">\n'
        f'        <h3 id="fauna-{escape(key)}-titulo">{escape(group["name"])}</h3>\n'
        '        <div class="fauna-registros">\n'
        f'{records}\n'
        '        </div>\n'
        '      </div>\n'
        '      <figure class="fauna-foto">\n'
        f'        <img src="{escape(group["photo"])}" width="{group["photoWidth"]}" height="{group["photoHeight"]}" '
        f'alt="{escape(photo_name)} ({escape(photo_scientific)})." style="--fauna-foto-original:{group["photoWidth"]}px" loading="lazy" decoding="async">\n'
        f'        <figcaption><span class="fauna-foto-etiqueta">Especie fotografiada</span><strong>{escape(photo_name)}</strong>'
        f'<span>{escape(group["photoPlace"])}.</span> Foto: {author} · {original} · {license_link}.</figcaption>\n'
        '      </figure>\n'
        '    </section>'
    )


def figures(model):
    rows = [
        '        <table class="fauna-recuentos" aria-describedby="fauna-cifras-alcance">',
        '          <caption>Recuentos de especies que figuran en cada documento</caption>',
        '          <thead><tr><th scope="col">Grupo</th><th scope="col">CEPLAN 2024</th>'
        '<th scope="col">Estrategia regional 2014–2021</th></tr></thead>',
        '          <tbody>',
    ]
    for key, (ceplan, strategy) in CIFRAS_DOCUMENTALES.items():
        rows.append(
            f'            <tr class="fauna-recuento"><th scope="row"><a href="#fauna-{key}">'
            f'{escape(model[key]["name"])}</a></th><td data-fauna-count="{ceplan}">{ceplan}</td>'
            f'<td>{strategy}</td></tr>'
        )
    rows.extend(['          </tbody>', '        </table>'])
    return '\n'.join(rows)


def generated_html(html, model):
    identifiers = [species_id(species[0]) for group in model.values() for species in group['species']]
    if len(set(identifiers)) != len(identifiers):
        raise ValueError('Fauna: hay identificadores de especies duplicados.')
    fragments = {
        'cifras': figures(model),
        'grupos': '\n'.join(group_section(key, group) for key, group in model.items()),
    }
    for name, fragment in fragments.items():
        pattern = re.compile(
            r'(<!-- FAUNA:' + name + r':INICIO -->).*?([ \t]*<!-- FAUNA:' + name + r':FIN -->)',
            re.S,
        )
        html, count = pattern.subn(lambda match: match[1] + '\n' + fragment + '\n' + match[2], html)
        if count != 1:
            raise ValueError(f'Fauna: falta o está repetido el bloque {name}.')
    return html


def render():
    html = PAGE.read_text(encoding='utf-8')
    model = json.loads(MODEL.read_text(encoding='utf-8'))
    return html, generated_html(html, model)


def check_generated():
    current, generated = render()
    if generated != current:
        raise ValueError('Fauna: las fichas HTML difieren del modelo. Ejecuta herramientas/actualizar_fauna.py.')


if __name__ == '__main__':
    if '--check' in sys.argv:
        check_generated()
    else:
        _, generated = render()
        PAGE.write_text(generated, encoding='utf-8', newline='\n')
    print('Fauna: fichas, fuentes y créditos sincronizados.')
