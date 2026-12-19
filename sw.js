// 和声学 App PWA Service Worker
// 说明：本阶段只用于「添加到桌面」的安装条件与基础离线兜底。
// 大题库 bank-data.js 不缓存，始终走网络，避免题库更新被旧缓存挡住。
const CACHE_NAME = 'harmony-shell-v2026121920';
const SHELL_ASSETS = [
    './',
    './index.html',
    './styles.css',
    './app.js',
    './quiz.js',
    './chapter-data.js',
    './manifest.webmanifest',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon-180.png',
    './lib/vexflow-min.js',
    './lib/musicxml-core.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return Promise.allSettled(SHELL_ASSETS.map(url => cache.add(url)));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // 大题库与动态数据不缓存
    if (url.pathname.endsWith('/bank-data.js')) return;

    event.respondWith(
        fetch(request).catch(() => {
            return caches.match(request).then(cached => {
                if (cached) return cached;
                if (request.mode === 'navigate') return caches.match('./index.html');
                return Response.error();
            });
        })
    );
});
