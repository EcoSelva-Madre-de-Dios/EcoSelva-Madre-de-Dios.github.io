/* Mejora progresiva: las tres profundidades y los datos están en el HTML. */
document.addEventListener("DOMContentLoaded", () => {
    const article = document.querySelector("[data-ficha]");
    if (!article) return;

    // La identidad de la descarga pertenece al HTML abierto, incluso sin controlador.
    for (const link of article.querySelectorAll('.ficha-descargas a[data-r07]')) {
        if (location.protocol === 'file:') continue;
        link.addEventListener('click', async event => {
            if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
                event.shiftKey || event.altKey) return;
            event.preventDefault();
            const area = link.parentElement;
            area.querySelector('[role="alert"]')?.remove();
            try {
                const url = new URL(link.dataset.r07, location.href);
                if (url.origin !== location.origin ||
                    url.searchParams.get('v') !== document.documentElement.dataset.ecoVersion) {
                    throw new Error();
                }
                const response = await fetch(url, { cache: 'no-store', redirect: 'error' });
                if (response.status !== 200 || response.redirected) throw new Error();
                const bytes = await response.arrayBuffer();
                const digest = await crypto.subtle.digest('SHA-256', bytes);
                const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
                if (hash !== link.dataset.sha256) throw new Error();
                const json = link.download.endsWith('.json');
                const file = new Blob([bytes], { type: json ? 'application/json' : 'text/csv' });
                const objectURL = URL.createObjectURL(file);
                setTimeout(() => URL.revokeObjectURL(objectURL), 30000);
                if (json) {
                    location.assign(objectURL);
                } else {
                    const download = document.createElement('a');
                    download.href = objectURL;
                    download.download = link.download;
                    download.click();
                }
            } catch {
                const alert = document.createElement('span');
                alert.setAttribute('role', 'alert');
                alert.textContent = 'No se pudo verificar este archivo de la ficha. Vuelve a intentarlo.';
                area.append(alert);
            }
        });
    }

    const targetForHash = hash => {
        try { return document.getElementById(decodeURIComponent(hash.replace(/^#/, ""))); }
        catch { return null; }
    };
    const reveal = target => {
        for (let ancestor = target; ancestor; ancestor = ancestor.parentElement) {
            if (ancestor.tagName === "DETAILS") ancestor.open = true;
        }
    };
    const focusTarget = target => {
        const focus = target.tagName === "DETAILS" ? target.querySelector("summary") : target;
        if (!focus.hasAttribute("tabindex") && focus.tagName !== "SUMMARY") focus.tabIndex = -1;
        focus.focus({ preventScroll: true });
    };
    const initialTarget = targetForHash(location.hash);
    if (initialTarget) {
        reveal(initialTarget);
        requestAnimationFrame(() => initialTarget.scrollIntoView({ block: "start" }));
    }

    const modal = document.querySelector("#ficha-glosario-modal");
    window.ecoDialog.register(modal, { closeSelector: '.ficha-glosario-cerrar' });
    document.querySelectorAll("[data-glosario]").forEach(link => {
        if (typeof modal.showModal !== "function") return;
        link.setAttribute("aria-haspopup", "dialog");
        link.setAttribute("aria-controls", modal.id);
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
            const entry = targetForHash(link.hash);
            if (!entry) return;
            event.preventDefault();
            modal.querySelector("#ficha-glosario-titulo").textContent = entry.querySelector("dt").textContent;
            modal.querySelector("#ficha-glosario-definicion").replaceChildren(...[...entry.querySelector("dd").childNodes].map(node => node.cloneNode(true)));
            window.ecoDialog.open(modal, link);
        });
    });
    document.addEventListener("click", event => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
        const link = event.target.closest('a[href^="#"]');
        const target = link && targetForHash(link.hash);
        if (!target) return;
        if (modal.open) window.ecoDialog.close(modal, { restoreFocus: false });
        reveal(target);
        requestAnimationFrame(() => focusTarget(target));
    });
    window.addEventListener("hashchange", () => {
        const target = targetForHash(location.hash);
        if (target) reveal(target);
    });

    {
        const navigation = document.querySelector(".ficha-navegacion");
        const sections = [...article.querySelectorAll(".ficha-capa")];
        const updateCurrent = () => {
            const section = sections.filter(item => item.getBoundingClientRect().top <= 110).at(-1) || sections[0];
            navigation.querySelectorAll("a").forEach(link => {
                if (link.hash === `#${section.id}`) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        };
        let pending = false;
        window.addEventListener("scroll", () => {
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => { updateCurrent(); pending = false; });
        }, { passive: true });
        window.addEventListener("resize", updateCurrent);
        updateCurrent();
    }
});
