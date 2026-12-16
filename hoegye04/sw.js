// 오프라인 캐시. 앱 파일을 고친 뒤 올릴 때는 아래 버전 숫자를 하나 올려 주세요.
const CACHE = 'gs-hg04-v2';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./q01-00.webp", "./e01-00-0.webp", "./q01-01.webp", "./e01-01-0.webp", "./e01-01-1.webp", "./q01-02.webp", "./e01-02-0.webp", "./e01-02-1.webp", "./q01-03.webp", "./e01-03-0.webp", "./q01-04.webp", "./e01-04-0.webp", "./q01-05.webp", "./e01-05-0.webp", "./q02-00.webp", "./e02-00-0.webp", "./q02-01.webp", "./e02-01-0.webp", "./q02-02.webp", "./e02-02-0.webp", "./q02-03.webp", "./e02-03-0.webp", "./q02-04.webp", "./e02-04-0.webp", "./e02-04-1.webp", "./q02-05.webp", "./e02-05-0.webp", "./q02-06.webp", "./e02-06-0.webp", "./q02-07.webp", "./e02-07-0.webp", "./q02-08.webp", "./e02-08-0.webp", "./q02-09.webp", "./e02-09-0.webp", "./q02-10.webp", "./e02-10-0.webp", "./q03-00.webp", "./e03-00-0.webp", "./e03-00-1.webp", "./q03-01.webp", "./e03-01-0.webp", "./q03-02.webp", "./e03-02-0.webp", "./e03-02-1.webp", "./q04-00.webp", "./e04-00-0.webp", "./q04-01.webp", "./e04-01-0.webp", "./e04-01-1.webp", "./q04-02.webp", "./e04-02-0.webp", "./q04-03.webp", "./e04-03-0.webp", "./e04-03-1.webp", "./q04-04.webp", "./e04-04-0.webp", "./q04-05.webp", "./e04-05-0.webp", "./e04-05-1.webp", "./q04-06.webp", "./e04-06-0.webp", "./q04-07.webp", "./e04-07-0.webp", "./q04-08.webp", "./e04-08-0.webp", "./e04-08-1.webp", "./q04-09.webp", "./e04-09-0.webp", "./q04-10.webp", "./e04-10-0.webp", "./q05-00.webp", "./e05-00-0.webp", "./e05-00-1.webp", "./q05-01.webp", "./e05-01-0.webp", "./q05-02.webp", "./e05-02-0.webp", "./e05-02-1.webp", "./q05-03.webp", "./e05-03-0.webp", "./q05-04.webp", "./e05-04-0.webp", "./e05-04-1.webp", "./q05-05.webp", "./e05-05-0.webp", "./q05-06.webp", "./e05-06-0.webp", "./e05-06-1.webp", "./q05-07.webp", "./e05-07-0.webp", "./q05-08.webp", "./e05-08-0.webp", "./e05-08-1.webp", "./q05-09.webp", "./e05-09-0.webp", "./q05-10.webp", "./e05-10-0.webp", "./q05-11.webp", "./e05-11-0.webp", "./e05-11-1.webp", "./q05-12.webp", "./e05-12-0.webp", "./q05-13.webp", "./e05-13-0.webp", "./q05-14.webp", "./e05-14-0.webp", "./q05-15.webp", "./e05-15-0.webp", "./q05-16.webp", "./e05-16-0.webp", "./q05-17.webp", "./e05-17-0.webp", "./q06-00.webp", "./e06-00-0.webp", "./e06-00-1.webp", "./e06-00-2.webp", "./q06-01.webp", "./e06-01-0.webp", "./q06-02.webp", "./e06-02-0.webp", "./e06-02-1.webp", "./q06-03.webp", "./e06-03-0.webp", "./q06-04.webp", "./e06-04-0.webp", "./q06-05.webp", "./e06-05-0.webp", "./e06-05-1.webp", "./q07-00.webp", "./e07-00-0.webp", "./q07-01.webp", "./e07-01-0.webp", "./e07-01-1.webp", "./q08-01.webp", "./e08-01-0.webp", "./q08-02.webp", "./e08-02-0.webp", "./q08-03.webp", "./e08-03-0.webp", "./e08-03-1.webp", "./q08-04.webp", "./e08-04-0.webp", "./q08-05.webp", "./e08-05-0.webp", "./q08-06.webp", "./e08-06-0.webp", "./q08-07.webp", "./e08-07-0.webp", "./q08-08.webp", "./e08-08-0.webp"];

self.addEventListener('install', e => {
  // cache:'reload' → 브라우저에 남은 옛 파일 말고 서버에서 새로 받아 저장
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gs-hg04-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no('timeout'), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !font) return;

  // 앱 화면(index.html): 인터넷이 되면 항상 새로 받아 오고, 안 되면 저장본을 연다
  const page = mine && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  if (page) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await timeout(fetch(req.url, { cache: 'no-cache' }), 4000);
        if (res && res.ok) { cache.put(req.url, res.clone()); return res; }
      } catch (_) {}
      return (await cache.match(req, { ignoreSearch: true })) ||
             (await cache.match('./index.html')) ||
             new Response('오프라인이에요. 인터넷이 될 때 한 번 열어 주세요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  // 아이콘·글꼴 등: 저장본을 먼저 쓰고 뒤에서 새로 받아 둔다
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: mine });
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || new Response('', { status: 504 });
    })
  );
});
