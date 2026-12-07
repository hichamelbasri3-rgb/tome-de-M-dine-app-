// V2 · lot 4 : révisions et autonomie (V18, V19). Lancer : node --test app/lot4.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

const AUJ = '2026-12-07';

test('V18 : sous chaque bouton, le délai affiché est celui appliqué (2 modèles × 6 boîtes × 4 réponses)', () => {
  let n = 0;
  for (const modele of ['valides', 'essai']) for (let box = 1; box <= 6; box++) for (let note = 0; note <= 3; note++) {
    const carte = { box, due: AUJ, ok: 0, ko: 0 };
    const affiche = L.delaiAffiche(carte, note, AUJ, modele);
    const { change, carte: apres } = L.effetNote(carte, note, AUJ, modele);
    assert.equal(change, true);
    assert.equal(affiche, L.ecartJours(AUJ, apres.due), `${modele} boîte ${box} note ${note}`);
    assert.equal(apres.box, L.boiteApres(carte, note, modele));
    n++;
  }
  assert.equal(n, 48);
  // boîte 6 « Difficile », modèle du cahier : 30 jours, boîte 5
  const r = L.effetNote({ box: 6, due: AUJ, ok: 0, ko: 0 }, 1, AUJ, 'essai').carte;
  assert.deepEqual([r.box, L.ecartJours(AUJ, r.due)], [5, 30]);
});

test('V19 : carte pas encore due, reprise immédiate : rien ne change et le bouton le dit', () => {
  const pasDue = { box: 3, due: '2026-12-12', ok: 1, ko: 0 };
  for (const note of [1, 2, 3]) {
    assert.equal(L.effetNote(pasDue, note, AUJ, 'essai').change, false);
    assert.equal(L.delaiAffiche(pasDue, note, AUJ, 'essai'), null);
  }
  // une erreur compte toujours : la carte revient demain
  assert.equal(L.delaiAffiche(pasDue, 0, AUJ, 'essai'), 1);
  // ratée puis réussie dans la même révision : la reprise immédiate ne remplace pas le rappel du lendemain
  const ratee = L.effetNote({ box: 4, due: AUJ, ok: 2, ko: 0 }, 0, AUJ, 'valides').carte;
  for (const note of [1, 2, 3]) {
    const r = L.effetNote(ratee, note, AUJ, 'valides', { repasse: true });
    assert.equal(r.change, false); assert.equal(r.carte.due, '2026-12-08'); assert.equal(r.carte.box, 1);
    assert.equal(L.delaiAffiche(ratee, note, AUJ, 'valides', { repasse: true }), null);
  }
  assert.equal(L.effetNote(undefined, 2, AUJ).change, false); // pas de carte : rien à décaler
});

test('V19 : plafond des révisions sur toute la journée, quel que soit le nombre d’ouvertures', () => {
  assert.equal(L.resteRevisions(60, {}, AUJ), 60);
  assert.equal(L.resteRevisions(60, { [AUJ]: 45 }, AUJ), 15);
  assert.equal(L.resteRevisions(60, { [AUJ]: 75 }, AUJ), 0);
  assert.equal(L.resteRevisions(60, { '2026-12-06': 60 }, AUJ), 60); // la veille ne compte pas
});

// V4 (V27) remplace les quatre modalités du lot 4 par cinq : la prononciation est séparée du réemploi (journal_decisions.md, J1).
test('Lot 4 → V4 : modalités distinctes (reconnaissance, écoute, écriture, prononciation, réemploi)', () => {
  assert.deepEqual(L.MODALITES, ['reconnaissance', 'ecoute', 'ecriture', 'prononciation', 'reemploi']);
  const sens = { 'ar-fr': 'reconnaissance', regle: 'reconnaissance', 'fr-ar': 'ecriture', ecoute: 'ecoute', phrase: 'reemploi', pluriel: 'reemploi', masdar: 'reemploi', 'fr-ar-oral': 'prononciation' };
  for (const [s, m] of Object.entries(sens)) assert.equal(L.modaliteSens(s), m, s);
  const items = [[{ forme: 'qcm' }, 'reconnaissance'], [{ forme: 'qcm', audio: 'بَابٌ' }, 'ecoute'], [{ forme: 'ecoute' }, 'ecoute'],
    [{ forme: 'ecrire' }, 'ecriture'], [{ forme: 'ecrire', audio: 'بَابٌ' }, 'ecoute'], [{ forme: 'completer' }, 'reemploi'],
    [{ forme: 'ordre' }, 'reemploi'], [{ forme: 'erreur' }, 'reemploi'], [{ forme: 'vf' }, 'reconnaissance'], [{ forme: 'relier' }, 'reconnaissance']];
  for (const [it, m] of items) assert.equal(L.modaliteItem(it), m, JSON.stringify(it));
});

test('Lot 4 : une difficulté revient sous la forme ratée (à distance), et sous une autre forme juste après l’échec', () => {
  const tout = { voix: true, phrase: true };
  assert.equal(L.sensReprise('ecriture', tout), 'fr-ar');
  assert.equal(L.sensReprise('ecriture', { ...tout, long: true }), 'fr-ar-oral');
  assert.equal(L.sensReprise('ecoute', tout), 'ecoute');
  assert.equal(L.sensReprise('ecoute', { voix: false }), null); // sans voix : pas d'écoute fictive
  assert.equal(L.sensReprise('reemploi', tout), 'phrase');
  assert.equal(L.sensReprise('reconnaissance', tout), 'ar-fr');
  // variante : jamais la forme qui vient d'échouer
  for (const rate of ['ar-fr', 'fr-ar', 'ecoute', 'phrase']) {
    const v = L.sensVariante(rate, tout);
    assert.ok(v && v !== rate, `${rate} → ${v}`);
  }
  assert.equal(L.sensVariante('ar-fr', { voix: false }), 'fr-ar');
  assert.equal(L.sensVariante('ar-fr', { voix: false, long: true }), 'fr-ar-oral');
  assert.equal(L.sensVariante('regle', tout), null); // une règle n'a qu'une forme
});

test('V19 : mots nouveaux, plafond de la journée sur plusieurs ouvertures (et remis à zéro le lendemain)', () => {
  const e0 = { cartes: {}, enAttente: ['a', 'b', 'c', 'd', 'e', 'f'], introduits: {} };
  const r1 = L.nouveauxDuJour(e0, AUJ, 4);
  assert.equal(r1.n, 4);
  const r2 = L.nouveauxDuJour(r1, AUJ, 4); // deuxième ouverture, même jour
  assert.equal(r2.n, 0); assert.deepEqual(r2.enAttente, ['e', 'f']);
  const r3 = L.nouveauxDuJour(r2, '2026-12-08', 4);
  assert.equal(r3.n, 2); assert.deepEqual(r3.introduits, { '2026-12-08': 2 });
  assert.deepEqual(Object.keys(r3.cartes).sort(), ['a', 'b', 'c', 'd', 'e', 'f']); // aucune carte en double
});
