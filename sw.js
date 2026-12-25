// 讓工具在沒訊號的地下室也打得開。只快取工具本身，不碰圖面和紀錄。
const V = 'inspect-bc800c8e97', F = ['./', 'index.html', 'open.html', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => { let old1 = false; e.waitUntil(caches.keys().then(k => { old1 = k.some(x => ['inspect-29af3c5ef1', 'inspect-1b286eb7fd'].includes(x)); return Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))); }).then(() => self.clients.claim()).then(() => old1 && self.clients.matchAll({ type: 'window' })).then(c => (c || []).forEach(x => x.navigate(x.url)))); });   // 第一版不會自己換新，幫它重開一次
// 有網路就拿最新的頁面（最多等 3 秒），沒網路才用存起來的，所以更新後打開一次就是新版
const fresh = r => fetch(r.url.split('#')[0], { cache: 'no-store' }).then(x => { if (!x.ok) throw 0; const c = x.clone(); caches.open(V).then(k => k.put(r.url.split(/[?#]/)[0], c)); return x; });
const saved = r => caches.match(r, { ignoreSearch: true });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') e.respondWith(saved(r).then(old => old ? Promise.race([fresh(r), new Promise((_, no) => setTimeout(no, 3000))]).catch(() => old) : fetch(r)));
  else e.respondWith(saved(r).then(x => x || fetch(r)));
});
