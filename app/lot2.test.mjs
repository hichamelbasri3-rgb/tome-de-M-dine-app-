// V2 · lot 2 : réponses libres jugées sur des mots entiers et des variantes contrôlées.
// Lancer : node --test app/lot2.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as L from './logic.js';

const seance = (id) => JSON.parse(fs.readFileSync(new URL(`./content/fr/seances/${id}.json`, import.meta.url), 'utf8'));
const item = (sid, id) => {
  const s = seance(sid);
  return [...s.quiz, ...s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, ...it })))].find((x) => x.id === id);
};
const salut = item('B-005', 'B-005.e8.1');

test('V10 : les six entrées de B-005', () => {
  const v = (t) => L.jugerLibre(salut, t);
  const r1 = v('السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟');
  assert.equal(r1.verdict, 'juste');
  const r2 = v('السَّلَامُ عَلَيْكُمْ يَا أَخِي. كَيْفَ حَالُكَ؟');
  assert.equal(r2.verdict, 'juste'); // acceptée, sans bonus : même verdict que r1
  assert.equal(v('مَرْحَبًا، كَيْفَ حَالُكَ؟').verdict, 'juste'); // salutation valable pour la consigne générale
  const r4 = v('السَّلَامُ عَلَيْكُمْ');
  assert.equal(r4.verdict, 'incomplet');
  assert.equal(r4.messages.join(' '), 'Vous avez salué votre voisin. Ajoutez une question sur son état.');
  const r5 = v('السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَككك؟');
  assert.notEqual(r5.verdict, 'juste');
  assert.match(r5.messages.join(' '), /en trop/);
  const r6 = v('السَّلَامُ عَلَيْكُمْ، هَذَا كِتَابٌ، كَيْفَ حَالُكَ؟');
  assert.equal(r6.verdict, 'a-comparer'); // pas de plein crédit automatique
  assert.match(r6.messages.join(' '), /هَذَا كِتَابٌ|هذا كتاب/);
});

test('V11 : ponctuation, espaces, formes Unicode, voyelles, ordre des mots', () => {
  const v = (t) => L.jugerLibre(salut, t).verdict;
  assert.equal(v('السلام عليكم, كيف حالك ?'), 'juste'); // ponctuation française, sans voyelles
  assert.equal(v('السَّلَامُ   عَلَيْكُمْ.\n كَيْفَ    حَالُكَ؟'), 'juste'); // espaces multiples, retour à la ligne
  assert.equal(v('السَّلَامُ عَلَيْكُمْ. ﻛﻴﻒ حَالُكَ؟'), 'juste'); // كيف en formes de présentation
  assert.notEqual(v('عَلَيْكُمْ السَّلَامُ، حَالُكَ كَيْفَ؟'), 'juste'); // mots présents, ordre faux
  assert.notEqual(v('السَّلَامُ عَلَيْكُمْ، حَالُكَ كَيْفَ؟'), 'juste'); // salut juste, question aux mots inversés
  // Deux phrases intactes dans l'autre ordre : admis (attendu du cahier T04, gardé ; cahier.test.mjs).
});

test('V11 : espaces utiles et lettres en trop dans une phrase (mode lettres)', () => {
  const b = item('B-001', 'B-001.e8.1');
  const espace = L.jugerLibre(b, 'هذاباب');
  assert.notEqual(espace.verdict, 'juste');
  assert.match(espace.r.remarques.join(' '), /espace/);
  assert.notEqual(L.jugerLibre(b, 'هذا بابب').verdict, 'juste');
  assert.equal(L.jugerLibre(b, 'هذا باب.').verdict, 'juste');
});

test('V12 : autoévaluation et aide ne prouvent pas une réussite autonome', () => {
  const c = 'B005.salutations', autres = Array.from({ length: 7 }, () => ({ juste: true, comp: 'B005.autre' }));
  // compétence centrale réussie seulement avec aide : pas validée
  assert.equal(L.decision([...autres, { juste: true, comp: c, statut: 'aide' }], { central: c }).verdict, 'a-consolider');
  // compétence centrale seulement autoévaluée : elle n'est pas mesurée, bilan partiel
  assert.equal(L.decision([...autres, { juste: true, comp: c, statut: 'auto' }], { central: c }).verdict, 'partiel');
  // tout autoévalué : rien à juger
  assert.equal(L.decision([{ juste: true, statut: 'auto' }, { juste: true, statut: 'auto' }], { central: c }).verdict, 'a-evaluer');
  // maîtrise différée : ni l'aide ni l'autoévaluation ne la donnent
  const r = { valideLe: '2026-12-07' };
  for (const statut of ['aide', 'auto']) assert.equal(L.noterMaitrise(r, { comp: c, central: c, date: '2026-12-08', juste: true, statut, premiereFois: true }).revuLe, undefined);
  assert.equal(L.noterMaitrise(r, { comp: c, central: c, date: '2026-12-08', juste: true, premiereFois: true }).revuLe, '2026-12-08');
});

test('V11 : orthographe (dictées) et vocalisation', () => {
  // Fixtures figées (G3 : ces deux items de séance ont reçu des mots entièrement lisibles) : mêmes données qu'avant.
  const dictee = { id: 'A-007.e5.2', forme: 'libre', audio: 'شَجَرَةٌ', fr: 'indice : un arbre', modele: 'شَجَرَةٌ', comp: 'A007.ecoute' };
  assert.notEqual(L.jugerLibre(dictee, 'شجره').verdict, 'juste'); // ة / ه
  assert.equal(L.jugerLibre(dictee, 'شجرة').verdict, 'juste');
  assert.notEqual(L.jugerLibre(item('A-013', 'A-013.e4.2'), 'علي').verdict, 'juste'); // ى / ي
  assert.notEqual(L.jugerLibre(item('A-014', 'A-014.e4.2'), 'اخت').verdict, 'juste'); // أ / ا
  const voc = { id: 'A-005.e5.1', forme: 'libre', audio: 'سُكَّرٌ', fr: 'indice : du sucre', modele: 'سُكَّرٌ', mode: 'vocalisation', comp: 'A005.signe' };
  const faux = L.jugerLibre(voc, 'سَكَّرٌ'), absent = L.jugerLibre(voc, 'سكر');
  assert.equal(faux.verdict, 'faux'); assert.equal(faux.r.signes.incorrects, 1);
  assert.equal(absent.verdict, 'faux'); assert.ok(absent.r.signes.absents >= 3);
});
