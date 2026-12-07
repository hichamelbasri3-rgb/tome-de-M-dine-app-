// Cas de recette du cahier (6 décembre 2026) qui se jugent sans navigateur.
// Les cas d'écran (T03, T13 à l'écran, T15 à T20) sont joués par tests/e2e.js et tests/recette.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from './logic.js';

test('T02 : ā, ay et aw distingués', () => {
  assert.equal(L.translitterer('بَا'), 'bā');
  assert.equal(L.translitterer('بَيْ'), 'bay');
  assert.equal(L.translitterer('يَوْمٌ'), 'yawmun');
  assert.equal(L.translitterer('بِي'), 'bī');
  assert.equal(L.translitterer('بُو'), 'bū');
});

test('T12 : seuil de 80 % sur la fraction exacte', () => {
  assert.equal(L.score(6, 8).valide, false);
  assert.equal(L.score(7, 8).valide, true);
  assert.equal(L.score(7, 8).pctTexte, '87,5');
  assert.equal(L.score(47, 59).valide, false); // 79,66 % : l'arrondi à 80 ne valide pas
  assert.equal(L.score(47, 59).pctTexte, '79,6');
  assert.equal(L.score(4, 5).valide, true);
  assert.equal(L.score(0, 0).valide, false);
});

test('score vérifié : réponses jugées par l’élève et écoutes sans voix mises à part', () => {
  const r = [{ juste: true }, { juste: true }, { juste: true, statut: 'auto' }, { juste: false }, { juste: true, statut: 'non-juge' }, { juste: true }, { juste: true }, { juste: true }];
  const s = L.scoreVerifie(r);
  assert.equal(s.total, 6); assert.equal(s.justes, 5); assert.equal(s.autoevalues, 1); assert.equal(s.nonJuges, 1);
  assert.equal(s.valide, true); // 5 / 6 = 83,3 %, et 6 vérifiables sur 8
  const peu = L.scoreVerifie([{ juste: true }, { juste: true, statut: 'auto' }, { juste: true, statut: 'auto' }, { juste: true, statut: 'auto' }]);
  assert.equal(peu.valide, false); assert.equal(peu.partiel, true); // trop peu de réponses vérifiables : bilan partiel
  const rien = L.scoreVerifie([{ juste: true, statut: 'auto' }]);
  assert.equal(rien.total, 0); assert.equal(rien.aEvaluer, true);
});

test('T13 : quinze séances A à zéro ne donnent pas la maîtrise', () => {
  const ids = Array.from({ length: 15 }, (_, i) => `A-${String(i + 1).padStart(3, '0')}`);
  const zero = Object.fromEntries(ids.map((id) => [id, { date: '2026-11-02', pct: 0, fois: 1 }]));
  const a = L.certificatAlphabet({ ids, prevues: 15, seances: zero, epreuve: null, migreLe: '2026-12-06' });
  assert.equal(a.etat, 'ancien'); // parcours fini avant la nouvelle règle : vérification proposée, rien de révoqué
  assert.equal(L.certificatAlphabet({ ids, prevues: 15, seances: zero, epreuve: null, migreLe: '2026-10-01' }).etat, 'participation');
  const bons = Object.fromEntries(ids.map((id) => [id, { date: '2026-12-07', pct: 100, valideLe: '2026-12-07', fois: 1 }]));
  assert.equal(L.certificatAlphabet({ ids, prevues: 15, seances: bons, epreuve: null, migreLe: '2026-12-06' }).etat, 'participation');
  assert.equal(L.certificatAlphabet({ ids, prevues: 15, seances: bons, epreuve: { verdict: 'valide', date: '2026-12-09' }, migreLe: '2026-12-06' }).etat, 'maitrise');
  assert.equal(L.certificatAlphabet({ ids: ids.slice(1), prevues: 15, seances: bons, epreuve: null, migreLe: '2026-12-06' }).etat, 'a-venir');
});

test('T14 : test du tome réussi alors que le tome est incomplet = diagnostic partiel', () => {
  const t = { date: '2026-12-08', pct: 90, reussiLe: '2026-12-08', meilleur: 90 };
  assert.equal(L.certificatTome({ construites: 6, prevues: 55, test: t, migreLe: '2026-12-06' }).etat, 'diagnostic');
  assert.equal(L.certificatTome({ construites: 6, prevues: 55, test: { ...t, reussiLe: '2026-11-25' }, migreLe: '2026-12-06' }).etat, 'ancien');
  // Ordres V2 : l'ancienne attente « obtenu » (55 séances ajoutées après coup) était le certificat rétroactif à corriger.
  assert.equal(L.certificatTome({ construites: 55, prevues: 55, test: t, migreLe: '2026-12-06' }).etat, 'diagnostic');
  assert.equal(L.certificatTome({ construites: 55, prevues: 55, test: { date: '2026-12-08', pct: 70 }, migreLe: '2026-12-06' }).etat, 'en-cours');
  assert.equal(L.certificatTome({ construites: 6, prevues: 55, test: null, migreLe: '2026-12-06' }).etat, 'en-cours');
});

test('T17 : une sauvegarde abîmée est refusée avec la raison', () => {
  const bonne = JSON.parse(readFileSync(new URL('../tests/fixtures/profil_ancien_v1.json', import.meta.url), 'utf8'));
  const ok = L.validerSauvegarde(bonne);
  assert.equal(ok.ok, true, ok.erreurs.join(' | '));
  assert.equal(ok.resume.seances, 17); assert.equal(ok.resume.cartes, 3); assert.equal(ok.resume.pseudo, 'Essai fictif');
  const cas = [
    [null, /pas une sauvegarde/], [[], /pas une sauvegarde/], [{ ...bonne, version: 2 }, /version/],
    [{ ...bonne, cartes: null }, /cartes/], [{ ...bonne, cartes: { 'بَابٌ': { box: 9 } } }, /boîte/],
    [{ ...bonne, cartes: { 'بَابٌ': { box: 2, due: '2026-13-45' } } }, /date/],
    [{ ...bonne, seances: { 'A-001': { date: 'hier', pct: 50 } } }, /date/],
    [{ ...bonne, seances: { 'A-001': { date: '2026-11-02', pct: 140 } } }, /score/],
    [{ ...bonne, seances: { '../x': { date: '2026-11-02', pct: 40 } } }, /séance/],
    [{ ...bonne, jours: 'lundi' }, /jours/], [{ ...bonne, enAttente: [3] }, /attente/],
    [{ ...bonne, profil: { pseudo: 12 } }, /pseudo/], [{ ...bonne, reglages: [] }, /réglages/],
    [{ ...bonne, erreurs: { x: -1 } }, /erreurs/],
    [{ ...bonne, competences: { x: { ko: 'deux', ok: 0, items: [] } } }, /compétences/],
    [{ ...bonne, historique: { 'A-001.q1': { p: 'hier', d: '2026-11-02', n: 1 } } }, /historique/],
  ];
  assert.equal(L.validerSauvegarde({ ...bonne, competences: { 'A001.general': { ko: 1, ok: 0, items: ['A-001.q1'] } }, historique: { 'A-001.q1': { p: '2026-11-02', pj: false, d: '2026-11-02', dj: false, n: 1 } } }).ok, true);
  for (const [d, motif] of cas) {
    const r = L.validerSauvegarde(d);
    assert.equal(r.ok, false, JSON.stringify(d)?.slice(0, 80));
    assert.match(r.erreurs.join(' '), motif);
  }
});

// ---------- Lot 2 : correcteur à plusieurs modes, variantes, délais d'essai ----------
test('T06 : espace manquant signalé', () => {
  const r = L.comparerLettres('هَٰذَا كِتَابٌ', 'هذاكتاب', 'orthographe');
  assert.equal(r.juste, false); assert.equal(r.espaces, 1); assert.match(r.remarques.join(' '), /espace/);
  assert.equal(L.comparerLettres('هَٰذَا كِتَابٌ', 'هذا كتاب', 'orthographe').juste, true);
  assert.equal(L.comparerLettres('هَٰذَا كِتَابٌ', 'هذا كتاب', 'orthographe').juste, true); // espace insécable : normalisé, pas fusionné
  const l = L.comparerLettres('هَٰذَا كِتَابٌ', 'هذاكتاب');
  assert.equal(l.espaces, 1); assert.match(l.remarques.join(' '), /espace/); // mode lettres : signalé aussi
});
test('T07 : ة/ه, hamza et ى/ي selon la tâche', () => {
  const o = L.comparerLettres('مَدْرَسَةٌ', 'مدرسه', 'orthographe');
  assert.equal(o.juste, false); assert.match(o.remarques.join(' '), /deux points de la dernière lettre/);
  const l = L.comparerLettres('مَدْرَسَةٌ', 'مدرسه', 'lettres');
  assert.equal(l.juste, true); assert.equal(l.taMarbuta, true); assert.ok(l.remarques.length);
  assert.equal(L.comparerLettres('أَنَا', 'انا', 'orthographe').juste, false);
  assert.match(L.comparerLettres('أَنَا', 'انا', 'orthographe').remarques.join(' '), /hamza/);
  assert.equal(L.comparerLettres('أَنَا', 'انا', 'lettres').juste, true);
  assert.equal(L.comparerLettres('عَلَى', 'علي', 'orthographe').juste, false);
  assert.equal(L.comparerLettres('عَلَى', 'علي', 'lettres').juste, true);
  assert.equal(L.comparerLettres('مَدْرَسَةٌ', 'مدرسة', 'orthographe').juste, true);
});
test('T08 : vocalisation, signes absents et faux distingués', () => {
  const r = L.comparerLettres('كَتَبَ', 'كُتِبَ', 'vocalisation');
  assert.equal(r.juste, false); assert.equal(r.signes.incorrects, 2); assert.equal(r.signes.absents, 0);
  assert.deepEqual(r.morceaux.filter((m) => !m.ok).map((m) => m.t), ['كَ', 'تَ']);
  const a = L.comparerLettres('كَتَبَ', 'كتب', 'vocalisation');
  assert.equal(a.signes.absents, 3);
  assert.equal(L.comparerLettres('كَتَبَ', 'كَتَبَ', 'vocalisation').juste, true);
  assert.equal(L.comparerLettres('مُدَرِّسٌ', 'مُدَرِّسٌ'.normalize('NFD').replace('ِّ', 'ِّ'), 'vocalisation').juste, true); // ordre des signes indifférent
  assert.equal(L.comparerLettres('كَتَبَ', 'كُتِبَ', 'lettres').signes, null); // non évalué
});
const salut = {
  fr: 'Saluez votre voisin et demandez-lui comment il va.', modele: 'السَّلَامُ عَلَيْكُمْ يَا أَخِي. كَيْفَ حَالُكَ؟', variantes: ['السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟'],
  criteres: [{ contient: ['السَّلَامُ عَلَيْكُمْ'], ok: 'Vous avez salué votre voisin.', manque: 'Saluez votre voisin.' },
    { contient: ['كَيْفَ حَالُكَ'], ok: 'Vous avez demandé comment il va.', manque: 'Ajoutez une question sur son état.' }],
};
test('T04 et T05 : salutation de B-005, variantes et critères', () => {
  assert.equal(L.jugerLibre(salut, 'السلام عليكم. كيف حالك؟').verdict, 'juste');
  assert.equal(L.jugerLibre(salut, 'السلام عليكم يا أخي. كيف حالك؟').verdict, 'juste');
  assert.equal(L.jugerLibre(salut, 'كيف حالك؟ السلام عليكم').verdict, 'juste'); // autre ordre : critères remplis
  const r = L.jugerLibre(salut, 'السلام عليكم');
  assert.equal(r.verdict, 'incomplet'); assert.equal(r.messages.join(' '), 'Vous avez salué votre voisin. Ajoutez une question sur son état.');
  assert.equal(L.jugerLibre(salut, 'مرحبا').verdict, 'faux');
  assert.equal(L.jugerLibre({ modele: 'الْبَابُ مَفْتُوحٌ.', ouvert: true }, 'الْمِفْتَاحُ صَغِيرٌ.').verdict, 'a-comparer');
  assert.equal(L.jugerLibre({ modele: 'الْبَابُ مَفْتُوحٌ.', ouvert: true }, 'الباب مفتوح').verdict, 'juste');
  assert.equal(L.jugerLibre({ modele: 'الْمَسْجِدُ نَظِيفٌ.', audio: 'الْمَسْجِدُ نَظِيفٌ.' }, 'المسجد نظيف').mode, 'orthographe'); // dictée : orthographe
});
test('T10 : délais d’essai du cahier, réversibles', () => {
  const c = (box) => ({ box, due: '2026-12-07', ok: 3, ko: 0 });
  const table = [[1, 1, 3, 3], [1, 1, 7, 14], [1, 3, 14, 30], [1, 7, 30, 90], [1, 14, 90, 90], [1, 30, 90, 90]];
  table.forEach((ligne, b) => ligne.forEach((d, note) => assert.equal(L.delaiApres(c(b + 1), note, 'essai'), d, `boîte ${b + 1}, note ${note}`)));
  assert.deepEqual([0, 1, 2, 3].map((n) => L.boiteApres(c(4), n, 'essai')), [1, 3, 5, 6]);
  assert.equal(L.boiteApres(c(1), 1, 'essai'), 1);
  const r = L.reviser(c(6), 1, '2026-12-07', 'essai');
  assert.equal(r.due, '2027-01-06'); assert.equal(r.box, 5); assert.equal(r.diff, true);
  assert.deepEqual([0, 1, 2, 3].map((n) => L.delaiApres(c(3), n)), [1, 7, 14, 30]); // délais validés : inchangés par défaut
});
