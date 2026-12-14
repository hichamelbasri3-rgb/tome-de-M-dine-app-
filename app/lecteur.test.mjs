// Lecteur commun (MAD-009) : états d'une lecture, repli fichier → voix, interruption, événements tardifs, ×3, dialogue.
import test from 'node:test';
import assert from 'node:assert/strict';
import { creerLecteur, cle } from './lecteur.js';

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
// Faux fichiers : comportement par url ; 'ok' (joue 20 ms), 'erreur', 'bloque' (rien), 'casse' (erreur en cours de lecture)
function fauxAudio(modes, journal) {
  return (url) => { const a = { url, pause() { this.pause_ = true; }, play() {
    journal.push('play ' + url); const m = modes[url] || 'ok';
    if (m === 'erreur') setTimeout(() => a.onerror?.(), 5);
    if (m === 'ok' || m === 'casse') setTimeout(() => { a.onplaying?.(); setTimeout(() => (m === 'ok' ? a.onended?.() : a.onerror?.()), 20); }, 5);
    return Promise.resolve(); } }; return a; };
}
function fausseVoix(mode, journal) {
  class U { constructor(t) { this.text = t; } }
  const synthese = { cancel() { journal.push('cancel'); }, speak(u) { journal.push('dit ' + u.text);
    if (mode === 'parle') setTimeout(() => { u.onstart?.(); setTimeout(() => u.onend?.(), 20); }, 5);
    if (mode === 'erreur') setTimeout(() => u.onerror?.({ error: 'synthesis-failed' }), 5); } };
  return { synthese, Utterance: U, voix: () => (mode === 'absente' ? null : { lang: 'ar-SA' }) };
}
const CAT = { sons: { a: { ar: 'حَ', fichier: 'sons/L06.a.mp3' }, b: { ar: 'خَالٌ', fichier: 'sons/x.mp3' } } };
function lecteur(modesFichiers, modeVoix, journal = []) {
  const l = creerLecteur({ creerAudio: fauxAudio(modesFichiers, journal), ...fausseVoix(modeVoix, journal), delai: 60, pause: 5 });
  l.charger(CAT); return l;
}
const suivre = (l, t, o = {}) => new Promise((ok) => { const ev = []; l.jouer(t, { ...o, onDebut: () => ev.push('debut'), onFin: (x) => ok([...ev, 'fin', x.source]), onEchec: (r, x) => ok([...ev, 'echec', r, x.source]), onInterrompu: () => ok([...ev, 'interrompue']) }); });

test('clé : signes gardés, ponctuation retirée', () => {
  assert.equal(cle(' مَا هَٰذَا؟ '), 'مَا هَٰذَا');
  assert.notEqual(cle('حَ'), cle('حِ'));
});
test('fichier intégré : début puis fin, sans voix de l’appareil', async () => {
  assert.deepEqual(await suivre(lecteur({}, 'absente'), 'حَ.'), ['debut', 'fin', 'fichier']);
});
test('fichier illisible : repli sur la voix, qui finit', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'erreur' }, 'parle'), 'حَ'), ['debut', 'fin', 'voix']);
});
test('fichier bloqué (ni lecture ni erreur) : repli sur la voix après le délai', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'bloque' }, 'parle'), 'حَ'), ['debut', 'fin', 'voix']);
});
test('fichier illisible et pas de voix : échec « illisible », jamais de fin', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'erreur' }, 'absente'), 'حَ'), ['echec', 'illisible', 'fichier']);
});
test('fichier qui casse en cours de lecture : échec, pas de fin', async () => {
  assert.deepEqual(await suivre(lecteur({ 'sons/L06.a.mp3': 'casse' }, 'parle'), 'حَ'), ['debut', 'echec', 'illisible', 'fichier']);
});
test('sans fichier : voix muette → échec « muet » ; en panne → « erreur » ; absente → « absent »', async () => {
  assert.deepEqual(await suivre(lecteur({}, 'muette'), 'كِتَابٌ'), ['echec', 'muet', 'voix']);
  assert.deepEqual(await suivre(lecteur({}, 'erreur'), 'كِتَابٌ'), ['echec', 'erreur', 'voix']);
  assert.deepEqual(await suivre(lecteur({}, 'absente'), 'كِتَابٌ'), ['echec', 'absent', null]);
});
test('interruption : la lecture remplacée est interrompue et ses événements tardifs ne donnent aucune fin', async () => {
  const l = lecteur({}, 'parle'), ev = [];
  l.jouer('حَ', { onFin: () => ev.push('fin A'), onInterrompu: () => ev.push('A interrompue') });
  const b = suivre(l, 'خَالٌ');
  assert.deepEqual(await b, ['debut', 'fin', 'fichier']);
  await attendre(60);
  assert.deepEqual(ev, ['A interrompue']);
});
test('×3 : trois lectures, une seule fin après la troisième', async () => {
  const j = [], l = lecteur({}, 'absente', j);
  assert.deepEqual(await suivre(l, 'حَ', { repetitions: 3 }), ['debut', 'fin', 'fichier']);
  assert.equal(j.filter((x) => x.startsWith('play')).length, 3);
});
test('lent : débit du fichier réduit, hauteur gardée', async () => {
  const vus = [], l = creerLecteur({ creerAudio: (u) => { const a = fauxAudio({}, [])(u); vus.push(a); return a; }, delai: 60 });
  l.charger(CAT); await new Promise((ok) => l.jouer('حَ', { vitesse: 0.75, onFin: ok }));
  assert.equal(vus[0].playbackRate, 0.75); assert.equal(vus[0].preservesPitch, true);
});
test('dialogue : répliques l’une après l’autre, fichier ou voix', async () => {
  const lignes = [], l = lecteur({}, 'parle');
  await new Promise((ok) => l.suite(['حَ', 'كِتَابٌ', 'خَالٌ'], { onLigne: (i) => lignes.push(i), onFin: ok }));
  assert.deepEqual(lignes, [0, 1, 2]);
});
test('disponible : fichier ou voix', () => {
  assert.equal(lecteur({}, 'absente').disponible('حَ'), true);
  assert.equal(lecteur({}, 'absente').disponible('كِتَابٌ'), false);
  assert.equal(lecteur({}, 'parle').disponible('كِتَابٌ'), true);
});
// Contre-audit MAD-009, C : un arrêt ou une nouvelle lecture annule aussi ce qui attendait de partir (pause d'une suite, départ différé).
const voixImmediate = (dits) => ({ synthese: { cancel() {}, speak(u) { dits.push(u.text); u.onstart?.(); u.onend?.(); } }, Utterance: class { constructor(t) { this.text = t; } }, voix: () => ({ lang: 'ar-SA' }) });
test('suite arrêtée pendant la pause : la réplique suivante ne part pas', async () => {
  const dits = [], l = creerLecteur({ creerAudio: () => ({}), ...voixImmediate(dits) });
  l.suite(['premier', 'second']); await attendre(100); l.arreter(); await attendre(500);
  assert.deepEqual(dits, ['premier']);
});
test('nouveau son pendant la pause : l’ancienne suite ne reprend pas', async () => {
  const dits = [], l = creerLecteur({ creerAudio: () => ({}), ...voixImmediate(dits) });
  l.suite(['premier', 'second']); await attendre(100); l.jouer('nouveau'); await attendre(500);
  assert.deepEqual(dits, ['premier', 'nouveau']);
});
test('suite laissée à elle-même : intacte ; départ différé annulé par un arrêt', async () => {
  const dits = [], l = creerLecteur({ creerAudio: () => ({}), ...voixImmediate(dits) });
  await new Promise((ok) => l.suite(['un', 'deux', 'trois'], { onFin: ok }));
  assert.deepEqual(dits, ['un', 'deux', 'trois']);
  l.plusTard(() => l.jouer('tardif'), 50); l.arreter(); await attendre(120);
  assert.deepEqual(dits, ['un', 'deux', 'trois']);
});
