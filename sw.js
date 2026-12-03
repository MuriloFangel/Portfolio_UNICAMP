/* Service Worker — Portfólio Digital 100% Offline (v4 — sem travar no vídeo grande) */
const CACHE_NAME = 'portfolio-digital-offline-v5';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const MEDIA_ASSETS = [
  "./thumbs/percursos-descarte-2.jpg.jpg",
  "./medium/percursos-descarte-2.jpg.jpg",
  "./percursos-descarte-2.jpg",
  "./thumbs/percursos-descarte.jpg.jpg",
  "./medium/percursos-descarte.jpg.jpg",
  "./percursos-descarte.jpg",
  "./thumbs/cartografia-terras-descarte-2.jpg.jpg",
  "./medium/cartografia-terras-descarte-2.jpg.jpg",
  "./cartografia-terras-descarte-2.jpg",
  "./thumbs/cartografia-terras-descarte.jpg.jpg",
  "./medium/cartografia-terras-descarte.jpg.jpg",
  "./cartografia-terras-descarte.jpg",
  "./thumbs/processo-cartografia-proje%C3%A7%C3%A3o.jpg.jpg",
  "./medium/processo-cartografia-proje%C3%A7%C3%A3o.jpg.jpg",
  "./processo-cartografia-proje%C3%A7%C3%A3o.jpg",
  "./thumbs/processo-cartografia.jpg.jpg",
  "./medium/processo-cartografia.jpg.jpg",
  "./processo-cartografia.jpg",
  "./thumbs/processo-cartografia-desenho.jpg.jpg",
  "./medium/processo-cartografia-desenho.jpg.jpg",
  "./processo-cartografia-desenho.jpg",
  "./thumbs/carnaval-descarte.jpg.jpg",
  "./medium/carnaval-descarte.jpg.jpg",
  "./carnaval-descarte.jpg",
  "./thumbs/image21.jpg.jpg",
  "./medium/image21.jpg.jpg",
  "./image21.jpg",
  "./thumbs/interven%C3%A7%C3%A3o-1.jpg.jpg",
  "./medium/interven%C3%A7%C3%A3o-1.jpg.jpg",
  "./interven%C3%A7%C3%A3o-1.jpg",
  "./thumbs/interven%C3%A7%C3%A3o.jpg.jpg",
  "./medium/interven%C3%A7%C3%A3o.jpg.jpg",
  "./interven%C3%A7%C3%A3o.jpg",
  "./thumbs/interven%C3%A7%C3%A3o-3.jpg.jpg",
  "./medium/interven%C3%A7%C3%A3o-3.jpg.jpg",
  "./interven%C3%A7%C3%A3o-3.jpg",
  "./thumbs/lambe-lambe.jpg.jpg",
  "./medium/lambe-lambe.jpg.jpg",
  "./lambe-lambe.jpg",
  "./thumbs/interven%C3%A7%C3%A3o-2.jpg.jpg",
  "./medium/interven%C3%A7%C3%A3o-2.jpg.jpg",
  "./interven%C3%A7%C3%A3o-2.jpg",
  "./thumbs/IMG_2080.jpg.jpg",
  "./medium/IMG_2080.jpg.jpg",
  "./IMG_2080.jpg",
  "./thumbs/IMG_2131.jpg.jpg",
  "./medium/IMG_2131.jpg.jpg",
  "./IMG_2131.jpg",
  "./thumbs/IMG_2132.jpg.jpg",
  "./medium/IMG_2132.jpg.jpg",
  "./IMG_2132.jpg",
  "./thumbs/gravura-com-lixo.jpg.jpg",
  "./medium/gravura-com-lixo.jpg.jpg",
  "./gravura-com-lixo.jpg",
  "./thumbs/1txt.jpg.jpg",
  "./medium/1txt.jpg.jpg",
  "./1txt.jpg",
  "./thumbs/2txt.jpg.jpg",
  "./medium/2txt.jpg.jpg",
  "./2txt.jpg",
  "./thumbs/3txt.jpg.jpg",
  "./medium/3txt.jpg.jpg",
  "./3txt.jpg",
  "./thumbs/4txt.jpg.jpg",
  "./medium/4txt.jpg.jpg",
  "./4txt.jpg",
  "./thumbs/5txt.jpg.jpg",
  "./medium/5txt.jpg.jpg",
  "./5txt.jpg",
  "./thumbs/6txt.jpg.jpg",
  "./medium/6txt.jpg.jpg",
  "./6txt.jpg",
  "./thumbs/7txt.jpg.jpg",
  "./medium/7txt.jpg.jpg",
  "./7txt.jpg",
  "./thumbs/8txt.jpg.jpg",
  "./medium/8txt.jpg.jpg",
  "./8txt.jpg",
  "./thumbs/9txt.jpg.jpg",
  "./medium/9txt.jpg.jpg",
  "./9txt.jpg",
  "./thumbs/moldura_direita.jpg.jpg",
  "./medium/moldura_direita.jpg.jpg",
  "./moldura_direita.jpg",
  "./thumbs/moldura_esquerda.jpg.jpg",
  "./medium/moldura_esquerda.jpg.jpg",
  "./moldura_esquerda.jpg",
  "./thumbs/IMG-20250430-WA0120.jpeg.jpg",
  "./medium/IMG-20250430-WA0120.jpeg.jpg",
  "./IMG-20250430-WA0120.jpeg",
  "./thumbs/IMG-20250507-WA0156.jpeg.jpg",
  "./medium/IMG-20250507-WA0156.jpeg.jpg",
  "./IMG-20250507-WA0156.jpeg",
  "./thumbs/IMG_20250514_215301.jpg.jpg",
  "./medium/IMG_20250514_215301.jpg.jpg",
  "./IMG_20250514_215301.jpg",
  "./thumbs/IMG_20250925_123348.jpg.jpg",
  "./medium/IMG_20250925_123348.jpg.jpg",
  "./IMG_20250925_123348.jpg",
  "./thumbs/IMG_20250910_194213.jpg.jpg",
  "./medium/IMG_20250910_194213.jpg.jpg",
  "./IMG_20250910_194213.jpg",
  "./thumbs/IMG_20250925_201909.jpg.jpg",
  "./medium/IMG_20250925_201909.jpg.jpg",
  "./IMG_20250925_201909.jpg",
  "./thumbs/IMG_20250918_194947.jpg.jpg",
  "./medium/IMG_20250918_194947.jpg.jpg",
  "./IMG_20250918_194947.jpg",
  "./thumbs/IMG_20250924_221657.jpg.jpg",
  "./medium/IMG_20250924_221657.jpg.jpg",
  "./IMG_20250924_221657.jpg",
  "./thumbs/IMG_20250925_193700.jpg.jpg",
  "./medium/IMG_20250925_193700.jpg.jpg",
  "./IMG_20250925_193700.jpg",
  "./thumbs/IMG_20250925_203517.jpg.jpg",
  "./medium/IMG_20250925_203517.jpg.jpg",
  "./IMG_20250925_203517.jpg",
  "./thumbs/IMG-20250514-WA0131.jpeg.jpg",
  "./medium/IMG-20250514-WA0131.jpeg.jpg",
  "./IMG-20250514-WA0131.jpeg",
  "./thumbs/IMG-20250514-WA0133.jpeg.jpg",
  "./medium/IMG-20250514-WA0133.jpeg.jpg",
  "./IMG-20250514-WA0133.jpeg",
  "./thumbs/IMG-20250514-WA0132.jpeg.jpg",
  "./medium/IMG-20250514-WA0132.jpeg.jpg",
  "./IMG-20250514-WA0132.jpeg",
  "./thumbs/IMG-20250430-WA0100.jpeg.jpg",
  "./medium/IMG-20250430-WA0100.jpeg.jpg",
  "./IMG-20250430-WA0100.jpeg",
  "./thumbs/IMG-20250430-WA0104.jpeg.jpg",
  "./medium/IMG-20250430-WA0104.jpeg.jpg",
  "./IMG-20250430-WA0104.jpeg",
  "./thumbs/IMG-20250514-WA0135.jpeg.jpg",
  "./medium/IMG-20250514-WA0135.jpeg.jpg",
  "./IMG-20250514-WA0135.jpeg",
  "./thumbs/IMG_20250903_201639.jpg.jpg",
  "./medium/IMG_20250903_201639.jpg.jpg",
  "./IMG_20250903_201639.jpg",
  "./thumbs/IMG_20250903_203807.jpg.jpg",
  "./medium/IMG_20250903_203807.jpg.jpg",
  "./IMG_20250903_203807.jpg",
  "./thumbs/IMG_20251008_203335.jpg.jpg",
  "./medium/IMG_20251008_203335.jpg.jpg",
  "./IMG_20251008_203335.jpg",
  "./thumbs/IMG_20251029_202724.jpg.jpg",
  "./medium/IMG_20251029_202724.jpg.jpg",
  "./IMG_20251029_202724.jpg",
  "./thumbs/IMG_20251105_204152.jpg.jpg",
  "./medium/IMG_20251105_204152.jpg.jpg",
  "./IMG_20251105_204152.jpg",
  "./thumbs/IMG_20251112_204943.jpg.jpg",
  "./medium/IMG_20251112_204943.jpg.jpg",
  "./IMG_20251112_204943.jpg",
  "./thumbs/IMG_20251211_184753.jpg.jpg",
  "./medium/IMG_20251211_184753.jpg.jpg",
  "./IMG_20251211_184753.jpg",
  "./thumbs/IMG_20251118_174050.jpg.jpg",
  "./medium/IMG_20251118_174050.jpg.jpg",
  "./IMG_20251118_174050.jpg",
  "./thumbs/IMG-20250513-WA0116.jpg.jpg",
  "./medium/IMG-20250513-WA0116.jpg.jpg",
  "./IMG-20250513-WA0116.jpg",
  "./thumbs/IMG-20250527-WA0166.jpeg.jpg",
  "./medium/IMG-20250527-WA0166.jpeg.jpg",
  "./IMG-20250527-WA0166.jpeg",
  "./thumbs/IMG-20250527-WA0168.jpeg.jpg",
  "./medium/IMG-20250527-WA0168.jpeg.jpg",
  "./IMG-20250527-WA0168.jpeg",
  "./thumbs/IMG-20250603-WA0120.jpeg.jpg",
  "./medium/IMG-20250603-WA0120.jpeg.jpg",
  "./IMG-20250603-WA0120.jpeg",
  "./muri_lo.fm_1709580929_3316527674077629953_7212802599.webp",
  "./muri_lo.fm_1709580929_3316527674077656102_7212802599.webp",
  "./muri_lo.fm_1709580929_3316527674144609696_7212802599.webp",
  "./thumbs/IMG_20260408_022630.jpg.jpg",
  "./medium/IMG_20260408_022630.jpg.jpg",
  "./IMG_20260408_022630.jpg",
  "./thumbs/IMG-20250617-WA0049.jpeg.jpg",
  "./medium/IMG-20250617-WA0049.jpeg.jpg",
  "./IMG-20250617-WA0049.jpeg",
  "./thumbs/muri_lo.fm_1714798003_3360291660775092022_7212802599%20(1).jpg.jpg",
  "./medium/muri_lo.fm_1714798003_3360291660775092022_7212802599%20(1).jpg.jpg",
  "./muri_lo.fm_1714798003_3360291660775092022_7212802599%20(1).jpg",
  "./thumbs/muri_lo.fm_1714798003_3360291660951290427_7212802599.jpg.jpg",
  "./medium/muri_lo.fm_1714798003_3360291660951290427_7212802599.jpg.jpg",
  "./muri_lo.fm_1714798003_3360291660951290427_7212802599.jpg",
  "./thumbs/muri_lo.fm_1714798003_3360291660775291462_7212802599.jpg.jpg",
  "./medium/muri_lo.fm_1714798003_3360291660775291462_7212802599.jpg.jpg",
  "./muri_lo.fm_1714798003_3360291660775291462_7212802599.jpg",
  "./IMDownloader_muri_lo.fm_post_DcAPkvsF-Vc_0.webp",
  "./IMDownloader_muri_lo.fm_post_DcAPkvsF-Vc_1.webp",
  "./thumbs/1000375584.jpg.jpg",
  "./medium/1000375584.jpg.jpg",
  "./1000375584.jpg",
  "./thumbs/1000375581.jpg.jpg",
  "./medium/1000375581.jpg.jpg",
  "./1000375581.jpg",
  "./thumbs/IMG-20250412-WA0082.jpg.jpg",
  "./medium/IMG-20250412-WA0082.jpg.jpg",
  "./IMG-20250412-WA0082.jpg",
  "./thumbs/1000375580.jpg.jpg",
  "./medium/1000375580.jpg.jpg",
  "./1000375580.jpg",
  "./thumbs/1000375595.jpg.jpg",
  "./medium/1000375595.jpg.jpg",
  "./1000375595.jpg",
  "./thumbs/IMG-20250414-WA0115.jpg.jpg",
  "./medium/IMG-20250414-WA0115.jpg.jpg",
  "./IMG-20250414-WA0115.jpg",
  "./thumbs/IMG-20250526-WA0132.jpeg.jpg",
  "./medium/IMG-20250526-WA0132.jpeg.jpg",
  "./IMG-20250526-WA0132.jpeg",
  "./thumbs/IMG-20250526-WA0135.jpeg.jpg",
  "./medium/IMG-20250526-WA0135.jpeg.jpg",
  "./IMG-20250526-WA0135.jpeg",
  "./thumbs/IMG-20250526-WA0137.jpeg.jpg",
  "./medium/IMG-20250526-WA0137.jpeg.jpg",
  "./IMG-20250526-WA0137.jpeg",
  "./thumbs/IMG-20250526-WA0162.jpeg.jpg",
  "./medium/IMG-20250526-WA0162.jpeg.jpg",
  "./IMG-20250526-WA0162.jpeg",
  "./thumbs/IMG-20250527-WA0142.jpeg.jpg",
  "./medium/IMG-20250527-WA0142.jpeg.jpg",
  "./IMG-20250527-WA0142.jpeg",
  "./thumbs/IMG-20250527-WA0135.jpeg.jpg",
  "./medium/IMG-20250527-WA0135.jpeg.jpg",
  "./IMG-20250527-WA0135.jpeg",
  "./IMDownloader_muri_lo.fm_highlight_3979244914838246261.webp",
  "./thumbs/IMG_20260905_005715.jpg.jpg",
  "./medium/IMG_20260905_005715.jpg.jpg",
  "./IMG_20260905_005715.jpg",
  "./thumbs/IMG_20260904_232813.jpg.jpg",
  "./medium/IMG_20260904_232813.jpg.jpg",
  "./IMG_20260904_232813.jpg",
  "./thumbs/IMG_20251112_221106.jpg.jpg",
  "./medium/IMG_20251112_221106.jpg.jpg",
  "./IMG_20251112_221106.jpg",
  "./thumbs/IMG_20251113_135428.jpg.jpg",
  "./medium/IMG_20251113_135428.jpg.jpg",
  "./IMG_20251113_135428.jpg",
  "./thumbs/IMG_20251124_214843.jpg.jpg",
  "./medium/IMG_20251124_214843.jpg.jpg",
  "./IMG_20251124_214843.jpg",
  "./thumbs/IMG-20250725-WA0005.jpg.jpg",
  "./medium/IMG-20250725-WA0005.jpg.jpg",
  "./IMG-20250725-WA0005.jpg",
  "./thumbs/IMG-20250725-WA0000.jpg.jpg",
  "./medium/IMG-20250725-WA0000.jpg.jpg",
  "./IMG-20250725-WA0000.jpg",
  "./muri_lo.fm_1759716576_3737095961530198927_7212802599.webp",
  "./muri_lo.fm_1759716576_3737095961521799229_7212802599.webp",
  "./muri_lo.fm_1759716576_3737095961521777895_7212802599.webp",
  "./IMDownloader_muri_lo.fm_highlight_3463067966355417285.webp",
  "./muri_lo.fm_1759716576_3737095961521751362_7212802599.webp",
  "./muri_lo.fm_1759716576_3737095961513400081_7212802599.webp",
  "./muri_lo.fm_1759716836_3737098147861432668_7212802599.webp",
  "./muri_lo.fm_1759716836_3737098147920206474_7212802599.webp",
  "./muri_lo.fm_1759716836_3737098147844653820_7212802599.webp",
  "./curta%20descarte.mp4",
  "./VID-20250603-WA0116.mp4"
];

const ALL_ASSETS = CORE_ASSETS.concat(MEDIA_ASSETS);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

function getMimeType(url, fallback) {
  if (fallback) return fallback;
  const u = url.toLowerCase();
  if (u.endsWith('.mp4')) return 'video/mp4';
  if (u.endsWith('.webm')) return 'video/webm';
  if (u.endsWith('.jpg') || u.endsWith('.jpeg')) return 'image/jpeg';
  if (u.endsWith('.webp')) return 'image/webp';
  if (u.endsWith('.png')) return 'image/png';
  return 'application/octet-stream';
}

async function handleRangeRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request.url, { ignoreSearch: true });
  if (!cached) {
    return fetch(request);
  }

  const rangeHeader = request.headers.get('range');
  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  if (!match) {
    return cached;
  }

  let start = match[1] ? parseInt(match[1], 10) : 0;
  let end = match[2] ? parseInt(match[2], 10) : total - 1;
  if (Number.isNaN(start)) start = 0;
  if (Number.isNaN(end) || end >= total) end = total - 1;
  if (start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + total }
    });
  }

  const sliced = buf.slice(start, end + 1);
  const contentType = getMimeType(request.url, cached.headers.get('Content-Type'));
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': contentType,
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(sliced.byteLength),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.headers.has('range')) {
    event.respondWith(handleRangeRequest(req));
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
        }
        return resp;
      }).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('./index.html')) || (await cache.match('./'));
      })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const resp = await fetch(req);
        if (resp && resp.status === 200 && resp.type === 'basic') {
          cache.put(req, resp.clone());
        }
        return resp;
      } catch (err) {
        return new Response('', { status: 503, statusText: 'Offline' });
      }
    })
  );
});

async function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(new Request(url, { cache: 'default' }), { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function checkCacheStatus(extraUrls) {
  const cache = await caches.open(CACHE_NAME);
  const list = Array.from(new Set(CORE_ASSETS.concat(extraUrls && extraUrls.length ? extraUrls : MEDIA_ASSETS)));
  let cachedCount = 0;
  for (const u of list) {
    const match = await cache.match(new Request(u), { ignoreSearch: true });
    if (match) cachedCount++;
  }
  return { cached: cachedCount, total: list.length };
}

async function precacheAllAssets(extraUrls) {
  const cache = await caches.open(CACHE_NAME);
  const list = Array.from(new Set(CORE_ASSETS.concat(extraUrls && extraUrls.length ? extraUrls : MEDIA_ASSETS)));
  const total = list.length;
  let done = 0;
  let cached = 0;
  let failed = 0;
  let cursor = 0;

  async function notify(type, current) {
    const clients = await self.clients.matchAll({ includeUncontrolled: true });
    for (const c of clients) {
      c.postMessage({ type, done, cached, failed, total, current: current || '' });
    }
  }

  await notify('CACHE_PROGRESS', '');

  async function worker() {
    while (cursor < total) {
      const idx = cursor++;
      const url = list[idx];
      const shortName = decodeURIComponent(url.split('/').pop() || url);
      try {
        const existing = await cache.match(new Request(url), { ignoreSearch: true });
        if (existing) {
          cached++;
        } else {
          await notify('CACHE_PROGRESS', shortName);
          const resp = await fetchWithTimeout(url, 20000);
          if (resp && resp.status === 200) {
            await cache.put(new Request(url), resp.clone());
            cached++;
          } else {
            failed++;
          }
        }
      } catch (e) {
        failed++;
      }
      done++;
      if (done % 3 === 0 || done === total) {
        await notify('CACHE_PROGRESS', shortName);
      }
    }
  }

  const concurrency = 10;
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  await notify('CACHE_DONE', '');
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'CHECK_CACHE_STATUS') {
    checkCacheStatus(data.urls).then((status) => {
      if (event.source) {
        event.source.postMessage({ type: 'CACHE_STATUS', ...status });
      }
    });
  } else if (data.type === 'PRECACHE_ALL') {
    if (event.waitUntil) {
      event.waitUntil(precacheAllAssets(data.urls));
    } else {
      precacheAllAssets(data.urls);
    }
  }
});
