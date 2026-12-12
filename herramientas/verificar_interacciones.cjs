/* Prueba de navegador opcional: requiere playwright y @axe-core/playwright. */
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.argv[2] || 'http://127.0.0.1:8765/';
const pages = ['index.html', 'region.html', 'naturaleza.html', 'flora.html', 'fauna.html', 'territorio.html', 'ambiente.html', 'ciencia.html', 'biblioteca.html', 'aula.html', 'sobre-ecoselva.html', 'historia.html', 'areas-protegidas.html', 'fichas/castana.html', 'fuentes-metodologia.html'];
const results = [];
const sections = ['Nuestra región', 'Naturaleza', 'Atlas', 'Conservación', 'Ciencia', 'Aprende'];
const primarySection = new Map([
    ['naturaleza.html', 'Naturaleza'], ['flora.html', 'Naturaleza'], ['fauna.html', 'Naturaleza'],
    ['fichas/castana.html', 'Naturaleza'], ['historia.html', 'Nuestra región'], ['region.html', 'Nuestra región'],
    ['territorio.html', 'Atlas'], ['ambiente.html', 'Conservación'], ['areas-protegidas.html', 'Conservación'],
    ['ciencia.html', 'Ciencia'], ['biblioteca.html', 'Ciencia'], ['fuentes-metodologia.html', 'Ciencia'], ['aula.html', 'Aprende']
]);

async function checkNavigation(page, file, width) {
    const header = page.locator('.menu.container');
    const nav = header.locator('#selva-menu-navegacion');
    const summaries = nav.locator('summary');
    assert.deepEqual(await summaries.allTextContents(), sections);
    assert.equal(await header.locator('.logo').evaluate(link => new URL(link.href).pathname), new URL('index.html', base).pathname);
    assert.equal(await page.locator('footer').getByRole('link', { name: 'Sobre EcoSelva', exact: true }).count(), 1);
    assert.equal(await header.getByRole('button', { name: 'Buscar en EcoSelva' }).count(), 1);
    if (primarySection.has(file)) {
        assert.equal(await nav.locator('summary[aria-current="true"]').textContent(), primarySection.get(file));
        assert.equal(await nav.locator('a[aria-current="page"]').evaluate(link => new URL(link.href).pathname), new URL(file, base).pathname);
    } else if (file === 'sobre-ecoselva.html') {
        assert.equal(await nav.locator('a[aria-current="page"]').getAttribute('href'), 'sobre-ecoselva.html');
    } else {
        assert.equal(await header.locator('.logo').getAttribute('aria-current'), 'page');
    }
    const control = header.locator('.selva-menu-control');
    const compact = await control.isVisible();
    if (compact) {
        await control.press('Enter');
        assert.equal(await control.getAttribute('aria-expanded'), 'true');
    }
    assert(await nav.getByRole('link', { name: 'Sobre EcoSelva', exact: true }).isVisible());
    assert.equal(await nav.locator('.selva-nav-mega-link').count(), 26);
    assert.equal(await nav.locator('[data-nav-section="aprende"] a[href$="aula.html"]').count(), 1);
    await summaries.first().press('Enter');
    assert(await nav.getByRole('link', { name: /Historia regional/ }).isVisible());
    if (file === 'index.html') {
        for (const summary of (await summaries.all()).slice(1)) {
            await summary.press('Enter');
            await page.waitForFunction(() => document.querySelectorAll('#selva-menu-navegacion details[open]').length === 1);
            assert(await summary.evaluate(node => node.parentElement.open));
            const box = await nav.locator('details[open] .selva-nav-mega-panel').boundingBox();
            assert(box && box.x >= 0 && box.x + box.width <= width + 1);
        }
        if ([390, 1440].includes(width)) await accessible(page, '#selva-menu-navegacion');
        if (compact) {
            const origin = nav.locator('[data-nav-section=aprende] summary');
            await page.keyboard.press('Control+K');
            assert(await page.locator('.eco-search-dialog[open]').isVisible());
            await page.keyboard.press('Escape');
            await page.waitForFunction(() => document.activeElement.closest('[data-nav-section=aprende]'));
            assert(await origin.evaluate(node => node === document.activeElement));
        }
    }
    const activeSummary = await nav.locator('details[open] summary').textContent();
    await page.keyboard.press('Escape');
    assert.equal(await nav.locator('details[open]').count(), 0);
    assert(await summaries.filter({ hasText: activeSummary }).evaluate(node => node === document.activeElement));
    if (compact) {
        await page.keyboard.press('Escape');
        assert.equal(await control.getAttribute('aria-expanded'), 'false');
        assert(await control.evaluate(node => node === document.activeElement));
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
}
async function accessible(page, selector) {
    let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']);
    if (selector) builder = builder.include(selector);
    const result = await builder.analyze();
    assert.equal(result.violations.length, 0, JSON.stringify(result.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }))));
}
(async () => {
    const browser = await chromium.launch();
    for (const width of [320, 390, 820, 1440]) {
        const context = await browser.newContext({ viewport: { width, height: 920 }, reducedMotion: 'reduce' });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('response', response => {
            if (response.url().startsWith(base) && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
        });
        for (const file of pages) {
            await page.goto(new URL(file, base).href);
            await page.evaluate(() => document.fonts.ready);
            assert.equal(await page.locator('h1').count(), 1, file + ': un título principal');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, file + ': desborde horizontal a ' + width);
            if ([390, 1440].includes(width)) await accessible(page);
            if (file === 'historia.html' || file === 'areas-protegidas.html') {
                const skip = page.getByRole('link', { name: 'Saltar al contenido', exact: true });
                assert(await skip.evaluate(link => link.getBoundingClientRect().bottom <= 0));
                await page.keyboard.press('Tab');
                assert(await skip.evaluate(link => {
                    const box = link.getBoundingClientRect();
                    const topmost = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
                    return document.activeElement === link && link.matches(':focus-visible') &&
                        link.contains(topmost);
                }), file + ': cabecera no cubre el enlace de salto enfocado');
                await page.keyboard.press('Enter');
                assert(await page.locator('main#contenido').evaluate(main => document.activeElement === main));
                await page.goto(new URL(file, base).href);
            }
            await checkNavigation(page, file, width);
        }
        await page.goto(new URL('index.html', base).href);
        const nature = page.locator('.portada-temas #biodiversidad h2');
        assert.equal(await nature.textContent(), 'Naturaleza');
        assert(await nature.evaluate(node => {
            const lineHeight = parseFloat(getComputedStyle(node).lineHeight);
            return node.getBoundingClientRect().height <= lineHeight + 1;
        }), 'Naturaleza cabe en una línea en la portada a ' + width + ' px');
        const contact = page.locator('main a#contacto[href="sobre-ecoselva.html#contacto"]');
        assert(await contact.isVisible());
        await contact.press('Enter');
        await page.waitForURL('**/sobre-ecoselva.html#contacto');
        assert(await page.locator('#contacto a[href="mailto:ecoselvamadrededios@gmail.com"]').isVisible());
        await page.goto(new URL('region.html', base).href);
        const province = page.locator('.conoce-provincia').first();
        const provinceTrigger = province.locator('summary');
        await provinceTrigger.click();
        assert.equal(await province.getAttribute('open'), null);
        assert(await page.locator('#conoce-modal[open]').isVisible());
        assert.equal(await page.locator('#conoce-modal-titulo').textContent(), 'Tambopata');
        assert(await page.locator('#conoce-modal .conoce-provincia-hero img').isVisible());
        assert(await page.locator('#conoce-modal .conoce-provincia-hero img').evaluate(async image => { try { await image.decode(); return image.naturalWidth > 0; } catch { return false; } }));
        assert(await page.locator('#conoce-modal .conoce-provincia-metricas').isVisible());
        assert.equal(await page.locator('#conoce-modal .conoce-provincia-distritos li').count(), 4);
        assert(await page.locator('#conoce-modal .conoce-provincia-ubicacion img[src$="minimapa-tambopata.svg"]').isVisible());
        assert.equal(await page.locator('#conoce-modal a[href*="territorio.html"]').count(), 0);
        if ([390, 1440].includes(width)) await accessible(page, '#conoce-modal');
        await page.keyboard.press('Escape');
        assert(await provinceTrigger.evaluate(e => e === document.activeElement));
        for (const item of [
            { id: 'manu', title: 'Manu', districts: 4 },
            { id: 'tahuamanu', title: 'Tahuamanu', districts: 3 }
        ]) {
            const trigger = page.locator(`#conoce-provincia-${item.id} > summary`);
            await trigger.click();
            assert.equal(await page.locator('#conoce-modal-titulo').textContent(), item.title);
            assert.equal(await page.locator('#conoce-modal .conoce-provincia-distritos li').count(), item.districts);
            assert(await page.locator('#conoce-modal .conoce-provincia-hero img').evaluate(async image => { try { await image.decode(); return image.naturalWidth > 0; } catch { return false; } }));
            assert(await page.locator(`#conoce-modal .conoce-provincia-ubicacion img[src$="minimapa-${item.id}.svg"]`).isVisible());
            await page.keyboard.press('Escape');
            assert(await trigger.evaluate(e => e === document.activeElement));
        }
        await page.goto(new URL('index.html', base).href);
        const menu = page.locator('.selva-menu-control');
        if (await menu.isVisible()) await menu.press('Enter');
        const region = page.locator('[data-nav-section=region] details');
        await region.locator('summary').press('Enter');
        await region.getByRole('link', { name: /Ubicación y provincias/ }).press('Enter');
        await page.waitForURL('**/region.html');
        assert(await page.getByRole('heading', { name: 'Madre de Dios, un territorio vivo.' }).isVisible());
        if (await menu.isVisible()) await menu.press('Enter');
        await region.locator('summary').press('Enter');
        await region.getByRole('link', { name: /Geografía y clima/ }).press('Enter');
        await page.waitForFunction(() => document.activeElement.id === 'conoce-geografia');
        assert.equal(new URL(page.url()).hash, '#conoce-geografia');
        assert.equal(await region.locator('summary').getAttribute('aria-current'), 'true');
        if (await menu.isVisible()) assert.equal(await menu.getAttribute('aria-expanded'), 'false');
        await page.goto(new URL('index.html#conoce-provincia-manu', base).href);
        await page.waitForURL('**/region.html#conoce-provincia-manu');
        assert(await page.locator('#conoce-modal[open]').isVisible());
        await page.keyboard.press('Escape');
        await page.goto(new URL('index.html', base).href);
        const search = page.locator('.menu.container > .eco-search-trigger');
        assert(await search.isVisible());
        await page.keyboard.press('Control+K');
        assert(await page.locator('.eco-search-dialog[open]').isVisible());
        await page.keyboard.press('Escape');
        await page.goto(new URL('fauna.html', base).href);
        assert.equal(await page.locator('details[data-fauna-especie]').count(), 12);
        for (const group of ['mamiferos', 'aves', 'reptiles', 'anfibios']) {
            const section = page.locator(`#fauna-` + group);
            const records = section.locator('details[data-fauna-especie]');
            assert.equal(await records.count(), 3);
            const trigger = records.first().locator('summary');
            await trigger.press('Enter');
            assert(await records.first().locator('.fauna-detalle').isVisible());
            assert(await trigger.evaluate(node => node === document.activeElement));
            if ([390, 1440].includes(width)) await accessible(page, '#fauna-' + group);
            await trigger.press('Enter');
            assert(!(await records.first().locator('.fauna-detalle').isVisible()));
            assert(await trigger.evaluate(node => node === document.activeElement));
        }
        await page.goto(new URL('flora.html', base).href);
        assert.equal(await page.locator('[data-flora-especie]').count(), 6);
        if (width === 1440) {
            const grid = page.locator('.flora-grid').filter({ has: page.locator('details') }).first();
            const cards = grid.locator(':scope > details');
            const heights = await cards.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
            await cards.first().locator('summary').click();
            const after = await cards.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
            assert(after[0] > heights[0]);
            for (let i = 1; i < heights.length; i++) assert(Math.abs(after[i] - heights[i]) < 1, 'Tarjeta vecina de Flora estirada');
        }
        for (const id of ['castana', 'madera', 'aguaje', 'paca', 'medicinal']) {
            await page.locator(`[data-flora-recurso="${id}"]`).click();
            assert(await page.locator(`#flora-caso-${id}`).isVisible());
            assert.equal(await page.locator(`#flora-caso-${id} .flora-pasos>li`).count(), 7);
        }
        await page.goto(new URL('index.html#flora-caso-aguaje', base).href);
        await page.waitForURL('**/flora.html#flora-caso-aguaje');
        assert(await page.locator('#flora-caso-aguaje').isVisible());
        await page.goto(new URL('territorio.html', base).href);
        await page.locator('.selva-territorio-svg').waitFor({ timeout: 20000 });
        assert.equal(await page.locator('[data-territorio-capa]').count(), 3);
        assert.equal(await page.locator('[data-territorio-overlay-toggle]').count(), 3);
        assert.equal(await page.locator('.selva-territorio-tabs').count(), 0);
        assert.equal(await page.locator('[data-mapa-modo="humedales"]').count(), 174);
        const initialProvinces = page.locator('#territorio-provincias');
        const checkedLayers = page.locator('[data-territorio-capa]:checked,[data-territorio-overlay-toggle]:checked');
        const provinceScene = page.locator('.selva-territorio-layout[data-territorio-activo="provincias"]');
        await provinceScene.waitFor();
        assert.equal(await page.locator('.selva-territorio-opciones [data-territorio-tema]').count(), 3);
        assert(await initialProvinces.isChecked());
        assert.equal(await checkedLayers.count(), 1, 'Solo Provincias debe iniciar activa');
        const atlasLayers = page.locator('[data-atlas-panel="capas"]');
        const atlasRecords = page.locator('[data-atlas-panel="ficha"]');
        if (width <= 700) {
            assert.equal(await atlasLayers.getAttribute('open'), null);
            assert.equal(await atlasRecords.getAttribute('open'), null);
            await atlasLayers.locator('summary').press('Enter');
        }
        await initialProvinces.uncheck();
        assert.equal(await checkedLayers.count(), 0, 'Todas las capas deben poder desactivarse');
        await initialProvinces.check();
        await provinceScene.waitFor();

        const globalAtlasSearch = page.getByRole('searchbox', { name: 'Buscar en el Atlas regional' });
        await globalAtlasSearch.fill('Inapari');
        const district = page.locator('[data-atlas-resultado]').filter({ hasText: 'Iñapari' });
        await district.press('Enter');
        const districtHeading = page.locator('.selva-territorio-ficha').getByRole('heading', { name: 'Iñapari', exact: true });
        await districtHeading.waitFor();
        assert(await page.locator('[data-territorio-overlay-toggle="distritos"]').isChecked());
        assert(await initialProvinces.isChecked(), 'Buscar un distrito conserva la capa inicial activa');
        assert(await districtHeading.evaluate(element => element === document.activeElement));
        assert(await page.locator('.selva-territorio-ficha a[href="region.html#conoce-distrito-inapari"]').isVisible());
        await districtHeading.press('Escape');
        assert(await district.evaluate(element => element === document.activeElement));
        assert.equal(await globalAtlasSearch.inputValue(), 'Inapari');
        await globalAtlasSearch.fill('');
        await page.locator('.territorio-restablecer').click();

        if (await atlasRecords.getAttribute('open') === null) await atlasRecords.locator('summary').press('Enter');
        await page.locator('[data-territorio-capa="rios"]').check();
        const atlasSearch = page.locator('.territorio-busqueda');
        await atlasSearch.fill('Tambopata');
        const tambopata = page.locator('.territorio-lista-registros').getByRole('button', { name: /Río Tambopata/ });
        assert.equal(await page.locator('.territorio-lista-registros button').count(), 1);
        await tambopata.press('Enter');
        const riverHeading = page.locator('.selva-territorio-ficha h3');
        assert.equal(await riverHeading.innerText(), 'Río Tambopata');
        assert(await riverHeading.evaluate(element => element === document.activeElement), 'La ficha debe recibir el foco');
        assert.equal(await atlasSearch.inputValue(), 'Tambopata');
        await page.getByRole('button', { name: /Volver a la lista/ }).click();
        assert(await tambopata.evaluate(element => element === document.activeElement), 'El foco debe regresar al resultado');
        assert.equal(await atlasSearch.inputValue(), 'Tambopata');
        for (const mode of ['rios', 'bosques', 'humedales']) {
            await page.locator(`[data-territorio-capa="${mode}"]`).check();
            assert.equal(await page.locator('.selva-territorio-layout').getAttribute('data-territorio-activo'), mode);
        }
        assert(await page.locator('[data-territorio-capa="rios"]').isChecked());
        assert(await page.locator('[data-territorio-capa="bosques"]').isChecked());
        await initialProvinces.uncheck();
        await initialProvinces.check();
        await provinceScene.waitFor();
        await page.locator('[data-territorio-overlay="provincias"]').waitFor();
        assert.equal(await page.locator('[data-territorio-overlay="provincias"]>path').count(), 3);
        assert.equal(await page.locator('.selva-territorio-opciones [data-territorio-tema]').count(), 3);
        await page.locator('[data-territorio-overlay-toggle="distritos"]').check();
        await page.locator('[data-territorio-overlay="distritos"]').waitFor();
        assert.equal(await page.locator('[data-territorio-overlay="distritos"]>path').count(), 11);
        await page.locator('[data-territorio-overlay-toggle="anp"]').check();
        await page.locator('[data-territorio-overlay="anp"]').waitFor();
        assert.equal(await page.locator('[data-territorio-overlay="anp"]>path').count(), 6);
        await page.getByRole('button', { name: 'Reserva nacional', exact: true }).click();
        assert.equal(await page.locator('.territorio-lista-registros [data-territorio-tema]').count(), 1);
        await page.locator('.territorio-restablecer').click();
        await provinceScene.waitFor();
        assert.equal(await page.locator('[data-territorio-overlay="anp"]:visible').count(), 0);
        assert(await initialProvinces.isChecked());
        assert.equal(await checkedLayers.count(), 1, 'Restablecer recupera solo Provincias');
        if (width <= 700) {
            const layersSummary = atlasLayers.locator('summary');
            await layersSummary.press('Escape');
            assert.equal(await atlasLayers.getAttribute('open'), null);
            assert(await layersSummary.evaluate(element => element === document.activeElement));
        }
        const territoryTabs = page.locator('.territorio-selector-shell .territorio-indice [role="tab"]');
        assert.equal(await territoryTabs.count(), 5, 'Territorio debe ofrecer las cuatro lecturas y la práctica');
        for (const [id, url] of [['territorio-cambios', 'ambiente.html#presiones'], ['territorio-ciencia', 'ambiente.html#monitoreo']]) {
            assert.equal(await page.locator('#' + id).getAttribute('href'), url, 'Ambiente debe conservar el destino propio');
        }
        assert.equal(await page.locator('.territorio-selector-shell .territorio-indice [aria-selected="true"]').count(), 1);
        assert.equal(await page.locator('.territorio-aula > .territorio-capitulo:visible').count(), 1);
        await page.getByRole('tab', { name: 'Bosques', exact: true }).click();
        const origin = page.locator('[data-territorio-explorar]').first();
        await origin.waitFor({ state: 'visible' });
        await origin.scrollIntoViewIfNeeded();
        const y = await page.evaluate(() => scrollY);
        await origin.click();
        await page.locator('.territorio-retorno').waitFor({ state: 'visible' });
        await page.locator('.territorio-retorno').click();
        assert(await origin.evaluate(e => document.activeElement === e));
        assert(Math.abs(await page.evaluate(() => scrollY) - y) < 6);
        if ([390, 1440].includes(width)) await accessible(page);
        if (width === 1440) {
            await page.getByRole('tab', { name: 'Datos y fuentes', exact: true }).click();
            assert(await page.locator('#territorio-metodologia').isVisible());
            assert.equal(await page.locator('#territorio-metodologia .territorio-method-links a').count(), 4);
            assert.equal(await page.locator('#territorio-metodologia .territorio-contexto-grid').count(), 0, 'Datos y fuentes debe mantener su alcance cartográfico');
            await page.goto(new URL('index.html#territorio-actividades', base).href);
            await page.waitForURL('**/territorio.html#territorio-actividades');
            assert(await page.getByRole('heading', { name: 'Practica cómo leer un paisaje' }).isVisible());
            assert.equal(await page.locator('[data-nav-section=aprende] summary').getAttribute('aria-current'), 'true');
            await page.locator('[data-territorio-respuesta="rio"]').click();
            assert.match(await page.locator('[data-territorio-quiz] [role="status"]').innerText(), /Correcto/);
            await page.goto(new URL('territorio.html#territorio-funcion-rio', base).href);
            assert(await page.locator('#territorio-funcion-rio').isVisible());
            for (const [group, value] of [['bosque', 'carbono'], ['rio', 'agua'], ['humedal', 'regulacion']]) {
                await page.locator('#territorio-funcion-' + group).selectOption(value);
            }
            await page.getByRole('button', { name: 'Comprobar relaciones' }).click();
            assert.match(await page.locator('[data-territorio-relaciona] [role="status"]').innerText(), /Correcto/);
            await page.getByRole('button', { name: /Siguiente/ }).click();
            assert(await page.getByRole('heading', { name: 'Comprueba antes de concluir' }).isVisible());
            await page.goto(new URL('territorio.html#territorio-ciencia', base).href);
            await page.waitForURL('**/ambiente.html#monitoreo');
        }
        await page.goto(new URL('areas-protegidas.html#%', base).href);
        await page.locator('[data-anp-seleccionar="manu"]').click();
        if (width > 700) await page.locator('.anp-panel [data-anp-ficha]').click();
        const fiche = page.locator('.anp-dialogo-ficha');
        await fiche.waitFor({ state: 'visible' });
        const source = fiche.locator('[data-anp-fuente]').first();
        await source.click();
        await page.locator('.anp-dialogo-fuente[open]').waitFor();
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), 'hidden');
        await page.keyboard.press('Escape');
        assert(await source.evaluate(e => document.activeElement === e));
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), 'hidden');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('dialog[open]').count(), 0);
        assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), 'hidden');
        await page.goto(new URL('biblioteca.html', base).href);
        await page.locator('[data-eco-document="doc-osinfor"]').click();
        await page.locator('#eco-document-viewer[open]').waitFor();
        assert.equal(await page.locator('#eco-document-viewer iframe').count(), 0);
        if ([390, 1440].includes(width)) await accessible(page, '#eco-document-viewer');
        await page.keyboard.press('Escape');
        assert(await page.locator('[data-eco-document="doc-osinfor"]').evaluate(e => document.activeElement === e));
        assert.equal(errors.length, 0, errors.join('\n'));
        results.push({ width, pages: pages.length, fauna: 4, flora: 5, humedales: 174, provincias: 3, distritos: 11, anp: 6, retorno: true });
        console.log('Correcto: ' + pages.length + ' páginas y recorridos a ' + width + ' px.');
        await context.close();
    }
    const delayed = await browser.newContext({ viewport: { width: 390, height: 920 }, reducedMotion: 'reduce' });
    const pendingPage = await delayed.newPage();
    let releaseMap;
    const gate = new Promise(resolve => { releaseMap = resolve; });
    await pendingPage.route('**/datos/presentacion/mapa-base.svg*', async route => { await gate; await route.continue(); });
    await pendingPage.goto(new URL('territorio.html', base).href);
    const pendingLayers = pendingPage.locator('[data-atlas-panel="capas"]');
    assert(!await pendingLayers.evaluate(panel => panel.open), 'Panel móvil plegado durante la carga');
    await pendingLayers.locator('summary').press('Enter');
    await pendingPage.locator('[data-territorio-capa="humedales"]').check();
    await pendingPage.locator('[data-territorio-capa="bosques"]').check();
    await pendingPage.locator('[data-territorio-capa="rios"]').uncheck();
    releaseMap();
    await pendingPage.locator('.selva-territorio-svg').waitFor({ timeout: 20000 });
    await pendingPage.locator('.selva-territorio-layout[data-territorio-activo="bosques"]').waitFor();
    assert(await pendingPage.locator('#territorio-provincias').isChecked());
    assert(await pendingPage.locator('[data-territorio-capa="humedales"]').isChecked());
    assert(await pendingPage.locator('[data-territorio-capa="bosques"]').isChecked());
    assert.equal(await pendingPage.locator('[data-territorio-capa="rios"]').isChecked(), false);
    await pendingPage.unroute('**/datos/presentacion/mapa-base.svg*');
    await pendingPage.route('**/datos/presentacion/mapa-base.svg*', route => route.abort());
    await pendingPage.goto(new URL('territorio.html', base).href);
    await pendingPage.locator('[data-territorio-map-src] button').waitFor({ state: 'visible' });
    await pendingPage.locator('.selva-territorio-fuentes-abrir').click();
    await pendingPage.locator('#selva-territorio-fuentes-modal[open]').waitFor();
    await pendingPage.keyboard.press('Escape');
    await pendingPage.locator('[data-atlas-panel="capas"] summary').press('Enter');
    await pendingPage.locator('[data-territorio-capa="bosques"]').check();
    await pendingPage.locator('[data-territorio-map-src] button').waitFor({ state: 'visible' });
    await pendingPage.unroute('**/datos/presentacion/mapa-base.svg*');
    await pendingPage.locator('[data-territorio-map-src] button').click();
    await pendingPage.locator('.selva-territorio-svg').waitFor({ timeout: 20000 });
    assert(await pendingPage.locator('[data-territorio-capa="bosques"]').isChecked());
    await delayed.close();
    console.log('Correcto: selección antes de la descarga, fuentes con fallo de red y reintento.');
    const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await noJS.newPage();
    await page.goto(new URL('index.html', base).href);
    await page.getByRole('checkbox', { name: 'Menú principal' }).press('Space');
    const nativeMenu = page.locator('#selva-menu-navegacion');
    assert(await nativeMenu.isVisible());
    const learn = nativeMenu.locator('[data-nav-section=aprende] details');
    await learn.locator('summary').press('Enter');
    await learn.getByRole('link', { name: /Leer un paisaje/ }).click();
    await page.waitForURL('**/territorio.html#territorio-actividades');
    assert(await page.getByRole('heading', { name: 'Practica cómo leer un paisaje' }).isVisible());
    for (const file of ['index.html', 'naturaleza.html', 'flora.html', 'fauna.html', 'territorio.html']) {
        await page.goto(new URL(file, base).href);
        assert(await page.locator('main').isVisible());
        if (file === 'fauna.html') {
            const documentary = page.locator('#fauna-cifras');
            assert(await documentary.getByRole('heading', {level: 2}).isVisible());
            await documentary.locator('details summary').press('Enter');
            const captions = documentary.getByRole('table');
            assert(await captions.getByRole('columnheader', {name: /CEPLAN/}).isVisible());
            assert(await captions.getByRole('cell', {name:'132', exact:true}).isVisible());
            assert(await captions.getByRole('cell', {name:'123', exact:true}).isVisible());
            assert.equal(await page.locator('details[data-fauna-especie] summary:visible').count(), 12);
        }
        if (file === 'flora.html') assert.equal(await page.locator('[data-flora-caso]:visible').count(), 5);
        if (file === 'territorio.html') {
            const alternative = page.locator('.atlas-alternativa');
            assert(await alternative.getByRole('img', { name: /^Mapa de referencia de Madre de Dios/ }).isVisible());
            const fullMap = alternative.getByRole('link', { name: 'Abrir el mapa estático completo', exact: true });
            assert(await fullMap.isVisible());
            assert.equal(await fullMap.getAttribute('href'), 'datos/territorio/mapa.svg');
        }
    }
    await page.goto(new URL('territorio.html#territorio-actividades', base).href);
    assert.equal(await page.locator('#territorio-actividades .territorio-actividad:visible').count(), 3);
    const answer = page.locator('[data-territorio-quiz] noscript p');
    assert(await answer.isVisible());
    assert.match(await answer.innerText(), /^Respuesta: un río/);
    const link = page.locator('#territorio-ciencia');
    await page.goto(new URL('territorio.html#territorio-ciencia', base).href);
    assert(await link.isVisible());
    assert.equal(await link.getAttribute('href'), 'ambiente.html#monitoreo');
    await page.goto(new URL('index.html#conoce-provincia-manu', base).href);
    const historicalProvince = page.locator('#conoce-provincia-manu');
    assert(await historicalProvince.isVisible());
    await historicalProvince.click();
    await page.waitForURL('**/region.html#conoce-provincia-manu');
    await page.locator('#conoce-provincia-manu > summary').press('Enter');
    assert(await page.locator('#conoce-provincia-manu[open] img[src$="minimapa-manu.svg"]').isVisible());
    await page.goto(new URL('index.html#selva-biodiversidad-panel-fauna', base).href);
    const historicalFauna = page.locator('#selva-biodiversidad-panel-fauna');
    assert(await historicalFauna.isVisible());
    await historicalFauna.press('Enter');
    await page.waitForURL(url => url.pathname === new URL('fauna.html', base).pathname);
    const eagle = page.locator('#fauna-aguila-harpia');
    assert(await eagle.isVisible());
    await eagle.press('Enter');
    assert(await eagle.locator('..').getByText('Reserva Nacional Tambopata, Madre de Dios', { exact: true }).isVisible());
    await noJS.close();
    await browser.close();
    if (process.env.ECOSELVA_QA_RESULT) fs.writeFileSync(process.env.ECOSELVA_QA_RESULT, JSON.stringify(results, null, 2));
})().catch(error => { console.error(error); process.exit(1); });
