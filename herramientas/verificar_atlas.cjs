/* Verificación del refinamiento: colisiones, escala, carga por intención y tamaños. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const base = process.argv[2] || 'http://127.0.0.1:8765/';
const sizes = [[1366,768],[1440,900],[1536,864],[1920,1080],[2560,1440],[1024,1024],[900,1024],[820,1024],[768,1024],[390,844],[412,915],[320,800]];
const pages = ['index.html','region.html','naturaleza.html','flora.html','fauna.html','territorio.html','ambiente.html','historia.html','areas-protegidas.html','ciencia.html', 'biblioteca.html', 'aula.html', 'sobre-ecoselva.html','fuentes-metodologia.html','fichas/castana.html'];
async function labels(page, selector) {
  const items = await page.locator(selector + ' .eco-atlas-label').evaluateAll(elements => elements.filter(e => e.dataset.atlasVisible === 'true').map(e => {
    const r = e.getBoundingClientRect(), m = e.getScreenCTM();
    return {name:e.textContent,x:r.x,y:r.y,w:r.width,h:r.height,font:parseFloat(getComputedStyle(e).fontSize) * m.a};
  }));
  assert(items.length >= 2, 'Debe haber etiquetas legibles');
  items.forEach((a,i) => {
    assert(a.font >= 12.99 && a.font <= 14.01, a.name + ': tipografía fuera de jerarquía');
    for (const b of items.slice(i+1)) assert(!(a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y), 'Colisión: '+a.name+' / '+b.name);
  });
  return items.length;
}
async function scale(page, svgSelector, scaleSelector) {
  const values = await page.evaluate(({svgSelector,scaleSelector}) => {
    const svg = document.querySelector(svgSelector), el = document.querySelector(scaleSelector);
    return {width:el.querySelector('i').getBoundingClientRect().width,km:Number(el.dataset.km),unit:Number(el.dataset.metresPerUnit),matrix:svg.getScreenCTM().a};
  }, {svgSelector,scaleSelector});
  assert(Math.abs(values.width - values.km*1000/values.unit*values.matrix) < 1, 'Escala sin correspondencia con la matriz');
  assert(values.width > 10 && values.width <= 151);
  return values.km;
}
let browser;
(async () => {
  browser = await chromium.launch();
  const report = [];
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
    const page = await context.newPage(), errors = [], requests = [], failedRequests = [];
    await page.route(/googletagmanager|google-analytics/,route => route.abort());
    page.on('pageerror',e => errors.push(e.stack || e.message));
    page.on('request',r => requests.push(r.url()));
    page.on('requestfailed', request => {
      if (request.url().startsWith(base)) {
        failedRequests.push(`${request.url()} · ${request.failure()?.errorText}`);
      }
    });
    page.on('response',r => {if(r.url().startsWith(base) && r.status()>=400) errors.push(r.status()+' '+r.url());});
    for (const file of pages) {
      await page.goto(new URL(file,base).href,{waitUntil:'domcontentloaded'});
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false,file+': desborde a '+width);
      const gutters = await page.locator('.container,.anp-ancho,.ficha-contenedor').evaluateAll(elements =>
        elements.filter(node => node.offsetWidth > 0).map(node => {
          const bounds = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          const margin = Math.min(bounds.left + parseFloat(style.paddingLeft), innerWidth - bounds.right + parseFloat(style.paddingRight));
          return { element: node.id || node.className, margin };
        })
      );
      assert.deepEqual(gutters.filter(({ margin }) => margin < 17), [], `${file}: margen exterior insuficiente a ${width} px`);
    }
    requests.length=0;
    await page.goto(new URL('territorio.html',base).href,{waitUntil:'domcontentloaded'});
    await page.locator('.selva-territorio-svg').waitFor();
    await page.locator('.selva-territorio-canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('.selva-territorio-escala').dataset.km);
    await page.locator('.selva-territorio-layout[data-territorio-activo="provincias"]').waitFor();
    assert(!requests.some(url => /presentacion\/(bosques|anp|distritos)\.svg/.test(url)), 'Capas adicionales descargadas sin activación');
    const n = await labels(page,'.selva-territorio-svg');
    const before = await scale(page,'.selva-territorio-svg','.selva-territorio-escala');
    await page.locator('[data-territorio-zoom=in]').click();
    await page.waitForFunction(() => Number(document.querySelector('.selva-territorio-svg').viewBox.baseVal.width)<599);
    await scale(page,'.selva-territorio-svg','.selva-territorio-escala');
    await labels(page,'.selva-territorio-svg');
    await page.locator('[data-territorio-zoom=reset]').click();
    const layerPanel = page.locator('[data-atlas-panel=capas]');
    if (!await layerPanel.evaluate(panel => panel.open)) await layerPanel.locator('summary').press('Enter');
    if (width === 1440) {
      const rivers = page.locator('[data-territorio-capa=rios]');
      await rivers.check();
      await page.locator('#atlas-mapa').evaluate(element => element.scrollIntoView());
      const point = await page.locator('[data-mapa-feature=madre]').evaluate(river => {
        const line = river.querySelector('.selva-territorio-rio-linea');
        const path = line.localName === 'use' ? document.querySelector(line.getAttribute('href')) : line;
        for (const fraction of [.2, .3, .4, .5, .6, .7, .8]) {
          const location = path.getPointAtLength(path.getTotalLength() * fraction).matrixTransform(line.getScreenCTM());
          if (document.elementFromPoint(location.x, location.y)?.closest('[data-mapa-feature]') === river) {
            return { x: location.x, y: location.y };
          }
        }
        return null;
      });
      assert.ok(point, 'Provincias no debe interceptar un clic en el trazado del Río Madre de Dios');
      await page.mouse.click(point.x, point.y);
      await page.locator('.selva-territorio-ficha h3').filter({hasText:'Río Madre de Dios'}).waitFor();
      await rivers.uncheck();
    }
    const controls = layerPanel.locator('.territorio-capas-opciones');
    const controlGeometry = await controls.evaluate(container => {
      const box = element => element.getBoundingClientRect();
      const bounds = box(container);
      const labels = [...container.querySelectorAll('label')];
      return {
        clipped: container.scrollHeight > container.clientHeight + 1 || container.scrollWidth > container.clientWidth + 1,
        labels: labels.map(label => {
          const rect = box(label);
          const range = document.createRange();
          range.selectNodeContents(label.lastElementChild);
          const labelText = range.getBoundingClientRect();
          return rect.height >= 44 && rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 &&
            rect.bottom <= bounds.bottom + 1 && labelText.right <= rect.right + 1 && labelText.bottom <= rect.bottom + 1;
        }),
        relaid: box(container.closest('.territorio-capas')).bottom <= box(document.querySelector('#atlas-mapa')).top,
      };
    });
    assert.equal(controlGeometry.clipped, false, 'La lista debe crecer con las capas, sin desplazamiento interno');
    assert.deepEqual(controlGeometry.labels, Array(6).fill(true), 'Textos y controles de las seis capas dentro de sus tarjetas');
    if ([768, 820, 900, 1024].includes(width)) assert(controlGeometry.relaid, 'En tableta, todas las capas deben quedar encima del mapa');
    await page.locator('[data-territorio-overlay-toggle=distritos]').check();
    await page.locator('[data-territorio-overlay=distritos]').waitFor();
    assert(!requests.some(url=>/presentacion\/anp\.svg/.test(url)), 'ANP descargada al activar solo distritos');
    await page.locator('[data-territorio-overlay-toggle=anp]').check();
    await page.locator('[data-territorio-overlay=anp]').waitFor();
    for (const layer of ['distritos', 'anp']) {
      const activeFeature = page.locator(`[data-territorio-overlay=${layer}] [data-mapa-feature][tabindex="0"]`).first();
      assert(await activeFeature.count(), layer + ': falta un elemento navegable por teclado');
      assert.equal(await activeFeature.evaluate(node => node.closest('[aria-hidden="true"], [inert]') !== null), false,
        layer + ': un grupo activo sigue oculto a tecnologías de asistencia');
    }
    await page.locator('[data-territorio-capa=bosques]').check();
    await page.locator('#territorio-bosques-capa path').first().waitFor();
    assert.equal(await page.locator('#territorio-bosques-capa [data-mapa-feature]').count(),27,'Clases oficiales perdidas');
    await page.locator('[data-territorio-capa=humedales]').check();
    await page.locator('[data-territorio-capa=rios]').check();
    const legends = page.locator('.selva-territorio-leyenda');
    assert.equal(await legends.locator('.atlas-leyenda-grupo').count(), 6);
    assert(await legends.evaluate(element => element.scrollHeight <= element.clientHeight + 1 &&
      element.scrollWidth <= element.clientWidth + 1), 'Símbolos y textos de las seis leyendas sin recorte');
    await page.locator('[data-territorio-capa=bosques]').uncheck();
    assert.equal(await page.locator('.eco-atlas-legend-heading').filter({hasText:'Cobertura'}).count(),0);
    const recordPanel = page.locator('[data-atlas-panel=ficha]');
    if (!await recordPanel.evaluate(panel => panel.open)) await recordPanel.locator('summary').press('Enter');
    await page.locator('[data-territorio-tema=madre]').click();
    await page.waitForTimeout(100);
    await labels(page,'.selva-territorio-svg');
    await page.locator('.selva-territorio-canvas').screenshot({path:path.join(os.tmpdir(),'ecoselva-atlas-territorio-'+width+'.png')});
    await page.goto(new URL('areas-protegidas.html',base).href,{waitUntil:'domcontentloaded'});
    await page.locator('.anp-mapa').scrollIntoViewIfNeeded();
    await page.locator('.anp-mapa svg').waitFor();
    await page.waitForFunction(() => document.querySelector('.eco-atlas-scale')?.dataset.km);
    assert.equal(await page.locator('.anp-mapa [data-anp]').count(),6);
    await labels(page,'.anp-mapa svg');
    await scale(page,'.anp-mapa svg','.eco-atlas-scale');
    await page.locator('[data-eco-zoom=in]').click();
    await labels(page,'.anp-mapa svg');
    await scale(page,'.anp-mapa svg','.eco-atlas-scale');
    await page.locator('[data-eco-zoom=reset]').click();
    await page.locator('[data-anp-filtro=RN]').click();
    assert.equal(await page.locator('.anp-leyenda [data-anp-leyenda]:visible').count(),1);
    await page.locator('[data-anp-filtro=todos]').click();
    await page.locator('.anp-mapa').screenshot({path:path.join(os.tmpdir(),'ecoselva-atlas-anp-'+width+'.png')});
    assert.deepEqual(errors, [], `Errores de página a ${width} px. Solicitudes locales fallidas: ${failedRequests.join(', ') || 'ninguna'}`);
    report.push({width,height,pages:pages.length,territoryLabels:n,initialScaleKm:before});
    console.log('Correcto:',width+'×'+height,pages.length + ' páginas, capas por intención, etiquetas sin colisiones y escala dinámica.');
    await context.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(os.tmpdir(),'ecoselva-atlas-resultados.json'),JSON.stringify(report,null,2));
})().catch(async error=>{console.error(error);await browser?.close();process.exitCode=1;});
