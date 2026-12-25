// 讓工具在沒訊號的地下室也打得開。只快取工具本身，不碰圖面和紀錄。
const V = 'inspect-85f6a435d5', F = ['./', 'index.html', 'open.html', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => { let old1 = false; e.waitUntil(caches.keys().then(k => { old1 = k.some(x => ['inspect-29af3c5ef1', 'inspect-1b286eb7fd'].includes(x)); return Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))); }).then(() => self.clients.claim()).then(() => old1 && self.clients.matchAll({ type: 'window' })).then(c => (c || []).forEach(x => x.navigate(x.url)))); });   // 第一版不會自己換新，幫它重開一次
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
