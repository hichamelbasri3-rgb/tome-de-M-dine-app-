// Fonctions pures (sans affichage) : testées par logic.test.mjs.

export const INTERVALLES = [1, 3, 7, 14, 30, 90]; // jours d'attente selon la boîte 1 à 6
// Boîte 6 = mot « acquis » : il revient quand même tous les 90 jours (rappel progressif, comme Anki ; aucun mot ne sort des révisions).
export const ACQUIS = 6;
export const SEUIL_VALIDATION = 80;

// ---- Dates au format AAAA-MM-JJ (heure locale) ----
export function aujourdhui(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function ajouterJours(date, n) {
  const [a, m, j] = date.split('-').map(Number);
  return aujourdhui(new Date(a, m - 1, j + n));
}
export function ecartJours(de, a) {
  const t = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(a) - t(de)) / 86400000);
}

// ---- Cartes : méthode des 6 boîtes ----
export function nouvelleCarte(date) {
  return { box: 1, due: ajouterJours(date, 1), ok: 0, ko: 0 };
}
// Notes de révision : 0 À revoir (boîte 1), 1 Difficile (même boîte), 2 Bien (+1), 3 Facile (+2, mais +1 depuis la boîte 1).
// Pour les anciens appels : true = Bien, false = À revoir.
export const NOTES = ['À revoir', 'Difficile', 'Bien', 'Facile'];
// Délais « d'essai » du cahier (page 10), réversibles, à mesurer : délai selon la boîte actuelle (ligne) et la note (colonne).
// Difficile recule d'une boîte (plancher 1) ; À revoir ramène en boîte 1 ; Bien et Facile progressent comme avant.
// Les délais validés (1, 3, 7, 14, 30, 90 j ; Difficile = même boîte) restent la règle par défaut.
export const DELAIS_ESSAI = [[1, 1, 3, 3], [1, 1, 7, 14], [1, 3, 14, 30], [1, 7, 30, 90], [1, 14, 90, 90], [1, 30, 90, 90]];
export function boiteApres(carte, note, modele = 'valides') {
  if (note === true) note = 2;
  if (!note) return 1;
  if (note === 1) return modele === 'essai' ? Math.max(1, carte.box - 1) : Math.min(6, carte.box);
  const pas = note === 3 && carte.box > 1 ? 2 : 1;
  return Math.min(6, carte.box + pas);
}
// Délai en jours avant la prochaine révision (boîte 6 : 90 jours, à chaque fois).
export function delaiApres(carte, note, modele = 'valides') {
  if (note === true) note = 2;
  if (modele === 'essai') return DELAIS_ESSAI[Math.min(6, Math.max(1, carte.box)) - 1][note || 0];
  return INTERVALLES[boiteApres(carte, note) - 1];
}
export function reviser(carte, note, date, modele = 'valides') {
  if (note === true) note = 2;
  const box = boiteApres(carte, note, modele), d = delaiApres(carte, note, modele);
  const juste = !!note;
  return { ...carte, box, due: ajouterJours(date, d), ok: carte.ok + (juste ? 1 : 0), ko: carte.ko + (juste ? 0 : 1), diff: note === 1 || undefined };
}
// V2 · lot 4 : effet réel d'une note ; le délai affiché sous chaque bouton vient de cette fonction.
// Carte pas encore due (Mes erreurs, révision R) : une réussite ne la fait pas monter ; une erreur compte.
// repasse : la carte ratée revient dans la même révision ; cette reprise immédiate ne change rien (le rappel du lendemain reste).
export function effetNote(carte, note, date, modele = 'valides', { repasse = false } = {}) {
  const change = !!carte && !repasse && (!note || !carte.due || carte.due <= date);
  return { change, carte: change ? reviser(carte, note, date, modele) : carte };
}
// Jours jusqu'à la nouvelle échéance, ou null si la note ne change rien.
export function delaiAffiche(carte, note, date, modele, ctx) {
  const r = effetNote(carte, note, date, modele, ctx);
  return r.change ? ecartJours(date, r.carte.due) : null;
}
// Plafond des révisions du jour, compté sur toutes les ouvertures de la journée (revues : { date: nombre }).
export const resteRevisions = (max, revues, date) => Math.max(0, max - ((revues || {})[date] || 0));
// Mots nouveaux du jour : le plafond vaut pour la journée, toutes ouvertures et séances comprises (introduits : { date: nombre }).
export function nouveauxDuJour({ cartes, enAttente, introduits }, date, plafond) {
  const c = { ...cartes }, attente = [...enAttente];
  let deja = (introduits || {})[date] || 0, n = 0;
  while (deja < plafond && attente.length) {
    const m = attente.shift();
    if (!c[m]) { c[m] = nouvelleCarte(date); deja++; n++; }
  }
  return { cartes: c, enAttente: attente, introduits: { [date]: deja }, n };
}
// Difficultés : cinq compétences suivies séparément (V4, V27) ; une réussite dans l'une ne consolide pas les autres.
export const MODALITES = ['reconnaissance', 'ecoute', 'ecriture', 'prononciation', 'reemploi'];
const MOD_SENS = { 'ar-fr': 'reconnaissance', regle: 'reconnaissance', 'fr-ar': 'ecriture', ecoute: 'ecoute', 'fr-ar-oral': 'prononciation', phrase: 'reemploi', pluriel: 'reemploi', masdar: 'reemploi' };
export const modaliteSens = (sens) => MOD_SENS[sens];
export function modaliteItem(item) {
  if (item.audio || item.forme === 'ecoute') return 'ecoute';
  if (['ecrire', 'libre'].includes(item.forme)) return 'ecriture';
  if (item.forme === 'oral') return 'ecriture'; // MAD-010 : réponse écrite à un modèle entendu, plus aucune prononciation
  if (item.forme === 'rapide') return 'reconnaissance'; // lecture silencieuse d'une traite
  if (['completer', 'erreur', 'tri', 'ordre', 'redaction'].includes(item.forme)) return 'reemploi';
  return 'reconnaissance';
}
// « prononciation » : nom historique, gardé pour les profils existants. Depuis MAD-010, c'est le rappel de mémoire, en silence,
// d'une expression longue (carte « fr-ar-oral ») ; jamais jugé par l'appli : l'élève s'évalue.
export const AUTO_EVALUEE = new Set(['prononciation']);
// dispo : { voix, phrase, pluriel, masdar, long, regle } ; long = expression à dire plutôt qu'à écrire.
const ecrit = (d) => (d.long ? 'fr-ar-oral' : 'fr-ar');
// À distance (le jour où la carte revient) : la forme ratée, si une carte peut l'évaluer ici ; sinon null.
export function sensReprise(mod, d = {}) {
  if (d.regle) return 'regle';
  return { reconnaissance: 'ar-fr', ecriture: ecrit(d), ecoute: d.voix ? 'ecoute' : null, prononciation: 'fr-ar-oral',
    reemploi: d.phrase ? 'phrase' : d.pluriel ? 'pluriel' : d.masdar ? 'masdar' : null }[mod] ?? null;
}
// Raisons d'un mot : { [compétence]: { le, src, n, seance?, diff?, auto? } }. Note 0 = erreur, 1 = Difficile, 2-3 = réussite.
// Seule une activité de la même compétence la consolide (réussite = la raison de cette compétence disparaît).
export function noterRaison(r, mod, note, date, { src, seance, auto } = {}) {
  const out = { ...(r || {}) };
  if (!MODALITES.includes(mod)) return out;
  if (note >= 2) { delete out[mod]; return out; }
  const avant = out[mod];
  const x = { le: date, src, n: (avant?.n || 0) + 1 };
  if (seance) x.seance = seance;
  if (note === 1 || avant?.diff) x.diff = true;
  if (auto || AUTO_EVALUEE.has(mod)) x.auto = true;
  out[mod] = x;
  return out;
}
// La plus ancienne difficulté qu'une carte peut reprendre ici (sans voix, l'écoute attend).
export function modaliteAReprendre(r, d = {}) {
  return Object.entries(r || {}).filter(([m]) => sensReprise(m, d)).sort((a, b) => (a[1].le < b[1].le ? -1 : a[1].le > b[1].le ? 1 : 0))[0]?.[0] ?? null;
}
// Raisons du lot 4 ({ mod, le, src, diff? }, une seule par mot) → une raison par compétence. Idempotente.
export function migrerRaisons(old) {
  const out = {};
  for (const [mot, v] of Object.entries(old || {})) {
    if (!objet(v)) continue;
    if (typeof v.mod === 'string') {
      const { mod, ...reste } = v;
      out[mot] = { [mod]: { ...reste, n: reste.n || 1 } };
    } else out[mot] = v;
  }
  return out;
}
// Deux onglets : le compte du jour le plus grand est gardé (jamais moins de révisions comptées que faites).
export const fusionRevues = (a, b, date) => ({ [date]: Math.max((a || {})[date] || 0, (b || {})[date] || 0) });
// Modèle de délais d'une sauvegarde : celui choisi, sinon les délais validés (ancien profil, réglages absents ou abîmés).
export const delaisDe = (e) => (['essai', 'valides'].includes(e?.reglages?.delais) ? e.reglages.delais : 'valides');
// Juste après un échec (après deux autres cartes) : une autre forme que celle ratée ; null si la carte n'en a qu'une.
export function sensVariante(rate, d = {}) {
  if (rate === 'regle' || d.regle) return null;
  return ['ar-fr', d.voix && 'ecoute', ecrit(d), d.phrase && 'phrase'].find((x) => x && x !== rate) || null;
}
// cartes : objet { motArabe: carte } ; renvoie les mots dus : boîte la plus basse d'abord (les erreurs récentes), puis les plus en retard.
export function cartesDues(cartes, date, max) {
  return Object.entries(cartes)
    .filter(([, c]) => c.due && c.due <= date)
    .sort((a, b) => a[1].box - b[1].box || (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .slice(0, max)
    .map(([ar]) => ar);
}
// Retour après une absence d'une semaine ou plus (MAD-018) : une courte reprise choisie pour réussir, les mots les mieux sus d'abord.
export const cartesReprise = (cartes, date, n = 12) => cartesDues(cartes, date, Infinity).reverse().slice(0, n);
// Cartes montrées dans l'étape Rappel : 20 par tranche de 30 min, au moins 10 (le reste se fait dans l'onglet Cartes).
export const plafondRappel = (minParJour) => Math.max(10, Math.round((20 * minParJour) / 30));
// Sens de la carte. Boîtes 1-2 : arabe → français. Dès la boîte 3 : aussi français → arabe écrit, et écoute → sens
// (si l'appareil a une voix arabe). Dès la boîte 4 : aussi phrase à trou (si une phrase existe pour ce mot).
// Dès la boîte 3 aussi : « pluriel de… ? » et « nom d'action (masdar) de… ? » si la carte les porte.
export function sensCarte(carte, hasard = Math.random, { voix = false, phrase = false, pluriel = false, masdar = false } = {}) {
  if (carte.box < 3) return 'ar-fr';
  const sens = ['fr-ar', 'ar-fr', voix && 'ecoute', carte.box >= 4 && phrase && 'phrase', pluriel && 'pluriel', masdar && 'masdar'].filter(Boolean);
  return sens[Math.min(sens.length - 1, Math.floor(hasard() * sens.length))];
}
// Comparaison d'une réponse écrite : seules les lettres comptent (voyelles, chadda, tatweel et ponctuation ignorées).
export const squelette = (t) => t.replace(/[\u064B-\u065F\u0670\u0640؟،.!?\s]/g, '').replace(/[أإآ]/g, 'ا');
// Mots nouveaux du jour. Frein en cas de retard : plus de cartes dues que le Rappel n'en absorbe → moitié ;
// plus du double → aucun (les mots attendent, rien n'est perdu).
export function plafondNouveaux(nouveauxMax, minParJour, retard = 0) {
  const base = Math.max(1, Math.round((nouveauxMax * minParJour) / 30)), rappel = plafondRappel(minParJour);
  return retard > 2 * rappel ? 0 : retard > rappel ? Math.ceil(base / 2) : base;
}

// ---- Suivi ----
// Le seuil se compare à la fraction exacte (47/59 = 79,66 % ne passe pas) ; l'affichage tronque au dixième, sans arrondir vers le haut.
export function score(justes, total) {
  const exact = total ? (100 * justes) / total : 0;
  const pct = Math.floor(exact * 10 + 1e-9) / 10;
  return { pct, pctTexte: String(pct).replace('.', ','), valide: total > 0 && justes * 100 >= SEUIL_VALIDATION * total };
}
// Score « vérifié » d'un quiz : seules comptent les réponses jugées par l'application.
// statut 'auto' = jugée par l'élève (corrigé à comparer, « Ma réponse est juste aussi ») ; 'non-juge' = impossible à juger ici
// (écoute sans voix arabe). Validation complète : 80 % et au moins 3 réponses vérifiables sur 4 ; sinon bilan partiel.
export function scoreVerifie(resultats) {
  const verifiables = resultats.filter((r) => !r.statut || r.statut === 'seul' || r.statut === 'aide');
  const justes = verifiables.filter((r) => r.juste).length;
  const s = score(justes, verifiables.length);
  const partiel = verifiables.length > 0 && verifiables.length * 4 < resultats.length * 3;
  return { ...s, valide: s.valide && !partiel, partiel, aEvaluer: !verifiables.length, justes, total: verifiables.length,
    autoevalues: resultats.filter((r) => r.statut === 'auto').length, nonJuges: resultats.filter((r) => r.statut === 'non-juge').length };
}
// ---- Décision unique d'une tentative (ordres V2, 7 décembre 2026) ----
// Tous les écrans (bilan, parcours, progrès, reprise, rapport, certificats) lisent ce verdict enregistré ; aucun ne
// recalcule une réussite à partir d'un pourcentage. Fractions exactes ; l'affichage arrondit ensuite.
// verdict : 'valide' | 'partiel' (moins de 3/4 de réponses vérifiables, ou compétence centrale absente du quiz) |
// 'a-consolider' (moins de 80 %, ou compétence centrale ou modalité indispensable non réussie seul) | 'a-evaluer' (rien de vérifiable).
const verifiable = (x) => !x.statut || x.statut === 'seul' || x.statut === 'aide';
export function decision(res, { central = null, indispensables = [] } = {}) {
  const prevu = res.length, verifies = res.filter(verifiable), correct = verifies.filter((x) => x.juste).length;
  const s = score(correct, verifies.length);
  const motifs = [], partiel = [];
  if (!verifies.length) partiel.push('aucune réponse vérifiable');
  else if (verifies.length * 4 < prevu * 3) partiel.push(`trop peu de réponses vérifiables (${verifies.length} sur ${prevu})`);
  if (central) {
    const mesure = res.filter((x) => x.comp === central && verifiable(x));
    if (!mesure.length) partiel.push('compétence centrale absente du quiz');
    else if (!mesure.some((x) => x.juste && x.statut !== 'aide')) motifs.push('compétence centrale non réussie sans aide');
  }
  for (const m of indispensables) {
    const l = res.filter((x) => x.comp === m);
    if (!l.length || !l.some(verifiable)) continue; // modalité indisponible (pas de voix…) : non pénalisée
    if (!l.some((x) => verifiable(x) && x.juste && x.statut !== 'aide')) motifs.push(`modalité indispensable non réussie : ${m}`);
  }
  if (verifies.length && correct * 100 < SEUIL_VALIDATION * verifies.length) motifs.push(`moins de ${SEUIL_VALIDATION} %`);
  const verdict = !verifies.length ? 'a-evaluer' : partiel.length ? 'partiel' : motifs.length ? 'a-consolider' : 'valide';
  return { correct, verifie: verifies.length, prevu, pct: s.pct, pctTexte: s.pctTexte, verdict, motifs: [...partiel, ...motifs],
    assistees: res.filter((x) => x.statut === 'aide').length, autoevaluees: res.filter((x) => x.statut === 'auto').length,
    nonJuges: res.filter((x) => x.statut === 'non-juge').length, centrale: central };
}
const resume = (d, date) => ({ date, correct: d.correct, verifie: d.verifie, prevu: d.prevu, pct: d.pct, verdict: d.verdict,
  ...(d.assistees ? { assistees: d.assistees } : {}), ...(d.motifs?.length ? { motifs: d.motifs } : {}) });
// Enregistrement d'une séance (format 2) : chaque tentative utile, la dernière, le meilleur score, la première validation
// complète (valideLe) et la preuve de maîtrise différée (revuLe), jamais effacée quand on refait la séance.
export function noterSeance(ancienne, d, date) {
  const a = ancienne ? migrerSeance(ancienne) : null, t = resume(d, date);
  const meilleur = !a?.meilleur || t.pct > a.meilleur.pct ? { pct: t.pct, date } : a.meilleur;
  return { ...a, v: 2, date, pct: meilleur.pct, meilleur, dernier: t, tentatives: [...(a?.tentatives || []), t].slice(-20),
    fois: (a?.fois ?? 0) + 1, ...((a?.valideLe || d.verdict === 'valide') ? { valideLe: a?.valideLe || date } : {}) };
}
// Anciennes sauvegardes : rien n'est perdu (dates, scores, validations). Sans preuve (format d'avant le cahier, 80 % et
// plus) : « ancien », vérification proposée. Format du cahier sans valideLe : la réussite n'était pas prouvée. Idempotente.
export function migrerSeance(r) {
  if (!r || r.v === 2) return r;
  const pct = Number(r.pct) || 0, dernierPct = typeof r.dernier === 'number' ? r.dernier : pct;
  const sansPreuve = !r.valideLe && !('fois' in r) && pct >= SEUIL_VALIDATION;
  const dernier = { date: r.date, pct: dernierPct, verdict: r.valideLe && dernierPct >= SEUIL_VALIDATION ? 'valide' : sansPreuve ? 'ancien' : dernierPct >= SEUIL_VALIDATION ? 'partiel' : 'a-consolider', migre: true };
  const { dernier: _d, ...reste } = r;
  return { ...reste, v: 2, pct, meilleur: { pct, date: r.date }, dernier, tentatives: [], fois: r.fois ?? 1, ...(sansPreuve ? { ancien: true } : {}) };
}
export const seanceValidee = (r) => !!r?.valideLe;
// État affiché partout : 'maitrise' (validée, puis compétence centrale réussie un autre jour), 'valide', 'ancien',
// 'partiel', 'a-consolider', 'a-evaluer'. consolider : la dernière tentative a échoué après une validation.
export function statutSeance(r) {
  if (!r) return { etat: 'a-faire', consolider: false };
  r = migrerSeance(r);
  const consolider = !!r.valideLe && r.dernier?.verdict === 'a-consolider' && r.dernier.date >= r.valideLe;
  if (r.valideLe && r.revuLe) return { etat: 'maitrise', consolider, date: r.revuLe };
  if (r.valideLe) return { etat: 'valide', consolider, date: r.valideLe };
  if (r.ancien) return { etat: 'ancien', consolider: false, date: r.date };
  return { etat: r.dernier?.verdict === 'ancien' ? 'ancien' : r.dernier?.verdict || 'a-consolider', consolider: false, date: r.date };
}
// Maîtrise différée : la compétence centrale réussie un autre jour que la validation, sans indice, sans autoévaluation,
// sur une question dont l'élève n'a jamais vu le corrigé (premiereFois).
export function noterMaitrise(r, { comp, central, date, juste, statut, premiereFois }) {
  if (!r?.valideLe || r.revuLe || !juste || statut || !premiereFois || !central || comp !== central || date <= r.valideLe) return r;
  return { ...r, revuLe: date };
}
// Reprise d'une tentative : la première réponse à une question est gardée (une erreur ne devient pas réussite au rechargement).
export function premiereReponse(t, id, rep) {
  t.reponses ||= {};
  if (id in t.reponses) return { ...t.reponses[id], deja: true };
  t.reponses[id] = { juste: rep.juste, ...(rep.statut ? { statut: rep.statut } : {}) };
  t.vus = [...new Set([...(t.vus || []), id])];
  return { ...t.reponses[id], deja: false };
}
// Test de fin de château : statut figé le jour de la passation ('diagnostic' si le tome était incomplet ou si l'épreuve
// n'est pas certifiante ; 'definitif' sinon), avec la version du programme et les compétences évaluées.
export function noterTest(avant, d, date, { construites, prevues, certifiante = false, version = '', competences = [], parType } = {}) {
  const statut = certifiante && construites >= prevues ? 'definitif' : 'diagnostic';
  const reussi = d.verdict === 'valide';
  const passe = { ...resume(d, date), statut, construites, prevues, version, competences };
  const meilleurs = [avant?.meilleur ?? avant?.pct ?? 0, d.pct];
  const def = reussi && statut === 'definitif' ? date : null;
  return { ...avant, v: 2, date, pct: d.pct, ...(parType ? { parType } : {}), statut: avant?.definitifLe || def ? 'definitif' : statut,
    meilleur: Math.max(...meilleurs), reussiLe: avant?.reussiLe || (reussi ? date : null), definitifLe: avant?.definitifLe || def,
    passations: [...(avant?.passations || []), passe].slice(-20) };
}
export const reglagesInitiaux = () => ({ delais: 'essai' }); // nouveaux profils : modèle de révision du cahier (ordres V2)

// ---- Certificats (terminer n'est pas maîtriser) ----
// Alphabet : « participation » quand toutes les séances sont faites ; « maîtrise » quand toutes sont validées et qu'une
// épreuve distincte de l'alphabet (banque indépendante) est réussie complètement un autre jour que la dernière validation.
// Un parcours fini avant la nouvelle règle (migreLe) n'est pas révoqué : « ancien », vérification proposée.
export function certificatAlphabet({ ids, prevues, seances, epreuve, migreLe }) {
  if (ids.length < prevues) return { etat: 'a-venir' };
  const faites = ids.filter((id) => seances[id]);
  if (faites.length < ids.length) return { etat: 'en-cours', faites: faites.length, total: ids.length };
  const fin = faites.map((id) => seances[id].date).sort().at(-1);
  const validees = ids.filter((id) => seanceValidee(seances[id]));
  const derniereValidation = validees.map((id) => seances[id].valideLe).sort().at(-1);
  if (validees.length === ids.length && epreuve?.verdict === 'valide' && epreuve.date > derniereValidation) return { etat: 'maitrise', date: epreuve.date, fin };
  return { etat: migreLe && fin < migreLe ? 'ancien' : 'participation', date: fin, validees: validees.length, total: ids.length };
}
// Tomes : le certificat ne vient que d'un examen enregistré comme définitif le jour de sa passation (tome complet,
// épreuve certifiante). Ajouter des séances ensuite ne transforme jamais un diagnostic en certificat.
export function certificatTome({ test, migreLe }) {
  if (test?.definitifLe) return { etat: 'obtenu', date: test.definitifLe };
  const reussiLe = test?.reussiLe || null;
  if (!reussiLe) return { etat: 'en-cours' };
  if (test.v !== 2 && migreLe && reussiLe < migreLe) return { etat: 'ancien', date: reussiLe };
  return { etat: 'diagnostic', date: reussiLe };
}

// ---- Sauvegarde : contrôle complet avant import (aucune donnée n'est remplacée si le fichier est abîmé) ----
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const dateValide = (d) => typeof d === 'string' && DATE.test(d) && !Number.isNaN(Date.parse(d + 'T12:00:00Z')) && new Date(d + 'T12:00:00Z').toISOString().startsWith(d);
const objet = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const entier = (x, min = 0, max = 1e7) => Number.isInteger(x) && x >= min && x <= max;
const chaine = (x, max = 200) => typeof x === 'string' && x.length <= max;
// Réglages : seules les valeurs que l'interface sait produire sont acceptées (listes blanches des Réglages).
// Une valeur importée ou corrompue hors liste est remplacée par le défaut, jamais propagée : un « depart »
// illisible gelait le planificateur, un « minParJour » à 0 le faisait planter dès l'accueil (revérification A2).
const REGLES_REGLAGES = {
  minParJour: [15, 30, 45, 60], vitesseVoix: [0.6, 0.8, 1], tailleAr: [1, 1.15, 1.3, 1.5],
  nouveauxMax: [5, 10, 15, 20], revisionsMax: [30, 60, 100, 200], rappelAvance: [0, 10, 30], absenceJours: [2, 3, 5, 7],
  mode: ['auto', 'clair', 'sombre'], voyelles: ['paliers', 'toujours'], delais: ['essai', 'valides'],
  parcours: ['fractionne', 'standard', 'approfondi', 'libre'],
};
const BOOLEENS_REGLAGES = ['translit', 'arabeDabord', 'translitQuiz', 'lectureAuto', 'absenceNotif'];
const reglageValide = (cle, v) => {
  if (cle in REGLES_REGLAGES) return REGLES_REGLAGES[cle].includes(v);
  if (BOOLEENS_REGLAGES.includes(cle)) return typeof v === 'boolean';
  if (cle === 'depart') return dateValide(v);
  if (cle === 'rappelHeure') return typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
  if (cle === 'rappelTitre') return chaine(v, 80) && !!v.trim();
  if (cle === 'voix') return chaine(v, 100);
  if (cle === 'jours') return v === null || (Array.isArray(v) && v.length <= 7 && v.every((j) => entier(j, 0, 6)));
  if (cle === 'joursParSemaine') return entier(v, 1, 7);
  return false; // clé inconnue : jamais propagée
};
export function normaliserReglages(reglages, defauts = {}) {
  const r = { ...defauts };
  if (objet(reglages)) for (const [cle, v] of Object.entries(reglages)) if (reglageValide(cle, v)) r[cle] = cle === 'jours' && Array.isArray(v) ? [...new Set(v)] : v;
  return r;
}
const CLES_DANGEREUSES = ['__proto__', 'constructor', 'prototype'];
const clesSaines = (x) => !objet(x) || Object.keys(x).every((k) => k.length <= 200 && !CLES_DANGEREUSES.includes(k));
// connues : identifiants des séances de cette version ; une séance inconnue (A-999, ou séance d'une version future) est gardée mais pas comptée.
export const compterSeances = (seances, connues = null) => {
  const ids = Object.keys(seances), n = connues ? ids.filter((id) => connues.has(id)).length : ids.length;
  return { seances: n, inconnues: ids.length - n };
};
export function validerSauvegarde(d, connues = null) {
  const err = [];
  if (!objet(d)) return { ok: false, erreurs: ["Ce fichier n'est pas une sauvegarde de MADINA."] };
  if (d.version !== 1) err.push(`version de sauvegarde inconnue (${JSON.stringify(d.version)})`);
  if (d.profil !== null && d.profil !== undefined) {
    if (!objet(d.profil)) err.push('profil illisible');
    else if (!chaine(d.profil.pseudo, 40) || !d.profil.pseudo.trim()) err.push('pseudo illisible');
    else if (['prenom', 'nom'].some((k) => d.profil[k] !== undefined && !chaine(d.profil[k], 60))) err.push('nom du profil illisible');
    else if (d.profil.cree !== undefined && !dateValide(d.profil.cree)) err.push('date de création du profil illisible');
  }
  if (d.reglages !== undefined && (!objet(d.reglages) || !Object.entries(d.reglages).every(([cle, v]) => reglageValide(cle, v)))) err.push('réglages illisibles');
  if (!objet(d.seances)) err.push('liste des séances illisible');
  else {
    const ids = Object.keys(d.seances);
    if (ids.length > 2000) err.push('trop de séances');
    for (const id of ids.slice(0, 2000)) {
      const s = d.seances[id];
      if (!/^[A-Z]-\d{3}$/.test(id)) { err.push(`séance inconnue : ${id.slice(0, 20)}`); continue; }
      if (!objet(s)) { err.push(`séance ${id} illisible`); continue; }
      if (!dateValide(s.date)) err.push(`séance ${id} : date illisible`);
      if (typeof s.pct !== 'number' || !(s.pct >= 0 && s.pct <= 100)) err.push(`séance ${id} : score illisible`);
      if (s.fois !== undefined && !entier(s.fois)) err.push(`séance ${id} : nombre de passages illisible`);
      if (s.valideLe !== undefined && !dateValide(s.valideLe)) err.push(`séance ${id} : date de validation illisible`);
      if (s.revuLe !== undefined && !dateValide(s.revuLe)) err.push(`séance ${id} : date de maîtrise illisible`);
      if (s.v === 2 && !(objet(s.dernier) && typeof s.dernier.verdict === 'string' && Array.isArray(s.tentatives))) err.push(`séance ${id} : tentatives illisibles`);
    }
  }
  if (d.journal !== undefined && !(Array.isArray(d.journal) && d.journal.length <= JOURNAL_MAX && d.journal.every(entreeJournalValide))) err.push('journal des révisions illisible');
  if (d.lettres !== undefined && !(objet(d.lettres) && Object.keys(d.lettres).length <= 60 && Object.entries(d.lettres).every(([l, x]) => chaine(l, 4) && objet(x) && entier(x.ok) && entier(x.ko) && (x.dernierKo === undefined || dateValide(x.dernierKo))))) err.push('entraînement des lettres illisible');
  if (!objet(d.cartes)) err.push('cartes illisibles');
  else {
    const cles = Object.keys(d.cartes);
    if (cles.length > 50000) err.push('trop de cartes');
    for (const k of cles.slice(0, 50000)) {
      const c = d.cartes[k];
      if (k.length > 200 || !objet(c)) { err.push('carte illisible'); break; }
      if (!entier(c.box, 1, 7)) { err.push(`carte ${k} : boîte ${JSON.stringify(c.box)} impossible`); break; }
      if (c.due !== undefined && c.due !== null && !dateValide(c.due)) { err.push(`carte ${k} : date illisible`); break; }
      if ((c.ok !== undefined && !entier(c.ok)) || (c.ko !== undefined && !entier(c.ko))) { err.push(`carte ${k} : compteurs illisibles`); break; }
    }
  }
  const liste = (nom, x, ok, libelle) => { if (x !== undefined && (!Array.isArray(x) || x.length > 100000 || !x.every(ok))) err.push(libelle); };
  liste('enAttente', d.enAttente, (m) => typeof m === 'string' && m.length <= 200, 'mots en attente illisibles');
  liste('jours', d.jours, dateValide, 'jours d’étude illisibles');
  const compteurs = (x, libelle) => { if (x !== undefined && (!objet(x) || !Object.values(x).every((n) => entier(n)))) err.push(libelle); };
  compteurs(d.erreurs, 'erreurs illisibles');
  compteurs(d.introduits, 'compteur de mots nouveaux illisible');
  // Épreuves : format réel écrit par lancerEpreuve ({ date, dernier: { date, verdict }, passations, … })
  // et ancien format plat ({ date, verdict }) acceptés ; sans cela, toute sauvegarde exportée après
  // l'épreuve était refusée au réimport (revérification A1).
  const unePassation = (x) => objet(x) && dateValide(x.date) && chaine(x.verdict, 40) && !!x.verdict;
  if (d.epreuves !== undefined && (!objet(d.epreuves) || !clesSaines(d.epreuves) || !Object.values(d.epreuves).every((t) => objet(t) && dateValide(t.date)
    && (chaine(t.verdict, 40) && !!t.verdict || unePassation(t.dernier))
    && (t.passations === undefined || (Array.isArray(t.passations) && t.passations.length <= 100 && t.passations.every(unePassation)))
    && ['premierValide', 'dernierValide'].every((k) => t[k] === undefined || t[k] === null || dateValide(t[k]))))) err.push('résultats d’épreuves illisibles');
  if (d.tests !== undefined && (!objet(d.tests) || !clesSaines(d.tests) || !Object.values(d.tests).every((t) => objet(t) && typeof t.pct === 'number' && t.pct >= 0 && t.pct <= 100 && dateValide(t.date)
    && (t.meilleur === undefined || (typeof t.meilleur === 'number' && t.meilleur >= 0 && t.meilleur <= 100))
    && (t.parType === undefined || (objet(t.parType) && Object.values(t.parType).every((v) => objet(v) && entier(v.justes) && entier(v.total))))
    && ['reussiLe', 'definitifLe'].every((k) => t[k] === undefined || t[k] === null || dateValide(t[k]))))) err.push('résultats de tests illisibles');
  if (d.competences !== undefined && (!objet(d.competences) || !clesSaines(d.competences) || !Object.values(d.competences).every((c) => objet(c) && entier(c.ko) && entier(c.ok)
    && Array.isArray(c.items) && c.items.length <= 10000 && c.items.every((i) => chaine(i))
    && (c.libelle === undefined || chaine(c.libelle, 300)) && (c.seance === undefined || /^[A-Z]-\d{3}$/.test(c.seance))
    && ['dernierKo', 'dernierOk'].every((k) => c[k] === undefined || dateValide(c[k]))))) err.push('compétences illisibles');
  if (d.historique !== undefined && (!objet(d.historique) || !Object.values(d.historique).every((x) => objet(x) && dateValide(x.p) && dateValide(x.d) && entier(x.n)))) err.push('historique des réponses illisible');
  if (d.revues !== undefined && (!objet(d.revues) || !Object.entries(d.revues).every(([k, n]) => dateValide(k) && entier(n)))) err.push('compteur de révisions illisible');
  if (d.choixDelais !== undefined && d.choixDelais !== null && !(objet(d.choixDelais) && ['essai', 'valides'].includes(d.choixDelais.choix) && dateValide(d.choixDelais.date))) err.push('choix des délais illisible');
  if (d.reglages?.delais !== undefined && !['essai', 'valides'].includes(d.reglages.delais)) err.push('modèle de délais inconnu');
  if (d.raisons !== undefined) {
    const uneRaison = (x) => objet(x) && dateValide(x.le) && (x.n === undefined || entier(x.n, 1)) && Object.keys(x).every((k) => ['le', 'src', 'n', 'seance', 'diff', 'auto'].includes(k));
    const ok = objet(d.raisons) && Object.values(d.raisons).every((v) => objet(v) && (typeof v.mod === 'string'
      ? MODALITES.includes(v.mod) && dateValide(v.le)
      : Object.entries(v).every(([m, x]) => MODALITES.includes(m) && uneRaison(x))));
    if (!ok) err.push('raisons des difficultés illisibles');
  }
  if (d.ecoutes !== undefined && (!objet(d.ecoutes) || !clesSaines(d.ecoutes) || !Object.values(d.ecoutes).every((x) => objet(x) && chaine(x.audio) && /^[A-Z]-\d{3}$/.test(x.seance || '')
    && (x.date === undefined || dateValide(x.date)) && (x.raison === undefined || chaine(x.raison, 40))))) err.push('écoutes à vérifier illisibles');
  // Tentatives en cours et compteurs : formes minimales, pour qu'une reprise ne plante pas l'écran.
  const uneTentative = (x) => x === undefined || x === null || (objet(x) && chaine(x.id, 40) && !!x.id
    && (x.vus === undefined || (Array.isArray(x.vus) && x.vus.every((i) => chaine(i))))
    && (x.reponses === undefined || objet(x.reponses)) && (x.date === undefined || dateValide(x.date)));
  if (!uneTentative(d.enCours) || !uneTentative(d.enCoursEpreuve)) err.push('tentative en cours illisible');
  if (d.meilleureSerie !== undefined && !entier(d.meilleureSerie)) err.push('meilleure série illisible');
  if (d.migreLe !== undefined && d.migreLe !== null && !dateValide(d.migreLe)) err.push('date de migration illisible');
  for (const k of ['cartes', 'erreurs', 'introduits', 'raisons', 'historique']) if (d[k] !== undefined && !clesSaines(d[k])) err.push(`clés illisibles (${k})`);
  for (const k of ['dernierExport', 'rappelExport']) if (d[k] !== undefined && d[k] !== null && !dateValide(d[k])) err.push(`date « ${k} » illisible`);
  const jours = Array.isArray(d.jours) ? [...d.jours].sort() : [];
  return { ok: !err.length, erreurs: err, resume: { pseudo: d.profil?.pseudo ?? null, ...compterSeances(objet(d.seances) ? d.seances : {}, connues), cartes: objet(d.cartes) ? Object.keys(d.cartes).length : 0, jours: jours.length, dernier: jours.at(-1) ?? null } };
}
// ---- Calendrier ----
// Jour de la semaine d'une date AAAA-MM-JJ : 0 dimanche, 1 lundi … 6 samedi (comme Date.getDay).
export const jourSemaine = (date) => { const [a, m, j] = date.split('-').map(Number); return new Date(a, m - 1, j).getDay(); };
// Lundi de la semaine d'une date.
export const lundi = (date) => ajouterJours(date, -((jourSemaine(date) + 6) % 7));
// Jours d'étude par défaut pour un nombre de jours par semaine : à partir du lundi.
export const joursParDefaut = (n) => [1, 2, 3, 4, 5, 6, 0].slice(0, Math.max(1, Math.min(7, n)));
// Répartit n séances (indices 0 à n-1) sur les jours d'étude choisis, à partir de « depuis ».
// Une séance dure 30 min : à 15 min par jour, elle s'étale sur deux jours ; à 60 min, deux séances par jour.
// Renvoie [{ date, seances: [indices] }], un élément par jour d'étude.
export function planifier(n, jours, depuis, minParJour) {
  const plan = [], cap = minParJour / 30;
  const joursOk = Array.isArray(jours) ? [...new Set(jours.filter((j) => entier(j, 0, 6)))] : [];
  if (!(n > 0) || !joursOk.length || !(cap > 0) || !Number.isFinite(cap) || !dateValide(depuis)) return plan;
  jours = joursOk;
  let pos = 0, date = depuis, garde = 0;
  while (pos < n - 1e-9 && garde++ < 36600) { // borne : jamais de boucle infinie, quelles que soient les données
    if (jours.includes(jourSemaine(date))) {
      const fin = Math.min(n, pos + cap), seances = [];
      for (let i = Math.floor(pos + 1e-9); i < fin - 1e-9; i++) seances.push(i);
      plan.push({ date, seances });
      pos = fin;
    }
    date = ajouterJours(date, 1);
  }
  return plan;
}
// Date de fin prévue : dernier jour du calendrier.
export function dateFin(restantes, minParJour, jours, depuis) {
  const plan = restantes > 0 ? planifier(restantes, jours, depuis, minParJour) : [];
  return plan.at(-1)?.date || (dateValide(depuis) ? depuis : aujourdhui());
}
// Série : nombre de jours d'étude d'affilée, en comptant seulement les jours choisis.
// Les jours de repos ne la cassent pas. Un jour choisi manqué est pardonné si l'on a étudié
// un jour de repos de la même semaine (rattrapage) ; dans la semaine en cours, les jours de repos
// encore à venir (aujourd'hui compris) comptent comme rattrapages possibles. Aujourd'hui ne la casse pas.
export function serie(etudies, date, jours) {
  const fait = new Set(etudies);
  if (!fait.size || !jours.length) return 0;
  const premier = [...fait].sort()[0];
  const bilanSemaine = new Map(); // lundi → rattrapages encore disponibles
  const rattrapages = (d) => {
    const l = lundi(d);
    if (!bilanSemaine.has(l)) {
      let r = 0;
      for (let k = 0; k < 7; k++) {
        const x = ajouterJours(l, k);
        if (x > date) { if (!jours.includes(jourSemaine(x))) r++; continue; } // semaine en cours : repos à venir
        const prevu = jours.includes(jourSemaine(x));
        if (!prevu && (fait.has(x) || (x === date && l === lundi(date)))) r++;
        if (prevu && !fait.has(x) && x < date) r--;
      }
      bilanSemaine.set(l, r);
    }
    return bilanSemaine.get(l);
  };
  let n = 0;
  for (let d = date; d >= premier; d = ajouterJours(d, -1)) {
    if (fait.has(d)) n++;
    else if (jours.includes(jourSemaine(d)) && d < date && rattrapages(d) < 0) break;
  }
  return n;
}

// ---- Translittération (approximative, pour aider la lecture) ----
const CONSONNES = {
  'ء': 'ʾ', 'أ': 'ʾ', 'إ': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j',
  'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'ṣ',
  'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l',
  'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ة': 't',
};
const VOYELLES = { 'َ': 'a', 'ِ': 'i', 'ُ': 'u', 'ً': 'an', 'ٍ': 'in', 'ٌ': 'un', 'ْ': '' };
const SHADDA = 'ّ', ALIF_SUSCRIT = 'ٰ';
const PONCT = { '؟': '?', '،': ',', '.': '.', '!': '!' };
const estMarque = (c) => c in VOYELLES || c === SHADDA || c === ALIF_SUSCRIT;

function translitMot(mot) {
  const s = []; // segments : { c: consonne } ou { v: voyelle }
  const chars = [...mot];
  const dernier = () => s[s.length - 1];
  chars.forEach((ch, i) => {
    const suivant = chars[i + 1];
    if (ch in PONCT) { s.push({ v: PONCT[ch] }); return; }
    if (ch in VOYELLES) { s.push({ v: VOYELLES[ch] }); return; }
    if (ch === ALIF_SUSCRIT) { if (dernier()?.v === 'a') dernier().v = 'ā'; else s.push({ v: 'ā' }); return; }
    if (ch === SHADDA) {
      const k = s.map((x) => !!x.c).lastIndexOf(true);
      if (k >= 0) s.splice(k + 1, 0, { c: s[k].c });
      return;
    }
    if (ch === 'ا' || ch === 'ى' || ch === 'آ') {
      if (ch === 'آ') { s.push({ c: 'ʾ' }, { v: 'ā' }); return; }
      if (i === 0) { if (chars[2] === 'ْ') s.push({ v: 'i' }); return; } // alif initial : muet, ou « i » devant une consonne sans voyelle (ithnāni, ismun)
      const d = dernier();
      if (d?.v === 'an') return; // alif du tanwin -an
      if (d?.v === 'a') d.v = 'ā'; else s.push({ v: 'ā' });
      return;
    }
    if ((ch === 'و' || ch === 'ي') && !(suivant && estMarque(suivant))) {
      const d = dernier(), longue = ch === 'و' ? 'u' : 'i';
      if (d?.v === longue) { d.v = longue === 'u' ? 'ū' : 'ī'; return; }
    }
    if (ch === 'ة' && !(suivant && estMarque(suivant))) { s.push({ c: 'h' }); return; }
    if (ch in CONSONNES) s.push({ c: CONSONNES[ch] });
  });
  if (s[0]?.c === 'ʾ') s.shift(); // hamza initiale : non notée, comme d'usage
  return s.map((x) => x.c ?? x.v).join('');
}
// Nom de Dieu : écrit sans alif suscrit, il se lit avec un ā long (allāhi, lillāhi, wallāhu, billāhi).
const ALLAH = /^(?:([\u0648\u0641\u0628\u0643])([\u064E\u0650]))?\u0627\u0644\u0644[\u0651\u064E\u0670]*\u0647([\u064B-\u0652\u0645؟،.!]*)$/;
const LILLAH = /^\u0644\u0650\u0644[\u0651\u064E\u0670]*\u0647([\u064B-\u0652\u0645؟،.!]*)$/;
const finDe = (reste) => translitMot('\u0647' + reste).slice(1); // voyelle finale, « -umma », ponctuation
// Article : lettre solaire (chadda juste après l'article) = le lām s'assimile, ash-shamsu ; sinon al-qamaru
function article(m) {
  const solaire = /^ال([\u0621-\u064A])([\u064B-\u0650]?)\u0651/.exec(m);
  if (solaire) return 'a' + translitMot(solaire[1]) + '-' + translitMot(solaire[1] + solaire[2] + m.slice(solaire[0].length));
  if (m.startsWith('ال') && m.length > 2) return 'al-' + translitMot(m.slice(2));
  return translitMot(m);
}
export function translitterer(texte) {
  // Après un mot prononcé sans pause, le a de l'article tombe (liaison) : hali d-darsu, mina l-hindi, raḥmatu llāhi.
  return texte.split(/\s+/).filter(Boolean).map((m, i, mots) => {
    const lie = i > 0 && /[\u0621-\u0652\u0670]$/.test(mots[i - 1]); // mot arabe juste avant (pas une ponctuation ni une flèche)
    if (!/[\u0621-\u064A]/.test(m)) return m.replace(/؟/g, '?').replace(/،/g, ','); // flèche, tiret, ponctuation seule : gardés
    const nom = ALLAH.exec(m), li = LILLAH.exec(m);
    if (nom) return (nom[1] ? CONSONNES[nom[1]] + VOYELLES[nom[2]] + 'llāh' : lie ? 'llāh' : 'allāh') + finDe(nom[3]);
    if (li) return 'lillāh' + finDe(li[1]);
    // وَ, فَ, بِ, كَ collés à l'article : le a de l'article tombe, wa-l-masjidu, wa-sh-shamsu
    const pre = /^([\u0648\u0641\u0628\u0643])([\u064E\u0650])(ال.+)$/.exec(m);
    if (pre) return CONSONNES[pre[1]] + VOYELLES[pre[2]] + '-' + article(pre[3]).slice(1);
    return lie && m.startsWith('ال') ? article(m).slice(1) : article(m);
  }).join(' ').replace(/ ([?,.!])/g, '$1');
}
// V16 : la translittération affichée sous l'énoncé ne doit pas donner la réponse (question « comment se lit… ? »).
const latin = (t) => String(t).toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
export function translitTrahit(item) {
  if (!item?.ar || !Array.isArray(item.choix) || typeof item.rep !== 'number') return false;
  const rep = item.choix[item.rep];
  if (/[\u0621-\u064A]/.test(rep) || latin(rep).length < 2) return false;
  return latin(translitterer(item.ar)).includes(latin(rep));
}

// ---- Agenda : fichier .ics pour l'agenda du téléphone ----
// Un rendez-vous répété chaque semaine sur les jours d'étude, à l'heure choisie, avec une alarme :
// c'est l'agenda du téléphone (iPhone ou Android) qui sonne, sans serveur. Heure « flottante » (sans fuseau) :
// l'agenda la lit à l'heure locale, même après un changement d'heure.
const JOURS_ICS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const echapperIcs = (t) => t.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\r?\n/g, '\\n');
// Lignes de plus de 75 octets : repliées (norme iCalendar), sans couper un caractère.
function replier(ligne) {
  const enc = new TextEncoder(), morceaux = [];
  let cur = '', taille = 0;
  for (const ch of ligne) {
    const n = enc.encode(ch).length;
    if (taille + n > (morceaux.length ? 74 : 75)) { morceaux.push(cur); cur = ''; taille = 0; }
    cur += ch; taille += n;
  }
  morceaux.push(cur);
  return morceaux.join('\r\n ');
}
export function premierJourEtude(jours, debut) {
  let d = debut;
  for (let i = 0; i < 7 && !jours.includes(jourSemaine(d)); i++) d = ajouterJours(d, 1);
  return d;
}
export function agendaIcs({ jours, heure, duree, avance, titre, debut, maintenant = new Date() }) {
  const [hh, mm] = heure.split(':');
  const date = premierJourEtude(jours, debut).replaceAll('-', '');
  const stamp = maintenant.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const byday = [...jours].sort().map((j) => JOURS_ICS[j]).join(',');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MADINA//Mon arabe de Medine//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', 'UID:seance-arabe@madina.app', `DTSTAMP:${stamp}`, `DTSTART:${date}T${hh}${mm}00`, `DURATION:PT${duree}M`,
    `RRULE:FREQ=WEEKLY;BYDAY=${byday}`, `SUMMARY:${echapperIcs(titre)}`,
    `DESCRIPTION:${echapperIcs(`Séance d'arabe de ${duree} minutes. Ouvrez MADINA.`)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${echapperIcs(titre)}`, `TRIGGER:-PT${avance}M`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].map(replier).join('\r\n') + '\r\n';
}
// Même rendez-vous, à ouvrir dans Google Agenda (lien de création ; l'utilisateur l'enregistre lui-même).
export function lienGoogleAgenda({ jours, heure, duree, titre, debut }) {
  const [hh, mm] = heure.split(':').map(Number);
  const d = premierJourEtude(jours, debut).replaceAll('-', '');
  const p = (n) => String(n).padStart(2, '0'), finMin = hh * 60 + mm + duree;
  const fin = finMin < 1440 ? `${d}T${p(Math.floor(finMin / 60))}${p(finMin % 60)}00` : `${d}T235900`;
  const q = new URLSearchParams({ action: 'TEMPLATE', text: titre, dates: `${d}T${p(hh)}${p(mm)}00/${fin}`,
    recur: `RRULE:FREQ=WEEKLY;BYDAY=${[...jours].sort().map((j) => JOURS_ICS[j]).join(',')}`,
    details: `Séance d'arabe de ${duree} minutes. Ouvrez MADINA.` });
  return `https://calendar.google.com/calendar/render?${q}`;
}

// ---- Certificat : un fichier PDF d'une page, fait d'une image JPEG (A4 paysage) ----
// PDF écrit à la main (aucune bibliothèque) : catalogue, page, image, dessin de l'image sur toute la page.
export function pdfDepuisJpeg(jpeg, largeurPx, hauteurPx, largeurPt = 842, hauteurPt = 595) {
  const enc = new TextEncoder(), parts = [], decalages = [];
  let taille = 0;
  const ajouter = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); taille += b.length; };
  const objet = (n, corps) => { decalages[n] = taille; ajouter(`${n} 0 obj\n`); for (const c of [].concat(corps)) ajouter(c); ajouter('\nendobj\n'); };
  const dessin = `q ${largeurPt} 0 0 ${hauteurPt} 0 0 cm /Im0 Do Q`;
  ajouter('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  objet(1, '<< /Type /Catalog /Pages 2 0 R >>');
  objet(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objet(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${largeurPt} ${hauteurPt}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  objet(4, [`<< /Type /XObject /Subtype /Image /Width ${largeurPx} /Height ${hauteurPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream']);
  objet(5, `<< /Length ${dessin.length} >>\nstream\n${dessin}\nendstream`);
  const xref = taille;
  ajouter(`xref\n0 6\n0000000000 65535 f \n${decalages.slice(1).map((d) => `${String(d).padStart(10, '0')} 00000 n \n`).join('')}`);
  ajouter(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(taille);
  let k = 0;
  for (const b of parts) { out.set(b, k); k += b.length; }
  return out;
}
// Numéro d'un certificat : stable pour un même nom, château et jour (contrôle simple, pas une signature).
export function numeroCertificat(nom, module, date) {
  let h = 2166136261;
  for (const ch of `${nom}|${module}|${date}`) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return `MAD-${module}-${date.slice(0, 4)}-${h.toString(36).toUpperCase().padStart(7, '0').slice(-7)}`;
}

// ---- Voyelles par paliers (décision du 6 décembre 2026) ----
// Les fichiers restent entièrement vocalisés ; seul l'affichage retire des signes, selon le niveau :
// 0 (alphabet, Tome 1) : tout ; 1 (Tome 2) : sans soukoun ni voyelle devant la lettre longue qui la prolonge ;
// 2 (Tome 3) : seulement les signes de la dernière lettre de chaque mot (cas) ; 3 (Tome 4 et après) : aucun signe.
const SIGNES = /[ً-ْٰ]/;
const LETTRE_AR = /[ء-ؿف-ي]/;
function groupes(texte) { // lettre (ou autre caractère) suivie de ses signes
  const g = [];
  for (const c of texte) if (SIGNES.test(c) && g.length && LETTRE_AR.test(g.at(-1).l)) g.at(-1).s += c; else g.push({ l: c, s: '' });
  return g;
}
function devocMot(mot, palier) {
  const g = groupes(mot);
  const lettres = g.map((x, i) => (LETTRE_AR.test(x.l) ? i : -1)).filter((i) => i >= 0);
  let fin = lettres.at(-1);
  // tanwin de l'accusatif posé avant l'alif final (كِتَابًا) : il fait partie de la fin du mot
  if (fin !== undefined && 'اى'.includes(g[fin].l) && lettres.length > 1 && g[lettres.at(-2)].s.includes('ً')) fin = lettres.at(-2);
  return g.map((x, i) => {
    if (!x.s) return x.l;
    if (palier >= 3) return x.l;
    if (palier === 2) return x.l + (i >= fin ? x.s : '');
    const suivante = g[i + 1]?.l;
    const long = { 'َ': 'اى', 'ُ': 'و', 'ِ': 'ي' };
    // voyelle retirée devant une lettre de prolongation seulement (sans signe) : pas devant و ou ي consonnes (مُوَاطِنٌ، بِيَدِهِ)
    return x.l + [...x.s].filter((c) => c !== 'ْ' && !(long[c] && suivante && long[c].includes(suivante) && !g[i + 1].s)).join('');
  }).join('');
}
export function devocaliser(texte, palier) {
  if (!palier) return texte;
  return texte.split(/(\s+)/).map((m) => devocMot(m, palier)).join('');
}
export const PALIERS = { A: 0, B: 0, C: 1, D: 2, E: 3, F: 3 };

// ---- Correction d'une réponse écrite (dictée, traduction) : cahier du 6 décembre 2026, page 8 ----
// Trois modes, jamais une normalisation unique pour toutes les tâches :
// - 'lettres' (par défaut) : les lettres et leur ordre ; hamza, ى/ي et ة/ه tolérés mais signalés (« presque juste ») ;
// - 'orthographe' (dictée) : hamza, ة/ه, ى/ي et espaces entre les mots comptent ;
// - 'vocalisation' : l'orthographe, plus les signes de chaque lettre (absent ou faux, quel que soit leur ordre Unicode).
// La saisie est d'abord nettoyée : Unicode normalisé, espaces typographiques ramenés à une espace (sans fusionner deux mots),
// marques de sens d'écriture et tatweel retirés. Rend le modèle découpé en morceaux ; ok = false pour chaque lettre à revoir.
const souple = (c) => ({ 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ء': 'ا', 'ؤ': 'و', 'ئ': 'ي', 'ى': 'ي', 'ة': 'ه' }[c] || c);
const HAMZA = 'أإآءؤئ';
// Formes de présentation (claviers anciens, copier-coller) ramenées aux lettres ; ی et ک des claviers persans → ي et ك.
export const nettoyerSaisie = (t) => t.replace(/[ﭐ-﷿ﹰ-﻿]/g, (c) => c.normalize('NFKC')).normalize('NFC')
  .replace(/ی/g, 'ي').replace(/ک/g, 'ك').replace(/[‎‏؜‪-‮⁦-⁩ـ﻿]/g, '')
  .replace(/[   -​  　\t\n\r]+/g, ' ');
// Lettres d'un texte, avec leurs signes (triés : l'ordre Unicode ne compte pas) et le numéro du mot.
function lettresDe(texte) {
  const out = [];
  let mot = 0, dansMot = false;
  for (const x of groupes(texte)) {
    if (LETTRE_AR.test(x.l)) { out.push({ l: x.l, s: [...x.s].sort().join(''), mot }); dansMot = true; } else if (/\s/.test(x.l) && dansMot) { mot++; dansMot = false; }
  }
  return out;
}
function aligner(a, b, egal) { // plus longue sous-suite commune : couples (i, j)
  const T = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = egal(a[i], b[j]) ? 1 + T[i + 1][j + 1] : Math.max(T[i + 1][j], T[i][j + 1]);
  const paires = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (egal(a[i], b[j])) { paires.push([i, j]); i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; }
  return paires;
}
export function comparerLettres(attendu, saisi, mode = 'lettres') {
  const g = groupes(attendu).map((x) => ({ t: x.l + x.s, lettre: LETTRE_AR.test(x.l), ok: true }));
  const idx = g.map((x, i) => (x.lettre ? i : -1)).filter((i) => i >= 0);
  const A = lettresDe(attendu), B = lettresDe(nettoyerSaisie(saisi));
  const strict = mode !== 'lettres';
  const paires = aligner(A, B, (x, y) => souple(x.l) === souple(y.l));
  const remarques = new Set();
  let taMarbuta = false, ecarts = 0, espaces = 0;
  const vus = new Set();
  paires.forEach(([i, j], k) => {
    const a = A[i].l, b = B[j].l;
    if (a !== b) {
      if ('ةه'.includes(a) && 'ةه'.includes(b)) { taMarbuta = true; remarques.add(a === 'ة' ? 'Revoyez les deux points de la dernière lettre : ة (tāʾ marbūṭa), pas ه.' : 'Revoyez la dernière lettre : ه, sans les deux points de ة.'); }
      else if (HAMZA.includes(a) || HAMZA.includes(b)) remarques.add(`Revoyez la hamza : ${a}, pas ${b}.`);
      else remarques.add(a === 'ى' ? 'Revoyez la fin du mot : ى, sans points, pas ي.' : 'Revoyez la fin du mot : ي, avec deux points, pas ى.');
      if (strict) { ecarts++; return; }
    }
    vus.add(i);
    // Deux lettres de mots différents dans le modèle, collées dans la saisie : un espace manque.
    const suiv = paires[k + 1];
    if (suiv && A[suiv[0]].mot !== A[i].mot && B[suiv[1]].mot === B[j].mot) espaces++;
  });
  if (espaces) remarques.add(espaces > 1 ? `${espaces} espaces manquent entre des mots.` : 'Un espace manque entre deux mots.');
  // Vocalisation : signes de chaque lettre retrouvée (une lettre de prolongation sans signe n'est pas évaluée).
  let signes = null;
  if (mode === 'vocalisation') {
    signes = { absents: 0, incorrects: 0 };
    for (const [i, j] of paires) {
      if (!vus.has(i) || A[i].s === B[j].s) continue;
      if (!B[j].s) signes.absents++; else signes.incorrects++;
      vus.delete(i); g[idx[i]].signe = B[j].s ? 'faux' : 'absent';
    }
    if (signes.absents) remarques.add(`${signes.absents} signe${signes.absents > 1 ? 's' : ''} absent${signes.absents > 1 ? 's' : ''} (lettres soulignées).`);
    if (signes.incorrects) remarques.add(`${signes.incorrects} signe${signes.incorrects > 1 ? 's' : ''} faux (lettres soulignées).`);
  }
  idx.forEach((k, n) => { g[k].ok = vus.has(n); });
  const retrouvees = paires.length - (strict ? ecarts : 0);
  const manquantes = A.length - retrouvees, enTrop = B.length - retrouvees;
  const juste = !manquantes && !enTrop && (!strict || !espaces) && (!signes || !(signes.absents + signes.incorrects));
  return { juste, taMarbuta, morceaux: g, manquantes, enTrop, espaces, remarques: [...remarques], signes, mode };
}
// Réponse libre : le modèle et ses variantes admises (même crédit), puis des critères observables (« contient… »).
// verdict : 'juste' | 'incomplet' (critères en partie remplis : messages) | 'a-comparer' (réponse ouverte inconnue : pas de
// verdict automatique) | 'faux'. mode : item.mode, sinon 'orthographe' pour une dictée, 'lettres' ailleurs.
// Mots entiers d'une saisie : ponctuation arabe ou française et espaces multiples séparent ; texte d'origine gardé (brut).
// cle : lettres seules, hamza, ة et ى ramenées à une forme (les critères portent sur le sens ; l'orthographe exacte est
// jugée par le modèle, avec comparerLettres).
const PONCT_MOTS = /[\s،,.؟?!؛;:«»"“”()…—–-]+/;
export const motsDe = (t) => nettoyerSaisie(t).split(PONCT_MOTS).filter((w) => /[ء-ي]/.test(w))
  .map((brut) => ({ brut, cle: [...brut.replace(/[^ء-ي]/g, '')].map(souple).join('') }));
function lcs(a, b) { // longueur de la plus longue sous-suite commune de deux mots
  let p = new Array(b.length + 1).fill(0);
  for (const x of a) { const q = [0]; for (let j = 0; j < b.length; j++) q.push(x === b[j] ? p[j] + 1 : Math.max(p[j + 1], q[j])); p = q; }
  return p[b.length];
}
// Mot saisi presque identique au mot attendu : 'en-trop' (lettres ajoutées), 'manque' (lettres oubliées), 'faute' (une lettre changée).
function presque(attendu, saisi) {
  if (attendu === saisi || attendu.length < 2) return null;
  const c = lcs(attendu, saisi);
  if (c === attendu.length && saisi.length > attendu.length) return 'en-trop';
  if (c === saisi.length && attendu.length - saisi.length <= 2 && saisi.length >= 2) return 'manque';
  if (c >= attendu.length - 1 && Math.abs(attendu.length - saisi.length) <= 1) return 'faute';
  return null;
}
// Une suite de mots attendue, cherchée d'un bloc dans la saisie (mêmes mots, même ordre) : exacte, sinon presque.
function chercherSuite(W, P, libres) {
  for (const exact of [true, false]) {
    for (let i = 0; i + P.length <= W.length; i++) {
      const fenetre = W.slice(i, i + P.length);
      if (fenetre.some((_, k) => !libres.has(i + k))) continue;
      const ecarts = fenetre.map((w, k) => (w.cle === P[k].cle ? null : presque(P[k].cle, w.cle)));
      if (exact ? fenetre.every((w, k) => w.cle === P[k].cle) : fenetre.every((w, k) => w.cle === P[k].cle || ecarts[k]))
        return { debut: i, ecarts: fenetre.map((w, k) => ecarts[k] && { saisi: w.brut, attendu: P[k].brut, sorte: ecarts[k] }).filter(Boolean) };
    }
  }
  return null;
}
const ECARTS = { 'en-trop': 'lettres en trop', manque: 'lettres manquantes', faute: 'une lettre à revoir' };
// Une phrase (au moins deux mots dont un de deux lettres) : l'espace entre les mots fait partie de la réponse.
const estPhrase = (m) => { const w = motsDe(m); return w.length > 1 && w.some((x) => x.cle.length > 1); };
export function jugerLibre(item, saisi) {
  const mode = item.mode || (item.audio ? 'orthographe' : 'lettres');
  const modeles = [item.modele, ...(item.variantes || [])];
  const essais = modeles.map((m) => ({ m, r: comparerLettres(m, saisi, mode) }));
  const bon = essais.find((e) => e.r.juste && !(e.r.espaces && estPhrase(e.m)));
  if (bon) return { verdict: 'juste', mode, modele: bon.m, r: bon.r, messages: [], admise: bon.m !== item.modele }; // admise : juste avec une variante (P-09)
  const proche = essais.reduce((a, e) => (e.r.manquantes + e.r.enTrop < a.r.manquantes + a.r.enTrop ? e : a));
  const base = { mode, modele: proche.m, r: proche.r };
  if (item.criteres?.length) {
    // Critères : chacun est une suite de mots entiers, dans l'ordre (jamais une simple présence de fragments) ;
    // les critères eux-mêmes peuvent venir dans un autre ordre (deux phrases intactes, cahier T04).
    const W = motsDe(saisi), libres = new Set(W.map((_, i) => i));
    const etat = item.criteres.map((c) => {
      for (const alt of c.contient) {
        const P = motsDe(alt), t = chercherSuite(W, P, libres);
        if (t) { P.forEach((_, k) => libres.delete(t.debut + k)); return t; }
      }
      return null;
    });
    const permis = new Set(modeles.flatMap((m) => motsDe(m).map((w) => w.cle)));
    const enPlus = [...libres].filter((i) => !permis.has(W[i].cle)).map((i) => W[i].brut);
    const ecarts = etat.flatMap((t) => t?.ecarts || []);
    const dits = item.criteres.map((c, k) => (etat[k] ? (etat[k].ecarts.length ? null : c.ok) : c.manque)).filter(Boolean);
    if (ecarts.length) {
      return { ...base, verdict: 'a-corriger', messages: [...dits, ...ecarts.map((e) => `« ${e.saisi} » : ${ECARTS[e.sorte]} (attendu : ${e.attendu}).`)] };
    }
    if (etat.every(Boolean) && enPlus.length) {
      return { ...base, verdict: 'a-comparer', messages: [...dits, `Une partie n’est pas demandée : « ${enPlus.join(' ')} ». Comparez avec le modèle.`] };
    }
    if (etat.every(Boolean)) return { ...base, verdict: 'juste', messages: dits, variante: true };
    if (etat.some(Boolean)) return { ...base, verdict: 'incomplet', messages: dits };
  }
  return { ...base, verdict: item.ouvert ? 'a-comparer' : 'faux', messages: [] };
}

// Généralisation V4 : façon de faire une séance. fractionne = 15 min (trois temps, reprise automatique) ;
// standard = 30 min (un arrêt naturel) ; approfondi = 45 min (exercices supplémentaires) ; libre = sans repère de temps.
export const PARCOURS = ['fractionne', 'standard', 'approfondi', 'libre'];
export function parcoursDe(reglages = {}) {
  if (PARCOURS.includes(reglages.parcours)) return reglages.parcours;
  const m = Number(reglages.minParJour) || 30;
  return m <= 15 ? 'fractionne' : m >= 45 ? 'approfondi' : 'standard';
}
// Point d'arrêt après un volet : 'conseille' (message et bouton), 'possible' (bouton discret) ou null.
// jours : 2 pour une séance faite en deux jours (MAD-002) : après les exemples corrigés, fin du jour 1 ('jour').
export function arretApres(parcours, etape, aExemples, jours = 1) {
  if (etape !== 'comprendre' && etape !== 'exemples') return null;
  if (jours === 2 && etape === 'exemples') return 'jour';
  if (parcours === 'fractionne') return 'conseille';
  if (parcours === 'libre') return 'possible';
  const naturel = aExemples ? 'exemples' : 'comprendre';
  return etape === naturel ? 'conseille' : 'possible';
}
export const minutesMesurees = (durees) => (durees && Object.keys(durees).length ? Math.round(Object.values(durees).reduce((a, b) => a + b, 0) / 60) : null);
export function texteDuree(estimee, secondesMesurees) {
  const e = estimee < 1 ? 'moins d’une minute (estimation)' : `environ ${Math.round(estimee)} min (estimation)`;
  return secondesMesurees ? `${e} · ${Math.round(secondesMesurees / 60)} min mesurées` : e;
}
// Pistes d'une fiche de lettre (MAD-013, décision du 17 décembre 2026) : mêmes textes, même ordre que pistes_lettre()
// de scripts/sons.py (après le nom). positions : les 7 positions (brèves a, ou, i ; longues ; soukoun) ; plus : tanwīn et chadda.
// ا et ء : cas adaptés (l'alif ne porte pas de voyelle ; la hamza longue s'écrit آ أُو إِي). Chaque piste : [clé, titre, textes].
export function pistesLettre(l) {
  if (l === 'ا') return { positions: [['longues', 'Il allonge le son a', ['بَا', 'تَا', 'سَا']]], plus: [] };
  if (l === 'ء') return { positions: [['breves', 'Brèves, sur un support (a, ou, i)', ['أَ', 'أُ', 'إِ']], ['longues', 'Longues (ā, ū, ī)', ['آ', 'أُو', 'إِي']], ['soukoun', 'Soukoun', ['بَأْ']]], plus: [] };
  return {
    positions: [['breves', 'Brèves (a, ou, i)', ['َ', 'ُ', 'ِ'].map((v) => l + v)], ['longues', 'Longues (ā, ū, ī)', [`${l}َا`, `${l}ُو`, `${l}ِي`]], ['soukoun', 'Soukoun', [`أَ${l}ْ`]]],
    plus: [],
  };
}

// État de protection de la progression (P-05, MAD-015) : ce que l'élève doit savoir en 10 secondes, et quoi faire.
// persistee : résultat de navigator.storage.persisted() ; installee : ouverte depuis l'écran d'accueil ; ios : iPhone/iPad.
export function etatProtection({ persistee = false, installee = false, ios = false, dernierExport = null, aujourdhui }) {
  const niveau = persistee ? 'protegee' : ios && !installee ? 'risque' : 'fragile';
  const titre = {
    protegee: 'Progression protégée sur cet appareil : le navigateur s’est engagé à ne pas l’effacer de lui-même.',
    risque: 'Progression à risque : sur iPhone et iPad, Safari peut effacer les données d’un site resté 7 jours sans être ouvert.',
    fragile: 'Progression non garantie : le navigateur peut l’effacer s’il manque de place ou si l’on vide ses données.',
  }[niveau];
  const conseils = [];
  if (!installee && niveau !== 'protegee') conseils.push(ios ? 'Ajoutez MADINA à l’écran d’accueil : bouton Partager, puis « Sur l’écran d’accueil ».' : 'Installez l’application (menu du navigateur, « Installer » ou « Ajouter à l’écran d’accueil »).');
  const age = dernierExport ? ecartJours(dernierExport, aujourdhui) : null;
  if (age === null) conseils.push('Exportez votre progression : aucun fichier de sauvegarde pour l’instant.');
  else if (age > 14) conseils.push(`Exportez votre progression : dernier export il y a ${age} jours.`);
  return { niveau, titre, conseils };
}

// ---------- Journal des révisions (P-02, MAD-015) ----------
// Une entrée par réponse notée (révision ou exercice) : [horodatage ms, mot, note, boîte avant, boîte après, modalité, latence en ds].
// note : 0 à 3 (boutons), -1 = erreur d'exercice. Boîte 0 = pas de carte. Append-only, borné : au-delà de JOURNAL_MAX,
// les plus anciennes sortent et ne restent que dans le résumé (nombre, justes, depuis). Aucune donnée personnelle.
export const JOURNAL_MAX = 5000;
const entreeJournalValide = (e) => Array.isArray(e) && e.length === 7 && entier(e[0], 0, 1e14) && chaine(e[1], 200) && entier(e[2], -1, 3)
  && entier(e[3], 0, 6) && entier(e[4], 0, 6) && (e[5] === null || MODALITES.includes(e[5])) && (e[6] === null || entier(e[6], 0, 1e6));
export function entreeJournal({ t, mot, note, avant, apres, mod = null, latence = null }) {
  return [t, mot, note === false ? -1 : note === true ? 2 : note, avant?.box || 0, apres?.box || 0, MODALITES.includes(mod) ? mod : null,
    Number.isFinite(latence) && latence >= 0 ? Math.min(1e6, Math.round(latence / 100)) : null];
}
export function ajouterJournal(journal = [], entree, resume = null, max = JOURNAL_MAX) {
  const j = [...journal, entree];
  if (j.length <= max) return { journal: j, resume };
  const sortis = j.splice(0, j.length - max), r = { n: 0, justes: 0, depuis: null, ...(resume || {}) };
  for (const e of sortis) { r.n++; if (e[2] > 0) r.justes++; r.depuis ||= aujourdhui(new Date(e[0])); }
  return { journal: j, resume: r };
}
// Deux onglets : union des deux journaux, sans doublon, dans l'ordre du temps, bornée.
export function fusionJournal(a = [], b = [], max = JOURNAL_MAX) {
  const vu = new Map();
  for (const e of [...a, ...b]) vu.set(`${e[0]}|${e[1]}|${e[2]}`, e);
  return [...vu.values()].sort((x, y) => x[0] - y[0]).slice(-max);
}
// ---------- Statistiques sobres (P-13, MAD-015) ----------
// Complète l'écran Progrès (régularité et cartes dues y sont déjà) : mots les plus oubliés et réussite par compétence.
// MAD-018 : seules les cartes entrent dans la réussite (les exercices n'inscrivent que leurs erreurs, note -1 : un pourcentage
// qui les compterait serait faux) ; les oublis sont ceux des 30 derniers jours, pas ceux de toute la vie du profil.
export function statsJournal(journal = [], maintenant = Date.now()) {
  const oublis = new Map(), parMod = {};
  let total = 0;
  for (const [t, mot, note, , , mod] of journal) {
    if (note <= 0 && maintenant - t < 30 * 86400000) oublis.set(mot, (oublis.get(mot) || 0) + 1);
    if (note < 0) continue;
    total++;
    const k = mod || 'autre'; (parMod[k] ||= { n: 0, justes: 0 }).n++; if (note > 0) parMod[k].justes++;
  }
  return { total, oublies: [...oublis].sort((x, y) => y[1] - x[1]).slice(0, 8), parMod };
}

// ---------- Export Anki (P-11, MAD-015) ----------
// TSV avec en-têtes de fichier Anki (séparateur, colonnes) ; un mot par ligne : arabe voyellé, sens, exemple. Pas de son : le fichier ne peut pas le contenir.
// Aucun champ personnel. Tabulations et retours à la ligne d'un champ remplacés par une espace.
export function exportAnki(lignes) {
  const champ = (x) => String(x ?? '').replace(/[\t\r\n]+/g, ' ').trim();
  return ['#separator:tab', '#html:false', '#columns:Arabe\tSens\tExemple', '#tags:madina',
    ...lignes.map((l) => [l.ar, l.fr, l.exemple].map(champ).join('\t'))].join('\n') + '\n';
}

// ---------- Entraînement des lettres (P-06, MAD-015) ----------
// Tirage pondéré : une lettre ratée aujourd'hui pèse 5 fois plus, un retard d'erreurs anciennes jusqu'à 3 de plus.
export function poidsLettre(s = {}, auj) {
  return 1 + (s.dernierKo === auj ? 4 : 0) + Math.min(3, Math.max(0, (s.ko || 0) - Math.floor((s.ok || 0) / 2)));
}
export function tirerLettre(lettres, stats = {}, auj, alea = Math.random, eviter = null) {
  const c = lettres.filter((l) => l !== eviter), w = c.map((l) => poidsLettre(stats[l], auj));
  let x = alea() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < c.length; i++) if ((x -= w[i]) < 0) return c[i];
  return c.at(-1);
}
// Première réponse seulement : juste ou fausse, la lettre garde ses compteurs et la date de sa dernière erreur.
export function noterLettre(s = {}, juste, auj) {
  const r = { ok: (s.ok || 0) + (juste ? 1 : 0), ko: (s.ko || 0) + (juste ? 0 : 1) };
  const d = juste ? s.dernierKo : auj;
  return d ? { ...r, dernierKo: d } : r;
}

// ---------- Ordre des mots : variantes admises (P-09, MAD-015) ----------
// item.mots : l'ordre du modèle ; item.variantes : autres ordres justes (mêmes mots). admise : juste avec une variante.
export function jugerOrdre(item, choisis) {
  const t = choisis.join(' ');
  if (t === item.mots.join(' ')) return { juste: true, admise: false };
  return { juste: (item.variantes || []).some((v) => v.join(' ') === t), admise: true };
}

// P-03 / lot 4.3 (MAD-015) : intercalage. Au moins 1 item sur 5 (20 %, contrôle ≥ 15 %) reprend une notion déjà vue.
// Les items marqués ancien dans la séance comptent ; le complément vient d'anciens (séances déjà faites du même module),
// répartis à intervalle régulier, jamais en premier (on commence par la nouveauté de la séance).
// Du plus guidé au plus autonome (MAD-017) : deux choix, plusieurs choix, compléter, remettre en ordre, écrire guidé, écrire seul.
const NIVEAUX = { rapide: 0, vf: 1, ecoute: 1, qcm: 2, relier: 3, tri: 3, completer: 4, ordre: 5, erreur: 5, ecrire: 6, libre: 7, oral: 7, redaction: 8 };
export const duPlusGuide = (items) => [...items].sort((a, b) => NIVEAUX[a.forme] - NIVEAUX[b.forme]);
// Nouvel essai aidé après une erreur (MAD-017) : deux choix au lieu de plusieurs, ou le début de la réponse.
// null : pas d'aide utile (relier et ranger se corrigent déjà en chemin).
export function aider(item) {
  if (item.forme === 'relier' || item.forme === 'tri') return null;
  if (item.choix?.length > 2) {
    const garde = [item.rep, item.choix.findIndex((_, i) => i !== item.rep)].sort((a, b) => a - b);
    return { ...item, choix: garde.map((i) => item.choix[i]), rep: garde.indexOf(item.rep) };
  }
  if (item.forme === 'ordre') return { ...item, _debut: item.mots[0] };
  if (item.forme === 'ecrire') return { ...item, _debut: item.rep.match(/^.[\u064B-\u0652\u0670]*/u)[0] };
  return { ...item };
}
export function entrelacer(items, anciens) {
  const deja = items.filter((x) => x.ancien).length;
  const n = Math.min(anciens.length, Math.max(0, Math.ceil((items.length - deja) / 4) - deja));
  if (!n) return items;
  const out = [...items], pas = (items.length + 1) / (n + 1);
  anciens = duPlusGuide(anciens.slice(0, n));
  for (let k = n; k >= 1; k--) out.splice(Math.round(k * pas), 0, anciens[k - 1]);
  return out;
}

// ---- Leçon : une idée par écran (MAD-016) ----
// n éléments en paquets de « max » au plus, de tailles voisines (13 par 4 → 4, 3, 3, 3 : jamais un écran avec un seul reste).
export function parPaquets(liste, max) {
  const n = Math.ceil(liste.length / max), r = [];
  for (let i = 0, k = 0; k < n; k++) r.push(liste.slice(i, i += Math.ceil((liste.length - i) / (n - k))));
  return r;
}
// Regroupe les blocs d'une leçon en écrans { bloc (premier bloc), blocs, partie, verif } : un titre reste avec ce qui le suit,
// un texte garde son premier exemple s'ils tiennent, une vérification est toujours seule. paires : phrases d'un texte ou d'un
// dialogue, deux par écran (question et réponse).
// shortcut: hauteurs estimées en pixels pour un écran de 375 × 667 ; à mesurer dans la page si un écran déborde souvent.
const HAUTEUR_ECRAN = 470;
const hauteurBloc = (b) => {
  const lignes = Math.ceil((b.fr || '').length / 36) * 27;
  return { titre: 60, texte: 16 + lignes, exemple: 150 + lignes + (b.img ? 100 : 0), decomposition: 270 }[b.t] ?? HAUTEUR_ECRAN;
};
export function ecransLecon(contenu, paires = false) {
  const ecrans = [];
  let partie = 1, courant = null, h = 0;
  contenu.forEach((b, i) => {
    if (b.t === 'verif') { ecrans.push({ bloc: i, blocs: [i], partie, verif: true }); partie++; courant = null; return; }
    const types = courant?.blocs.map((k) => contenu[k].t) || [], seulTitre = types.every((t) => t === 'titre');
    const exemples = types.filter((t) => t === 'exemple').length;
    const tient = courant && (seulTitre || (b.t !== 'titre' && h + hauteurBloc(b) <= HAUTEUR_ECRAN
      && (b.t === 'exemple' ? exemples < (paires ? 2 : 1)
        : types.every((t) => ['titre', 'texte'].includes(t)) || (b.t === 'texte' && ['titre', 'verif', undefined].includes(contenu[i + 1]?.t))))); // un texte qui conclut reste avec son exemple
    if (!tient) { courant = { bloc: i, blocs: [], partie }; ecrans.push(courant); h = 0; }
    courant.blocs.push(i); h += hauteurBloc(b);
  });
  return ecrans;
}

// ---- Mise en page des textes français (MAD-019) : une idée par ligne, jamais une coupure dans une parenthèse, une citation ou une phrase arabe ----
const EST_ARABE = /[\u0600-\u06FF]/;
// Une transcription (bābun, al-qāhiratu…) garde sa minuscule.
const majuscule = (t) => (/^[^\s(]*[āīūḥṣḍṭẓʿʾ]/.test(t) ? t : t.charAt(0).toUpperCase() + t.slice(1));
// Coupe après « . ? ! » (et, avec pointVirgule, à « ; ») hors parenthèses et guillemets.
function phrases(texte, pointVirgule) {
  const sortie = []; let debut = 0, profondeur = 0;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i], suite = texte[i + 2] || '';
    if (c === '(' || c === '«') profondeur++;
    if (c === ')' || c === '»') profondeur = Math.max(0, profondeur - 1);
    if (profondeur || texte[i + 1] !== ' ' || !suite) continue;
    if (/[.?!؟»)]/.test(c) && (/[.?!؟]/.test(c) || /[.?!؟]/.test(texte[i - 1])) && /[A-ZÀ-ÖØ-ÞŒ«\u0600-\u06FF]/.test(suite)) {
      if (EST_ARABE.test(suite) && EST_ARABE.test(texte[i - 1])) continue; // deux phrases arabes d'une même citation
      sortie.push(texte.slice(debut, i + 1)); debut = i + 2;
    } else if (pointVirgule && c === ';') { sortie.push(`${texte.slice(debut, i).trim()}.`); debut = i + 2; }
  }
  sortie.push(texte.slice(debut));
  return sortie.map((x) => x.trim()).filter(Boolean);
}
export function lignesTexte(texte) {
  return texte.split('\n').flatMap((l) => phrases(l).flatMap((p) => (p.length > 90 ? phrases(p, true) : [p]))).map(majuscule);
}
// Consigne : une amorce (« Vérifiez : »), la question, puis la longue parenthèse finale en note.
export function lignesConsigne(texte) {
  const note = /^(.+[.?!؟:]) \(([^()]{25,})\)$/.exec(texte);
  const amorce = /^([A-ZÀ-Ý][^:«(?.\u0600-\u06FF]{1,44}) : (.{15,})$/.exec(note ? note[1] : texte);
  const reste = amorce ? amorce[2] : note ? note[1] : texte;
  return [...(amorce ? [{ texte: `${amorce[1]} :`, role: 'amorce' }] : []), ...phrases(reste).map((x) => ({ texte: majuscule(x), role: '' })),
    ...(note ? note[2].split(' ; ').map((x) => ({ texte: majuscule(x), role: 'note' })) : [])];
}
