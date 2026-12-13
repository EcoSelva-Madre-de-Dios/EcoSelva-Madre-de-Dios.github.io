/* Buscador global de secciones, especies y fuentes de EcoSelva. */
(() => {
    'use strict';

    const LIMIT = 8;
    const tipos = { seccion: 'Sección', especie: 'Especie', fuente: 'Fuente' };
    const collation = new Intl.Collator('es', { sensitivity: 'base' });
    const normalizar = text => String(text ?? '').normalize('NFD')
        .replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const palabras = text => normalizar(text).split(' ').filter(Boolean);
    const conectores = new Set(['a', 'de', 'del', 'el', 'en', 'la', 'las', 'los', 'para', 'por', 'un', 'una', 'y']);
    const consultas = ['Aguaje', 'Jaguar', 'Ríos', 'Cartografía'];
    const lupa = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';

    const secciones = [
        ['Territorio y atlas', '/territorio.html', 'Mapa interactivo de Madre de Dios', 'mapa visor capas geografía cartografía'],
        ['Conoce Madre de Dios', '/region.html', 'Nuestra región, ubicación, provincias y distritos', 'Tambopata Manu Tahuamanu Puerto Maldonado'],
        ['Geografía y clima de Madre de Dios', '/region.html#conoce-geografia', 'Relieve, cuencas y paisajes', 'mapas hidrografía'],
        ['Pueblos y sociedad', '/region.html#conoce-personas', 'Memoria, lenguas y trabajo', 'historia cultura'],
        ['Áreas naturales protegidas', '/areas-protegidas.html', 'Reservas y parques de Madre de Dios', 'ANP SERNANP conservación Tambopata Manu'],
        ['Biblioteca', '/biblioteca.html', 'Documentos, mapas e investigaciones', 'catálogo publicaciones archivos'],
        ['Bosques y cobertura', '/territorio.html#territorio-bosques', 'Tipos de bosque y cobertura vegetal', 'terraza pacal castañales'],
        ['Ríos de Madre de Dios', '/territorio.html#territorio-rios', 'Agua, cuencas y meandros', 'rio cochas Tambopata Inambari Las Piedras Manu Heath'],
        ['Humedales y aguajales', '/territorio.html#territorio-humedales', 'Ecosistemas acuáticos del territorio', 'aguaje lagunas pantanos Mauritia flexuosa'],
        ['Cambios ambientales', '/ambiente.html#presiones', 'Presiones sobre los bosques y el agua', 'deforestación incendios contaminación minería aluvial'],
        ['Ciencia y monitoreo', '/ambiente.html#monitoreo', 'Cómo se estudian los cambios del paisaje', 'campo SIG satélites NDVI NBR'],
        ['Datos y fuentes del territorio', '/territorio.html#territorio-metodologia', 'Criterios y límites de lectura del atlas', 'metodología cartografía'],
        ['Historia de Madre de Dios', '/historia.html', 'Pueblos, procesos históricos y memoria', 'caucho hitos cronología'],
        ['Flora de Madre de Dios', '/flora.html', 'Plantas, productos y usos del bosque', 'maderables medicinales alimenticias'],
        ['Naturaleza', '/naturaleza.html', 'Biodiversidad y ecosistemas de Madre de Dios', 'flora fauna bosques ríos humedales'],
        ['Fauna de Madre de Dios', '/fauna.html', 'Cuatro grupos y doce fichas de animales amazónicos', 'mamíferos aves reptiles anfibios biodiversidad'],
        ['Ambiente', '/ambiente.html', 'Cambios, evidencia y conservación', 'monitoreo presiones'],
        ['Conservación y manejo sostenible', '/ambiente.html#respuestas', 'Respuestas, restauración y manejo del bosque', 'reforestación participación castaña'],
        ['Ciencia e investigaciones', '/ciencia.html', 'Estudios, métodos y datos sobre Madre de Dios', 'ciencia investigaciones evidencia'],
        ['Uso múltiple del bosque · Rockwell, 2015', '/ciencia.html#estudio-rockwell-2015', 'Castaña y extracción de madera en el mismo bosque', 'artículo estudio concesiones'],
        ['Conocimiento local · Thomas, 2017', '/ciencia.html#estudio-thomas-2017', 'Estimaciones de producción de quienes recolectan castaña', 'artículo estudio concesiones'],
        ['Fuentes y metodología', '/fuentes-metodologia.html', 'Selección y revisión de las fuentes', 'datos referencias criterios'],
        ['Aula EcoSelva', '/aula.html', 'Recorridos educativos sobre Madre de Dios', 'aprendizaje aprender actividades aula escuela'],
        ['Reconocer Madre de Dios', '/aula.html#aula-reconocer-region', 'Actividad de organización territorial', 'localizador provincias distritos'],
        ['Interpretar un paisaje', '/aula.html#aula-interpretar-paisaje', 'Actividad sobre observación, interpretación y evidencia', 'aula fotografía paisaje'],
        ['Relaciones del bosque', '/aula.html#aula-relaciones-bosque', 'Actividad sobre flora, fauna, ríos, humedales y castaña', 'aula ecosistemas'],
        ['Interpretar un mapa', '/aula.html#aula-interpretar-mapa', 'Actividad sobre capas, leyendas y límites cartográficos', 'aula mapas'],
        ['Comprender los cambios ambientales', '/aula.html#aula-cambios-bosque', 'Actividad sobre deforestación, degradación, conservación y restauración', 'aula bosque'],
        ['Interpretar una investigación', '/aula.html#aula-leer-investigacion', 'Actividad sobre métodos, resultados y limitaciones', 'aula investigación evidencia'],
        ['Glosario educativo', '/aula.html#aula-glosario', 'Conceptos de geografía, ecología, conservación e investigación', 'aula definiciones vocabulario'],
        ['Recursos para docentes', '/aula.html#aula-docentes', 'Preguntas, lecturas y evidencias para el aula', 'docente clase maestro profesor impresión'],
        ['Sobre EcoSelva', '/sobre-ecoselva.html', 'Propósito, misión y visión', 'iniciativa educación ambiental'],
        ['Colabora con EcoSelva', '/sobre-ecoselva.html#colabora', 'Formas de participar y aportar', 'investigación colaborar'],
        ['Contacto', '/sobre-ecoselva.html#contacto', 'Consultas y sugerencias', 'correo email'],
        ['Estadísticas y privacidad', '/sobre-ecoselva.html#privacidad', 'Preferencias de medición del sitio', 'privacidad datos estadísticas cookies'],
        ['Inicio', '/', 'Portada de EcoSelva Madre de Dios', 'inicio']
    ];

    // Una sola edición, incluida la transposición de dos letras consecutivas.
    const casiIguales = (a, b) => {
        if (Math.abs(a.length - b.length) > 1) return false;
        let i = 0;
        while (i < a.length && a[i] === b[i]) i++;
        if (a.length === b.length) {
            if (a.slice(i + 1) === b.slice(i + 1)) return true;
            return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
        }
        const [corta, larga] = a.length < b.length ? [a, b] : [b, a];
        return corta.slice(i) === larga.slice(i + 1);
    };

    const puntuar = (item, consulta, tokens, aproximada) => {
        let puntos = 0;
        for (const token of tokens) {
            if (item.tituloPalabras.includes(token)) puntos += 18;
            else if (item.tituloPalabras.some(word => word.startsWith(token))) puntos += 12;
            else if (item.claves.includes(token)) puntos += 8;
            else if (item.claves.some(word => word.startsWith(token))) puntos += 5;
            else if (aproximada && token.length >= 5 && item.tituloPalabras.some(word => casiIguales(word, token))) puntos += 2;
            else return 0;
        }
        if (item.normalizado === consulta) return puntos + 85;
        if (item.normalizado.startsWith(consulta + ' ')) return puntos + 38;
        if (item.normalizado.includes(consulta)) return puntos + 22;
        return puntos;
    };

    const texto = (tag, value, className) => {
        const el = document.createElement(tag);
        el.textContent = value;
        if (className) el.className = className;
        return el;
    };

    function prepararBusqueda(trigger, dialog) {
        const base = new URL('/', location.href);
        const registros = new Map();
        const agregar = ({ title, href, detalle, keywords, tipo }) => {
            if (!title?.trim() || registros.has(href)) return;
            registros.set(href, {
                title, href, detalle, tipo,
                normalizado: normalizar(title),
                tituloPalabras: palabras(title),
                claves: [...new Set(palabras([detalle, keywords].join(' ')))]
            });
        };
        secciones.forEach(([title, href, detalle, keywords]) => agregar({ title, href, detalle, keywords, tipo: 'seccion' }));
        let paginaIndexada = false;
        const indexarPagina = () => {
            if (paginaIndexada) return;
            paginaIndexada = true;
            const pathname = location.pathname === '/index.html' ? '/' : location.pathname;
            document.querySelectorAll('main :is(h2, h3)[id]').forEach(heading => {
                if (heading.closest('[data-eco-library-item], [data-flora-caso], dialog, [hidden]')) return;
                const container = heading.closest('section[id], article[id]');
                const href = pathname + '#' + encodeURIComponent(container?.id || heading.id);
                agregar({ title: heading.textContent.trim(), href, detalle: document.title.split('|')[0].trim(), tipo: 'seccion' });
            });
        };

        const datos = [
            {
                tipo: 'especie', ruta: 'datos/fauna/fichas.json',
                agregar: data => Object.entries(data).forEach(([grupo, ficha]) => {
                    ficha.species?.forEach(([title, cientifico]) => {
                        const params = new URLSearchParams({ fauna: grupo, especie: title });
                        const id = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
                            .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                        agregar({ title, href: '/fauna.html?' + params + '#fauna-' + id, detalle: cientifico,
                            keywords: ficha.name + ' fauna', tipo: 'especie' });
                    });
                })
            },
            {
                tipo: 'especie', ruta: 'datos/flora/lectura.json',
                agregar: data => data.recursos.forEach(item => agregar({
                    title: item.nombre, href: item.id === 'castana' ? '/fichas/castana.html' : '/flora.html#flora-caso-' + item.id,
                    detalle: item.nombre_cientifico, keywords: 'flora planta', tipo: 'especie'
                }))
            },
            {
                tipo: 'fuente', ruta: 'datos/biblioteca/documentos.json',
                agregar: data => data.documentos.forEach(doc => agregar({
                    title: doc.titulo, href: '/biblioteca.html#titulo-' + doc.id,
                    detalle: [doc.autor, doc.anio].filter(Boolean).join(' · '),
                    keywords: [doc.tipo, doc.tema].join(' '), tipo: 'fuente'
                }))
            }
        ];

        const shortcut = trigger.querySelector('kbd');
        if (shortcut && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)) shortcut.textContent = '⌘ K';

        dialog.innerHTML =
            '<div class="eco-search-shell">' +
                '<header class="eco-search-head"><div><span>EcoSelva</span><h2 id="eco-search-title">Buscar en el sitio</h2></div>' +
                    '<button type="button" class="eco-search-close" aria-label="Cerrar búsqueda">×</button></header>' +
                '<div class="eco-search-controls"><div class="eco-search-field">' + lupa +
                    '<input type="search" role="combobox" aria-label="Buscar en EcoSelva" aria-autocomplete="list" aria-controls="eco-search-results" aria-expanded="false" autocomplete="off" enterkeyhint="search" placeholder="Tema, especie o fuente">' +
                    '<button type="button" class="eco-search-clear" aria-label="Borrar búsqueda" hidden>×</button></div>' +
                    '<div class="eco-search-filters" role="group" aria-label="Tipo de resultado">' +
                        '<button type="button" data-tipo="todo" aria-pressed="true">Todo</button>' +
                        '<button type="button" data-tipo="seccion" aria-pressed="false">Secciones</button>' +
                        '<button type="button" data-tipo="especie" aria-pressed="false">Especies</button>' +
                        '<button type="button" data-tipo="fuente" aria-pressed="false">Fuentes</button>' +
                    '</div></div>' +
                '<div class="eco-search-scroll"><div class="eco-search-suggestions"><p>Prueba con</p><div></div></div>' +
                    '<p class="eco-search-status" role="status"></p>' +
                    '<div id="eco-search-results" class="eco-search-results" role="listbox" aria-label="Resultados de búsqueda" hidden></div>' +
                    '<button type="button" class="eco-search-retry" hidden>Volver a intentar</button>' +
                    '<button type="button" class="eco-search-more" hidden>Mostrar más resultados</button>' +
                '</div>' +
                '<footer class="eco-search-keys" aria-hidden="true"><span><kbd>↑</kbd> <kbd>↓</kbd> Navegar</span>' +
                    '<span><kbd>Enter</kbd> Abrir</span><span><kbd>Esc</kbd> Cerrar</span></footer>' +
            '</div>';
        const shell = dialog.firstElementChild;
        const input = dialog.querySelector('input');
        const clear = dialog.querySelector('.eco-search-clear');
        const filters = [...dialog.querySelectorAll('[data-tipo]')];
        const suggestions = dialog.querySelector('.eco-search-suggestions');
        const scroll = dialog.querySelector('.eco-search-scroll');
        const status = dialog.querySelector('.eco-search-status');
        const results = dialog.querySelector('.eco-search-results');
        const more = dialog.querySelector('.eco-search-more');
        const retry = dialog.querySelector('.eco-search-retry');
        let tipo = 'todo';
        let limite = LIMIT;
        let activo = -1;
        let opciones = [];
        let seleccionManual = false;
        const viewport = window.visualViewport;
        const ajustarAltura = () => {
            if (viewport && dialog.open) dialog.style.setProperty('--eco-search-viewport', viewport.height + 'px');
        };
        viewport?.addEventListener('resize', ajustarAltura);

        const seleccionar = (index, desplazar = false) => {
            opciones[activo]?.setAttribute('aria-selected', 'false');
            activo = index;
            const option = opciones[activo];
            if (!option) {
                input.removeAttribute('aria-activedescendant');
                return;
            }
            option.setAttribute('aria-selected', 'true');
            input.setAttribute('aria-activedescendant', option.id);
            if (desplazar) option.scrollIntoView({ block: 'nearest' });
        };

        const render = ({ reset = false } = {}) => {
            if (reset) seleccionManual = false;
            const consulta = normalizar(input.value);
            const tokens = consulta.split(' ').filter(Boolean);
            const utiles = tokens.filter(token => !conectores.has(token));
            const terminos = utiles.length ? utiles : tokens;
            const inicio = !consulta && tipo === 'todo';
            const corto = consulta.length === 1;
            const relevantes = datos.filter(fuente => tipo === 'todo' || tipo === fuente.tipo);
            const cargando = relevantes.some(fuente => fuente.estado === 'cargando');
            const incompleto = relevantes.some(fuente => fuente.estado === 'error');
            let total = [];
            let aproximada = false;

            if (!corto) {
                const candidatos = [...registros.values()].filter(item => tipo === 'todo' || item.tipo === tipo);
                if (!consulta) total = inicio ? candidatos.slice(0, 4) : candidatos;
                else {
                    const ordenar = flexible => candidatos
                        .map(item => ({ item, score: puntuar(item, consulta, terminos, flexible) }))
                        .filter(record => record.score)
                        .sort((a, b) => b.score - a.score || collation.compare(a.item.title, b.item.title))
                        .map(record => record.item);
                    total = ordenar(false);
                    if (!total.length && !cargando) {
                        total = ordenar(true);
                        aproximada = total.length > 0;
                    }
                }
            }

            const seleccionado = seleccionManual && opciones[activo]?.getAttribute('href');
            const visibles = total.slice(0, limite);
            opciones = visibles.map((item, index) => {
                const link = document.createElement('a');
                link.id = 'eco-search-result-' + index;
                const destino = new URL(item.href, base);
                if (!destino.search && destino.pathname === '/' && location.pathname === '/index.html') {
                    destino.pathname = location.pathname;
                }
                link.href = destino.href;
                link.className = 'eco-search-result';
                link.tabIndex = -1;
                link.setAttribute('role', 'option');
                link.setAttribute('aria-selected', 'false');
                const copy = texto('span', '', 'eco-search-result-copy');
                copy.append(texto('strong', item.title));
                if (item.detalle) copy.append(texto('small', item.detalle));
                const arrow = texto('span', '→', 'eco-search-result-arrow');
                arrow.setAttribute('aria-hidden', 'true');
                link.append(texto('span', tipos[item.tipo], 'eco-search-result-type'), copy, arrow);
                return link;
            });
            activo = -1;
            results.replaceChildren(...opciones);
            results.hidden = opciones.length === 0;
            input.setAttribute('aria-expanded', String(dialog.open && opciones.length > 0));
            const preserved = opciones.findIndex(option => option.getAttribute('href') === seleccionado);
            seleccionar(preserved >= 0 ? preserved : opciones.length ? 0 : -1);
            suggestions.hidden = !inicio;
            clear.hidden = input.value === '';
            retry.hidden = corto || inicio || !incompleto || cargando;
            more.hidden = total.length <= limite;
            if (reset) scroll.scrollTop = 0;
            if (inicio) status.textContent = 'Accesos rápidos';
            else if (corto) status.textContent = 'Escribe al menos dos caracteres.';
            else if (cargando) status.textContent = 'Buscando en el catálogo…';
            else if (!total.length) status.textContent = incompleto
                ? 'No hay coincidencias en el contenido disponible. Parte del catálogo no se pudo cargar.'
                : 'Sin resultados. Prueba con un nombre, una palabra más corta u otro filtro.';
            else {
                const count = total.length === 1 ? '1 resultado' : total.length + ' resultados';
                status.textContent = (aproximada ? 'Coincidencias aproximadas · ' : '') + count +
                    (incompleto ? ' · Catálogo parcial' : '');
            }
        };

        const cargar = ({ reintentar = false } = {}) => {
            datos.filter(fuente => (tipo === 'todo' || fuente.tipo === tipo) &&
                (!fuente.estado || (reintentar && fuente.estado === 'error'))).forEach(async fuente => {
                fuente.estado = 'cargando';
                try {
                    const response = await fetch(window.ecoResourceURL(fuente.ruta), { signal: AbortSignal.timeout(8000) });
                    if (!response.ok) throw new Error('Catálogo no disponible');
                    fuente.agregar(await response.json());
                    fuente.estado = 'listo';
                } catch {
                    fuente.estado = 'error';
                }
                if (dialog.open) render();
            });
        };

        const actualizar = () => {
            limite = LIMIT;
            if (tipo === 'especie' || tipo === 'fuente' || normalizar(input.value).length >= 2) cargar();
            render({ reset: true });
        };

        consultas.forEach(query => {
            const button = texto('button', query);
            button.type = 'button';
            button.addEventListener('click', () => {
                input.value = query;
                actualizar();
                input.focus();
            });
            suggestions.lastElementChild.append(button);
        });

        const abrir = origin => {
            if (dialog.open) {
                input.focus();
                return;
            }
            indexarPagina();
            input.value = '';
            tipo = 'todo';
            filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tipo === tipo)));
            dialog.append(shell);
            if (!window.ecoDialog.open(dialog, origin)) {
                shell.remove();
                return;
            }
            ajustarAltura();
            trigger.setAttribute('aria-expanded', 'true');
            actualizar();
            input.focus({ preventScroll: true });
        };
        window.ecoDialog.register(dialog, {
            closeSelector: '.eco-search-close',
            onClose: () => {
                trigger.setAttribute('aria-expanded', 'false');
                input.setAttribute('aria-expanded', 'false');
                input.removeAttribute('aria-activedescendant');
                shell.remove();
            }
        });

        input.addEventListener('input', actualizar);
        clear.addEventListener('click', () => {
            input.value = '';
            actualizar();
            input.focus();
        });
        filters.forEach(button => button.addEventListener('click', () => {
            tipo = button.dataset.tipo;
            filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
            actualizar();
        }));
        retry.addEventListener('click', () => { cargar({ reintentar: true }); render(); input.focus(); });
        more.addEventListener('click', () => {
            const anterior = opciones.length;
            limite += LIMIT;
            render();
            input.focus({ preventScroll: true });
            seleccionManual = true;
            seleccionar(anterior, true);
        });

        results.addEventListener('pointermove', event => {
            if (event.pointerType !== 'mouse') return;
            const index = opciones.indexOf(event.target.closest('.eco-search-result'));
            if (index >= 0 && index !== activo) {
                seleccionManual = true;
                seleccionar(index);
            }
        });
        results.addEventListener('click', event => {
            if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const option = event.target.closest('.eco-search-result');
            if (option) window.ecoDialog.close(dialog, { restoreFocus: false });
        });
        input.addEventListener('keydown', event => {
            if (event.isComposing || !opciones.length) return;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const paso = event.key === 'ArrowDown' ? 1 : -1;
                seleccionManual = true;
                seleccionar((activo + paso + opciones.length) % opciones.length, true);
            } else if (event.key === 'Enter') {
                event.preventDefault();
                opciones[activo]?.click();
            }
        });
        dialog.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || event.isComposing) return;
            event.preventDefault();
            window.ecoDialog.close(dialog);
        });
        return abrir;
    }

    document.addEventListener('DOMContentLoaded', () => {
        const trigger = document.querySelector('.eco-search-trigger');
        if (!trigger || !window.ecoDialog) return;
        trigger.hidden = false;
        const dialog = document.createElement('dialog');
        dialog.id = 'eco-search-dialog';
        dialog.className = 'eco-search-dialog';
        dialog.setAttribute('aria-labelledby', 'eco-search-title');
        document.body.append(dialog);
        let abrir;
        const activar = origin => {
            abrir ??= prepararBusqueda(trigger, dialog);
            abrir(origin);
        };
        trigger.addEventListener('click', () => activar(trigger));
        document.addEventListener('keydown', event => {
            if (event.defaultPrevented || event.isComposing || (!event.ctrlKey && !event.metaKey) || event.altKey || event.key.toLowerCase() !== 'k') return;
            if (document.querySelector('dialog[open]:not(.eco-search-dialog)')) return;
            event.preventDefault();
            activar(document.activeElement === document.body ? trigger : document.activeElement);
        });
    });
})();
