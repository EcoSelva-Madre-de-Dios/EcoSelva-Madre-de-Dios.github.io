/* Consulta, citas y exportación de Biblioteca. El catálogo HTML es la alternativa sin JavaScript. */
(() => {
    const library = document.querySelector('[data-biblioteca]');
    const form = library?.querySelector('[data-biblioteca-filtros]');
    if (!form) return;

    const list = library.querySelector('[data-biblioteca-lista]');
    const verified = JSON.parse(library.querySelector('[data-biblioteca-articulos]').textContent);
    const search = form.elements.namedItem('busqueda');
    const searchLink = library.querySelector('[data-biblioteca-ir-busqueda]');
    const secondaryFilters = form.querySelector('[data-biblioteca-filtros-secundarios]');
    const activeFilters = secondaryFilters.querySelector('[data-biblioteca-filtros-activos]');
    const compactLayout = window.matchMedia('(max-width: 760px)');
    const topic = form.elements.namedItem('tema');
    const type = form.elements.namedItem('tipo');
    const order = form.elements.namedItem('orden');
    const count = form.querySelector('[data-biblioteca-conteo]');
    const empty = library.querySelector('[data-eco-library-empty]');
    const exportSelection = form.querySelector('[data-biblioteca-exportar]');
    const selectionCount = form.querySelector('[data-biblioteca-total-seleccion]');
    const chosen = new Set();
    const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
    const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

    const records = Array.from(list.querySelectorAll('[data-eco-library-item]'), (card, index) => {
        const id = card.dataset.documentId;
        const title = card.querySelector('[data-biblioteca-titulo]').textContent;
        const author = card.querySelector('[data-biblioteca-autor]').textContent;
        const themes = card.querySelector('[data-biblioteca-temas]').textContent;
        const scope = card.querySelector('[data-biblioteca-alcance]').textContent;
        const url = card.querySelector('[data-biblioteca-original]').getAttribute('href');
        const year = Number(card.dataset.anio);
        const kind = card.dataset.tipo;
        return {
            card, id, title, url, year, kind, index, themes: card.dataset.temas.split(' '),
            haystack: normalize([title, author, themes, scope, url, kind, card.dataset.anio].join(' ')),
        };
    });

    function syncFilterDisclosure() {
        secondaryFilters.open = !compactLayout.matches || secondaryFilters.contains(document.activeElement);
    }

    function updateFilterSummary() {
        const changed = [topic, type, order].filter(control => control.value !== control.options[0].value).length;
        activeFilters.hidden = changed === 0;
        activeFilters.textContent = changed ? ' · ' + changed + (changed === 1 ? ' ajuste aplicado' : ' ajustes aplicados') : '';
    }

    function updateResults() {
        const words = normalize(search.value.trim()).split(/\s+/);
        let visible = 0;
        for (const record of records) {
            const matchesTopic = !topic.value || record.themes.includes(topic.value);
            const matchesType = !type.value || record.kind === type.value;
            const matchesText = words.every(word => record.haystack.includes(word));
            record.card.hidden = !(matchesTopic && matchesType && matchesText);
            if (!record.card.hidden) visible++;
        }
        count.textContent = visible + ' de ' + records.length + ' recursos';
        empty.hidden = visible !== 0;
        updateFilterSummary();
    }

    function sortResults() {
        const compare = {
            catalogo: (left, right) => left.index - right.index,
            anio: (left, right) => right.year - left.year || left.index - right.index,
            titulo: (left, right) => collator.compare(left.title, right.title) || left.index - right.index,
        };
        list.append(...[...records].sort(compare[order.value]).map(record => record.card));
    }

    function clearFilters() {
        search.value = topic.value = type.value = '';
        order.value = 'catalogo';
        sortResults();
        updateResults();
    }

    function updateSelection() {
        const total = chosen.size;
        if (total === 0) {
            selectionCount.textContent = 'Ninguna referencia seleccionada. Marca un artículo con opción RIS para exportar.';
        } else {
            const label = total === 1 ? '1 referencia seleccionada' : total + ' referencias seleccionadas';
            selectionCount.textContent = label + '. Exportación RIS disponible.';
        }
        exportSelection.disabled = total === 0;
    }

    function risRecord(record) {
        const source = verified[record.id];
        const fields = [
            ['TY', 'JOUR'], ['TI', record.title],
            ...source.authors.map(author => ['AU', author]),
            ['PY', record.year], ['DA', source.date], ['JF', source.journal],
            ['VL', source.volume], ['IS', source.issue], ['SP', source.article],
            ['DO', source.doi], ['UR', record.url], ['ER', ''],
        ];
        return fields.map(([tag, value]) => tag + '  - ' + String(value).replace(/[\r\n]/g, ' '))
            .join('\r\n') + '\r\n\r\n';
    }

    function download(recordsToExport, filename) {
        const valid = recordsToExport.filter(record => Object.hasOwn(verified, record.id));
        if (!valid.length) return;
        const file = new Blob(valid.map(risRecord), { type: 'application/x-research-info-systems;charset=utf-8' });
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function copyReference(record) {
        const value = record.card.querySelector('[data-biblioteca-cita]').textContent;
        const status = record.card.querySelector('[data-biblioteca-aviso]');
        const manual = record.card.querySelector('[data-biblioteca-manual]');
        try {
            await navigator.clipboard.writeText(value);
            manual.hidden = true;
            status.textContent = 'Referencia copiada.';
        } catch {
            manual.hidden = false;
            const field = manual.querySelector('textarea');
            field.value = value;
            field.focus();
            field.select();
            status.textContent = 'La referencia está seleccionada y puedes copiarla manualmente.';
        }
    }

    function revealLinkedRecord() {
        let target;
        try {
            target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        } catch {
            return;
        }
        const card = target?.closest('[data-eco-library-item]');
        if (card?.hidden) {
            clearFilters();
            target.scrollIntoView({ block: 'start' });
        }
    }

    syncFilterDisclosure();
    compactLayout.addEventListener('change', syncFilterDisclosure);
    form.hidden = false;
    searchLink.href = '#' + search.id;
    for (const record of records) {
        record.card.querySelectorAll('[data-eco-document], [data-biblioteca-copiar], [data-biblioteca-ris], [data-biblioteca-interactivo]')
            .forEach(control => { control.hidden = false; });
        record.card.querySelector('[data-biblioteca-copiar]').addEventListener('click', () => copyReference(record));
        record.card.querySelector('[data-biblioteca-ris]')?.addEventListener('click', () => download([record], record.id + '.ris'));
        record.card.querySelector('[data-biblioteca-marcar]')?.addEventListener('change', event => {
            if (event.target.checked) chosen.add(record.id);
            else chosen.delete(record.id);
            updateSelection();
        });
    }
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('reset', event => {
        event.preventDefault();
        clearFilters();
        search.focus();
    });
    empty.querySelector('[data-biblioteca-restablecer-vacio]').addEventListener('click', () => form.reset());
    search.addEventListener('input', updateResults);
    topic.addEventListener('change', updateResults);
    type.addEventListener('change', updateResults);
    order.addEventListener('change', () => {
        sortResults();
        updateFilterSummary();
    });
    exportSelection.addEventListener('click', () => download(
        records.filter(record => chosen.has(record.id)), 'ecoselva-seleccion.ris'
    ));
    window.addEventListener('hashchange', revealLinkedRecord);
    updateResults();
    updateSelection();
})();
