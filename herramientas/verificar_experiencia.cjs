const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');

const base = process.argv[2] || 'http://127.0.0.1:8765/';
const pages = [
  'index.html',
  'region.html',
  'territorio.html',
  'ambiente.html',
  'naturaleza.html',
  'flora.html',
  'fauna.html',
  'historia.html',
  'areas-protegidas.html',
  'ciencia.html', 'biblioteca.html', 'aula.html',
  'fuentes-metodologia.html',
  'fichas/castana.html'
];

const assertStaticResources = async () => {
  for (const name of pages) {
    const response = await fetch(new URL(name, base));
    assert.equal(response.ok, true, `No responde ${name}`);
    const html = await response.text();
    assert.match(html, /<link\s+rel="manifest"\s+href="(?:\.\.\/)?manifest\.json">/, `Falta manifiesto estático en ${name}`);
    assert.match(html, /class="eco-search-trigger"/, `Falta disparador de búsqueda estático en ${name}`);

    const references = [...html.matchAll(/(?:href|src)="([^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)].map(match => match[1]);
    for (const reference of references) {
      const target = new URL(reference, new URL(name, base));
      if (target.origin !== new URL(base).origin) continue;
      assert.equal(target.searchParams.getAll('v').length, 1, `Versionado de asset inválido en ${name}: ${reference}`);
    }
  }
};

const assertAmbiente = async browser => {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    await page.route(/googletagmanager|google-analytics/, route => route.abort());
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(base) && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    await page.goto(new URL('ambiente.html', base).href, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('h1').count(), 1, `Ambiente debe tener un h1 a ${width}px`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Ambiente tiene desborde horizontal a ${width}px`);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    const violations = result.violations.flatMap(({ id, nodes }) =>
      nodes.map(({ target, failureSummary }) => `${id} · ${target.join(' ')}: ${failureSummary}`)
    );
    assert.deepEqual(violations, [], `Accesibilidad de Ambiente a ${width} px`);
    assert.deepEqual(errors, [], `Ambiente: ${errors.join('\n')}`);
    await context.close();
  }
};

const assertBusqueda = async (page, searchTrigger) => {
  const dialog = page.getByRole('dialog', { name: 'Buscar en el sitio' });
  const input = dialog.getByRole('combobox');
  const status = dialog.getByRole('status');
  const options = dialog.getByRole('option');
  const data = [];
  page.on('request', request => {
    if (/datos\/(?:fauna\/fichas|flora\/lectura|biblioteca\/documentos)\.json/.test(request.url())) data.push(request.url());
  });

  await page.keyboard.press('Control+k');
  await dialog.waitFor();
  assert.equal(await searchTrigger.getAttribute('aria-expanded'), 'true');
  assert(await input.evaluate(node => node === document.activeElement));
  assert.equal(await status.textContent(), 'Accesos rápidos');
  assert.equal(data.length, 0, 'Abrir el buscador no debe descargar el catálogo');

  await dialog.getByRole('button', { name: 'Aguaje', exact: true }).click();
  const aguaje = dialog.getByRole('option', { name: /Especie Aguaje Mauritia flexuosa/ });
  await aguaje.waitFor();
  await status.filter({ hasText: /\bresultados?\b/ }).waitFor();
  assert.match(await options.first().textContent(), /Aguaje/, 'El título exacto debe ocupar el primer lugar');
  assert.equal(await aguaje.getAttribute('href'), new URL('flora.html#flora-caso-aguaje', base).href);
  await input.press('ArrowDown');
  assert.equal(await input.getAttribute('aria-activedescendant'), await options.nth(1).getAttribute('id'));
  await input.press('ArrowUp');

  await input.fill('ambiente');
  const ambiente = dialog.locator('a[role="option"][href$="/ambiente.html"]');
  await ambiente.first().waitFor();
  assert.equal(await ambiente.first().getAttribute('href'), new URL('ambiente.html', base).href);
  await input.fill('manejo sostenible');
  const gestion = dialog.locator('a[role="option"][href$="/ambiente.html#respuestas"]');
  await gestion.waitFor();
  assert.equal(await gestion.getAttribute('href'), new URL('ambiente.html#respuestas', base).href);

  await input.fill('rios de madre de dios');
  await dialog.getByRole('option', { name: /Ríos de Madre de Dios/ }).first().waitFor();
  assert.match(await options.first().textContent(), /Ríos de Madre de Dios/);
  await input.fill('zzzzzzz');
  assert.match(await status.textContent(), /Sin resultados/);
  assert.equal(await input.getAttribute('aria-expanded'), 'false');
  await dialog.getByRole('button', { name: 'Borrar búsqueda' }).click();
  assert.equal(await input.inputValue(), '');

  await dialog.getByRole('button', { name: 'Fuentes', exact: true }).click();
  const more = dialog.getByRole('button', { name: 'Mostrar más resultados' });
  await more.waitFor();
  const count = await options.count();
  await more.click();
  assert((await options.count()) > count);
  await input.fill('anuario forestal 2022');
  await dialog.getByRole('option', { name: /Anuario Forestal y de Fauna Silvestre 2022/ }).waitFor();
  assert.match(await options.first().getAttribute('href'), /biblioteca\.html#titulo-doc-anuario-2022$/);

  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(await searchTrigger.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('#eco-search-dialog button').count(), 0);
  assert.equal(await page.locator('.eco-search-trigger').count(), 1);
  assert(await searchTrigger.evaluate(node => node === document.activeElement));

  await searchTrigger.click();
  await dialog.getByRole('button', { name: 'Especies', exact: true }).click();
  await input.fill('jagura');
  const jaguar = dialog.getByRole('option', { name: /Jaguar Panthera onca/ });
  await jaguar.waitFor();
  assert.match(await status.textContent(), /Coincidencias aproximadas/);
  assert.equal(data.length, 3, 'Los catálogos se deben reutilizar durante la visita');
  const expected = new URL('fauna.html?fauna=mamiferos&especie=Jaguar#fauna-jaguar', base);
  assert.equal(await jaguar.getAttribute('href'), expected.href);
  await input.press('Enter');
  await page.waitForURL(expected.href);
  const ficha = page.locator('details[data-fauna-especie="Jaguar"][open]');
  assert(await ficha.getByText('Panthera onca', { exact: true }).isVisible());
  assert(await ficha.locator('summary').evaluate(node => node === document.activeElement));
};

const verifyExperience = async browser => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  await page.goto(new URL('index.html', base).href, { waitUntil: 'domcontentloaded' });
  const searchTrigger = page.locator('.eco-search-trigger');
  await searchTrigger.waitFor();
  assert.equal(await searchTrigger.getAttribute('aria-controls'), 'eco-search-dialog', 'La búsqueda debe relacionar botón y diálogo');
  assert.equal(await searchTrigger.getAttribute('aria-expanded'), 'false', 'La búsqueda debe iniciar cerrada');
  assert.equal(await page.locator('link[rel="manifest"]').count(), 1, 'Falta el manifiesto PWA');
  assert.equal(await page.evaluate(async () => (await fetch('/manifest.json')).ok), true, 'manifest.json no responde');
  assert.equal(await page.evaluate(async () => (await fetch('/service-worker.js')).ok), true, 'service-worker.js no responde');

  await assertBusqueda(page, searchTrigger);

  for (const entry of ['./', 'index.html']) {
    const legacy = new URL(entry + '?fauna=aves&especie=%C3%81guila+harp%C3%ADa#biodiversidad', base);
    await page.goto(legacy.href, { waitUntil: 'domcontentloaded' });
    await page.waitForURL(url => url.pathname === new URL('fauna.html', base).pathname);
    const migrated = new URL(page.url());
    assert.equal(migrated.searchParams.get('fauna'), 'aves');
    assert.equal(migrated.searchParams.get('especie'), 'Águila harpía');
    const eagle = page.locator('details[data-fauna-especie="Águila harpía"][open]');
    await eagle.waitFor();
    assert(await eagle.getByText('Harpia harpyja', { exact: true }).isVisible());
  }

  const chart = page.locator('.fauna-comparacion');
  assert.equal(await chart.locator('.fauna-recuento').count(), 4, 'La comparación de fauna debe mostrar cuatro grupos');
  assert.match(await chart.locator('figcaption').textContent(), /relativa al mayor recuento/);
  const figures = await chart.locator('.fauna-recuento').evaluateAll(rows => rows.map(row => ({
    count: Number(row.querySelector('[data-fauna-count]').textContent),
    ratio: parseFloat(row.querySelector('.fauna-recuento-pista span').style.getPropertyValue('--fauna-proporcion'))
  })));
  assert.deepEqual(figures.map(record => record.count), [214, 755, 132, 124]);
  for (const record of figures) assert(Math.abs(record.ratio - record.count * 100 / 755) < .051);
  assert.match(await page.locator('#fauna-cifras').textContent(), /describir áreas naturales protegidas/);

  // El service worker local se habilita solo en esta prueba para no alterar las
  // pruebas de fallos de red del atlas. En producción HTTPS sigue siendo automático.
  await page.goto(new URL('index.html?eco-sw-test=1', base).href, { waitUntil: 'domcontentloaded' });
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload({ waitUntil: 'domcontentloaded' });
  assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), true, 'El service worker no controla la página de prueba');

  const offlineResources = [
    '/historia.html',
    '/historia.css',
    '/naturaleza.html',
    '/naturaleza.css',
    '/flora.html',
    '/assets/eco-lecturas.css',
    '/fauna.html',
    '/fauna.css',
    '/fauna.js',
    '/areas-protegidas.html',
    '/areas-protegidas.css',
    '/fichas/castana.html',
    '/fichas/ficha.css'
  ];
  await context.setOffline(true);
  for (const resource of offlineResources) {
    const ok = await page.evaluate(async path => {
      try { return (await fetch(path)).ok; } catch { return false; }
    }, resource);
    assert.equal(ok, true, `Recurso esencial no disponible offline: ${resource}`);
  }
  const floraCss = await page.evaluate(async () => {
    const html = await (await fetch('/flora.html')).text();
    const flora = new DOMParser().parseFromString(html, 'text/html');
    const shared = flora.querySelector('link[rel="stylesheet"][href*="eco-lecturas.css"]');
    return Boolean(shared && (await fetch(shared.getAttribute('href'))).ok);
  });
  assert.equal(floraCss, true, 'La hoja versionada de Flora no está disponible offline');
  await context.setOffline(false);
  await context.close();

  await assertAmbiente(browser);

  const videoContext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  try {
    const research = await videoContext.newPage();
    await research.goto(new URL('index.html', base).href);
    await research.locator('#investigaciones').scrollIntoViewIfNeeded();
    const video = research.locator('#investigaciones-video');
    await research.waitForFunction(() => document.getElementById('investigaciones-video').currentTime > 0.1);
    await research.getByRole('button', { name: 'Pausar vídeo de fondo' }).press('Enter');
    assert(await video.evaluate(element => element.paused));
    await research.getByRole('button', { name: 'Reproducir vídeo de fondo' }).press('Enter');
    await research.waitForFunction(() => !document.getElementById('investigaciones-video').paused);
    await research.emulateMedia({ reducedMotion: 'reduce' });
    await research.waitForFunction(() => document.getElementById('investigaciones-video').paused);
    assert(!(await research.locator('[data-investigaciones-video-toggle]').isVisible()));
  } finally {
    await videoContext.close();
  }

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(new URL('territorio.html', base).href, { waitUntil: 'domcontentloaded' });
  const searchMobile = mobilePage.getByRole('button', { name: 'Buscar en EcoSelva' });
  await searchMobile.tap();
  const mobileDialog = mobilePage.getByRole('dialog', { name: 'Buscar en el sitio' });
  await mobileDialog.waitFor();
  const searchBounds = await mobileDialog.boundingBox();
  assert(searchBounds && searchBounds.x >= 0 && searchBounds.x + searchBounds.width <= 390);
  await mobileDialog.getByRole('button', { name: 'Cerrar búsqueda' }).tap();
  await mobileDialog.waitFor({ state: 'hidden' });
  assert(await searchMobile.evaluate(node => node === document.activeElement));
  const canvas = mobilePage.locator('.selva-territorio-canvas');
  await canvas.scrollIntoViewIfNeeded();
  await mobilePage.locator('.selva-territorio-svg').waitFor({ timeout: 10000 });
  const toggle = mobilePage.locator('.territorio-gesto-toggle');
  await toggle.waitFor();
  const before = await canvas.evaluate(node => getComputedStyle(node).touchAction);
  assert(before.includes('pan-y'), 'El mapa móvil debe permitir scroll vertical por defecto');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true', 'El modo mover mapa no se activa');
  const after = await canvas.evaluate(node => getComputedStyle(node).touchAction);
  assert.equal(after, 'none', 'El modo mover mapa debe reservar el gesto al atlas');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false', 'El usuario debe poder volver al scroll de página');

  const layerPanel = mobilePage.locator('[data-atlas-panel=capas]');
  assert.equal(await layerPanel.evaluate(element => element.open), false, 'Las capas deben empezar plegadas en móvil');
  await layerPanel.locator('summary').tap();
  const layers = mobilePage.locator('.territorio-capas-opciones');
  const layerBox = await layers.boundingBox();
  assert(layerBox && layerBox.height < 320, 'Las capas móviles ocupan demasiado alto');
  assert.equal(await layers.locator('input:visible').count(), 6, 'Las seis casillas deben estar disponibles');
  assert(await layers.evaluate(element => element.scrollHeight <= element.clientHeight + 2),
    'La última capa debe quedar accesible sin desplazamiento interno');

  await mobile.close();
};

(async () => {
  await assertStaticResources();
  const browser = await chromium.launch({ headless: true });
  try {
    await verifyExperience(browser);
    console.log('Correcto: recursos globales, búsqueda, PWA offline, Ambiente, comparación de fauna y gestos móviles.');
  } finally {
    await browser.close();
  }
})().catch(async error => {
  console.error(error);
  process.exitCode = 1;
});
