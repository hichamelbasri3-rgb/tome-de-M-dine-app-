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
    'وَالْكُرْسِيُّ': 'wa-l-kursiyyu', 'وَاللَّبَنُ': 'wa-l-labanu', 'وَالشَّمْسُ': 'wa-sh-shamsu', 'بِالْقَلَمِ': 'bi-l-qalami', 'هَلِ الدَّرْسُ': 'hali d-darsu', 'مِنَ الْهِنْدِ': 'mina l-hindi', 'وَرَحْمَةُ اللَّهِ': 'waraḥmatu llāhi', 'نَعَمْ، الْبَيْتُ': 'naʿam, al-baytu', 'قَلَمٌ ← الْقَلَمُ': 'qalamun ← al-qalamu',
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
  assert.deepEqual(L.score(4, 5), { pct: 80, pctTexte: '80', valide: true });
  assert.deepEqual(L.score(3, 5), { pct: 60, pctTexte: '60', valide: false });
  assert.deepEqual(L.score(0, 0), { pct: 0, pctTexte: '0', valide: false });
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

test('agenda : rendez-vous répété aux jours d\'étude, avec alarme', () => {
  const ics = L.agendaIcs({ jours: [5, 1, 3], heure: '18:30', duree: 30, avance: 10, titre: 'Séance d\'arabe, MADINA', debut: '2026-12-06', maintenant: new Date(Date.UTC(2026, 11, 6, 8, 0, 0)) });
  const lignes = ics.split('\r\n');
  assert.ok(ics.endsWith('\r\n'));
  assert.ok(lignes.includes('DTSTART:20261207T183000')); // 6 décembre = dimanche : premier jour d'étude le lundi 7
  assert.ok(lignes.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR'));
  assert.ok(lignes.includes('TRIGGER:-PT10M'));
  assert.ok(lignes.includes('DTSTAMP:20261206T080000Z'));
  assert.ok(lignes.includes('SUMMARY:Séance d\'arabe\\, MADINA'));
  assert.ok(L.agendaIcs({ jours: [1], heure: '08:00', duree: 30, avance: 0, titre: 'a\\b;c', debut: '2026-12-07' }).includes('SUMMARY:a\\\\b\\;c'));
  for (const l of lignes) assert.ok(new TextEncoder().encode(l).length <= 75, l);
  const long = L.agendaIcs({ jours: [1], heure: '07:05', duree: 45, avance: 0, titre: 'é'.repeat(60), debut: '2026-12-07' });
  assert.ok(long.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75));
  assert.ok(long.includes('\r\n é'));
  const url = new URL(L.lienGoogleAgenda({ jours: [2], heure: '23:45', duree: 30, titre: 'MADINA', debut: '2026-12-06' }));
  assert.equal(url.searchParams.get('dates'), '20261208T234500/20261208T235900');
  assert.equal(url.searchParams.get('recur'), 'RRULE:FREQ=WEEKLY;BYDAY=TU');
});

test('certificat : PDF valide autour d\'une image, numéro stable', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 1, 2, 3, 0xff, 0xd9]);
  const pdf = L.pdfDepuisJpeg(jpeg, 10, 7);
  const texte = new TextDecoder('latin1').decode(pdf);
  assert.ok(texte.startsWith('%PDF-1.4'));
  assert.ok(texte.trimEnd().endsWith('%%EOF'));
  const startxref = Number(/startxref\n(\d+)/.exec(texte)[1]);
  assert.equal(texte.slice(startxref, startxref + 4), 'xref');
  const offsets = [...texte.matchAll(/(\d{10}) 00000 n /g)].map((m) => Number(m[1]));
  offsets.forEach((o, i) => assert.equal(texte.slice(o, o + 7), `${i + 1} 0 obj`));
  assert.equal(L.numeroCertificat('Yasmine B', 'B', '2026-12-06'), L.numeroCertificat('Yasmine B', 'B', '2026-12-06'));
  assert.notEqual(L.numeroCertificat('Yasmine B', 'B', '2026-12-06'), L.numeroCertificat('Yasmine C', 'B', '2026-12-06'));
  assert.match(L.numeroCertificat('A', 'C', '2027-01-02'), /^MAD-C-2027-[0-9A-Z]{7}$/);
});

test('voyelles par paliers', () => {
  const t = 'الْبَيْتُ كَبِيرٌ وَنَظِيفٌ.';
  assert.equal(L.devocaliser(t, 0), t);
  assert.equal(L.devocaliser(t, 1), 'البَيتُ كَبيرٌ وَنَظيفٌ.');
  assert.equal(L.devocaliser(t, 2), 'البيتُ كبيرٌ ونظيفٌ.');
  assert.equal(L.devocaliser(t, 3), 'البيت كبير ونظيف.');
  assert.equal(L.devocaliser('هَٰذَا كِتَابًا', 2), 'هذا كتابًا'); // tanwin avant l'alif final gardé
  assert.equal(L.devocaliser('مَدْرَسَةٌ', 1), 'مَدرَسَةٌ');
  // و et ي consonnes (avec leur propre voyelle) : la voyelle d'avant reste
  assert.equal(L.devocaliser('مُوَاطِنٌ', 1), 'مُواطِنٌ'); // la damma reste ; la fatha devant l'alif long part
  assert.equal(L.devocaliser('قُوَّةٌ', 1), 'قُوَّةٌ');
  assert.equal(L.devocaliser('بِيَدِهِ', 1), 'بِيَدِهِ');
  assert.equal(L.devocaliser('مُوسَى', 1), 'موسى'); // voyelles devant و et ى de prolongation retirées
});
test('correction lettre par lettre', () => {
  assert.equal(L.comparerLettres('أَنَا طَالِبٌ.', 'انا طالب').juste, true);
  const r = L.comparerLettres('أَنَا طَالِبٌ', 'انا طلب');
  assert.equal(r.juste, false); assert.equal(r.manquantes, 1); assert.equal(r.enTrop, 0);
  assert.deepEqual(r.morceaux.filter((m) => !m.ok).map((m) => m.t), ['ا']);
  assert.equal(L.comparerLettres('بَابٌ', 'بابب').enTrop, 1);
  assert.equal(L.comparerLettres('بَابٌ', '').manquantes, 3);
  assert.equal(L.comparerLettres('عَلَى', 'علي').juste, true); // ى et ي : pareil
  const tm = L.comparerLettres('مَدْرَسَةٌ', 'مدرسه');
  assert.equal(tm.juste, true); assert.equal(tm.taMarbuta, true); // ة écrite ه : presque juste
  assert.equal(L.comparerLettres('مَدْرَسَةٌ', 'مدرسة').taMarbuta, false);
});
test('cartes dérivées : pluriel et masdar dès la boîte 3', () => {
  assert.equal(L.sensCarte({ box: 2 }, () => 0.99, { pluriel: true }), 'ar-fr');
  assert.equal(L.sensCarte({ box: 3 }, () => 0.99, { pluriel: true }), 'pluriel');
  assert.equal(L.sensCarte({ box: 3 }, () => 0.99, { pluriel: true, masdar: true }), 'masdar');
});
