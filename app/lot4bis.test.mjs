// V4 · lot 4 bis : difficultés indépendantes (V27, V28), plafond centralisé (V26), import (V29, V30).
// Lancer : node --test app/lot4bis.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

const J1 = '2026-12-07', J2 = '2026-12-08';

test('V27 : cinq compétences suivies séparément', () => {
  assert.deepEqual(L.MODALITES, ['reconnaissance', 'ecoute', 'ecriture', 'prononciation', 'reemploi']);
  assert.equal(L.modaliteSens('fr-ar-oral'), 'prononciation'); // nom historique : expression longue retrouvée de mémoire, en silence (MAD-010)
  assert.equal(L.modaliteItem({ forme: 'oral' }), 'ecriture'); // MAD-010 : réponse écrite, aucune prononciation
  assert.equal(L.modaliteItem({ forme: 'rapide' }), 'reconnaissance');
  assert.equal(L.sensReprise('prononciation', {}), 'fr-ar-oral');
  assert.equal(L.sensReprise('reemploi', {}), null); // sans phrase ni forme liée : pas d'activité de carte qui l'évalue
});

test('V27 / V28 : كِتَابٌ reconnu, raté à l’écoute puis à l’écrit, relu juste : écoute et écriture restent', () => {
  let r = {};
  r = L.noterRaison(r, 'reconnaissance', 2, J1, { src: 'revision' }); // reconnu : rien à noter
  assert.deepEqual(r, {});
  r = L.noterRaison(r, 'ecoute', 0, J1, { src: 'revision' });
  r = L.noterRaison(r, 'ecriture', 0, J1, { src: 'exercice', seance: 'B-001' });
  r = L.noterRaison(r, 'reconnaissance', 3, J2, { src: 'revision' }); // une lecture juste ne consolide ni l'écoute ni l'écriture
  assert.deepEqual(Object.keys(r).sort(), ['ecoute', 'ecriture']);
  assert.equal(r.ecriture.seance, 'B-001');
  // une nouvelle erreur n'écrase pas une autre compétence ; elle compte dans la sienne
  r = L.noterRaison(r, 'ecoute', 0, J2, { src: 'revision' });
  assert.equal(r.ecoute.n, 2); assert.equal(r.ecoute.le, J2); assert.equal(r.ecriture.n, 1);
  // seule une activité qui évalue la compétence la consolide
  r = L.noterRaison(r, 'ecriture', 2, J2, { src: 'revision' });
  assert.deepEqual(Object.keys(r), ['ecoute']);
});

test('V27 : « Difficile » est noté sans être une erreur ; la prononciation autoévaluée garde son statut', () => {
  let r = L.noterRaison({}, 'ecriture', 1, J1, { src: 'revision' });
  assert.equal(r.ecriture.diff, true);
  r = L.noterRaison(r, 'prononciation', 0, J1, { src: 'revision', auto: true });
  assert.equal(r.prononciation.auto, true);
  r = L.noterRaison(r, 'prononciation', 2, J2, { src: 'revision', auto: true });
  assert.equal(r.prononciation, undefined);
  // à distance : la plus ancienne difficulté qui peut être reprise ici
  const r2 = { ecoute: { le: J1, n: 1 }, ecriture: { le: J2, n: 1 } };
  assert.equal(L.modaliteAReprendre(r2, { voix: true }), 'ecoute');
  assert.equal(L.modaliteAReprendre(r2, { voix: false }), 'ecriture'); // sans voix, l'écoute attend
});

test('V28 : migration des raisons du lot 4 (une seule par mot) vers une raison par compétence', () => {
  const ancien = { 'كِتَابٌ': { mod: 'ecriture', le: J1, src: 'revision' }, 'بَابٌ': { mod: 'reconnaissance', le: J1, src: 'exercice', diff: true } };
  const m = L.migrerRaisons(ancien);
  assert.deepEqual(m['كِتَابٌ'], { ecriture: { le: J1, src: 'revision', n: 1 } });
  assert.deepEqual(m['بَابٌ'], { reconnaissance: { le: J1, src: 'exercice', diff: true, n: 1 } });
  assert.deepEqual(L.migrerRaisons(m), m); // appliquée deux fois : identique
  assert.deepEqual(L.migrerRaisons(undefined), {});
});

test('V26 : plafond commun à plusieurs onglets : le plus grand compte du jour est gardé', () => {
  assert.deepEqual(L.fusionRevues({ [J1]: 12 }, { [J1]: 30 }, J1), { [J1]: 30 });
  assert.deepEqual(L.fusionRevues({ [J1]: 31 }, { [J1]: 30 }, J1), { [J1]: 31 });
  assert.deepEqual(L.fusionRevues({ [J1]: 5 }, { '2026-12-06': 60 }, J1), { [J1]: 5 }); // la veille ne compte pas
  assert.deepEqual(L.fusionRevues(undefined, null, J1), { [J1]: 0 });
  for (const max of [30, 60, 100, 200]) {
    assert.equal(L.resteRevisions(max, { [J1]: max }, J1), 0);
    assert.equal(L.resteRevisions(max, { [J1]: max - 1 }, J1), 1);
  }
});

test('V29 : un ancien profil sans réglages garde les délais validés ; un profil neuf a le modèle du cahier', () => {
  assert.equal(L.delaisDe({ version: 1, profil: { pseudo: 'A' }, seances: {}, cartes: {} }), 'valides');
  assert.equal(L.delaisDe({ reglages: { jours: [1] } }), 'valides');
  assert.equal(L.delaisDe({ reglages: { delais: 'essai' } }), 'essai');
  assert.equal(L.delaisDe({ reglages: { delais: 'valides' } }), 'valides');
  assert.equal(L.delaisDe({ reglages: { delais: 'n’importe quoi' } }), 'valides');
});

test('V30 : les nouvelles données sont contrôlées à l’import', () => {
  const base = { version: 1, profil: { pseudo: 'A' }, seances: {}, cartes: { 'بَابٌ': { box: 2, due: J1, ok: 1, ko: 0 } }, jours: [J1] };
  const ok = (extra) => L.validerSauvegarde({ ...base, ...extra }).ok;
  // valides : nouvelles rubriques bien formées, format du lot 4 et format par compétence
  assert.ok(ok({ revues: { [J1]: 12 }, choixDelais: { choix: 'essai', date: J1 } }));
  assert.ok(ok({ raisons: { 'بَابٌ': { mod: 'ecriture', le: J1, src: 'revision' } } }));
  assert.ok(ok({ raisons: { 'بَابٌ': { ecoute: { le: J1, n: 2, src: 'revision' }, prononciation: { le: J1, n: 1, auto: true } } } }));
  assert.ok(ok({})); // incomplet : complété ensuite, sans erreur
  // incohérentes ou abîmées : refusées
  const refus = [
    { revues: { [J1]: -3 } }, { revues: { 'hier': 3 } }, { revues: [] },
    { choixDelais: { choix: 'rapide', date: J1 } }, { choixDelais: { choix: 'essai', date: '2026-13-40' } }, { choixDelais: 'essai' },
    { raisons: { 'بَابٌ': { mod: 'vol', le: J1 } } }, { raisons: { 'بَابٌ': { ecoute: { le: 'demain', n: 1 } } } },
    { raisons: { 'بَابٌ': { ecoute: { le: J1, n: -1 } } } }, { raisons: { 'بَابٌ': 'écoute' } }, { raisons: { 'بَابٌ': { danse: { le: J1, n: 1 } } } },
    { cartes: { 'بَابٌ': { box: 2, due: J1, ok: 1.5, ko: 0 } } },
    { seances: { 'A-001': { date: J1, pct: 100, revuLe: '07/12/2026' } } },
  ];
  for (const r of refus) assert.equal(ok(r), false, JSON.stringify(r));
});
