const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {AxeBuilder} = require('@axe-core/playwright');

const base = new URL(process.argv[2] || 'http://127.0.0.1:8765/');
const destination = process.argv[3];

const viewports = [
    {width: 1440, height: 950},
    {width: 820, height: 1080},
    {width: 390, height: 844},
    {width: 320, height: 760}
];
const slugKeys = new Map([
    ['reconocer-region', 'b'],
    ['interpretar-paisaje', 'c'],
    ['relaciones-bosque', 'a'],
    ['interpretar-mapa', 'b'],
    ['cambios-bosque', 'c'],
    ['leer-investigacion', 'a']
]);

async function go(page, version, route = 'aula.html') {
    const next = new URL(route, base);
    // Desde otro documento se prueba tanto el scroll al cargar como la revelación nativa.
    if (page.url().split('#')[0] === next.href.split('#')[0]) await page.goto('about:blank');
    const response = await page.goto(next.href, {waitUntil: 'domcontentloaded'});
    assert.equal(response?.status(), 200, route);
    assert.equal(await page.locator('html').getAttribute('data-eco-version'), version, route);
    await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.allSettled([...document.images].filter(img => img.loading !== 'lazy').map(img => img.decode()));
    });
}

function navItem(page, fragment) {
    return page.locator('.aula-indice a[href="#aula-' + fragment + '"]');
}

async function openActivity(page, slug) {
    await navItem(page, slug).click();
    const content = page.locator('#aula-' + slug);
    await content.locator('form').waitFor();
    assert(await content.locator('..').evaluate(details => details.open), slug);
    return content;
}

async function checkAnswers(page) {
    const activity = page.locator('.aula-experiencia');
    assert.equal(await activity.count(), slugKeys.size);
    for (const [slug, key] of slugKeys) {
        const practice = (await openActivity(page, slug)).locator('.aula-practica');
        const form = practice.locator('form');
        assert.equal(await form.getAttribute('data-correcta'), key);
        const submit = form.getByRole('button', {name: 'Revisar respuesta'});
        const reset = form.getByRole('button', {name: 'Volver a intentar'});
        const status = form.getByRole('status');
        assert.equal(await status.getAttribute('aria-atomic'), 'true');
        assert.equal(await form.locator('input:checked').count(), 0);
        assert.equal(await form.evaluate(el => el.checkValidity()), false, slug + ' grupo de radio obligatorio');
        await submit.click();
        assert.equal(await status.textContent(), '', slug + ' sin envío vacío');
        for (const choice of ['a', 'b', 'c']) {
            await form.locator('input[value="' + choice + '"]').check();
            await submit.click();
            const explanation = (await practice.locator('[data-aula-respuesta="' + choice + '"]').textContent()).trim();
            assert.equal((await status.textContent()).trim(), explanation, slug + ' explicación ' + choice);
            assert.equal(await status.getAttribute('data-resultado'), choice === key ? 'correcta' : 'revisar', slug);
            assert(explanation.length > 45, slug + ' explicación desarrollada');
        }
        await reset.click();
        assert.equal(await form.locator('input:checked').count(), 0, slug);
        assert.equal(await status.textContent(), '', slug);
        assert.equal(await status.getAttribute('data-resultado'), null, slug);
        assert.equal(await form.locator('input').first().evaluate(el => document.activeElement === el), true, slug + ' retorno de foco');
    }
}

async function checkKeyboard(page, version) {
    await go(page, version);
    const indexLink = navItem(page, 'reconocer-region');
    await indexLink.focus();
    await page.keyboard.press('Enter');
    const panel = page.locator('#aula-reconocer-region');
    assert.equal(await panel.locator('..').evaluate(details => details.open), true);
    assert.equal(await panel.evaluate(element => document.activeElement === element), true);
    const successor = panel.getByRole('link', {name: 'localizador regional'});
    await page.keyboard.press('Tab');
    assert.equal(await successor.evaluate(element => document.activeElement === element), true);
    const outerSummary = panel.locator('..').locator(':scope > summary');
    await outerSummary.focus();
    await page.keyboard.press('Space');
    assert.equal(await outerSummary.locator('..').evaluate(details => details.open), false);
    assert.equal(await panel.getByRole('radio').count(), 0);
    await indexLink.focus();
    await page.keyboard.press('Enter');
    assert.equal(await panel.locator('..').evaluate(details => details.open), true, 'mismo fragmento repetido');
    const form = panel.locator('form');
    const first = form.getByRole('radio', {name: /^A\./});
    await first.focus();
    await page.keyboard.press('Space');
    assert.equal(await first.evaluate(el => el.matches(':focus-visible')), true);
    assert.equal(await first.isChecked(), true);
    await page.keyboard.press('ArrowDown');
    assert.equal(await form.getByRole('radio', {name: /^B\./}).isChecked(), true);
    await page.keyboard.press('Tab');
    assert.equal(await form.getByRole('button', {name: 'Revisar respuesta'}).evaluate(el => document.activeElement === el), true);
    await page.keyboard.press('Enter');
    const tree = await form.ariaSnapshot();
    assert.match(tree, /status:\s*.*Respuesta adecuada/s);
    assert.match(tree, /radio .*\[checked\]/);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.equal(await first.evaluate(el => el.matches(':focus-visible')), true);
    const summary = page.locator('#aula-reconocer-region details summary');
    await summary.focus();
    await page.keyboard.press('Space');
    assert.equal(await summary.locator('..').getAttribute('open'), '');
    await page.keyboard.press('Space');
    assert.equal(await summary.locator('..').getAttribute('open'), null);
}

async function checkLinks(page) {
    const hrefs = await page.locator('.eco-aula a[href]').evaluateAll(nodes => [...new Set(nodes.map(el => el.href))]);
    const documents = new Map();
    for (const href of hrefs) {
        const url = new URL(href);
        if (url.origin !== base.origin) continue;
        const docUrl = new URL(url);
        docUrl.hash = '';
        if (!documents.has(docUrl.href)) {
            const response = await page.request.get(docUrl.href);
            assert.equal(response.status(), 200, docUrl.href);
            const body = response.headers()['content-type']?.includes('text/html') ? await response.text() : null;
            documents.set(docUrl.href, body);
        }
        if (url.hash && documents.get(docUrl.href)) {
            const fragment = decodeURIComponent(url.hash.slice(1));
            const ids = await page.evaluate(html => {
                const doc = new DOMParser().parseFromString(html, 'text/html');
                return [...doc.querySelectorAll('[id]')].map(el => el.id);
            }, documents.get(docUrl.href));
            assert(ids.includes(fragment), href);
        }
    }
    return {visited: documents.size, links: hrefs.filter(href => new URL(href).origin === base.origin).length};
}

async function verify(page, width, version) {
    await go(page, version);
    assert.equal(await page.locator('.aula-diagrama').count(), 6);
    assert.equal(await page.locator('.aula-diagrama-icono[aria-hidden=true]').count(), 22);
    assert.equal(await page.locator('.aula-desplegable:not([open])').count(), 6);
    assert.equal(await page.locator('.aula-recorridos > li').count(), 7);
    assert.equal(await page.locator('#aula-glosario dt').count(), 16);
    assert.equal(await page.locator('#aula-docentes article').count(), 3);
    const glossary = page.locator('.aula-glosario-indice a').last();
    await glossary.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'aula-glosario-r');
    await go(page, version);
    await openActivity(page, 'reconocer-region');
    const radioAligned = await page.locator('.aula-opciones label').first().evaluate(label => {
        const control = label.querySelector('input').getBoundingClientRect();
        const option = label.querySelector('span').getBoundingClientRect();
        return control.right <= option.left && Math.abs(control.top - option.top) <= 14;
    });
    assert.equal(radioAligned, true, 'El radio queda junto al comienzo de su opción, ' + width + ' px');
    assert(await page.getByRole('heading', {name: 'Aprender también es explorar.'}).evaluate(h => getComputedStyle(h).fontFamily.includes('Source Serif 4')));
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
    const normalWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(normalWidth <= width + 1, 'Desbordamiento a ' + width + ': ' + normalWidth);
    await go(page, version);
    let impact = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    assert.deepEqual(impact.violations.map(v => [v.id, v.nodes.map(n => n.target)]), [], 'axe inicial, ' + width + ' px');
    await checkAnswers(page);
    const first = page.locator('#aula-reconocer-region form');
    await first.locator('input[value="b"]').check();
    await first.getByRole('button', {name: 'Revisar respuesta'}).click();
    impact = await new AxeBuilder({page}).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    assert.deepEqual(impact.violations.map(v => [v.id, v.nodes.map(n => n.target)]), [], 'axe con retroalimentación, ' + width + ' px');
    await first.getByRole('button', {name: 'Volver a intentar'}).click();
    if (width === 1440) {
        await checkKeyboard(page, version);
        for (const [slug] of slugKeys) {
            await go(page, version, 'aula.html#aula-' + slug);
            const body = page.locator('#aula-' + slug);
            assert.equal(await body.locator('..').evaluate(details => details.open), true, 'enlace profundo ' + slug);
        }
        const checkedLinks = await checkLinks(page);
        console.log('Enlaces locales en Aula:', checkedLinks.links, 'en', checkedLinks.visited, 'documentos');
    }
    if (width === 390 || width === 320) {
        const target = first.locator('label').first();
        assert((await target.boundingBox()).height >= 44, 'Área táctil de la respuesta');
        await target.tap();
        await first.getByRole('button', {name: 'Revisar respuesta'}).tap();
        assert.equal(await first.getByRole('status').getAttribute('data-resultado'), 'revisar');
    }
    for (const [slug] of slugKeys) await openActivity(page, slug);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const largeWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(largeWidth <= width + 1, 'Desbordamiento a ' + width + ' al 200 %: ' + largeWidth);
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    console.log('Aula:', width, 'px, actividades, axe y texto al 200 % OK');
}

async function checkNoJS(browser, version) {
    const ctx = await browser.newContext({javaScriptEnabled: false, viewport: viewports[2], reducedMotion: 'reduce'});
    try {
        const page = await ctx.newPage();
        const response = await page.goto(new URL('aula.html', base).href);
        assert.equal(response?.status(), 200);
        assert.equal(await page.locator('html').getAttribute('data-eco-version'), version);
        assert.equal(await page.locator('.aula-desplegable:not([open])').count(), 6);
        for (const [slug, key] of slugKeys) {
            await go(page, version, 'aula.html#aula-' + slug);
            const article = page.locator('#aula-' + slug);
            assert.equal(await article.locator('..').evaluate(details => details.open), true, 'enlace directo sin JS ' + slug);
            const solutions = article.locator('details[data-aula-solucion]');
            assert.equal(await article.getByRole('button', {name: 'Revisar respuesta'}).count(), 0);
            const summary = solutions.locator('summary');
            if (slug === 'reconocer-region') {
                await summary.evaluate(element => element.scrollIntoView({behavior: 'instant', block: 'center'}));
                const box = await summary.boundingBox();
                assert(box?.height >= 44, 'El área de opción conserva su tamaño mínimo');
                await page.mouse.click(box.x + Math.min(box.width / 2, 30), box.y + box.height / 2);
            } else {
                await summary.press('Enter');
            }
            assert.equal(await solutions.evaluate(element => element.open), true, 'soluciones nativas ' + slug);
            assert.equal(await solutions.isVisible(), true);
            assert.match(await solutions.locator('[data-aula-respuesta="' + key + '"]').innerText(), /Respuesta adecuada/);
            assert.equal(await solutions.locator('p:visible').count(), 3);
        }
        assert.equal(await page.locator('#aula-glosario').isVisible(), true);
        assert.equal(await page.locator('#aula-docentes').isVisible(), true);
        console.log('Sin JavaScript: seis soluciones nativas y recursos disponibles');
    } finally { await ctx.close(); }
}

async function checkPrint(browser, version) {
    const ctx = await browser.newContext({javaScriptEnabled: false});
    try {
        const page = await ctx.newPage();
        await go(page, version);
        await page.emulateMedia({media: 'print'});
        assert.equal(await page.getByRole('navigation', {name: 'Navegación principal'}).count(), 0);
        assert.equal(await page.getByRole('button', {name: 'Revisar respuesta'}).count(), 0);
        assert.equal(await page.locator('.aula-opciones legend:visible').count(), 6);
        assert.equal(await page.locator('.aula-diagrama:visible').count(), 6);
        const pdf = await page.pdf({format: 'A4', margin: {top: '12mm', bottom: '12mm', left: '14mm', right: '14mm'}});
        if (destination) fs.writeFileSync(path.join(destination, 'prueba-impresion-aula.pdf'), pdf);
        assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
        await page.goto(new URL('aula.html#aula-interpretar-mapa', base).href);
        assert.equal(await page.locator('.aula-experiencia:visible').count(), 1, 'Impresión de una actividad por fragmento');
        assert.equal(await page.locator('#aula-interpretar-mapa .aula-opciones legend').isVisible(), true);
        assert.equal(await page.locator('#aula-reconocer-region').isVisible(), false);
        console.log('Impresión A4: seis preguntas y diagramas, con opción de imprimir una sola actividad');
    } finally { await ctx.close(); }
}

async function run() {
    const response = await fetch(new URL('index.html', base));
    assert.equal(response.status, 200, 'Portada del artefacto publicado');
    const version = /data-eco-version="([0-9a-f]{12})"/.exec(await response.text())?.[1];
    assert(version, 'Se requiere el identificador del artefacto');
    if (destination) fs.mkdirSync(destination, {recursive: true});

    const browser = await chromium.launch({headless: true});
    try {
        for (const viewport of viewports) {
            const mobile = viewport.width < 500;
            const ctx = await browser.newContext({viewport, hasTouch: mobile, isMobile: mobile, reducedMotion: 'reduce', deviceScaleFactor: 1});
            try {
                const page = await ctx.newPage();
                const errors = [];
                page.on('pageerror', e => errors.push(e.message));
                page.on('response', r => {
                    if (new URL(r.url()).origin === base.origin && r.status() >= 400) errors.push(r.status() + ' ' + r.url());
                });
                await verify(page, viewport.width, version);
                assert.deepEqual(errors, [], 'Errores de carga local o JS');
            } finally { await ctx.close(); }
        }
        await checkNoJS(browser, version);
        await checkPrint(browser, version);
    } finally { await browser.close(); }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
