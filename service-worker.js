const SITE_VERSION = null;
const PORTADA_CSS_SHA256 = null;
const PORTADA_CSS = '/assets/eco-portada.css';
const CACHE_VERSION = `ecoselva-v2.0.1-${SITE_VERSION ?? 'local'}`;
const CORE = [
  '/',
  '/index.html',
  '/region.html',
  '/region.css',
  '/images/mapas/atlas-regional-vista.svg',
  '/territorio.html',
  '/ambiente.html',
  '/naturaleza.html',
  '/naturaleza.css',
  '/flora.html',
  '/fauna.html',
  '/fauna.css',
  '/fauna.js',
  '/historia.html',
  '/areas-protegidas.html',
  '/aula.html',
  '/aula.css',
  '/aula.js',
  '/sobre-ecoselva.html',
  '/sobre-ecoselva.css',
  '/ciencia.html',
  '/ciencia.css',
  '/biblioteca.html',
  '/biblioteca.css',
  '/biblioteca.js',
  '/fuentes-metodologia.html',
  '/fichas/castana.html',
  '/manifest.json',
  '/assets/eco-tokens.css',
  PORTADA_CSS,
  '/tipografias/source-serif-4-600-latin.woff2',
  '/tipografias/inter-latin.woff2',
  '/tipografias/inter-italic-latin.woff2',
  '/images/lago-sandoval-carine06.jpg',
  '/assets/eco-base.css',
  '/assets/eco-editorial.css',
  '/assets/eco-lecturas.css',
  '/assets/eco-patterns.css',
  '/ambiente.css',
  '/historia.css',
  '/areas-protegidas.css',
  '/fichas/ficha.css',
  '/assets/eco-base.js',
  '/assets/eco-editorial.js',
  '/territorio.js',
  '/flora.js',
  '/historia.js',
  '/areas-protegidas.js',
  '/fichas/ficha.js',
  '/datos/fauna/fichas.json',
  '/datos/flora/lectura.json',
  '/images/logo-ecoselva-educacion-256.webp',
  '/images/icono-app-ecoselva.svg',
  '/images/favicon-64.png',
  '/images/lago-sandoval-768.webp',
  '/images/rio-tambopata-andreas-koenig.jpg',
  '/images/conservacion/manu.webp',
  '/images/conservacion/collpa.webp',
  '/images/aguaje-mauritia-bernard-dupont.jpg',
  '/images/jaguar-madre-de-dios.jpg',
  '/images/fauna-guacamayo.jpg',
  '/images/fauna-caiman.jpg',
  '/images/fauna-rana.jpg',
  '/images/manu-ribera-as578.jpg',
  '/images/castanal-amazonia-peru.jpg',
  '/images/mapas/minimapa-tambopata.svg',
  '/images/mapas/minimapa-manu.svg',
  '/images/mapas/minimapa-tahuamanu.svg',
  '/images/mapas/conoce-madre-de-dios-atlas.svg',
  '/images/fondos/eco-fondo-relieve-claro.jpg',
  '/images/fondos/eco-fondo-editorial-crema.jpg',
  '/images/fondos/eco-fondo-bosque-claro.jpg',
  '/images/fondos/eco-fondo-verde-oscuro.jpg',
  '/images/conexion-biodiversidad.jpg',
  '/images/conexion-ambiente.jpg',
  '/images/conexion-territorio.jpg',
  '/images/conexion-ciencia.jpg',
  '/images/agua-madre-de-dios.jpg',
  '/images/territorio-observacion-campo.webp'
];

const isDocumentPath = path => path === '/' || path.endsWith('.html');
const isHtml = response => /^text\/html(?:;|$)/i.test(response.headers.get('Content-Type') || '');

async function isCurrentDocument(response) {
  if (!isHtml(response)) return false;
  if (!SITE_VERSION) return true;
  const html = await response.clone().text();
  const version = /<html\b[^>]*\sdata-eco-version="([a-f0-9]{12})"/i.exec(html)?.[1];
  return version === SITE_VERSION;
}

async function belongsInCache(path, response) {
  return !SITE_VERSION || (!isDocumentPath(path) && !isHtml(response)) || await isCurrentDocument(response);
}

async function validPortadaCss(response) {
  if (!response || response.status !== 200 || !/^text\/css(?:;|$)/i.test(response.headers.get('Content-Type') || '')) {
    return false;
  }
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return hex === PORTADA_CSS_SHA256;
}

// Tanto la navegación directa como las peticiones de estilos usan solo la copia de esta versión.
async function portadaCss(cache) {
  const key = new URL(PORTADA_CSS, self.location.origin);
  key.searchParams.set('v', SITE_VERSION);
  const hit = await cache?.match(key.href).catch(() => null);
  if (hit && await validPortadaCss(hit).catch(() => false)) return hit;

  try {
    const response = await fetch(key.href, { cache: 'reload', redirect: 'error' });
    if (!await validPortadaCss(response)) return new Response('', { status: 502 });
    await cache?.put(key.href, response.clone()).catch(() => {});
    return response;
  } catch {
    return new Response('', { status: 504, statusText: 'Sin conexión' });
  }
}

async function precache() {
  // Primero comprueba todas las respuestas. La caché en uso se conserva si falla la descarga.
  const entries = await Promise.all(CORE.map(async path => {
    const key = new URL(path, self.location.origin);
    const source = new URL(key);
    if (SITE_VERSION) source.searchParams.set('v', SITE_VERSION);
    const response = await fetch(source, { cache: 'reload', redirect: 'error' });
    const compatible = isDocumentPath(path) ? await isCurrentDocument(response) : !isHtml(response);
    if (response.status !== 200 || !compatible ||
        (SITE_VERSION && path === PORTADA_CSS && !await validPortadaCss(response))) {
      throw new Error('Precarga de EcoSelva: respuesta incompatible para ' + path);
    }
    return [/\.(?:css|js)$/.test(path) ? source.href : key.href, response];
  }));

  const cache = await caches.open(CACHE_VERSION);
  try {
    for (const [key, response] of entries) {
      await cache.put(key, response);
    }
  } catch (error) {
    await caches.delete(CACHE_VERSION);
    throw error;
  }
}

self.addEventListener('install', event => {
  // El navegador activa la actualización cuando se cierran las pestañas controladas por la anterior.
  event.waitUntil(precache());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('ecoselva-') && key !== CACHE_VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function matchOffline(cache, request) {
  return (await cache?.match(request)) || (await cache?.match(request, { ignoreSearch: true }));
}

async function navigate(request, path, cache) {
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
  } catch {
    return (await matchOffline(cache, request)) || new Response(
      '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>EcoSelva sin conexión</title><body style="font-family:system-ui;padding:2rem;max-width:42rem;margin:auto"><h1>EcoSelva sin conexión</h1><p>Esta página todavía no fue almacenada en este dispositivo. Vuelve a conectarte una vez para guardarla automáticamente.</p><p><a href="/">Ir al inicio guardado</a></p></body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
  if (!response.ok) return response;
  if (!await belongsInCache(path, response)) {
    return (await matchOffline(cache, request)) || response;
  }
  await cache?.put(request, response.clone()).catch(() => {});
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  if (target.origin !== self.location.origin) return;
  if (request.headers.has('range') || ['video', 'audio'].includes(request.destination) || /\.(?:mp4|webm|mp3|ogg)$/i.test(target.pathname)) return;

  const cache = caches.open(CACHE_VERSION).catch(() => null);
  if (SITE_VERSION && target.pathname === PORTADA_CSS) {
    event.respondWith(cache.then(portadaCss));
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith(cache.then(store => navigate(request, target.pathname, store)));
    return;
  }

  const version = target.searchParams.get('v');
  const cached = cache.then(store => store?.match(request));
  const update = cached.then(async hit => {
    if (hit && SITE_VERSION && version === SITE_VERSION) return hit;
    const response = await fetch(request);
    if (response.ok && (!SITE_VERSION || !version || version === SITE_VERSION)
        && await belongsInCache(target.pathname, response)) {
      const store = await cache;
      await store?.put(request, response.clone()).catch(() => {});
    }
    return response;
  }).catch(() => null);
  event.waitUntil(update);
  event.respondWith((async () => {
    const response = (await cached) || (await update);
    if (response) return response;
    const store = await cache;
    return (await store?.match(request, { ignoreSearch: true }))
      || new Response('', { status: 504, statusText: 'Sin conexión' });
  })());
});
