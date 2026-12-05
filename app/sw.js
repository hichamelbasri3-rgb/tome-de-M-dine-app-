// Fonctionnement hors ligne : tout est mis en cache à l'installation, puis servi depuis le cache.
// Changer VERSION à chaque mise à jour du code ou du contenu pour que l'appareil la récupère.
const VERSION = 'mam-2026-12-05-15';
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'logic.js', 'chateaux.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/NotoNaskhArabic.ttf', 'icones.js',
  'fonts/instrument-serif-latin-400-normal.woff2', 'fonts/instrument-serif-latin-ext-400-normal.woff2', 'fonts/instrument-serif-latin-400-italic.woff2', 'fonts/instrument-serif-latin-ext-400-italic.woff2',
  'fonts/instrument-sans-latin-standard-normal.woff2', 'fonts/instrument-sans-latin-ext-standard-normal.woff2', 'fonts/instrument-sans-latin-standard-italic.woff2', 'fonts/instrument-sans-latin-ext-standard-italic.woff2',
  'content/fr/index.json', 'content/fr/mots.json', 'content/fr/alphabet.json',
];
async function installer() {
  const cache = await caches.open(VERSION);
  await cache.addAll(FICHIERS);
  const index = await (await cache.match('content/fr/index.json')).json();
  await cache.addAll(index.seances.map((s) => `content/fr/seances/${s.id}.json`));
}
self.addEventListener('install', (e) => e.waitUntil(installer().then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
