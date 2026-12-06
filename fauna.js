/* Accesos directos a las fichas, con controles HTML como base. */
(() => {
    const page = document.querySelector('.eco-fauna-page');
    if (!page) return;

    const resolveHash = () => {
        try {
            return decodeURIComponent(location.hash.slice(1));
        } catch {
            return '';
        }
    };
    const findByHash = hash => document.getElementById(hash)?.closest('details[data-fauna-especie]');

    const reveal = detail => {
        if (!detail) return;
        detail.open = true;
        const summary = detail.querySelector('summary');
        summary.focus({ preventScroll: true });
        summary.scrollIntoView({ block: 'start' });
    };

    const hash = resolveHash();
    const canUseQuery = ['', 'biodiversidad', 'selva-biodiversidad-panel-fauna'].includes(hash);
    let initial = findByHash(hash);
    if (!initial && canUseQuery) {
        const params = new URLSearchParams(location.search);
        const group = params.get('fauna');
        const species = params.get('especie');
        if (group && species) {
            initial = [...page.querySelectorAll('details[data-fauna-especie]')].find(detail =>
                detail.dataset.faunaGrupo === group && detail.dataset.faunaEspecie === species
            );
        }
    }
    reveal(initial);

    window.addEventListener('hashchange', () => reveal(findByHash(resolveHash())));
})();
