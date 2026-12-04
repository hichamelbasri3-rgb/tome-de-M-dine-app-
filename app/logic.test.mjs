import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('translittération des mots de la leçon pilote', () => {
  const cas = {
    'كِتابٌ': 'kitābun', 'قَلَمٌ': 'qalamun', 'بَيْتٌ': 'baytun', 'كُرْسِيٌّ': 'kursiyyun',
    'مُدَرِّسٌ': 'mudarrisun', 'هَٰذَا': 'hādhā', 'مَنْ': 'man', 'نَعَمْ': 'naʿam', 'لَا': 'lā',
    'أَهَٰذَا': 'ahādhā', 'وَهَٰذَا': 'wahādhā', 'قِطٌّ': 'qiṭṭun', 'طالِبٌ': 'ṭālibun',
    'سَرِيرٌ': 'sarīrun', 'مِنْدِيلٌ': 'mindīlun', 'دِيكٌ': 'dīkun', 'مَا هَٰذَا؟': 'mā hādhā?',
    'لَا، هَٰذَا جَمَلٌ.': 'lā, hādhā jamalun.', 'مَدِينَةٌ': 'madīnatun', 'كِتابًا': 'kitāban',
    'كِتَابٌ': 'kitābun', 'بَابٌ': 'bābun', 'اثْنَانِ': 'ithnāni', 'الشَّمْسُ': 'ash-shamsu', 'الدَّرْسُ': 'ad-darsu', 'الْقَمَرُ': 'al-qamaru', 'السَّلَامُ': 'as-salāmu', 'اسْمٌ': 'ismun', 'أَنَا': 'anā', 'مِفْتَاحٌ': 'miftāḥun', 'حِصَانٌ': 'ḥiṣānun',
  };
  for (const [ar, attendu] of Object.entries(cas)) assert.equal(L.translitterer(ar), attendu, ar);
});

test('cartes : monter, retomber, devenir acquis', () => {
  let c = L.nouvelleCarte('2026-12-07');
  assert.deepEqual(c, { box: 1, due: '2026-12-08', ok: 0, ko: 0 });
  c = L.reviser(c, true, '2026-12-08');
  assert.equal(c.box, 2); assert.equal(c.due, '2026-12-11');
  c = L.reviser(c, false, '2026-12-11');
  assert.equal(c.box, 1); assert.equal(c.due, '2026-12-12'); assert.equal(c.ko, 1);
  for (let i = 0; i < 5; i++) c = L.reviser(c, true, '2027-01-01');
  assert.equal(c.box, 6); assert.equal(c.due, '2027-04-01');
  c = L.reviser(c, true, '2027-04-01');
  assert.equal(c.box, L.ACQUIS); assert.equal(c.due, null);
});

test('cartes dues : en retard d’abord, plafond, acquis exclus', () => {
  const cartes = { a: { box: 2, due: '2026-12-05' }, b: { box: 1, due: '2026-12-01' }, c: { box: 1, due: '2026-12-09' }, d: { box: 7, due: null } };
  assert.deepEqual(L.cartesDues(cartes, '2026-12-07', 10), ['b', 'a']);
  assert.deepEqual(L.cartesDues(cartes, '2026-12-07', 1), ['b']);
});

test('sens des cartes et plafond de mots nouveaux', () => {
  assert.equal(L.sensCarte({ box: 2 }, () => 0), 'ar-fr');
  assert.equal(L.sensCarte({ box: 3 }, () => 0), 'fr-ar');
  assert.equal(L.plafondNouveaux(10, 30), 10);
  assert.equal(L.plafondNouveaux(10, 60), 20);
  assert.equal(L.plafondNouveaux(10, 15), 5);
});

test('score et validation à 80 %', () => {
  assert.deepEqual(L.score(4, 5), { pct: 80, valide: true });
  assert.deepEqual(L.score(3, 5), { pct: 60, valide: false });
  assert.deepEqual(L.score(0, 0), { pct: 0, valide: false });
});

test('date de fin : 270 séances à 5 j × 30 min = 54 semaines', () => {
  assert.equal(L.dateFin(270, 30, 5, '2026-12-07'), L.ajouterJours('2026-12-07', 378));
  assert.equal(L.dateFin(0, 30, 5, '2026-12-07'), '2026-12-07');
});

test('série de jours : le repos prévu ne la casse pas', () => {
  // 5 j/sem : lundi-vendredi puis lundi → la série continue
  const jours = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-14'];
  assert.equal(L.serie(jours, '2026-12-14', 5), 6);
  assert.equal(L.serie(jours, '2026-12-20', 5), 0); // 6 jours sans étude
  assert.equal(L.serie(['2026-12-01', '2026-12-07'], '2026-12-07', 7), 1); // 7 j/sem : un trou casse
  assert.equal(L.serie([], '2026-12-07', 5), 0);
});

test('dates : passage de mois et d’année', () => {
  assert.equal(L.ajouterJours('2026-12-31', 1), '2027-01-01');
  assert.equal(L.ecartJours('2026-12-30', '2027-01-02'), 3);
});
