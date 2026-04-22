const CACHE_NAME = 'stores-dashboard-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
];

// تثبيت ملفات الكاش
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// جلب البيانات (عرض النسخة المخبأة إذا لم يتوفر اتصال سريع)
self.addEventListener('fetch', event => {
  // لا تقم بتخزين طلبات الـ API في الكاش لضمان جلب البيانات الحية دائماً
  if (event.request.url.includes('script.google.com')) {
    return; 
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// تحديث الكاش القديم
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});