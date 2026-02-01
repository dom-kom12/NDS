const CACHE_NAME = 'nebula-drift-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/data.json',
  '/game-1.html',
  '/game-2.html',
  '/game-3.html',
  '/manifest.json',
  '/assets/audios/music.mp3', // upewnij się, że ścieżka jest poprawna
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;500;700&display=swap'
];

// Instalacja - cachowanie kluczowych zasobów
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Aktywacja - czyszczenie starego cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

// Strategia: Cache First, Network Fallback (najszybsze ładowanie)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});