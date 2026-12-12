"""Agrupa CSS y JavaScript de forma reproducible; conserva las fuentes editables."""
from pathlib import Path
import re
import sys
ROOT = Path(__file__).resolve().parents[1]
GROUPS = {
    'assets/eco-tokens.css': ('tokens.css',),
    'assets/eco-portada.css': ('portada.css',),
    'assets/eco-base.css': ('style.css', 'ventanas.css', 'conoce.css', 'ecoselva.css', 'lecturas.css', 'navegacion.css', 'atlas.css', 'lectura-clara.css', 'aviso-piloto.css', 'mejoras-experiencia.css', 'conoce-atlas.css'),
    'assets/eco-editorial.css': ('editorial.css', 'ecoselva.css', 'lecturas.css', 'navegacion.css', 'atlas.css', 'lectura-clara.css', 'aviso-piloto.css', 'mejoras-experiencia.css', 'metodologia.css'),
    'assets/eco-lecturas.css': ('territorio.css', 'flora.css', 'lecturas.css', 'mejoras-territorio.css'),
    'assets/eco-patterns.css': ('patrones.css',),
    'assets/eco-base.js': ('dialogos.js', 'script.js', 'conoce.js', 'navegacion.js', 'cartografia.js', 'ecoselva.js', 'aviso-piloto.js', 'busqueda.js', 'mejoras-experiencia.js', 'mejoras-territorio.js', 'estadisticas.js'),
    'assets/eco-editorial.js': ('dialogos.js', 'navegacion.js', 'cartografia.js', 'ecoselva.js', 'aviso-piloto.js', 'busqueda.js', 'mejoras-experiencia.js', 'metodologia.js', 'estadisticas.js'),
}

def rendered(target, sources):
    parts = []
    for name in sources:
        source = (ROOT / name).read_text(encoding='utf-8')
        if name.endswith('.css'):
            source = re.sub(r'url\(([\"\']?)((?:images|tipografias)/[^)\"\']+)\1\)', lambda m: 'url(' + m[1] + '../' + m[2] + m[1] + ')', source)
        parts.append('/* ' + name + ' */\n' + source)
    return '\n'.join(parts)

def check_generated():
    for target, sources in GROUPS.items():
        if not (ROOT / target).is_file() or (ROOT / target).read_text(encoding='utf-8') != rendered(target, sources):
            raise ValueError('Assets desincronizados: ejecuta herramientas/actualizar_assets.py.')

if __name__ == '__main__':
    if '--check' in sys.argv:
        check_generated()
    else:
        for target, sources in GROUPS.items():
            path = ROOT / target
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(rendered(target, sources), encoding='utf-8', newline='\n')
    print('CSS y JavaScript agrupados y sincronizados.')
