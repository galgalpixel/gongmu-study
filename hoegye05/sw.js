// 오프라인 캐시. 앱 파일을 고친 뒤 올릴 때는 아래 버전 숫자를 하나 올려 주세요.
const CACHE = 'gs-hg05-v1';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./q01-00.webp", "./e01-00-0.webp", "./q01-01.webp", "./e01-01-0.webp", "./q01-02.webp", "./e01-02-0.webp", "./q02-00.webp", "./e02-00-0.webp", "./e02-00-1.webp", "./q02-01.webp", "./e02-01-0.webp", "./q02-02.webp", "./e02-02-0.webp", "./q02-03.webp", "./e02-03-0.webp", "./q02-04.webp", "./e02-04-0.webp", "./e02-04-1.webp", "./q02-05.webp", "./e02-05-0.webp", "./q02-06.webp", "./e02-06-0.webp", "./e02-06-1.webp", "./q02-07.webp", "./e02-07-0.webp", "./e02-07-1.webp", "./q02-08.webp", "./e02-08-0.webp", "./q02-09.webp", "./e02-09-0.webp", "./q02-10.webp", "./e02-10-0.webp", "./e02-10-1.webp", "./q02-11.webp", "./e02-11-0.webp", "./q03-00.webp", "./e03-00-0.webp", "./e03-00-1.webp", "./q03-01.webp", "./e03-01-0.webp", "./q03-02.webp", "./e03-02-0.webp", "./e03-02-1.webp", "./q03-03.webp", "./e03-03-0.webp", "./q03-04.webp", "./e03-04-0.webp", "./q03-05.webp", "./e03-05-0.webp", "./e03-05-1.webp", "./q04-00.webp", "./e04-00-0.webp", "./e04-00-1.webp", "./q04-01.webp", "./e04-01-0.webp", "./e04-01-1.webp", "./q04-02.webp", "./e04-02-0.webp", "./q04-03.webp", "./e04-03-0.webp", "./e04-03-1.webp", "./q04-04.webp", "./e04-04-0.webp", "./q04-05.webp", "./e04-05-0.webp", "./e04-05-1.webp", "./q05-00.webp", "./e05-00-0.webp", "./q05-01.webp", "./e05-01-0.webp", "./e05-01-1.webp", "./q05-02.webp", "./e05-02-0.webp", "./q05-03.webp", "./e05-03-0.webp", "./e05-03-1.webp", "./q05-04.webp", "./e05-04-0.webp", "./e05-04-1.webp", "./q05-05.webp", "./e05-05-0.webp", "./q06-00.webp", "./e06-00-0.webp", "./e06-00-1.webp", "./q07-00.webp", "./e07-00-0.webp", "./e07-00-1.webp", "./q07-01.webp", "./e07-01-0.webp", "./e07-01-1.webp", "./q07-02.webp", "./e07-02-0.webp", "./q07-03.webp", "./e07-03-0.webp", "./q07-04.webp", "./e07-04-0.webp", "./q07-05.webp", "./e07-05-0.webp", "./q08-00.webp", "./e08-00-0.webp", "./e08-00-1.webp", "./q08-01.webp", "./e08-01-0.webp", "./q08-02.webp", "./e08-02-0.webp", "./q08-03.webp", "./e08-03-0.webp", "./q09-00.webp", "./e09-00-0.webp", "./e09-00-1.webp", "./q09-01.webp", "./e09-01-0.webp", "./e09-01-1.webp", "./q09-02.webp", "./e09-02-0.webp", "./e09-02-1.webp", "./q09-03.webp", "./e09-03-0.webp", "./q09-04.webp", "./e09-04-0.webp", "./e09-04-1.webp", "./q09-05.webp", "./e09-05-0.webp", "./q10-00.webp", "./e10-00-0.webp", "./e10-00-1.webp", "./q10-01.webp", "./e10-01-0.webp", "./q10-02.webp", "./e10-02-0.webp", "./e10-02-1.webp", "./q10-03.webp", "./e10-03-0.webp", "./q10-04.webp", "./e10-04-0.webp", "./e10-04-1.webp", "./q10-05.webp", "./e10-05-0.webp", "./e10-05-1.webp", "./q11-00.webp", "./e11-00-0.webp", "./e11-00-1.webp", "./q11-01.webp", "./e11-01-0.webp", "./e11-01-1.webp", "./q11-02.webp", "./e11-02-0.webp", "./e11-02-1.webp", "./q12-00.webp", "./e12-00-0.webp", "./e12-00-1.webp", "./q12-01.webp", "./e12-01-0.webp", "./e12-01-1.webp", "./q12-02.webp", "./e12-02-0.webp", "./e12-02-1.webp", "./q12-03.webp", "./e12-03-0.webp", "./q12-04.webp", "./e12-04-0.webp", "./q12-05.webp", "./e12-05-0.webp", "./e12-05-1.webp", "./q12-06.webp", "./e12-06-0.webp", "./e12-06-1.webp", "./q12-07.webp", "./e12-07-0.webp", "./e12-07-1.webp", "./q12-08.webp", "./e12-08-0.webp", "./q12-09.webp", "./e12-09-0.webp", "./e12-09-1.webp", "./q12-10.webp", "./e12-10-0.webp", "./q13-00.webp", "./e13-00-0.webp", "./e13-00-1.webp", "./q14-01.webp", "./e14-01-0.webp", "./q14-02.webp", "./e14-02-0.webp", "./q14-03.webp", "./e14-03-0.webp", "./q14-04.webp", "./e14-04-0.webp", "./q14-05.webp", "./e14-05-0.webp", "./q14-06.webp", "./e14-06-0.webp", "./e14-06-1.webp", "./q14-07.webp", "./e14-07-0.webp", "./q14-08.webp", "./e14-08-0.webp", "./q14-09.webp", "./e14-09-0.webp", "./q14-10.webp", "./e14-10-0.webp"];

self.addEventListener('install', e => {
  // cache:'reload' → 브라우저에 남은 옛 파일 말고 서버에서 새로 받아 저장
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gs-hg05-') && k !== CACHE).map(k => caches.delete(k))))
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
