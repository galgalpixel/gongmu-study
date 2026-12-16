// 오프라인 캐시. 앱 파일을 고친 뒤 올릴 때는 아래 버전 숫자를 하나 올려 주세요.
const CACHE = 'gs-hg0102-v3';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./q01-00.webp", "./e01-00-0.webp", "./q01-01.webp", "./e01-01-0.webp", "./q02-00.webp", "./e02-00-0.webp", "./q02-01.webp", "./e02-01-0.webp", "./q02-02.webp", "./e02-02-0.webp", "./q03-00.webp", "./e03-00-0.webp", "./q03-01.webp", "./e03-01-0.webp", "./q03-02.webp", "./e03-02-0.webp", "./q03-03.webp", "./e03-03-0.webp", "./q03-04.webp", "./e03-04-0.webp", "./q04-00.webp", "./e04-00-0.webp", "./q04-01.webp", "./e04-01-0.webp", "./q04-02.webp", "./e04-02-0.webp", "./q05-00.webp", "./e05-00-0.webp", "./q06-00.webp", "./e06-00-0.webp", "./q06-01.webp", "./e06-01-0.webp", "./q07-00.webp", "./e07-00-0.webp", "./q07-01.webp", "./e07-01-0.webp", "./q08-00.webp", "./e08-00-0.webp", "./q08-01.webp", "./e08-01-0.webp", "./q08-02.webp", "./e08-02-0.webp", "./q08-03.webp", "./e08-03-0.webp", "./q08-04.webp", "./e08-04-0.webp", "./q09-00.webp", "./e09-00-0.webp", "./q09-01.webp", "./e09-01-0.webp", "./q09-02.webp", "./e09-02-0.webp", "./q10-00.webp", "./e10-00-0.webp", "./q10-01.webp", "./e10-01-0.webp", "./q10-02.webp", "./e10-02-0.webp", "./q10-03.webp", "./e10-03-0.webp", "./q10-04.webp", "./e10-04-0.webp", "./q10-05.webp", "./e10-05-0.webp", "./e10-05-1.webp", "./q10-06.webp", "./e10-06-0.webp", "./q10-07.webp", "./e10-07-0.webp", "./q10-08.webp", "./e10-08-0.webp", "./q10-09.webp", "./e10-09-0.webp", "./q10-10.webp", "./e10-10-0.webp", "./q10-11.webp", "./e10-11-0.webp", "./q10-12.webp", "./e10-12-0.webp", "./q10-13.webp", "./e10-13-0.webp", "./q10-14.webp", "./e10-14-0.webp", "./q10-15.webp", "./e10-15-0.webp", "./q11-01.webp", "./e11-01-0.webp", "./q11-02.webp", "./e11-02-0.webp", "./q12-01.webp", "./e12-01-0.webp", "./q13-01.webp", "./e13-01-0.webp", "./q13-02.webp", "./e13-02-0.webp", "./e13-02-1.webp", "./q13-03.webp", "./e13-03-0.webp", "./q13-04.webp", "./e13-04-0.webp", "./q14-01.webp", "./e14-01-0.webp", "./q14-02.webp", "./e14-02-0.webp", "./q14-03.webp", "./e14-03-0.webp", "./q14-04.webp", "./e14-04-0.webp", "./q14-05.webp", "./e14-05-0.webp", "./q15-01.webp", "./e15-01-0.webp", "./q16-01.webp", "./e16-01-0.webp", "./q16-02.webp", "./e16-02-0.webp", "./q16-03.webp", "./e16-03-0.webp", "./q17-01.webp", "./e17-01-0.webp", "./q17-02.webp", "./e17-02-0.webp", "./q17-03.webp", "./e17-03-0.webp", "./q18-01.webp", "./e18-01-0.webp", "./q18-02.webp", "./e18-02-0.webp", "./q18-03.webp", "./e18-03-0.webp", "./q18-04.webp", "./e18-04-0.webp", "./q18-05.webp", "./e18-05-0.webp", "./q18-06.webp", "./e18-06-0.webp", "./q18-07.webp", "./e18-07-0.webp", "./q18-08.webp", "./e18-08-0.webp", "./q18-09.webp", "./e18-09-0.webp", "./q18-10.webp", "./e18-10-0.webp", "./q18-11.webp", "./e18-11-0.webp", "./q18-12.webp", "./e18-12-0.webp"];

self.addEventListener('install', e => {
  // cache:'reload' → 브라우저에 남은 옛 파일 말고 서버에서 새로 받아 저장
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gs-hg0102-') && k !== CACHE).map(k => caches.delete(k))))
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
