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
  const s = L.statsJournal(journal, 5);
  assert.equal(s.total, 3); // MAD-018 : l'erreur d'exercice (-1) n'entre pas dans la réussite, seulement dans les oublis
  assert.deepEqual(s.oublies, [['أ', 2], ['ج', 1]]);
  assert.deepEqual(L.statsJournal(journal, 31 * 86400000).oublies, []); // oublis des 30 derniers jours seulement
  assert.deepEqual(s.parMod, { ecoute: { n: 1, justes: 0 }, reconnaissance: { n: 1, justes: 1 }, autre: { n: 1, justes: 0 } });
});

test('P-11 : export TSV compatible Anki, champs nettoyés', () => {
  const t = L.exportAnki([{ ar: 'بَيْتٌ', fr: 'une maison', exemple: 'هَذَا بَيْتٌ — Ceci est\tune maison' }, { ar: 'قَلَمٌ', fr: 'un stylo\nbleu' }]);
  assert.ok(t.endsWith('\n')); const l = t.slice(0, -1).split('\n');
  assert.deepEqual(l.slice(0, 4), ['#separator:tab', '#html:false', '#columns:Arabe\tSens\tExemple', '#tags:madina']);
  assert.equal(l[4], 'بَيْتٌ\tune maison\tهَذَا بَيْتٌ — Ceci est une maison');
  assert.equal(l[5], 'قَلَمٌ\tun stylo bleu\t');
  assert.ok(l.slice(4).every((x) => x.split('\t').length === 3));
});

test('P-06 : tirage pondéré par les erreurs du jour et anciennes, notation, import contrôlé', () => {
  const auj = '2026-12-24';
  assert.equal(L.poidsLettre(undefined, auj), 1);
  assert.equal(L.poidsLettre({ ok: 0, ko: 1, dernierKo: auj }, auj), 6);
  assert.equal(L.poidsLettre({ ok: 2, ko: 9, dernierKo: '2026-12-01' }, auj), 4);
  // 1 000 tirages réguliers : la lettre ratée aujourd'hui (poids 6) sort ~6 fois plus que chacune des 2 autres (poids 1).
  const n = { ب: 0, ت: 0, ث: 0 };
  for (let i = 0; i < 1000; i++) n[L.tirerLettre(['ب', 'ت', 'ث'], { ت: { ok: 0, ko: 1, dernierKo: auj } }, auj, () => (i + 0.5) / 1000)]++;
  assert.ok(n['ت'] > 700 && n['ب'] > 100 && n['ث'] > 100, JSON.stringify(n));
  assert.equal(L.tirerLettre(['ب', 'ت'], {}, auj, () => 0, 'ب'), 'ت', 'jamais deux fois la même lettre de suite');
  assert.deepEqual(L.noterLettre(undefined, false, auj), { ok: 0, ko: 1, dernierKo: auj });
  assert.deepEqual(L.noterLettre({ ok: 0, ko: 1, dernierKo: auj }, true, auj), { ok: 1, ko: 1, dernierKo: auj });
  assert.deepEqual(L.noterLettre(undefined, true, auj), { ok: 1, ko: 0 });
  const base = { version: 1, profil: null, seances: {}, cartes: {}, jours: [] };
  assert.equal(L.validerSauvegarde({ ...base, lettres: { ب: { ok: 1, ko: 2, dernierKo: auj } } }).ok, true);
  assert.equal(L.validerSauvegarde({ ...base, lettres: { ب: { ok: 'x', ko: 2 } } }).ok, false);
});

test('P-09 : variantes admises nommées (réponse libre, ordre des mots)', () => {
  const item = { modele: 'أَنَا طَالِبٌ', variantes: ['أَنَا تِلْمِيذٌ'] };
  const m = L.jugerLibre(item, 'أنا طالب'), v = L.jugerLibre(item, 'أنا تلميذ'), f = L.jugerLibre(item, 'أنا معلم');
  assert.equal(m.verdict, 'juste'); assert.equal(m.admise, false);
  assert.equal(v.verdict, 'juste'); assert.equal(v.admise, true);
  assert.notEqual(f.verdict, 'juste');
  const o = { mots: ['هَذَا', 'بَيْتٌ', 'كَبِيرٌ'], variantes: [['بَيْتٌ', 'كَبِيرٌ', 'هَذَا']] };
  assert.deepEqual(L.jugerOrdre(o, ['هَذَا', 'بَيْتٌ', 'كَبِيرٌ']), { juste: true, admise: false });
  assert.deepEqual(L.jugerOrdre(o, ['بَيْتٌ', 'كَبِيرٌ', 'هَذَا']), { juste: true, admise: true });
  assert.equal(L.jugerOrdre(o, ['كَبِيرٌ', 'هَذَا', 'بَيْتٌ']).juste, false);
  assert.equal(L.jugerOrdre({ mots: ['a', 'b'] }, ['b', 'a']).juste, false);
});

test('P-03 : entrelacer met au moins 15 % d’items anciens, répartis, jamais en premier', () => {
  const nouveaux = Array.from({ length: 14 }, (_, i) => ({ id: `n${i}` }));
  const anciens = Array.from({ length: 6 }, (_, i) => ({ id: `a${i}`, ancien: true }));
  const r = L.entrelacer(nouveaux, anciens);
  const pos = r.map((x, i) => (x.ancien ? i : -1)).filter((i) => i >= 0);
  assert.equal(pos.length, 4);
  assert.ok(pos.length / r.length >= 0.15 && pos[0] > 0);
  assert.ok(pos.every((p, i) => !i || p - pos[i - 1] > 1)); // jamais deux anciens à la suite
  assert.deepEqual(r.filter((x) => !x.ancien), nouveaux); // ordre de la séance gardé
  const dejaMeles = [...nouveaux.slice(0, 8), { id: 'x', ancien: true }, { id: 'y', ancien: true }];
  assert.equal(L.entrelacer(dejaMeles, anciens).length, dejaMeles.length); // la séance en a déjà assez
  assert.equal(L.entrelacer(nouveaux, []), nouveaux); // première séance du module : rien à mêler
});
