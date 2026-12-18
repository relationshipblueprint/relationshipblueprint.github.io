/* اصطياد العميل — service worker
   Caches the app shell and the last export. data.json is stale-while-revalidate:
   the cached copy is served immediately with headers that say so, and the network
   copy replaces it in the background. Nothing here claims the whole page works offline. */
var CACHE = 'hunt-v2';
var SHELL = [
  '/hunt/',
  '/hunt/index.html',
  '/hunt/manifest.webmanifest',
  '/hunt/icon-192.png',
  '/hunt/icon-512.png',
  '/hunt/icon-maskable-512.png',
  '/hunt/apple-touch-icon.png'
];
var DATA = '/hunt/data.json';

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    var c = await caches.open(CACHE);
    await Promise.all(SHELL.map(function(u){
      return c.add(new Request(u, {cache:'reload'})).catch(function(){ /* one miss must not fail install */ });
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    /* v2: every older cache is deleted, including the v1 copy of data.json
       that carried row-level records. An installed phone stops serving it. */
    var keys = await caches.keys();
    await Promise.all(keys.map(function(k){ return k === CACHE ? null : caches.delete(k); }));
    await self.clients.claim();
  })());
});

async function staleWhileRevalidate(req){
  var c = await caches.open(CACHE);
  var cached = await c.match(DATA);
  var network = fetch(req, {cache:'no-store'}).then(function(r){
    if(r && r.ok) c.put(DATA, r.clone());
    return r;
  }).catch(function(){ return null; });
  if(cached){
    var body = await cached.clone().blob();
    var h = new Headers(cached.headers);
    h.set('x-hunt-cache', '1');
    h.set('x-hunt-cached-at', cached.headers.get('date') || new Date().toISOString());
    network;
    return new Response(body, {status:200, statusText:'OK', headers:h});
  }
  var fresh = await network;
  if(fresh) return fresh;
  return new Response('{}', {status:503, headers:{'content-type':'application/json'}});
}

async function networkFirst(req){
  var c = await caches.open(CACHE);
  try {
    var r = await fetch(req);
    if(r && r.ok) c.put(req, r.clone());
    return r;
  } catch(e){
    var cached = await c.match(req, {ignoreSearch:true});
    if(cached) return cached;
    var shell = await c.match('/hunt/index.html');
    if(shell) return shell;
    throw e;
  }
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  if(url.pathname === DATA){ e.respondWith(staleWhileRevalidate(req)); return; }

  if(req.mode === 'navigate'){ e.respondWith(networkFirst(req)); return; }

  if(url.pathname.indexOf('/hunt/') === 0){
    e.respondWith((async function(){
      var c = await caches.open(CACHE);
      var cached = await c.match(req);
      if(cached) return cached;
      var r = await fetch(req);
      if(r && r.ok) c.put(req, r.clone());
      return r;
    })());
  }
});
