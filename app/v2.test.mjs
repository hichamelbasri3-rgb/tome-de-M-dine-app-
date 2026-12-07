// Ordres V2 (7 décembre 2026) : cas V01 à V24 qui se jugent sans navigateur.
// Écrits avant la correction : sur l'ancienne logique, ils échouent (voir docs/v2/rapport_v2.md, lot 1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

const r = (juste, statut, comp) => ({ juste, ...(statut ? { statut } : {}), ...(comp ? { comp } : {}) });
// Quiz de 8 questions sans voix arabe : 3 écoutes impossibles à juger, 5 réponses vérifiées toutes justes.
const sansVoix = [r(true, 0, 'A004.lettres'), r(true, 0, 'A004.lettres'), r(true, 0, 'A004.signe'), r(true, 0, 'A004.lettres'), r(true, 0, 'A004.signe'),
  r(true, 'non-juge', 'A004.ecoute'), r(true, 'non-juge', 'A004.ecoute'), r(true, 'non-juge', 'A004.ecoute')];

test('V01 : 5 réponses vérifiées sur 8 sans voix = partiel, partout, même après réouverture', () => {
  const d = L.decision(sansVoix, { central: 'A004.lettres' });
  assert.equal(d.verdict, 'partiel');
  assert.deepEqual([d.correct, d.verifie, d.prevu, d.nonJuges], [5, 5, 8, 3]);
  assert.ok(d.motifs.some((m) => /vérifiables/.test(m)));
  const rec = L.noterSeance(undefined, d, '2026-12-07');
  assert.equal(L.seanceValidee(rec), false); // l'ancienne règle acceptait 100 % seul
  assert.equal(L.statutSeance(rec).etat, 'partiel');
  const rouvert = JSON.parse(JSON.stringify(rec)); // réouverture : même enregistrement relu
  assert.equal(L.statutSeance(L.migrerSeance(rouvert)).etat, 'partiel');
});

test('V02 : 100 % sur trop peu d’items ne crée aucun droit (bilan, progression, migration, certificat)', () => {
  const d = L.decision([r(true), r(true), r(true, 'auto'), r(true, 'auto'), r(true, 'auto')], {});
  assert.equal(d.verdict, 'partiel');
  const rec = L.noterSeance(undefined, d, '2026-12-07');
  assert.equal(rec.meilleur.pct, 100);
  assert.equal(L.seanceValidee(rec), false);
  const ids = ['A-001'];
  assert.notEqual(L.certificatAlphabet({ ids, prevues: 1, seances: { 'A-001': rec }, epreuve: null, migreLe: '2026-12-01' }).etat, 'maitrise');
  // Ancien enregistrement « 100 % » sans preuve, mais du format du cahier (fois) : pas validé, preuve manquante.
  assert.equal(L.seanceValidee(L.migrerSeance({ date: '2026-12-06', pct: 100, dernier: 100, fois: 1 })), false);
});

test('V03 : 6/8, 7/8, seuil exact, zéro vérifiable, compétence centrale absente ou ratée', () => {
  const q = (n, comp = 'X.c') => Array.from({ length: 8 }, (_, i) => r(i < n, 0, comp));
  assert.equal(L.decision(q(6), { central: 'X.c' }).verdict, 'a-consolider');
  assert.equal(L.decision(q(7), { central: 'X.c' }).verdict, 'valide');
  assert.equal(L.decision([...q(4).slice(0, 5)], { central: 'X.c' }).verdict, 'valide'); // 4/5 = 80 % exact
  assert.equal(L.decision(Array(8).fill(r(true, 'non-juge')), {}).verdict, 'a-evaluer');
  const sansCentre = L.decision(q(8, 'X.autre'), { central: 'X.c' });
  assert.equal(sansCentre.verdict, 'partiel'); assert.ok(sansCentre.motifs.some((m) => /absente/.test(m)));
  const centreRate = [...q(7, 'X.autre'), r(false, 0, 'X.c')];
  assert.equal(L.decision(centreRate, { central: 'X.c' }).verdict, 'a-consolider');
  const centreAide = [...q(7, 'X.autre'), r(true, 'aide', 'X.c')];
  assert.equal(L.decision(centreAide, { central: 'X.c' }).verdict, 'a-consolider'); // une réussite aidée ne prouve rien seul
  const rec = L.noterSeance(undefined, L.decision(q(6), { central: 'X.c' }), '2026-12-07');
  assert.equal(rec.dernier.verdict, 'a-consolider'); assert.equal(rec.valideLe, undefined);
});

test('V03 bis : modalité indispensable ratée ; modalité indisponible non pénalisée', () => {
  const base = Array.from({ length: 7 }, () => r(true, 0, 'X.c'));
  assert.equal(L.decision([...base, r(false, 0, 'X.oral')], { central: 'X.c', indispensables: ['X.oral'] }).verdict, 'a-consolider');
  assert.equal(L.decision([...base, r(true, 'non-juge', 'X.oral')], { central: 'X.c', indispensables: ['X.oral'] }).verdict, 'valide');
});

test('V05 : diagnostic réussi avec 6 séances, toujours partiel quand le tome est complet ; seul un examen complet certifie', () => {
  const diag = L.noterTest(undefined, L.decision(Array.from({ length: 30 }, () => r(true)), {}), '2026-12-07', { construites: 6, prevues: 55, certifiante: false, version: 'v-test' });
  assert.equal(diag.statut, 'diagnostic');
  assert.equal(L.certificatTome({ test: diag, migreLe: '2026-12-01' }).etat, 'diagnostic');
  // 55 séances construites plus tard : rien ne change sans nouvel examen
  assert.equal(L.certificatTome({ test: diag, migreLe: '2026-12-01', construites: 55, prevues: 55 }).etat, 'diagnostic');
  // un examen complet et certifiant, réussi plus tard
  const examen = L.noterTest(diag, L.decision(Array.from({ length: 30 }, () => r(true)), {}), '2026-12-20', { construites: 55, prevues: 55, certifiante: true, version: 'v-test' });
  assert.equal(L.certificatTome({ test: examen, migreLe: '2026-12-01' }).etat, 'obtenu');
  // un examen d'entraînement complet ne certifie pas
  const entrainement = L.noterTest(undefined, L.decision(Array.from({ length: 30 }, () => r(true)), {}), '2026-12-20', { construites: 55, prevues: 55, certifiante: false, version: 'v-test' });
  assert.equal(L.certificatTome({ test: entrainement, migreLe: '2026-12-01' }).etat, 'diagnostic');
  // ancien test (sans statut enregistré) : jamais « obtenu » par simple ajout de séances
  assert.notEqual(L.certificatTome({ test: { date: '2026-12-02', pct: 90, reussiLe: '2026-12-02' }, migreLe: '2026-12-06', construites: 55, prevues: 55 }).etat, 'obtenu');
});

test('V05 bis : un test partiel (écoutes non jugées) ne réussit pas', () => {
  const t = L.noterTest(undefined, L.decision([...Array(20).fill(r(true)), ...Array(10).fill(r(true, 'non-juge'))], {}), '2026-12-07', { construites: 6, prevues: 55 });
  assert.equal(t.reussiLe, null);
});

test('V06 : alphabet à zéro, puis bilans partiels, puis toutes les preuves avec une épreuve distincte un autre jour', () => {
  const ids = ['A-001', 'A-002', 'A-003'];
  const zero = Object.fromEntries(ids.map((id) => [id, L.noterSeance(undefined, L.decision(Array(8).fill(r(false, 0, 'c')), { central: 'c' }), '2026-12-01')]));
  assert.equal(L.certificatAlphabet({ ids, prevues: 3, seances: zero, epreuve: null, migreLe: '2026-11-01' }).etat, 'participation');
  const partiels = Object.fromEntries(ids.map((id) => [id, L.noterSeance(undefined, L.decision(sansVoix, { central: 'A004.lettres' }), '2026-12-02')]));
  const ep = { date: '2026-12-09', verdict: 'valide', id: 'EPR-A' };
  assert.equal(L.certificatAlphabet({ ids, prevues: 3, seances: partiels, epreuve: ep, migreLe: '2026-11-01' }).etat, 'participation');
  const bons = Object.fromEntries(ids.map((id) => [id, L.noterSeance(undefined, L.decision(Array(8).fill(r(true, 0, 'c')), { central: 'c' }), '2026-12-03')]));
  assert.equal(L.certificatAlphabet({ ids, prevues: 3, seances: bons, epreuve: { ...ep, date: '2026-12-03' }, migreLe: '2026-11-01' }).etat, 'participation'); // même jour
  assert.equal(L.certificatAlphabet({ ids, prevues: 3, seances: bons, epreuve: { ...ep, verdict: 'partiel' }, migreLe: '2026-11-01' }).etat, 'participation');
  assert.equal(L.certificatAlphabet({ ids, prevues: 3, seances: bons, epreuve: ep, migreLe: '2026-11-01' }).etat, 'maitrise');
});

test('V07 / migration : deux migrations successives donnent le même résultat ; dates et scores gardés', () => {
  const anciens = { 'A-001': { date: '2026-11-20', pct: 90 }, 'A-002': { date: '2026-11-21', pct: 50 }, 'B-001': { date: '2026-12-06', pct: 100, dernier: 100, fois: 2, valideLe: '2026-12-05' } };
  const une = Object.fromEntries(Object.entries(anciens).map(([k, v]) => [k, L.migrerSeance(v)]));
  const deux = Object.fromEntries(Object.entries(une).map(([k, v]) => [k, L.migrerSeance(JSON.parse(JSON.stringify(v)))]));
  assert.deepEqual(deux, une);
  assert.equal(une['A-001'].date, '2026-11-20'); assert.equal(une['A-001'].meilleur.pct, 90);
  assert.equal(L.statutSeance(une['A-001']).etat, 'ancien'); // ancien parcours terminé, vérification proposée
  assert.equal(L.statutSeance(une['A-002']).etat, 'a-consolider');
  assert.equal(L.statutSeance(une['B-001']).etat, 'valide'); assert.equal(une['B-001'].valideLe, '2026-12-05');
});

test('V08 : maîtrise différée gardée quand on refait la séance ; difficulté nouvelle signalée à part', () => {
  let rec = L.noterSeance(undefined, L.decision(Array(8).fill(r(true, 0, 'c')), { central: 'c' }), '2026-12-07');
  rec = L.noterMaitrise(rec, { comp: 'c', central: 'c', date: '2026-12-08', juste: true, premiereFois: true });
  assert.equal(rec.revuLe, '2026-12-08');
  const refait = L.noterSeance(rec, L.decision(Array(8).fill(r(false, 0, 'c')), { central: 'c' }), '2026-12-09');
  assert.equal(refait.revuLe, '2026-12-08'); assert.equal(refait.valideLe, '2026-12-07');
  const st = L.statutSeance(refait);
  assert.equal(st.etat, 'maitrise'); assert.equal(st.consolider, true); // échec récent montré à part
});

test('V08 bis : la maîtrise différée exige une variante centrale, un autre jour, seul, jamais vue corrigée', () => {
  const rec = L.noterSeance(undefined, L.decision(Array(8).fill(r(true, 0, 'c')), { central: 'c' }), '2026-12-07');
  const essai = (x) => L.noterMaitrise(rec, { comp: 'c', central: 'c', date: '2026-12-08', juste: true, premiereFois: true, ...x }).revuLe;
  assert.equal(essai({ date: '2026-12-07' }), undefined); // même jour
  assert.equal(essai({ comp: 'autre' }), undefined); // un mot facile sans rapport ne suffit pas
  assert.equal(essai({ statut: 'aide' }), undefined);
  assert.equal(essai({ statut: 'auto' }), undefined);
  assert.equal(essai({ premiereFois: false }), undefined); // corrigé déjà vu
  assert.equal(essai({}), '2026-12-08');
});

test('V09 : une première erreur gardée après rechargement, sans doublon', () => {
  const t = { vus: [], reponses: {} };
  L.premiereReponse(t, 'B-001.q1', { juste: false });
  const apres = L.premiereReponse(t, 'B-001.q1', { juste: true }); // même question corrigée après rechargement
  assert.equal(apres.juste, false); assert.equal(apres.deja, true);
  assert.deepEqual(t.vus, ['B-001.q1']);
});

test('V18 : deux modèles de révision ; boîte 6 « Difficile » = 30 j et recul en boîte 5 (modèle du cahier)', () => {
  const c6 = { box: 6, ok: 3, ko: 0 };
  assert.equal(L.boiteApres(c6, 1, 'essai'), 5); assert.equal(L.delaiApres(c6, 1, 'essai'), 30);
  for (const modele of ['valides', 'essai']) for (let box = 1; box <= 6; box++) for (let note = 0; note <= 3; note++) {
    const b = L.boiteApres({ box }, note, modele), d = L.delaiApres({ box }, note, modele);
    assert.ok(b >= 1 && b <= 6 && Number.isInteger(d) && d >= 1 && d <= 90, `${modele} ${box} ${note}`);
    if (note === 0) assert.equal(b, 1);
  }
  assert.equal(L.reglagesInitiaux().delais, 'essai'); // nouveaux profils
});
