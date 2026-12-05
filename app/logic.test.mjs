import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('translittération des mots de la leçon pilote', () => {
  const cas = {
    'اللَّهِ': 'allāhi', 'لِلَّهِ.': 'lillāhi.', 'وَاللَّهُ': 'wallāhu', 'بِاللَّهِ': 'billāhi', 'وَرَحْمَةُ اللَّهِ': 'waraḥmatu allāhi', 'اللَّهُمَّ': 'allāhumma',
    'كِتابٌ': 'kitābun', 'قَلَمٌ': 'qalamun', 'بَيْتٌ': 'baytun', 'كُرْسِيٌّ': 'kursiyyun',
    'مُدَرِّسٌ': 'mudarrisun', 'هَٰذَا': 'hādhā', 'مَنْ': 'man', 'نَعَمْ': 'naʿam', 'لَا': 'lā',
    'أَهَٰذَا': 'ahādhā', 'وَهَٰذَا': 'wahādhā', 'قِطٌّ': 'qiṭṭun', 'طالِبٌ': 'ṭālibun',
    'سَرِيرٌ': 'sarīrun', 'مِنْدِيلٌ': 'mindīlun', 'دِيكٌ': 'dīkun', 'مَا هَٰذَا؟': 'mā hādhā?',
    'لَا، هَٰذَا جَمَلٌ.': 'lā, hādhā jamalun.', 'مَدِينَةٌ': 'madīnatun', 'كِتابًا': 'kitāban',
    'كِتَابٌ': 'kitābun', 'بَابٌ': 'bābun', 'اثْنَانِ': 'ithnāni', 'الشَّمْسُ': 'ash-shamsu', 'الدَّرْسُ': 'ad-darsu', 'الْقَمَرُ': 'al-qamaru', 'السَّلَامُ': 'as-salāmu', 'اسْمٌ': 'ismun', 'أَنَا': 'anā', 'مِفْتَاحٌ': 'miftāḥun', 'حِصَانٌ': 'ḥiṣānun',
  };
  for (const [ar, attendu] of Object.entries(cas)) assert.equal(L.translitterer(ar), attendu, ar);
});

test('cartes : monter, retomber, rester en rappel tous les 90 jours', () => {
  let c = L.nouvelleCarte('2026-12-07');
  assert.deepEqual(c, { box: 1, due: '2026-12-08', ok: 0, ko: 0 });
  c = L.reviser(c, true, '2026-12-08');
  assert.equal(c.box, 2); assert.equal(c.due, '2026-12-11');
  c = L.reviser(c, false, '2026-12-11');
  assert.equal(c.box, 1); assert.equal(c.due, '2026-12-12'); assert.equal(c.ko, 1);
  for (let i = 0; i < 5; i++) c = L.reviser(c, true, '2027-01-01');
  assert.equal(c.box, 6); assert.equal(c.due, '2027-04-01');
  c = L.reviser(c, true, '2027-04-01');
  assert.equal(c.box, 6); assert.equal(c.box, L.ACQUIS); assert.equal(c.due, '2027-06-30'); // revient encore, 90 jours plus tard
});

test('quatre notes : À revoir, Difficile, Bien, Facile', () => {
  const c3 = { box: 3, due: '2026-12-07', ok: 2, ko: 0 };
  assert.deepEqual([0, 1, 2, 3].map((n) => L.reviser(c3, n, '2026-12-07').box), [1, 3, 4, 5]);
  assert.equal(L.reviser(c3, 1, '2026-12-07').due, '2026-12-14'); // Difficile : même boîte, délai de la boîte 3
  assert.equal(L.reviser(c3, 1, '2026-12-07').diff, true);
  assert.equal(L.reviser(c3, 0, '2026-12-07').ko, 1);
  const c1 = { box: 1, due: '2026-12-07', ok: 0, ko: 0 };
  assert.equal(L.reviser(c1, 3, '2026-12-07').box, 2); // Facile depuis la boîte 1 : +1 seulement
  const c5 = { box: 5, due: '2026-12-07', ok: 4, ko: 0 };
  assert.equal(L.reviser(c5, 3, '2026-12-07').box, 6); assert.equal(L.reviser(c5, 3, '2026-12-07').due, '2027-03-07'); // pas de saut de la boîte 6
  const c6 = { box: 6, due: '2026-12-07', ok: 5, ko: 0 };
  assert.equal(L.reviser(c6, 3, '2026-12-07').box, 6); assert.equal(L.reviser(c6, 3, '2026-12-07').due, '2027-03-07'); assert.equal(L.reviser(c6, 0, '2026-12-07').box, 1);
  assert.deepEqual([0, 1, 2, 3].map((n) => L.delaiApres(c3, n)), [1, 7, 14, 30]);
  assert.equal(L.reviser(c3, true, '2026-12-07').box, 4); // ancien appel : true = Bien
});

test('cartes dues : boîte la plus basse d’abord, plafond', () => {
  const cartes = { a: { box: 2, due: '2026-12-05' }, b: { box: 1, due: '2026-12-01' }, c: { box: 1, due: '2026-12-09' }, d: { box: 6, due: '2026-12-06' } };
  assert.deepEqual(L.cartesDues(cartes, '2026-12-07', 10), ['b', 'a', 'd']);
  assert.deepEqual(L.cartesDues(cartes, '2026-12-07', 1), ['b']);
  const c2 = { vieux: { box: 3, due: '2026-11-01' }, rate: { box: 1, due: '2026-12-07' } };
  assert.deepEqual(L.cartesDues(c2, '2026-12-07', 1), ['rate']); // un mot raté passe avant un mot en retard
  assert.equal(L.plafondRappel(30), 20); assert.equal(L.plafondRappel(15), 10); assert.equal(L.plafondRappel(60), 40);
});

test('sens des cartes et plafond de mots nouveaux', () => {
  assert.equal(L.sensCarte({ box: 2 }, () => 0), 'ar-fr');
  assert.equal(L.sensCarte({ box: 3 }, () => 0), 'fr-ar');
  assert.equal(L.sensCarte({ box: 3 }, () => 0.99), 'ar-fr');
  assert.equal(L.sensCarte({ box: 3 }, () => 0.99, { voix: true, phrase: true }), 'ecoute'); // phrase : boîte 4 seulement
  assert.equal(L.sensCarte({ box: 4 }, () => 0.99, { voix: true, phrase: true }), 'phrase');
  assert.equal(L.squelette('هَٰذَا كِتَابٌ؟'), L.squelette('هذا كتاب'));
  assert.equal(L.plafondNouveaux(10, 30), 10);
  assert.equal(L.plafondNouveaux(10, 60), 20);
  assert.equal(L.plafondNouveaux(10, 15), 5);
  // frein : retard au-delà du Rappel (20 cartes à 30 min) → moitié ; au-delà du double → aucun
  assert.equal(L.plafondNouveaux(10, 30, 20), 10); assert.equal(L.plafondNouveaux(10, 30, 21), 5); assert.equal(L.plafondNouveaux(10, 30, 41), 0);
});

test('score et validation à 80 %', () => {
  assert.deepEqual(L.score(4, 5), { pct: 80, valide: true });
  assert.deepEqual(L.score(3, 5), { pct: 60, valide: false });
  assert.deepEqual(L.score(0, 0), { pct: 0, valide: false });
});

const LV = [1, 2, 3, 4, 5]; // lundi à vendredi
test('calendrier : jours choisis, 15 ou 60 min par jour', () => {
  // 270 séances, lundi-vendredi, 30 min : 54 semaines, dernière séance un vendredi (lundi 7 déc. 2026 + 53 sem. + 4 j)
  assert.equal(L.dateFin(270, 30, LV, '2026-12-07'), L.ajouterJours('2026-12-07', 53 * 7 + 4));
  assert.equal(L.dateFin(0, 30, LV, '2026-12-07'), '2026-12-07');
  assert.deepEqual(L.planifier(2, LV, '2026-12-11', 15).map((j) => [j.date, j.seances]),
    [['2026-12-11', [0]], ['2026-12-14', [0]], ['2026-12-15', [1]], ['2026-12-16', [1]]]); // vendredi → lundi, séance sur 2 jours
  assert.deepEqual(L.planifier(3, [6], '2026-12-07', 60).map((j) => [j.date, j.seances]),
    [['2026-12-12', [0, 1]], ['2026-12-19', [2]]]); // samedi seulement, 2 séances par jour
  assert.deepEqual(L.joursParDefaut(3), [1, 2, 3]);
  assert.equal(L.lundi('2026-12-13'), '2026-12-07');
});

test('série de jours : jours choisis, repos neutres, rattrapage dans la semaine', () => {
  const sem = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-14'];
  assert.equal(L.serie(sem, '2026-12-14', LV), 6); // le week-end (repos) ne casse rien
  assert.equal(L.serie(sem, '2026-12-15', LV), 6); // aujourd'hui pas encore étudié : rien de cassé
  assert.equal(L.serie(sem, '2026-12-16', LV), 6); // mardi 15 manqué, mais le week-end peut encore le rattraper
  assert.equal(L.serie(sem, '2026-12-21', LV), 0); // semaine finie sans rattrapage : la série repart
  // mercredi 9 manqué, rattrapé le samedi 12 : la série tient
  assert.equal(L.serie(['2026-12-07', '2026-12-08', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-14'], '2026-12-14', LV), 6);
  assert.equal(L.serie(['2026-12-01', '2026-12-07'], '2026-12-07', [0, 1, 2, 3, 4, 5, 6]), 1); // 7 j/sem : un trou casse
  assert.equal(L.serie([], '2026-12-07', LV), 0);
});

test('dates : passage de mois et d’année', () => {
  assert.equal(L.ajouterJours('2026-12-31', 1), '2027-01-01');
  assert.equal(L.ecartJours('2026-12-30', '2027-01-02'), 3);
});
