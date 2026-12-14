// Fonctionnement hors ligne : tout est mis en cache à l'installation, puis servi depuis le cache.
// Changer VERSION à chaque mise à jour du code ou du contenu pour que l'appareil la récupère.
const VERSION = 'mam-2026-12-14-mad010-2';
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'logic.js', 'chateaux.js', 'dessins.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/NotoNaskhArabic.ttf', 'icones.js',
  'fonts/inter-latin-wght-normal.woff2', 'fonts/inter-latin-ext-wght-normal.woff2', 'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-latin-ext-wght-normal.woff2',
  'content/fr/index.json', 'content/fr/mots.json', 'content/fr/alphabet.json', 'content/fr/grammaire.json', 'lecteur.js', 'content/fr/sons.json',
  // Modèles sonores intégrés (MAD-009) : lus hors ligne.
  'sons/A-004.e1.1.mp3', 'sons/A-004.e1.2.mp3', 'sons/A-004.e1.3.mp3', 'sons/A-004.e5.1.mp3', 'sons/A-004.e5.2.mp3', 'sons/A-004.q3.mp3', 'sons/A-004.q7.mp3', 'sons/A-004.q8.mp3', 'sons/L05.a.mp3', 'sons/L05.aa.mp3', 'sons/L05.i.mp3', 'sons/L05.ii.mp3', 'sons/L05.nom.mp3', 'sons/L05.u.mp3', 'sons/L05.uu.mp3', 'sons/L06.a.mp3', 'sons/L06.aa.mp3', 'sons/L06.i.mp3', 'sons/L06.ii.mp3', 'sons/L06.nom.mp3', 'sons/L06.u.mp3', 'sons/L06.uu.mp3', 'sons/L07.a.mp3', 'sons/L07.aa.mp3', 'sons/L07.i.mp3', 'sons/L07.ii.mp3', 'sons/L07.nom.mp3', 'sons/L07.u.mp3', 'sons/L07.uu.mp3',
];
// Téléchargés à neuf (cache: 'reload') : sinon le cache HTTP du navigateur peut redonner l'ancienne version des fichiers.
const neufs = (l) => l.map((f) => new Request(f, { cache: 'reload' }));
async function installer() {
  const cache = await caches.open(VERSION);
  await cache.addAll(neufs(FICHIERS));
  const index = await (await cache.match('content/fr/index.json')).json();
  await cache.addAll(neufs([...index.seances.map((s) => `content/fr/seances/${s.id}.json`), ...(index.epreuves || []).map((x) => `content/fr/epreuves/${x.id}.json`)]));
}
// Installation : si un seul fichier manque, l'installation échoue et l'ancienne version reste en service, intacte.
// La nouvelle version attend ensuite que l'application la demande (message « appliquer »), hors d'une séance :
// on ne mêle jamais l'ancien moteur et le nouveau contenu pendant une séance.
self.addEventListener('install', (e) => e.waitUntil(installer()));
self.addEventListener('message', (e) => { if (e.data === 'appliquer') self.skipWaiting(); });
// Nettoyage limité aux caches de MADINA (préfixe « mam- ») : ceux d'autres applications du même site restent.
const DE_MADINA = (k) => k.startsWith('mam-') && k !== VERSION;
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((cles) => Promise.all(cles.filter(DE_MADINA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});

// Rappel après une absence (Android, application installée) : le téléphone réveille ce fichier de temps en temps
// (synchronisation périodique, au moment qu'il choisit) ; s'il y a assez de jours sans étude, une notification part.
// Une seule notification par absence et par seuil de jours. Rien n'est envoyé à un serveur.
const jourLocal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ecart = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000);
async function verifierAbsence() {
  const cache = await caches.open('madina-rappel');
  const r = await cache.match('etat-rappel');
  if (!r) return;
  const e = await r.json(), auj = jourLocal();
  if (!e.actif || !e.dernier) return;
  const n = ecart(e.dernier, auj);
  if (n < e.seuil || (e.prevenu && ecart(e.prevenu, auj) < e.seuil)) return;
  await self.registration.showNotification('MADINA', {
    body: `Cela fait ${n} jours sans arabe. Une séance suffit pour reprendre : vos cartes vous attendent.`,
    icon: 'icon-192.png', tag: 'madina-absence', lang: 'fr',
  });
  await cache.put('etat-rappel', new Response(JSON.stringify({ ...e, prevenu: auj })));
}
self.addEventListener('periodicsync', (e) => { if (e.tag === 'madina-absence') e.waitUntil(verifierAbsence()); });
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => (l[0] ? l[0].focus() : self.clients.openWindow('./'))));
});
