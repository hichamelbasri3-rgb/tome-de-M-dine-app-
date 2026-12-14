// Lecteur commun (MAD-009, MAD-011) : états d'une lecture, fichier intégré seul (aucun repli sur la voix de l'appareil),
// pannes dites telles quelles, interruption, événements tardifs, lent, ×3, dialogue.
import test from 'node:test';
import assert from 'node:assert/strict';
import { creerLecteur, cle } from './lecteur.js';

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
// Faux fichiers : comportement par url ; 'ok' (joue 20 ms), 'erreur', 'bloque' (rien), 'casse' (erreur en cours de lecture),
// 'lent' (démarre après 30 ms), 'immediat' (joue et finit sans délai)
function fauxAudio(modes, journal) {
  return (url) => { const a = { url, pause() { this.pause_ = true; }, play() {
    journal.push('play ' + url); const m = modes[url] || 'ok';
    if (m === 'erreur') setTimeout(() => a.onerror?.(), 5);
    if (m === 'immediat') { a.onplaying?.(); a.onended?.(); }
    if (m === 'ok' || m === 'casse' || m === 'lent') setTimeout(() => { a.onplaying?.(); setTimeout(() => (m === 'casse' ? a.onerror?.() : a.onended?.()), 20); }, m === 'lent' ? 30 : 5);
    return Promise.resolve(); } }; return a; };
}
// Voix de l'appareil piégée (C3) : tout appel est une faute.
const piege = (journal) => ({ synthese: { cancel() { journal.push('voix: cancel'); }, speak() { journal.push('voix: speak'); throw new Error('speak'); } },
  Utterance: class { constructor() { journal.push('voix: utterance'); } }, voix: () => ({ lang: 'ar-SA' }) });
const CAT = { sons: { a: { ar: 'حَ', fichier: 'sons/L06.a.mp3' }, b: { ar: 'خَالٌ', fichier: 'sons/x.mp3' }, c: { ar: 'كِتَابٌ', fichier: 'sons/k.mp3' } } };
function lecteur(modesFichiers, journal = [], plus = {}) {
  const l = creerLecteur({ creerAudio: fauxAudio(modesFichiers, journal), ...piege(journal), delai: 60, pause: 5, ...plus });
  l.charger(CAT); return l;
}
const suivre = (l, t, o = {}) => new Promise((ok) => { const ev = []; l.jouer(t, { ...o, onDebut: () => ev.push('debut'), onFin: (x) => ok([...ev, 'fin', x.source]), onEchec: (r, x) => ok([...ev, 'echec', r, x.source]), onInterrompu: () => ok([...ev, 'interrompue']) }); });
const sansVoix = (j) => assert.deepEqual(j.filter((x) => x.startsWith('voix')), [], 'la voix de l’appareil a été appelée');

test('clé : signes gardés, ponctuation et ✎ retirés', () => {
  assert.equal(cle(' مَا هَٰذَا؟ '), 'مَا هَٰذَا');
  assert.equal(cle('ذَهَبَا ✎'), 'ذَهَبَا');
  assert.notEqual(cle('حَ'), cle('حِ'));
});
test('fichier intégré : début puis fin', async () => {
  const j = [];
  assert.deepEqual(await suivre(lecteur({}, j), 'حَ.'), ['debut', 'fin', 'fichier']);
  sansVoix(j);
});
test('fichier illisible : échec « illisible », jamais de fin, aucune voix de l’appareil', async () => {
  const j = [];
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'erreur' }, j), 'حَ'), ['echec', 'illisible', 'fichier']);
  sansVoix(j);
});
test('fichier bloqué (ni lecture ni erreur) : échec après le délai, sans repli', async () => {
  const j = [];
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'bloque' }, j), 'حَ'), ['echec', 'illisible', 'fichier']);
  sansVoix(j);
});
test('fichier lent à démarrer (dans le délai) : lu jusqu’au bout', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'lent' }), 'حَ'), ['debut', 'fin', 'fichier']);
});
test('fichier qui casse en cours de lecture : échec, pas de fin', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'casse' }), 'حَ'), ['debut', 'echec', 'illisible', 'fichier']);
});
test('texte sans fichier : échec « absent » immédiat, aucun appel audio ni voix', async () => {
  const j = [];
  assert.deepEqual(await suivre(lecteur({}, j), 'بَيْتٌ'), ['echec', 'absent', null]);
  assert.deepEqual(j, []);
});
test('interruption : la lecture remplacée est interrompue et ses événements tardifs ne donnent aucune fin', async () => {
  const l = lecteur({}), ev = [];
  l.jouer('حَ', { onFin: () => ev.push('fin A'), onInterrompu: () => ev.push('A interrompue') });
  const b = suivre(l, 'خَالٌ');
  assert.deepEqual(await b, ['debut', 'fin', 'fichier']);
  await attendre(60);
  assert.deepEqual(ev, ['A interrompue']);
});
test('×3 : trois lectures, une seule fin après la troisième', async () => {
  const j = [], l = lecteur({}, j);
  assert.deepEqual(await suivre(l, 'حَ', { repetitions: 3 }), ['debut', 'fin', 'fichier']);
  assert.equal(j.filter((x) => x.startsWith('play')).length, 3);
});
test('lent : débit du fichier réduit, hauteur gardée ; vitesse des réglages appliquée', async () => {
  const vus = [], fab = (v) => creerLecteur({ creerAudio: (u) => { const a = fauxAudio({}, [])(u); vus.push(a); return a; }, delai: 60, vitesse: v });
  const l = fab(() => 1); l.charger(CAT); await new Promise((ok) => l.jouer('حَ', { vitesse: 0.75, onFin: ok }));
  assert.equal(vus[0].playbackRate, 0.75); assert.equal(vus[0].preservesPitch, true);
  const m = fab(() => 1.25); m.charger(CAT); await new Promise((ok) => m.jouer('حَ', { onFin: ok }));
  assert.equal(vus[1].playbackRate, 1.25);
});
test('dialogue : répliques l’une après l’autre ; une réplique sans fichier arrête la suite par un échec', async () => {
  const lignes = [], l = lecteur({});
  await new Promise((ok) => l.suite(['حَ', 'كِتَابٌ', 'خَالٌ'], { onLigne: (i) => lignes.push(i), onFin: ok }));
  assert.deepEqual(lignes, [0, 1, 2]);
  const r = await new Promise((ok) => l.suite(['حَ', 'بَيْتٌ'], { onEchec: (raison, k) => ok([raison, k]) }));
  assert.deepEqual(r, ['absent', 1]);
});
test('disponible : seulement s’il y a un fichier (une voix de l’appareil ne compte pas)', () => {
  assert.equal(lecteur({}).disponible('حَ'), true);
  assert.equal(lecteur({}).disponible('بَيْتٌ'), false);
});
// Contre-audit MAD-009, C : un arrêt ou une nouvelle lecture annule aussi ce qui attendait de partir (pause d'une suite, départ différé).
const joues = (j) => j.filter((x) => x.startsWith('play')).map((x) => x.slice(5));
test('suite arrêtée pendant la pause : la réplique suivante ne part pas', async () => {
  const j = [], l = lecteur({ 'sons/L06.a.mp3': 'immediat', 'sons/x.mp3': 'immediat' }, j);
  l.suite(['حَ', 'خَالٌ']); await attendre(100); l.arreter(); await attendre(500);
  assert.deepEqual(joues(j), ['sons/L06.a.mp3']);
});
test('nouveau son pendant la pause : l’ancienne suite ne reprend pas', async () => {
  const j = [], l = lecteur({ 'sons/L06.a.mp3': 'immediat', 'sons/x.mp3': 'immediat', 'sons/k.mp3': 'immediat' }, j);
  l.suite(['حَ', 'خَالٌ']); await attendre(100); l.jouer('كِتَابٌ'); await attendre(500);
  assert.deepEqual(joues(j), ['sons/L06.a.mp3', 'sons/k.mp3']);
});
test('suite laissée à elle-même : intacte ; départ différé annulé par un arrêt', async () => {
  const j = [], l = lecteur({ 'sons/L06.a.mp3': 'immediat', 'sons/x.mp3': 'immediat', 'sons/k.mp3': 'immediat' }, j);
  await new Promise((ok) => l.suite(['حَ', 'خَالٌ', 'كِتَابٌ'], { onFin: ok }));
  assert.equal(joues(j).length, 3);
  l.plusTard(() => l.jouer('حَ'), 50); l.arreter(); await attendre(120);
  assert.equal(joues(j).length, 3);
  sansVoix(j);
});
