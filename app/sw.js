// Fonctionnement hors ligne : tout est mis en cache à l'installation, puis servi depuis le cache.
// Changer VERSION à chaque mise à jour du code ou du contenu pour que l'appareil la récupère.
const VERSION = 'mam-2026-12-24-reverification-da-polices';
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'logic.js', 'chateaux.js', 'dessins.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/NotoNaskhArabic.ttf', 'icones.js',
  'fonts/inter-latin-wght-normal.woff2', 'fonts/inter-latin-ext-wght-normal.woff2', 'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-latin-ext-wght-normal.woff2',
  'fonts/amiri-regular.woff2', 'fonts/amiri-bold.woff2', 'fonts/source-serif-4-latin-wght-normal.woff2',
  'content/fr/index.json', 'content/fr/mots.json', 'content/fr/alphabet.json', 'content/fr/grammaire.json', 'lecteur.js', 'content/fr/sons.json',
];
// Téléchargés à neuf (cache: 'reload') : sinon le cache HTTP du navigateur peut redonner l'ancienne version des fichiers.
const neufs = (l) => l.map((f) => new Request(f, { cache: 'reload' }));
async function installer() {
  const cache = await caches.open(VERSION);
  await cache.addAll(neufs(FICHIERS));
  const index = await (await cache.match('content/fr/index.json')).json();
  await cache.addAll(neufs([...index.seances.map((s) => `content/fr/seances/${s.id}.json`), ...(index.epreuves || []).map((x) => `content/fr/epreuves/${x.id}.json`)]));
  // Sons intégrés (MAD-011) : la liste vient du catalogue de cette version (jamais écrite à la main) ; tous ou rien.
  const sons = await (await cache.match('content/fr/sons.json')).json();
  await cache.addAll(neufs([...new Set(Object.values(sons.sons).map((x) => x.fichier))]));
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
  if (new URL(e.request.url).origin !== self.location.origin) return; // jamais les requêtes d'autres origines
  const plage = e.request.headers.get('range');
  // Lecture dans le seul cache de cette version : jamais une réponse d'un autre cache de l'origine
  // (ancienne version, autre application du même site, cache de rappel).
  e.respondWith(caches.open(VERSION).then(async (cache) => {
    const r = await cache.match(e.request, { ignoreSearch: true });
    if (r) return plage ? partiel(r, plage) : r;
    try { return await fetch(e.request); }
    catch (err) {
      // Navigation hors ligne vers un chemin non précaché : servir l'application plutôt que la page d'erreur du navigateur.
      if (e.request.mode === 'navigate') { const accueil = await cache.match('index.html'); if (accueil) return accueil; }
      throw err;
    }
  }));
});
// Sons (MAD-011) : Safari demande un fichier audio par morceaux (en-tête Range) et refuse une réponse entière venue du cache ;
// on sert le morceau demandé (206), ou 416 si la plage est hors du fichier.
async function partiel(r, plage) {
  const b = await r.blob(), m = /^bytes=(\d*)-(\d*)$/.exec(plage.trim());
  if (!m || (!m[1] && !m[2])) return r;
  const debut = m[1] ? Number(m[1]) : Math.max(0, b.size - Number(m[2])), fin = m[1] && m[2] ? Math.min(Number(m[2]), b.size - 1) : b.size - 1;
  if (debut > fin || debut >= b.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.size}` } });
  return new Response(b.slice(debut, fin + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${debut}-${fin}/${b.size}`, 'Content-Length': String(fin - debut + 1), 'Accept-Ranges': 'bytes' } });
}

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
