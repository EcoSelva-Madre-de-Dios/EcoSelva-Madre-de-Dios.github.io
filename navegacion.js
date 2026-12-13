/* Navegación compartida con controles nativos y mejora progresiva. */
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.menu.container');
    const nav = header?.querySelector('.navbar');
    const toggle = header?.querySelector('.selva-menu-toggle');
    const fallback = header?.querySelector('label.selva-menu-control');
    if (!nav || !toggle || !fallback) return;

    const control = document.createElement('button');
    control.type = 'button';
    control.className = fallback.className;
    control.append(...fallback.childNodes);
    fallback.replaceWith(control);

    const dropdowns = [...nav.querySelectorAll('details')];
    const sections = dropdowns.map(dropdown => dropdown.querySelector('summary'));
    const items = [...nav.querySelectorAll('a[href]')];
    const defaultLink = header.querySelector('[data-nav-page]');
    const links = items.map(link => {
        const url = new URL(link.href);
        return {
            link,
            url,
            fragment: url.hash.slice(1),
            aliases: link.dataset.navAliases?.split(' ') || []
        };
    });
    const compact = window.matchMedia('(max-width: 1180px)');
    const samePage = url => url.origin === location.origin &&
        url.pathname.replace(/\/index\.html$/, '/') === location.pathname.replace(/\/index\.html$/, '/');
    const targetId = hash => {
        try { return decodeURIComponent(hash.slice(1)); }
        catch { return ''; }
    };

    const updateCurrent = () => {
        const local = links.filter(item => samePage(item.url));
        const fragment = targetId(location.hash);
        const linkedTo = id => local.find(item => item.fragment === id || item.aliases.includes(id));
        let current = fragment ? linkedTo(fragment) : undefined;
        for (let node = document.getElementById(fragment); node && !current; node = node.parentElement) {
            if (node.id) current = linkedTo(node.id);
        }
        const activeLink = current?.link || defaultLink;
        items.forEach(link => link.removeAttribute('aria-current'));
        defaultLink?.removeAttribute('aria-current');
        sections.forEach(summary => summary.removeAttribute('aria-current'));
        activeLink?.setAttribute('aria-current', current ? 'location' : 'page');
        activeLink?.closest('details')?.querySelector('summary')?.setAttribute('aria-current', 'true');
    };

    const syncControl = () => control.setAttribute('aria-expanded', String(toggle.checked));
    const closeDropdowns = except => dropdowns.forEach(item => {
        if (item !== except) item.open = false;
    });
    const closeMenu = ({ restoreFocus = false } = {}) => {
        closeDropdowns();
        toggle.checked = false;
        syncControl();
        if (restoreFocus) control.focus({ preventScroll: true });
    };

    header.classList.add('eco-nav-ready');
    toggle.hidden = true;
    control.setAttribute('aria-label', 'Menú principal');
    control.setAttribute('aria-controls', nav.id);
    control.addEventListener('click', () => {
        toggle.checked = !toggle.checked;
        toggle.dispatchEvent(new Event('change', { bubbles: true }));
        control.focus({ preventScroll: true });
    });
    toggle.addEventListener('change', () => {
        syncControl();
        if (!toggle.checked) closeDropdowns();
    });
    dropdowns.forEach(dropdown => {
        dropdown.querySelector('summary').addEventListener('click', () => {
            if (!dropdown.open) closeDropdowns(dropdown);
        });
    });
    header.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const openDropdown = dropdowns.find(item => item.open);
        if (openDropdown) {
            event.preventDefault();
            openDropdown.open = false;
            openDropdown.querySelector('summary').focus({ preventScroll: true });
        } else if (toggle.checked) {
            event.preventDefault();
            closeMenu({ restoreFocus: true });
        }
    });
    header.addEventListener('click', event => {
        const link = event.target.closest('.navbar a[href], .eco-nav-secondary');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        closeMenu();
        const url = new URL(link.href);
        if (!samePage(url) || !url.hash) return;
        const target = document.getElementById(targetId(url.hash));
        if (!target) return;
        const focusTarget = () => requestAnimationFrame(() => {
            if (!target.matches('a[href],button,[tabindex]')) target.tabIndex = -1;
            target.focus({ preventScroll: true });
        });
        if (url.hash === location.hash) focusTarget();
        else window.addEventListener('hashchange', focusTarget, { once: true });
    });
    header.querySelector('.eco-search-trigger')?.addEventListener('click', () => closeMenu());
    document.addEventListener('focusin', event => {
        if (!header.contains(event.target) && !event.target.closest('.eco-search-dialog')) closeMenu();
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) && !event.target.closest('.eco-search-dialog')) closeMenu();
    });
    compact.addEventListener('change', () => {
        if (!compact.matches && toggle.checked) closeMenu();
    });
    window.addEventListener('hashchange', updateCurrent);
    syncControl();
    updateCurrent();
});
