// Généralisation V4 : façon de faire une séance (15 / 30 / 45 min / libre), points d'arrêt, durées, niveaux de vocabulaire.
// Lancer : node --test app/generalisation.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('parcours : choix explicite gardé, sinon déduit des minutes par jour', () => {
  assert.equal(L.parcoursDe({ parcours: 'libre', minParJour: 15 }), 'libre');
  assert.equal(L.parcoursDe({ minParJour: 15 }), 'fractionne');
  assert.equal(L.parcoursDe({ minParJour: 30 }), 'standard');
  assert.equal(L.parcoursDe({ minParJour: 45 }), 'approfondi');
  assert.equal(L.parcoursDe({ minParJour: 60 }), 'approfondi');
  assert.equal(L.parcoursDe({ parcours: 'inconnu', minParJour: 30 }), 'standard');
  assert.equal(L.parcoursDe({}), 'standard');
});

test('points d’arrêt : après la Leçon et après les Exemples corrigés, selon le parcours', () => {
  // fractionné : deux arrêts conseillés (la séance se fait en trois temps)
  assert.equal(L.arretApres('standard', 'exemples', true, 2), 'jour'); // MAD-002 : séance en deux jours
  assert.equal(L.arretApres('libre', 'comprendre', true, 2), 'possible');
  assert.equal(L.arretApres('fractionne', 'comprendre', true), 'conseille');
  assert.equal(L.arretApres('fractionne', 'exemples', true), 'conseille');
  // standard et approfondi : un seul arrêt naturel, après les exemples s'il y en a, sinon après la leçon
  assert.equal(L.arretApres('standard', 'comprendre', true), 'possible');
  assert.equal(L.arretApres('standard', 'exemples', true), 'conseille');
  assert.equal(L.arretApres('standard', 'comprendre', false), 'conseille');
  assert.equal(L.arretApres('approfondi', 'exemples', true), 'conseille');
  // libre : l'élève s'arrête où il veut, sans message
  assert.equal(L.arretApres('libre', 'comprendre', true), 'possible');
  assert.equal(L.arretApres('libre', 'exemples', true), 'possible');
  // ailleurs : aucun arrêt proposé
  assert.equal(L.arretApres('fractionne', 'entrainer', true), null);
});

test('durées : estimée et mesurée toujours distinguées', () => {
  assert.equal(L.texteDuree(33.3), 'environ 33 min (estimation)');
  assert.equal(L.texteDuree(33.3, 1690), 'environ 33 min (estimation) · 28 min mesurées');
  assert.equal(L.texteDuree(0.4), 'moins d’une minute (estimation)');
  assert.equal(L.minutesMesurees({ comprendre: 600, exemples: 300, entrainer: 790 }), 28);
  assert.equal(L.minutesMesurees(undefined), null);
});
