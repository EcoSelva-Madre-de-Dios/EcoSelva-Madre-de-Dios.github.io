const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const base = new URL(process.argv[2] || 'http://127.0.0.1:8765/');
const destination = process.argv[3];

async function measure(page, width) {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, width);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, width + ' · 200 %');
    await page.evaluate(() => document.documentElement.style.removeProperty('font-size'));
}

async function accessibility(page, label) {
    const result = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    assert.deepEqual(result.violations.map(item => [item.id, item.nodes.map(node => node.target)]), [], label);
}

async function verifyDownloads(page, both) {
    const article = id => page.locator('[data-document-id="' + id + '"]');
    const rockwell = article('doc-rockwell');
    await rockwell.locator('summary').last().press('Enter');
    const clipboard = rockwell.locator('[data-biblioteca-copiar]');
    await clipboard.press('Enter');
    await page.waitForFunction(() => document.querySelector('[data-document-id=doc-rockwell] [data-biblioteca-aviso]').textContent.includes('copiada'));
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /José Andrés Hideki Kohagura Arrunátegui/);

    const event = page.waitForEvent('download');
    await rockwell.locator('[data-biblioteca-ris]').press('Enter');
    const single = await event;
    assert.equal(single.suggestedFilename(), 'doc-rockwell.ris');
    if (destination && both) await single.saveAs(path.join(destination, 'doc-rockwell.ris'));
    const citation = await fs.readFile(await single.path(), 'utf8');
    assert.match(citation, /^TY  - JOUR\r\nTI  - Nut Production/);
    assert.match(citation, /AU  - Kohagura Arrunátegui, José Andrés Hideki\r\n/);
    assert.match(citation, /DO  - 10\.1371\/journal\.pone\.0135464\r\nUR  - https:\/\/journals\.plos\.org\/plosone\//);
    assert.equal(citation.split('\r\n').filter(line => line.startsWith('AU  - ')).length, 15);
    assert.match(citation, /\r\nER  - \r\n\r\n$/);
    if (!both) return;

    await rockwell.locator('[data-biblioteca-marcar]').check();
    const thomas = article('doc-thomas');
    await thomas.locator('summary').last().press('Enter');
    assert.match(await page.locator('[data-biblioteca-total-seleccion]').textContent(), /1 referencia seleccionada.*disponible/);
    assert(await page.locator('#biblioteca-exportar').isEnabled());
    const eventThomas = page.waitForEvent('download');
    await thomas.locator('[data-biblioteca-ris]').press('Enter');
    const thomasFile = await eventThomas;
    assert.equal(thomasFile.suggestedFilename(), 'doc-thomas.ris');
    if (destination) await thomasFile.saveAs(path.join(destination, 'doc-thomas.ris'));
    await thomas.locator('[data-biblioteca-marcar]').check();
    const eventBatch = page.waitForEvent('download');
    assert.match(await page.locator('[data-biblioteca-total-seleccion]').textContent(), /2 referencias/);
    await page.locator('#biblioteca-exportar').press('Enter');
    const batch = await eventBatch;
    assert.equal(batch.suggestedFilename(), 'ecoselva-seleccion.ris');
    if (destination) await batch.saveAs(path.join(destination, 'ecoselva-seleccion.ris'));
    const content = await fs.readFile(await batch.path(), 'utf8');
    assert.equal(content.split('TY  - JOUR').length - 1, 2);
    assert.match(content, /AU  - Alcázar Caicedo, Carolina\r\n/);
    assert.match(content, /DO  - 10\.1371\/journal\.pone\.0183743/);
    assert.equal(content.split('\r\n').filter(line => line.startsWith('AU  - ')).length, 21);
    assert.equal(await page.locator('[data-biblioteca-ris]').count(), 2);
    await thomas.locator('[data-biblioteca-marcar]').uncheck();
    await rockwell.locator('[data-biblioteca-marcar]').uncheck();
    assert.match(await page.locator('[data-biblioteca-total-seleccion]').textContent(), /Ninguna referencia seleccionada/);
    assert(await page.locator('#biblioteca-exportar').isDisabled());
}

(async () => {
    const response = await fetch(new URL('index.html', base));
    assert.equal(response.status, 200, 'Portada del artefacto publicado');
    const version = /data-eco-version="([0-9a-f]{12})"/.exec(await response.text())?.[1];
    assert(version, 'Se requiere el identificador del artefacto');
    if (destination) await fs.mkdir(destination, {recursive: true});
    const browser = await chromium.launch();
    try {
        const catalog = JSON.parse(await fs.readFile(path.join(root, 'datos/fuentes.json'), 'utf8')).documentos;
        for (const [width, height] of [[1440,900], [820,1024], [390,844], [320,820]]) {
            const context = await browser.newContext({viewport:{width,height}, reducedMotion:'reduce', acceptDownloads:true,
                permissions:['clipboard-read', 'clipboard-write']});
            try {
                const page = await context.newPage();
                const errors = [];
                const loads = [];
                page.on('pageerror', error => errors.push(error.message));
                page.on('request', request => loads.push(request.url()));
                await page.route(/^https?:/, route => new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
                const response = await page.goto(new URL('biblioteca.html', base).href, {waitUntil:'domcontentloaded'});
                assert.equal(response?.status(), 200, 'Biblioteca del artefacto publicado');
                await page.evaluate(() => document.fonts.ready);
                assert.equal(await page.locator('html').getAttribute('data-eco-version'), version);
                assert.match(await page.locator('h1').evaluate(el => getComputedStyle(el).fontFamily), /Source Serif 4/);
                const articles = page.locator('[data-eco-library-item]');
                assert.equal(await articles.count(), 78);
                assert.deepEqual(await articles.evaluateAll(rows => rows.map(el => [el.dataset.documentId, el.querySelector('[data-biblioteca-original]').getAttribute('href')])), catalog.map(doc => [doc.id,doc.url]));
                assert.equal(await page.locator('[data-eco-library-item] img').count(), 7);
                assert.equal(loads.some(url => /datos\/(?:fuentes|biblioteca\/documentos)\.json/.test(url)), false);
                await measure(page, width);
                await accessibility(page, width + ' inicial');

                const mobile = width <= 760;
                const filters = page.locator('[data-biblioteca-filtros-secundarios]');
                const filterToggle = filters.locator('summary');
                const search = page.locator('#biblioteca-busqueda');
                await page.locator('[data-biblioteca-ir-busqueda]').press('Enter');
                assert(await search.evaluate(el => el === document.activeElement), 'acceso inmediato con teclado');
                assert(await page.locator('#biblioteca-exportar').isDisabled());
                assert.match(await page.locator('[data-biblioteca-total-seleccion]').textContent(), /Ninguna referencia seleccionada/);
                assert.equal(await filterToggle.isVisible(), mobile);
                assert.equal(await page.locator('#biblioteca-tema').isVisible(), !mobile);
                if (mobile) {
                    await filterToggle.press('Enter');
                    await page.keyboard.press('Tab');
                    assert(await page.locator('#biblioteca-tema').evaluate(el => el === document.activeElement));
                }
                await search.fill('castana');
                await page.locator('#biblioteca-tema').selectOption('bosques');
                await page.locator('#biblioteca-tipo').selectOption('Investigación revisada por pares');
                const matches = catalog.filter(doc => doc.tema === 'bosques' && doc.tipo === 'Investigación revisada por pares' &&
                    [doc.titulo, doc.autor, 'Bosques', doc.alcance, doc.url, doc.tipo, doc.anio].join(' ')
                        .normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().includes('castana'));
                assert.equal(await page.locator('[data-eco-library-item]:visible').count(), matches.length);
                await page.locator('#biblioteca-tipo').selectOption('');
                assert(await page.locator('[data-eco-library-item]:visible').count() > 0);
                if (mobile) {
                    await filterToggle.press('Space');
                    assert(await filterToggle.getByText('1 ajuste aplicado').isVisible());
                    assert.equal(await page.locator('#biblioteca-tema').isVisible(), false);
                }

                await page.locator('#biblioteca-busqueda').fill('nenúfar-eco-no-existe');
                assert(await page.locator('[data-eco-library-empty]').isVisible());
                assert.equal(await page.locator('[data-eco-library-item]:visible').count(), 0);
                assert.match(await page.locator('[data-biblioteca-conteo]').textContent(), /0 de 78/);
                const noResults = page.locator('[data-eco-library-empty]');
                assert.match(await noResults.textContent(), /Ningún documento coincide/);
                await noResults.getByRole('button', {name:'Restablecer búsqueda y filtros'}).press('Enter');
                assert(await search.evaluate(el => el === document.activeElement));
                assert.equal(await page.locator('[data-eco-library-item]:visible').count(), 78);
                if (mobile) await filterToggle.press('Enter');
                await page.locator('#biblioteca-orden').selectOption('anio');
                const years = await articles.evaluateAll(rows => rows.map(el => Number(el.dataset.anio)));
                assert.deepEqual(years, [...years].sort((a,b) => b-a));

                await page.locator('#biblioteca-busqueda').fill('nenufar-no-existe');
                await page.evaluate(() => { location.hash = 'titulo-doc-rockwell'; });
                await page.locator('#titulo-doc-rockwell').waitFor();
                assert.equal(await page.locator('#biblioteca-busqueda').inputValue(), '');
                assert.equal(await page.locator('[data-eco-library-item]:visible').count(), 78);

                const preview = page.locator('[data-eco-document=doc-osinfor]');
                await preview.press('Enter');
                await page.locator('#eco-document-viewer[open]').waitFor();
                assert.equal(await page.locator('#eco-document-viewer iframe').count(), 0);
                await accessibility(page, width + ' ficha');
                const dialog = page.locator('#eco-document-viewer');
                const close = dialog.getByRole('button', {name:'Cerrar ventana'});
                if (mobile) {
                    const original = dialog.getByRole('link', {name:'Abrir original'});
                    const doc = catalog.find(item => item.id === 'doc-osinfor');
                    assert.equal(await original.getAttribute('href'), doc.pdf);
                    const previous = await close.boundingBox();
                    await dialog.evaluate(el => { el.scrollTop = el.scrollHeight; });
                    assert(await dialog.evaluate(el => el.scrollTop > 0));
                    assert(Math.abs((await close.boundingBox()).y - previous.y) <= 1, 'cierre fijo');
                    const box = await original.boundingBox();
                    assert(box && box.height >= 44 && box.y >= 0 && box.y + box.height <= height, 'original visible al desplazar');
                    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
                    const zoomBox = await original.boundingBox();
                    assert(zoomBox && zoomBox.x >= 0 && zoomBox.x + zoomBox.width <= width);
                    assert.equal(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
                    await page.evaluate(() => { document.documentElement.style.removeProperty('font-size'); });
                }
                await page.keyboard.press('Escape');
                assert(await preview.evaluate(el => el === document.activeElement));
                if (width === 390) {
                    for (const doc of catalog.filter(item => item.pdf)) {
                        await page.locator('[data-eco-document="' + doc.id + '"]').press('Enter');
                        await dialog.waitFor();
                        assert.equal(await dialog.getByRole('link', {name:'Abrir original'}).getAttribute('href'), doc.pdf);
                        assert.equal(await dialog.locator('iframe').count(), 0);
                        await close.press('Enter');
                    }
                    const source = page.locator('[data-eco-document=doc-rockwell]');
                    await source.press('Enter');
                    const context = page.locator('#eco-context-viewer[open]');
                    assert(await context.getByRole('link', {name:'Abrir original'}).isVisible());
                    await context.getByRole('button', {name:'Cerrar ventana'}).press('Enter');
                    assert(await source.evaluate(el => el === document.activeElement));
                }

                if (width === 1440 || width === 390) await verifyDownloads(page, width === 1440);
                if (width === 1440) {
                    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
                        configurable: true, value: { writeText: () => Promise.reject(new Error('Permiso denegado')) },
                    }));
                    const doc = page.locator('[data-document-id=doc-rockwell]');
                    await doc.locator('[data-biblioteca-copiar]').press('Enter');
                    const manual = doc.locator('[data-biblioteca-manual] textarea');
                    await manual.waitFor();
                    assert.match(await manual.inputValue(), /Kohagura Arrunátegui/);
                    assert(await manual.evaluate(el => el === document.activeElement && el.selectionEnd === el.value.length));
                }
                assert.deepEqual(errors, []);
                console.log(width + ' px · 78 registros, filtros, restablecimiento, orden, estados, ficha, axe y texto al 200 %.');
            } finally {
                await context.close();
            }
        }

        const plain = await browser.newContext({javaScriptEnabled:false, viewport:{width:390,height:844}});
        try {
            const page = await plain.newPage();
            const response = await page.goto(new URL('biblioteca.html#titulo-doc-anuario-2021', base).href);
            assert.equal(response?.status(), 200, 'Biblioteca sin JavaScript');
            assert.equal(await page.locator('html').getAttribute('data-eco-version'), version);
            assert.equal(await page.locator('[data-eco-library-item]:visible').count(), 78);
            assert(await page.locator('[data-document-id=doc-anuario-2021] [data-biblioteca-original]').isVisible());
            assert.equal(await page.locator('[data-eco-document]:visible').count(), 0);
            await page.locator('[data-document-id=doc-anuario-2021] summary').last().press('Enter');
            assert(await page.locator('[data-document-id=doc-anuario-2021] [data-biblioteca-cita]').isVisible());
        } finally {
            await plain.close();
        }
        console.log('Sin JS: catálogo, originales y referencias visibles. Copia y RIS UTF-8 individual y selección comprobados.');
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
