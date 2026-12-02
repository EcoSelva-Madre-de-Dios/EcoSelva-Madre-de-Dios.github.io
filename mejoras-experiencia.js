/* Mejoras progresivas de experiencia: PWA y lectura comparativa. */
(() => {
    const ROOT = `${location.origin}/`;
    const url = path => new URL(path.replace(/^\//, ''), ROOT).href;

    const crearComparacionFauna = () => {
        const grid = document.querySelector('#selva-biodiversidad-panel-fauna .selva-biodiversidad-stats');
        if (!grid || grid.nextElementSibling?.classList.contains('selva-fauna-comparacion')) return;
        const cards = [...grid.querySelectorAll('.selva-fauna-stat')];
        const records = cards.map(card => ({
            label: card.querySelector('h3')?.textContent.trim(),
            value: Number(card.querySelector('[data-fauna-count]')?.dataset.faunaCount)
        })).filter(item => item.label && Number.isFinite(item.value));
        if (records.length < 2) return;
        const max = Math.max(...records.map(item => item.value));
        const figure = document.createElement('figure');
        figure.className = 'selva-fauna-comparacion';
        figure.setAttribute('aria-labelledby', 'selva-fauna-comparacion-titulo');
        figure.innerHTML = '<figcaption><strong id="selva-fauna-comparacion-titulo">Comparación visual de las cifras registradas</strong><span>La longitud es relativa al valor más alto de estos cuatro grupos.</span></figcaption><div class="selva-fauna-comparacion-barras"></div><p>Lectura orientativa: compara cifras documentadas, no abundancia de individuos ni porcentaje de toda la fauna regional.</p>';
        const bars = figure.querySelector('.selva-fauna-comparacion-barras');
        records.forEach(record => {
            const row = document.createElement('div');
            row.className = 'selva-fauna-comparacion-fila';
            row.innerHTML = '<span class="selva-fauna-comparacion-etiqueta"></span><span class="selva-fauna-comparacion-pista"><i></i></span><strong></strong>';
            row.querySelector('.selva-fauna-comparacion-etiqueta').textContent = record.label;
            row.querySelector('i').style.setProperty('--eco-fauna-bar', `${Math.max(8, (record.value / max) * 100)}%`);
            row.querySelector('strong').textContent = String(record.value);
            bars.append(row);
        });
        grid.after(figure);
    };

    const activarPWA = () => {
        if (!document.querySelector('link[rel="manifest"]')) {
            const manifest = document.createElement('link');
            manifest.rel = 'manifest';
            manifest.href = url('/manifest.json');
            document.head.append(manifest);
        }
        const hostLocal = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
        const pruebaLocal = hostLocal && new URLSearchParams(location.search).get('eco-sw-test') === '1';
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || pruebaLocal)) {
            navigator.serviceWorker.register(url('/service-worker.js'), { scope: '/' }).catch(() => {});
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        crearComparacionFauna();
        activarPWA();
    });
})();
