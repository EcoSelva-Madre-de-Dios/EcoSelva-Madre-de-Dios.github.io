/* Comprueba una actualización real, con caché HTTP, Cache Storage y perfiles de Chromium. */
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { chromium } = require('playwright');

const ROUTES = ['/', '/region.html', '/historia.html', '/naturaleza.html', '/flora.html',
  '/fauna.html', '/fichas/castana.html', '/territorio.html', '/ambiente.html',
  '/areas-protegidas.html', '/ciencia.html', '/biblioteca.html',
  '/fuentes-metodologia.html', '/aula.html', '/sobre-ecoselva.html'];
const OLD_HTML = ['/index.html', '/historia.html', '/flora.html', '/fichas/castana.html',
  '/territorio.html', '/ambiente.html', '/areas-protegidas.html', '/biblioteca.html',
  '/fuentes-metodologia.html'];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript',
  '.css': 'text/css', '.json': 'application/json', '.geojson': 'application/geo+json',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.woff2': 'font/woff2' };
const FOREIGN = 'prueba-otro-proyecto';
const FOREIGN_PATH = '/__pwa-cache-ajena';
const FOREIGN_TEXT = 'La actualización debe conservar esta respuesta';
const PORTADA = '/assets/eco-portada.css';
const PROBE = '/__pwa-estado';
const CACHE_AGE = 600;
const buildMarker = html => /<html\b[^>]*\sdata-eco-version="([a-f0-9]{12})"/i.exec(html)?.[1];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

async function release(directory, cacheName) {
  const root = await fs.realpath(directory);
  const version = buildMarker(await fs.readFile(path.join(root, 'index.html'), 'utf8'));
  assert(version, 'Falta el identificador del artefacto en ' + root);
  return { root, version, cache: cacheName || 'ecoselva-v2.0.1-' + version, files: new Map() };
}

async function file(revision, pathname) {
  const name = pathname === '/' ? '/index.html' : pathname;
  const local = path.resolve(revision.root, '.' + name);
  assert(local.startsWith(revision.root + path.sep), name);
  if (!revision.files.has(local)) {
    const body = await fs.readFile(local);
    revision.files.set(local, {
      body,
      etag: '"' + sha(body).slice(0, 20) + '-' + body.length.toString(16) + '"',
      type: MIME[path.extname(local)] || 'application/octet-stream',
      version: path.extname(local) === '.html' ? buildMarker(body.toString('utf8')) : undefined,
    });
  }
  return revision.files.get(local);
}

async function fixture(initial) {
  const state = { release: initial, requests: [], fault: null, disconnected: false };
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    const seen = { at: Date.now(), pathname, url: req.url, mode: req.headers['sec-fetch-mode'],
      destination: req.headers['sec-fetch-dest'], cacheControl: req.headers['cache-control'],
      ifNoneMatch: req.headers['if-none-match'] };
    if (pathname === '/' || pathname.endsWith('.html') || pathname === '/service-worker.js' || pathname === PORTADA) {
      state.requests.push(seen);
    }

    if (state.disconnected || (state.fault?.type === 'red' && pathname === '/historia.html')) {
      seen.result = 'conexión interrumpida';
      req.socket.destroy();
      return;
    }
    if (pathname === PROBE) {
      res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
      res.end('<!doctype html><meta charset="utf-8"><title>Estado de la prueba PWA</title>');
      return;
    }
    try {
      const source = state.fault?.type === 'cdn' && pathname === '/historia.html'
        ? state.fault.release : state.release;
      const item = pathname === PORTADA && state.fault?.css
        ? state.fault.css : await file(source, pathname);
      if (pathname === PORTADA) seen.sha256 = sha(item.body);
      const headers = { 'Content-Type': item.type, 'ETag': item.etag,
        'Cache-Control': pathname === '/service-worker.js' ? 'no-cache' : 'max-age=' + CACHE_AGE };
      seen.version = item.version;
      seen.etag = item.etag;
      seen.responseCacheControl = headers['Cache-Control'];
      if (req.headers['if-none-match'] === item.etag) {
        seen.status = 304;
        res.writeHead(304, headers).end();
      } else {
        seen.status = 200;
        res.writeHead(200, headers).end(item.body);
      }
    } catch (error) {
      seen.status = error.code === 'ENOENT' ? 404 : 500;
      res.writeHead(seen.status, { 'Cache-Control': 'no-store' }).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  state.origin = 'http://127.0.0.1:' + server.address().port;
  state.close = () => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  });
  return state;
}

async function waitFor(probe, description, timeout = 15000) {
  const deadline = Date.now() + timeout;
  let result;
  while (Date.now() < deadline) {
    result = await probe();
    if (result) return result;
    await delay(120);
  }
  throw new Error('Agotado el tiempo de espera de ' + description);
}

async function visit(page, origin, target, expected, offline = false) {
  const response = await page.goto(origin + target, { waitUntil: 'domcontentloaded', timeout: 12000 });
  assert.equal(response?.status(), 200, target);
  if (offline) assert.equal(response.fromServiceWorker(), true, 'Navegación sin trabajador: ' + target);
  const version = await page.locator('html').getAttribute('data-eco-version');
  assert.equal(version, expected, 'Versión de ' + target);
  await page.locator('main').first().waitFor({ state: 'visible', timeout: 6000 });
  return { ruta: target, version, estado: response.status(), trabajador: response.fromServiceWorker() };
}

async function cacheSnapshot(page, revision) {
  return page.evaluate(async ({ name, routes, foreign, foreignPath }) => {
    const names = await caches.keys();
    const registration = await navigator.serviceWorker.getRegistration();
    const controller = navigator.serviceWorker.controller;
    const documents = [];
    for (const route of routes) {
      const response = await caches.match(location.origin + route, { cacheName: name });
      const html = await response?.text();
      documents.push({ ruta: route, status: response?.status, etag: response?.headers.get('etag'),
        version: /<html\b[^>]*\sdata-eco-version="([a-f0-9]{12})"/i.exec(html || '')?.[1] });
    }
    return { nombres: names, controlador: controller?.state, mismoActivo: registration?.active === controller,
      esperando: registration?.waiting?.state, documentos: documents,
      cacheAjena: await (await caches.match(location.origin + foreignPath, { cacheName: foreign }))?.text() };
  }, { name: revision.cache, routes: [...ROUTES, '/index.html'], foreign: FOREIGN, foreignPath: FOREIGN_PATH });
}

async function assertActive(page, revision) {
  const result = await waitFor(async () => {
    const snapshot = await cacheSnapshot(page, revision);
    return snapshot.controlador === 'activated' && snapshot.mismoActivo &&
      snapshot.nombres.includes(revision.cache) && snapshot;
  }, 'la activación de ' + revision.version);
  assert.equal(result.cacheAjena, FOREIGN_TEXT);
  for (const item of result.documentos) {
    assert.equal(item.status, 200, 'Precarga completa de ' + item.ruta);
    assert.equal(item.version, revision.version, 'Marcador precargado de ' + item.ruta);
  }
  return result;
}

async function storeForeign(page) {
  await page.evaluate(async ({ name, target, value }) => {
    await (await caches.open(name)).put(location.origin + target, new Response(value));
  }, { name: FOREIGN, target: FOREIGN_PATH, value: FOREIGN_TEXT });
}

async function install(page, state, revision) {
  const response = await visit(page, state.origin, '/?eco-sw-test=1', revision.version);
  assert.equal(response.trabajador, false, 'El perfil debe comenzar limpio');
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated',
    null, { timeout: 15000 });
  await storeForeign(page);
}

async function contaminate(page, old, pilot) {
  const pages = await Promise.all(OLD_HTML.map(async route => {
    const entry = await file(old, route);
    return { route, html: entry.body.toString('utf8'), etag: entry.etag };
  }));
  await page.evaluate(async ({ entries, name, maxAge }) => {
    const cache = await caches.open(name);
    for (const { route, html, etag } of entries) {
      await cache.put(location.origin + route, new Response(html, {
        headers: { 'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'max-age=' + maxAge, 'ETag': etag },
      }));
    }
  }, { entries: pages, name: pilot.cache, maxAge: CACHE_AGE });
  const observed = (await cacheSnapshot(page, pilot)).documentos.filter(item => item.version === old.version);
  assert.deepEqual(observed.map(item => item.ruta).sort(), [...OLD_HTML].sort());
  for (const document of observed) {
    assert.equal(document.etag, pages.find(item => item.route === document.ruta).etag);
  }
  return observed;
}

async function requestUpdate(page) {
  return page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    window.controladorPwaAnterior = navigator.serviceWorker.controller;
    window.estadosPwa = [];
    const watch = worker => {
      if (worker) {
        window.estadosPwa.push(worker.state);
        worker.addEventListener('statechange', () => window.estadosPwa.push(worker.state));
      }
    };
    reg.addEventListener('updatefound', () => watch(reg.installing), { once: true });
    try {
      await reg.update();
      if (reg.installing && window.estadosPwa.length === 0) watch(reg.installing);
      return null;
    } catch (error) {
      return error.message;
    }
  });
}

async function updateState(page) {
  return page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    return { estados: window.estadosPwa || [], instalando: reg?.installing?.state,
      esperando: reg?.waiting?.state, controlador: navigator.serviceWorker.controller?.state,
      previo: navigator.serviceWorker.controller === window.controladorPwaAnterior };
  });
}

async function openActivatedProbe(context, state, revision) {
  return waitFor(async () => {
    const page = await context.newPage();
    await page.goto(state.origin + PROBE, { waitUntil: 'domcontentloaded' });
    const info = await cacheSnapshot(page, revision);
    if (info.controlador === 'activated' && info.mismoActivo && info.nombres.includes(revision.cache) &&
      info.nombres.filter(name => name.startsWith('ecoselva-')).length === 1) {
      return page;
    }
    await page.close();
    return null;
  }, 'el nuevo trabajador después de cerrar las pestañas');
}

async function offlineRoutes(state, context, page, revision) {
  state.disconnected = true;
  try {
    await context.setOffline(true);
    const result = [];
    for (const target of ROUTES) result.push(await visit(page, state.origin, target, revision.version, true));
    return result;
  } finally {
    await context.setOffline(false);
    state.disconnected = false;
  }
}

async function assertNetworkPrecache(state, first, revision) {
  const requests = state.requests.slice(first);
  const pages = [...ROUTES, '/index.html'];
  const html = requests.filter(entry => pages.includes(entry.pathname));
  assert(html.every(entry => entry.status !== 200 || entry.mode !== 'navigate'),
    'La precarga se debe verificar sin navegación previa');
  for (const route of pages) {
    const match = html.find(entry => entry.url === route + '?v=' + revision.version &&
      entry.version === revision.version && entry.status === 200);
    assert(match, 'Falta precarga HTTP de la nueva versión de ' + route);
    assert.match(match.cacheControl || '', /(?:^|,\s*)(?:no-cache|max-age=0)(?:,|$)/i,
      'La precarga debe evitar la caché HTTP local de ' + route);
  }
  return html;
}

async function cachedPortada(page, revision) {
  return page.evaluate(async ({ name, path }) => {
    const cache = await caches.open(name);
    const keys = (await cache.keys()).filter(key => new URL(key.url).pathname === path);
    return Promise.all(keys.map(async key => {
      const data = await (await cache.match(key)).arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', data);
      return { url: key.url, sha256: Array.from(new Uint8Array(digest),
        byte => byte.toString(16).padStart(2, '0')).join('') };
    }));
  }, { name: revision.cache, path: PORTADA });
}

async function testPortadaRefill(page, state, candidate, fault) {
  const url = state.origin + PORTADA + '?v=' + candidate.version;
  const expected = sha((await file(candidate, PORTADA)).body);
  const valid = [{ url, sha256: expected }];
  assert.deepEqual(await cachedPortada(page, candidate), valid);
  state.fault = fault;
  try {
    assert(await page.evaluate(async ({ name, url }) => (await caches.open(name)).delete(url),
      { name: candidate.cache, url }));
    // Ninguna variante de URL debe poder reponer el CSS incorrecto.
    for (const target of [url, PORTADA, PORTADA + '?v=otra']) {
      assert.equal(await page.evaluate(async path => (await fetch(path)).status, target), 502);
      assert.deepEqual(await cachedPortada(page, candidate), []);
    }
    const direct = await page.context().newPage();
    try {
      const response = await direct.goto(url);
      assert.equal(response.status(), 502);
      assert(response.fromServiceWorker());
      assert.deepEqual(await cachedPortada(page, candidate), []);
    } finally {
      await direct.close();
    }
  } finally {
    state.fault = null;
  }
  assert.equal(await page.evaluate(async path => (await fetch(path)).status, url), 200);
  const restored = await cachedPortada(page, candidate);
  assert.deepEqual(restored, valid);
  return restored;
}

async function scenario(old, pilot, candidate, options, report) {
  const initial = options.initial || candidate;
  const state = await fixture(initial);
  const scratch = await fs.realpath(process.env.ECOSELVA_PWA_TMP || os.tmpdir());
  const profile = await fs.mkdtemp(path.join(scratch, 'ecoselva-pwa-'));
  const launch = () => chromium.launchPersistentContext(profile, {
    headless: true, serviceWorkers: 'allow', args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
    executablePath: process.env.ECOSELVA_CHROMIUM || undefined,
  });
  let context;
  try {
    context = await launch();
    report.navegador = await context.newCDPSession(context.pages()[0])
      .then(session => session.send('Browser.getVersion')).then(info => info.product);
    const page = context.pages()[0];
    await install(page, state, initial);
    if (!options.initial) {
      report.precarga = await assertActive(page, candidate);
      report.rutasOffline = await offlineRoutes(state, context, page, candidate);
      return;
    }

    const second = await context.newPage();
    await visit(second, state.origin, '/', initial.version);
    assert.equal(await second.evaluate(() => navigator.serviceWorker.controller?.state), 'activated');
    if (options.contaminated) report.contaminacion = await contaminate(page, old, pilot);
    const previous = state.requests.find(entry => entry.pathname === '/historia.html' && entry.status === 200);
    assert.equal(previous?.responseCacheControl, 'max-age=600');
    assert(previous.etag && Date.now() - previous.at < CACHE_AGE * 1000, 'La caché HTTP anterior sigue vigente');
    report.httpAnterior = previous;
    state.release = candidate;

    let cssFault;
    if (options.failure) {
      state.fault = { type: options.failure, release: initial };
      if (options.failure === 'css') {
        const previousCss = await file(initial, PORTADA);
        const expected = sha((await file(candidate, PORTADA)).body);
        // Si las dos versiones compartieran hoja, inducir una diferencia solo en la respuesta.
        const body = sha(previousCss.body) === expected
          ? Buffer.concat([previousCss.body, Buffer.from('\n/* prueba */')]) : previousCss.body;
        cssFault = { css: { ...previousCss, body, etag: '"' + sha(body) + '"' } };
        state.fault = cssFault;
        report.css = { esperado: expected, recibido: sha(body), anterior: sha(previousCss.body) };
        report.cssPrevio = await cachedPortada(page, initial);
        assert(report.cssPrevio.some(entry => entry.sha256 === report.css.anterior));
      }
      const beforeFailure = state.requests.length;
      report.errorUpdate = await requestUpdate(page);
      report.fallo = await waitFor(async () => {
        const changed = await updateState(page);
        return changed.estados.includes('redundant') && changed;
      }, 'el rechazo de la instalación');
      assert(report.fallo.previo && !report.fallo.esperando && !report.fallo.instalando);
      const oldCache = await cacheSnapshot(page, initial);
      assert.deepEqual([...oldCache.nombres].sort(), [initial.cache, FOREIGN].sort());
      assert.equal(oldCache.cacheAjena, FOREIGN_TEXT);
      assert.equal(oldCache.documentos.find(item => item.ruta === '/historia.html').version, initial.version);
      const failedPath = cssFault ? PORTADA : '/historia.html';
      report.respuestasFallidas = state.requests.slice(beforeFailure)
        .filter(entry => entry.url === failedPath + '?v=' + candidate.version);
      assert(report.respuestasFallidas.length > 0, 'La respuesta problemática se debe solicitar a la red');
      if (cssFault) {
        assert(report.respuestasFallidas.some(entry => entry.status === 200 && entry.sha256 === report.css.recibido));
        assert.deepEqual(await cachedPortada(page, initial), report.cssPrevio);
      } else if (options.failure === 'cdn') {
        assert(report.respuestasFallidas.some(entry => entry.status === 200 && entry.version === initial.version));
      } else {
        assert(report.respuestasFallidas.some(entry => entry.result === 'conexión interrumpida'));
      }
      state.disconnected = true;
      await context.setOffline(true);
      try {
        report.anteriorTrasFallo = await visit(second, state.origin, cssFault ? '/' : '/historia.html', initial.version, true);
      } finally {
        await context.setOffline(false);
        state.disconnected = false;
        state.fault = null;
      }
    }

    const first = state.requests.length;
    assert.equal(await requestUpdate(page), null);
    report.espera = await waitFor(async () => {
      const current = await updateState(page);
      return current.esperando === 'installed' && current;
    }, 'el trabajador instalado en espera');
    assert(report.espera.previo && report.espera.controlador === 'activated');
    const waiting = await cacheSnapshot(page, initial);
    assert(waiting.nombres.includes(initial.cache), 'La caché anterior debe seguir disponible en espera');
    assert.equal(waiting.cacheAjena, FOREIGN_TEXT);
    state.disconnected = true;
    await context.setOffline(true);
    try {
      report.pestanaAnterior = await visit(second, state.origin, '/', initial.version, true);
    } finally {
      await context.setOffline(false);
      state.disconnected = false;
    }
    await assertNetworkPrecache(state, first, candidate);
    report.precargaHttp = state.requests.slice(first).filter(entry => entry.version === candidate.version);
    assert(Date.now() - previous.at < CACHE_AGE * 1000, 'Se debe actualizar sin esperar al vencimiento');

    await context.close();
    context = await launch();
    const reopened = await openActivatedProbe(context, state, candidate);
    try {
      report.precarga = await assertActive(reopened, candidate);
      assert(!report.precarga.nombres.includes(initial.cache));
      report.rutasOffline = await offlineRoutes(state, context, reopened, candidate);
      if (cssFault) report.cssRepuesto = await testPortadaRefill(reopened, state, candidate, cssFault);
    } finally {
      await reopened.close();
    }
    assert.equal(state.requests.slice(first).filter(entry => entry.status === 200 &&
      entry.mode === 'navigate' && ROUTES.includes(entry.pathname)).length, 0,
    'Ninguna de las 15 rutas se debe navegar online durante la actualización');
  } finally {
    report.solicitudes = state.requests;
    await context?.close();
    await state.close();
    const resolved = await fs.realpath(profile);
    assert(path.dirname(resolved) === scratch && path.basename(resolved).startsWith('ecoselva-pwa-'));
    await fs.rm(resolved, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

async function main() {
  const [oldDir, pilotDir, candidateDir, output] = process.argv.slice(2);
  assert(oldDir && pilotDir && candidateDir && output,
    'Uso: node herramientas/verificar_migracion_pwa.cjs ANTERIOR PILOTO CANDIDATO REPORTE.json');
  const old = await release(oldDir, 'ecoselva-2026-10-q');
  const pilot = await release(pilotDir, 'ecoselva-v2-consolidacion-2');
  const candidate = await release(candidateDir);
  assert.equal(new Set([old.version, pilot.version, candidate.version]).size, 3);
  const report = {
    iniciado: new Date().toISOString(),
    versiones: { anterior: old.version, piloto: pilot.version, candidata: candidate.version },
    maxAgeObservado: CACHE_AGE, escenarios: {},
  };
  const cases = [
    ['instalacion-limpia', {}],
    ['migracion-desde-version-anterior', { initial: old }],
    ['migracion-desde-piloto', { initial: pilot }],
    ['migracion-desde-piloto-contaminado', { initial: pilot, contaminated: true }],
    ['fallo-de-red-y-reintento', { initial: pilot, failure: 'red' }],
    ['cdn-respuesta-anterior-y-reintento', { initial: pilot, failure: 'cdn' }],
    ['css-portada-anterior-y-reintento', { initial: pilot, failure: 'css' }],
  ];
  for (const [name, options] of cases) {
    const record = report.escenarios[name] = {};
    try {
      await scenario(old, pilot, candidate, options, record);
      record.resultado = 'correcto';
      console.log(name + ': correcto');
    } catch (error) {
      record.resultado = 'fallo';
      record.error = error.stack;
      process.exitCode = 1;
      console.error(name + ': ' + error.message);
    }
  }
  report.finalizado = new Date().toISOString();
  await fs.mkdir(path.dirname(path.resolve(output)), { recursive: true });
  await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
