/* Visor y lectura de Territorio: conserva los datos cartográficos originales. */
document.addEventListener("DOMContentLoaded", () => {
    const revealReference = () => {
        let target; try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
        if (!target || target.matches(".eco-legacy-bridge")) return;
        let ancestor = target;
        while (ancestor) { if (ancestor.localName === "details") ancestor.open = true; ancestor = ancestor.parentElement; }
        requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    };
    revealReference(); window.addEventListener("hashchange", revealReference);
    const territory = document.querySelector(".selva-territorio-layout");
    if (territory) {
        let exploreTopic = null, pendingTopic = null;
        let requestedMode = null;
        let topics, forestData, forestDescriptions, lectura, atlasPresentation, administrativeData;
        let origin = null;
        const returnOrigin = territory.querySelector(".territorio-retorno");
        returnOrigin.addEventListener("click", () => {
            if (!origin?.button.isConnected) return;
            const previous = origin; origin = null; returnOrigin.hidden = true;
            window.scrollTo({ top: previous.y, behavior: "instant" });
            previous.button.focus({ preventScroll: true });
        });
        const sourceModal = document.getElementById("selva-territorio-fuentes-modal");
        const sourceBody = sourceModal.querySelector(".selva-territorio-fuentes-modal-cuerpo");
        window.ecoDialog.register(sourceModal, { closeSelector: '.selva-territorio-fuentes-cerrar' });
        const openSources = (trigger, content, title, type) => {
            if (document.querySelector("dialog[open]")) return;
            sourceBody.replaceChildren(...[...content.childNodes].filter(child => child.nodeName !== "SUMMARY").map(child => child.cloneNode(true)));
            sourceModal.querySelector("h3").textContent = title; sourceModal.dataset.sourceType = type;
            window.ecoDialog.open(sourceModal, trigger);
        };
        territory.closest("#explora-madre-de-dios").querySelector(".selva-territorio-fuentes-abrir").addEventListener("click", event => {
            const content = territory.closest("#explora-madre-de-dios").querySelector(".selva-territorio-fuentes");
            openSources(event.currentTarget, content, "Fuentes y metodología del mapa", "metodologia");
        });

        const initializeTerritory = () => {
            Object.assign(topics, forestData.topics);
            const forestCategories = forestData.categories;
            const svg = territory.querySelector(".selva-territorio-svg");
            const canvas = territory.querySelector(".selva-territorio-canvas");
            const scenes = [...svg.querySelectorAll("[data-territorio-scene]")];
            let features = [...svg.querySelectorAll("[data-mapa-feature]")];
            const options = territory.querySelector(".selva-territorio-opciones");
            const card = territory.querySelector(".selva-territorio-ficha");
            const legend = territory.querySelector(".selva-territorio-leyenda");
            const tooltip = territory.querySelector(".selva-territorio-tooltip");
            const helper = territory.querySelector(".selva-territorio-ayuda");
            const resetButton = territory.querySelector(".territorio-restablecer");
            const layerStatus = territory.querySelector("[data-territorio-capas-status]");
            const searchHost = territory.querySelector("[data-territorio-buscador]");
            const layersPanel = territory.querySelector('[data-atlas-panel="capas"]');
            const detailPanel = territory.querySelector('[data-atlas-panel="ficha"]');
            if (matchMedia("(max-width: 700px)").matches) {
                [layersPanel, detailPanel].forEach(panel => { if (panel) panel.open = false; });
            }
            const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
            const thematicInputs = [...territory.querySelectorAll("[data-territorio-capa]")];
            const overlayInputs = [...territory.querySelectorAll("[data-territorio-overlay-toggle]")];
            const allLayerInputs = [...overlayInputs, ...thematicInputs];
            const enabledLayers = new Set();
            const activationOrder = [];
            const overlayLabels = [];
            const activeFilters = { anp: "todos", humedales: "todos" };
            const sourceNames = {
                provincias: "Base administrativa de referencia",
                distritos: "Base administrativa de referencia",
                bosques: "MINAM · 2015",
                rios: "RIOS_PRINCIPALES e Hidrografia_mdd · trazados. RioPrin aporta el contexto registrado.",
                humedales: "Gobierno Regional Madre de Dios · MasaAgua",
                anp: "SERNANP · GeoSERNANP · consulta del 5 de octubre de 2026"
            };
            const layerMethods = { provincias: 3, distritos: 3, bosques: 1, rios: 2, humedales: 2, anp: 4 };
            const modes = {
                provincias: { name: "Provincias", phrase: "Tres provincias de Madre de Dios.", intro: "Selecciona una provincia para ubicarla y consultar el alcance de sus datos.", icon: "mapas", keys: [], note: "Límites de referencia educativa; entidad generadora, fecha y escala no documentadas." },
                distritos: { name: "Distritos", phrase: "Once distritos organizados por provincia.", intro: "Busca o selecciona un distrito para reconocer su ubicación.", icon: "mapas", keys: [], note: "Límites de referencia educativa; no sustituyen cartografía demarcatoria oficial." },
                bosques: { name: "Bosques y cobertura", phrase: "Cobertura vegetal · MINAM, 2015.", intro: "Explora las 27 categorías originales presentes en el recorte de Madre de Dios.", icon: "bosques", keys: forestCategories.map(category => category.id), note: "Cartografía publicada en 2015. No representa necesariamente el estado actual del territorio." },
                rios: { name: "Ríos", phrase: "Seis cursos de agua documentados.", intro: "Selecciona un río para seguir el trazado disponible y consultar su registro.", icon: "rios", keys: ["madre", "tambopata", "inambari", "piedras", "manu", "heath"], note: "El grosor gráfico no representa anchura ni caudal. La selección no abarca toda la red hidrográfica." },
                humedales: { name: "Humedales", phrase: "Lagunas y pantanos registrados.", intro: "Filtra o busca los registros de MasaAgua disponibles.", icon: "humedales", keys: [], note: "La clasificación distingue lagunas y pantanos; no identifica aguajales por sí sola." },
                anp: { name: "Áreas naturales protegidas", phrase: "Seis ANP nacionales con territorio en Madre de Dios.", intro: "Filtra por categoría y selecciona un área para comparar su superficie total con la porción departamental.", icon: "conservacion", keys: [], note: "Geometrías SERNANP recortadas para la vista. No incluyen ACP ni sustituyen documentos legales." }
            };

            const slug = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            const formatHectares = value => {
                const [whole, decimals] = Number(value).toFixed(2).split(".");
                return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + decimals + " ha";
            };
            administrativeData.provinces.features.forEach((feature, index) => {
                const key = "provincia-" + slug(feature.properties.provincia);
                modes.provincias.keys.push(key);
                topics[key] = {
                    name: feature.properties.provincia, mode: "provincias",
                    text: "Provincia representada mediante la base administrativa disponible en el proyecto.",
                    metadata: [["Provincia", feature.properties.provincia], ["Distritos asociados", String(feature.properties.distritos_fid?.length || "No documentado")], ["Fuente", sourceNames.provincias], ["Fecha y escala", "No documentadas"], ["Uso", "Referencia educativa; no demarcación legal"]],
                    regionLink: "region.html#conoce-provincia-" + slug(feature.properties.provincia),
                    regionLabel: "Consultar la provincia en Nuestra región", overlayIndex: index
                };
            });
            administrativeData.districts.features.forEach((feature, index) => {
                const key = "distrito-" + index + "-" + slug(feature.properties.distrito_);
                modes.distritos.keys.push(key);
                topics[key] = {
                    name: feature.properties.distrito_, mode: "distritos",
                    text: "Distrito representado mediante la base administrativa disponible en el proyecto.",
                    metadata: [["Distrito", feature.properties.distrito_], ["Provincia", feature.properties.provincia], ["Situación del límite", feature.properties.situac_lim || "No documentada"], ["Validación registrada", feature.properties.validado || "No documentada"], ["Fecha y escala", "No documentadas"], ["Uso", "Referencia educativa; no demarcación legal"]],
                    regionLink: "region.html#conoce-distrito-" + slug(feature.properties.distrito_),
                    regionLabel: "Ubicar el distrito en Nuestra región", overlayIndex: index
                };
            });
            administrativeData.anp.features.forEach((feature, index) => {
                const properties = feature.properties;
                const key = "anp-" + properties.id;
                modes.anp.keys.push(key);
                topics[key] = {
                    name: properties.nombre, mode: "anp", category: properties.categoria, anpId: properties.id,
                    text: "Área natural protegida de administración nacional con territorio dentro de Madre de Dios.",
                    metadata: [["Categoría", properties.categoria], ["Código", properties.codigo], ["Departamentos", properties.departamentos.join(" · ")], ["Superficie total del ANP", formatHectares(properties.total_ha)], ["Dentro de Madre de Dios", formatHectares(properties.mdd_ha)], ["Fuente cartográfica", "SERNANP · GeoSERNANP"], ["Consulta", "5 de octubre de 2026"], ["Alcance", "La geometría del visor está recortada a Madre de Dios; las superficies proceden de fuentes oficiales y no se calculan desde el dibujo"]],
                    source: "areas-protegidas.html#ficha-" + properties.id, reference: "Abrir ficha documentada del ANP", overlayIndex: index
                };
            });
            modes.humedales.keys = Object.keys(topics).filter(key => topics[key].mode === "humedales").sort((a, b) => topics[a].name.localeCompare(topics[b].name, "es"));

            let activeMode = null, selectedKey = null, selectionOrigin = null, zoomFrame = 0, lastDragAt = 0;
            let view = [0, 0, 600, 510];
            let forestPromise = null, forestReady = false, forestError = "", overlayError = "";
            const overlayPromises = new Map(), readyOverlays = new Set();
            const overlayFiles = { provincias: "datos/presentacion/provincias.svg", distritos: "datos/presentacion/distritos.svg", anp: "datos/presentacion/anp.svg" };
            const labelLayer = svg.querySelector(".selva-territorio-etiquetas");
            const scaleElement = territory.querySelector(".selva-territorio-escala");
            const metresPerSvgUnit = atlasPresentation.metros_por_unidad_svg;
            svg.querySelector(".selva-territorio-colindantes")?.setAttribute("aria-hidden", "true");
            svg.querySelectorAll(".selva-territorio-provincias-limites,.selva-territorio-provincias-nombres").forEach(layer => layer.style.display = "none");
            const contextLabels = [...svg.querySelectorAll(".selva-territorio-colindantes text")].map(text => ({ text, anchor: { x: Number(text.getAttribute("x")), y: Number(text.getAttribute("y")) }, priority: 5, size: 10 }));
            const pointLabels = new Map(atlasPresentation.etiquetas.filter(item => item.id).map(item => [item.id, item]));
            const labelSettings = { madre: [.53, 18, -19], tambopata: [.5, 14, 22], inambari: [.72, -35, 22], piedras: [.48, 18, -22], manu: [.52, -32, -20], heath: [.45, -30, -15] };
            const mapLabels = Object.entries(labelSettings).map(([key, settings]) => {
                const visual = svg.querySelector(`[data-mapa-feature="${key}"] .selva-territorio-rio-linea`);
                const path = visual.localName === "use" ? svg.querySelector(visual.getAttribute("href")) : visual;
                const group = document.createElementNS(svg.namespaceURI, "g");
                const text = document.createElementNS(svg.namespaceURI, "text");
                group.dataset.mapLabel = key; text.textContent = topics[key].name.replace("Río ", ""); group.append(text); labelLayer.append(group);
                return { key, path, group, text, settings };
            });
            const selectedLabel = document.createElementNS(svg.namespaceURI, "text"); labelLayer.append(selectedLabel);
            const outline = svg.querySelector(".selva-territorio-limite").cloneNode(true);
            outline.removeAttribute("class"); outline.classList.add("eco-atlas-boundary"); outline.setAttribute("aria-hidden", "true"); svg.insertBefore(outline, labelLayer);

            const node = (tag, className, text) => {
                const element = document.createElement(tag); if (className) element.className = className; if (text !== undefined && text !== null) element.textContent = text; return element;
            };
            const icon = key => {
                const element = document.createElementNS("http://www.w3.org/2000/svg", "svg"); element.setAttribute("viewBox", "0 0 24 24"); element.setAttribute("aria-hidden", "true");
                const use = document.createElementNS(element.namespaceURI, "use"); use.setAttribute("href", "#territorio-icono-" + key); element.append(use); return element;
            };
            const inputForMode = mode => allLayerInputs.find(input => (input.dataset.territorioCapa || input.dataset.territorioOverlayToggle) === mode);
            const isEnabled = mode => enabledLayers.has(mode);
            const visibleKeys = mode => {
                if (mode === "humedales" && activeFilters.humedales !== "todos") return modes.humedales.keys.filter(key => topics[key].waterType === activeFilters.humedales);
                if (mode === "anp" && activeFilters.anp !== "todos") return modes.anp.keys.filter(key => topics[key].category === activeFilters.anp);
                return modes[mode]?.keys || [];
            };
            const updateStatus = () => {
                const names = activationOrder.filter(isEnabled).map(mode => modes[mode].name);
                layerStatus.textContent = (names.length ? "Capas visibles: " + names.join(" · ") + "." : "Vista general lista. No hay capas temáticas activadas.") +
                    (overlayPromises.size ? " Cargando contornos…" : "") + (forestPromise ? " Cargando cobertura MINAM 2015…" : "") +
                    (overlayError ? " " + overlayError : "") + (forestError ? " " + forestError : "");
            };
            const updateScale = () => {
                const matrix = svg.getScreenCTM(); if (!matrix) return; window.ecoAtlas.scale(svg, scaleElement, metresPerSvgUnit); territory.classList.toggle("is-zoomed", view[2] < 599);
            };
            const updateMapLabels = () => {
                const zoom = 600 / view[2];
                const candidates = contextLabels.map(item => ({ ...item, visible: zoom < 1.45 }));
                mapLabels.forEach(({ key, path, group, text, settings }) => {
                    const point = path.getPointAtLength(path.getTotalLength() * settings[0]);
                    candidates.push({ text, group, anchor: {x: point.x, y: point.y}, offsets: [[settings[1], settings[2]], [0, -14], [0, 14]], priority: key === selectedKey ? 100 : 70, size: key === selectedKey ? 13 : 11, visible: isEnabled("rios") });
                });
                const selectedPoint = pointLabels.get(selectedKey);
                selectedLabel.textContent = selectedKey && topics[selectedKey] ? topics[selectedKey].name : "";
                candidates.push({ text: selectedLabel, anchor: selectedPoint || {x: 0, y: 0}, priority: 100, size: 13, visible: Boolean(selectedPoint && selectedKey && isEnabled(topics[selectedKey].mode)) });
                overlayLabels.forEach(item => candidates.push({ ...item, visible: isEnabled(item.layer) && (item.key === selectedKey || item.layer === "provincias" || zoom >= (item.layer === "anp" ? 1.35 : 1.75)), size: item.layer === "provincias" ? 11.5 : 10, priority: item.key === selectedKey ? 100 : item.layer === "provincias" ? 65 : 35 }));
                window.ecoAtlas.labels(svg, candidates, [...canvas.querySelectorAll(".selva-territorio-ubicacion,.selva-territorio-brujula,.selva-territorio-controles,.selva-territorio-escala")]);
            };
            const setView = (next, animate = true) => {
                cancelAnimationFrame(zoomFrame); const before = [...view], started = performance.now();
                const draw = time => {
                    const progress = !animate || reducedMotion.matches ? 1 : Math.min(1, (time - started) / 420); const eased = 1 - Math.pow(1 - progress, 3);
                    view = before.map((value, index) => value + (next[index] - value) * eased); svg.setAttribute("viewBox", view.join(" ")); updateMapLabels(); updateScale();
                    territory.querySelector('[data-territorio-zoom="out"]').disabled = view[2] >= 599; territory.querySelector('[data-territorio-zoom="in"]').disabled = view[2] <= 301;
                    if (progress < 1) zoomFrame = requestAnimationFrame(draw);
                }; zoomFrame = requestAnimationFrame(draw);
            };
            const zoomFeature = feature => {
                const box = feature.getBBox(); const width = Math.min(570, Math.max(600 / 1.8, box.width + 90, (box.height + 90) * 600 / 510)); const height = width * 510 / 600;
                setView([Math.max(0, Math.min(600 - width, box.x + box.width / 2 - width / 2)), Math.max(0, Math.min(510 - height, box.y + box.height / 2 - height / 2)), width, height]);
            };
            const forestColors = Object.fromEntries(forestData.categories.map(category => [category.id, category.color]));
            const displayPalette = {"Ano-ba":"#c4b396","Bca":"#234c3b","Bca-pa":"#667b39","Bcb":"#499367","Bcb-cas":"#9c8057","Bcb-pa":"#8eb363","Bcb-Shi":"#256665","Bllm":"#659e95","Bm":"#294d52","Bm-al":"#abc0b6","Bm-ba":"#44756a","Bm-ba-pa":"#b3be75","Bm-pa":"#496526","Bm-mo":"#76845f","Bta":"#71a48f","Bta-cas":"#baa06c","Bta-pa":"#a6cb8f","Btb":"#318f99","Btb-cas":"#d3c68a","Btb-pa":"#7cbdb0","Bi-pal":"#87944b","L/Co":"#78b8c2","Pac":"#b6a250","Pj":"#d5c493","R":"#408899","Sahi-pal":"#c7d6a0","Is":"#9cafa3"};
            forestData.categories.forEach(category => forestColors[category.id] = displayPalette[category.codigo_original] || category.color);
            const filterForest = key => svg.querySelectorAll("#territorio-bosques-capa [data-forest-category],#territorio-bosques-capa [data-bosque-tipo]").forEach(polygon => {
                const category = (polygon.dataset.bosqueTipo || polygon.dataset.forestCategory).replace("tierra-firme", "tierra"); const selected = !key || category === key;
                if (forestColors[category]) polygon.style.fill = forestColors[category]; polygon.style.opacity = selected ? ".9" : ".12"; polygon.classList.toggle("is-selected", Boolean(key && selected));
            });
            const bindFeature = feature => {
                if (feature.dataset.territorioBound === "true") return; feature.dataset.territorioBound = "true";
                const available = () => feature.getAttribute("aria-hidden") !== "true" && isEnabled(feature.dataset.mapaModo);
                feature.addEventListener("click", () => { if (available() && performance.now() - lastDragAt >= 250) select(feature.dataset.mapaFeature, feature); });
                feature.addEventListener("keydown", event => { if (available() && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); select(feature.dataset.mapaFeature, feature); } });
                feature.addEventListener("pointerenter", event => { if (available()) highlight(feature.dataset.mapaFeature, event); });
                feature.addEventListener("pointermove", event => { if (available()) labelFeature(feature.dataset.mapaFeature, event); });
                feature.addEventListener("pointerleave", () => highlight(null)); feature.addEventListener("focus", () => { if (available()) highlight(feature.dataset.mapaFeature); }); feature.addEventListener("blur", () => highlight(null));
            };
            const loadForest = () => {
                if (forestReady) return Promise.resolve(); if (forestPromise) return forestPromise; forestError = "";
                forestPromise = (async () => {
                    const response = await fetch(window.ecoResourceURL("datos/presentacion/bosques.svg")); if (!response.ok) throw new Error("Cobertura: HTTP " + response.status);
                    const doc = new DOMParser().parseFromString(await response.text(), "image/svg+xml"); const incoming = [...doc.querySelectorAll("[data-mapa-feature]")];
                    if (doc.querySelector("parsererror") || incoming.length !== forestData.categories.length) throw new Error("Cobertura incompleta");
                    incoming.forEach(group => { const target = features.find(feature => feature.dataset.mapaFeature === group.dataset.mapaFeature); if (!target) throw new Error("Categoría ausente"); [...group.children].filter(child => child.localName === "path").forEach(path => target.append(document.importNode(path, true))); });
                    forestReady = true; filterForest(selectedKey && topics[selectedKey]?.mode === "bosques" ? selectedKey : null);
                })().catch(error => { console.error("No se pudo cargar la cobertura:", error); forestError = "No se pudo cargar la cobertura. Desactiva y activa Bosques para volver a intentar."; })
                    .finally(() => { forestPromise = null; updateStatus(); updateFeatures(); }); updateStatus(); return forestPromise;
            };
            const overlayRecord = (name, index) => {
                const key = modes[name].keys[index]; const point = atlasPresentation.etiquetas.filter(item => item.capa === name)[index]; return { key, point };
            };
            const loadOverlay = name => {
                if (readyOverlays.has(name)) return Promise.resolve(); if (overlayPromises.has(name)) return overlayPromises.get(name); overlayError = "";
                const promise = (async () => {
                    const response = await fetch(window.ecoResourceURL(overlayFiles[name])); if (!response.ok) throw new Error("HTTP " + response.status);
                    const doc = new DOMParser().parseFromString(await response.text(), "image/svg+xml"); const original = doc.querySelector(`[data-territorio-overlay="${name}"]`);
                    if (doc.querySelector("parsererror") || !original) throw new Error("Capa inválida: " + name);
                    const group = document.importNode(original, true); group.setAttribute("clip-path", "url(#territorio-limite-clip)"); group.removeAttribute("pointer-events"); group.dataset.territorioOverlay = name;
                    [...group.children].filter(child => child.localName === "path").forEach((path, index) => {
                        const { key, point } = overlayRecord(name, index); if (!key) return; path.dataset.mapaFeature = key; path.dataset.mapaModo = name; path.classList.add("territorio-overlay-feature", "territorio-overlay-feature--" + name);
                        if (name === "anp") {
                            path.dataset.anpCategoria = topics[key].category;
                            const anpType = topics[key].category === "Parque Nacional" ? "pn" : topics[key].category === "Reserva Nacional" ? "rn" : "rc";
                            path.classList.add("territorio-overlay-feature--anp-" + anpType);
                            path.style.strokeDasharray = anpType === "pn" ? "none" : anpType === "rn" ? "9 4" : "3 4";
                        }
                        features.push(path); bindFeature(path);
                        if (point) { const text = document.createElementNS(svg.namespaceURI, "text"); text.textContent = topics[key].name.replace(/^Parque Nacional (del |de )?/i, "").replace(/^Reserva (Nacional|Comunal) /i, ""); labelLayer.append(text); overlayLabels.push({text, anchor: point, layer: name, key}); }
                    });
                    labelLayer.parentElement.insertBefore(group, labelLayer); readyOverlays.add(name);
                })().catch(error => { console.error("No se pudo cargar la capa:", error); inputForMode(name).checked = false; enabledLayers.delete(name); overlayError = "No se pudo cargar " + modes[name].name + ". Activa su casilla para volver a intentar."; })
                    .finally(() => { overlayPromises.delete(name); updateScenes(); updateFeatures(); updateLegend(); updateMapLabels(); updateStatus(); });
                overlayPromises.set(name, promise); updateStatus(); return promise;
            };
            const updateScenes = () => {
                const setVisible = (group, visible) => {
                    group.style.display = visible ? "" : "none";
                    group.style.pointerEvents = visible ? "" : "none";
                    group.setAttribute("aria-hidden", String(!visible));
                    group.toggleAttribute("inert", !visible);
                };
                scenes.forEach(scene => setVisible(scene, isEnabled(scene.dataset.territorioScene)));
                overlayInputs.forEach(input => {
                    const mode = input.dataset.territorioOverlayToggle;
                    svg.querySelectorAll(`[data-territorio-overlay="${mode}"]`).forEach(group => setVisible(group, isEnabled(mode)));
                });
                updateStatus();
            };
            const updateFeatures = () => {
                const allowed = new Set(activeMode ? visibleKeys(activeMode) : []);
                features.forEach(feature => {
                    const key = feature.dataset.mapaFeature, mode = feature.dataset.mapaModo;
                    const visible = isEnabled(mode) && (mode !== "bosques" || modes.bosques.keys.includes(key)) && (mode !== "humedales" || activeMode !== "humedales" || allowed.has(key)) && (mode !== "anp" || activeMode !== "anp" || allowed.has(key));
                    feature.style.display = visible ? "" : "none"; feature.style.pointerEvents = visible ? "" : "none"; feature.setAttribute("aria-hidden", String(!visible)); feature.tabIndex = visible ? 0 : -1; feature.classList.toggle("is-selected", visible && selectedKey === key);
                    if (visible) { feature.setAttribute("role", "button"); feature.setAttribute("aria-label", "Explorar " + topics[key].name); feature.setAttribute("aria-pressed", String(selectedKey === key)); } else { feature.removeAttribute("role"); feature.removeAttribute("aria-pressed"); feature.classList.remove("is-highlighted"); }
                }); territory.classList.toggle("has-selection", Boolean(selectedKey));
            };
            const updateLegend = () => {
                legend.replaceChildren();
                const sample = (swatchClass, text, color) => {
                    const item = node("span", "selva-territorio-leyenda-item");
                    const swatch = node("i", swatchClass);
                    swatch.setAttribute("aria-hidden", "true");
                    if (color) swatch.style.backgroundColor = color;
                    item.append(swatch, node("span", "", text));
                    return item;
                };
                const symbol = (kind, text) => sample("selva-territorio-muestra selva-territorio-muestra--" + kind, text);
                const group = (title, ...items) => {
                    const section = node("div", "atlas-leyenda-grupo");
                    section.append(node("strong", "eco-atlas-legend-heading", title), ...items);
                    legend.append(section);
                };
                if (isEnabled("provincias")) group("Provincias", symbol("provincias", "Límite provincial de referencia"));
                if (isEnabled("distritos")) group("Distritos", symbol("distritos", "Límite distrital de referencia"));
                if (isEnabled("bosques")) {
                    const selectedForest = selectedKey && topics[selectedKey]?.mode === "bosques";
                    const forestSample = selectedForest
                        ? sample("selva-territorio-color", topics[selectedKey].name, forestColors[selectedKey])
                        : sample("selva-territorio-color selva-territorio-color--grupo", "27 categorías. Consulta los colores en Registros y ficha.");
                    group("Cobertura vegetal · MINAM, 2015", forestSample);
                }
                if (isEnabled("rios")) group("Ríos", symbol("rio", "Curso representado"));
                if (isEnabled("humedales")) group("Humedales", symbol("laguna", "Laguna"), symbol("pantano", "Pantano"));
                if (isEnabled("anp")) group("Áreas naturales protegidas",
                    symbol("anp-pn", "Parque nacional"), symbol("anp-rn", "Reserva nacional"), symbol("anp-rc", "Reserva comunal"));
                if (!legend.childElementCount) legend.append(node("span", "", "Contorno departamental de referencia. Capas temáticas desactivadas."));
            };
            const labelFeature = (key, event) => {
                const feature = features.find(item => item.dataset.mapaFeature === key); if (!feature || feature.getAttribute("aria-hidden") === "true") return;
                tooltip.textContent = topics[key].registeredName === null ? topics[key].waterType : topics[key].name; tooltip.hidden = false;
                const rect = canvas.getBoundingClientRect(); let x = event?.clientX, y = event?.clientY;
                if (x === undefined) { const box = feature.getBBox(), matrix = feature.getScreenCTM(), point = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(matrix); x = point.x; y = point.y; }
                tooltip.style.left = Math.max(10, Math.min(rect.width - tooltip.offsetWidth - 10, x - rect.left + 12)) + "px"; tooltip.style.top = Math.max(12, Math.min(rect.height - 42, y - rect.top - 34)) + "px";
            };
            const highlight = (key, event) => { features.forEach(feature => feature.classList.toggle("is-highlighted", feature.dataset.mapaFeature === key)); mapLabels.forEach(label => label.group.classList.toggle("is-highlighted", label.key === key)); if (key) labelFeature(key, event); else tooltip.hidden = true; };
            const appendLearning = (key, target) => {
                const topic = topics[key]; if (!["bosques", "rios", "humedales"].includes(topic.mode)) return;
                const more = node("details", "territorio-ficha-aprender"); more.append(node("summary", "", "Comprender esta capa")); const dl = node("dl", ""); const add = (label, value) => dl.append(node("dt", "", label), node("dd", "", value));
                if (topic.mode === "rios" && lectura.rios[key]) { const record = lectura.rios[key]; add("Ubicación del trazado", lectura.ubicacion); add("Importancia", record.importancia); add("Ambientes relacionados", record.ambientes); add("Biodiversidad y alcance", record.biodiversidad); add("Áreas protegidas relacionadas", record.anp); add("Cambios que estudiar", lectura.amenazas); more.append(dl); }
                else if (topic.mode === "humedales" && lectura.humedales[topic.waterType]) { const record = lectura.humedales[topic.waterType]; add("Características y límites", record.caracteristicas); add("Importancia", record.importancia); add("Vegetación", record.vegetacion); add("Fauna", record.fauna); more.append(dl); }
                else if (topic.mode === "bosques") {
                    const education = forestDescriptions.categorias[key];
                    if (!education) return;
                    more.firstChild.textContent = "Descripción en la memoria de MINAM";
                    more.append(node("p", "", education.descripcion));
                }
                target.append(more);
            };
            const metadataFields = {
                provincias: ["Distritos asociados", "Fecha y escala", "Uso"],
                distritos: ["Provincia", "Situación del límite", "Validación registrada", "Fecha y escala"],
                bosques: ["Código original", "Año de publicación", "Escala de publicación"],
                rios: ["Capa del trazado", "Fecha del trazado", "Cuenca (RioPrin)", "Fecha de registro (RioPrin)"],
                humedales: ["Tipo registrado", "Fecha del registro"],
                anp: ["Categoría", "Superficie total del ANP", "Dentro de Madre de Dios", "Alcance"]
            };
            const metadataList = rows => {
                const list = node("dl", "selva-territorio-metadatos");
                rows.forEach(([label, value]) => list.append(node("dt", "", label), node("dd", "", value)));
                return list;
            };
            const relatedLinks = {
                bosques: [["#territorio-bosques", "Leer sobre los bosques amazónicos"]],
                rios: [["#territorio-rios", "Leer sobre los ríos amazónicos"]],
                humedales: [["#territorio-humedales", "Leer sobre los humedales amazónicos"]]
            };
            const linkList = links => {
                const list = node("ul", "territorio-ficha-enlaces");
                for (const [href, label] of links) {
                    const row = node("li");
                    const link = node("a", "selva-territorio-registro-abrir", label);
                    link.href = href;
                    row.append(link);
                    list.append(row);
                }
                return list;
            };
            const cardBlock = (title, ...content) => {
                const block = node("div", "territorio-ficha-bloque");
                block.append(node("h4", "", title), ...content);
                return block;
            };
            function returnFromCard() {
                const key = selectedKey;
                const previous = selectionOrigin;
                clearSelection();
                const result = [...options.querySelectorAll("[data-territorio-tema]")].find(button => button.dataset.territorioTema === key);
                const target = previous?.isConnected ? previous : result || options.querySelector(".territorio-busqueda");
                if (target) {
                    for (let panel = target.closest("details"); panel; panel = panel.parentElement.closest("details")) panel.open = true;
                    target.focus();
                }
            }
            const showCard = key => {
                territory.classList.toggle("has-element-selection", Boolean(key));
                if (!activeMode) {
                    const hint = node("div", "selva-territorio-ficha-ayuda");
                    hint.append(node("h3", "", "Vista general de Madre de Dios"), node("p", "", "Activa una capa o busca un nombre en el Atlas para consultar su ficha."));
                    card.replaceChildren(hint);
                    return;
                }
                const data = modes[activeMode];
                if (!key) {
                    const hint = node("div", "selva-territorio-ficha-ayuda");
                    hint.append(icon(data.icon), node("h3", "", "Explora " + data.name.toLowerCase()), node("p", "", data.note));
                    card.replaceChildren(hint);
                    return;
                }
                const topic = topics[key];
                const mode = topic.mode;
                const labels = { provincias: "Provincia", distritos: "Distrito", bosques: "Categoría de cobertura vegetal", rios: "Río", humedales: topic.waterType || "Humedal", anp: topic.category };
                const type = node("span", "selva-territorio-tipo-ficha", labels[mode]);
                const heading = node("h3", "", topic.name);
                heading.tabIndex = -1;
                const back = node("button", "selva-territorio-ficha-volver", "← Volver a la lista");
                back.type = "button";
                back.addEventListener("click", returnFromCard);

                const fields = metadataFields[mode];
                const mainRows = topic.metadata.filter(([label]) => fields.includes(label));
                const education = mode === "bosques" ? forestDescriptions.categorias[key] : null;
                if (education) mainRows.push(["Memoria descriptiva", "Sección " + education.seccion + " · página " + education.pagina]);
                const otherRows = topic.metadata.filter(([label]) => !fields.includes(label));
                const dataBlock = cardBlock("Datos del registro", metadataList(mainRows));
                if (otherRows.length) {
                    const more = node("details", "territorio-ficha-metadatos");
                    more.append(node("summary", "", "Más datos del registro"), metadataList(otherRows));
                    dataBlock.append(more);
                }
                const layer = mode === "bosques" ? "cobertura" : mode;
                const sourceLinks = [
                    ["#atlas-capa-" + layer, "Metadatos de la capa en el Atlas"],
                    ["fuentes-metodologia.html#metodologia-capa-" + layerMethods[mode], "Origen y procesamiento de la capa"]
                ];
                if (mode === "bosques" && topic.source) sourceLinks.push([topic.source, topic.reference]);
                const relations = relatedLinks[mode] || [];
                const articleLinks = [...relations];
                if (relations.length) articleLinks.push(["naturaleza.html#naturaleza-ecosistemas", "Explorar ecosistemas y relaciones en Naturaleza"]);
                if (topic.regionLink) articleLinks.push([topic.regionLink, topic.regionLabel]);
                if (mode === "anp" && topic.source) articleLinks.push([topic.source, topic.reference]);
                if (mode === "anp") articleLinks.push(["areas-protegidas.html#explorar", "Abrir el visor de áreas protegidas"]);
                const context = cardBlock("Contexto territorial", node("p", "territorio-ficha-contexto", topic.text));
                appendLearning(key, context);
                const source = cardBlock("Fuente y alcance", node("p", "", sourceNames[mode]), node("p", "", data.note), linkList(sourceLinks));
                card.replaceChildren(back, type, heading, dataBlock, context, source, cardBlock("Lecturas relacionadas", linkList(articleLinks)));
            };
            const updateOptionsSelection = () => {
                options.querySelectorAll("[data-territorio-tema]").forEach(button => {
                    button.setAttribute("aria-pressed", String(button.dataset.territorioTema === selectedKey));
                });
            };
            const clearSelection = () => {
                selectedKey = null;
                selectionOrigin = null;
                tooltip.hidden = true;
                filterForest(null);
                updateFeatures();
                updateOptionsSelection();
                showCard(null);
                updateLegend();
                updateMapLabels();
            };
            const select = (key, trigger) => {
                const mode = topics[key]?.mode;
                if (!isEnabled(mode)) return;
                if (activeMode !== mode) setMode(mode);
                selectedKey = key;
                selectionOrigin = trigger || null;
                helper.hidden = true;
                if (mode === "bosques") filterForest(key);
                updateFeatures();
                updateOptionsSelection();
                showCard(key);
                updateLegend();
                updateMapLabels();
                tooltip.hidden = true;
                if (detailPanel) detailPanel.open = true;
                if (trigger) {
                    const heading = card.querySelector("h3");
                    heading.focus({ preventScroll: true });
                    heading.scrollIntoView({ block: "nearest", behavior: "instant" });
                }
                const feature = features.find(item => item.dataset.mapaFeature === key);
                if (feature && mode !== "bosques") zoomFeature(feature);
            };
            const normalizeName = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
            const searchableList = (mode, keys, initialQuery) => {
                const searchLabel = node("label", "territorio-busqueda-label", "Buscar en " + modes[mode].name.toLowerCase()); const search = node("input", "territorio-busqueda"); search.type = "search"; search.value = initialQuery; search.placeholder = "Escribe un nombre"; searchLabel.append(search); options.append(searchLabel);
                const count = node("p", "territorio-resultados", keys.length + " registros disponibles"); count.setAttribute("role", "status"); const list = node("div", "territorio-lista-registros"); options.append(count, list);
                const render = () => { const query = normalizeName(search.value.trim()); const filtered = keys.filter(key => normalizeName(topics[key].name).includes(query)); count.textContent = filtered.length + (filtered.length === 1 ? " registro disponible" : " registros disponibles"); list.replaceChildren(); filtered.forEach(key => { const button = node("button", "selva-territorio-acceso"); button.type = "button"; button.dataset.territorioTema = key; button.setAttribute("aria-pressed", String(selectedKey === key)); const badge = mode === "bosques" ? node("i", "selva-territorio-color") : icon(mode === "anp" ? "conservacion" : mode === "humedales" ? (topics[key].waterType === "Laguna" ? "laguna" : "pantano") : modes[mode].icon); if (mode === "bosques") badge.style.backgroundColor = forestColors[key]; const content = node("span", ""); content.append(node("strong", "", topics[key].name)); const secondary = mode === "anp" ? topics[key].category : mode === "distritos" ? topics[key].metadata.find(item => item[0] === "Provincia")?.[1] : mode === "bosques" ? topics[key].micro : mode === "humedales" ? topics[key].waterType : "Seleccionar y ampliar"; content.append(node("small", "", secondary)); button.append(badge, content); button.addEventListener("click", event => select(key, event.currentTarget)); button.addEventListener("pointerenter", event => highlight(key, event)); button.addEventListener("pointerleave", () => highlight(null)); button.addEventListener("focus", () => highlight(key)); button.addEventListener("blur", () => highlight(null)); list.append(button); }); };
                search.addEventListener("input", render); render();
            };
            const buildOptions = (query = "") => {
                options.replaceChildren();
                if (!activeMode) return;
                const mode = activeMode;
                const categories = mode === "anp" ? [
                    ["todos", "Todas"], ["Parque Nacional", "Parques"], ["Reserva Nacional", "Reserva nacional"], ["Reserva Comunal", "Reservas comunales"]
                ] : mode === "humedales" ? [
                    ["todos", "Todos", "humedales"], ["Laguna", "Lagunas", "laguna"], ["Pantano", "Pantanos", "pantano"]
                ] : null;
                if (categories) {
                    const filters = node("div", mode === "anp" ? "territorio-filtros-anp" : "selva-territorio-filtros-agua");
                    filters.setAttribute("role", "group");
                    filters.setAttribute("aria-label", mode === "anp" ? "Filtrar áreas por categoría" : "Filtrar humedales por tipo registrado");
                    categories.forEach(([value, label, glyph]) => {
                        const button = node("button", "");
                        button.type = "button";
                        if (glyph) button.append(icon(glyph));
                        button.append(node("span", "", label));
                        button.setAttribute("aria-pressed", String(activeFilters[mode] === value));
                        button.addEventListener("click", () => {
                            const search = options.querySelector(".territorio-busqueda");
                            const currentQuery = search.value;
                            activeFilters[mode] = value;
                            if (selectedKey && !visibleKeys(mode).includes(selectedKey)) selectedKey = null;
                            updateFeatures();
                            buildOptions(currentQuery);
                            options.querySelector('button[aria-pressed="true"]')?.focus({ preventScroll: true });
                            showCard(selectedKey);
                            updateMapLabels();
                        });
                        filters.append(button);
                    });
                    options.append(filters);
                }
                searchableList(mode, visibleKeys(mode), query);
            };
            const setMode = mode => {
                activeMode = mode; selectedKey = null; tooltip.hidden = true; filterForest(null); territory.dataset.territorioActivo = mode; setView([0, 0, 600, 510], false);
                const data = modes[mode]; territory.querySelector(".selva-territorio-panel-titulo").textContent = data.name; territory.querySelector(".selva-territorio-panel-intro").textContent = data.intro; territory.querySelector(".selva-territorio-escena-titulo").textContent = data.name; territory.querySelector(".selva-territorio-escena-frase").textContent = data.phrase; territory.querySelector(".selva-territorio-nota-escena").textContent = data.note; territory.querySelectorAll(".selva-territorio-modo-icono use,.selva-territorio-panel-icono use").forEach(use => use.setAttribute("href", "#territorio-icono-" + data.icon)); helper.lastChild.textContent = "Selecciona un elemento para consultar su ficha";
                buildOptions(); updateFeatures(); showCard(null); updateLegend(); updateMapLabels();
            };
            const showIdle = () => {
                activeMode = null; selectedKey = null; territory.dataset.territorioActivo = "base"; territory.querySelector(".selva-territorio-panel-titulo").textContent = "Explora una capa"; territory.querySelector(".selva-territorio-panel-intro").textContent = "Elige una capa para ver su leyenda, registros y fuente."; territory.querySelector(".selva-territorio-escena-titulo").textContent = "Vista general"; territory.querySelector(".selva-territorio-escena-frase").textContent = "Madre de Dios · cartografía educativa"; territory.querySelector(".selva-territorio-nota-escena").textContent = "Vista base educativa. Activa una capa para consultar su fecha, procedencia y limitaciones."; territory.querySelectorAll(".selva-territorio-modo-icono use,.selva-territorio-panel-icono use").forEach(use => use.setAttribute("href", "#territorio-icono-mapas")); helper.lastChild.textContent = "Activa una capa para comenzar"; options.replaceChildren(); showCard(null); updateFeatures(); updateLegend(); updateMapLabels();
            };
            const activateMode = async mode => {
                const input = inputForMode(mode); input.checked = true; enabledLayers.add(mode); const oldIndex = activationOrder.indexOf(mode); if (oldIndex >= 0) activationOrder.splice(oldIndex, 1); activationOrder.push(mode);
                if (mode === "bosques") loadForest();
                if (overlayFiles[mode]) await loadOverlay(mode);
                updateScenes(); updateFeatures(); updateLegend(); updateMapLabels();
                const latest = activationOrder.filter(isEnabled).at(-1);
                if (mode === latest && activeMode !== mode) setMode(mode);
            };
            allLayerInputs.forEach(input => input.addEventListener("change", async () => {
                const mode = input.dataset.territorioCapa || input.dataset.territorioOverlayToggle;
                if (input.checked) await activateMode(mode);
                else { enabledLayers.delete(mode); const index = activationOrder.indexOf(mode); if (index >= 0) activationOrder.splice(index, 1); if (selectedKey && topics[selectedKey]?.mode === mode) selectedKey = null; updateScenes(); if (activeMode === mode) { const next = [...activationOrder].reverse().find(isEnabled); if (next) setMode(next); else showIdle(); } else { updateFeatures(); updateLegend(); updateMapLabels(); } }
                updateStatus();
            }));
            if (searchHost) {
                const form = node("form", "atlas-busqueda-form");
                form.setAttribute("role", "search");
                form.setAttribute("aria-label", "Búsqueda cartográfica");
                const label = node("label", "atlas-busqueda-label", "Buscar en el Atlas regional");
                const input = node("input", "territorio-busqueda-global");
                input.type = "search";
                input.placeholder = "Ej. Iberia, río Tambopata";
                input.autocomplete = "off";
                const button = node("button", "atlas-busqueda-enviar", "Buscar");
                button.type = "submit";
                const status = node("p", "atlas-busqueda-estado");
                status.id = "atlas-busqueda-estado";
                status.setAttribute("role", "status");
                input.setAttribute("aria-describedby", status.id);
                const list = node("ul", "atlas-busqueda-resultados");
                const catalog = Object.keys(topics).sort((first, second) => topics[first].name.localeCompare(topics[second].name, "es"));
                let pending = false;
                const revealResult = async (key, trigger) => {
                    if (pending) return;
                    pending = true;
                    const mode = topics[key].mode;
                    try {
                        if (!visibleKeys(mode).includes(key)) {
                            activeFilters[mode] = "todos";
                            if (activeMode === mode) buildOptions(options.querySelector(".territorio-busqueda")?.value);
                        }
                        if (!isEnabled(mode)) {
                            status.textContent = "Cargando " + modes[mode].name.toLowerCase() + "…";
                            await activateMode(mode);
                        }
                        if (!isEnabled(mode)) {
                            status.textContent = "No se pudo cargar la capa. Selecciona el resultado para volver a intentar.";
                            updateStatus();
                            return;
                        }
                        if (mode === "bosques" && !forestReady) {
                            status.textContent = "Cargando cobertura vegetal…";
                            await loadForest();
                        }
                        status.textContent = mode === "bosques" && !forestReady ?
                            "Ficha disponible. No se pudieron cargar sus geometrías." : topics[key].name + " localizado en el mapa.";
                        select(key, trigger);
                        updateStatus();
                    } finally {
                        pending = false;
                    }
                };
                const render = () => {
                    const query = normalizeName(input.value.trim());
                    list.replaceChildren();
                    list.hidden = !query;
                    if (!query) {
                        status.textContent = "";
                        return;
                    }
                    const place = key => {
                        const name = normalizeName(topics[key].name);
                        if (name === query) return 0;
                        return name.startsWith(query) ? 1 : 2;
                    };
                    const matches = catalog.filter(key => normalizeName(topics[key].name).includes(query));
                    matches.sort((first, second) => place(first) - place(second));
                    const limit = 8;
                    status.textContent = matches.length ? (matches.length === 1 ? "1 resultado" : matches.length + " resultados") +
                        (matches.length > limit ? ". Se muestran los primeros 8. Puedes precisar el nombre." : ".") : "No se encontraron coincidencias.";
                    list.hidden = !matches.length;
                    for (const key of matches.slice(0, limit)) {
                        const topic = topics[key];
                        const item = node("li");
                        const hit = node("button", "atlas-busqueda-resultado");
                        hit.type = "button";
                        hit.append(node("strong", "", topic.name), node("small", "", modes[topic.mode].name));
                        hit.dataset.atlasResultado = key;
                        hit.addEventListener("click", event => revealResult(key, event.currentTarget));
                        item.append(hit);
                        list.append(item);
                    }
                };
                input.addEventListener("input", render);
                form.addEventListener("submit", event => {
                    event.preventDefault();
                    render();
                    const hit = list.querySelector("button");
                    if (list.children.length === 1) revealResult(hit.dataset.atlasResultado, input);
                    else if (hit) hit.focus();
                    else input.focus();
                });
                label.append(input);
                const controls = node("div", "atlas-busqueda-controles");
                controls.append(label, button);
                form.append(controls, status, list);
                searchHost.replaceChildren(form);
                render();
            }
            territory.addEventListener("keydown", event => {
                if (event.key !== "Escape" || event.defaultPrevented) return;
                const panel = event.target.closest("details[data-atlas-panel]");
                if (selectedKey && card.contains(event.target)) {
                    event.preventDefault();
                    event.stopPropagation();
                    returnFromCard();
                } else if (panel?.open) {
                    event.preventDefault();
                    event.stopPropagation();
                    panel.open = false;
                    panel.querySelector("summary").focus();
                }
            });
            const layerMode = input => input.dataset.territorioCapa || input.dataset.territorioOverlayToggle;
            const initialLayers = allLayerInputs.filter(input => input.defaultChecked).map(layerMode);
            const clearLayers = () => {
                allLayerInputs.forEach(input => input.checked = false);
                enabledLayers.clear();
                activationOrder.splice(0);
                showIdle();
                updateScenes();
            };
            resetButton.addEventListener("click", () => {
                activeFilters.anp = "todos";
                activeFilters.humedales = "todos";
                tooltip.hidden = true;
                helper.hidden = false;
                filterForest(null);
                setView([0, 0, 600, 510]);
                clearLayers();
                initialLayers.forEach(activateMode);
            });
            features.forEach(bindFeature);
            territory.querySelectorAll("[data-territorio-zoom]").forEach(button => button.addEventListener("click", () => { tooltip.hidden = true; if (button.dataset.territorioZoom === "reset") { setView([0, 0, 600, 510]); return; } const width = Math.max(300, Math.min(600, view[2] * (button.dataset.territorioZoom === "in" ? .8 : 1.25))), height = width * 510 / 600; setView([Math.max(0, Math.min(600 - width, view[0] + (view[2] - width) / 2)), Math.max(0, Math.min(510 - height, view[1] + (view[3] - height) / 2)), width, height]); }));
            let drag = null;
            svg.addEventListener("pointerdown", event => { if (view[2] >= 599 || event.button !== 0) return; drag = {id: event.pointerId, x: event.clientX, y: event.clientY, start: [...view], scale: svg.getScreenCTM().a, moving: false}; });
            svg.addEventListener("pointermove", event => { if (!drag || drag.id !== event.pointerId) return; const dx = event.clientX - drag.x, dy = event.clientY - drag.y; if (!drag.moving && Math.hypot(dx, dy) < 5) return; drag.moving = true; svg.setPointerCapture(event.pointerId); lastDragAt = performance.now(); tooltip.hidden = true; setView([Math.max(0, Math.min(600 - drag.start[2], drag.start[0] - dx / drag.scale)), Math.max(0, Math.min(510 - drag.start[3], drag.start[1] - dy / drag.scale)), drag.start[2], drag.start[3]], false); });
            const finishDrag = event => { if (drag?.moving) { lastDragAt = performance.now(); if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId); } drag = null; }; svg.addEventListener("pointerup", finishDrag); svg.addEventListener("pointercancel", finishDrag);
            svg.addEventListener("keydown", event => { if (view[2] >= 599 || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return; event.preventDefault(); const dx = event.key === "ArrowRight" ? 25 : event.key === "ArrowLeft" ? -25 : 0, dy = event.key === "ArrowDown" ? 25 : event.key === "ArrowUp" ? -25 : 0; setView([Math.max(0, Math.min(600 - view[2], view[0] + dx)), Math.max(0, Math.min(510 - view[3], view[1] + dy)), view[2], view[3]], false); });
            const updateViewport = () => { updateMapLabels(); updateScale(); };
            if ("ResizeObserver" in window) new ResizeObserver(updateViewport).observe(canvas);
            else window.addEventListener("resize", updateViewport);
            reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) { cancelAnimationFrame(zoomFrame); svg.setAttribute("viewBox", view.join(" ")); } });
            exploreTopic = async key => { if (!topics[key]) return; await activateMode(topics[key].mode); if (!isEnabled(topics[key].mode)) return; select(key); territory.scrollIntoView({behavior: reducedMotion.matches ? "instant" : "smooth", block: "start"}); if (origin) { returnOrigin.hidden = false; returnOrigin.focus({preventScroll: true}); } else card.querySelector(".selva-territorio-ficha-volver")?.focus({preventScroll: true}); };
            const preselected = allLayerInputs.filter(input => input.checked).map(layerMode);
            // Conserva como foco la última capa que el usuario pidió antes de cargar.
            const startupOrder = preselected.filter(mode => mode !== requestedMode);
            if (preselected.includes(requestedMode)) startupOrder.push(requestedMode);
            clearLayers();
            updateScale();
            startupOrder.forEach(activateMode);
        };


        const host = territory.querySelector("[data-territorio-map-src]");
        const canvas = territory.querySelector(".selva-territorio-canvas");
        const controls = [...territory.querySelectorAll("[data-territorio-zoom], [data-territorio-capa], [data-territorio-overlay-toggle], .territorio-restablecer")];
        let loading = false, loaded = false;
        const selections = controls.filter(control => control.matches('input[type="checkbox"]'));
        controls.forEach(control => { control.disabled = !selections.includes(control); });
        selections.forEach(control => control.addEventListener('change', () => {
            if (loaded) return;
            const mode = control.dataset.territorioCapa || control.dataset.territorioOverlayToggle;
            if (mode && control.checked) requestedMode = mode;
            if (requestedMode) {
                const selected = territory.querySelector('[data-territorio-capa="' + requestedMode + '"],[data-territorio-overlay-toggle="' + requestedMode + '"]');
                if (!selected?.checked) requestedMode = null;
            }
            territory.querySelector('[data-territorio-capas-status]').textContent = 'Las capas seleccionadas se aplicarán al terminar de cargar el mapa.';
            loadTerritory();
        }));
        const loadTerritory = async () => {
            if (loading || loaded) return;
            loading = true;
            canvas.setAttribute("aria-busy", "true");
            const message = host.querySelector("[role='status']");
            const retry = host.querySelector("button");
            if (message) message.textContent = "Cargando mapa…";
            if (retry) retry.hidden = true;
            let loadedSvg;
            try {
                const dataFiles = ["datos/territorio/registros-visor.json", "datos/territorio/cobertura-fichas.json", "datos/territorio/descripciones.json", "datos/territorio/lectura.json", "datos/presentacion/etiquetas.json", "datos/territorio/provincias.geojson", "datos/territorio/distritos.geojson", "datos/conservacion/anp.geojson"];
                const [response, ...dataResponses] = await Promise.all([fetch(window.ecoResourceURL(host.dataset.territorioMapSrc)), ...dataFiles.map(path => fetch(window.ecoResourceURL(path)))]);
                if (dataResponses.some(item => !item.ok)) throw new Error("No se pudieron cargar los registros del mapa.");
                const [loadedTopics, loadedForest, loadedDescriptions, loadedReading, loadedPresentation, provinces, districts, anp] = await Promise.all(dataResponses.map(item => item.json()));
                topics = loadedTopics; forestData = loadedForest; forestDescriptions = loadedDescriptions; lectura = loadedReading; atlasPresentation = loadedPresentation;
                administrativeData = { provinces, districts, anp };
                if (!response.ok) throw new Error(`Mapa: HTTP ${response.status}`);
                const document = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
                if (document.querySelector("parsererror") || document.documentElement.localName !== "svg") throw new Error("El mapa no es un SVG válido.");
                loadedSvg = window.document.importNode(document.documentElement, true);
                host.replaceWith(loadedSvg);
                controls.forEach(control => { control.disabled = false; });
                initializeTerritory();
                loaded = true;
                observer?.disconnect();
                if (pendingTopic) { const key = pendingTopic; pendingTopic = null; exploreTopic(key); }
            } catch (error) {
                console.error("No se pudo cargar el mapa de EcoSelva:", error);
                loadedSvg?.remove();
                if (!host.isConnected) canvas.prepend(host);
                if (message) message.textContent = "No se pudo cargar el mapa. Puedes volver a intentarlo.";
                if (retry) retry.hidden = false;
                controls.forEach(control => { control.disabled = !selections.includes(control); });
                territory.querySelector('[data-territorio-capas-status]').textContent = 'Tus capas seleccionadas se conservan. Vuelve a intentar la carga del mapa.';
            } finally {
                loading = false;
                canvas.setAttribute("aria-busy", "false");
            }
        };
        territory.closest("#explora-madre-de-dios").querySelectorAll("[data-territorio-explorar]").forEach(button => {
            button.disabled = false; button.hidden = false;
            button.addEventListener("click", () => {
                origin = { button, y: window.scrollY };
                if (loaded || !host) exploreTopic?.(button.dataset.territorioExplorar);
                else {
                    pendingTopic = button.dataset.territorioExplorar;
                    territory.scrollIntoView({block: "start", behavior: "instant"});
                    loadTerritory();
                }
            });
        });
        let observer;
        if (host) {
            host.querySelector("button")?.addEventListener("click", loadTerritory);
            if ("IntersectionObserver" in window) {
                observer = new IntersectionObserver(entries => {
                    if (entries.some(entry => entry.isIntersecting)) loadTerritory();
                }, { rootMargin: "600px" });
                observer.observe(territory);
            } else loadTerritory();
        } else initializeTerritory();
    }


    // Mejora progresiva de la lectura territorial.
    const territorioAula = document.getElementById("explora-madre-de-dios");
    if (territorioAula) {
        const quiz = territorioAula.querySelector("[data-territorio-quiz]");
        if (quiz) {
            const answers = [...quiz.querySelectorAll("[data-territorio-respuesta]")];
            answers.forEach(button => {
                button.disabled = false; button.setAttribute("aria-pressed", "false");
                button.addEventListener("click", () => {
                    answers.forEach(answer => answer.setAttribute("aria-pressed", String(answer === button)));
                    const value = button.dataset.territorioRespuesta;
                    quiz.querySelector(".territorio-feedback").textContent = value === "rio" ?
                        "Correcto: el agua de la parte inferior corresponde al río Tambopata; el bosque crece en la orilla. La fotografía no permite identificar todos los humedales del paisaje." :
                        value === "bosque" ? "El bosque aparece en la orilla. Observa el agua de la parte inferior y prueba otra respuesta." :
                        "Esta fotografía muestra el río Tambopata. La presencia de agua por sí sola no identifica un aguajal ni otro tipo de humedal. Observa la parte inferior y prueba otra respuesta.";
                });
            });
        }
        const form = territorioAula.querySelector("[data-territorio-relaciona]");
        if (form) {
            form.querySelectorAll("button").forEach(button => { button.disabled = false; });
            const expected = {bosque: "carbono", rio: "agua", humedal: "regulacion"};
            const names = {bosque: "bosque → almacenamiento de carbono", rio: "río → conducción de agua", humedal: "humedal → almacenamiento y regulación hídrica"};
            form.addEventListener("submit", event => {
                event.preventDefault();
                if (!form.reportValidity()) return;
                const wrong = Object.keys(expected).filter(name => {
                    const field = form.elements.namedItem(name);
                    const match = field.value === expected[name];
                    field.setAttribute("aria-invalid", String(!match));
                    field.setAttribute("aria-describedby", "territorio-relaciona-feedback");
                    return !match;
                });
                const feedback = form.querySelector(".territorio-feedback");
                feedback.id = "territorio-relaciona-feedback";
                feedback.textContent = wrong.length ? "Has relacionado " + (3 - wrong.length) + " de 3 funciones destacadas. Revisa: " + wrong.map(name => names[name]).join("; ") + ". Estas funciones son ejemplos y no son exclusivas de un ambiente." :
                    "Correcto: bosque → carbono; río → agua; humedal → regulación hídrica. Los humedales también pueden almacenar carbono y los bosques influir en el agua: las funciones se conectan.";
            });
            form.addEventListener("reset", () => {
                form.querySelector(".territorio-feedback").textContent = "";
                form.querySelectorAll("select").forEach(field => { field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby"); });
            });
        }
        // Abre las fuentes desplegables al seguir una referencia local.
        territorioAula.querySelectorAll('a[href^="#territorio-"]').forEach(link => link.addEventListener("click", () => {
            const target = document.getElementById(link.hash.slice(1));
            let parent = target?.parentElement;
            while (parent && parent !== territorioAula) { if (parent.localName === "details") parent.open = true; parent = parent.parentElement; }
        }));

        // Convierte la lectura extensa en un atlas editorial sin perder contenido ni enlaces profundos.
        const reading = territorioAula.querySelector(".territorio-aula");
        const index = reading?.querySelector(".territorio-indice");
        if (reading && index) {
            reading.classList.add("is-enhanced");

            const activityPanel = reading.querySelector("#territorio-actividades");
            let revealActivityStep;

            const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
            const makeInteractiveDeck = (grid, name) => {
                if (!grid || grid.dataset.territorioDeck === "true") return;
                const items = [...grid.children].filter(item => item.matches("article,details"));
                if (items.length < 2) return;
                grid.dataset.territorioDeck = "true";
                const layout = document.createElement("div");
                layout.className = "territorio-choice-layout territorio-choice-layout--" + name;
                const tabs = document.createElement("div");
                tabs.className = "territorio-choice-list";
                tabs.setAttribute("role", "tablist");
                tabs.setAttribute("aria-label", "Elegir una ficha");
                const detail = document.createElement("div");
                detail.className = "territorio-choice-detail";
                layout.append(tabs, detail);
                grid.replaceWith(layout);

                const buttons = items.map((item, itemIndex) => {
                    const label = item.querySelector("summary strong,h3")?.textContent.trim() || `Ficha ${itemIndex + 1}`;
                    const button = document.createElement("button");
                    const panelId = `territorio-${name}-ficha-${itemIndex + 1}`;
                    const tabId = `territorio-${name}-opcion-${itemIndex + 1}`;
                    button.type = "button";
                    button.id = tabId;
                    button.textContent = label;
                    button.setAttribute("role", "tab");
                    button.setAttribute("aria-controls", panelId);
                    item.id = panelId;
                    item.setAttribute("role", "tabpanel");
                    item.setAttribute("aria-labelledby", tabId);
                    if (item.localName === "details") item.open = true;
                    detail.append(item);
                    tabs.append(button);
                    return button;
                });

                const select = (selectedIndex, focus = false) => {
                    items.forEach((item, itemIndex) => {
                        const active = itemIndex === selectedIndex;
                        item.hidden = !active;
                        buttons[itemIndex].setAttribute("aria-selected", String(active));
                        buttons[itemIndex].tabIndex = active ? 0 : -1;
                    });
                    if (focus) buttons[selectedIndex].focus();
                    if (!reducedMotion.matches) items[selectedIndex].animate([
                        { opacity: 0, transform: "translateY(7px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ], { duration: 190, easing: "ease-out" });
                };
                buttons.forEach((button, itemIndex) => {
                    button.addEventListener("click", () => select(itemIndex));
                    button.addEventListener("keydown", event => {
                        if (!['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(event.key)) return;
                        event.preventDefault();
                        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
                            (itemIndex + (['ArrowDown','ArrowRight'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
                        select(next, true);
                    });
                });
                select(0);
            };

            makeInteractiveDeck(reading.querySelector("#territorio-bosques .territorio-bosques-grid"), "bosque");
            makeInteractiveDeck(reading.querySelector("#territorio-cambios > .territorio-grid"), "cambio");
            makeInteractiveDeck(reading.querySelector("#territorio-ciencia .territorio-ciencia-grid"), "ciencia");

            const toCompactCallout = (aside, className, action) => {
                if (!aside || aside.localName === "details") return;
                const title = aside.querySelector(":scope > h3");
                const details = document.createElement("details");
                details.className = className;
                const summary = document.createElement("summary");
                const strong = document.createElement("strong");
                strong.textContent = title?.textContent || "Información complementaria";
                const hint = document.createElement("span");
                hint.textContent = action;
                summary.append(strong, hint);
                const body = document.createElement("div");
                body.className = "territorio-callout-cuerpo";
                [...aside.childNodes].forEach(node => { if (node !== title) body.append(node); });
                details.append(summary, body);
                aside.replaceWith(details);
            };
            toCompactCallout(reading.querySelector("#territorio-rios > aside.territorio-nota"), "territorio-mas-alla", "Leer más ↓");
            toCompactCallout(reading.querySelector("#territorio-conexiones > aside.territorio-nota"), "territorio-caso", "Conocer el caso ↓");

            const wetlands = reading.querySelector("#territorio-humedales");
            if (wetlands) {
                const lead = wetlands.querySelector(":scope > p:not(.territorio-nota):not(.territorio-referencia)");
                const concepts = wetlands.querySelector(":scope > .territorio-conceptos");
                const aguajal = wetlands.querySelector("#territorio-aguajales");
                if (lead && concepts && aguajal) {
                    const composition = document.createElement("div");
                    composition.className = "territorio-humedales-composicion";
                    const intro = document.createElement("div");
                    intro.className = "territorio-humedales-intro";
                    intro.append(lead, concepts);
                    aguajal.classList.add("territorio-aguajal-card");
                    const info = aguajal.querySelector(":scope > div");
                    if (info) {
                        const paragraphs = [...info.querySelectorAll(":scope > p")];
                        if (paragraphs.length > 1) {
                            const details = document.createElement("details");
                            details.className = "territorio-aguajal-detalle";
                            const summary = document.createElement("summary");
                            summary.textContent = "Explorar el aguajal →";
                            details.append(summary);
                            paragraphs.slice(1).forEach(paragraph => details.append(paragraph));
                            const reference = info.querySelector(":scope > .territorio-referencia");
                            if (reference) details.append(reference);
                            info.append(details);
                        }
                    }
                    composition.append(intro, aguajal);
                    wetlands.querySelector(".territorio-cabecera")?.after(composition);
                }
            }

            const services = reading.querySelector("#territorio-conexiones .territorio-servicios");
            if (services) {
                const cards = [...services.querySelectorAll(":scope > article")];
                const selector = document.createElement("div");
                selector.className = "territorio-servicios-selector";
                const chips = document.createElement("div");
                chips.className = "territorio-service-chips";
                chips.setAttribute("role", "tablist");
                chips.setAttribute("aria-label", "Aportes de los ecosistemas");
                const detail = document.createElement("div");
                detail.className = "territorio-service-detail";
                selector.append(chips, detail);
                services.replaceWith(selector);
                const buttons = cards.map((card, cardIndex) => {
                    const button = document.createElement("button");
                    const label = card.querySelector("h3")?.textContent.trim() || `Aporte ${cardIndex + 1}`;
                    button.type = "button";
                    button.textContent = label;
                    button.id = `territorio-servicio-tab-${cardIndex + 1}`;
                    button.setAttribute("role", "tab");
                    button.setAttribute("aria-controls", `territorio-servicio-panel-${cardIndex + 1}`);
                    card.id = `territorio-servicio-panel-${cardIndex + 1}`;
                    card.setAttribute("role", "tabpanel");
                    card.setAttribute("aria-labelledby", button.id);
                    chips.append(button);
                    detail.append(card);
                    return button;
                });
                const selectService = selected => {
                    cards.forEach((card, cardIndex) => {
                        const active = cardIndex === selected;
                        card.hidden = !active;
                        buttons[cardIndex].setAttribute("aria-selected", String(active));
                        buttons[cardIndex].tabIndex = active ? 0 : -1;
                    });
                };
                buttons.forEach((button, buttonIndex) => button.addEventListener("click", () => selectService(buttonIndex)));
                selectService(0);
            }

            const activityGrid = activityPanel?.querySelector(".territorio-actividades-grid");
            if (activityGrid) {
                const steps = [...activityGrid.children].filter(step => step.matches("article,form"));
                const tabs = document.createElement("div");
                tabs.className = "territorio-stepper-tabs";
                tabs.setAttribute("role", "tablist");
                tabs.setAttribute("aria-label", "Pasos de la actividad");
                const content = document.createElement("div");
                content.className = "territorio-stepper-content";
                activityGrid.replaceWith(tabs, content);
                const buttons = steps.map((step, stepIndex) => {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.textContent = step.querySelector(".territorio-paso")?.textContent.replace(" · ", " — ") || `Paso ${stepIndex + 1}`;
                    button.id = `territorio-paso-tab-${stepIndex + 1}`;
                    button.setAttribute("role", "tab");
                    button.setAttribute("aria-controls", `territorio-paso-panel-${stepIndex + 1}`);
                    step.id = `territorio-paso-panel-${stepIndex + 1}`;
                    step.setAttribute("role", "tabpanel");
                    step.setAttribute("aria-labelledby", button.id);
                    tabs.append(button);
                    content.append(step);
                    return button;
                });
                const controls = document.createElement("div");
                controls.className = "territorio-stepper-controls";
                const previous = document.createElement("button");
                previous.type = "button";
                previous.textContent = "← Anterior";
                const next = document.createElement("button");
                next.type = "button";
                next.textContent = "Siguiente →";
                controls.append(previous, next);
                content.after(controls);
                let currentStep = 0;
                const selectStep = (selected, focus = false) => {
                    currentStep = selected;
                    steps.forEach((step, stepIndex) => {
                        const active = stepIndex === selected;
                        step.hidden = !active;
                        buttons[stepIndex].setAttribute("aria-selected", String(active));
                        buttons[stepIndex].tabIndex = active ? 0 : -1;
                    });
                    previous.disabled = selected === 0;
                    next.disabled = selected === steps.length - 1;
                    if (focus) buttons[selected].focus();
                };
                buttons.forEach((button, buttonIndex) => button.addEventListener("click", () => selectStep(buttonIndex)));
                previous.addEventListener("click", () => selectStep(Math.max(0, currentStep - 1), true));
                next.addEventListener("click", () => selectStep(Math.min(steps.length - 1, currentStep + 1), true));
                revealActivityStep = target => {
                    const selected = steps.indexOf(target.closest(".territorio-actividad"));
                    if (selected >= 0) selectStep(selected);
                };
                selectStep(0);
            }

            const panelIds = ["territorio-bosques", "territorio-rios", "territorio-humedales", "territorio-actividades", "territorio-metodologia"];
            const panels = panelIds.map(id => document.getElementById(id)).filter(Boolean);
            const tabs = [...index.querySelectorAll('a[href^="#territorio-"]')].filter(link => panelIds.includes(link.hash.slice(1)));
            const shell = document.createElement("div");
            shell.className = "territorio-selector-shell";
            const panelControls = document.createElement("div");
            panelControls.className = "territorio-panel-controles";
            const previousPanel = document.createElement("button");
            previousPanel.type = "button";
            previousPanel.setAttribute("aria-label", "Tema anterior");
            previousPanel.textContent = "←";
            const panelStatus = document.createElement("output");
            panelStatus.setAttribute("aria-live", "polite");
            const nextPanel = document.createElement("button");
            nextPanel.type = "button";
            nextPanel.setAttribute("aria-label", "Tema siguiente");
            nextPanel.textContent = "→";
            panelControls.append(previousPanel, panelStatus, nextPanel);
            reading.querySelector(".territorio-introduccion")?.after(shell);
            shell.append(index, panelControls);
            index.setAttribute("role", "tablist");
            index.setAttribute("aria-label", "Temas para leer el paisaje");
            let activePanelIndex = 0;

            const activatePanel = (selected, options = {}) => {
                const { focus = false, updateUrl = true, animate = true } = options;
                if (selected < 0 || selected >= panels.length) return;
                activePanelIndex = selected;
                panels.forEach((panel, panelIndex) => {
                    const active = panelIndex === selected;
                    panel.hidden = !active;
                    tabs[panelIndex].setAttribute("aria-selected", String(active));
                    tabs[panelIndex].tabIndex = active ? 0 : -1;
                });
                panelStatus.value = `${selected + 1} / ${panels.length}`;
                previousPanel.disabled = selected === 0;
                nextPanel.disabled = selected === panels.length - 1;
                if (focus) tabs[selected].focus({ preventScroll: true });
                if (updateUrl) history.replaceState(null, "", `#${panels[selected].id}`);
                if (animate && !reducedMotion.matches) panels[selected].animate([
                    { opacity: 0, transform: "translateY(10px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ], { duration: 230, easing: "ease-out" });
            };
            panels.forEach((panel, panelIndex) => {
                panel.setAttribute("role", "tabpanel");
                panel.setAttribute("aria-labelledby", `territorio-tema-tab-${panelIndex + 1}`);
                tabs[panelIndex].id = `territorio-tema-tab-${panelIndex + 1}`;
                tabs[panelIndex].setAttribute("role", "tab");
                tabs[panelIndex].setAttribute("aria-controls", panel.id);
                tabs[panelIndex].addEventListener("click", event => {
                    event.preventDefault();
                    activatePanel(panelIndex);
                });
                tabs[panelIndex].addEventListener("keydown", event => {
                    if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
                    event.preventDefault();
                    const next = event.key === 'Home' ? 0 : event.key === 'End' ? panels.length - 1 :
                        (panelIndex + (event.key === 'ArrowRight' ? 1 : -1) + panels.length) % panels.length;
                    activatePanel(next, { focus: true });
                });
            });
            previousPanel.addEventListener("click", () => activatePanel(Math.max(0, activePanelIndex - 1), { focus: true }));
            nextPanel.addEventListener("click", () => activatePanel(Math.min(panels.length - 1, activePanelIndex + 1), { focus: true }));

            const panelForTarget = target => target?.closest(".territorio-capitulo");
            const openHashPanel = (animate = false) => {
                let target = null;
                try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return false; }
                const targetPanel = panelForTarget(target);
                const selected = panels.indexOf(targetPanel);
                if (selected < 0) return false;
                activatePanel(selected, { updateUrl: false, animate });
                if (targetPanel === activityPanel) revealActivityStep?.(target);
                return true;
            };
            reading.addEventListener("click", event => {
                const link = event.target.closest('a[href^="#"]');
                if (!link || tabs.includes(link)) return;
                let target = null;
                try { target = document.getElementById(decodeURIComponent(link.hash.slice(1))); } catch { return; }
                const selected = panels.indexOf(panelForTarget(target));
                if (selected >= 0 && selected !== activePanelIndex) activatePanel(selected, { updateUrl: false });
            }, true);
            window.addEventListener("hashchange", () => openHashPanel());
            if (!openHashPanel()) activatePanel(0, { updateUrl: false, animate: false });
        }
    }


});
