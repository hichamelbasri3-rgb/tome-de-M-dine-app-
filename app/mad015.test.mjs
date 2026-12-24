// MAD-015 : propositions du document unique (P-05, P-02, P-13, P-11, P-06, P-09, P-08), fonctions pures de logic.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('P-05 : état de protection lisible et conseils', () => {
  const auj = '2026-12-24';
  const p = L.etatProtection({ persistee: true, dernierExport: '2026-12-20', aujourdhui: auj });
  assert.equal(p.niveau, 'protegee'); assert.deepEqual(p.conseils, []);
  const r = L.etatProtection({ ios: true, aujourdhui: auj });
  assert.equal(r.niveau, 'risque'); assert.match(r.titre, /7 jours/);
  assert.match(r.conseils[0], /écran d’accueil/); assert.match(r.conseils[1], /aucun fichier/);
  const i = L.etatProtection({ ios: true, installee: true, dernierExport: '2026-12-01', aujourdhui: auj });
  assert.equal(i.niveau, 'fragile'); assert.deepEqual(i.conseils, ['Exportez votre progression : dernier export il y a 23 jours.']);
  assert.equal(L.etatProtection({ aujourdhui: auj }).conseils[0].startsWith('Installez'), true);
});

test('P-02 : journal borné, entrées valides, fusion sans doublon, import contrôlé', () => {
  const e = L.entreeJournal({ t: 1, mot: 'بَيْتٌ', note: false, avant: { box: 2 }, apres: { box: 1 }, mod: 'ecoute', latence: 2340 });
  assert.deepEqual(e, [1, 'بَيْتٌ', -1, 2, 1, 'ecoute', 23]);
  assert.deepEqual(L.entreeJournal({ t: 2, mot: 'x', note: 3, avant: null, apres: { box: 1 }, mod: 'autre' }), [2, 'x', 3, 0, 1, null, null]);
  let j = [], r = null;
  for (let i = 0; i < 7; i++) ({ journal: j, resume: r } = L.ajouterJournal(j, [Date.UTC(2026, 11, 1 + i, 12), 'm' + i, i % 2, 0, 1, null, null], r, 5));
  assert.equal(j.length, 5); assert.equal(j[0][1], 'm2');
  assert.deepEqual(r, { n: 2, justes: 1, depuis: '2026-12-01' });
  const f = L.fusionJournal(j.slice(0, 3), j.slice(2));
  assert.deepEqual(f, j);
  const base = { version: 1, profil: null, seances: {}, cartes: {}, jours: [] };
  assert.equal(L.validerSauvegarde({ ...base, journal: j }).ok, true);
  assert.equal(L.validerSauvegarde({ ...base, journal: [[1, 'x', 9, 0, 0, null, null]] }).ok, false);
  assert.equal(L.validerSauvegarde({ ...base, journal: 'non' }).ok, false);
});

test('P-13 : statistiques sobres tirées du journal', () => {
  const journal = [[1, 'أ', 0, 1, 1, 'ecoute', null], [2, 'أ', -1, 1, 1, 'ecoute', null], [3, 'ب', 2, 1, 2, 'reconnaissance', null], [4, 'ج', 0, 1, 1, null, null]];
  const s = L.statsJournal(journal);
  assert.equal(s.total, 4);
  assert.deepEqual(s.oublies, [['أ', 2], ['ج', 1]]);
  assert.deepEqual(s.parMod, { ecoute: { n: 2, justes: 0 }, reconnaissance: { n: 1, justes: 1 }, autre: { n: 1, justes: 0 } });
});
