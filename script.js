document.addEventListener("DOMContentLoaded", () => {
    const followLegacyHash = () => {
        let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
        const legacyFauna = new URLSearchParams(location.search);
        const faunaGroups = ["mamiferos", "aves", "reptiles", "anfibios"];
        const oldFaunaAnchors = ["", "biodiversidad", "programas", "selva-biodiversidad-tab-fauna",
            "selva-biodiversidad-panel-fauna", "selva-fauna-modal", "selva-fauna-modal-titulo"];
        if (document.body.classList.contains("eco-portada") && oldFaunaAnchors.includes(id)
            && faunaGroups.includes(legacyFauna.get("fauna")) && legacyFauna.get("especie")) {
            const destination = new URL("fauna.html", location.href);
            destination.search = location.search;
            destination.hash = "selva-biodiversidad-panel-fauna";
            location.replace(destination.href);
            return;
        }
        const target = document.getElementById(id);
        if (target?.dataset.ecoDestino) location.replace(target.dataset.ecoDestino);
    };
    followLegacyHash(); window.addEventListener("hashchange", followLegacyHash);
    const researchVideo = document.querySelector(".selva-investigaciones-video");
    if (researchVideo) {
        const section = researchVideo.closest("#investigaciones");
        const toggle = section.querySelector("[data-investigaciones-video-toggle]");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const connection = navigator.connection;
        let inView = false;
        let loaded = false;
        let pausedByReader = false;
        let attempt = 0;
        const motionAllowed = () => !reducedMotion.matches && !connection?.saveData && !["slow-2g", "2g"].includes(connection?.effectiveType);
        const updateVideo = () => {
            const token = ++attempt;
            toggle.hidden = !motionAllowed();
            toggle.textContent = pausedByReader ? "Reproducir vídeo de fondo" : "Pausar vídeo de fondo";
            const allowed = inView && !document.hidden && !pausedByReader && motionAllowed();
            if (!allowed) {
                researchVideo.pause();
                section.classList.remove("is-video-playing");
                return;
            }
            if (!loaded) {
                researchVideo.querySelectorAll("source[data-src]").forEach(source => { source.src = source.dataset.src; });
                researchVideo.muted = true;
                researchVideo.load();
                loaded = true;
            }
            researchVideo.play().then(() => {
                if (token === attempt && !researchVideo.paused) section.classList.add("is-video-playing");
            }).catch(() => { if (token === attempt) section.classList.remove("is-video-playing"); });
        };
        toggle.addEventListener("click", () => {
            pausedByReader = !pausedByReader;
            updateVideo();
        });
        researchVideo.addEventListener("error", () => section.classList.remove("is-video-playing"));
        researchVideo.addEventListener("waiting", () => section.classList.remove("is-video-playing"));
        researchVideo.addEventListener("playing", () => {
            if (motionAllowed() && inView && !document.hidden && !pausedByReader) section.classList.add("is-video-playing");
        });
        reducedMotion.addEventListener("change", updateVideo);
        connection?.addEventListener("change", updateVideo);
        document.addEventListener("visibilitychange", updateVideo);
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(entries => { inView = entries[0].isIntersecting; updateVideo(); }, { threshold: 0.05 }).observe(section);
        } else { inView = true; updateVideo(); }
    }

    const currentYear = document.querySelector("#selva-anio-actual");
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    const storyModal = document.querySelector("#selva-historia-modal");
    if (storyModal) {
        window.ecoDialog.register(storyModal, { closeSelector: '.selva-historia-cerrar' });
        document.querySelectorAll("#sabias-que .selva-flip-card").forEach((card) => {
            const button = card.querySelector(".selva-flip-toggle");
            const content = card.querySelector(".selva-flip-back");
            if (!button || !content) return;
            content.hidden = true;
            button.removeAttribute("aria-pressed");
            button.setAttribute("aria-haspopup", "dialog");
            button.setAttribute("aria-controls", "selva-historia-modal");
            const cue = document.createElement("span");
            cue.className = "selva-historia-descubrir";
            cue.textContent = {
                Flora: "Conocer la castaña →", Fauna: "Leer sobre el jaguar →",
                Ecosistemas: "Distinguir los ambientes →", Agua: "Comprender las cochas →",
                Ambiente: "Reconocer las presiones →", Conservación: "Conocer el uso sostenible →"
            }[button.querySelector(".selva-flip-categoria").textContent] || "Leer esta historia →";
            cue.setAttribute("aria-hidden", "true");
            button.querySelector(".selva-flip-frente-texto").append(cue);
            button.addEventListener("click", () => {
                if (storyModal.open || !content.textContent.trim()) return;
                storyModal.querySelector(".selva-historia-categoria").textContent = button.querySelector(".selva-flip-categoria").textContent;
                storyModal.querySelector("#selva-historia-titulo").textContent = button.querySelector(".selva-flip-frente-titulo").textContent;
                const visual = storyModal.querySelector(".selva-historia-visual");
                const illustration = button.querySelector("img, .eco-story-art");
                if (!illustration) return;
                const picture = illustration.cloneNode(true);
                picture.removeAttribute("sizes");
                visual.replaceChildren(picture);
                const credit = button.querySelector(".selva-curiosidad-foto-credito, .selva-curiosidad-credito");
                if (credit) visual.append(credit.cloneNode(true));
                // Clonar mantiene texto, etiquetas, enlaces y todos los atributos de las fuentes.
                const body = storyModal.querySelector(".selva-historia-cuerpo");
                body.replaceChildren(...[...content.childNodes].map((node) => node.cloneNode(true)));
                window.ecoDialog.open(storyModal, button);
            });
        });

    }

    document.querySelectorAll(".selva-introduccion-accesos a").forEach(access => {
        let microTimer;
        access.addEventListener("pointerdown", event => {
            if (event.pointerType !== "touch") return;
            clearTimeout(microTimer); access.classList.remove("is-micro-active");
            void access.offsetWidth; access.classList.add("is-micro-active");
            microTimer = setTimeout(() => access.classList.remove("is-micro-active"), 2200);
        });
    });

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    const backToTop = document.querySelector(".selva-volver-arriba");
    if (backToTop) {
        const footer = document.querySelector("footer");
        const updateBackToTop = () => {
            const footerBounds = footer?.getBoundingClientRect();
            const footerIsVisible = footerBounds
                ? footerBounds.top < window.innerHeight && footerBounds.bottom > 0
                : false;
            backToTop.classList.toggle("is-visible", window.scrollY > 360 && !footerIsVisible);
        };

        window.addEventListener("scroll", updateBackToTop, { passive: true });
        updateBackToTop();

        backToTop.addEventListener("click", () => {
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth";
            window.scrollTo({ top: 0, behavior });
        });
    }
});
