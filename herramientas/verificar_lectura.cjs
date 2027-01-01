/* Regresiones de lectura editorial: datos únicos, controles diferidos y regreso al origen. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.argv[2] || 'http://127.0.0.1:8765/';
const pages = ['index.html','region.html','naturaleza.html','flora.html','fauna.html','territorio.html','ambiente.html','historia.html','areas-protegidas.html','ciencia.html', 'biblioteca.html', 'aula.html', 'sobre-ecoselva.html','fuentes-metodologia.html','fichas/castana.html'];
const faunaData = JSON.parse(fs.readFileSync('datos/fauna/fichas.json', 'utf8'));
let browser;
async function position(page, trigger, dialog, close) {
  await trigger.scrollIntoViewIfNeeded();
  await trigger.evaluate(element => element.addEventListener('pointerdown', () => { window.ecoReadingOrigin = scrollY; }, {once:true}));
  await trigger.click();
  await page.locator(dialog + '[open]').waitFor();
  const before = await page.evaluate(() => window.ecoReadingOrigin);
  const text = await page.locator(dialog).innerText();
  assert(text.trim().length > 80, 'Panel vacío o incompleto: ' + dialog);
  await page.locator(dialog + ' ' + close).click();
  await page.waitForFunction(selector => !document.querySelector(selector).open, dialog);
  assert(Math.abs(await page.evaluate(() => scrollY) - before) < 2, 'Se pierde la posición al cerrar ' + dialog);
  assert(await trigger.evaluate(element => document.activeElement === element), 'No vuelve el foco al origen');
}
(async () => {
  browser = await chromium.launch();
  for (const [width,height] of [[320,844],[390,844],[1440,900]]) {
    const context = await browser.newContext({ viewport:{width,height}, reducedMotion:'reduce' });
    const page = await context.newPage(), errors = [], photos = new Map();
    await page.route(/googletagmanager|google-analytics/, route => route.abort());
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
    for (const file of pages) {
      await page.goto(new URL(file,base).href,{waitUntil:'domcontentloaded'});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Desborde: '+file);
      assert.equal(await page.locator('time').evaluateAll(items=>items.filter(e=>/revisión|revisado|revisada/i.test(e.parentElement.textContent+' '+(e.parentElement.previousElementSibling?.textContent||''))&&!e.closest('footer')).length),0,'Revisión fuera del pie: '+file);
      assert.equal(await page.locator('footer.eco-global-footer time,footer.selva-pie-final time').count(),1,'Debe haber una revisión única: '+file);
      const invalidImages = await page.locator('img').evaluateAll((images, pageName) => {
        // La foto de apertura de R07 requiere prioridad alta. Comprobarla antes
        // de la regla general para que añadir loading="lazy" también falle.
        const r07 = pageName === 'fichas/castana.html';
        const principal = r07 ? images.filter(image =>
          image.matches('article[data-ficha] > header.ficha-hero > figure.ficha-foto > img')) : [];
        if (r07 && principal.length !== 1) return ['R07 requiere una única fotografía principal'];
        return images.filter(image => {
          const source = image.getAttribute('src') || '';
          if (image === principal[0]) {
            return source !== '../images/castana-commons-745.jpg' ||
              image.srcset !== '../images/castana-commons-480.jpg 480w, ../images/castana-commons-745.jpg 745w' ||
              image.sizes !== '(max-width: 720px) calc(100vw - 36px), (max-width: 1260px) 38vw, 456px' ||
              image.getAttribute('width') !== '745' || image.getAttribute('height') !== '858' ||
              image.fetchPriority !== 'high' || image.loading === 'lazy' || image.decoding !== 'async' || !image.alt.trim();
          }
          const hero = pageName === 'ambiente.html' && image.matches('.ambiente-hero-visual img') &&
            source === 'images/manu-ribera-as578.jpg' && image.fetchPriority === 'high' && image.loading !== 'lazy';
          const sandoval = pageName === 'index.html' && image.matches('.portada-hero img') &&
            source === 'images/lago-sandoval-carine06.jpg' && image.fetchPriority === 'high' &&
            image.loading !== 'lazy' && Boolean(image.srcset);
          const manu = pageName === 'region.html' && image.matches('.region-hero img') &&
            source === 'images/conservacion/manu.webp' && image.fetchPriority === 'high' && image.loading !== 'lazy';
          const collpa = pageName === 'naturaleza.html' && image.matches('.eco-naturaleza-hero img') &&
            source === 'images/conservacion/collpa.webp' && image.fetchPriority === 'high' && image.loading !== 'lazy';
          const aguaje = pageName === 'flora.html' && image.matches('.flora-presentacion img') &&
            source === 'images/aguaje-mauritia-bernard-dupont.jpg' && image.fetchPriority === 'high' && image.loading !== 'lazy';
          const aula = pageName === 'aula.html' && image.matches('.aula-foto-portada img') &&
            source === 'images/conservacion/manu.webp' && image.fetchPriority === 'high' && image.loading !== 'lazy';
          const deferred = aula || image.loading === 'lazy' || /logo/i.test(source) || hero || sandoval || manu || collpa || aguaje;
          return !image.hasAttribute('width') || !image.hasAttribute('height') || !deferred;
        }).map(image => image.getAttribute('src'));
      }, file);
      assert.deepEqual(invalidImages, [], 'Imágenes con atributos o carga incorrectos: ' + file);
      assert.equal(await page.locator('dialog:not([open]) button').count(),0,'Controles creados dentro de un diálogo cerrado: '+file);
      const images=await page.locator('img[src]').evaluateAll(items=>items.map(e=>new URL(e.src).pathname).filter(src=>/\.(jpg|jpeg|png|webp)$/i.test(src)&&!/logo/i.test(src)));
      for(const src of images){
        const reuseOfTambopata =
          src === new URL('images/rio-tambopata-andreas-koenig.jpg', base).pathname &&
          photos.get(src) === 'index.html' && file === 'territorio.html';
        const reuseOfManuRibera = src === new URL('images/manu-ribera-as578.jpg', base).pathname &&
          photos.get(src) === 'region.html' && file === 'ambiente.html';
        const regionalManu = src === new URL('images/conservacion/manu.webp', base).pathname &&
          (file === 'region.html' || (file === 'areas-protegidas.html' && photos.get(src) === 'region.html'));
        const manuEnAula = file === 'aula.html' && src === new URL('images/conservacion/manu.webp', base).pathname;
        if (manuEnAula) {
          assert.match(await page.locator('.aula-foto-portada figcaption').textContent(), /Erfil.*Wikimedia Commons.*CC BY-SA 4\.0/);
        }
        if (file === 'region.html' && regionalManu) {
          const caption = page.locator('.region-hero figcaption');
          assert.match(await caption.textContent(), /Erfil.*Wikimedia Commons.*CC BY-SA 4\.0/);
        }
        const collpa = src === new URL('images/conservacion/collpa.webp', base).pathname;
        const reuseOfCollpa = collpa && file === 'areas-protegidas.html' && photos.get(src) === 'naturaleza.html';
        if (collpa && file === 'naturaleza.html') {
          assert.match(await page.locator('.eco-naturaleza-hero figcaption').textContent(), /Olahgy.*Wikimedia Commons.*CC BY-SA 4\.0/);
        }
        if (reuseOfCollpa) {
          assert.match(await page.locator('figcaption').filter({ hasText: 'Collpa Colorado' }).first().textContent(), /Olahgy.*CC BY-SA 4\.0/);
        }
        assert(!photos.has(src) || reuseOfTambopata || reuseOfManuRibera || regionalManu || reuseOfCollpa || manuEnAula, 'Fotografía repetida: '+src+' en '+photos.get(src)+' y '+file);
        if (reuseOfManuRibera) {
          assert.match(await page.locator('.ambiente-hero-visual figcaption').textContent(), /As578.*Wikimedia Commons.*CC BY-SA 2\.5/);
        }
        if (reuseOfTambopata) {
          const caption = page.locator('.territorio-foto-observa figcaption');
          assert.match(await caption.textContent(), /Andreas König.*Wikimedia Commons.*CC BY-SA 3\.0/);
        }
        photos.set(src,file);
      }
      const notes=await page.locator('.eco-block-sources,.ficha-nota,.eco-footer-review').evaluateAll(items=>items.filter(e=>e.getClientRects().length).map(e=>parseFloat(getComputedStyle(e).fontSize)));
      assert(notes.every(size=>size>=13),'Notas menores de 13px');
    }
    await page.goto(new URL('historia.html',base).href,{waitUntil:'domcontentloaded'});
    const historyFilters = page.locator('[data-historia-filtro]');
    const milestoneCount = await page.locator('[data-historia-categoria]').count();
    for (const filter of await historyFilters.all()) {
      const category = await filter.getAttribute('data-historia-filtro');
      await filter.click();
      assert.equal(await filter.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('[data-historia-filtro][aria-pressed="true"]').count(), 1);
      const expected = await page.locator('[data-historia-categoria]').evaluateAll((items, category) => items.filter(item => category === 'todos' || item.dataset.historiaCategoria === category).length, category);
      assert.equal(await page.locator('[data-historia-categoria]:visible').count(), expected, 'Filtro de historia incorrecto: ' + category);
      assert((await page.locator('.historia-conteo').textContent()).startsWith(`${expected} de ${milestoneCount} hitos`));
    }
    await position(page, page.locator('[data-historia-fuente]').first(), '.historia-modal', '[data-historia-cerrar]');
    await page.goto(new URL('historia.html#fuente-ese-eja',base).href,{waitUntil:'domcontentloaded'});
    assert(await page.locator('#fuente-ese-eja').isVisible(), 'Fuente enlazada oculta en Historia');
    assert(await page.locator('#fuente-ese-eja').evaluate(element => document.activeElement === element));
    await page.goto(new URL('index.html',base).href,{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('[data-fauna-especie]').count(),0,'Inicio duplica las fichas de Fauna');
    await page.locator('#portada-curiosidades summary').press('Enter');
    await position(page,page.locator('.selva-flip-toggle').first(),'#selva-historia-modal','.selva-historia-cerrar');
    assert.equal(await page.locator('#inicio a[href="region.html"]').count(),1,'Acceso del héroe duplicado');
    assert.equal(await page.locator('img[src="images/castana.jpg"]').count(),0,'Foto sin relación con uso sostenible');
    await page.goto(new URL('fauna.html',base).href,{waitUntil:'domcontentloaded'});
    assert.deepEqual(await page.locator('.fauna-recuento').evaluateAll(rows => rows.map(row => [
      row.querySelector('a').textContent.trim(), row.querySelector('[data-fauna-count]').textContent.trim()
    ])), [['Mamíferos','214'],['Aves','755'],['Reptiles','132'],['Anfibios','124']]);
    assert.equal(await page.locator('details[data-fauna-especie][open]').count(),0);
    for (const [key, group] of Object.entries(faunaData)) {
      const records=page.locator(`#fauna-` + key + ` details[data-fauna-especie]`);
      assert.equal(await records.count(),3);
      assert.deepEqual(await records.evaluateAll(nodes => nodes.map(node => node.dataset.faunaEspecie)), group.species.map(species => species[0]));
      const photo=page.locator(`#fauna-` + key + ` .fauna-foto`);
      assert.equal(await photo.locator('img').count(),1);
      assert.equal(await photo.locator('img').getAttribute('src'),group.photo);
      assert((await photo.locator('figcaption').textContent()).includes(group.species[0][0]));
      assert.equal(await records.first().getAttribute('data-fauna-foto-individual'), '');
      assert((await photo.locator('figcaption').textContent()).includes(group.photoPlace));
      assert((await photo.locator('figcaption').textContent()).includes(group.author));
      assert.equal(await photo.getByRole('link', { name: group.license, exact: true }).getAttribute('href'),group.licenseUrl);
      const record=records.nth(1);
      const trigger=record.locator('summary');
      await trigger.focus();
      await trigger.scrollIntoViewIfNeeded();
      const before=await page.evaluate(() => scrollY);
      await trigger.press('Enter');
      assert(await record.locator('.fauna-detalle').isVisible());
      assert(await record.locator('.fauna-nota-foto').isVisible());
      assert(!await photo.isVisible(), 'No mostrar la foto de otra especie dentro del grupo: ' + key);
      assert(await record.evaluate(node => {
        const group = node.closest('.fauna-grupo').getBoundingClientRect();
        const text = node.closest('.fauna-grupo-texto').getBoundingClientRect();
        return Math.abs(group.width - text.width) < 2;
      }), 'El registro sin foto debe ocupar todo el ancho del grupo: ' + key);
      await trigger.press('Enter');
      assert(await photo.isVisible(), 'Recuperar la imagen representativa al cerrar la ficha: ' + key);
      assert(Math.abs(await page.evaluate(() => scrollY)-before)<2, `${width}px ${key}: se pierde la posición al cerrar la ficha`);
      assert(await trigger.evaluate(node => node === document.activeElement));
      await trigger.press('Enter');
      const photographed = records.first().locator('summary');
      await photographed.press('Enter');
      assert.equal(await record.getAttribute('open'), null);
      assert(await photo.isVisible(), 'La selección de la especie fotografiada debe recuperar su imagen: ' + key);
      await photographed.press('Enter');
    }
    await page.goto(new URL('flora.html',base).href,{waitUntil:'domcontentloaded'});
    await position(page,page.locator('.flora-cita a:visible').first(),'#eco-context-viewer','.eco-overlay-close');
    await page.goto(new URL('fichas/castana.html',base).href,{waitUntil:'domcontentloaded'});
    const model=JSON.parse(fs.readFileSync('datos/fichas/castana.json','utf8'));
    assert.equal(await page.locator('[data-campo="valor"]').count(),model.indicadores.length);
    for (const record of model.indicadores) {
      const row=page.locator('[data-registro-resumen="'+record.id+'"]');
      assert.equal(await row.locator('[data-campo="valor"]').getAttribute('data-valor'),record.valor);
      await position(page,row.locator('a[data-eco-record]'),'#eco-context-viewer','.eco-overlay-close');
    }
    // Las fichas generadas siguen disponibles aunque fallen las solicitudes al catálogo.
    let faunaRequests=0;
    await page.route('**/datos/fauna/fichas.json*', route => {
      faunaRequests++;
      return route.abort();
    });
    for (const [group, record] of Object.entries(faunaData)) {
      for (const [name, scientific, place, source] of record.species) {
        const target=new URL('fauna.html#biodiversidad',base);
        target.search=new URLSearchParams({ fauna: group, especie: name });
        await page.goto(target.href,{waitUntil:'domcontentloaded'});
        const details=page.locator('details[data-fauna-especie][open]');
        assert.equal(await details.count(),1,name + ': destino de consulta');
        assert.equal(await details.getAttribute('data-fauna-especie'),name);
        assert.equal(await details.locator('summary em').textContent(),scientific);
        assert.equal(await details.locator('.fauna-detalle dd').textContent(),place || record.place);
        assert.equal(await details.locator('.fauna-detalle a').getAttribute('href'),source || record.source);
        assert(await details.locator('summary').evaluate(node => node === document.activeElement));
      }
    }
    assert.equal(faunaRequests,0,'Las fichas de lectura requieren una descarga posterior');
    await page.unroute('**/datos/fauna/fichas.json*');
    assert.deepEqual(errors,[]);
    await context.close();
    console.log('Lectura correcta:',width+'×'+height,'datos únicos, créditos, fichas de fauna independientes del catálogo y posición conservada.');
  }
  // Con animación habilitada, los cuatro valores deben conservarse desde la primera lectura.
  const normal=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'no-preference'});
  const moving=await normal.newPage();
  await moving.route(/googletagmanager|google-analytics/,r=>r.abort());
  await moving.goto(new URL('fauna.html',base).href,{waitUntil:'domcontentloaded'});
  for(let frame=0;frame<5;frame++){
    assert.deepEqual(await moving.locator('[data-fauna-count]').allTextContents(),['214','755','132','124'],'Cifra documental sustituida por un contador transitorio');
    await moving.evaluate(()=>new Promise(resolve=>requestAnimationFrame(resolve)));
  }
  await normal.close();
  assert(fs.statSync('images/ecoselva-planas.svg').size<10000);
  await browser.close();
})().catch(async error=>{console.error(error);await browser?.close();process.exitCode=1;});
