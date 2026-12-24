import * as L from './logic.js';
import { CHATEAUX, svgChateau } from './chateaux.js';
import { icone, image, imageDe } from './icones.js';
import { creerLecteur, cle } from './lecteur.js';
import { DESSINS } from './dessins.js';

const CLE = 'mam_v1';
const DEFAUTS = {
  translit: true, arabeDabord: true, minParJour: 30, joursParSemaine: 5,
  depart: L.aujourdhui(), nouveauxMax: 10, revisionsMax: 30, mode: 'auto', tailleAr: 1,
  translitQuiz: true, voix: '', vitesseVoix: 0.8, // translittération pendant le quiz ; voix : ancien choix de voix de l'appareil (gardé, inutilisé depuis MAD-011) ; vitesse des sons
  lectureAuto: true, // comme Anki : le téléphone lit l'arabe d'une carte dès qu'elle apparaît, puis à la réponse
  jours: null, // jours d'étude choisis (0 dimanche … 6 samedi) ; complété à partir de joursParSemaine
  rappelHeure: '18:00', rappelAvance: 10, rappelTitre: 'Séance d’arabe · MADINA', // rappel posé dans l'agenda du téléphone
  absenceNotif: false, absenceJours: 3, // notification après une absence (Android, application installée) ; message de retour à l'ouverture
  delais: 'essai', // ordres V2 : nouveaux profils sur le modèle du cahier ; 'valides' : 1, 3, 7, 14, 30, 90 j (décision du 5 décembre 2026), gardé par les anciens profils
  voyelles: 'paliers', // 'paliers' : voyelles retirées peu à peu à partir du Tome 2 (toucher un mot les fait réapparaître) ; 'toujours'
};
const NOMS_JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
// Complète un état chargé ou importé (anciennes sauvegardes : ajoute les jours d'étude, sans rien perdre).
function completer(e) {
  if (!e || typeof e !== 'object' || Array.isArray(e)) e = etatVide();
  // Réglages normalisés (listes blanches de logic.js) : une valeur corrompue ou importée hors liste
  // retombe sur le défaut au lieu de geler ou planter l'accueil (revérification A2).
  const r = L.normaliserReglages(e.reglages, DEFAUTS);
  r.delais = L.delaisDe(e); // ancien profil (réglages absents ou sans délais) : délais validés, inchangés sans son accord (V29)
  if (Array.isArray(r.jours)) r.jours = [...new Set(r.jours.filter((j) => Number.isInteger(j) && j >= 0 && j <= 6))];
  if (!Array.isArray(r.jours) || !r.jours.length) r.jours = L.joursParDefaut(Number(r.joursParSemaine) || 5);
  r.joursParSemaine = r.jours.length;
  // Anciennes sauvegardes : les cartes « acquises » (boîte 7, sans échéance) reviennent en boîte 6, à revoir aujourd'hui.
  const cartes = {};
  for (const [k, c] of Object.entries(e.cartes && typeof e.cartes === 'object' ? e.cartes : {})) {
    if (!c || typeof c !== 'object') continue; // carte corrompue écartée plutôt que plantage
    cartes[k] = (c.box > 6 || !c.due) ? { ...c, box: Math.min(6, c.box), due: L.aujourdhui() } : c;
  }
  // migreLe : premier jour sous les règles du cahier (certificats : un parcours fini avant n'est jamais révoqué en silence)
  // Séances : format 2 (tentatives, verdict enregistré) ; rien n'est perdu, une réussite sans preuve devient « ancien ».
  const seances = Object.fromEntries(Object.entries(e.seances && typeof e.seances === 'object' ? e.seances : {})
    .filter(([, v]) => v && typeof v === 'object').map(([k, v]) => [k, L.migrerSeance(v)]));
  // Profil et rubriques utilisées telles quelles à l'affichage : types assainis (données locales abîmées).
  const profil = e.profil && typeof e.profil === 'object' && typeof e.profil.pseudo === 'string' && e.profil.pseudo.trim()
    ? { ...e.profil, prenom: typeof e.profil.prenom === 'string' ? e.profil.prenom : undefined, nom: typeof e.profil.nom === 'string' ? e.profil.nom : undefined } : null;
  const competences = Object.fromEntries(Object.entries(e.competences && typeof e.competences === 'object' ? e.competences : {})
    .filter(([, c]) => c && typeof c === 'object' && Array.isArray(c.items))
    .map(([k, c]) => [k, { ...c, libelle: typeof c.libelle === 'string' ? c.libelle : k, seance: /^[A-Z]-\d{3}$/.test(c.seance || '') ? c.seance : undefined }]));
  const ecoutes = Object.fromEntries(Object.entries(e.ecoutes && typeof e.ecoutes === 'object' ? e.ecoutes : {})
    .filter(([, x]) => x && typeof x === 'object' && typeof x.audio === 'string' && /^[A-Z]-\d{3}$/.test(x.seance || '')));
  // Raisons du lot 4 (une par mot) → une par compétence (V27, V28).
  return { ...etatVide(), ...e, profil, cartes, seances, competences, ecoutes, reglages: r, raisons: L.migrerRaisons(e.raisons), migreLe: e.migreLe || L.aujourdhui() };
}
let sonsCatalogue = { sons: {} };
let etat, index, mots, regles, phrases, alphabet, familles, grammaire, horsLivre, horsLivreMots = new Map(), sonsEnPanne = false;
const motDe = (k) => mots.get(k) || horsLivreMots.get(k);
let freinRetard = 0, enQuiz = false; // cartes en retard qui ont freiné les mots nouveaux ; étape « Vérifier » en cours
let ecriture = false; // séance d'écriture : on y apprend à lire les sons, la translittération ne s'affiche pas avant la réponse
let itemCourant = null; // question affichée (conseil « pour une question semblable »)
let palier = 0, dicoSeance = new Map(); // palier de voyelles de la séance ouverte ; sens des mots du texte
const vue = document.getElementById('vue');

// ---------- Données enregistrées sur l'appareil ----------
function etatVide() {
  return { version: 1, profil: null, reglages: { ...DEFAUTS }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, dernierExport: null, revues: {}, raisons: {} };
}
const CLE_ILLISIBLE = 'mam_v1_illisible', CLE_AVANT_IMPORT = 'mam_v1_avant_import';
// Copies des données illisibles : liste bornée (5 dernières, horodatées), jamais une copie unique écrasable.
// Ancien format ({ date, texte } seul) relu tel quel. Réglages → Sauvegarde les propose à l'export.
function lireCopiesIllisibles() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE_ILLISIBLE) || 'null');
    const liste = Array.isArray(brut) ? brut : brut ? [brut] : [];
    return liste.filter((c) => c && typeof c.texte === 'string');
  } catch { return []; }
}
function copierIllisible(texte) {
  if (!texte) return true;
  try {
    const liste = lireCopiesIllisibles().filter((c) => c.texte !== texte);
    liste.push({ date: L.aujourdhui(), texte });
    localStorage.setItem(CLE_ILLISIBLE, JSON.stringify(liste.slice(-5)));
    return true;
  } catch { return false; }
}
let versionFuture = null; // sauvegarde d'une version plus récente que cette application : rien n'est touché
let texteAProteger = null; // données illisibles pas encore copiées : sauver() refuse d'écraser tant que la copie échoue
function charger() {
  let texte = null;
  try {
    texte = localStorage.getItem(CLE);
    const brut = JSON.parse(texte);
    if (brut === null || brut?.version === 1) { base = texte; return completer(brut || etatVide()); }
    if (typeof brut?.version === 'number' && brut.version > 1) {
      // Rétrogradation d'application : ce n'est pas une corruption. On ne remplace rien, on explique (demarrer).
      versionFuture = brut.version; texteAProteger = texte; copierIllisible(texte);
      return completer(etatVide());
    }
  } catch { /* lu plus bas */ }
  if (texte && !copierIllisible(texte)) texteAProteger = texte;
  return completer(etatVide());
}
// Renvoie true si l'écriture a réussi. En cas d'échec, l'ancienne progression reste intacte sur l'appareil (rien n'est effacé),
// et un seul message est montré par ouverture de l'application.
let echecSignale = false;
let base = null; // dernière sauvegarde connue de cet onglet (texte) : sert à fusionner ce qu'un autre onglet a écrit
function sauver() {
  if (versionFuture) return false; // sauvegarde plus récente : jamais écrasée par cette version
  if (texteAProteger && !copierIllisible(texteAProteger)) {
    if (!echecSignale) alert("Une ancienne progression illisible n'a pas encore pu être mise de côté (mémoire pleine). Rien n'est écrasé : libérez de la place, puis rouvrez l'application.");
    echecSignale = true;
    return false;
  }
  texteAProteger = null;
  majRappelAbsence();
  try { const t = JSON.stringify(etat); localStorage.setItem(CLE, t); base = t; return true; }
  catch {
    if (!echecSignale) alert("Impossible d'enregistrer la progression sur cet appareil (mémoire pleine ou navigation privée). La dernière progression enregistrée reste intacte. Exportez une sauvegarde depuis Réglages pour ne rien perdre de la suite.");
    echecSignale = true;
    return false;
  }
}

// Deux onglets ouverts (V26) : ce qu'écrit l'autre onglet est repris ici, rubrique par rubrique ; une rubrique changée
// des deux côtés garde la version de cet onglet ; le compteur de révisions du jour garde le plus grand des deux.
window.addEventListener('storage', (e) => {
  if (e.key !== CLE || !e.newValue || !etat) return;
  let eux, avant;
  try { eux = completer(JSON.parse(e.newValue)); avant = base ? completer(JSON.parse(base)) : {}; } catch { return; }
  const auj = L.aujourdhui(), txt = (x) => JSON.stringify(x), ici0 = txt(etat);
  for (const k of new Set([...Object.keys(eux), ...Object.keys(etat)])) {
    if (txt(etat[k]) === txt(eux[k])) continue;
    if (k === 'revues') etat.revues = L.fusionRevues(etat.revues, eux.revues, auj);
    else if (k === 'journal') etat.journal = L.fusionJournal(etat.journal, eux.journal);
    else if (k === 'cartes' || k === 'raisons' || k === 'erreurs') { // mot par mot
      const a = avant[k] || {}, ici = etat[k] || {}, la = eux[k] || {};
      for (const m of new Set([...Object.keys(ici), ...Object.keys(la)])) if (txt(ici[m]) === txt(a[m])) { if (m in la) ici[m] = la[m]; else delete ici[m]; }
      etat[k] = ici;
    } else if (txt(etat[k]) === txt(avant[k])) etat[k] = eux[k];
  }
  base = e.newValue;
  if (txt(etat) !== ici0) rafraichirSiPassif(); // l'écran montré suit la fusion (MAD-014, lot 6)
});
// Écrans sans saisie en cours : on peut les redessiner sans rien faire perdre (fusion d'onglets, changement de jour).
const ECRANS_PASSIFS = ['', 'parcours', 'cartes', 'semaine', 'progres', 'erreurs'];
function rafraichirSiPassif() {
  if (etat?.profil && ECRANS_PASSIFS.includes(location.hash.split('/')[1] || '') && !document.querySelector('.carte-revision')) router();
}
// Rappel d'absence : le service worker (sw.js) ne lit pas la sauvegarde ; on lui laisse le dernier jour d'étude
// et le réglage dans un petit cache, qu'il consulte quand le téléphone le réveille (Android, application installée).
let rappelMemo = '';
function majRappelAbsence() {
  if (!('caches' in window) || !etat) return;
  const d = JSON.stringify({ actif: !!R().absenceNotif, seuil: R().absenceJours, dernier: [...etat.jours].sort().at(-1) || null });
  if (d === rappelMemo) return;
  rappelMemo = d;
  caches.open('madina-rappel').then((c) => c.put('etat-rappel', new Response(d))).catch(() => {});
}
const absenceNotifPossible = () => 'serviceWorker' in navigator && location.protocol.startsWith('http')
  && 'periodicSync' in (window.ServiceWorkerRegistration?.prototype || {}) && 'Notification' in window;
async function activerAbsence(oui, caseEl, msg) {
  // sans service worker actif (page d'essai, premier chargement), « ready » n'arrive jamais : on n'attend que 4 s
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((ok) => setTimeout(ok, 4000))]);
  if (!reg?.periodicSync) { caseEl.checked = false; msg.textContent = 'Impossible pour le moment : installez d’abord l’application sur l’écran d’accueil, puis rouvrez-la.'; return; }
  if (!oui) {
    etat.reglages.absenceNotif = false; sauver();
    await reg.periodicSync.unregister('madina-absence').catch(() => {});
    msg.textContent = 'Désactivé.';
    return;
  }
  try {
    if (await Notification.requestPermission() !== 'granted') throw new Error('refus');
    await reg.periodicSync.register('madina-absence', { minInterval: 12 * 3600 * 1000 });
    etat.reglages.absenceNotif = true; sauver();
    msg.textContent = 'Activé. Le téléphone vérifie environ deux fois par jour, au moment qu’il choisit.';
  } catch (err) {
    caseEl.checked = false; etat.reglages.absenceNotif = false; sauver();
    msg.textContent = err.message === 'refus'
      ? 'Les notifications sont refusées pour cette application : autorisez-les dans les réglages du téléphone, puis réessayez.'
      : 'Impossible pour le moment : installez d’abord l’application sur l’écran d’accueil (menu de Chrome, « Installer l’application »).';
  }
}
function telecharger(blob, nom) {
  const lien = h('a', { href: URL.createObjectURL(blob), download: nom });
  document.body.append(lien); lien.click(); lien.remove();
  setTimeout(() => URL.revokeObjectURL(lien.href), 60000);
}
const parametresAgenda = () => ({ jours: R().jours, heure: R().rappelHeure, duree: R().minParJour, avance: R().rappelAvance, titre: R().rappelTitre, debut: depuisAujourdhui() });

// Apparence : mode clair / sombre (« auto » suit le téléphone) et taille de l'arabe
const sombreSysteme = window.matchMedia?.('(prefers-color-scheme: dark)');
function appliquerApparence() {
  const sombre = R().mode === 'sombre' || (R().mode === 'auto' && sombreSysteme?.matches);
  document.documentElement.dataset.mode = sombre ? 'sombre' : 'clair';
  document.documentElement.style.setProperty('--ar', R().tailleAr);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sombre ? '#0e2422' : '#f7f1e3');
}

// ---------- Petit constructeur d'éléments (texte toujours inséré sans interprétation HTML) ----------
function h(tag, attrs = {}, ...enfants) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const e of enfants.flat()) if (e != null && e !== false) el.append(e.nodeType ? e : String(e));
  return el;
}
const ar = (texte, classe = '') => h('span', { class: `ar ${classe}`, lang: 'ar', dir: 'rtl' }, texte);
const melanger = (t) => t.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
// Focus après une réponse (revérification E-07) : le bouton répondu est désactivé ou remplacé, le focus
// retomberait sur <body> et le clavier repartirait du haut à chaque question. On le déplace donc, au tick
// suivant (l'élément doit être dans la page), vers le retour ou le bouton suivant. Gardes : élément détaché
// entre-temps (navigation), désactivé ou masqué (ex. questions d'album, sans « Continuer ») = aucun vol de
// focus. doux : pour un événement asynchrone (son en panne), ne pas arracher le focus hors de l'écran.
function focaliser(el, { doux = false } = {}) {
  if (!el) return;
  setTimeout(() => {
    const actif = document.activeElement;
    if (doux && actif && actif !== document.body && !vue.contains?.(actif)) return;
    if (el.isConnected === false || el.disabled || el.getClientRects?.().length === 0) return;
    el.focus();
  }, 0);
}
const premierBouton = (el) => {
  if (!el) return null;
  if (el.tagName === 'BUTTON' && !el.disabled) return el;
  for (const c of el.children || []) { const b = premierBouton(c); if (b) return b; }
  return null;
};
// Nouvel écran : les blocs apparaissent en cascade (animation CSS « entree », coupée si l'appareil demande moins d'animations).
let debutEcran = performance.now(); // latence des réponses notées (journal P-02) : temps depuis l'affichage de l'écran
function afficher(...enfants) {
  debutEcran = performance.now();
  itemCourant = null; // la question en cours est reposée par suiteItems ou par la vérification de la leçon
  lecteur.arreter(); // nouvel écran (question suivante comprise) : son en cours et départs en attente coupés (contre-audit MAD-009, C)
  const blocs = enfants.flat(2).filter((e) => e != null && e !== false);
  // Titre de l'onglet / de l'historique / annoncé par le lecteur d'écran (E-05) : le <h1> de l'écran.
  // Écran sans h1 (question, carte : le contexte est déjà nommé par l'écran précédent, séance ou Révision) :
  // le titre en cours est gardé, il reste juste.
  const chercherH1 = (noeuds) => { for (const n of noeuds) { if (n?.tagName === 'H1') return n; const t = n?.children && chercherH1([...n.children]); if (t) return t; } return null; };
  const titre = chercherH1(blocs)?.textContent.replace(/\s+/g, ' ').trim();
  if (titre) document.title = titre.startsWith('MADINA') ? 'MADINA · Mon arabe de Médine' : `${titre} · MADINA`;
  vue.replaceChildren(...blocs);
  [...vue.children].forEach((e, i) => e.style.setProperty('--i', Math.min(i, 8)));
  vue.classList.remove('entree'); void vue.offsetWidth; vue.classList.add('entree');
  vue.focus({ preventScroll: true }); window.scrollTo(0, 0);
}
const R = () => etat.reglages;

// Texte français pouvant contenir de l'arabe : chaque passage arabe est isolé et affiché en police arabe.
// Espaces insécables du français : jamais de « ? » ni de guillemet seul en début ou fin de ligne.
function mixte(texte) {
  return texte.replace(/« /g, '«\u00a0').replace(/ (?=[»:;?!])/g, '\u00a0').split(/([؀-ۿ][؀-ۿ\sً-ْٰ،؟]*)/).filter(Boolean)
    .flatMap((p) => (/[\u0621-\u064A]/.test(p) ? [ar(p.trim(), 'petit'), /\s$/.test(p) ? ' ' : ''] : [p]));
}

// Une idée par ligne (MAD-019). L'espace entre les lignes garde le texte lisible par un lecteur d'écran.
const enLignes = (lignes) => (lignes.length < 2 ? mixte(lignes[0]?.texte || '') : lignes.flatMap((l) => [h('span', { class: `ligne-texte ${l.role}`.trim() }, ...mixte(l.texte)), ' ']));
const aere = (texte) => enLignes(L.lignesTexte(texte).map((t) => ({ texte: t, role: '' })));
const consigne = (texte) => enLignes(L.lignesConsigne(texte));

// ---------- Sons intégrés (MAD-011) ----------
// Une seule voix, préproduite : chaque texte arabe écoutable a son fichier (app/sons, catalogue content/fr/sons.json),
// lu hors ligne depuis le cache. Jamais la synthèse vocale de l'appareil, même en secours : un son absent ou illisible est dit tel quel.
// Vitesse des réglages : « Normale » (0,8, valeur historique des profils) = débit du fichier ; lent et ×3 passent par le même lecteur.
const lecteur = creerLecteur({ creerAudio: (f) => new Audio(f), vitesse: () => (R().vitesseVoix || 0.8) / 0.8 });
// Jamais de consonne nue (MAD-009, MAD-011) : une lettre seule, ou une de ses formes (ـبـ), se fait entendre par son nom.
const SIEGES = { 'أ': 'ء', 'إ': 'ء', 'ؤ': 'ء', 'ئ': 'ء', 'آ': 'ا' };
const FORMES = { 'ة': 'تَاءٌ مَرْبُوطَةٌ', 'ى': 'أَلِفٌ مَقْصُورَةٌ' };
const nomLettre = (l) => FORMES[l] || alphabet?.get(SIEGES[l] || l)?.nom_ar || '';
// Texte réellement lu (même règle que jouable() de scripts/sons.py) : une lettre ou une liste de lettres se lit par
// les noms (une lettre répétée sous ses formes : une fois) ; un mot coupé par la tatouil se lit entier.
const aJouer = (t) => {
  const s = String(t || ''), l = s.split(/[\s/،,]+/).filter(Boolean).map((x) => x.replace(/ـ/g, ''));
  if (!l.length || !l.every((x) => /^[ءأ-ي]$/.test(x))) return s.replace(/ـ/g, ''); // آ seul se lit « ʾā » (hamza longue), pas « alif »
  const n = l.map(nomLettre).filter((x, i, a) => x !== a[i - 1]);
  return n.includes('') ? '' : n.join('، ');
};
const RAISONS_HORS = { absent: 'aucun son ne répondait', panne: 'le son s’est arrêté en erreur', interrompue: 'le son n’a pas été entendu jusqu’au bout' };
// Texte de plus d'un mot (phrase, liste de noms de lettres) : jamais de son, aucune commande (MAD-013, même règle que exclusion() de sons.py).
// Exception : le nom d'une seule lettre en deux mots (ة « تَاءٌ مَرْبُوطَةٌ », ى « أَلِفٌ مَقْصُورَةٌ ») est un nom de lettre,
// pas une phrase : la commande s'affiche (« à venir » tant que le fichier n'existe pas), jamais une place vide muette.
const NOMS_DEUX_MOTS = new Set(Object.values(FORMES));
const phrase = (t) => { const lu = aJouer(t); return !NOMS_DEUX_MOTS.has(lu) && cle(lu).includes(' '); };
const sonDispo = (t) => !!t && !phrase(t) && lecteur.disponible(aJouer(t));
// Nom accessible d'une commande son (E-08) : « Écouter bābun », pas dix « Écouter » identiques dans une leçon.
// Translittération du texte réellement lu (une lettre seule : son nom). Réservé aux textes affichés à côté :
// quand le son EST la réponse à trouver (dictée, carte d'écoute), le libellé reste « Écouter » tout court.
const nomSon = (texte, lent = false) => {
  const tr = L.translitterer(aJouer(texte) || texte || '').replace(/\s+/g, ' ').trim();
  return tr ? `Écouter ${lent ? 'lentement ' : ''}${tr}` : lent ? 'Écouter lentement' : 'Écouter';
};
const RAISONS_SON = { absent: 'pas de fichier son pour ce texte', illisible: 'le fichier son est illisible ou n’a pas démarré au bout de 5 secondes' };
let boutonParlant = null;
// onEchec(raison) : rien n'a pu être entendu ; l'écoute devient « à vérifier » (ordres V2). Le bouton le montre (réessai possible).
// onFin : appelé seulement quand cette lecture a démarré puis est allée à son terme : seule preuve qu'un son a été émis (F1).
// vitesse : facteur (0,75 = lent), même timbre.
function parler(texte, bouton = null, onEchec = null, vitesse = null, onFin = null) {
  if (!sonDispo(texte)) return null;
  boutonParlant?.classList.remove('parle'); boutonParlant = bouton;
  const fini = () => bouton?.classList.remove('parle');
  return lecteur.jouer(aJouer(texte), { vitesse: vitesse || 1, onDebut: () => { bouton?.classList.remove('en-panne'); bouton?.classList.add('parle'); },
    onFin: () => { fini(); onFin?.(); },
    onEchec: (r) => { fini(); bouton?.classList.add('en-panne'); bouton?.setAttribute('title', `Son non lu : ${RAISONS_SON[r]}. Touchez pour réessayer.`); onEchec?.(r); }, onInterrompu: fini });
}
// Diagnostic visible (MAD-009, MAD-011) : lit un son intégré et dit en clair ce qui s'est passé (aucune voix de l'appareil).
function testerSon(sortie) {
  const modele = Object.values(sonsCatalogue.sons || {})[0];
  const dire = (t) => { sortie.textContent = t; sortie.dataset.diagnostic = t; };
  if (!modele) return dire(sonsEnPanne ? 'Les sons intégrés n’ont pas pu être chargés : rouvrez l’application avec une connexion, puis réessayez.' : 'Aucun son intégré dans cette version.');
  sortie.textContent = 'Essai en cours…';
  lecteur.jouer(modele.ar, { onFin: () => dire(`Son intégré : lu jusqu’au bout (${lecteur.nombre()} sons dans cette version).`), onEchec: (r) => dire(`Son intégré : ${RAISONS_SON[r]}.`) });
}
const boutonDiagnostic = () => { const sortie = h('p', { class: 'doux petit', role: 'status' });
  return h('div', { class: 'diagnostic-son' }, h('button', { type: 'button', 'data-tester-son': '', onclick: () => testerSon(sortie) }, icone('son'), 'Tester le son'), sortie); };
// Écouter partout : tout texte arabe affiché se lit en le touchant (sauf dans les boutons, les champs
// et les réponses à trouver, et sauf une phrase à trou). Marqué à chaque changement de l'écran.
// G1b (arbitrage du 12 décembre 2026) : dans l'alphabet, un mot de découverte (lettre pas encore apprise) est montré avec aide :
// souligné en pointillés, la lettre étudiée en couleur (couleur seule : les liaisons de l'écriture restent), son et sens sur demande.
// Dans une question, ni couleur ni sens (la réponse ne doit pas se lire dans l'énoncé) : seulement le son et la consigne
// « seule la lettre étudiée compte ». Jamais noté, jamais mis en carte (contrôlé par build_contenu.py).
let decouv = null; // { mots: Map(mot → sens), cibles: Set(lettres de la séance) } de la séance de l'alphabet ouverte
const enQuestion = () => !!vue.querySelector('[data-item]');
function motDecouverte(w, k, couleur, question = false) {
  const morceaux = [];
  for (let i = 0; i < w.length;) {
    let j = i + 1; while (j < w.length && /[\u064B-\u0652\u0670]/.test(w[j])) j++;
    const g = w.slice(i, j); morceaux.push(couleur && decouv.cibles.has(g[0]) ? h('span', { class: 'lettre-cible' }, g) : g); i = j;
  }
  // Nom accessible (E-08) : l'action et le mot, pas le seul mot arabe ; en question, le sens n'est pas promis.
  const tr = L.translitterer(k).trim();
  const action = sonDispo(k) ? (question ? `écouter ${tr}` : `écouter et voir le sens : ${tr}`) : question ? tr : `voir le sens : ${tr}`;
  return h('span', { class: 'decouverte', 'data-mot': k, tabindex: 0, role: 'button', 'aria-label': `Mot de découverte, ${action}`, title: 'Mot de découverte : touchez pour l’entendre' }, ...morceaux);
}
function marquerDecouverte() {
  if (!decouv) return;
  const question = enQuestion();
  for (const el of vue.querySelectorAll('.ar:not([data-decouv])')) {
    el.dataset.decouv = '';
    if (el.children.length || el.closest('button, label, select, .reponse, .tuiles')) continue;
    const parts = el.textContent.split(/(\s+)/), cle = (w) => w.replace(/[؟،.!:«»]/g, '');
    if (!parts.some((w) => decouv.mots.has(cle(w)))) continue;
    const couleur = !question && !el.closest('.verif');
    el.replaceChildren(...parts.map((w) => (decouv.mots.has(cle(w)) ? motDecouverte(w, cle(w), couleur, question || !!el.closest('.verif')) : w)));
  }
}
function montrerDecouverte(el) {
  const k = el.dataset.mot, apres = el.closest('.ar') || el, deja = apres.nextElementSibling?.classList.contains('sens-decouverte') ? apres.nextElementSibling : null;
  parler(k, el);
  const lettres = [...decouv.cibles].join(' ');
  // mot à toucher d'un texte lu (album) : le sens vient dans la zone habituelle, avec la mention « découverte »
  const lu = el.closest('.mot-lu'), zone = lu?.closest('.bloc')?.querySelector('.sens-mot');
  if (zone && !enQuestion()) { montrerSens(lu); zone.append(h('span', { class: 'doux' }, ` · mot de découverte : repérez seulement la lettre en couleur (${lettres}).`)); return; }
  if (deja) return deja.remove();
  apres.after(h('span', { class: 'sens-decouverte', role: 'status' }, enQuestion() || el.closest('.verif')
    ? `Mot de découverte : inutile de le lire en entier, seule la lettre étudiée compte (${lettres}).`
    : [h('strong', {}, decouv.mots.get(k) || ''), ` · mot de découverte : repérez seulement la lettre en couleur (${lettres}).`]));
}
const noteDecouverte = () => (decouv ? h('p', { class: 'doux petit note-decouverte' }, 'Les mots soulignés en pointillés sont des mots de découverte : touchez-les pour les entendre et voir leur sens. Seule la lettre en couleur est à reconnaître ; ils ne sont ni notés ni mis en cartes.') : null);
// Nom accessible d'un mot touchable (E-08) : l'action réelle selon le contexte (écouter, voir le sens,
// voir les voyelles) et le mot en lettres latines. Sans son disponible, « écouter » n'est pas promis.
function etiquetteMot(el) {
  const texte = (el.dataset.complet || el.textContent).trim();
  const tr = texte && L.translitterer(aJouer(texte) || texte).replace(/\s+/g, ' ').trim();
  if (!tr) return;
  const actions = [sonDispo(texte) && 'écouter', el.classList.contains('mot-lu') && 'voir le sens',
    el.classList.contains('sans-voyelles') && 'voir les voyelles'].filter(Boolean);
  if (!actions.length) return;
  const phrase = actions.length === 1 && actions[0] === 'écouter' ? `Écouter ${tr}`
    : `${actions.join(' et ').replace(/^./, (c) => c.toUpperCase())} : ${tr}`;
  el.setAttribute('aria-label', phrase);
}
function rendreEcoutable() {
  marquerDecouverte();
  // mot à toucher (sens) ou sans voyelles (les faire revenir) : utilisable au clavier, avec ou sans voix arabe
  for (const el of vue.querySelectorAll('.mot-lu:not([tabindex]), .sans-voyelles:not([tabindex])')) {
    if (el.closest('button, a, label, select, .reponse, .tuiles')) continue;
    el.tabIndex = 0; el.setAttribute('role', 'button'); etiquetteMot(el);
  }
  for (const el of vue.querySelectorAll('.ar:not(.ecoutable)')) {
    if (el.closest('button, a, label, select, .reponse, .tuiles') || /[_…]/.test(el.textContent) || !sonDispo((el.dataset.complet || el.textContent).trim())) continue;
    el.classList.add('ecoutable'); el.tabIndex = 0; el.setAttribute('role', 'button'); etiquetteMot(el);
    el.title = el.classList.contains('sans-voyelles') ? 'Toucher pour voir les voyelles et écouter' : 'Toucher pour écouter';
  }
}
new MutationObserver(rendreEcoutable).observe(vue, { childList: true, subtree: true });
// Observateurs propres à un écran : déconnectés au changement d'écran (router), jamais laissés sur un écran quitté (MAD-014, lot 6).
const observateurs = [];
const suivi = (o) => (observateurs.push(o), o);
vue.addEventListener('click', (e) => {
  const dec = e.target.closest?.('.decouverte');
  if (dec) return montrerDecouverte(dec); // le mot seul, pas toute la phrase
  const mot = e.target.closest?.('.mot-lu'), sv = e.target.closest?.('.sans-voyelles');
  if (mot) montrerSens(mot);
  else if (sv) sv.textContent = sv.textContent === sv.dataset.complet ? sv.dataset.sans : sv.dataset.complet;
  const el = e.target.closest?.('.ecoutable'); if (el) parler((el.dataset.complet || el.textContent).trim(), el);
});
vue.addEventListener('keydown', (e) => {
  // Entrée ou Espace = toucher (sens, voyelles, voix : même chemin que le doigt)
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.ecoutable, .mot-lu, .sans-voyelles, .decouverte')) { e.preventDefault(); e.target.click(); }
});
const lireAuto = (texte) => { if (R().lectureAuto) lecteur.plusTard(() => parler(texte), 250); };
const boutonSon = (texte, rond = false) => attenteSon(texte, () => h('button', { class: rond ? 'son rond' : 'son', type: 'button', 'data-son': texte, 'aria-label': nomSon(texte), title: nomSon(texte), onclick: (e) => parler(texte, e.currentTarget) }, icone('son')));
// Bouton ou lien avec une icône (flèche, etc.) après le texte
// Lecture lente (×0,75 de la vitesse choisie) : pour mieux distinguer les sons.
const boutonLent = (texte) => attenteSon(texte, () => h('button', { class: 'son lent', type: 'button', 'data-son': texte, 'aria-label': nomSon(texte, true), title: nomSon(texte, true), onclick: (e) => parler(texte, e.currentTarget, null, 0.75) }, icone('son'), h('span', { class: 'petit' }, 'lent')), true);
// Commande de son : posée si un son existe pour ce texte ; sinon un contrôle « indisponible » qui le dit et permet de réessayer
// (catalogue rechargé) : jamais de bouton factice, jamais de place vide muette (MAD-011). Lent n'ajoute rien de plus.
// Phrase à trou : jamais lue (la réponse s'entendrait), aucune commande. Phrase (plus d'un mot) : aucune commande (MAD-013).
function attenteSon(texte, fabrique, seul = false) { if (/[_…]/.test(texte || '')) return h('span', { hidden: true }); if (phrase(texte)) return null; return sonDispo(texte) ? fabrique() : enAttente(texte, seul ? h('span', { hidden: true }) : sonIndisponible(texte), fabrique); }
const sonIndisponible = (texte = '') => { const tr = L.translitterer(aJouer(texte) || texte).trim(); return h('button', { type: 'button', class: 'son indisponible', 'data-son-indisponible': '', 'aria-label': `${sonsEnPanne ? 'Son indisponible' : 'Son à venir'}${tr ? ` pour ${tr}` : ''}, réessayer`,
  title: sonsEnPanne ? 'Les sons n’ont pas pu être chargés. Touchez pour réessayer.' : 'Pas de fichier son pour ce texte dans cette version. Touchez pour réessayer.', onclick: chargerSons }, icone('son'), h('span', { class: 'petit' }, sonsEnPanne ? 'indisponible' : 'à venir')); };
// Case d'une syllabe (fiche de lettre, série « Son ») : toute la case se touche pour écouter ; sans fichier, la case reste lisible.
function caseSon(x) {
  const texte = () => [ar(x), h('span', { class: 'translit', dir: 'ltr' }, L.translitterer(x))];
  const bouton = () => h('button', { type: 'button', class: 'case-son', 'data-son': x, 'aria-label': `Écouter ${L.translitterer(x)}`, onclick: (e) => parler(x, e.currentTarget) }, ...texte(), icone('son'));
  return sonDispo(x) ? bouton() : enAttente(x, h('div', { class: 'case-son' }, ...texte(), sonIndisponible(x)), bouton);
}
async function chargerSons() {
  try { sonsCatalogue = await chargerJson('content/fr/sons.json'); sonsEnPanne = false; } catch { sonsEnPanne = true; }
  lecteur.charger(sonsCatalogue); rafraichirSons();
}
// Chargement de contenu : un échec (hors ligne sans cache, fichier manquant, JSON abîmé) est dit à
// l'utilisateur avec un réessai, jamais un écran figé sans message (revérification C1).
async function chargerJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`chargement ${url} : ${r.status}`);
  return r.json();
}
function ecranErreurChargement(reessayer, retour = '#/') {
  afficher(h('h1', {}, 'Ce contenu n’a pas pu être chargé'),
    h('p', {}, 'Vérifiez votre connexion, puis réessayez. Votre progression n’est pas touchée.'),
    h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: reessayer }, 'Réessayer'),
      h('a', { class: 'bouton large', href: retour }, 'Retour')));
}
function enAttente(texte, el, fabrique) { el.dataset.attenteSon = texte; el._fabrique = fabrique; return el; }
function rafraichirSons() { for (const p of vue.querySelectorAll('[data-attente-son]')) if (sonDispo(p.dataset.attenteSon) && p._fabrique) p.replaceWith(p._fabrique()); rendreEcoutable(); }
const avecIcone = (texte, nom) => [h('span', {}, texte), icone(nom)];
const vignette = (emoji, classe = 'vignette') => h('div', { class: classe }, image(emoji));

// ---------- Affichage d'un mot (ordre arabe / traduction selon le réglage) ----------
function marqueDeMoi(m) {
  return m.de_moi ? h('span', { class: 'de-moi', title: 'Voyelles ajoutées par nous : non imprimées dans le livre' }, '✎') : null;
}
// Dos de la carte : pluriel, formes du verbe, nom d'action (masdar), racine (lien vers la famille de mots dans le Lexique)
function formesMot(m, lien = false) {
  const l = [['pluriel', m.pluriel], ['passé', m.passe], ['présent', m.present], ['nom d’action', m.masdar]].filter((x) => x[1]);
  if (!l.length && !m.racine) return null;
  return h('div', { class: 'formes-mot' }, h('small', { class: 'a-consulter' }, 'À consulter (non évalué) :'), l.map(([k, v]) => h('span', {}, h('small', {}, k), ' ', ar(v, 'petit'))),
    m.racine ? h('span', {}, h('small', {}, 'racine'), ' ', lien ? h('a', { href: `#/famille/${encodeURIComponent(m.racine)}` }, ar(m.racine, 'petit')) : ar(m.racine, 'petit')) : null);
}
const marqueHorsLivre = (m) => (m.hors_livre ? h('span', { class: 'hors-livre', title: 'Mot courant absent des quatre tomes (module « Vers le B2 »)' }, 'hors livre') : null);
function blocMot(m, extra = null) {
  const arabe = h('div', {}, ar(m.ar, 'grand'), marqueDeMoi(m), marqueHorsLivre(m));
  const tr = R().translit && m.cat !== 'lettre' ? h('div', { class: 'translit' }, L.translitterer(m.ar)) : null;
  const fr = h('div', { class: 'fr' }, m.fr);
  const textes = h('div', { class: 'pile' }, ...(R().arabeDabord ? [arabe, tr, fr] : [fr, arabe, tr]), formesMot(m, true));
  return h('div', { class: `mot ${m.img ? '' : 'sans-image'}` },
    m.img ? vignette(m.img, 'img') : null, textes,
    h('div', { class: 'ligne' }, boutonSon(m.ar), extra));
}
// Grande carte d'un mot (séance, révision) : image, arabe, translittération, sens, bouton son
function carteMot(m, formes = true) { // formes : false dans la leçon, qui les replie sous les cartes
  const arabe = h('div', {}, ar(m.ar, 'grand'), marqueDeMoi(m));
  const tr = R().translit && m.cat !== 'lettre' ? h('div', { class: 'translit' }, L.translitterer(m.ar)) : null;
  const fr = h('div', { class: 'fr' }, ...mixte(m.fr));
  return h('div', { class: `carte-mot ${m.cat === 'lettre' ? 'lettre' : m.ar.split(' ').length > 2 ? 'formule' : ''}` }, // formule : salutation entière, sur toute la largeur en leçon
    m.img ? vignette(m.img) : null,
    ...(R().arabeDabord ? [arabe, tr, fr] : [fr, arabe, tr]), formes ? formesMot(m) : null, boutonSon(m.ar, true));
}
// Arabe d'un texte de séance : voyelles retirées selon le palier (Tome 2 et après, décision du 6 décembre 2026) ;
// les fichiers restent entièrement vocalisés et toucher le passage fait réapparaître les voyelles.
function arP(texte, classe = '') {
  const v = L.devocaliser(texte, palier);
  if (v === texte) return ar(texte, classe);
  const el = ar(v, `${classe} sans-voyelles`);
  el.dataset.complet = texte; el.dataset.sans = v; el.title = 'Toucher pour voir les voyelles';
  return el;
}
// Lecture : chaque mot se touche (sens, voyelles complètes, voix) ; le sens vient des mots et du glossaire de la séance.
let dicoExact = new Map(); // forme vocalisée exacte → mot
function remplirDico(s) {
  dicoSeance = new Map(); dicoExact = new Map();
  const x = index.seances.find((y) => y.id === s.id);
  decouv = x?.decouverte ? { mots: new Map(Object.entries(x.decouverte)), cibles: new Set(x.cibles) } : null;
  for (const m of [...mots.values(), ...(s.mots || []), ...(s.glossaire || [])]) dicoExact.set(m.ar.replace(/[؟،.!:]/g, ''), m);
  for (const m of [...mots.values(), ...(s.mots || []), ...(s.glossaire || [])]) for (const k of [cleSens(m.ar), cleSens(m.ar).replace(/^ال/, '')]) dicoSeance.set(k, m);
  // mot d'une expression (« السَّلَامُ » de « السَّلَامُ عَلَيْكُمْ ») : le sens de l'expression entière, si le mot seul n'en a pas
  for (const m of [...(s.mots || []), ...(s.glossaire || [])]) for (const w of m.ar.split(/\s+/).slice(m.ar.includes(' ') ? 0 : 1)) if (!dicoSeance.has(cleSens(w))) dicoSeance.set(cleSens(w), m);
}
const cleSens = (t) => L.squelette(t).replace(/[^\u0621-\u064A]/g, '');
// Homographes (مِنْ / مَنْ) : même squelette, voyelles différentes. Le mot vocalisé exact passe d'abord ;
// sinon, si plusieurs sens restent possibles, ils sont donnés ensemble plutôt qu'un seul au hasard.
function sensDe(mot) {
  const exact = dicoExact.get(mot.replace(/[؟،.!:]/g, ''));
  if (exact) return exact;
  const k = cleSens(mot);
  const memes = [...dicoExact.values()].filter((m) => cleSens(m.ar) === k);
  if (new Set(memes.map((m) => m.fr)).size > 1) return { ar: mot, fr: memes.map((m) => `${m.ar} : ${m.fr}`).join(' ; ou ') };
  const essais = [k, k.replace(/^[وف]/, ''), k.replace(/^ال/, ''), k.replace(/^[وف]ال/, ''), k.replace(/(ي|ك|ه|ها|نا)$/, ''), k.replace(/^ب/, '')];
  for (const e of essais) { const r = dicoSeance.get(e) || dicoSeance.get(e.replace(/^ال/, '')); if (r) return r; }
  return null;
}
function montrerSens(el) {
  const zone = el.closest('.bloc')?.querySelector('.sens-mot');
  if (!zone) return;
  const complet = el.dataset.complet || el.textContent, sens = sensDe(complet);
  zone.replaceChildren(ar(complet.replace(/[؟،.!:]/g, ''), 'petit'), ' : ',
    sens ? h('span', {}, sens.fr, cleSens(sens.ar) !== cleSens(complet) ? [' (', ar(sens.ar, 'petit'), ')'] : null) : h('span', { class: 'doux' }, 'ouvrez la traduction de la phrase'));
  zone.hidden = false;
}
const motsTouchables = (texte) => texte.split(/\s+/).flatMap((w, i) => [i ? ' ' : null, arP(w, 'mot-lu')]);
// Phrase d'exemple ; dans un dialogue (« Khalid : … »), bulle avec le nom de la personne.
// lecture = texte de lecture ou d'expression : l'arabe seul d'abord, la traduction s'ouvre à la demande.
function blocPhrase(texteAr, texteFr, img, locuteur = null, cote = '', lecture = false) {
  const a = h('div', { class: 'phrase-ar' }, lecture ? h('span', { class: 'ar', lang: 'ar', dir: 'rtl' }, motsTouchables(texteAr)) : arP(texteAr), ' ', boutonSon(texteAr));
  const tr = R().translit && !/^(\S(\s+|$))+$/.test(texteAr) ? h('div', { class: 'translit' }, L.translitterer(texteAr)) : null; // lettres nues : leur nom suffit
  const f = h('div', { class: 'fr doux' }, ...mixte(texteFr));
  return h('div', { class: `bloc exemple ${locuteur ? 'bulle ' + cote : /\s/.test(texteAr) ? '' : 'mot-seul'}` },
    locuteur ? h('div', { class: 'locuteur' }, locuteur) : null,
    img ? vignette(img, 'img') : null,
    ...(lecture ? [a, h('p', { class: 'sens-mot petit', hidden: true, role: 'status' }), h('details', { class: 'traduction' }, h('summary', {}, 'Traduction'), tr, f)]
      : R().arabeDabord ? [a, tr, f] : [f, a, tr]));
}

// Pratique d'un dialogue (G2, arbitrage du 12 décembre 2026 ; MAD-010) : écoute complète, réplique par réplique,
// jeu de rôle écrit puis inversion des rôles ; traduction repliée. L'élève ne parle pas. Rien n'est noté.
// Sans voix arabe : « Écoute à vérifier », la réplique se lit en lettres latines.
function blocPratique(lignes) {
  const roles = [...new Set(lignes.map((l) => l.qui))];
  const zone = h('div', { class: 'pratique-zone', 'aria-live': 'polite' });
  const marquer = (l) => { lignes.forEach((x) => x.bulle?.classList.toggle('en-cours', x === l)); };
  // Tout changement de mode, de rôle ou de réplique coupe la lecture et les départs en attente, même vers une étape silencieuse.
  const montrer = (...x) => { lecteur.arreter(); zone.replaceChildren(...x.filter(Boolean)); focaliser(zone.querySelector('h3, .actions button')); }; // le bouton cliqué disparaît : titre de la nouvelle étape
  const traduction = (l) => h('details', { class: 'traduction' }, h('summary', {}, 'Traduction'), h('div', { class: 'fr doux' }, l.fr));
  const sonore = lignes.some((l) => !phrase(l.ar)); // MAD-013 : une réplique de plus d'un mot n'a pas de son, elle se lit
  const sansSon = () => (lignes.every((l) => phrase(l.ar) || sonDispo(l.ar)) ? null : h('p', { class: 'doux petit', 'data-ecoute': 'a-verifier' }, h('span', { class: 'mention' }, 'Écoute à vérifier'), ' Son indisponible pour certaines répliques : suivez chaque réplique des yeux, avec les lettres latines.'));
  const replique = (l) => h('div', { class: 'bloc pratique-ligne', 'data-qui': l.qui }, h('div', { class: 'locuteur' }, l.qui),
    h('div', { class: 'phrase-ar' }, arP(l.ar), ' ', boutonSon(l.ar), boutonLent(l.ar)), (phrase(l.ar) ? R().translit : !sonDispo(l.ar)) ? h('div', { class: 'translit' }, L.translitterer(l.ar)) : null, traduction(l));
  const tout = () => {
    montrer(h('h3', { tabindex: -1 }, sonore ? 'Écouter tout le dialogue' : 'Lire tout le dialogue'), sansSon(), ...lignes.map(replique));
    const audibles = lignes.filter((l) => sonDispo(l.ar));
    if (audibles.length) lecteur.suite(audibles.map((l) => l.ar), { onLigne: (k) => marquer(audibles[k]), onFin: () => marquer(null), onEchec: () => marquer(null) });
  };
  // Réplique par réplique : une réplique à la fois, à réécouter (normal ou lent) ; la suivante à la demande.
  const repeter = (i = 0) => {
    const l = lignes[i]; marquer(l);
    montrer(h('h3', { tabindex: -1 }, `Réplique par réplique : réplique ${i + 1} sur ${lignes.length}`), sansSon(), replique(l),
      h('p', {}, phrase(l.ar) ? 'Lisez la réplique, puis passez à la suivante.' : 'Écoutez la réplique, normalement ou lentement, autant de fois que vous voulez.'),
      h('div', { class: 'actions' }, i + 1 < lignes.length ? h('button', { class: 'principal', 'data-suite': '', onclick: () => repeter(i + 1) }, 'Réplique suivante') : h('button', { class: 'principal', onclick: () => fin('Répétition terminée.') }, 'Terminer')));
    lecteur.plusTard(() => parler(l.ar), 250);
  };
  // Jeu de rôle : l'appli dit les répliques de l'autre ; pour les vôtres, le sens seul, puis le modèle à la demande.
  const jouer = (role, i = 0) => {
    if (i >= lignes.length) {
      const autre = roles.find((r) => r !== role);
      return fin(`Rôle de ${role} joué.`, autre ? h('button', { class: 'principal', 'data-role': autre, onclick: () => jouer(autre) }, `Inverser les rôles : jouer ${autre}`) : null);
    }
    const l = lignes[i], suite = h('div', { class: 'actions' }, h('button', { class: 'principal', 'data-suite': '', onclick: () => jouer(role, i + 1) }, 'Suite'));
    marquer(l);
    const tete = h('h3', { tabindex: -1 }, `Vous jouez ${role} : réplique ${i + 1} sur ${lignes.length}`);
    if (l.qui !== role) {
      montrer(tete, sansSon(), replique(l), suite);
      lecteur.plusTard(() => parler(l.ar), 250);
      return;
    }
    const modele = h('div', { hidden: true }, replique(l), suite);
    montrer(tete, h('div', { class: 'bloc a-vous', 'data-a-vous': '' }, h('div', { class: 'surtitre' }, 'À vous'), h('p', {}, 'Écrivez en arabe : « ', l.fr, ' »'),
      h('textarea', { rows: 2, maxlength: 1000, lang: 'ar', dir: 'rtl', 'aria-label': 'Votre réplique au clavier arabe (ou sur papier)' })),
      h('div', { class: 'actions' }, h('button', { class: 'principal', 'data-modele': '', onclick: (e) => { e.currentTarget.parentNode.remove(); modele.hidden = false; parler(l.ar); focaliser(premierBouton(suite)); } }, 'Voir la réplique modèle')), modele);
  };
  const fin = (texte, ...plus) => { marquer(null); montrer(h('p', {}, texte), h('div', { class: 'actions' }, ...plus.filter(Boolean))); };
  return h('section', { class: 'bloc pratique', 'data-pratique': '' }, h('div', { class: 'surtitre' }, 'Pratiquer le dialogue'),
    h('p', { class: 'doux petit' }, `Facultatif, non noté. ${sonore ? 'Écoutez' : 'Lisez'} tout, puis réplique par réplique ; jouez ensuite un rôle en écrivant vos répliques, et inversez les rôles.`),
    h('div', { class: 'choix-aides' }, h('button', { type: 'button', class: 'petit', 'data-mode': 'tout', onclick: tout }, sonore ? 'Écouter tout le dialogue' : 'Lire tout le dialogue'),
      h('button', { type: 'button', class: 'petit', 'data-mode': 'repeter', onclick: () => repeter() }, 'Réplique par réplique'),
      ...roles.map((r) => h('button', { type: 'button', class: 'petit', 'data-role': r, onclick: () => jouer(r) }, `Jouer le rôle de ${r}`))), zone);
}

// Fiche d'album (fin de leçon et Album, dans Séances) : un dessin, un texte très court aux mots touchables, la règle à déplier.
function dessinAlbum(id, classe = 'album-dessin') {
  const d = h('div', { class: classe, 'aria-hidden': classe === 'album-dessin' ? null : 'true' });
  d.innerHTML = DESSINS[id] || ''; // dessin fixe du dépôt, sans donnée de l'utilisateur
  return d;
}
// Texte de la fiche : une ligne par phrase (\n), une ligne vide entre deux groupes (\n\n) ; la traduction suit le même découpage.
const groupes = (t) => t.split('\n\n').map((g) => g.split('\n'));
// Schéma incomplet (V4, 5I) : les cases vides se complètent de mémoire avant la synthèse complète ; rien n'est noté.
function blocSchema(sc, fini = null) {
  const trous = new Set(sc.trous.map(([b, i]) => `${b}.${i}`));
  const manquants = melanger(sc.trous.map(([b, i]) => sc.branches[b].items[i]));
  const listes = [], resultat = h('p', { class: 'petit', role: 'status', tabindex: -1 });
  const carte = h('div', { class: 'schema-branches' }, sc.branches.map((br, b) => h('div', { class: 'schema-branche' }, h('strong', {}, ...mixte(br.titre)),
    h('ul', {}, br.items.map((it, i) => {
      if (!trous.has(`${b}.${i}`)) return h('li', {}, ...mixte(it));
      const l = h('select', { 'aria-label': `Point manquant : ${br.titre}`, 'data-attendu': it }, h('option', { value: '' }, '…'), manquants.map((m) => h('option', { value: m }, m)));
      listes.push(l); return h('li', {}, l);
    })))));
  const bouton = h('button', { class: 'principal', type: 'button', onclick: () => {
    let n = 0;
    for (const l of listes) {
      const ok = l.value === l.dataset.attendu; n += ok; l.disabled = true; l.classList.add(ok ? 'juste' : 'faux');
      if (!ok) l.after(h('span', { class: 'petit corrige-trou' }, ' attendu : ', ...mixte(l.dataset.attendu)));
    }
    resultat.textContent = `${n} sur ${listes.length} retrouvé${n > 1 ? 's' : ''} de mémoire. La synthèse complète est ouverte ci-dessous.`;
    bouton.remove(); fini?.(n, listes.length); focaliser(resultat);
  } }, 'Vérifier mon schéma');
  return h('div', { class: 'bloc schema-album', 'data-schema': '' }, h('div', { class: 'surtitre' }, 'Schéma à reconstruire'), h('h3', {}, ...mixte(sc.titre)),
    h('p', { class: 'doux petit' }, 'Complétez de mémoire les cases vides, puis vérifiez. La synthèse complète s’ouvre ensuite. Rien n’est noté.'), carte, h('div', { class: 'actions' }, bouton), resultat);
}
function blocAlbum(a) {
  const fr = groupes(a.fr);
  const regle = h('details', { class: 'traduction regle-album', hidden: !!a.schema }, h('summary', {}, 'La règle'),
    h('ul', { class: 'album-regle' }, a.regle.split('\n').map((l) => h('li', {}, ...mixte(l)))));
  return h('div', { class: 'bloc fiche-album' }, dessinAlbum(a.dessin),
    h('div', { class: 'surtitre' }, 'Fiche de l’album'), h('h3', {}, a.titre),
    h('div', { class: 'album-texte', lang: 'ar', dir: 'rtl' }, groupes(a.ar).map((g) => h('div', { class: 'album-groupe' },
      g.map((l) => h('div', { class: `album-ligne ar${/؟$/.test(l) ? ' question' : ''}` }, motsTouchables(l), boutonSon(l)))))),
    h('p', { class: 'doux petit album-outils' }, 'Touchez un mot pour l’entendre et voir son sens.'),
    h('p', { class: 'sens-mot petit', hidden: true, role: 'status' }),
    h('details', { class: 'traduction' }, h('summary', {}, 'Traduction'),
      h('div', { class: 'album-trad' }, groupes(a.ar).map((g, i) => h('div', { class: 'album-groupe' }, g.map((l, k) => h('div', {},
        R().translit ? h('div', { class: 'translit' }, L.translitterer(l)) : null, h('div', { class: 'fr' }, fr[i]?.[k] ?? ''))))))),
    a.schema ? blocSchema(a.schema, () => { regle.hidden = false; regle.open = true; }) : null, regle,
    // Trois questions (globale, détail, réutilisation) : entraînement libre, rien n'est noté.
    a.questions ? h('details', { class: 'traduction questions-album' }, h('summary', {}, 'Trois questions sur la fiche'),
      ...a.questions.map((q) => { const z = h('div', { class: 'question-album' }, h('p', {}, h('strong', {}, ...consigne(q.consigne))));
        RENDUS[q.forme](q, () => {}, z); return z; })) : null);
}
function ecranAlbum(id) {
  const avec = index.seances.filter((s) => s.album);
  const x = id && avec.find((s) => s.id === id);
  if (x) return ficheAlbum(x);
  afficher(h('a', { href: '#/parcours', class: 'lien-retour' }, icone('retour'), 'Séances'), h('div', { class: 'surtitre' }, 'Une fiche par séance'), h('h1', {}, 'Album'),
    h('p', { class: 'doux' }, 'Une fiche par séance : un dessin, un texte court, la règle. Touchez une fiche pour la revoir.'),
    avec.length ? h('div', { class: 'grille-album' }, avec.map((s) => h('a', { class: `vignette-album${etat.seances[s.id] ? ' faite' : ''}`, href: `#/album/${s.id}` },
      dessinAlbum(s.album.dessin, 'album-mini'), h('strong', {}, s.album.titre),
      h('small', {}, `Séance ${s.n} · `, etat.seances[s.id] ? h('span', { class: 'ok' }, 'faite') : 'pas encore faite'))))
      : h('p', {}, 'Aucune fiche pour l’instant.'));
}
async function ficheAlbum(x) {
  let s;
  try { s = await chargerJson(`content/fr/seances/${x.id}.json`); }
  catch { if (location.hash === `#/album/${x.id}`) ecranErreurChargement(() => ficheAlbum(x), '#/album'); return; }
  if (location.hash !== `#/album/${x.id}`) return; // on a changé de page pendant le chargement
  remplirDico(s);
  palier = R().voyelles === 'toujours' ? 0 : L.PALIERS[royaume(s)] ?? 0;
  afficher(h('a', { href: '#/album', class: 'lien-retour' }, icone('retour'), 'Album'), h('div', { class: 'surtitre' }, `Séance ${s.n}`),
    h('h1', {}, ...mixte(s.titre_fr)), noteDecouverte(), blocAlbum(s.album), liensErreursSeance(s),
    h('div', { class: 'actions' }, h('a', { class: 'bouton large', href: `#/seance/${s.id}` }, 'Refaire la séance')));
}
// Erreurs personnelles d'une séance (mots ratés, compétences à reprendre) : lien direct vers « Mes erreurs » (V4, 5I).
function liensErreursSeance(s) {
  const mots = s.mots.filter((m) => etat.erreurs[m.ar] || etat.raisons?.[m.ar]).length;
  const comps = Object.values(etat.competences || {}).filter((c) => c.seance === s.id && c.ko > 0).length;
  return h('a', { class: 'lien-ligne', href: '#/erreurs', 'data-erreurs-seance': `${mots}/${comps}` }, icone('refaire'),
    h('span', {}, h('strong', {}, 'Mes erreurs sur cette séance'), h('span', { class: 'petit doux' }, mots || comps ? `${pluriel(mots, 'mot')} à consolider, ${pluriel(comps, 'point')} à reprendre` : 'Aucune erreur enregistrée pour l’instant')), icone('droite'));
}

const POSITIONS = ['seule', 'au début', 'au milieu', 'à la fin'];
const NON_LIEES = 'اأإآدذرزوؤء'; // lettres qui ne s'attachent jamais à la suivante
const formesDe = (l) => (NON_LIEES.includes(l) ? [l, l, `ـ${l}`, `ـ${l}`] : [l, `${l}ـ`, `ـ${l}ـ`, `ـ${l}`]);
// Tableau des 4 formes ; si la lettre a sa fiche (alphabet.json), on ajoute prononciation, tracé, pièges et l'exercice de tracé.
// fiche : écran de la lettre, dont le bloc « Écouter » porte déjà le nom et les positions. Dans la leçon, l'essentiel d'abord
// (la lettre, ses formes, ses sons) ; prononciation, tracé et feuille à imprimer se déplient.
function blocFormes(b) {
  const f = alphabet.get(b.formes[0]);
  const trace = h('div', { hidden: true });
  const details = f ? [detailsLettre(f),
    h('button', { class: 'large', onclick: () => feuilleEcriture(b.formes, f.nom) }, icone('imprimer'), 'Feuille d’écriture à imprimer (PDF)'),
    f.lettre !== 'ء' ? h('button', { class: 'large', onclick: (e) => { trace.hidden = !trace.hidden; if (!trace.firstChild) trace.append(zoneTrace(b.formes, { nom: f.nom, nomAr: f.nom_ar })); e.currentTarget.replaceChildren(icone('trace'), trace.hidden ? 'M’exercer à la tracer' : 'Fermer le tracé'); } }, icone('trace'), 'M’exercer à la tracer') : null,
    trace] : [];
  return h('div', { class: 'bloc fiche-lettre' },
    h('div', { class: 'ligne' }, ar(b.formes[0], b.fiche ? 'grand geant' : 'grand'), f && !b.fiche ? boutonSon(f.nom_ar) : null, h('div', { class: 'nom-lettre' }, h('strong', {}, b.nom), h('div', { class: 'doux petit' }, ...aere(b.fr)))),
    h('div', { class: 'formes', dir: 'rtl' }, b.formes.map((x, i) => h('div', {}, ar(x), h('div', { class: 'doux petit', dir: 'ltr' }, POSITIONS[i])))),
    b.formes[0] === b.formes[1] && b.formes[2] === b.formes[3] ? h('p', { class: 'petit doux', 'data-non-liante': '' }, 'Deux dessins seulement : cette lettre ne s’attache jamais à la suivante.') : null,
    ...(b.fiche ? [f ? pistesLettre(f) : null, ...details]
      : [f ? seriesSons(f, b.mot) : null, f ? h('details', { class: 'traduction savoir-plus' }, h('summary', {}, 'En savoir plus : prononcer, tracer'), b.plus ? h('p', {}, ...aere(b.plus)) : null, ...details) : null]));
}
// Séries Nom / Son / Mot (MAD-009) : une seule visible à la fois, seulement si chaque modèle sonore existe ; écoute seule (MAD-010).
// Son : les 7 positions de la fiche de la lettre (MAD-013).
function seriesSons(f, mot) {
  const series = [['Nom', [f.nom_ar]], ['Son', L.pistesLettre(f.lettre).positions.flatMap(([, , xs]) => xs)], ['Mot', mot ? [mot] : []]]
    .filter(([, xs]) => xs.length && xs.every((x) => lecteur.fichierDe(x)));
  if (!series.length) return null;
  const panneau = h('div', {});
  const onglets = series.map(([titre], n) => h('button', { type: 'button', 'data-serie': titre, onclick: () => montrer(n) }, titre));
  function montrer(n) {
    onglets.forEach((b, k) => b.setAttribute('aria-pressed', String(k === n)));
    panneau.replaceChildren(h('div', { class: 'cases', dir: 'rtl' }, series[n][1].map(caseSon)));
  }
  montrer(Math.max(0, seanceOuverte?.n > 1 ? series.findIndex(([titre]) => titre === 'Son') : 0)); // les voyelles s'apprennent à la séance 2 : avant, le nom seul
  return h('div', { class: 'series-sons' }, h('strong', {}, 'Touchez pour écouter'),
    h('div', { class: 'segments', role: 'group', 'aria-label': 'Série à écouter' }, onglets), panneau);
}
// Deux sons à distinguer (MAD-009) : une paire à la fois (ex. حَ/خَ, puis حِ/خِ, puis حَالٌ/خَالٌ). Sert aussi après une erreur d'écoute.
function blocContraste(b, lire = false) {
  const zone = h('div', {});
  const paire = (i) => {
    if (i) lecteur.arreter(); // paire suivante : l'ancienne paire ne repart pas (contre-audit MAD-009, C)
    zone.replaceChildren(h('div', { class: 'formes', dir: 'rtl', 'data-paire': i }, b.paires[i].map((t) => h('div', {}, ar(t, 'grand'), h('div', { class: 'translit', dir: 'ltr' }, L.translitterer(t)),
      h('div', { class: 'boutons-piste', dir: 'ltr' }, boutonSon(t), boutonLent(t))))),
      b.paires.length > 1 ? h('p', { class: 'doux petit' }, `Paire ${i + 1} sur ${b.paires.length}`) : '',
      i + 1 < b.paires.length ? h('button', { type: 'button', 'data-paire-suivante': '', onclick: () => paire(i + 1) }, 'Paire suivante') : '');
    if (lire && b.paires[i].every(sonDispo)) lecteur.plusTard(() => lecteur.suite(b.paires[i]), 300);
  };
  paire(0);
  return h('div', { class: 'bloc contraste-sons', 'data-contraste': '' }, h('strong', {}, b.titre), h('p', {}, ...aere(b.fr)), zone,
    b.paires.flat().every(sonDispo) ? null : h('p', { class: 'doux petit', 'data-ecoute': 'a-verifier' }, h('span', { class: 'mention' }, 'Écoute à vérifier'), ' Pas de son pour certaines paires sur cet appareil : la translittération reste approchée.'));
}
function detailsLettre(f) {
  const ligne = (nom, titre, texte) => texte ? h('div', { class: 'detail' }, h('span', { class: 'detail-icone' }, icone(nom)), h('div', {}, h('strong', {}, titre), h('div', {}, ...aere(texte)))) : null;
  return h('div', { class: 'details-lettre' },
    ligne('articulation', 'Où se prononce-t-elle ?', f.point),
    ligne('trace', 'Comment la tracer', f.trace),
    ligne('lien', 'Attache', NON_LIEES.includes(f.lettre) ? "Ne s'attache jamais à la lettre suivante (à sa gauche)." : "S'attache des deux côtés."),
    ligne('attention', 'Attention', f.attention));
}
// Feuille d'écriture A4 (portrait) : pour chaque forme, le modèle puis des lettres en pointillés à repasser, sur une ligne d'écriture.
async function feuilleEcriture(formes, nom) {
  const W = 1240, H = 1754, c = h('canvas', { width: W, height: H }), ctx = c.getContext('2d');
  await document.fonts?.load('120px "Noto Naskh Arabic"', formes.join('')).catch(() => {});
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#102d32'; ctx.font = '700 44px "Source Serif 4", Georgia, serif'; ctx.textAlign = 'left'; ctx.fillText(`Écrire la lettre ${nom}`, 90, 120);
  ctx.font = '400 26px Inter, sans-serif'; ctx.fillStyle = '#555';
  ctx.fillText('Repassez sur les lettres en pointillés, de droite à gauche, puis écrivez-les seul sur la ligne vide en dessous.', 90, 170);
  const ligneH = 370;
  formes.forEach((f, i) => {
    const y = 330 + i * ligneH;
    ctx.fillStyle = '#777'; ctx.font = '400 24px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(POSITIONS[i], 90, y - 120);
    ctx.strokeStyle = '#c5a36a'; ctx.lineWidth = 2; ctx.setLineDash([]);
    for (const dy of [0, 140]) { ctx.beginPath(); ctx.moveTo(90, y + dy); ctx.lineTo(W - 90, y + dy); ctx.stroke(); }
    ctx.font = '130px "Noto Naskh Arabic", serif'; ctx.textAlign = 'center'; ctx.direction = 'rtl';
    for (let k = 0; k < 6; k++) {
      const x = W - 170 - k * 180;
      if (k === 0) { ctx.fillStyle = '#102d32'; ctx.fillText(f, x, y); }
      else { ctx.setLineDash([6, 8]); ctx.strokeStyle = '#9aa5a7'; ctx.lineWidth = 2; ctx.strokeText(f, x, y); ctx.setLineDash([]); }
    }
    ctx.direction = 'ltr';
  });
  ctx.fillStyle = '#999'; ctx.font = '400 20px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('MADINA · Mon arabe de Médine', W / 2, H - 60);
  c.toBlob(async (b) => telecharger(new Blob([L.pdfDepuisJpeg(new Uint8Array(await b.arrayBuffer()), W, H, 595, 842)], { type: 'application/pdf' }), `madina-ecriture-${nom.replace(/[^a-zà-ÿ]/gi, '')}.pdf`), 'image/jpeg', 0.9);
}
// Tracé au doigt sur la lettre en filigrane (aucune correction automatique : on compare à l'œil).
// Tracé en cinq temps (V4, 5D) : observer, repasser, copier, de mémoire, dictée. La comparaison avec le modèle est une
// autoévaluation : l'application ne juge pas la main, rien n'est noté. Observer = la lettre apparaît de droite à gauche
// (shortcut: révélation du dessin entier, pas l'ordre réel des traits ; à remplacer par des tracés animés trait par trait).
const TEMPS_TRACE = [['observer', 'Observer'], ['repasser', 'Repasser'], ['copier', 'Copier'], ['memoire', 'De mémoire'], ['dictee', 'Dictée']];
function zoneTrace(formes, { nom = '', nomAr = '' } = {}) {
  const T = 600, c = h('canvas', { class: 'trace', width: T, height: T, role: 'img', 'aria-label': 'Zone de tracé : écrivez la lettre avec le doigt ou la souris (pas de saisie au clavier ; la feuille d’écriture à imprimer la remplace)', 'aria-describedby': 'consigne-trace' });
  const ctx = c.getContext('2d');
  let forme = formes[0], temps = 'repasser', dernier = null, anim = null;
  const modele = h('div', { class: 'modele-trace', hidden: true }, ar(forme, 'grand'));
  const consigne = h('p', { class: 'petit doux', role: 'status', id: 'consigne-trace' });
  const comparaison = h('div', { class: 'comparaison-trace', hidden: true });
  const glyphe = (couleur) => { ctx.fillStyle = couleur; ctx.font = '300px "Noto Naskh Arabic", serif'; ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.fillText(forme, T / 2, 380); };
  const fond = () => {
    cancelAnimationFrame(anim); ctx.clearRect(0, 0, T, T);
    ctx.strokeStyle = 'rgba(0, 0, 0, .15)'; ctx.lineWidth = 3; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(30, 380); ctx.lineTo(T - 30, 380); ctx.stroke(); ctx.setLineDash([]);
  };
  const TEXTES = {
    observer: 'Regardez la lettre apparaître, de droite à gauche, comme on l’écrit. Puis passez à « Repasser ».',
    repasser: 'Repassez sur la lettre avec le doigt (ou la souris), de droite à gauche.',
    copier: 'Le modèle est au-dessus : recopiez-le dans le cadre vide.',
    memoire: 'Sans modèle : écrivez la lettre de mémoire, puis comparez.',
    dictee: sonDispo(nomAr) ? 'Écoutez le nom de la lettre, puis écrivez-la sans modèle.' : `Écrivez la lettre « ${nom} » sans modèle (son indisponible : le nom est écrit en lettres latines).`,
  };
  const preparer = () => {
    fond(); comparaison.hidden = true; comparaison.replaceChildren();
    modele.replaceChildren(ar(forme, 'grand')); modele.hidden = temps !== 'copier';
    consigne.textContent = TEXTES[temps];
    if (temps === 'repasser') glyphe('rgba(36, 107, 97, .18)');
    if (temps === 'observer') {
      const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches, debut = performance.now();
      const pas = (t) => {
        const k = reduit ? 1 : Math.min(1, (t - debut) / 1600);
        fond(); ctx.save(); ctx.beginPath(); ctx.rect(T * (1 - k), 0, T * k, T); ctx.clip(); glyphe('#102d32'); ctx.restore();
        if (k < 1) anim = requestAnimationFrame(pas);
      };
      anim = requestAnimationFrame(pas);
    }
    if (temps === 'dictee' && nomAr && sonDispo(nomAr)) lecteur.plusTard(() => parler(nomAr), 200);
  };
  document.fonts?.load('300px "Noto Naskh Arabic"').then(preparer).catch(() => {});
  const pos = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) * T) / r.width, ((e.clientY - r.top) * T) / r.height]; };
  c.addEventListener('pointerdown', (e) => { if (temps === 'observer') return; c.setPointerCapture(e.pointerId); dernier = pos(e); });
  c.addEventListener('pointermove', (e) => {
    if (!dernier) return;
    const p = pos(e);
    ctx.strokeStyle = '#121016'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...dernier); ctx.lineTo(...p); ctx.stroke(); dernier = p;
  });
  for (const t of ['pointerup', 'pointercancel', 'pointerleave']) c.addEventListener(t, () => { dernier = null; });
  // Comparer : le modèle se superpose au tracé ; l'élève juge lui-même (autoévaluation, rien n'est noté).
  const comparer = () => {
    glyphe('rgba(36, 107, 97, .35)');
    comparaison.hidden = false;
    comparaison.replaceChildren(h('p', { class: 'petit' }, h('strong', {}, 'Autoévaluation. '), 'Le modèle est posé sur votre tracé. Regardez le corps, la place sur la ligne et les points. L’application ne juge pas votre main : rien n’est noté.'),
      h('div', { class: 'actions' }, h('button', { type: 'button', onclick: () => { temps = 'repasser'; maj(); } }, 'Repasser encore'), h('button', { type: 'button', onclick: preparer }, 'Recommencer')));
  };
  const onglets = TEMPS_TRACE.map(([k, t]) => h('button', { type: 'button', 'data-temps': k, 'aria-pressed': String(k === temps), onclick: () => { temps = k; maj(); } }, t));
  const maj = () => { onglets.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.temps === temps))); boutonComparer.hidden = !['copier', 'memoire', 'dictee'].includes(temps); ecoute.hidden = temps !== 'dictee' || !sonDispo(nomAr); preparer(); };
  const boutonComparer = h('button', { type: 'button', class: 'principal', onclick: comparer }, 'Comparer avec le modèle');
  const ecoute = h('button', { type: 'button', onclick: (e) => parler(nomAr, e.currentTarget) }, icone('son'), 'Réécouter');
  const choix = formes.map((x, i) => h('button', { class: i ? '' : 'choisi', 'aria-pressed': String(!i), onclick: (e) => { forme = x; choix.forEach((b) => { b.classList.remove('choisi'); b.setAttribute('aria-pressed', 'false'); }); e.currentTarget.classList.add('choisi'); e.currentTarget.setAttribute('aria-pressed', 'true'); preparer(); } },
    ar(x, 'petit'), h('span', { class: 'petit' }, ` ${POSITIONS[i]}`)));
  const zone = h('div', { class: 'zone-trace' },
    h('div', { class: 'temps-trace', role: 'group', 'aria-label': 'Étapes du tracé' }, onglets), consigne,
    h('div', { class: 'choix-forme' }, choix), modele, c, comparaison,
    h('div', { class: 'actions' }, ecoute, boutonComparer, h('button', { onclick: preparer }, 'Effacer')),
    h('p', { class: 'petit doux' }, 'Écrivez-la aussi sur papier : la feuille d’écriture à imprimer reste disponible.'));
  maj();
  return zone;
}
// Schéma « mot à mot » : chaque morceau arabe avec son sens dessous, puis le sens de l'ensemble.
function blocDecomposition(b) {
  return h('div', { class: 'bloc decomposition' },
    h('div', { class: 'surtitre' }, ...mixte(b.titre || 'Mot à mot')),
    h('div', { class: 'dec-parties', dir: 'rtl' }, b.parties.flatMap((p, i) => [i ? h('span', { class: 'dec-plus', 'aria-hidden': 'true' }, '+') : null,
      h('div', { class: 'dec-partie' }, ar(p.ar, 'grand'), h('div', { class: 'dec-fr', dir: 'ltr' }, ...mixte(p.fr)))])),
    b.sens ? h('div', { class: 'dec-sens' }, h('span', { 'aria-hidden': 'true' }, '= '), ...mixte(b.sens), ' ', boutonSon(b.parties.map((p) => p.ar).join(''))) : null,
    b.note ? h('p', { class: 'doux petit' }, ...aere(b.note)) : null);
}
// Carte mentale : une idée au centre, des branches autour, reliées par des traits dessinés après la mise en page.
function blocCarte(b) {
  const centre = h('div', { class: 'cm-centre' }, b.centre ? ar(b.centre, 'grand') : null, h('div', {}, ...mixte(b.fr)));
  const branches = b.branches.map((br, i) => h('div', { class: `cm-branche c${i % 6}` }, h('strong', {}, ...mixte(br.titre)),
    h('ul', {}, br.items.map((x) => h('li', {}, ...mixte(x))))));
  const moitie = Math.ceil(branches.length / 2);
  if (moitie % 2) branches[moitie - 1].classList.add('large');
  if ((branches.length - moitie) % 2) branches.at(-1).classList.add('large');
  const traits = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  traits.setAttribute('class', 'cm-traits'); traits.setAttribute('aria-hidden', 'true');
  const carte = h('div', { class: 'carte-mentale', role: 'group', 'aria-label': 'Carte mentale' }, traits, ...branches.slice(0, moitie), centre, ...branches.slice(moitie));
  const dessiner = () => {
    const o = carte.getBoundingClientRect(), c = centre.getBoundingClientRect();
    if (!o.width) return;
        traits.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
    // Chaque branche est reliée à la case voisine en direction du centre (ou au centre) : les traits ne traversent aucune case.
    const boites = [centre, ...branches].map((e) => e.getBoundingClientRect());
    const n = (v) => v.toFixed(1);
    traits.innerHTML = branches.map((br, i) => { // nombres seulement : aucun texte inséré
      const r = boites[i + 1], haut = i < moitie, x = r.left + r.width / 2;
      const proches = boites.filter((q) => q !== r && q.left < x && q.right > x && (haut ? q.top >= r.bottom - 1 && q.top <= c.top : q.bottom <= r.top + 1 && q.bottom >= c.bottom));
      const cible = proches.sort((a, b) => (haut ? a.top - b.top : b.bottom - a.bottom))[0] || c;
      const x2 = Math.min(Math.max(x, cible.left + 18), cible.right - 18);
      const y1 = (haut ? r.bottom : r.top) - o.top, y2 = (haut ? cible.top : cible.bottom) - o.top, my = (y1 + y2) / 2;
      return `<path class="c${i % 6}" d="M${n(x - o.left)} ${n(y1)}C${n(x - o.left)} ${n(my)} ${n(x2 - o.left)} ${n(my)} ${n(x2 - o.left)} ${n(y2)}"/>`;
    }).join('');
  };
  suivi(new ResizeObserver(dessiner)).observe(carte);
  return h('div', { class: 'bloc bloc-carte' }, h('div', { class: 'surtitre' }, 'Synthèse'), carte);
}

// ---------- Cartes ----------
// note : 0 À revoir, 1 Difficile, 2 Bien, 3 Facile (false = erreur d'exercice). Une réponse juste en révision
// fait baisser le compteur d'erreurs : à 0, le mot sort des points faibles.
// mod : modalité de la réponse (reconnaissance, écriture, écoute, réemploi) ; src : révision ou exercice ;
// repasse : carte ratée revue dans la même révision (aucun effet : le rappel du lendemain reste, rien n'est compté deux fois).
// Renvoie false si la réponse n'a rien changé (reprise immédiate, ou plafond du jour atteint : entraînement libre).
function noterCarte(motAr, note, { mod = null, src = 'revision', repasse = false, seance = null } = {}) {
  const date = L.aujourdhui(), r = L.effetNote(etat.cartes[motAr], note, date, R().delais, { repasse });
  if (repasse) return false;
  // Plafond commun (V26), contrôlé ici pour toutes les entrées (Cartes, Rappel, révision R, Mes erreurs, autre onglet) :
  // au-delà, une réponse de révision ne change ni la carte, ni le compteur, ni les difficultés.
  const libre = note !== false && r.change && plafondAtteint();
  // Journal (P-02) : toute réponse notée y entre, même en entraînement libre (la boîte ne bouge alors pas).
  ({ journal: etat.journal, resume: etat.journalResume } = L.ajouterJournal(etat.journal, L.entreeJournal({ t: Date.now(), mot: motAr, note,
    avant: etat.cartes[motAr], apres: r.change && !libre ? r.carte : etat.cartes[motAr], mod, latence: performance.now() - debutEcran }), etat.journalResume));
  if (libre) return false;
  // Carte pas encore due (révision R, Mes erreurs) : une réponse juste ne la fait pas monter ; une erreur compte.
  if (r.change) etat.cartes[motAr] = r.carte;
  if (r.change && note !== false) etat.revues = { [date]: ((etat.revues || {})[date] || 0) + 1 }; // plafond du jour, toutes ouvertures comprises
  // Difficulté par compétence (V27) : seule une activité de la même compétence la consolide.
  if (mod) {
    const x = L.noterRaison(etat.raisons?.[motAr], mod, note === false ? 0 : note, date, { src, seance });
    if (Object.keys(x).length) (etat.raisons ||= {})[motAr] = x; else delete etat.raisons?.[motAr];
  }
  if (!note) etat.erreurs[motAr] = (etat.erreurs[motAr] || 0) + 1;
  else if (etat.erreurs[motAr] && --etat.erreurs[motAr] <= 0) delete etat.erreurs[motAr];
  return true;
}
// Compteur du jour relu sur l'appareil avant chaque décision : un autre onglet a pu réviser entre-temps.
function revuesFraiches() {
  try { etat.revues = L.fusionRevues(etat.revues, JSON.parse(localStorage.getItem(CLE))?.revues, L.aujourdhui()); } catch { /* sauvegarde illisible : le compteur de cet onglet reste */ }
  return etat.revues;
}
const plafondAtteint = () => L.resteRevisions(R().revisionsMax, revuesFraiches(), L.aujourdhui()) <= 0;
const delaiTexte = (d) => (d <= 0 ? 'aujourd’hui' : d === 1 ? 'demain' : `${d} jours`);
const resteJour = () => L.resteRevisions(R().revisionsMax, revuesFraiches(), L.aujourdhui()); // révisions encore possibles aujourd'hui
// Ce que la carte permet ici : voix, phrase d'exemple, pluriel, masdar ; expression longue = à dire ; règle = une seule forme.
const dispoCarte = (k) => { const m = motDe(k) || { ar: k }; return { voix: sonDispo(m.ar), phrase: phrasesDe(k).length > 0, pluriel: !!m.pluriel && !!motDe(m.pluriel), masdar: !!m.masdar, long: L.squelette(m.ar).length > 12, regle: regles.has(k) }; };
function introduireNouveaux() {
  const date = L.aujourdhui();
  const retard = L.cartesDues(etat.cartes, date, Infinity).length;
  const plafond = L.plafondNouveaux(R().nouveauxMax, R().minParJour, retard);
  freinRetard = plafond < L.plafondNouveaux(R().nouveauxMax, R().minParJour) ? retard : 0;
  const r = L.nouveauxDuJour(etat, date, plafond);
  Object.assign(etat, { cartes: r.cartes, enAttente: r.enAttente, introduits: r.introduits });
  return r.n;
}
const bandeauLibre = () => h('p', { class: 'bandeau-libre petit', role: 'status', 'data-libre': '' }, `Plafond du jour atteint (${R().revisionsMax} révisions) : entraînement libre, sans effet sur le calendrier des cartes ni sur le compteur.`);
// Révision : une carte ratée revient après deux autres, sous une autre forme si possible (une fois).
// libre = entraînement : ne change pas le calendrier des cartes.
// Sens de la carte (selon sa boîte) : arabe → français, français → arabe écrit, écoute → sens, phrase à trou.
const phrasesDe = (motAr) => phrases.filter((p) => p.mots.includes(motAr));
const LETTRES_PIEGES = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
// Lettres à toucher (cartes « français → arabe », exercice « écrire ») : lettres du mot mêlées à 3 lettres pièges.
// Lettres du mot sans voyelles, hamza gardée (أَيْنَ → أ ي ن) : on apprend la bonne orthographe.
const lettresDe = (t) => [...t.replace(/[\u064B-\u065F\u0670\u0640؟،.!?\s]/g, '')];
// imposes : lettres pièges choisies (par exemple ي et ا contre و) ; signes : les voyelles se posent aussi, chacune après sa
// lettre, et sont comparées (F3 : produire le signe, pas seulement le reconnaître).
const SIGNES_TUILES = 'ًٌٍَُِّْ';
function clavierLettres(motAr, { imposes = [], signes = false } = {}) {
  const lettres = signes ? [...motAr.replace(/[\u0653-\u065F\u0670\u0640؟،.!?\s]/g, '')] : lettresDe(motAr);
  const autres = (liste, n) => melanger([...liste].filter((x) => !lettres.includes(x) && !imposes.includes(x))).slice(0, n);
  const nSignes = imposes.filter((x) => SIGNES_TUILES.includes(x)).length;
  const pieges = [...imposes, ...autres(LETTRES_PIEGES, Math.max(0, 3 - (imposes.length - nSignes))), ...(signes ? autres(SIGNES_TUILES, Math.max(0, 2 - nSignes)) : [])];
  const vu = (x) => (SIGNES_TUILES.includes(x) ? 'ـ' + x : x); // un signe seul se montre sur un trait d'attente
  const reponse = h('div', { class: 'reponse', role: 'group', 'aria-label': 'Votre réponse' });
  const tuiles = h('div', { class: 'tuiles' }, melanger([...lettres, ...pieges]).map((x) => {
    const t = h('button', { type: 'button', class: 'ar', lang: 'ar', 'data-v': x, onclick: () => { t.disabled = true; const posee = h('button', { type: 'button', class: 'ar', lang: 'ar', 'data-v': x, onclick: (e) => { e.currentTarget.remove(); t.disabled = false; focaliser(t); } }, vu(x)); reponse.append(posee); focaliser(posee); } }, vu(x));
    return t;
  }));
  return { reponse, tuiles, juste: () => [...reponse.children].map((b) => b.dataset.v).join('') === lettres.join(''),
    bloquer: () => [...tuiles.children, ...reponse.children].forEach((b) => { b.disabled = true; }) };
}
// Mots de sens proche (« enseignant » / « professeur ») : la carte français → arabe donne la première lettre.
const motsCles = (fr) => fr.toLowerCase().split(/[^a-zà-ÿ]+/).filter((w) => w.length > 3);
const ambigu = (m) => [...mots.values()].some((x) => x.ar !== m.ar && x.cat !== 'lettre' && etat.cartes[x.ar] && motsCles(x.fr).some((w) => motsCles(m.fr).includes(w)));
function revision(liste, fin, { libre = false, entete = (i, n) => barreHaut(i / n, `${i} / ${n}`) } = {}) {
  const file = [...liste], deuxieme = new Set(), rates = new Map(); // rates : forme ratée, pour présenter une autre forme ensuite
  let i = 0;
  const suivante = () => {
    if (i >= file.length) return fin();
    const motAr = file[i++], m = motDe(motAr) || { ar: motAr, fr: '' }, rg = regles.get(motAr);
    const carte = etat.cartes[motAr] || { box: 1 }, dispo = dispoCarte(motAr), repasse = deuxieme.has(motAr), raison = etat.raisons?.[motAr];
    // Plafond du jour atteint (V26) : la suite est un entraînement libre, annoncé, sans effet sur le calendrier ni le compteur.
    let gratuit = libre || (!repasse && plafondAtteint());
    let sens = rg ? 'regle' : L.sensCarte(carte, Math.random, dispo);
    // Juste après un échec : une autre forme que celle ratée ; à distance : la plus ancienne difficulté que la carte peut reprendre ici.
    if (repasse) sens = L.sensVariante(rates.get(motAr), dispo) || sens;
    else if (raison && !libre) sens = L.sensReprise(L.modaliteAReprendre(raison, dispo), dispo) || sens;
    if (sens === 'fr-ar' && dispo.long) sens = 'fr-ar-oral'; // expression longue : retrouvée de mémoire, en silence, au lieu d'être écrite lettre à lettre (nom historique)
    const zone = h('div', {});
    const consignes = {
      regle: 'Répondez de mémoire, puis vérifiez.',
      'ar-fr': m.cat === 'lettre' ? 'Quelle est cette lettre ? Quel son fait-elle ?' : 'Que veut dire ce mot ?',
      'fr-ar': m.cat === 'lettre' ? 'Écrivez la lettre qui fait ce son.' : 'Écrivez-le en arabe : touchez les lettres dans l’ordre.',
      'fr-ar-oral': 'Retrouvez-le en arabe de mémoire (dans votre tête ou sur papier), puis vérifiez.',
      ecoute: m.cat === 'lettre' ? 'Écoutez : quelle est cette lettre ?' : 'Écoutez : que veut dire ce mot ?',
      phrase: 'Quel mot manque dans la phrase ?',
      pluriel: 'Quel est le pluriel de ce mot ? Retrouvez-le de mémoire, puis vérifiez.',
      masdar: 'Quel est le nom d’action (masdar) de ce verbe ? Retrouvez-le de mémoire, puis vérifiez.',
    };
    const p = sens === 'phrase' ? melanger(phrasesDe(motAr))[0] : null;
    const question = {
      regle: () => h('div', { class: 'fr question-fr' }, ...mixte(rg.q)),
      'ar-fr': () => h('div', {}, h('div', {}, ar(m.ar, 'geant')), boutonSon(m.ar, true)),
      'fr-ar': () => h('div', {}, h('div', { class: 'fr question-fr' }, m.fr), ambigu(m) ? h('p', { class: 'doux petit' }, 'Indice : le mot commence par ', ar(lettresDe(m.ar)[0], 'petit')) : null),
      pluriel: () => h('div', {}, h('div', {}, ar(m.ar, 'geant')), h('p', { class: 'doux' }, m.fr)),
      masdar: () => h('div', {}, h('div', {}, ar(m.ar, 'geant')), h('p', { class: 'doux' }, m.fr)),
      'fr-ar-oral': () => h('div', { class: 'fr question-fr' }, m.fr),
      ecoute: () => h('div', { class: 'centre' }, h('button', { class: 'son rond grand-son', type: 'button', 'aria-label': 'Écouter', onclick: (e) => parler(m.ar, e.currentTarget, voixMuette, null, carteEntendue) }, icone('son'))),
      phrase: () => h('div', {}, h('div', {}, ar(p.ar.split(/\s+/).map((t) => (t.replace(/[؟،.!]/g, '') === motAr ? t.replace(motAr, '……') : t)).join(' '), 'grand')),
        h('p', { class: 'doux' }, `« ${p.fr} »`)),
    }[sens]();
    afficher(
      entete(i - 1, file.length),
      repasse ? h('div', { class: 'badge-ancien', 'data-repasse': sens }, icone('refaire'), sens !== rates.get(motAr) ? 'Nouvel essai : même mot, autre forme' : 'Nouvel essai') : null,
      gratuit && !libre ? bandeauLibre() : null,
      h('div', { class: 'carte-revision' }, rg ? h('div', { class: 'surtitre' }, 'Règle') : null,
        m.img && !rg && sens !== 'ecoute' ? vignette(m.img) : null, question,
        h('p', { class: 'doux petit' }, consignes[sens])),
      zone);
    // Voix qui ne répond pas (V25) : l'écoute est « à vérifier », sans note ; la carte garde boîte, échéance et compteurs.
    function voixMuette(pasFinie = false) {
      if (!zone.isConnected || zone.dataset.ecoute) return;
      zone.dataset.ecoute = 'a-verifier';
      const continuer = h('button', { class: 'principal large', onclick: () => suivante() }, 'Continuer');
      zone.replaceChildren(h('div', { class: 'retour', role: 'status' }, h('strong', {}, 'Écoute à vérifier'),
        h('p', {}, `${pasFinie === true ? 'Le son n’a pas été entendu jusqu’au bout' : 'Le son n’a pas pu être lu'} : cette écoute ne compte ni comme réussie ni comme ratée. La carte garde sa boîte et sa date.`)),
      h('div', { class: 'actions' }, continuer));
      focaliser(continuer, { doux: true }); // échec de son asynchrone : ne pas arracher un focus parti ailleurs
    }
    let lue = false, figee; function carteEntendue() { lue = true; } // figee : lecture constatée à l'ouverture de la réponse (contre-audit MAD-009, A)
    if (sens === 'ecoute') lecteur.plusTard(() => parler(m.ar, document.querySelector('.grand-son'), voixMuette, null, carteEntendue), 300);
    else if (sens === 'ar-fr') lireAuto(m.ar);
    // Réponse à construire (écrit, phrase) : juste → Difficile / Bien / Facile ; faux → la carte repart en boîte 1.
    const verdict = (juste) => {
      lireAuto(m.ar);
      const boutonsNotes = notes(juste ? [1, 2, 3] : [0]);
      zone.replaceChildren(h('div', { class: `retour ${juste ? 'juste' : 'faux'}`, role: 'status' }, icone(juste ? 'coche' : 'refaire', 'icone marque-retour'), h('strong', {}, juste ? 'Juste' : 'Pas tout à fait')),
        carteMot(m), boutonsNotes);
      focaliser(premierBouton(boutonsNotes)); // E-07 : le choix répondu disparaît, la note prend le focus
    };
    if (sens === 'fr-ar') {
      const c = clavierLettres(m.ar);
      zone.append(c.reponse, c.tuiles, h('div', { class: 'actions' },
        h('button', { onclick: () => verdict(false) }, 'Je ne sais pas'),
        h('button', { class: 'principal', onclick: () => verdict(c.juste()) }, 'Vérifier')));
    } else if (sens === 'phrase') {
      const autres = melanger([...new Set(phrases.flatMap((x) => x.mots))].filter((x) => x !== motAr && mots.get(x)?.cat === m.cat)).slice(0, 2);
      const pris = autres.length < 2 ? melanger([...new Set(phrases.flatMap((x) => x.mots))].filter((x) => x !== motAr)).slice(0, 2) : autres;
      zone.append(h('div', { class: 'choix' }, melanger([motAr, ...pris]).map((x) => h('button', { class: 'ar', lang: 'ar', onclick: () => verdict(x === motAr) }, x))));
    } else {
      zone.append(h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => {
        figee = lue; if (!rg) lireAuto(m.ar);
        const boutonsNotes = notes([0, 1, 2, 3]);
        zone.replaceChildren(rg ? h('div', { class: 'carte-mot regle' }, h('div', { class: 'surtitre' }, 'Réponse'), h('p', {}, ...aere(rg.r))) : carteMot(m), boutonsNotes);
        focaliser(premierBouton(boutonsNotes)); // E-07 : « Voir la réponse » remplacé, première note focalisée
      } }, 'Voir la réponse')));
    }
    // Boutons de note, de même poids ; sous chacun, le délai avant la prochaine révision.
    function notes(choix) {
      // Plafond atteint pendant que la carte était affichée (autre onglet) : annoncé ici, sans délai sous les boutons.
      if (!gratuit && !repasse && plafondAtteint()) { gratuit = true; zone.before(bandeauLibre()); }
      return h('div', { class: `notes n${choix.length}` }, choix.map((n) => h('button', { type: 'button', class: 'note', onclick: () => noter(n) },
        h('span', {}, choix.length === 1 ? 'Continuer' : L.NOTES[n]),
        // le délai réellement appliqué (L.effetNote) : carte pas encore due ou reprise immédiate = échéance inchangée, dite telle quelle
        !gratuit ? h('small', { 'data-delai': '' }, delaiBouton(n)) : null)));
    }
    function delaiBouton(n) {
      const c = etat.cartes[motAr], auj = L.aujourdhui(), d = L.delaiAffiche(c, n, auj, R().delais, { repasse });
      return d !== null ? delaiTexte(d) : c?.due ? `inchangée : ${delaiTexte(L.ecartJours(auj, c.due))}` : 'inchangée';
    }
    function noter(n) {
      if (sens === 'ecoute' && !(figee ?? lue)) return voixMuette(true); // F1 : pas de note d'écoute sans lecture allée au bout
      if (!gratuit) noterCarte(motAr, n, { mod: L.modaliteSens(sens), repasse });
      // échec : la même carte revient après deux autres (si possible), sous une autre forme ; puis demain (boîte 1)
      if (!n && !repasse) { deuxieme.add(motAr); rates.set(motAr, sens); file.splice(Math.min(i + 2, file.length), 0, motAr); }
      sauver(); suivante();
    }
  };
  suivante();
}

// ---------- Exercices : 7 formes ----------
// Chaque rendu appelle fini(juste) une fois la réponse donnée et le corrigé lu.
// Comment réussir une question semblable (arbitrage du 12 décembre 2026) : le conseil de la compétence de la question.
// Item repris d'une autre séance (révision, approfondir) : le conseil vient de sa séance d'origine (G5).
const conseilBloc = () => {
  const o = itemCourant?._seance ? { conseils: itemCourant._conseils, competence: itemCourant._central } : seanceOuverte;
  const c = itemCourant && o?.conseils?.[itemCourant.comp || o.competence];
  return c ? h('p', { class: 'conseil petit', 'data-conseil': '' }, h('span', { class: 'conseil-titre' }, 'Pour une question semblable : '), ...aere(c)) : null;
};
function retour(juste, corrige, fini) {
  const bouton = h('button', { class: 'principal large', onclick: () => fini(juste) }, 'Continuer');
  const b = h('div', { class: `retour ${juste ? 'juste' : 'faux'}`, role: 'status' },
    icone(juste ? 'coche' : 'refaire', 'icone marque-retour'), h('div', {}, h('strong', {}, juste ? 'Juste' : 'Pas tout à fait'), juste ? [' ', h('span', { class: 'petit' }, itemCourant?._reessai ? 'Bien rattrapé.' : 'Bien vu.')] : null),
    corrige ? h('div', { class: 'corrige' }, ...aere(corrige)) : null, juste ? null : conseilBloc(), // juste : on passe vite à la suite
    !juste && itemCourant?._suite ? h('p', { class: 'petit suite-erreur', 'data-suite-erreur': '' }, itemCourant._suite) : null);
  focaliser(bouton);
  setTimeout(() => b.scrollIntoView?.({ block: 'nearest' }), 0); // « Continuer » reste collé en bas : le retour doit se voir aussi
  return [b, h('div', { class: 'actions pied' }, bouton)];
}
function enonce(item) {
  return h('div', { class: 'centre' },
    item.img ? vignette(item.img) : null,
    item.indice ? h('div', { class: 'doux petit' }, ...mixte(item.indice)) : null,
    item.ar && item.forme !== 'rapide' ? h('div', {}, arP(item.ar, 'grand'), item.forme === 'completer' ? null : boutonSon(item.ar)) : null,
    item.ar && R().translit && !ecriture && item._type !== 'ecriture' && !(enQuiz && !R().translitQuiz) && !['completer', 'rapide'].includes(item.forme) && !L.translitTrahit(item) ? h('div', { class: 'translit' }, L.translitterer(item.ar)) : null);
}
function exChoix(item, fini, zone) {
  const images = item.forme === 'ecoute';
  const vignettes = item.choix.every((c) => imageDe(c)); // choix en images (écoute d'un mot, lecture d'une phrase : MAD-013) ; des mots gardent des boutons normaux
  const ordre = melanger(item.choix.map((c, i) => i));
  const boutons = ordre.map((i) => {
    const c = item.choix[i], estAr = /[ء-ي]/.test(c) && !/[A-Za-zÀ-ÿ]/.test(c); // texte mêlé (« C'est هَٰذَا. ») : arabe isolé
    if (vignettes) return h('button', { onclick: () => choisir(i) }, image(c));
    return h('button', { class: estAr ? 'ar' : '', lang: estAr ? 'ar' : null, onclick: () => choisir(i) }, ...(estAr ? [c] : mixte(c)));
  });
  // Voix détectée qui échoue : on passe à la voie sans son, et la réponse est « à vérifier » (ni réussite ni échec auditif).
  const echec = () => { if (item._voixEchouee || !ecoute?.isConnected) return; item._voixEchouee = true; ecoute.replaceWith(sansVoix(item.audio, 'Choisissez ce qui se prononce ainsi.', true)); };
  const grand = () => h('button', { class: 'principal son-grand', onclick: (e) => parler(item.audio, e.currentTarget, echec, null, entendu(item, zone)) }, icone('son'), 'Écouter');
  const ecoute = images ? h('div', { class: 'centre' },
    sonDispo(item.audio) ? grand() : enAttente(item.audio, sansVoix(item.audio, 'Choisissez ce qui se prononce ainsi.'), grand)) : null;
  if (ecoute) zone.append(ecoute);
  zone.append(h('div', { class: `choix ${vignettes ? 'images' : ''}` }, boutons));
  if (images && sonDispo(item.audio)) lecteur.plusTard(() => parler(item.audio, null, echec, null, entendu(item, zone)), 300);
  function choisir(i) {
    const juste = i === item.rep;
    boutons.forEach((b, k) => { b.disabled = true; if (ordre[k] === item.rep) b.classList.add('juste'); else if (ordre[k] === i) b.classList.add('faux'); });
    const [b, suite] = retour(juste, item.corrige, fini);
    zone.append(...[b, !juste && item.compare ? blocContraste({ titre: 'Réécoutez les deux', ...item.compare }, true) : null, suite].filter(Boolean)); // après une erreur : les deux sons, la différence, puis un autre exemple (variante)
  }
}
function exVraiFaux(item, fini, zone) {
  const boutons = [true, false].map((v) => h('button', { onclick: () => choisir(v) }, v ? 'Vrai' : 'Faux'));
  zone.append(h('div', { class: 'actions' }, boutons));
  function choisir(v) {
    const juste = v === item.rep;
    boutons.forEach((b, k) => { b.disabled = true; const val = k === 0; if (val === item.rep) b.classList.add('juste'); else if (val === v) b.classList.add('faux'); });
    zone.append(...retour(juste, item.corrige, fini));
  }
}
function exRelier(item, fini, zone) {
  let erreurs = 0, restant = item.paires.length, choisiG = null;
  const gauche = melanger(item.paires.map((p, i) => ({ i, t: p[0] }))).map((x) =>
    Object.assign(h('button', { class: 'ar', lang: 'ar', onclick: () => clicG(x.i, gauche) }, x.t), { idx: x.i }));
  const droite = melanger(item.paires.map((p, i) => ({ i, t: p[1] }))).map((x) =>
    Object.assign(h('button', { onclick: (ev) => clicD(x.i, ev.currentTarget) }, x.t), { idx: x.i }));
  zone.append(h('div', { class: 'colonnes' }, h('div', { class: 'pile' }, gauche), h('div', { class: 'pile' }, droite)));
  function clicG(i) {
    choisiG = i;
    gauche.forEach((b) => { b.classList.toggle('choisi', b.idx === i); b.setAttribute('aria-pressed', b.idx === i); });
  }
  function clicD(i, bouton) {
    if (choisiG === null) return;
    if (i === choisiG) {
      const bg = gauche.find((b) => b.idx === i);
      [bg, bouton].forEach((b) => { b.classList.remove('choisi'); b.classList.add('relie'); b.disabled = true; });
      choisiG = null;
      if (--restant === 0) zone.append(...retour(erreurs === 0, item.corrige + (erreurs ? ` (${erreurs} erreur${erreurs > 1 ? 's' : ''} en chemin)` : ''), fini));
      else focaliser(gauche.find((b) => !b.disabled)); // E-07 : la paire reliée est désactivée, on repart de la colonne de gauche
    } else {
      erreurs++;
      bouton.classList.add('faux'); setTimeout(() => bouton.classList.remove('faux'), 600);
    }
  }
}
function exOrdre(item, fini, zone) {
  const choisis = [];
  const reponse = h('div', { class: 'reponse', role: 'group', 'aria-label': 'Votre phrase' });
  const tuiles = melanger([...item.mots, ...(item.pieges || [])].map((m, i) => ({ m, i }))).map((x) => // pieges : morceaux mal coupés (F3)
    h('button', { class: 'ar', lang: 'ar', onclick: (ev) => prendre(x, ev.currentTarget) }, x.m));
  const verifier = h('button', { class: 'principal large', disabled: true, onclick: valider }, 'Vérifier');
  zone.append(h('p', { class: 'fr' }, `« ${item.fr} »`), reponse, h('div', { class: 'tuiles' }, tuiles), h('div', { class: 'actions' }, verifier));
  function prendre(x, tuile) {
    tuile.disabled = true; choisis.push(x.m);
    const b = h('button', { class: 'ar', lang: 'ar', onclick: () => { b.remove(); tuile.disabled = false; choisis.splice(choisis.indexOf(x.m), 1); verifier.disabled = true; focaliser(tuile); } }, x.m);
    reponse.append(b); focaliser(b);
    verifier.disabled = choisis.length !== item.mots.length;
  }
  function valider() {
    const { juste, admise } = L.jugerOrdre(item, choisis);
    [...tuiles, ...reponse.children, verifier].forEach((b) => { b.disabled = true; });
    zone.append(...retour(juste, juste && admise ? `Ordre admis lui aussi. Ordre du modèle : ${item.mots.join(' ')}. ${item.corrige || ''}` : item.corrige, fini));
  }
}
const modeleBloc = (t, titre = 'Corrigé modèle', contenu = null) => h('div', { class: 'bloc accent' }, h('div', { class: 'doux petit' }, titre),
  contenu || ar(t, 'grand'), ' ', boutonSon(t), R().translit ? h('div', { class: 'translit' }, L.translitterer(t)) : null);
// Son indisponible : on ne montre pas le mot arabe (ce serait la réponse) : on donne son son en lettres latines.
const sansVoix = (texte, quoi, echec = false) => h('div', { class: 'centre', 'data-ecoute': 'a-verifier' }, h('p', { class: 'mention' }, 'Écoute à vérifier'), h('p', { class: 'doux petit' }, `${echec ? 'Le son n’a pas pu être lu' : 'Son indisponible'} : voici le son en lettres latines. ${quoi} Cette réponse ne compte pas comme une écoute réussie.`), h('p', { class: 'translit translit-grand' }, L.translitterer(texte)), echec ? boutonDiagnostic() : null);
// Preuve de lecture d'une question (F1) : la lecture de CETTE question est allée au bout. Un événement tardif
// (question déjà quittée) ne marque que l'ancienne question, déjà jugée : il ne crédite jamais la suivante.
const entendu = (item, zone) => () => { item._lu = true; const z = typeof zone === 'function' ? zone() : zone; if (z?.isConnected) z.dataset.entendu = ''; };
// item donné : si la voix échoue, la dictée passe sur la voie sans son et la réponse devient « à vérifier ».
function boutonEcouter(texte, item = null) {
  if (!sonDispo(texte)) return null;
  const bloc = h('div', { class: 'centre' }, h('button', { class: 'principal son-grand', onclick: (e) => parler(texte, e.currentTarget, item && echec, null, item && entendu(item, () => bloc.closest('[data-item]'))) }, icone('son'), 'Écouter'));
  function echec() { if (item._voixEchouee || !bloc.isConnected) return; item._voixEchouee = true; bloc.replaceWith(sansVoix(texte, 'Écrivez-le en arabe.', true)); }
  return bloc;
}
// Réponse libre (traduction, dictée) : écrite au clavier arabe, elle est comparée lettre par lettre au modèle (sans les voyelles) ;
// les lettres manquantes ou fausses sont soulignées. Écrite sur papier (champ vide) : on compare soi-même.
// Saisie libre bornée (maxlength, revérification M7) : très au-delà du plus long modèle du contenu (93 caractères),
// pour qu'un collage accidentel ne fige pas la comparaison lettre par lettre, sans jamais tronquer une réponse.
const SIGNES_SAISIE = [['َ', 'fatha'], ['ُ', 'damma'], ['ِ', 'kasra'], ['ْ', 'soukoun'], ['ّ', 'chadda'], ['ً', 'tanwine -an'], ['ٌ', 'tanwine -un'], ['ٍ', 'tanwine -in']];
function exLibre(item, fini, zone) {
  const voir = h('button', { class: 'principal large', onclick: montrer }, 'Voir le corrigé');
  const champ = h('textarea', { id: 'libre', rows: 2, maxlength: 1000, lang: 'ar', dir: 'rtl' });
  // Vocalisation évaluée : touches pour les signes, absents de beaucoup de claviers arabes de téléphone
  const signes = item.mode === 'vocalisation' ? h('div', { class: 'tuiles signes', role: 'group', 'aria-label': 'Signes à ajouter' }, SIGNES_SAISIE.map(([c, nom]) =>
    h('button', { type: 'button', class: 'ar', 'aria-label': nom, onclick: () => { const d = champ.selectionStart ?? champ.value.length; champ.value = champ.value.slice(0, d) + c + champ.value.slice(champ.selectionEnd ?? d); champ.focus(); champ.selectionStart = champ.selectionEnd = d + 1; } }, `ـ${c}`))) : null;
  zone.append(...[h('p', { class: 'fr' }, `« ${item.fr} »`),
    item.audio ? (boutonEcouter(item.audio, item) || enAttente(item.audio, sansVoix(item.audio, 'Écrivez-le en arabe.'), () => boutonEcouter(item.audio, item))) : null,
    h('label', { for: 'libre' }, 'Votre réponse au clavier arabe (ou sur papier)'), champ, signes, h('div', { class: 'actions' }, voir)].filter(Boolean));
  if (sonDispo(item.audio)) lecteur.plusTard(() => zone.querySelector('.son-grand')?.click(), 300); // lecture automatique par le bouton : un son muet ou en panne est détecté (F1)
  // Premier essai : il compte pour le bilan. Un essai à reprendre ouvre un second essai avant le modèle (V2, lot 2).
  let premier = null;
  const autoeval = h('p', { class: 'doux petit', 'data-autoeval': '' }, 'C’est vous qui jugez : votre choix comptera comme une réponse autoévaluée, pas comme une réussite vérifiée par l’application.');
  // Le pourquoi du corrigé (explication de l'item, puis conseil de la compétence), au clavier comme sur papier.
  const pourquoi = () => [item.explication ? h('p', { class: 'explication' }, ...aere(item.explication)) : null, conseilBloc()].filter(Boolean);
  function montrer() {
    voir.remove(); champ.readOnly = true; signes?.remove();
    zone.querySelector('.retour')?.remove();
    if (!champ.value.trim()) { // sur papier : même explication qu'au clavier, avant le choix (F4)
      const choix = h('div', { class: 'actions' }, h('button', { onclick: () => fini(false, 'auto') }, 'À revoir'), h('button', { class: 'principal', onclick: () => fini(true, 'auto') }, 'Juste'));
      zone.append(modeleBloc(item.modele), ...pourquoi(), h('p', {}, 'Comparez avec votre réponse :'), autoeval, choix);
      return focaliser(premierBouton(choix)); // E-07 : « Voir le corrigé » retiré, le choix prend le focus
    }
    // Retour en trois temps : ce qui est juste, la différence localisée, puis le modèle (cahier, page 8).
    const v = L.jugerLibre(item, champ.value), r = v.r;
    const second = !!premier;
    premier ??= v;
    const souligne = h('span', { class: 'ar grand', lang: 'ar', dir: 'rtl' }, r.morceaux.map((x) => (x.ok ? x.t : h('span', { class: 'lettre-fausse' }, x.t))));
    const lettres = [r.manquantes && `${pluriel(r.manquantes, 'lettre')} manquante${r.manquantes > 1 ? 's' : ''} ou fausse${r.manquantes > 1 ? 's' : ''} (soulignée${r.manquantes > 1 ? 's' : ''})`, r.enTrop && `${pluriel(r.enTrop, 'lettre')} en trop`].filter(Boolean).join(' ; ');
    const detail = v.verdict === 'juste' ? [v.variante ? 'Réponse admise : elle remplit chaque point demandé.' : v.admise ? 'Forme admise : toutes les lettres y sont ; le modèle en donne une autre forme, juste elle aussi.' : 'Toutes les lettres y sont.', ...v.messages, ...r.remarques].join(' ')
      : ['incomplet', 'a-corriger'].includes(v.verdict) ? v.messages.join(' ')
      : v.verdict === 'a-comparer' ? [...v.messages, v.messages.length ? '' : 'Réponse libre : comparez-la avec ce modèle, qui n’est qu’une possibilité parmi d’autres.'].filter(Boolean).join(' ')
      : [lettres && lettres + '.', ...r.remarques].filter(Boolean).join(' ');
    const presque = v.verdict === 'juste' && r.remarques.length;
    const titre = { juste: presque ? 'Presque juste' : v.admise ? 'Juste (forme admise)' : 'Juste', incomplet: 'À compléter', 'a-corriger': 'À corriger', 'a-comparer': 'À comparer', faux: 'Pas tout à fait' }[v.verdict];
    const classe = v.verdict === 'juste' ? 'juste' : v.verdict === 'a-comparer' ? 'neutre' : 'faux';
    const boite = h('div', { class: `retour ${classe}`, role: 'status', 'data-verdict': v.verdict }, icone(v.verdict === 'juste' ? 'coche' : 'refaire', 'icone marque-retour'), h('strong', {}, titre), h('div', { class: 'corrige' }, ...aere(detail)));
    const aReprendre = ['incomplet', 'a-corriger', 'faux'].includes(v.verdict);
    if (aReprendre && !second) { // second essai, avant tout modèle
      const reessayer = h('button', { class: 'principal', onclick: () => {
        zone.querySelectorAll('.retour, .actions-essai').forEach((x) => x.remove());
        champ.readOnly = false; champ.focus();
        zone.append(h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: (e) => { e.currentTarget.parentNode.remove(); montrer(); } }, 'Vérifier mon second essai')));
      } }, 'Réessayer');
      zone.append(boite, h('p', { class: 'doux petit actions-essai' }, 'Essayez de corriger avant d’ouvrir le modèle. Le premier essai reste celui qui compte.'),
        h('div', { class: 'actions actions-essai' }, h('button', { onclick: () => { zone.querySelectorAll('.actions-essai').forEach((x) => x.remove()); fin(v, souligne, false); } }, 'Voir le modèle'), reessayer));
      return focaliser(reessayer);
    }
    zone.append(boite);
    fin(v, souligne, second);
  }
  // Modèle expliqué, puis la décision : premier résultat gardé ; autoévaluation signalée comme telle.
  function fin(v, souligne, apresEssai) {
    const p = premier, garde = apresEssai && p.verdict !== 'juste';
    zone.append(...[modeleBloc(v.modele, v.verdict === 'a-comparer' ? 'Un modèle possible' : 'Corrigé modèle', v.verdict === 'a-comparer' ? null : souligne),
      ...pourquoi(), garde && v.verdict === 'juste' ? h('p', { class: 'doux petit' }, 'Juste au second essai. Le premier essai reste celui qui compte pour le bilan ; ce point reviendra.') : null].filter(Boolean)); // F5 : rien de vide n'est affiché
    const actions = garde ? h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => fini(false, 'seul') }, 'Continuer'))
      : v.verdict === 'juste' ? h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => fini(true, 'seul') }, 'Continuer'))
        : v.verdict === 'a-comparer' ? h('div', { class: 'actions' }, h('button', { onclick: () => fini(false, 'auto') }, 'À revoir'), h('button', { class: 'principal', onclick: () => fini(true, 'auto') }, 'Ma réponse convient'))
        : h('div', { class: 'actions' }, h('button', { onclick: () => fini(true, 'auto') }, 'Ma réponse est juste aussi'), h('button', { class: 'principal', onclick: () => fini(false, 'seul') }, 'Continuer'));
    zone.append(...[!garde && (v.verdict === 'a-comparer' || v.verdict === 'faux') ? autoeval : null, actions].filter(Boolean));
    focaliser(premierBouton(actions)); // E-07 : retour lu (role=status), bouton suivant focalisé
  }
}
// Écrire un mot avec les lettres à toucher : dictée de mot (audio), nationalité, conjugaison, transformation.
function exEcrire(item, fini, zone) {
  const c = clavierLettres(item.rep, { imposes: item.pieges || [], signes: item.mode === 'vocalisation' });
  zone.append(...[item.audio ? (boutonEcouter(item.audio, item) || enAttente(item.audio, sansVoix(item.audio, 'Écrivez-le en arabe.'), () => boutonEcouter(item.audio, item))) : null,
    item.fr ? h('p', { class: 'fr' }, ...mixte(item.fr)) : null, c.reponse, c.tuiles,
    h('div', { class: 'actions' }, h('button', { onclick: () => fin(false) }, 'Je ne sais pas'), h('button', { class: 'principal', onclick: () => fin(c.juste()) }, 'Vérifier'))].filter(Boolean));
  if (sonDispo(item.audio)) lecteur.plusTard(() => zone.querySelector('.son-grand')?.click(), 300); // lecture automatique par le bouton : un son muet ou en panne est détecté (F1)
  function fin(juste) {
    c.bloquer(); zone.querySelectorAll('.actions button').forEach((b) => { b.disabled = true; });
    zone.append(...retour(juste, item.corrige, fini));
  }
}
// Trouver l'erreur : toucher le mot faux, puis choisir sa correction.
const PONCTUATION = /^[؟،.!:—-]$/;
function exErreur(item, fini, zone) {
  const suite = h('div', {});
  const mots = item.mots.map((m, i) => (PONCTUATION.test(m) ? h('span', { class: 'ar ponct', lang: 'ar' }, m) : h('button', { type: 'button', class: 'ar', lang: 'ar', onclick: () => toucher(i) }, m)));
  zone.append(h('p', { class: 'doux petit' }, 'Touchez le mot faux.'), h('div', { class: 'tuiles phrase-erreur', dir: 'rtl' }, mots), suite);
  function toucher(i) {
    mots.forEach((b) => { b.disabled = true; });
    mots[item.faux].classList.add(i === item.faux ? 'juste' : 'choisi');
    if (i !== item.faux) { mots[i].classList.add('faux'); return suite.append(...retour(false, item.corrige, fini)); }
    suite.append(h('p', { class: 'doux petit' }, 'Bien vu. Choisissez maintenant la correction :'));
    exChoix({ ...item, forme: 'qcm' }, fini, suite);
    focaliser(premierBouton(suite.querySelector('.choix'))); // les mots sont désactivés, la correction prend le focus
  }
}
// Ranger en colonnes : toucher un élément, puis sa colonne.
const estArabe = (c) => /[ء-ي]/.test(c) && !/[A-Za-zÀ-ÿ]/.test(c);
function exTri(item, fini, zone) {
  let choisi = null, erreurs = 0, restant = item.elements.length;
  const els = melanger(item.elements.map(([t, c]) => ({ t, c }))).map((x) => {
    const b = h('button', { type: 'button', class: estArabe(x.t) ? 'ar' : '', lang: estArabe(x.t) ? 'ar' : null, 'aria-pressed': 'false', onclick: () => { choisi = x; els.forEach((y) => { y.classList.toggle('choisi', y === b); y.setAttribute('aria-pressed', y === b); }); } }, x.t);
    b.x = x; return b;
  });
  const cols = item.colonnes.map((t, k) => {
    const liste = h('div', { class: 'tri-liste' });
    return h('div', { class: 'tri-col' }, h('button', { type: 'button', class: 'tri-titre', onclick: () => poser(k, liste) }, ...mixte(t)), liste);
  });
  zone.append(h('p', { class: 'doux petit' }, 'Touchez un élément, puis la colonne où il va.'), h('div', { class: 'tuiles' }, els), h('div', { class: 'tri-cols' }, cols));
  function poser(k, liste) {
    if (!choisi) return;
    const b = els.find((y) => y.x === choisi);
    if (choisi.c !== k) { erreurs++; b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600); return; }
    b.remove(); liste.append(h('span', { class: estArabe(choisi.t) ? 'ar tri-pose' : 'tri-pose', lang: estArabe(choisi.t) ? 'ar' : null }, choisi.t)); choisi = null;
    if (--restant === 0) zone.append(...retour(erreurs === 0, item.corrige + (erreurs ? ` (${erreurs} erreur${erreurs > 1 ? 's' : ''} en chemin)` : ''), fini));
    else focaliser(els.find((y) => y.isConnected)); // l'élément posé quitte la page, le suivant prend le focus
  }
}
// Forme historique « oral » (MAD-010, sans prise de parole) : on écoute le modèle (puis on le cache) ou la question,
// on écrit sa réponse au clavier ou sur papier, puis on compare au modèle expliqué ; l'élève se juge (aucune prononciation évaluée).
function exOral(item, fini, zone) {
  const texteSon = item.question || item.modele;
  const champ = h('textarea', { id: 'libre', rows: 2, maxlength: 1000, lang: 'ar', dir: 'rtl' });
  const ecrire = h('div', { hidden: !item.question }, h('label', { for: 'libre' }, 'Votre réponse au clavier arabe (ou sur papier)'), champ,
    h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: (e) => { e.currentTarget.parentNode.remove(); champ.readOnly = true; juger(); } }, 'Voir la réponse modèle')));
  const pistes = (t) => h('span', { class: 'boutons-piste' }, boutonSon(t), boutonLent(t));
  // Pas de son (ni fichier ni voix) : travail des yeux et sur papier, dit tel quel ; disparaît si une voix arrive (contre-audit MAD-009, B).
  // Lettres latines selon le réglage, jamais en séance d'écriture avant la réponse.
  const sansSon = sonDispo(texteSon) || phrase(texteSon) ? null : enAttente(texteSon, h('p', { class: 'doux petit', 'data-sans-modele': '' }, h('span', { class: 'mention' }, 'Pas de son'),
    ' Ce texte ne peut pas être entendu sur cet appareil : lisez-le des yeux', ...(R().translit && !ecriture ? [' (lettres latines : ', h('span', { class: 'translit' }, L.translitterer(texteSon)), ')'] : []), ', puis écrivez votre réponse.'), () => h('span'));
  // Modèle à reproduire : écouté ou lu, puis masqué avec sa transcription avant d'écrire de mémoire (contre-audit MAD-009/010, point 2).
  const modele = item.question ? null : h('div', { class: 'bloc centre' }, h('div', { class: 'surtitre' }, 'Modèle'), arP(item.modele, 'grand'), ' ', pistes(item.modele), sansSon,
    h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: () => { lecteur.arreter(); modele.remove(); ecrire.hidden = false; champ.focus(); } }, 'Masquer le modèle et écrire de mémoire')));
  zone.append(...[item.question ? h('div', { class: 'bloc centre' }, h('div', { class: 'surtitre' }, 'On vous demande'), arP(item.question, 'grand'), ' ', pistes(item.question), sansSon) : null,
    item.fr ? h('p', { class: 'fr' }, ...mixte(item.fr)) : null, modele,
    item.debuts ? h('div', { class: 'bloc' }, h('div', { class: 'surtitre' }, 'Pour préparer votre réponse'), h('ul', { class: 'liste-sobre debuts' }, item.debuts.map((d) => h('li', {}, ar(d))))) : null,
    ecrire].filter(Boolean));
  if (item.question && sonDispo(item.question)) lecteur.plusTard(() => parler(item.question), 300);
  function juger() {
    const choix = h('div', { class: 'actions' }, h('button', { onclick: () => fini(false) }, 'À revoir'), h('button', { class: 'principal', onclick: () => fini(true) }, 'Réussi'));
    zone.append(...[modeleBloc(item.modele, 'Réponse modèle'), item.corrige ? h('p', { class: 'explication' }, ...aere(item.corrige)) : null,
      h('p', {}, 'Comparez votre réponse écrite avec le modèle, puis jugez :'), choix].filter(Boolean));
    focaliser(premierBouton(choix));
  }
}
// Rédaction guidée : débuts de phrases, contrôles simples (mots attendus, nombre de phrases), grille à cocher, modèle.
function exRedaction(item, fini, zone) {
  const champ = h('textarea', { id: 'redaction', rows: 5, maxlength: 3000, lang: 'ar', dir: 'rtl' });
  const verifier = h('button', { class: 'principal large', onclick: () => { verifier.remove(); champ.readOnly = true; bilanTexte(); } }, 'Vérifier mon texte');
  zone.append(...[h('p', { class: 'fr' }, ...mixte(item.fr)),
    item.debuts ? h('div', { class: 'bloc' }, h('div', { class: 'surtitre' }, 'Pour commencer vos phrases'), h('ul', { class: 'liste-sobre debuts' }, item.debuts.map((d) => h('li', {}, ar(d))))) : null,
    h('label', { for: 'redaction' }, 'Votre texte au clavier arabe (ou sur papier)'), champ, h('div', { class: 'actions' }, verifier)].filter(Boolean));
  function bilanTexte() {
    const texte = champ.value.trim(), voulu = item.phrases || 1;
    const nb = texte ? texte.split(/[.؟!?\n]+/).filter((x) => /[\u0621-\u064A]/.test(x)).length : 0;
    const ligne = (ok, ...t) => h('li', { class: ok ? 'ok' : 'non' }, icone(ok ? 'coche' : 'attention'), ' ', ...t);
    const choix = h('div', { class: 'actions' }, h('button', { onclick: () => fini(false) }, 'À reprendre'), h('button', { class: 'principal', onclick: () => fini(true) }, 'Réussi'));
    zone.append(...[texte ? h('div', { class: 'bloc' }, h('div', { class: 'surtitre' }, 'Contrôles automatiques'), h('ul', { class: 'liste-sobre controles' },
        ligne(nb >= voulu, `${pluriel(nb, 'phrase')} (${voulu} demandée${voulu > 1 ? 's' : ''})`),
        item.attendus.map((a) => ligne(L.squelette(texte).includes(L.squelette(a)), ar(a, 'petit'), L.squelette(texte).includes(L.squelette(a)) ? ' : présent' : ' : absent'))))
        : h('p', { class: 'doux petit' }, 'Texte écrit sur papier : comparez-le directement avec le modèle.'),
      item.grille ? h('div', { class: 'bloc grille' }, h('div', { class: 'surtitre' }, 'Relisez-vous : cochez ce qui est fait'),
        item.grille.map((g, i) => h('div', { class: 'reglage' }, h('label', { for: `grille${i}` }, ...mixte(g)), h('input', { type: 'checkbox', id: `grille${i}` })))) : null,
      modeleBloc(item.modele, 'Un modèle possible'), choix].filter(Boolean));
    focaliser(zone.querySelector('.grille input') || premierBouton(choix)); // relire-cocher avant de juger
  }
}
// Lecture d'une traite, chronométrée : un texte déjà lu ; le nombre de mots par minute progresse avec l'habitude.
function exRapide(item, fini, zone) {
  const nbMots = item.ar.split(/\s+/).filter((t) => /[\u0621-\u064A]/.test(t)).length;
  const texte = h('div', { class: 'bloc texte-rapide', hidden: true }, arP(item.ar, 'grand'));
  let debut = 0;
  const fin = h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => {
    const sec = Math.max(1, Math.round((performance.now() - debut) / 1000)), parMin = Math.round((nbMots * 60) / sec);
    fin.remove(); texte.hidden = true;
    const continuer = h('button', { class: 'principal large', onclick: () => fini(true) }, 'Continuer');
    zone.append(h('div', { class: 'bloc centre' }, h('strong', {}, `${sec} s`), h('p', {}, `${nbMots} mots : environ ${parMin} mots par minute.`),
      h('p', { class: 'doux petit' }, 'Relisez ce texte un autre jour : le temps baisse avec l’habitude.')),
    h('div', { class: 'actions' }, continuer));
    focaliser(continuer);
  } }, 'J’ai fini'));
  const go = h('button', { class: 'principal large', onclick: () => { go.parentNode.remove(); texte.hidden = false; debut = performance.now(); zone.append(fin); focaliser(premierBouton(fin)); } }, 'Commencer');
  zone.append(h('p', { class: 'doux petit' }, `${item.fr ? item.fr + ' · ' : ''}${nbMots} mots. Lisez sans vous arrêter sur chaque mot, puis touchez « J’ai fini ».`), texte, h('div', { class: 'actions' }, go));
}
const RENDUS = { qcm: exChoix, completer: exChoix, ecoute: exChoix, vf: exVraiFaux, relier: exRelier, ordre: exOrdre, libre: exLibre,
  ecrire: exEcrire, erreur: exErreur, tri: exTri, oral: exOral, redaction: exRedaction, rapide: exRapide };
const AUTO_EVALUES = ['libre', 'oral', 'redaction', 'rapide']; // réponse jugée par l'élève : pas dans les tests ni les révisions R

// ---------- Suivi par compétence (cahier du 6 décembre 2026, page 10) ----------
// Chaque question porte un identifiant stable (item.id) et une compétence (item.comp, sinon la compétence générale de sa séance).
// etat.historique[id] : premier essai (date p, résultat pj, forme f, statut s) gardé tel quel, puis nombre d'essais et dernier résultat.
// etat.competences[comp] : erreurs vérifiées en cours (ko), réussites (ok), questions ratées (items), séance et libellé.
// Une réussite fait baisser ko seulement lors d'une reprise ciblée ou un autre jour que l'erreur (pas dans la même série).
let seanceOuverte = null; // { id, n, titre_fr, competence, competences } de la séance jouée (ou reprise)
const compDe = (item, sid) => item.comp || `${sid.replace('-', '')}.general`;
function libelleCompetence(comp, sid, comps, titre, n) {
  return comps?.[comp] || (comp.endsWith('.general') ? `${titre || sid}${n ? ` (séance ${n})` : ''}` : comp);
}
function enregistrerTentative(item, juste, statut, reprise) {
  const date = L.aujourdhui(), sid = item._seance || seanceOuverte?.id;
  if (!sid) return null;
  const premiereFois = !!item.id && !etat.historique?.[item.id]; // corrigé jamais vu : seule une telle question prouve la maîtrise
  if (item.id) {
    const hist = (etat.historique ||= {}), x = hist[item.id];
    hist[item.id] = x ? { ...x, n: x.n + 1, d: date, dj: juste } : { p: date, pj: juste, f: item.forme, ...(statut ? { s: statut } : {}), n: 1, d: date, dj: juste };
  }
  // Écoute impossible à juger (pas de voix, ou voix muette) : elle revient dans Mes erreurs à partir du lendemain.
  if (statut === 'non-juge' && item.id && item.audio) (etat.ecoutes ||= {})[item.id] = { seance: sid, date, audio: item.audio, raison: item._raisonHors };
  else if (!statut && item.id && etat.ecoutes?.[item.id]) delete etat.ecoutes[item.id];
  if (statut === 'auto' || statut === 'non-juge') return null; // compétences : réponses vérifiées seulement
  const comp = compDe(item, sid);
  const libelle = libelleCompetence(comp, sid, item._comps || seanceOuverte?.competences, item._titre || seanceOuverte?.titre_fr, item._n || seanceOuverte?.n);
  const c = ((etat.competences ||= {})[comp] ||= { ko: 0, ok: 0, items: [], seance: sid, libelle });
  c.libelle = libelle;
  if (!juste) { c.ko++; c.dernierKo = date; if (item.id && !c.items.includes(item.id)) c.items.push(item.id); }
  else {
    c.ok++; c.dernierOk = date;
    if (c.ko && (reprise || (c.dernierKo && c.dernierKo < date))) { c.ko--; if (!c.ko) c.items = []; }
    // Maîtrise différée : la compétence centrale réussie sans aide un autre jour que la validation de la séance.
    const central = ('_central' in item ? item._central : seanceOuverte?.competence) || `${sid.replace('-', '')}.general`;
    if (etat.seances[sid]) etat.seances[sid] = L.noterMaitrise(etat.seances[sid], { comp, central, date, juste, statut, premiereFois });
  }
  return { comp, libelle };
}

// tentative : état de la séance en cours (etat.enCours), dont la liste « vus » évite de compter deux fois la même
// question dans une même tentative (reprise après une sortie ou un rechargement). reprise : reprise ciblée (Mes erreurs).
// reessai : une question ratée revient une fois, après deux autres activités (le premier essai reste celui qui compte).
// regle : fonction qui ouvre la règle de la séance par-dessus la question (V4, 5B) ; la question reste affichée dessous.
let aideConsultee = false; // une aide (indice, rappel, règle, « Je n'ai pas compris ») a été ouverte pendant la question en cours
function noterAide(quoi) {
  aideConsultee = true;
  if (etat.enCours) { (etat.enCours.aides ||= []).push({ etape: etat.enCours.etape, quoi, le: new Date().toISOString().slice(0, 16) }); sauver(); }
}
// Indice et rappel de règle d'une question « À vous de jouer » : fermés d'office ; les ouvrir rend la réussite « accompagnée ».
function aidesQuestion(item) {
  const bouton = (titre, texte, quoi) => { const t = h('p', { class: 'aide-question', hidden: true, tabindex: -1 }, ...aere(texte));
    return [h('button', { type: 'button', class: 'petit', 'data-aide': quoi, onclick: (e) => { t.hidden = false; e.currentTarget.disabled = true; noterAide(quoi); focaliser(t); } }, titre), t]; };
  return item._indice || item._rappel ? h('div', { class: 'aides-question' },
    ...(item._indice ? bouton('Un indice', item._indice, 'indice') : []), ...(item._rappel ? bouton('Rappel de la règle', item._rappel, 'rappel') : []),
    h('p', { class: 'doux petit' }, 'Une aide ouverte compte la réponse comme « réussie avec aide ».')) : null;
}
// Coup de pouce du nouvel essai : le conseil de la compétence, et le début de la réponse pour une phrase ou un mot à écrire.
const coupDePouce = (item) => h('div', { class: 'coup-de-pouce', 'data-coup-de-pouce': '' }, item._debut ? h('p', { class: 'petit' }, 'Commencez par ', ar(item._debut), '.') : null, conseilBloc());
function suiteItems(items, entete, fin, { tentative = null, reprise = false, reessai = false, regle = null } = {}) {
  // items : [{ forme, consigne, ...item }]
  items = [...items];
  const resultats = [];
  let i = 0;
  const suivant = () => {
    if (i >= items.length) return fin(resultats);
    const item = items[i];
    const dejaJugee = tentative && item.id && !item._reessai && !item._mele && tentative.reponses?.[item.id];
    if (dejaJugee) { // reprise après un rechargement : la réponse déjà donnée reste celle qui compte
      resultats.push({ juste: dejaJugee.juste, statut: dejaJugee.statut, mot: item.mot, type: item._type, seance: item._seance, comp: compDe(item, item._seance || seanceOuverte?.id || ''), libelle: null });
      i++; return suivant();
    }
    itemCourant = item; // le coup de pouce lit le conseil de cette question
    item._suite = !reessai ? null : item._reessai === 'seul' ? 'Ce point demande encore un peu de temps : il reviendra dans vos révisions.' : 'Lisez la correction tranquillement : vous réessaierez dans un instant.';
    const zone = h('div', { 'data-item': item.id || '', 'data-variante': item._variante ? '' : null }); // identifiant de la question (essais automatiques)
    item._lu = false; item._hors = undefined; // F1 : chaque affichage (nouvel essai compris) doit prouver sa propre lecture
    // Admissibilité de l'écoute figée au premier envoi (sur papier : ouverture du modèle) ; une fin tardive ou une réécoute
    // du corrigé ne la change plus (contre-audit MAD-009, A). Réponse donnée avant la fin : dite hors score tout de suite.
    // Raison d'une écoute non jugeable, ou null si la lecture de cette question est allée au bout avant la réponse.
    const horsEcoute = () => (!sonDispo(item.audio) ? 'absent' : item._voixEchouee ? 'panne' : !item._lu ? 'interrompue' : null);
    if (item.audio) suivi(new MutationObserver((_, o) => { const r = zone.querySelector('.retour, .bloc.accent'); if (!r) return; o.disconnect();
      item._hors = horsEcoute();
      if (!item._lu && !zone.querySelector('[data-ecoute="a-verifier"], [data-ecoute-hors]')) r.after(h('p', { class: 'doux petit', 'data-ecoute-hors': '' }, h('span', { class: 'mention' }, 'Écoute à reprendre'), ' Le son n’a pas été entendu jusqu’au bout : cette réponse ne compte ni comme réussite ni comme erreur. L’écoute vous sera proposée de nouveau.')); })).observe(zone, { childList: true, subtree: true });
    aideConsultee = false;
    // Phrase inédite (« À vous de jouer », t2) : essai seul, sans aide ; la règle revient après la première réponse,
    // sans changer son résultat (F2).
    const seul = item._aToi === 2;
    const revoir = regle ? h('p', { class: 'revoir-regle', hidden: seul }, h('button', { type: 'button', class: 'petit', onclick: () => { if (!seul) noterAide('regle'); regle(); } }, icone('regle'), 'Revoir la règle')) : null;
    if (seul && revoir) suivi(new MutationObserver((_, o) => { if (zone.querySelector('.retour, .bloc.accent')) { revoir.hidden = false; o.disconnect(); } })).observe(zone, { childList: true, subtree: true });
    afficher(entete(i, items.length), item._reessai ? h('div', { class: 'badge-ancien', 'data-essai': item._reessai }, icone('refaire'), item._reessai === 'aide' ? 'Nouvel essai, avec un coup de pouce' : item._variante ? 'Nouvel essai : même point, autre question' : 'Nouvel essai, sans aide') : item.ancien ? h('div', { class: 'badge-ancien', 'data-mele': item._mele ? item._seance : null, 'data-mele-id': item._mele ? item.id : null }, icone('refaire'), 'Notion déjà vue') : null,
      h('h2', { class: 'consigne' }, ...consigne(item.consigne)), enonce(item), seul ? null : aidesQuestion(item),
      item._reessai === 'aide' ? coupDePouce(item) : null, revoir, zone);
    itemCourant = item; // afficher() l'efface
    RENDUS[item.forme](item, (juste, statut) => {
      // statut : 'auto' = jugé par l'élève ; 'non-juge' = écoute impossible ici (sans voix arabe) ; sinon jugé par l'application
      // Écoute impossible (pas de voix, voix muette ou en panne) : prime sur tout autre statut, réponse au clavier ou sur papier (F1).
      // F1 : sans preuve de lecture de cette question (voix absente, muette, en panne, pas encore partie, interrompue), jamais d'écoute créditée.
      if (item.audio) item._raisonHors = item._hors !== undefined ? item._hors : horsEcoute();
      if (item._raisonHors) statut = 'non-juge';
      statut ??= AUTO_EVALUES.includes(item.forme) ? 'auto' : undefined;
      if (statut === 'seul') statut = undefined; // réponse libre jugée par l'application (règles fiables) : vérifiée, pas autoévaluée
      if (aideConsultee && !statut) statut = 'aide'; // réussite accompagnée : jamais comptée comme autonome
      // Après une erreur (MAD-017) : un essai aidé, puis un essai sans aide (la variante prévue si la séance en a une), puis on avance.
      // Deux reprises au plus : jamais une boucle. Relier et ranger n'ont que l'essai sans aide.
      const plusTard = (x) => items.splice(Math.min(i + 3, items.length), 0, x);
      if (reessai && !item._reessai && !juste && (!statut || statut === 'aide')) {
        const autonome = { ...item, ...item.variante, _reessai: 'seul', _variante: !!item.variante }, aide = L.aider(item);
        plusTard(aide ? { ...aide, _reessai: 'aide', _ensuite: autonome } : autonome);
      } else if (item._ensuite) plusTard(item._ensuite);
      let deja = !!item._reessai;
      if (tentative && item.id && !item._reessai && !item._mele) { // item mêlé (P-03) : hors de la tentative de cette séance
        const vueAvant = tentative.vus?.includes(item.id) && !tentative.reponses?.[item.id]; // tentative d'une version précédente
        const p = L.premiereReponse(tentative, item.id, { juste, statut });
        if (p.deja) { deja = true; juste = p.juste; statut = p.statut; } else if (vueAvant) deja = true;
      }
      const suivi = deja ? { comp: compDe(item, item._seance || seanceOuverte?.id || ''), libelle: null } : enregistrerTentative(item, juste, statut, reprise);
      resultats.push({ juste, statut, mot: item.mot, type: item._type, seance: item._seance, comp: suivi?.comp, libelle: suivi?.libelle });
      // Seules les révisions de cartes font monter un mot ; une erreur d'exercice le renvoie en boîte 1 (une fois par tentative).
      // Écoute non jugée (sans voix, voix muette ou en panne) : « à vérifier » seulement, la carte ne bouge pas (V25).
      if (item.mot && !juste && !deja && statut !== 'non-juge') noterCarte(item.mot, false, { mod: L.modaliteItem(item), src: 'exercice', seance: item._seance || seanceOuverte?.id });
      sauver(); i++; suivant();
    }, zone);
  };
  suivant();
}

// État d'une séance, le même partout (Cartes, Progrès, Parcours) : lu dans le verdict enregistré, jamais dans un pourcentage.
const MENTIONS = { maitrise: ['maîtrisée', true], valide: ['validée', true], ancien: ['Ancien parcours terminé • vérification proposée', false],
  partiel: ['bilan partiel', false], 'a-consolider': ['à consolider', false], 'a-evaluer': ['à évaluer', false] };
function mentionSeance(r) {
  const st = L.statutSeance(r), [texte, vert] = MENTIONS[st.etat] || ['faite', false];
  return h('span', { class: 'ligne', 'data-statut': st.etat }, h('span', { class: `mention${vert ? ' mention-vert' : ''}` }, texte),
    st.consolider ? h('span', { class: 'mention' }, 'difficulté récente') : null);
}
// Motifs d'un verdict, en français simple (la compétence centrale par son nom).
function motifsTexte(d, s) {
  const nom = s.competences?.[d.centrale] || 'le point central de la séance';
  const m = d.motifs.map((x) => x.replace('compétence centrale absente du quiz', `${nom} n’a pas été évalué au quiz`)
    .replace('compétence centrale non réussie sans aide', `${nom} n’a pas été réussi sans aide`)
    .replace(/^modalité indispensable non réussie : (.*)$/, (_, c) => `${s.competences?.[c] || c} n’a pas été réussi`));
  return m.length ? m.join(' ; ').replace(/^./, (c) => c.toUpperCase()) : '';
}
// ---------- Séance en 6 étapes : Rappel → Objectif → Comprendre → S'entraîner → Retenir → Vérifier (+ bilan) ----------
// Objectif et Retenir n'apparaissent que si la séance les prévoit (anciennes séances : 4 étapes).
// Fenêtre de confirmation propre à l'application (même aspect sur Android et iPhone).
function dialogue(texte, oui, non = 'Annuler') {
  return new Promise((fin) => {
    const annuler = h('button', { type: 'button', onclick: () => { d.close(); fin(false); } }, non);
    const d = h('dialog', { class: 'dialogue', 'aria-label': texte },
      h('p', {}, texte),
      h('div', { class: 'actions' }, annuler,
        h('button', { type: 'button', class: 'principal', onclick: () => { d.close(); fin(true); } }, oui)));
    d.addEventListener('close', () => { d.remove(); fin(false); });
    document.body.append(d);
    if (d.showModal) { d.showModal(); annuler.focus(); } else { d.remove(); fin(true); } // focus initial : l'action sûre (E-07)
  });
}
const QUITTER = 'Quitter la séance ? Vous reprendrez où vous en étiez.';
// Geste « retour » du téléphone pendant une séance : une entrée d'historique en plus le retient et demande confirmation.
let gardeSeance = false, seanceFinie = false, adresseGarde = ''; // seanceFinie : bilan affiché, tout est déjà enregistré
function protegerSeance() {
  if (!gardeSeance) { history.pushState({ garde: true }, '', location.href); gardeSeance = true; adresseGarde = location.href; }
}
// Quitter ou Terminer : on retire la garde puis on remplace la séance par l'Accueil (le retour ne la relance pas).
function sortirDeSeance(cible = '#/') {
  if (!gardeSeance) return location.replace(cible);
  gardeSeance = false;
  window.addEventListener('popstate', () => location.replace(cible), { once: true });
  history.back();
}
window.addEventListener('popstate', async () => {
  if (!gardeSeance) return;
  gardeSeance = false;
  // Un lien vers une autre page (ex. « Continuer quand même ») déclenche aussi popstate : l'adresse change alors.
  if (location.href !== adresseGarde || !location.hash.startsWith('#/seance')) return;
  if (seanceFinie || await dialogue(QUITTER, 'Quitter')) location.replace('#/');
  else protegerSeance();
});
function barreHaut(frac, compteur) {
  const pct = Math.round(100 * Math.min(1, Math.max(0, frac)));
  return h('div', { class: 'haut' },
    h('a', { class: 'fermer', href: '#/', 'aria-label': 'Quitter', onclick: async (e) => {
      if (!location.hash.startsWith('#/seance')) return;
      e.preventDefault();
      if (await dialogue(QUITTER, 'Quitter')) sortirDeSeance();
    } }, icone('fermer')),
    h('div', { class: 'progression', role: 'progressbar', 'aria-label': 'Avancée de la séance', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct }, h('span', { style: `width:${pct}%` })),
    compteur ? h('span', { class: 'compteur' }, compteur) : null);
}
// Bas de l'écran : le bouton principal, toujours visible sous le pouce (collé en bas, zone sûre comprise).
const pied = (...boutons) => h('div', { class: 'actions pied' }, ...boutons);
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
// Séance de révision (module R) : composée à l'ouverture à partir des séances déjà construites qu'indique « source »,
// sans texte nouveau. Exercices des mots ratés d'abord ; test = 30 questions mêlées, score par type de cours.
// Test : les questions sont prises tour à tour dans chaque type de cours (écriture, grammaire, lecture…), dans l'ordre donné.
function equilibrer(items, n) {
  const pile = new Map();
  for (const it of items) pile.set(it._type, [...(pile.get(it._type) || []), it]);
  const out = [];
  while (out.length < n && [...pile.values()].some((l) => l.length)) for (const l of pile.values()) if (l.length && out.length < n) out.push(l.shift());
  return melanger(out);
}
async function composerRevision(s) {
  const src = s.source;
  const lecon = (x) => Number(/-L(\d+)/.exec(x.fiche || '')?.[1] || 0);
  const choisies = index.seances.filter((x) => x.type !== 'revision' && src.modules.includes(x.module) && (!src.types || src.types.includes(x.type)));
  const sources = (await Promise.all(choisies.map((x) => chargerJson(`content/fr/seances/${x.id}.json`))))
    .filter((x) => !src.lecons || (lecon(x) >= src.lecons[0] && lecon(x) <= src.lecons[1]));
  const marque = (x, it, forme, consigne) => ({ forme, consigne, ...it, _type: x.type, _seance: x.id, _central: x.competence || null, _comps: x.competences, _conseils: x.conseils, _titre: x.titre_fr, _n: x.n, ancien: undefined });
  const exos = sources.flatMap((x) => x.exercices.flatMap((e) => e.items.map((it) => marque(x, it, e.forme, e.consigne))));
  const quiz = sources.flatMap((x) => x.quiz.map((q) => marque(x, q, q.forme, q.consigne)));
  const rate = (it) => (it.mot && etat.erreurs[it.mot] ? 0 : 1);
  const tri = (l) => melanger(l).sort((a, b) => rate(a) - rate(b));
  const cles = sources.flatMap((x) => [...x.mots.map((m) => m.ar), ...[...regles.values()].filter((rg) => rg.seance === x.id).map((rg) => rg.id)]);
  const quizSans = (l) => l.filter((it) => !AUTO_EVALUES.includes(it.forme)); // le test ne garde que des réponses vérifiables
  return {
    ...s, sources, cles,
    // Hors test : types de cours à parts égales (une seule séance de lecture n'est pas noyée sous l'écriture), puis une réponse
    // écrite à un modèle entendu (forme « oral », sans parole depuis MAD-010) et un écrit, jugés par l'élève, hors score.
    exercices: src.test ? [] : [...equilibrer(tri(exos.filter((it) => !AUTO_EVALUES.includes(it.forme))), 12),
      ...['oral', 'redaction'].map((f) => melanger(exos.filter((it) => it.forme === f))[0]).filter(Boolean)]
      .map((it) => (AUTO_EVALUES.includes(it.forme) ? { ...it, consigne: `${it.consigne} (Vous jugez vous-même : hors score.)` } : it))
      .map((it) => ({ forme: it.forme, consigne: it.consigne, items: [it] })),
    quiz: src.test ? equilibrer([...tri(quizSans(quiz)), ...tri(quizSans(exos))], 30) : equilibrer(tri(quiz), 10),
    retenir: null,
  };
}
// Une séance peut être demandée deux fois de suite (deux événements de navigation) : seul le dernier chargement s'affiche,
// sinon le premier, déjà commencé, ferait proposer « Reprendre » par le second (défaut vu sur R-004, plus lente à composer).
let chargementSeance = 0;
// Items vérifiables de séances déjà faites, comptés pour elles comme dans une révision ; jamais pour la validation de la séance en cours.
const itemsAnciens = async (avant) => (await Promise.all(avant.map((x) => chargerJson(`content/fr/seances/${x.id}.json`))))
  .flatMap((x) => x.exercices.flatMap((e) => e.items.filter((it) => !AUTO_EVALUES.includes(e.forme) && !it.audio)
    .map((it) => ({ forme: e.forme, consigne: e.consigne, ...it, _type: x.type, _seance: x.id, _central: x.competence || null, _comps: x.competences, _conseils: x.conseils, _titre: x.titre_fr, _n: x.n, ancien: true, _mele: true }))));
// Rappel (MAD-017) : 2 questions sur la séance d'avant (celles écrites dans la séance comptent) et 1 sur une séance plus ancienne.
async function rappelAncien(s) {
  const faites = index.seances.slice(0, index.seances.findIndex((x) => x.id === s.id)).filter((x) => x.type !== 'revision' && etat.seances[x.id]);
  if (!faites.length) return [];
  try {
    const [recents, vieux] = [melanger(await itemsAnciens(faites.slice(-1))), melanger(await itemsAnciens(faites.slice(-7, -1)))];
    const n = Math.max(0, 2 - (s.rappel?.length || 0));
    return L.duPlusGuide([...recents.slice(0, vieux.length ? n : n + 1), ...vieux.slice(0, 1)]);
  } catch { return []; } // hors ligne sans ces séances : le rappel se limite aux cartes et aux questions de la séance
}
async function lancerSeance(id) {
  const jeton = ++chargementSeance;
  let s;
  try {
    s = await chargerJson(`content/fr/seances/${id}.json`);
    if (s.type === 'revision') s = await composerRevision(s);
    else s = { ...s, rappel: [...(s.rappel || []), ...await rappelAncien(s)] };
  } catch { if (jeton === chargementSeance && location.hash === `#/seance/${id}`) ecranErreurChargement(() => lancerSeance(id), '#/parcours'); return; }
  if (jeton !== chargementSeance || location.hash !== `#/seance/${id}`) return; // autre chargement plus récent, ou autre page
  protegerSeance();
  seanceOuverte = { id: s.id, n: s.n, titre_fr: s.titre_fr, competence: s.competence || null, competences: s.competences, conseils: s.conseils };
  palier = R().voyelles === 'toujours' ? 0 : L.PALIERS[royaume(s)] ?? 0;
  ecriture = s.type === 'ecriture';
  remplirDico(s);
  // Rappel : 20 cartes par tranche de 30 min (au moins 10) ; le reste se fait dans l'onglet Révision.
  // Séance de révision : les cartes faibles (boîtes 1-2, erreurs) des séances révisées, 20 au plus.
  const dues = s.type === 'revision'
    ? s.cles.filter((k) => etat.cartes[k] && (etat.cartes[k].box <= 2 || etat.erreurs[k])).sort((a, b) => (etat.erreurs[b] || 0) - (etat.erreurs[a] || 0)).slice(0, 20)
    : L.cartesDues(etat.cartes, L.aujourdhui(), Math.min(resteJour(), L.plafondRappel(R().minParJour)));
  if (s.type === 'revision' && !s.quiz.length) {
    document.body.dataset.theme = s.type;
    return afficher(barreHaut(0), h('h1', {}, s.titre_fr), h('p', {}, 'Les séances que cette révision reprend ne sont pas encore construites. Elle se remplira au fur et à mesure.'),
      h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/' }, "Retour à l'accueil")));
  }
  // V4 (5B) : un rappel, puis les volets Leçon, Exemples corrigés, Exercices, Synthèse, Quiz ; un volet absent de la séance n'est pas compté.
  const ETAPES = ['Rappel', 'Leçon', s.exemples_corriges?.length && 'Exemples corrigés', (s.exercices.length || s.a_toi) && 'Exercices', s.retenir && 'Synthèse', 'Quiz'].filter(Boolean);
  // La leçon, un écran par idée : mots nouveaux (4 au plus), contenu regroupé (L.ecransLecon), album, fin.
  // Une lettre qui a sa fiche (« formes ») dans la leçon n'est pas montrée deux fois ; sa description se lit dans la fiche.
  const contenu = s.contenu || [], fiches = new Set(contenu.filter((b) => b.t === 'formes').map((b) => b.formes[0]));
  const nouveauxMots = s.type === 'revision' ? [] : s.mots.filter((m) => !m.singulier && !fiches.has(m.ar));
  const ecransL = s.type === 'revision' ? [{}] : [...L.parPaquets(nouveauxMots, 4).map((l) => ({ mots: l })), ...L.ecransLecon(contenu, s.type === 'lecture' || s.type === 'expression'),
    ...(s.album ? [{ album: true, bloc: contenu.length }] : []), { fin: true, bloc: contenu.length + 1 }];
  const avantLecon = s.objectif ? 1 : 0;
  const listeEx = (s.exemples_corriges || []).flatMap((n) => n.items.map((x) => ({ ...x, notion: n.notion })));
  // Poids des volets : la barre avance d'un cran visible à chaque écran.
  const POIDS = { Rappel: 1 + (s.rappel?.length || 0), 'Leçon': avantLecon + ecransL.length, 'Exemples corrigés': listeEx.length + 1,
    Exercices: s.exercices.reduce((n, e) => n + e.items.length, 0) + (s.a_toi ? 2 : 0), 'Synthèse': 2, Quiz: s.quiz.length };
  const VOLET = { Rappel: 'Rappel', Objectif: 'Leçon', Comprendre: 'Leçon', "S'entraîner": 'Exercices', Retenir: 'Synthèse', 'Vérifier': 'Quiz' };
  // Séance commencée : l'étape atteinte est gardée sur l'appareil, pour la reprendre plus tard (au début de cette étape).
  // Rien d'autre n'est à garder : les erreurs et les cartes sont enregistrées au fil de l'eau, le bilan ne compte que le quiz.
  // tentative : identité stable d'un passage, gardée à la reprise ; vus : questions déjà comptées dans ce passage
  const tentative = () => (etat.enCours?.id === s.id ? etat.enCours : null);
  // durees : secondes passées par étape (mesure des volets sur les pilotes, V4) ; pos : vérifications faites dans la leçon, ou
  // exemple corrigé en cours ; bloc : bloc du contenu par lequel commence l'écran de leçon ouvert (absent des anciennes sauvegardes)
  const noter = (etape, extra = {}) => {
    const t = tentative(), maintenant = Date.now(), durees = { ...t?.durees };
    if (t?.etape && t.depuis) durees[t.etape] = (durees[t.etape] || 0) + Math.min(3600, Math.round((maintenant - t.depuis) / 1000));
    etat.enCours = { tentative: `${s.id}@${maintenant}`, vus: [], ...t, id: s.id, etape, date: L.aujourdhui(), depuis: maintenant, durees, ...(t?.etape === etape ? {} : { pos: 0, bloc: undefined }), ...extra }; sauver();
  };
  // part : avancée (0 à 1) à l'intérieur de l'étape
  // precedent : retour à l'écran d'avant (leçon et exemples)
  const etapeHaut = (nom, sousTitre = null, part = 0, precedent = null) => {
    nom = VOLET[nom] || nom;
    const n = ETAPES.indexOf(nom);
    const deux = (x) => String(x).padStart(2, '0');
    const total = ETAPES.reduce((x, e) => x + POIDS[e], 0), avant = ETAPES.slice(0, n).reduce((x, e) => x + POIDS[e], 0);
    return h('div', { class: 'tete-etape' }, barreHaut((avant + part * POIDS[nom]) / total, sousTitre),
      precedent ? h('button', { type: 'button', class: 'lien precedent', onclick: precedent }, icone('gauche'), 'Précédent') : null,
      h('p', { class: 'etape' }, h('span', { class: 'sr-only' }, `Étape ${n + 1} sur ${ETAPES.length} : ${nom}`), h('span', { class: 'etape-n', 'aria-hidden': 'true' }, `${deux(n + 1)} / ${deux(ETAPES.length)}`), h('span', { 'aria-hidden': 'true' }, nom)));
  };
  const compteur = (nom) => (i, n) => etapeHaut(nom, `${i + 1} / ${n}`, i / n);
  // Durée : estimation (index.json, scripts/duree.py) distinguée de la durée mesurée lors du dernier passage complet.
  const secondesMesurees = () => Object.values(etat.durees?.[s.id]?.durees || {}).reduce((a, b) => a + b, 0);
  const ligneDuree = () => { const x = index.seances.find((y) => y.id === s.id), e = x?.duree?.['Séance'];
    if (e && x.jours === 2) { // MAD-002 : jour 1 = rappel, leçon, exemples ; jour 2 = exercices, synthèse, quiz
      const d = x.duree, j1 = d['Rappel'] + d['Leçon'] + d['Exemples corrigés'], j2 = d['Exercices'] + d['Synthèse'] + d['Quiz'];
      return h('p', { class: 'doux petit', 'data-duree': '' }, `Durée : en deux jours, environ ${Math.round(j1)} min puis ${Math.round(j2)} min (estimation)`); }
    return e ? h('p', { class: 'doux petit', 'data-duree': '' }, 'Durée : ', L.texteDuree(e, secondesMesurees())) : null; };
  const titreSeance = () => h('div', { class: 'titre-seance' }, h('div', { class: 'surtitre' }, `${NOMS_TYPES[s.type]} · séance ${s.n}`),
    h('div', {}, ar(s.titre_ar, 'titre-ar')), h('h1', {}, ...mixte(s.titre_fr)), ligneDuree());

  // 1. Rappel : cartes du jour, puis questions sur la séance d'avant (de mémoire)
  const rappel = () => {
    const nq = s.rappel?.length || 0;
    if (!tentative()) noter('rappel'); // nouveau passage (pas une reprise) : nouvelle tentative
    const questions = () => (nq ? suiteItems(s.rappel, compteur('Rappel'), objectif, { tentative: tentative() }) : objectif());
    if (!dues.length && !nq) return objectif();
    afficher(etapeHaut('Rappel'), h('h1', {}, 'Rappel'), h('p', { class: 'chapeau' }, 'De mémoire, avant la nouveauté.'), ligneDuree(),
      h('ul', { class: 'liste-sobre' }, dues.length ? h('li', {}, h('strong', {}, String(dues.length)), ` carte${dues.length > 1 ? 's' : ''} à revoir aujourd'hui`) : null,
        nq ? h('li', {}, h('strong', {}, String(nq)), ` question${nq > 1 ? 's' : ''} sur ce que vous avez déjà appris`) : null),
      pied(h('button', { class: 'principal large', onclick: () => (dues.length ? revision(dues, questions, { entete: compteur('Rappel') }) : questions()) }, 'Commencer')));
  };
  // 2. Objectif : ce que l'on saura faire, puis la leçon tout de suite (MAD-017 : aucune question sur ce qui n'est pas encore expliqué)
  const objectif = () => {
    noter('objectif');
    if (!s.objectif) return comprendre();
    afficher(etapeHaut('Objectif'), titreSeance(),
      h('div', { class: 'bloc objectif' }, h('div', { class: 'surtitre' }, 'À la fin, vous saurez'),
        h('ul', {}, s.objectif.map((o) => h('li', {}, ...mixte(o))))),
      pied(h('button', { class: 'principal large', onclick: () => comprendre() }, 'Commencer la leçon')));
  };
  // 3. Comprendre : une idée par écran ; chaque « verif » a le sien et ne laisse continuer qu'après la réponse
  let premier = null, aRetenir = false, lignes = []; // premier locuteur d'un dialogue ; encadré après « En résumé » / « À retenir » ; répliques du dialogue en cours
  const rendre = (b) => {
      if (b.t === 'pratique') return blocPratique([...lignes]);
      if (b.t === 'titre') { lignes = []; aRetenir = /^(En résumé|À retenir)/.test(b.fr); return h('h2', { class: aRetenir ? 'titre-retenir' : '' }, ...mixte(b.fr)); }
      if (b.t === 'formes') return blocFormes({ ...b, plus: s.mots.find((m) => m.ar === b.formes[0])?.fr });
      if (b.t === 'decomposition') return blocDecomposition(b);
      if (b.t === 'contraste') return blocContraste(b);
      if (b.t === 'carte') return blocCarte(b);
      if (b.t === 'exemple') {
        const lecture = s.type === 'lecture' || s.type === 'expression';
        const d = /^([A-ZÀ-Ý][\p{L}'-]+) : (.+)$/u.exec(b.fr);
        if (!d) return blocPhrase(b.ar, b.fr, b.img, null, '', lecture);
        premier ??= d[1];
        const bulle = blocPhrase(b.ar, d[2], b.img, d[1], d[1] === premier ? 'gauche' : 'droite', lecture);
        lignes.push({ qui: d[1], ar: b.ar, fr: d[2], bulle });
        return bulle;
      }
      return h('p', { class: aRetenir ? 'encadre' : '' }, ...aere(b.fr));
  };
  // « Revoir la règle » pendant les exercices : la leçon sans ses vérifications, dans une fenêtre ; la fermer ramène à la question.
  const revoirRegle = () => {
    premier = null; aRetenir = false; lignes = [];
    const d = h('dialog', { class: 'dialogue regle-dialogue', 'aria-label': 'La règle' },
      h('h2', {}, 'La règle'), h('div', { class: 'lecon' }, s.contenu.filter((b) => b.t !== 'verif').map(rendre)),
      ...(s.aides || []).map(blocPasCompris),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'principal', onclick: () => d.close() }, 'Revenir à la question')));
    d.addEventListener('close', () => d.remove());
    document.body.append(d); rendreEcoutable?.(); if (d.showModal) d.showModal();
  };
  // « Je n'ai pas compris » : cinq aides écrites à l'avance, ouvertes sur place (hors ligne) ; on reste sur l'activité en cours.
  const blocPasCompris = (a) => {
    const zone = h('div', { class: 'aide-contenu', role: 'region', 'aria-live': 'polite' });
    const montrer = (quoi, ...contenu) => { zone.replaceChildren(...contenu); noterAide(`${quoi}:${a.partie}`); rendreEcoutable?.(); };
    const prerequis = async () => {
      const lien = a.prerequis.seance ? index.seances.find((x) => x.id === a.prerequis.seance) : null;
      let points = [];
      if (lien) try { points = (await (await fetch(`content/fr/seances/${lien.id}.json`)).json()).retenir || []; } catch { /* hors ligne sans cache : le texte suffit */ }
      montrer('prerequis', h('p', {}, ...mixte(a.prerequis.texte)), points.length ? h('ul', {}, points.map((x) => h('li', {}, ...mixte(x)))) : null,
        lien ? h('p', { class: 'petit' }, h('a', { href: `#/album/${lien.id}` }, `Ouvrir la fiche de la séance ${lien.n}`), ' (vous reprendrez ici ensuite).') : null);
    };
    const ko = etat.competences?.[s.competence]?.ko || 0;
    const choix = [
      ['simple', 'Explique-moi plus simplement', () => montrer('simple', h('p', {}, ...aere(a.simple)))],
      ['exemple', 'Montre-moi un autre exemple', () => montrer('exemple', h('div', { class: 'phrase-ar' }, arP(a.exemple.ar), ' ', boutonSon(a.exemple.ar)), h('p', { class: 'fr doux' }, a.exemple.fr), h('p', {}, ...aere(a.exemple.explication)))],
      ['compare', 'Compare avec une notion connue', () => montrer('compare', h('p', {}, ...aere(a.compare)))],
      ['erreur', 'Explique mon erreur', () => montrer('erreur', ko ? h('p', { class: 'doux petit' }, `Ce point vous a déjà échappé ${ko} fois. L'erreur la plus fréquente :`) : h('p', { class: 'doux petit' }, 'L’erreur la plus fréquente sur ce point :'), h('p', {}, ...aere(a.erreur)))],
      ['prerequis', 'Revoir le prérequis', prerequis]];
    return h('details', { class: 'pas-compris', 'data-partie': a.partie }, h('summary', {}, h('span', {}, ...mixte(`Je n’ai pas compris : ${a.notion}`))),
      h('div', { class: 'choix-aides' }, choix.map(([k, t, f]) => h('button', { type: 'button', class: 'petit', 'data-aide': k, onclick: f }, t))), zone);
  };
  // Pluriels, racines : à consulter, jamais évalués ; repliés sous les cartes.
  const formesRepliees = (liste) => {
    const l = liste.map((m) => mots.get(m.ar) || m).map((m) => [m, formesMot(m)]).filter(([, f]) => f);
    return l.length ? h('details', { class: 'traduction' }, h('summary', {}, 'Pluriels et racines'), l.map(([m, f]) => h('div', { class: 'formes-repliees' }, ar(m.ar), f))) : null;
  };
  const noteRepliee = () => h('details', { class: 'traduction' }, h('summary', {}, 'Pourquoi ce mot est-il souligné ?'), noteDecouverte());
  // position : écran à ouvrir (null = celui de la reprise)
  const comprendre = (position = null) => {
    if (s.type === 'revision') { noter('comprendre'); return syntheseRevision(); }
    premier = null; aRetenir = false; lignes = [];
    const rendus = contenu.map((b) => (b.t === 'verif' ? null : rendre(b))); // dans l'ordre : dialogues et « À retenir » dépendent de ce qui précède
    const glossaire = s.glossaire?.length ? h('details', { class: 'glossaire' }, h('summary', {}, `Autres mots du texte (${s.glossaire.length}) : à comprendre, pas à apprendre`),
      h('ul', { class: 'liste-sobre' }, s.glossaire.map((g) => h('li', {}, ar(g.ar, 'petit'), ' : ', g.fr)))) : null;
    const verifs = ecransL.filter((e) => e.verif);
    let faites = tentative()?.etape === 'comprendre' ? tentative().pos || 0 : 0; // vérifications déjà faites : jamais à refaire pour avancer
    const contenus = []; // écrans déjà ouverts, gardés tels quels (réponse comprise) pour « Précédent »
    let noteVue = !decouv;
    const construire = (i) => {
      const e = ecransL[i], suite = () => aller(i + 1);
      const continuer = () => pied(h('button', { class: 'principal large', 'data-continuer': '', onclick: suite }, 'Continuer'));
      if (e.mots) return [h('section', { class: 'ecran' }, h('h2', {}, s.type === 'ecriture' && e.mots.some((m) => m.cat === 'lettre') ? 'Les lettres et les mots nouveaux' : 'Les mots nouveaux'),
        h('div', { class: 'grille-mots' }, e.mots.map((m) => carteMot(mots.get(m.ar) || m, false))), formesRepliees(e.mots), ecransL[i + 1]?.mots ? null : glossaire), continuer()];
      if (e.album) return [h('section', { class: 'ecran' }, blocAlbum({ ...s.album, schema: null })), continuer()]; // le schéma se reconstruit à l'étape Synthèse
      if (e.fin) return finLecon(nouveauxMots.length ? null : glossaire);
      const aides = (s.aides || []).filter((a) => a.partie === e.partie && ecransL.findLast((x) => x.partie === e.partie && !x.verif) === (e.verif ? undefined : e)).map(blocPasCompris);
      if (e.verif) {
        const b = contenu[e.bloc], zone = h('div', { class: 'reponses' }), n = verifs.indexOf(e);
        RENDUS[b.forme](b, () => { faites = Math.max(faites, n + 1); suite(); }, zone);
        return [h('section', { class: 'ecran verif', 'data-verif': b.id }, h('div', { class: 'surtitre' }, 'À vous'), h('h2', { class: 'consigne' }, ...consigne(b.consigne)), enonce(b), zone, ...aides),
          n < faites ? pied(h('button', { class: 'large', 'data-continuer': '', onclick: suite }, 'Déjà fait : continuer')) : null];
      }
      const ecran = h('section', { class: `ecran${e.blocs.some((k) => ['titre', 'formes'].includes(contenu[k].t)) ? '' : ' centre-ecran'}` }, ...e.blocs.map((k) => rendus[k]), ...aides);
      if (!noteVue && [...decouv.mots.keys()].some((k) => ecran.textContent.includes(k))) { noteVue = true; ecran.append(noteRepliee()); }
      return [ecran, continuer()];
    };
    const aller = (i) => {
      const e = ecransL[i];
      noter('comprendre', { pos: faites, bloc: e.bloc });
      afficher(etapeHaut('Comprendre', null, (avantLecon + i) / POIDS['Leçon'], i ? () => aller(i - 1) : null), i || s.objectif ? null : titreSeance(), ...(contenus[i] ||= construire(i)));
      if (e.verif) itemCourant = contenu[e.bloc];
    };
    // Reprise : l'écran quitté ; sauvegarde d'avant les écrans (pos seul) : l'écran qui suit la dernière vérification faite.
    const bloc = tentative()?.etape === 'comprendre' ? tentative().bloc : undefined;
    const repris = bloc === undefined ? -1 : ecransL.findIndex((e) => e.bloc >= bloc);
    aller(position ?? (repris >= 0 ? repris : faites ? Math.min(ecransL.indexOf(verifs[Math.min(faites, verifs.length) - 1]) + 1, ecransL.length - 1) : 0));
  };
  const finLecon = (glossaire) => [h('section', { class: 'ecran' }, h('div', { class: 'surtitre' }, 'Leçon terminée'), h('h2', {}, 'Une question avant de pratiquer ?'),
    s.questions ? h('div', { class: 'faq' }, s.questions.map((x) => h('details', { class: 'question' }, h('summary', {}, h('span', {}, ...mixte(x.q))), h('p', {}, ...aere(x.r))))) : null, glossaire),
    ...(listeEx.length ? pointArret('comprendre', () => exemples(), 'exemples', 'Voir les exemples corrigés') : pointArret('comprendre', entrainer, 'entrainer', 'Passer aux exercices'))];
  // Points d'arrêt (G1) : après la Leçon et après les Exemples corrigés. Le parcours choisi dit lequel est conseillé ;
  // s'arrêter garde l'étape suivante pour la reprise, et la journée compte comme jour d'étude.
  const pointArret = (etape, suivant, cleSuivante, libelle) => {
    const niveau = L.arretApres(L.parcoursDe(R()), etape, !!s.exemples_corriges?.length, s.jours);
    const arret = () => { noter(cleSuivante); if (niveau === 'jour' && etat.enCours) etat.enCours.finJour1 = L.aujourdhui(); if (!etat.jours.includes(L.aujourdhui())) etat.jours.push(L.aujourdhui()); sauver(); sortirDeSeance(); };
    // Séance en deux jours (MAD-002) : le jour 1 finit ici ; continuer reste possible.
    if (niveau === 'jour') return [h('div', { class: 'bloc', 'data-arret-jour': '1' }, h('strong', {}, 'Fin du jour 1'),
      h('p', {}, 'Cette séance se fait en deux jours. Demain, elle reprendra aux exercices, sans refaire la leçon ni les exemples.')),
      pied(h('button', { class: 'principal large', 'data-arret': etape, onclick: arret }, 'Terminer le jour 1'),
        h('button', { type: 'button', class: 'large', onclick: suivant }, `${libelle} quand même`))];
    return [niveau === 'conseille' ? h('p', { class: 'doux petit centre', 'data-arret-conseille': etape }, `Point d’arrêt conseillé pour votre parcours. Si vous vous arrêtez, la séance reprendra ${cleSuivante === 'exemples' ? 'aux exemples corrigés' : 'aux exercices'}.`) : null,
      pied(h('button', { class: 'principal large', onclick: suivant }, libelle),
        niveau ? h('button', { type: 'button', class: 'large', 'data-arret': etape, onclick: arret }, 'M’arrêter ici pour aujourd’hui') : null)];
  };
  // G5 : les pièges des exemples corrigés (contrastes) de chaque séance reprise, repliés ; pas avant un test (sans aide).
  const pieges = (x) => {
    const l = s.source.test ? [] : (x.exemples_corriges || []).flatMap((n) => n.items.filter((e) => e.sorte === 'contraste'));
    return l.length ? h('details', { class: 'pieges', 'data-pieges': x.id }, h('summary', {}, `Pièges à éviter (${l.length})`),
      h('ul', { class: 'liste-sobre' }, l.map((e) => h('li', { 'data-piege': e.id }, arP(e.ar), ' ', boutonSon(e.ar), h('p', { class: 'petit' }, ...aere(e.raisonnement.at(-1))))))) : null;
  };
  const syntheseRevision = () => {
    afficher(etapeHaut('Comprendre'), titreSeance(),
      h('p', {}, s.source.test ? `Ce test reprend ${pluriel(s.sources.length, 'séance')} : ${s.quiz.length} questions, sans aide. Le résultat est donné par type de cours ; rien n'est bloqué.`
        : `Cette révision reprend ${pluriel(s.sources.length, 'séance')} déjà ${s.sources.length > 1 ? 'construites' : 'construite'}${s.source.lecons ? ` dans les leçons ${s.source.lecons[0]} à ${s.source.lecons[1]}` : ''}. C'est une consolidation de ce qui existe, pas une couverture complète du programme. Relisez l'essentiel, puis entraînez-vous : les exercices de vos erreurs passent en premier.`),
      h('div', { class: 'faq' }, s.sources.map((x) => h('details', { class: 'question reprise' }, h('summary', {}, h('span', {}, h('span', { class: 'surtitre' }, `Séance ${x.n} · ${NOMS_TYPES[x.type]}`), ...mixte(x.titre_fr))),
        x.retenir ? h('ul', {}, x.retenir.map((r) => h('li', {}, ...mixte(r)))) : null, pieges(x),
        h('p', { class: 'petit' }, h('a', { href: `#/seance/${x.id}` }, 'Refaire cette séance'))))),
      pied(h('button', { class: 'principal large', onclick: s.exercices.length ? entrainer : verifier }, s.exercices.length ? 'Passer aux exercices' : 'Commencer le test')));
  };
  // Exemples corrigés : trois applications par notion (direct, variation, contraste), une par écran. Le premier de chaque notion est
  // montré entièrement résolu (MAD-017) ; pour les suivants, on cherche, puis on dévoile le raisonnement. L'arabe n'est montré d'abord que s'il est l'énoncé ; s'il est la réponse, il vient avec la correction.
  const estEnonce = (x) => s.type === 'lecture' || /^Comparez/.test(x.consigne) || x.consigne.includes(x.ar.replace(/[.؟]$/, ''));
  const exemples = () => {
    const contenus = [], premiers = tentative()?.etape === 'exemples' ? Math.min(tentative().pos || 0, listeEx.length) : 0;
    const construire = (i) => {
      const x = listeEx[i];
      if (!x) return [h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('ampoule')), h('h1', {}, 'À vous de pratiquer'), h('p', {}, 'Vous avez vu comment raisonner. Les exercices vous donnent la main.')),
        ...pointArret('exemples', entrainer, 'entrainer', 'Passer aux exercices')];
      const arabe = h('div', { class: `phrase-ar${/\s/.test(x.ar) ? ' longue' : ''}` }, arP(x.ar, 'grand'), ' ', boutonSon(x.ar), boutonLent(x.ar)), enonce = estEnonce(x), resolu = x.sorte === 'direct';
      const corr = h('div', { class: 'raisonnement', hidden: !resolu, tabindex: -1, 'aria-label': 'Correction expliquée' }, enonce ? null : arabe,
        R().translit ? h('div', { class: 'translit' }, L.translitterer(x.ar)) : null, h('div', { class: 'fr doux' }, ...mixte(x.fr)),
        h('ol', {}, x.raisonnement.map((t) => h('li', {}, ...aere(t)))),
        x.contraste ? h('div', { class: 'contraste' }, h('span', { class: 'doux petit' }, 'À comparer : '), arP(x.contraste.ar), ' ', boutonSon(x.contraste.ar), h('span', { class: 'doux' }, ' ', ...mixte(x.contraste.fr))) : null);
      const cherche = h('p', { class: 'doux', 'data-p04': '' }, resolu ? 'Exemple résolu : suivez le raisonnement.' : 'Cherchez d’abord dans votre tête. Rien n’est noté ici.');
      const continuer = () => h('button', { class: 'principal large', 'data-continuer': '', onclick: () => aller(i + 1) }, 'Continuer');
      const bas = pied(h('button', { type: 'button', class: 'lien', 'data-passer': 'exemples', onclick: () => aller(listeEx.length) }, 'Tout passer'),
        resolu ? continuer() : h('button', { class: 'principal large', 'data-voir': x.id, onclick: () => { corr.hidden = false; cherche.remove(); bas.replaceChildren(continuer()); focaliser(corr); } }, 'Voir la réponse'));
      return [h('article', { class: 'ecran exemple-corrige', 'data-exemple': x.id, 'data-sorte': x.sorte },
        h('p', { class: 'notion' }, ...mixte(x.notion)), h('h2', { class: 'consigne' }, ...consigne(x.consigne)),
        x.img ? vignette(x.img, 'img') : null, enonce ? arabe : null, cherche, corr), bas];
    };
    const aller = (i) => {
      noter('exemples', { pos: i });
      afficher(etapeHaut('Exemples corrigés', listeEx[i] ? `${i + 1} / ${listeEx.length}` : null, i / POIDS['Exemples corrigés'], i ? () => aller(i - 1) : () => comprendre(ecransL.length - 1)), ...(contenus[i] ||= construire(i)));
    };
    aller(premiers);
  };
  // « À vous de jouer » (5C) : production seule, indice et rappel à la demande, correction expliquée, puis une phrase inédite (transfert).
  const aToi = (a, n) => ({ ...a, consigne: a.consigne, indice: undefined, rappel: undefined, _indice: a.indice, _rappel: a.rappel,
    explication: a.correction, corrige: a.correction, _aToi: n, inedite: undefined });
  // 4. S'entraîner : du plus facile (reconnaître) au plus difficile (produire), avec des notions anciennes mêlées
  // Exercices déjà mêlés à cette séance (P-03) ou posés au Rappel : ils ne sont pas redonnés.
  const meles = new Set((s.rappel || []).filter((x) => x._mele).map((x) => x.id));
  const anciensDe = async (avant) => (await itemsAnciens(avant)).filter((it) => !meles.has(it.id));
  // Jour 2 d'une séance en deux jours (MAD-017) : les cartes du jour et les vérifications de la leçon, de mémoire, avant les exercices.
  const rappelJour2 = () => {
    const questions = contenu.filter((b) => b.t === 'verif').map((b) => ({ ...b, ancien: true, _mele: true, _seance: s.id, _central: s.competence || null, _conseils: s.conseils }));
    const suite = () => { noter('entrainer', { jour2: true }); entrainer(); };
    const verifs = () => suiteItems(questions, compteur('Rappel'), suite);
    afficher(etapeHaut('Rappel'), h('h1', { 'data-jour2': '' }, 'Jour 2'), h('p', { class: 'chapeau' }, 'D’abord, retrouvez de mémoire ce que vous avez appris au jour 1. Les exercices viennent juste après.'),
      pied(h('button', { class: 'principal large', onclick: () => (dues.length ? revision(dues, verifs, { entete: compteur('Rappel') }) : verifs()) }, 'Commencer')));
  };
  const entrainer = async () => {
    noter('entrainer');
    const t = tentative();
    if (t.finJour1 && t.finJour1 < L.aujourdhui() && !t.jour2) return rappelJour2();
    const propres = [...s.exercices.flatMap((e) => e.items.map((it) => ({ forme: e.forme, consigne: e.consigne, ...it }))),
      ...(s.a_toi ? [aToi(s.a_toi, 1), ...(s.a_toi.inedite ? [aToi(s.a_toi.inedite, 2)] : [])] : [])];
    // P-03 (lot 4.3) : environ 1 item sur 5 vient des séances du même module déjà faites (notions vues : rien d'inédit).
    const faites = index.seances.filter((x) => x.module === s.module && x.type !== 'revision' && x.n < s.n && etat.seances[x.id] && (s.module !== 'A' || s.n >= 5)).slice(-4); // premières lettres : rien que la leçon du jour
    let anciens = [];
    try { anciens = faites.length ? melanger(await anciensDe(faites)) : []; } catch { /* hors ligne sans ces séances : pas d'intercalage */ }
    const items = L.entrelacer(propres, anciens);
    items.forEach((x) => x._mele && meles.add(x.id));
    suiteItems(items, compteur("S'entraîner"), L.parcoursDe(R()) === 'approfondi' ? approfondir : retenir, { tentative: tentative(), reessai: true, regle: s.contenu?.length ? revoirRegle : null });
  };
  // Parcours approfondi (45 min, G1) : exercices facultatifs pris dans les deux séances précédentes du même module
  // (pratique espacée et entrelacée), comptés pour ces séances-là comme dans une révision ; jamais pour la validation de celle-ci.
  const approfondir = async () => {
    noter('approfondir');
    const avant = index.seances.filter((x) => x.module === s.module && x.type !== 'revision' && x.n < s.n).slice(-2);
    let items;
    try { items = melanger(await anciensDe(avant)).slice(0, 6); }
    catch { return ecranErreurChargement(() => lancerSeance(s.id), '#/parcours'); }
    if (!items.length) return retenir();
    afficher(etapeHaut("S'entraîner"), h('div', { class: 'carte-pause', 'data-approfondir': '' }, h('div', { class: 'pause-icone' }, icone('refaire')),
      h('h1', {}, 'Pour aller plus loin'), h('p', {}, `Facultatif : ${pluriel(items.length, 'exercice')} des séances précédentes (${avant.map((x) => x.n).join(' et ')}), pour garder en mémoire ce qui est déjà appris. Ils ne changent pas la validation de cette séance.`)),
    pied(h('button', { class: 'principal large', onclick: () => suiteItems(items, compteur('Pour aller plus loin'), retenir, {}) }, 'Faire ces exercices'),
      h('button', { type: 'button', class: 'large', 'data-passer': 'approfondir', onclick: retenir }, 'Passer à la synthèse')));
  };
  // 5. Retenir : se rappeler de mémoire (en silence ou par écrit), puis comparer avec l'essentiel
  const retenir = () => {
    noter(s.retenir ? 'retenir' : 'verifier'); // sans « Retenir », cet écran est le seuil du quiz
    if (!s.retenir) {
      return afficher(etapeHaut('Vérifier'), h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')),
        h('h1', {}, 'Exercices terminés'), h('p', {}, 'Reste le quiz. '), h('p', {}, seuilQuiz(s))),
      pied(h('button', { class: 'principal large', onclick: verifier }, 'Commencer le quiz')));
    }
    const essentiel = () => afficher(etapeHaut('Retenir', null, .5, retenir), h('section', { class: 'ecran' }, h('h2', {}, "L'essentiel"),
      h('div', { class: 'bloc encadre-retenir' }, h('ol', {}, s.retenir.map((x) => h('li', {}, ...mixte(x))))),
      h('p', { class: 'doux petit' }, `${s.regles?.length ? 'Vous le reverrez en cartes de révision. ' : ''}Reste le quiz. ${seuilQuiz(s)}`)),
    pied(h('button', { class: 'principal large', onclick: verifier }, 'Commencer le quiz')));
    const voir = pied(h('button', { class: 'principal large', onclick: essentiel }, "Voir l'essentiel"));
    const schema = s.album?.schema ? blocSchema(s.album.schema, () => { voir.hidden = false; }) : null; // reconstruire les liens de mémoire avant la synthèse complète
    if (schema) voir.hidden = true;
    afficher(etapeHaut('Retenir'), h('div', { class: `carte-pause${schema ? ' compacte' : ''}` }, schema ? null : h('div', { class: 'pause-icone' }, icone('ampoule')),
      h('h1', {}, 'Se rappeler de mémoire'),
      h('p', {}, schema ? 'Sans regarder la leçon, complétez le schéma.' : "Sans regarder, redites-vous l'essentiel avec vos mots, dans votre tête ou par écrit.")),
    schema, voir);
  };
  // 6. Vérifier : mini-quiz sans aide, puis bilan
  const verifier = () => { noter('verifier'); enQuiz = true; suiteItems(s.quiz, compteur('Vérifier'), (res) => { enQuiz = false; bilan(res); }, { tentative: tentative() }); };
  const bilan = (res) => {
    const date = L.aujourdhui();
    // Décision unique (ordres V2) : la même pour le bilan, le parcours, les progrès, la reprise et les certificats.
    const central = s.type === 'revision' ? null : s.competence || `${s.id.replace('-', '')}.general`;
    const d = L.decision(res, { central, indispensables: s.indispensables || [] }), { pct } = d;
    const valide = d.verdict === 'valide';
    const verifiee = (r) => !r.statut || r.statut === 'seul' || r.statut === 'aide';
    const ratees = [...new Set(res.filter((r) => !r.juste && verifiee(r) && r.libelle).map((r) => r.libelle))];
    if (s.source?.test) {
      const parType = {}; // mêmes exclusions que le bilan général : seules les réponses vérifiées comptent
      for (const r of res.filter(verifiee)) { const x = (parType[r.type] ||= { justes: 0, total: 0 }); x.total++; if (r.juste) x.justes++; }
      const m = royaume(s), construites = index.seances.filter((x) => royaume(x) === m && x.type !== 'revision').length;
      etat.tests = { ...etat.tests, [s.id]: { ...L.noterTest(etat.tests?.[s.id], d, date, { construites, prevues: index.modules[m] || 0,
        certifiante: !!s.source.certifiante, version: index.version || '', competences: [...new Set(res.map((r) => r.comp).filter(Boolean))], parType }),
        aRefaire: [...new Set(res.filter((r) => !r.juste && verifiee(r)).map((r) => r.seance))] } };
    }
    const ancienne = etat.seances[s.id];
    etat.seances[s.id] = L.noterSeance(ancienne, d, date);
    if (!etat.jours.includes(date)) etat.jours.push(date);
    for (const m of s.mots) {
      const w = mots.get(m.ar);
      if (w?.essentiel && !etat.cartes[m.ar] && !etat.enAttente.includes(m.ar)) etat.enAttente.push(m.ar);
    }
    const nouveaux = introduireNouveaux();
    seanceFinie = true;
    // Les cartes de règles entrent tout de suite (peu nombreuses), sans plafond.
    let nbRegles = 0;
    for (const rg of regles.values()) if (rg.seance === s.id && !etat.cartes[rg.id]) { etat.cartes[rg.id] = L.nouvelleCarte(date); nbRegles++; }
    if (etat.enCours?.id === s.id) { // séance finie : plus rien à reprendre ; on garde les durées par volet (mesure V4)
      const t = etat.enCours, durees = { ...t.durees };
      if (t.etape && t.depuis) durees[t.etape] = (durees[t.etape] || 0) + Math.min(3600, Math.round((Date.now() - t.depuis) / 1000));
      etat.durees = { ...etat.durees, [s.id]: { le: date, durees, aides: (t.aides || []).length } };
      delete etat.enCours;
    }
    sauver();
    const carnet = [ // le détail, replié : rien d'indispensable pour continuer
      ancienne ? h('p', {}, `Meilleur résultat : ${etat.seances[s.id].pct} %. Validée ${etat.seances[s.id].valideLe ? `le ${fmtDate(etat.seances[s.id].valideLe)}` : 'pas encore'}.`, etat.seances[s.id].revuLe ? ` Maîtrise vérifiée le ${fmtDate(etat.seances[s.id].revuLe)}.` : '') : null,
      s.type === 'revision' && !nouveaux ? null : h('p', {}, nouveaux ? `${nouveaux} nouvelle${nouveaux > 1 ? 's' : ''} carte${nouveaux > 1 ? 's' : ''} de mots ajoutée${nouveaux > 1 ? 's' : ''} à vos révisions.` : freinRetard ? 'Aucune nouvelle carte de mot aujourd\'hui.' : 'Aucune nouvelle carte de mot aujourd\'hui (plafond du jour atteint).'),
      freinRetard ? h('p', {}, `${freinRetard} cartes attendent une révision : les mots nouveaux arrivent moins vite le temps de les rattraper. Rien n'est perdu.`) : null,
      nbRegles ? h('p', {}, `${pluriel(nbRegles, 'carte')} de règle${nbRegles > 1 ? 's' : ''} ajoutée${nbRegles > 1 ? 's' : ''}.`) : null,
      nouveaux || nbRegles ? h('p', {}, 'Première révision : demain, dans l’étape « Rappel » de votre prochaine séance ou dans l’onglet Révision.') : null,
      etat.enAttente.length ? h('p', {}, `${pluriel(etat.enAttente.length, 'mot')} en attente : ils entreront dans les cartes lors des prochaines séances.`) : null,
      ligneDuree()].filter(Boolean);
    afficher(etapeHaut('Vérifier', null, 1), h('div', { class: 'surtitre centre' }, 'Bilan de la séance'),
      h('h1', { class: 'centre' }, valide ? (s.source?.test ? 'Test réussi' : 'Bravo, séance validée') : 'Séance terminée'),
      h('div', { class: 'centre' }, h('div', { class: `score ${valide ? 'valide' : ''}`, style: `--cible:${pct}` }, h('strong', {}, d.verdict === 'a-evaluer' ? '—' : `${d.pctTexte} %`))),
      h('p', { class: 'centre doux petit', 'data-decision': `${d.correct}/${d.verifie}/${d.prevu}/${d.verdict}` }, d.verdict === 'a-evaluer' ? 'Aucune réponse de ce quiz ne peut être jugée par l’application.' : `${d.correct} réponse${d.correct > 1 ? 's' : ''} juste${d.correct > 1 ? 's' : ''} sur ${d.verifie} vérifiée${d.verifie > 1 ? 's' : ''} (${d.prevu} prévue${d.prevu > 1 ? 's' : ''}).`,
        d.assistees ? ` ${d.assistees} avec aide.` : '', d.autoevaluees ? ` ${d.autoevaluees} jugée${d.autoevaluees > 1 ? 's' : ''} par vous-même, hors score.` : '', d.nonJuges ? ` ${d.nonJuges} écoute${d.nonJuges > 1 ? 's' : ''} à vérifier (son indisponible), hors score.` : ''),
      d.nonJuges ? h('div', { class: 'bloc ecoutes-attente', 'data-ecoutes-attente': d.nonJuges }, h('span', { class: 'mention' }, 'Écoutes en attente'), ` ${pluriel(d.nonJuges, 'écoute')} à reprendre quand le son répondra (Mes erreurs). Elles ne changent ni le score ni le seuil de validation.`) : null,
      valide ? null : h('p', { class: 'centre verdict' }, d.verdict === 'a-evaluer' ? [h('span', { class: 'mention' }, 'À évaluer'), ' Comparez vos réponses avec les corrigés.']
        : d.verdict === 'partiel' ? [h('span', { class: 'mention' }, 'Bilan partiel'), ` ${motifsTexte(d, s)}. La séance n’est pas validée ; vous pourrez compléter plus tard.`]
        : [h('span', { class: 'mention' }, 'À consolider'), ` ${motifsTexte(d, s)}. Les points manqués reviendront dans vos révisions.`]),
      s.source?.test ? h('div', { class: 'bloc' }, h('div', { class: 'surtitre' }, 'Par type de cours'),
        Object.entries(etat.tests[s.id].parType).map(([t, v]) => h('div', { class: 'pile', style: 'margin:.5rem 0' },
          h('div', { class: 'ligne petit' }, NOMS_TYPES[t], h('span', { class: 'doux' }, `${v.justes} / ${v.total}`)), barre(v.justes, v.total))),
        etat.tests[s.id].aRefaire.length ? h('p', { class: 'petit' }, 'À revoir : ', ...etat.tests[s.id].aRefaire.flatMap((k, i) => {
          const x = index.seances.find((y) => y.id === k); return [i ? ', ' : '', h('a', { href: `#/seance/${k}` }, `séance ${x?.n ?? k}`)];
        })) : h('p', { class: 'petit' }, 'Aucune erreur.'),
        h('p', {}, valide ? 'Test réussi.' : 'Les séances ci-dessus sont à revoir ; le test peut se refaire quand vous voulez.')) : null,
      s.objectif && valide ? h('div', { class: 'bloc objectif' }, h('div', { class: 'surtitre' }, 'Vous savez maintenant'),
        h('ul', { class: 'coches' }, s.objectif.map((o) => h('li', {}, ...mixte(o))))) : null,
      (s.source?.test || s.module === 'A') && ['obtenu', 'participation'].includes(certificat(royaume(s)).etat) ? h('div', { class: 'bloc certificat-annonce' }, h('div', { class: 'surtitre' }, 'Certificat'),
        h('p', {}, certificat(royaume(s)).etat === 'obtenu' ? `Le ${CHATEAUX[royaume(s)].nom.toLocaleLowerCase('fr-FR')} est bâti : votre certificat est prêt.` : 'Toutes les séances de l’alphabet sont faites : votre attestation de participation est prête.'),
        h('a', { class: 'bouton principal large', href: `#/certificat/${royaume(s)}` }, ...avecIcone('Obtenir mon certificat', 'fleche'))) : null,
      ratees.length ? h('div', { class: 'bloc' }, h('p', {}, 'À revoir avec un autre exemple : ', ratees.join(' ; '), '.'),
        h('div', { class: 'actions' }, h('a', { class: 'bouton large', href: '#/erreurs', onclick: (e) => { e.preventDefault(); sortirDeSeance('#/erreurs'); } }, 'Revoir mes erreurs'))) : null,
      ...finDeSeance(),
      carnet.length ? h('details', { class: 'traduction carnet' }, h('summary', {}, 'Vos cartes et le détail'), ...carnet) : null,
      pied(h('a', { class: 'bouton principal large', href: '#/', onclick: (e) => { e.preventDefault(); sortirDeSeance(); } }, 'Terminer')));
  };
  // Fin nette : c'est tout pour aujourd'hui ; la prochaine séance est annoncée selon le rythme choisi (rien n'est bloqué).
  const finDeSeance = () => {
    const suivante = index.seances.find(aFaire);
    const date = L.planifier(1, R().jours, L.ajouterJours(L.aujourdhui(), 1), 30)[0]?.date;
    return [h('div', { class: 'bloc fin-du-jour' }, h('strong', {}, "C'est tout pour aujourd'hui."),
      suivante ? h('p', {}, 'Prochaine étape : ', h('b', {}, suivante.titre_fr), date ? `. Rendez-vous conseillé : ${fmtJour(date)}.` : '.') : null,
      suivante ? h('a', { class: 'petit continuer-seance', href: `#/seance/${suivante.id}` }, 'Continuer quand même avec la séance suivante') : null)];
  };
  document.body.dataset.theme = s.type; // grammaire : style « fiche de cours » ; lecture et expression : vert
  const REPRISE = { objectif: ['Leçon', objectif], comprendre: ['Leçon', comprendre], exemples: ['Exemples corrigés', exemples], entrainer: ['Exercices', entrainer], approfondir: ['Exercices', approfondir], retenir: ['Synthèse', retenir], verifier: ['Quiz', verifier] };
  const ec = etat.enCours; // vérifié : une sauvegarde importée peut être abîmée
  const reprise = ec?.id === s.id && Object.hasOwn(REPRISE, ec.etape) && /^\d{4}-\d\d-\d\d$/.test(ec.date) ? REPRISE[ec.etape] : null;
  if (!reprise) return rappel();
  afficher(barreHaut(0), titreSeance(),
    h('div', { class: 'bloc' }, h('p', {}, `Vous avez commencé cette séance ${etat.enCours.date === L.aujourdhui() ? "aujourd'hui" : `le ${fmtJour(etat.enCours.date)}`}, et vous en étiez à l'étape « ${reprise[0]} ».`)),
    h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => reprise[1]() }, ...avecIcone(`Reprendre à l'étape « ${reprise[0]} »`, 'fleche')),
      h('button', { class: 'large', onclick: () => { delete etat.enCours; sauver(); rappel(); } }, 'Recommencer depuis le début')));
}

// ---------- Calendrier, série ----------
// Choix des jours d'étude : 7 boutons à bascule, du lundi au dimanche (au moins un jour).
function choixJours(valeur, changer) {
  let choisis = [...valeur];
  const boutons = [1, 2, 3, 4, 5, 6, 0].map((j) => {
    const b = h('button', { type: 'button', class: 'jour', 'aria-pressed': String(choisis.includes(j)), 'aria-label': NOMS_JOURS[j], title: NOMS_JOURS[j],
      onclick: () => {
        const nv = choisis.includes(j) ? choisis.filter((x) => x !== j) : [...choisis, j];
        if (!nv.length) return;
        choisis = nv; b.setAttribute('aria-pressed', String(choisis.includes(j))); changer(choisis);
      } }, NOMS_JOURS[j][0].toUpperCase());
    return b;
  });
  return h('div', { class: 'jours', role: 'group', 'aria-label': "Jours d'étude" }, boutons);
}
// Une séance déjà faite aujourd'hui : la suite du calendrier commence demain.
function depuisAujourdhui() {
  // séance finie aujourd'hui, ou jour 1 d'une séance en deux jours terminé aujourd'hui (MAD-002) : la suite est prévue demain
  const auj = L.aujourdhui(), debut = Object.values(etat.seances).some((x) => x.date === auj) || etat.enCours?.finJour1 === auj ? L.ajouterJours(auj, 1) : auj;
  return debut > R().depart ? debut : R().depart;
}
// Séances disponibles (construites) pas encore faites, dans l'ordre du programme, réparties sur les jours d'étude choisis.
// MAD-002 : séance en deux jours dont le jour 1 (rappel, leçon, exemples) est fait : la reprise est aux exercices ou après.
const jour1Fait = (x) => etat.enCours?.id === x.id && !['rappel', 'objectif', 'comprendre', 'exemples'].includes(etat.enCours.etape);
function calendrier() {
  const restantes = [];
  for (const x of index.seances.filter(aFaire)) {
    restantes.push(x);
    if (x.jours === 2 && !jour1Fait(x)) restantes.push({ ...x, titre_fr: `${x.titre_fr} (jour 2)` }); // MAD-002 : deux jours, un seul une fois le jour 1 fait
  }
  return { restantes, plan: L.planifier(restantes.length, R().jours, depuisAujourdhui(), R().minParJour) };
}
const finPrevue = () => L.dateFin(calendrier().restantes.length, R().minParJour, R().jours, depuisAujourdhui());
function serieDuJour() {
  const n = L.serie(etat.jours, L.aujourdhui(), R().jours);
  if (n > (etat.meilleureSerie || 0)) { etat.meilleureSerie = n; sauver(); }
  return n;
}
function joursSemaine() {
  const l = L.lundi(L.aujourdhui());
  return { faits: etat.jours.filter((d) => d >= l && d <= L.ajouterJours(l, 6)).length, prevus: R().jours.length };
}

// ---------- Écrans ----------
const fmtDate = (d) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const fmtJour = (d) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

// Château (niveau) d'une séance : les révisions (R) appartiennent au château où elles tombent.
function royaume(s) {
  if (s.module === 'F') return 'E'; // module « Vers le B2 » : il prolonge le château de lumière (Tome 4)
  if (s.module !== 'R') return s.module;
  const avant = index.seances.slice(0, index.seances.indexOf(s)).reverse().find((x) => x.module !== 'R');
  return avant ? avant.module : 'A';
}
function chateau(module, classe = '') {
  const d = h('div', { class: `chateau ${classe}` });
  d.innerHTML = svgChateau(module); // dessin fixe, sans donnée de l'utilisateur
  return d;
}
// Séance à faire : pas encore faite, et pas une révision dont les séances sources ne sont pas encore construites (« vide » dans index.json).
const aFaire = (x) => !etat.seances[x.id] && !x.vide;
// Seules les séances disponibles sont comptées et montrées (index.total compte aussi celles qui restent à construire).
const seancesDisponibles = () => index.seances.filter((x) => !x.vide || etat.seances[x.id]);
// Séance conseillée : la première pas encore faite, à partir du point de départ choisi au premier lancement
// (sauf si une séance d'avant a déjà été faite : l'élève a choisi de reprendre du début).
function prochaineSeance() {
  const k = index.seances.findIndex((x) => x.id === etat.essai?.conseil), debut = index.seances.slice(0, Math.max(0, k)).some((x) => etat.seances[x.id]) ? 0 : Math.max(0, k);
  return index.seances.slice(debut).find(aFaire) || index.seances.find(aFaire);
}
const chateauActuel = () => royaume(prochaineSeance() || index.seances.at(-1));
const lienLigne = (href, ic, titre, sous = null, attrs = {}) => h('a', { class: 'lien-ligne', href, ...attrs }, icone(ic),
  h('span', {}, h('strong', {}, titre), sous ? h('span', { class: 'petit doux' }, sous) : null), icone('droite'));
// Rubrique repliée : le titre dit ce qu'elle contient, un toucher l'ouvre.
const repli = (titre, sous, contenu, { id = null, ouvert = false, avant = null } = {}) => h('details', { class: 'repli', id, open: ouvert },
  h('summary', {}, avant, h('span', { class: 'repli-titre' }, h('strong', {}, titre), sous ? h('span', { class: 'petit doux' }, sous) : null), icone('bas')),
  h('div', { class: 'repli-corps' }, ...contenu.flat(2)));
// Ce qu'il y a à faire maintenant : reprendre la séance commencée, réviser les cartes du jour, ou passer à la séance suivante.
function actionDuJour(dues) {
  const enCours = etat.enCours && index.seances.find((x) => x.id === etat.enCours.id), prochaine = prochaineSeance();
  const dispo = seancesDisponibles(), place = (s) => `Séance ${dispo.indexOf(s) + 1} sur ${dispo.length}`;
  const bouton = (href, texte) => h('a', { class: 'bouton principal large', href }, ...avecIcone(texte, 'fleche'));
  if (enCours) return { type: 'reprendre', contenu: [h('div', { class: 'surtitre' }, `${place(enCours)} · commencée`), h('h2', {}, enCours.titre_fr), bouton(`#/seance/${enCours.id}`, 'Reprendre la séance')] };
  if (dues && prochaine && nbFaitesConnues()) return { type: 'revision', contenu: [h('div', { class: 'surtitre' }, 'Révision du jour'), h('h2', {}, `${pluriel(dues, 'carte')} à revoir`),
    bouton('#/cartes', 'Réviser mes cartes'), h('a', { class: 'bouton large', href: `#/seance/${prochaine.id}` }, `Puis : ${prochaine.titre_fr}`)] };
  if (prochaine) return { type: 'seance', contenu: [h('div', { class: 'surtitre' }, place(prochaine)), h('h2', {}, prochaine.titre_fr), bouton(`#/seance/${prochaine.id}`, 'Commencer la séance')] };
  return { type: 'fini', contenu: [h('h2', {}, 'Vous avez fait toutes les séances disponibles.'), h('p', { class: 'petit doux' }, 'La suite arrive. D’ici là, gardez vos mots en mémoire.'), bouton('#/cartes', 'Réviser mes cartes')] };
}
function ecranAccueil() {
  const dues = L.cartesDues(etat.cartes, L.aujourdhui(), resteJour()).length;
  const serie = serieDuJour(), js = joursSemaine();
  const actuel = chateauActuel(), c = CHATEAUX[actuel], action = actionDuJour(dues);
  const nbErreurs = Object.keys(etat.erreurs).length + Object.keys(etat.raisons || {}).filter((k) => !etat.erreurs[k]).length;
  afficher(
    h('div', { class: 'salut' }, h('div', { class: 'surtitre' }, fmtJour(L.aujourdhui())), h('h1', {}, 'Bonjour', ...(etat.profil.anonyme ? [] : [', ', h('em', {}, etat.profil.pseudo)]), '.')),
    h('section', { class: `hero r-${c.cle}`, 'aria-label': 'À faire maintenant' }, chateau(actuel, 'hero-dessin'), h('div', { class: 'hero-carte', 'data-action': action.type }, action.contenu)),
    messageAccueil(),
    !etat.jours.length && !dues ? null : h('div', { class: 'indicateurs' }, // rien à compter avant la première séance
      h('a', { href: '#/semaine', class: 'indicateur', title: "jours d'étude d'affilée (jours choisis)" }, h('strong', {}, String(serie)), h('span', {}, serie > 1 ? 'jours de suite' : 'jour de suite')),
      h('a', { href: '#/cartes', class: 'indicateur', title: 'cartes à revoir aujourd’hui' }, h('strong', {}, String(dues)), h('span', {}, dues > 1 ? 'cartes à revoir' : 'carte à revoir')),
      h('a', { href: '#/semaine', class: 'indicateur' }, h('strong', {}, `${Math.min(js.faits, js.prevus)}/${js.prevus}`), h('span', {}, 'jours cette semaine'))),
    // Mes erreurs : à l'Accueil seulement s'il y a quelque chose à reprendre (toujours dans Révision et Profil)
    nbErreurs ? lienLigne('#/erreurs', 'cible', 'Mes erreurs', `${pluriel(nbErreurs, 'point')} à reprendre`, { 'data-lien': 'erreurs' }) : null,
    lienLigne('#/semaine', 'calendrier', 'Ma semaine', 'Vos jours d’étude et ce qui vient'));
}
const joursAbsence = () => { const d = [...etat.jours].sort().at(-1); return d ? L.ecartJours(d, L.aujourdhui()) : 0; };
// Messages de l'Accueil : un seul à la fois, le plus utile d'abord ; chacun se ferme (etat.fermes : jour de fermeture).
function messageAccueil() {
  const auj = L.aujourdhui(), fermes = etat.fermes || {}, nbFaites = nbFaitesConnues();
  const vieux = (d) => !d || L.ecartJours(d, auj) >= 7;
  const message = (classe, contenu, quandFerme) => {
    const m = h('div', { class: `message ${classe}`, role: 'status' }, h('div', {}, ...contenu),
      h('button', { type: 'button', class: 'message-fermer', 'aria-label': 'Fermer ce message', onclick: () => { quandFerme(); m.remove(); vue.focus({ preventScroll: true }); } }, icone('fermer')));
    return m;
  };
  const fermer = (cle) => () => { etat.fermes = { ...etat.fermes, [cle]: auj }; sauver(); };
  if (horsLigneIncomplet) return message('', [h('strong', {}, 'Le hors-ligne n’est pas prêt. '), 'Gardez internet pour vos séances, ou reconnectez-vous puis ', h('button', { type: 'button', class: 'texte', onclick: () => location.reload() }, 'réessayez'), '.'], () => { horsLigneIncomplet = false; });
  const dernierJour = [...etat.jours].sort().at(-1), absence = joursAbsence();
  if (absence >= R().absenceJours && !(fermes.absence > dernierJour)) return message('retour-absence', [h('strong', {}, 'Bon retour. '), `Votre dernière séance remonte à ${absence} jours. Rien n’est perdu : reprenez là où vous en étiez.`,
    ...(absence >= 7 && L.cartesDues(etat.cartes, auj, 13).length > 12 ? [' ', h('a', { href: '#/cartes' }, 'Commencer par une courte révision')] : [])], fermer('absence'));
  const delais = offreDelais();
  if (delais) return delais;
  if (etat.profil.anonyme && nbFaites && !fermes.prenom) {
    const champ = h('input', { type: 'text', id: 'pseudo', maxlength: 20, autocomplete: 'given-name' });
    return message('', [h('form', { onsubmit: (e) => { e.preventDefault(); if (!nommer(champ.value)) return champ.focus(); ecranAccueil(); vue.querySelector('.message')?.remove(); } /* le message suivant attendra la prochaine visite */ },
      h('label', { for: 'pseudo' }, 'Comment vous appelez-vous ?'), h('div', { class: 'message-champ' }, champ, h('button', { class: 'principal' }, 'Enregistrer')))], fermer('prenom'));
  }
  // Rappel de sauvegarde : au plus un jour par semaine (et toute cette journée-là), tant qu'aucun export n'a moins de 7 jours.
  if (nbFaites && vieux(etat.dernierExport) && (etat.rappelExport === auj || vieux(etat.rappelExport)) && fermes.sauvegarde !== auj) {
    if (etat.rappelExport !== auj) { etat.rappelExport = auj; sauver(); }
    return message('', ['Votre progression n’existe que sur cet appareil. ', h('a', { href: '#/reglages/sauvegarde' }, 'En garder une copie')], fermer('sauvegarde'));
  }
  // iPhone, dans Safari (pas encore sur l'écran d'accueil)
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone && !etat.aideIPhone) return message('', [h('strong', {}, 'Sur iPhone : '),
    'touchez Partager, puis « Sur l’écran d’accueil ». MADINA s’ouvrira comme une application et gardera mieux votre progression.'], () => { etat.aideIPhone = true; sauver(); });
  return null;
}
// Prénom ou pseudo (2 à 20 caractères) : demandé après la première séance, modifiable dans Réglages.
function nommer(texte) {
  const p = texte.trim().replace(/\s+/g, ' ');
  if (p.length < 2) return false;
  etat.profil.pseudo = p; delete etat.profil.anonyme; sauver();
  return true;
}

// Séances : la suivante, puis toutes celles qui sont disponibles, par château. Toutes sont ouvertes ;
// faites = vert (coche), conseillée = la première pas encore faite.
function ecranParcours() {
  const prochaine = prochaineSeance(), actuel = chateauActuel(), dispo = seancesDisponibles(), nbFaites = nbFaitesConnues();
  const noeud = (s) => {
    const fait = !!etat.seances[s.id], courant = s === prochaine, n = dispo.indexOf(s) + 1;
    return h('li', { class: `noeud ${fait ? 'fait' : courant ? 'courant' : ''}` },
      h('a', { class: `etape-lien type-${s.type}`, href: `#/seance/${s.id}`, 'aria-label': `Séance ${n} · ${NOMS_TYPES[s.type]} · ${s.titre_fr}${fait ? ' (faite)' : courant ? ' (conseillée maintenant)' : ''}` },
        h('span', { class: 'rond' }, fait ? icone('coche') : courant ? icone('lecture') : String(n)),
        h('span', { class: 'noeud-texte' }, h('span', { class: 'noeud-titre' }, s.titre_fr), s.type === 'ecriture' ? null : h('span', { class: 'petit doux' }, NOMS_TYPES[s.type])),
        ar(s.titre_ar, 'petit noeud-ar')));
  };
  const action = actionDuJour(0);
  afficher(h('div', { class: 'surtitre' }, `${pluriel(nbFaites, 'séance')} faite${nbFaites > 1 ? 's' : ''} sur ${dispo.length}`), h('h1', {}, 'Séances'), barre(nbFaites, dispo.length),
    h('div', { class: 'reprendre', 'data-action': action.type }, action.contenu),
    ...Object.keys(CHATEAUX).map((m) => [m, dispo.filter((s) => royaume(s) === m)]).filter(([, l]) => l.length).map(([m, liste]) =>
      repli(CHATEAUX[m].nom, `${CHATEAUX[m].sous} · ${liste.filter((s) => etat.seances[s.id]).length}\u00a0/\u00a0${liste.length}`, [h('ol', { class: 'chemin' }, liste.map(noeud))],
        { id: `niveau-${m}`, ouvert: m === actuel, avant: chateau(m, 'mini') })),
    dispo.length < index.total ? h('p', { class: 'petit doux a-venir' }, 'La suite arrive : les nouvelles séances s’ajouteront ici.') : null,
    lienLigne('#/album', 'album', 'Album des séances', 'Un dessin, un texte court et la règle de chaque séance'));
}

// Ordres V2 : un ancien profil garde ses délais ; on lui propose une fois, explicitement, le nouveau modèle (réversible).
function offreDelais() {
  if (R().delais !== 'valides' || etat.choixDelais || !Object.values(etat.cartes || {}).some((c) => c.ok || c.ko)) return null; // rien à choisir avant la première révision
  const choisir = (v) => { etat.choixDelais = { choix: v, date: L.aujourdhui() }; etat.reglages.delais = v; sauver(); ecranAccueil(); };
  return h('div', { class: 'message', 'data-offre': 'delais' }, h('div', {}, h('strong', {}, 'Un rythme de révision plus souple. '),
    'Un mot jugé difficile reviendrait plus tôt. Vos dates actuelles ne bougent pas, et vous pourrez changer d’avis dans Réglages.',
    h('div', { class: 'actions' }, h('button', { type: 'button', onclick: () => choisir('essai') }, 'Essayer'),
      h('button', { type: 'button', onclick: () => choisir('valides') }, 'Garder mon rythme'))));
}

// Première activité (V4, 5A) : trois questions courtes selon le point de départ ; rien n'est noté dans les cartes.
const DEPARTS = {
  decouvre: { titre: 'Je découvre complètement l’arabe', sous: 'Trois questions pour voir comment l’écriture fonctionne', seance: 'A-001',
    items: [
      { forme: 'qcm', consigne: 'L’arabe s’écrit dans quel sens ?', choix: ['De droite à gauche', 'De gauche à droite'], rep: 0, corrige: 'De droite à gauche : le premier mot d’une ligne est à droite.' },
      { forme: 'qcm', consigne: 'Voici la lettre ب (bāʾ) : un corps ouvert vers le haut et un point dessous. Laquelle est la même ?', choix: ['ب', 'ت', 'ث'], rep: 0, corrige: 'ب a un seul point, sous la ligne. ت en a deux au-dessus, ث trois.' },
      { forme: 'vf', consigne: 'Vrai ou faux : en arabe, les voyelles brèves s’écrivent par de petits signes au-dessus ou au-dessous des lettres.', rep: true, corrige: 'Vrai : ce sont les voyelles brèves (fatḥa, kasra, ḍamma). Vous les verrez dès les premières séances.' }] },
  lire: { titre: 'Je sais déjà lire l’arabe', sous: 'Lire trois mots voyellés', seance: 'A-015',
    items: [
      { forme: 'qcm', consigne: 'Comment se lit ce mot ?', ar: 'بَيْتٌ', choix: ['baytun', 'bintun', 'bābun'], rep: 0, corrige: 'بَيْتٌ se lit baytun (une maison).' },
      { forme: 'qcm', consigne: 'Comment se lit ce mot ?', ar: 'قَلَمٌ', choix: ['qalamun', 'kalamun', 'qulimun'], rep: 0, corrige: 'قَلَمٌ se lit qalamun (un stylo) : ق, pas ك.' },
      { forme: 'qcm', consigne: 'Comment se lit ce mot ?', ar: 'مَسْجِدٌ', choix: ['masjidun', 'masjadun', 'musjidun'], rep: 0, corrige: 'مَسْجِدٌ se lit masjidun (une mosquée) : fatḥa sur م, soukoun sur س, kasra sur ج.' }] },
  bases: { titre: 'Je possède déjà quelques bases grammaticales', sous: 'Comprendre trois phrases courtes', seance: 'B-001',
    items: [
      { forme: 'qcm', consigne: 'Que veut dire cette phrase ?', ar: 'هَٰذَا كِتَابٌ.', choix: ['C’est un livre.', 'Ce livre', 'Le livre est neuf.'], rep: 0, corrige: 'هَٰذَا كِتَابٌ. = C’est un livre. Pas de verbe « être » en arabe ici.' },
      { forme: 'qcm', consigne: 'Que veut dire cette phrase ?', ar: 'الْبَابُ مَفْتُوحٌ.', choix: ['La porte est ouverte.', 'La porte ouverte', 'Ouvre la porte.'], rep: 0, corrige: 'Sujet défini (الْبَابُ) puis information indéfinie (مَفْتُوحٌ) : une phrase complète.' },
      { forme: 'qcm', consigne: 'Dans مَا هَٰذَا؟, que veut dire مَا ?', choix: ['Qu’est-ce que', 'Ceci', 'Où'], rep: 0, corrige: 'مَا = « qu’est-ce que », pour une chose ; هَٰذَا = « ceci ».' }] },
};
function ecranEssai(depart) {
  const d = DEPARTS[depart], n = d.items.length;
  suiteItems(d.items, (i) => h('div', { class: 'tete-etape' }, barreHaut(i / n, `${i + 1} / ${n}`), h('p', { class: 'etape' }, h('span', {}, 'Première activité'))), (res) => {
    const justes = res.filter((r) => r.juste).length, s = index.seances.find((x) => x.id === d.seance);
    etat.essai = { depart, date: L.aujourdhui(), justes, total: n, conseil: d.seance }; // gardé avec le profil
    sauver();
    afficher(h('div', { class: 'bienvenue' }, h('div', { class: 'surtitre' }, 'Votre point de départ'),
      h('h1', {}, justes === n ? 'Très bien.' : 'C’est noté.'),
      h('p', { class: 'chapeau' }, justes === n ? 'Toutes vos réponses sont justes.' : `${pluriel(justes, 'réponse')} juste${justes > 1 ? 's' : ''} sur ${n}. La séance conseillée reprend ce point.`),
      h('p', { 'data-conseil': d.seance }, 'Nous vous conseillons : ', h('strong', {}, s?.titre_fr), '. Toutes les séances restent ouvertes.'),
      h('button', { class: 'principal large', onclick: () => ouvrirProfil(`#/seance/${d.seance}`) }, ...avecIcone('Commencer cette séance', 'fleche')),
      h('button', { class: 'large lien', onclick: () => ecranBienvenue(2) }, icone('retour'), 'Changer de point de départ')));
  });
}
// Profil créé sans rien demander (gardé sur l'appareil) : le prénom est proposé après la première séance, le reste est dans Réglages.
function ouvrirProfil(adresse) {
  etat.profil = { pseudo: 'Élève', anonyme: true, cree: L.aujourdhui(), ...(etat.essai ? { depart: etat.essai.depart } : {}) };
  etat.reglages.depart = L.aujourdhui();
  sauver();
  if (location.hash === adresse) router(); else location.hash = adresse;
}
// Premier lancement : une seule action évidente, la première leçon ; le point de départ (étape 2) est pour ceux qui savent déjà un peu.
function ecranBienvenue(etape = 1) {
  const nb = (m) => index.seances.filter((x) => x.module === m && !x.vide).length;
  if (etape === 2) return afficher(h('div', { class: 'bienvenue' },
    h('button', { class: 'lien retour-bienvenue', onclick: () => ecranBienvenue(1) }, icone('retour'), 'Retour'),
    h('h1', {}, 'Par où commencer ?'),
    h('p', { class: 'doux' }, 'Trois questions courtes, puis une séance conseillée.'),
    h('div', { class: 'choix-depart', role: 'group', 'aria-label': 'Votre point de départ' }, Object.entries(DEPARTS).map(([k, d]) =>
      h('button', { type: 'button', class: 'large', 'data-depart': k, onclick: () => ecranEssai(k) }, h('strong', {}, d.titre), h('small', {}, d.sous)))),
    h('button', { class: 'large lien', onclick: () => { delete etat.essai; ouvrirProfil('#/parcours'); } }, 'Choisir moi-même dans la liste')));
  const fichier = h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none', onchange: importer });
  afficher(h('div', { class: 'bienvenue' },
    h('div', { class: 'affiche' }, chateau('A', 'hero-dessin')),
    h('h1', { class: 'titre-affiche' }, 'MADINA', h('span', { class: 'titre-affiche-ar', lang: 'ar', dir: 'rtl' }, 'مَدِينَة')),
    h('p', { class: 'chapeau' }, 'Apprenez à lire l’arabe, une lettre après l’autre, puis à comprendre vos premières phrases.'),
    h('button', { class: 'principal large', onclick: () => { delete etat.essai; ouvrirProfil(`#/seance/${index.seances[0].id}`); } }, ...avecIcone('Commencer ma première leçon', 'fleche')),
    h('button', { class: 'large', onclick: () => ecranBienvenue(2) }, 'Je connais déjà un peu l’arabe'),
    h('p', { class: 'petit doux centre' }, `${nb('A')} séances pour l’alphabet, puis ${nb('B')} pour les premières phrases. Pas de compte : tout reste sur cet appareil.`),
    h('button', { class: 'large lien', onclick: () => fichier.click() }, 'J’ai déjà une sauvegarde'), fichier));
}

function ecranCartes() {
  if (introduireNouveaux()) sauver(); // les mots en attente entrent aussi quand on ne fait que réviser (MAD-018)
  const absence = joursAbsence();
  const dues = L.cartesDues(etat.cartes, L.aujourdhui(), resteJour()), enAttente = L.cartesDues(etat.cartes, L.aujourdhui(), Infinity).length - dues.length;
  const reprise = absence >= 7 && !revuesFraiches()?.[L.aujourdhui()] && dues.length > 12 ? L.cartesReprise(etat.cartes, L.aujourdhui()) : [];
  const parSeance = new Map();
  for (const m of [...mots.values(), ...[...regles.values()].map((rg) => ({ seance: rg.seance, ar: rg.id }))]) parSeance.set(m.seance, [...(parSeance.get(m.seance) || []), m.ar]);
  const finRevision = () => {
    if (!etat.jours.includes(L.aujourdhui())) { etat.jours.push(L.aujourdhui()); sauver(); }
    afficher(h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')), h('h1', {}, 'Révision terminée'), h('p', {}, 'Les cartes reviendront au bon moment.')),
      h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/cartes' }, 'Retour aux cartes')));
  };
  const finEntrainement = () => afficher(h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')),
    h('h1', {}, 'Entraînement terminé'), h('p', {}, "L'entraînement libre ne change pas le calendrier de vos cartes.")),
  h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/cartes' }, 'Retour aux cartes')));
  const total = Object.keys(etat.cartes).length;
  // MAD-013 : seulement les séances faites (entraînement libre) ; les autres s'ouvrent depuis Séances
  const seances = index.seances.filter((s) => parSeance.get(s.id)?.length && etat.seances[s.id]);
  const prochaine = prochaineSeance(), suivante = total ? Object.values(etat.cartes).map((c) => c.due).filter((d) => d > L.aujourdhui()).sort()[0] : null;
  afficher(h('div', { class: 'surtitre' }, 'Un peu chaque jour'), h('h1', {}, 'Révision'),
    h('div', { class: 'reprendre' }, h('div', { class: 'surtitre' }, "À réviser aujourd'hui"),
      h('div', { class: 'grand-chiffre' }, String(reprise.length || dues.length), h('span', {}, dues.length > 1 ? 'cartes' : 'carte')),
      h('p', { class: 'petit' }, reprise.length ? `Bon retour. Commencez par ${reprise.length} cartes, les mieux sues d’abord ; le reste viendra peu à peu, rien n’est perdu.` : dues.length ? 'Chaque mot revient juste avant d’être oublié.' : enAttente ? 'C’est assez pour aujourd’hui.' : total ? `Rien d’autre aujourd’hui.${suivante ? ` Prochaine révision ${echeance(suivante)}.` : ''}` : 'Vos premières cartes apparaîtront après votre première séance.'),
      enAttente ? h('p', { class: 'petit doux', 'data-plafond': enAttente }, `${pluriel(enAttente, 'carte')} en attente reviendr${enAttente > 1 ? 'ont' : 'a'} les jours suivants : ${R().revisionsMax} au plus par jour, modifiable dans Réglages.`) : null,
      dues.length ? h('button', { class: 'bouton principal large', ...(reprise.length ? { 'data-reprise': reprise.length } : {}), onclick: () => revision(reprise.length ? reprise : dues, finRevision) }, ...avecIcone(reprise.length ? 'Reprendre en douceur' : 'Commencer', 'fleche')) : null,
      // Plafond atteint : les cartes en attente peuvent être revues en entraînement libre, annoncé, sans effet (V26).
      !dues.length && enAttente ? h('button', { class: 'bouton large', 'data-entrainement-libre': '', onclick: () => revision(L.cartesDues(etat.cartes, L.aujourdhui(), 20), finEntrainement, { libre: true }) }, icone('melanger'), 'M’entraîner quand même') : null,
      !dues.length && !enAttente && prochaine ? h('a', { class: 'bouton principal large', href: `#/seance/${prochaine.id}` }, ...avecIcone(etat.enCours?.id === prochaine.id ? 'Reprendre la séance' : 'Commencer la séance', 'fleche')) : null),
    lienLigne('#/erreurs', 'cible', 'Mes erreurs', 'Choisir ce que vous voulez revoir'),
    lienLigne('#/lexique', 'lexique', 'Lexique', 'Chercher un mot, l’écouter, l’ajouter à vos cartes'),
    lienLigne('#/grammaire', 'tableau', 'Tableaux de grammaire', 'Pronoms, conjugaison, cas, formes du verbe, nombres'),
    seances.length ? repli('Revoir une séance', `Refaire une séance ou réviser ses mots (${seances.length})`, seances.map((s) => {
      const liste = parSeance.get(s.id), fait = !!etat.seances[s.id];
      return h('div', { class: `chapitre ${fait ? 'fait' : ''}` },
        h('div', { class: 'ligne' }, h('div', { class: `medaille type-${s.type}`, 'aria-hidden': 'true' }, ar(s.titre_ar, 'petit')),
          h('div', { style: 'flex:1;min-width:0' }, h('strong', {}, s.titre_fr), h('div', { class: 'petit doux' }, `${[liste.some((k) => !regles.has(k)) ? pluriel(liste.filter((k) => !regles.has(k)).length, 'mot') : null, liste.some((k) => regles.has(k)) ? pluriel(liste.filter((k) => regles.has(k)).length, 'règle') : null].filter(Boolean).join(' + ')} · ${fait ? 'séance faite' : 'pas encore commencée'}`,
            fait ? mentionSeance(etat.seances[s.id]) : null))),
        h('div', { class: 'actions' }, h('a', { class: 'bouton', href: `#/seance/${s.id}` }, 'Refaire la séance'),
          h('button', { class: 'bouton', onclick: () => revision(melanger(liste), finEntrainement, { libre: true }) }, icone('melanger'), 'Entraînement')));
    }), { avant: icone('melanger') }) : null);
}

// ---------- Ma semaine et calendrier ----------
// Fait = vert ✓ ; prévu = contour ; repos = gris ; jour prévu passé sans étude = pointillés (jamais en rouge).
function ecranSemaine(param) {
  const auj = L.aujourdhui(), { restantes, plan } = calendrier();
  const prevuLe = new Map(plan.map((j) => [j.date, j.seances.map((k) => restantes[k]).filter(Boolean)]));
  const faitesLe = new Map();
  for (const x of index.seances) { const d = etat.seances[x.id]?.date; if (d) faitesLe.set(d, [...(faitesLe.get(d) || []), x]); }
  const etude = new Set(etat.jours);
  const debut = [R().depart, etat.profil.cree].filter(Boolean).sort().at(-1); // avant le départ : rien n'est « manqué »
  const statut = (d) => (etude.has(d) ? 'fait' : !R().jours.includes(L.jourSemaine(d)) || d < debut ? 'repos' : d < auj ? 'manque' : 'prevu');
  const LIB = { fait: 'étudié', repos: 'repos', manque: 'pas étudié (décalé)', prevu: 'prévu' };
  const detail = h('div', { class: 'detail-jour', 'aria-live': 'polite' });
  const montrer = (d) => {
    const faites = d <= auj ? faitesLe.get(d) || [] : [], prevues = d >= auj ? prevuLe.get(d) || [] : [];
    const ligne = (x, fait) => h('li', { class: fait ? 'fait' : '' }, x.id ? h('a', { href: `#/seance/${x.id}` }, `Séance ${x.n} · ${x.titre_fr}`) : `Séance ${x.n} · ${x.titre_fr}`,
      x.id ? h('span', { class: 'petit doux' }, ` · ${NOMS_TYPES[x.type]}`) : null);
    detail.replaceChildren(h('h3', {}, fmtJour(d)), h('p', { class: 'petit doux' }, LIB[statut(d)] + (etude.has(d) && !faites.length ? ' (cartes)' : '')),
      faites.length || prevues.length ? h('ul', { class: 'liste-jour' }, faites.map((x) => ligne(x, true)), prevues.map((x) => ligne(x, false)))
        : h('p', { class: 'petit' }, statut(d) === 'repos' ? 'Jour de repos. Quelques cartes restent possibles si vous le souhaitez.' : 'Rien de prévu ce jour-là.'));
  };
  const l = L.lundi(auj);
  const semaine = h('ol', { class: 'semaine' }, [0, 1, 2, 3, 4, 5, 6].map((k) => {
    const d = L.ajouterJours(l, k), st = statut(d), seances = [...(d <= auj ? faitesLe.get(d) || [] : []), ...(d >= auj ? prevuLe.get(d) || [] : [])];
    return h('li', {}, h('button', { type: 'button', class: `jour-semaine ${st} ${d === auj ? 'aujourdhui' : ''}`, 'aria-label': `${fmtJour(d)} : ${LIB[st]}`, onclick: () => montrer(d) },
      h('span', { class: 'jour-nom' }, NOMS_JOURS[L.jourSemaine(d)].slice(0, 3)), h('span', { class: 'jour-rond' }, st === 'fait' ? icone('coche') : String(Number(d.slice(8)))),
      h('span', { class: 'jour-seance' }, seances.length ? seances.map((x) => x.n).join(', ') : '')));
  }));
  // Mois affiché : #/semaine/AAAA-MM (par défaut, le mois en cours)
  const mois = /^\d{4}-\d{2}$/.test(param || '') ? param : auj.slice(0, 7);
  const premier = `${mois}-01`, decale = (n) => { const [a, m] = mois.split('-').map(Number); const x = new Date(a, m - 1 + n, 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; };
  const cases = [];
  for (let k = 0; k < (L.jourSemaine(premier) + 6) % 7; k++) cases.push(h('span', { 'aria-hidden': 'true' }));
  for (let d = premier; d.startsWith(mois); d = L.ajouterJours(d, 1)) {
    const st = statut(d), types = [...new Set((d >= auj ? prevuLe.get(d) || [] : faitesLe.get(d) || []).map((x) => x.type))];
    cases.push(h('button', { type: 'button', class: `case-mois ${st} ${d === auj ? 'aujourdhui' : ''}`, 'aria-label': `${fmtJour(d)} : ${LIB[st]}`, onclick: () => montrer(d) },
      String(Number(d.slice(8))), h('span', { class: 'points' }, types.map((t) => h('i', { class: `point type-${t}` })))));
  }
  const nomMois = new Date(premier + 'T12:00').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  const prochaine = restantes.find((x) => x.id), aujourdhuiPrevu = R().jours.includes(L.jourSemaine(auj));
  const js = joursSemaine(), serie = serieDuJour();
  afficher(h('div', { class: 'surtitre' }, 'Organisation'), h('h1', {}, 'Ma semaine'),
    semaine,
    h('div', { class: 'chiffres' },
      h('div', { class: 'chiffre' }, h('strong', {}, `${js.faits} / ${js.prevus}`), "jours d'étude cette semaine"),
      h('div', { class: 'chiffre' }, h('strong', {}, pluriel(serie, 'jour')), `de suite · meilleure série : ${pluriel(Math.max(serie, etat.meilleureSerie || 0), 'jour')}`)),
    prochaine ? h('div', { class: 'actions' }, aujourdhuiPrevu || etude.has(auj)
      ? h('a', { class: 'bouton principal large', href: `#/seance/${prochaine.id}` }, ...avecIcone(`${(faitesLe.get(auj) || []).length ? 'Séance suivante' : 'Séance du jour'} : n° ${prochaine.n}`, 'fleche'))
      : h('a', { class: 'bouton large', href: '#/cartes' }, 'Jour de repos : quelques cartes ?')) : null,
    detail,
    h('h2', {}, 'Calendrier'),
    h('div', { class: 'mois-entete' }, h('a', { class: 'bouton', href: `#/semaine/${decale(-1)}`, 'aria-label': 'Mois précédent' }, icone('gauche')), h('strong', {}, nomMois),
      h('a', { class: 'bouton', href: `#/semaine/${decale(1)}`, 'aria-label': 'Mois suivant' }, icone('droite'))),
    h('div', { class: 'mois' }, ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x) => h('span', { class: 'mois-jour' }, x)), cases),
    h('p', { class: 'legende-mois petit doux' }, h('i', { class: 'point type-ecriture' }), ' écriture ', h('i', { class: 'point type-grammaire' }), ' grammaire ',
      h('i', { class: 'point type-lecture' }), ' lecture ', h('i', { class: 'point type-expression' }), ' expression ', h('i', { class: 'point type-revision' }), ' révision'),
    restantes.length ? h('div', { class: 'bloc' }, h('div', { class: 'surtitre' }, 'À ce rythme'), h('div', { class: 'grand-chiffre date' }, fmtDate(finPrevue())),
      h('p', { class: 'petit doux' }, `Vous aurez fait les ${seancesDisponibles().length} séances disponibles. Calculé sur ${pluriel(R().jours.length, 'jour')} d'étude par semaine, ${R().minParJour} min par jour. Un jour manqué décale simplement la suite. `, h('a', { href: '#/reglages/rythme' }, 'Changer de rythme')))
      : h('p', { class: 'doux' }, 'Vous avez fait toutes les séances disponibles. La suite arrive.'));
  montrer(auj);
}

function etatMot(a) {
  const c = etat.cartes[a];
  if (c) return c.box >= L.ACQUIS ? 'acquis · revient tous les 90 j' : 'en cours';
  return etat.enAttente.includes(a) ? 'en attente' : 'pas en carte';
}
function ecranLexique() {
  const champ = h('input', { type: 'search', maxlength: 100, placeholder: 'Chercher un mot (français, arabe ou translittération)', 'aria-label': 'Chercher un mot' });
  const liste = h('div', { class: 'bloc' }), annonce = h('p', { class: 'doux petit', role: 'status' });
  // Translittérations calculées une fois ; filtre différé ; nombre de résultats annoncé ; rendu limité (MAD-014, 6.7).
  const fiches = [...mots.values()].map((m) => [m, m.fr.toLowerCase(), L.translitterer(m.ar).toLowerCase()]), MAX = 80;
  const remplir = () => {
    const q = champ.value.trim().toLowerCase();
    const tous = fiches.filter(([m, fr, tr]) => !q || fr.includes(q) || m.ar.includes(q) || tr.includes(q)).map(([m]) => m);
    annonce.textContent = q ? `${pluriel(tous.length, 'mot')} trouvé${tous.length > 1 ? 's' : ''}${tous.length > MAX ? ` : les ${MAX} premiers sont affichés, précisez la recherche` : ''}.` : '';
    liste.replaceChildren(...(tous.length ? tous.slice(0, MAX).map((m) => {
      const statut = etatMot(m.ar);
      const ajout = statut === 'pas en carte'
        ? h('button', { class: 'petit', onclick: () => { etat.cartes[m.ar] = L.nouvelleCarte(L.aujourdhui()); sauver(); remplir(); } }, '+ carte')
        : h('span', { class: 'doux petit' }, statut);
      return blocMot(m, ajout);
    }) : [h('p', { class: 'doux' }, 'Aucun mot trouvé.')]));
  };
  let attente; champ.addEventListener('input', () => { clearTimeout(attente); attente = setTimeout(remplir, 150); });
  afficher(h('a', { href: '#/cartes', class: 'lien-retour' }, icone('retour'), 'Révision'), h('div', { class: 'surtitre' }, 'Retrouver un mot, l’écouter'), h('h1', {}, 'Lexique'),
    h('p', { class: 'doux petit' }, `${mots.size} mots des séances disponibles. « + carte » ajoute un mot à vos révisions. Touchez une racine pour voir la famille du mot.`),
    h('details', { class: 'glossaire', 'data-translit': '' }, h('summary', {}, 'Lire la translittération'),
      h('p', {}, 'Les lettres latines indiquent le son de façon approchée ; elles ne remplacent pas l’écoute ni l’écriture arabe.'),
      h('ul', {}, ['ā, ī, ū (trait sur la voyelle) : voyelle longue ; a, i, u : voyelle brève.', 'ʾ : hamza, un petit arrêt de la voix (bāʾ). ʿ : ʿayn, son serré du fond de la gorge.',
        'ḥ, ṣ, ḍ, ṭ, ẓ (point dessous) : lettres prononcées plus en arrière ou plus « épaisses » que h, s, d, t, z.',
        'th, dh, kh, gh, sh : une seule lettre arabe chacune (ث, ذ, خ, غ, ش).', 'Une consonne doublée (bb, ll) : la chadda.', '-un, -in, -an en fin de mot : le tanwīn.'].map((x) => h('li', {}, x)))),
    champ, annonce, liste,
    horsLivre.length ? h('details', { class: 'glossaire' }, h('summary', {}, `Mots courants hors livres (${horsLivre.length}) · vers le B2`),
      h('p', { class: 'doux petit' }, 'Mots utiles absents des quatre tomes, réunis pour le module « Vers le B2 ». Ils sont marqués « hors livre ».'),
      horsLivre.map((m) => blocMot(m, etat.cartes[m.ar] ? h('span', { class: 'doux petit' }, etatMot(m.ar)) : h('button', { class: 'petit', onclick: (e) => { etat.cartes[m.ar] = L.nouvelleCarte(L.aujourdhui()); sauver(); e.currentTarget.replaceWith(h('span', { class: 'doux petit' }, etatMot(m.ar))); } }, '+ carte')))) : null);
  remplir();
}
// Famille de mots : les mots des séances qui partagent une racine
function ecranFamille(param) {
  let racine = ''; try { racine = decodeURIComponent(param || ''); } catch { /* adresse mal formée : famille vide */ }
  const liste = [...mots.values()].filter((m) => m.racine === racine);
  afficher(h('a', { href: '#/lexique', class: 'lien-retour' }, icone('retour'), 'Lexique'), h('div', { class: 'surtitre' }, 'Famille de mots'),
    h('h1', {}, 'Racine ', ar(racine, 'titre-ar')),
    h('p', { class: 'doux' }, 'En arabe, les mots d’une même famille partagent les lettres de leur racine (souvent trois). Les connaître aide à deviner un mot nouveau.'),
    liste.length ? h('div', { class: 'bloc' }, liste.map((m) => blocMot(m))) : h('p', { class: 'doux' }, 'Aucun mot des séances pour cette racine.'));
}
// Tableaux de grammaire (grammaire.json) : faits pour être consultés, avec la voix sur chaque forme.
function ecranGrammaire(param) {
  const t = grammaire.find((x) => x.id === param);
  if (!t) {
    return afficher(h('a', { href: '#/lexique', class: 'lien-retour' }, icone('retour'), 'Lexique'), h('div', { class: 'surtitre' }, 'Référence'), h('h1', {}, 'Tableaux de grammaire'),
      h('p', { class: 'doux' }, 'À consulter quand vous en avez besoin, sans les apprendre d’un coup : chaque tableau rassemble ce que les séances présentent peu à peu. ✎ marque une forme régulière que les livres n’impriment pas.'),
      grammaire.map((x) => h('a', { class: 'lien-ligne', href: `#/grammaire/${x.id}` }, icone('tableau'), h('span', {}, h('strong', {}, ...mixte(x.titre))), icone('droite'))));
  }
  const cellule = (c, i) => (estArabe(c.replace('✎', '')) ? h('td', { class: 'ar-cell' }, ar(c.replace(' ✎', '')), c.includes('✎') ? h('span', { class: 'de-moi', title: 'Forme régulière non imprimée dans les livres' }, '✎') : null) : h('td', { class: i ? '' : 'entete-ligne' }, ...mixte(c)));
  afficher(h('a', { href: '#/grammaire', class: 'lien-retour' }, icone('retour'), 'Tous les tableaux'), h('div', { class: 'surtitre' }, 'Tableau de grammaire'), h('h1', {}, ...mixte(t.titre)),
    t.note ? h('p', {}, ...aere(t.note)) : null,
    h('div', { class: 'tableau-defile', tabindex: '0', role: 'region', 'aria-label': `Tableau : ${t.titre} (défilement horizontal possible)` }, h('table', { class: 'tableau-gram' }, h('thead', {}, h('tr', {}, t.colonnes.map((c) => h('th', { scope: 'col' }, c)))),
      h('tbody', {}, t.lignes.map((l) => h('tr', {}, l.map(cellule)))))));
}

// ---------- Alphabet : les 29 fiches de lettres ----------
function ecranAlphabet(param) {
  const lettres = [...alphabet.values()];
  if (lettres[param]) return ecranLettre(lettres, Number(param));
  afficher(h('div', { class: 'surtitre' }, 'Les 28 lettres et la hamza'), h('h1', {}, "L'alphabet"),
    h('p', { class: 'doux' }, 'Touchez une lettre pour l’entendre et voir comment elle s’écrit.'),
    h('div', { class: 'grille-lettres', dir: 'rtl' }, lettres.map((x, k) => h('a', { href: `#/alphabet/${k}`, class: `tuile-lettre ${NON_LIEES.includes(x.lettre) ? 'non-liee' : ''}`, 'aria-label': x.nom },
      ar(x.lettre, 'grand'), h('span', { class: 'petit', dir: 'ltr' }, x.nom)))),
    h('p', { class: 'petit doux' }, "En pointillés : les lettres qui ne s'attachent jamais à la suivante."),
    h('a', { class: 'bouton principal large', href: '#/lettres', 'data-entrainement-lettres': '' }, icone('refaire'), 'S’entraîner sur les lettres'),
    repli('Les familles de formes', 'Même corps, seuls les points changent', [blocCarte({ centre: 'الْحُرُوفُ', fr: 'Les lettres, par familles de formes', branches: familles.map((f) => ({ titre: f.nom, items: [f.lettres, f.note] })) })]));
}
// P-06 (MAD-015) : entraînement réversible des lettres, 10 questions, tirage pondéré par les erreurs (du jour, puis anciennes).
// Modes : son → lettre, lettre → nom, nom → forme selon la position, syllabe lue puis vérifiée à l'écoute (autoévaluation).
// Seule la première réponse compte ; un mode qui demande un son n'est tiré que si ce son existe (ة, ى : jamais).
function ecranLettres() {
  const lettres = [...alphabet.values()], toutes = lettres.map((x) => x.lettre), auj = L.aujourdhui();
  let n = 0, justes = 0, precedente = null; const ratees = new Set();
  const choixDe = (f) => { // la bonne lettre et 3 voisines : d'abord ses confusions de forme et de son, puis au hasard
    const voisines = [...new Set([...f.confusions.forme, ...f.confusions.son])].filter((x) => x !== f.lettre && alphabet.has(x));
    const reste = melanger(toutes.filter((x) => x !== f.lettre && !voisines.includes(x) && x !== 'ء'));
    return melanger([f.lettre, ...melanger(voisines).slice(0, 3), ...reste].slice(0, 4));
  };
  const question = () => {
    if (n === 10) return bilan();
    n++;
    const l = L.tirerLettre(toutes, etat.lettres || {}, auj, Math.random, precedente); precedente = l;
    const f = alphabet.get(l), syll = L.pistesLettre(l).positions[0][2][Math.floor(Math.random() * 3)];
    const modes = [sonDispo(f.nom_ar) && 'son', 'nom', l !== 'ء' && 'forme', sonDispo(syll) && 'syllabe'].filter(Boolean);
    const mode = modes[Math.floor(Math.random() * modes.length)], pos = 1 + Math.floor(Math.random() * 3);
    const suite = h('div', { class: 'suite-lettre' });
    const noter = (juste) => { etat.lettres = { ...etat.lettres, [l]: L.noterLettre(etat.lettres?.[l], juste, auj) }; sauver();
      if (juste) justes++; else ratees.add(l);
      const cont = h('button', { class: 'principal large', onclick: question }, n === 10 ? 'Voir le bilan' : 'Continuer');
      suite.replaceChildren(h('div', { class: `retour ${juste ? 'juste' : 'faux'}`, role: 'status' }, h('strong', {}, juste ? 'Juste' : 'Pas tout à fait'),
        h('p', {}, ar(l, 'grand'), ` ${f.nom}${mode === 'forme' ? ` : ${POSITIONS[pos]}, `: ''}`, mode === 'forme' ? ar(formesDe(l)[pos], 'grand') : null), sonDispo(f.nom_ar) ? boutonSon(f.nom_ar) : null), cont);
      focaliser(cont); };
    const options = (valeurs, rendu) => { const bs = valeurs.map((x) => h('button', { type: 'button', class: 'choix-lettre', 'data-lettre': x, onclick: () => {
      bs.forEach((b) => { b.disabled = true; if (b.dataset.lettre === l) b.classList.add('juste'); }); if (x !== l) bs[valeurs.indexOf(x)].classList.add('faux'); noter(x === l); } }, rendu(x)));
      return h('div', { class: 'choix-lettres', dir: 'rtl' }, bs); };
    const corps = {
      son: () => [h('p', {}, 'Quelle lettre entendez-vous ?'), boutonSon(f.nom_ar), options(choixDe(f), (x) => ar(x, 'grand'))],
      nom: () => [h('p', {}, 'Comment s’appelle cette lettre ?'), h('div', { class: 'lettre-posee' }, ar(l, 'grand geant')), options(choixDe(f), (x) => h('span', { dir: 'ltr' }, alphabet.get(x).nom))],
      forme: () => [h('p', {}, `Quelle est la forme de ${f.nom} ${POSITIONS[pos]} du mot ?`), options(choixDe(f), (x) => ar(formesDe(x)[pos], 'grand'))],
      syllabe: () => { const juge = h('div', { class: 'actions', hidden: true }, h('button', { class: 'large', onclick: () => noter(true) }, 'Je l’avais lue juste'), h('button', { class: 'large', onclick: () => noter(false) }, 'Je l’avais mal lue'));
        return [h('p', {}, 'Lisez cette syllabe à voix basse, puis écoutez pour vérifier.'), h('div', { class: 'lettre-posee' }, ar(syll, 'grand geant')),
          h('div', { onclick: () => { juge.hidden = false; } }, boutonSon(syll)), juge]; },
    }[mode]();
    afficher(h('a', { href: '#/alphabet', class: 'lien-retour' }, icone('retour'), 'L’alphabet'), h('div', { class: 'surtitre' }, `Question ${n} sur 10`), h('h1', {}, 'Entraînement des lettres'),
      h('div', { class: 'bloc', 'data-mode-lettre': mode, 'data-lettre-cible': l }, ...corps), suite);
  };
  const bilan = () => afficher(h('a', { href: '#/alphabet', class: 'lien-retour' }, icone('retour'), 'L’alphabet'), h('h1', {}, 'Entraînement des lettres'),
    h('div', { class: 'bloc', 'data-bilan-lettres': justes }, h('strong', {}, `${justes} sur 10 du premier coup.`),
      ratees.size ? h('p', {}, 'À revoir : ', ...[...ratees].flatMap((x, i) => [i ? ', ' : '', ar(x), ` (${alphabet.get(x).nom})`]), '. Elles reviendront plus souvent.') : h('p', {}, 'Aucune erreur.')),
    h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: ecranLettres }, 'Encore 10 questions'), h('a', { class: 'bouton', href: '#/alphabet' }, 'Retour à l’alphabet')));
  question();
}
// Écoute d'une lettre (MAD-013) : exactement les pistes de pistes_lettre (scripts/sons.py), dans le même ordre : le nom,
// les 7 positions (une rangée de brèves a, ou, i ; une de longues ; le soukoun) ; tanwīn et chadda retirés (18 décembre 2026).
// ا et ء : cas adaptés. Chaque case se touche pour écouter ; sans son, la translittération reste, avec « à vérifier ».
// Le nom et les voyelles brèves d'abord ; voyelles longues et soukoun repliés dessous.
function pistesLettre(f) {
  const { positions } = L.pistesLettre(f.lettre);
  const rangee = ([k, titre, xs]) => h('div', { class: 'piste', 'data-piste': k }, h('strong', {}, titre), h('div', { class: 'cases', dir: 'rtl' }, xs.map(caseSon)));
  const muette = ![f.nom_ar, ...positions.flatMap(([, , xs]) => xs)].some(sonDispo);
  const suite = positions.slice(1);
  return h('div', { class: 'pistes-lettre' },
    muette ? h('p', { class: 'doux petit' }, 'Écoute à vérifier : sons à venir. L’écriture en lettres latines indique le son de façon approchée ; elle ne remplace pas l’écoute.') : null,
    rangee(['nom', 'Son nom', [f.nom_ar]]),
    f.lettre === 'ا' ? h('p', { class: 'doux petit' }, 'L’alif ne porte pas de voyelle : il allonge le son a de la lettre qui le précède.')
      : f.lettre === 'ء' ? h('p', { class: 'doux petit' }, 'La hamza se pose sur un support (أ, إ) ; longue avec a, elle s’écrit آ.') : null,
    positions.slice(0, 1).map(rangee),
    suite.length ? repli('Tous ses sons', suite.map(([, titre]) => titre.toLowerCase()).join(', '), suite.map(rangee)) : null);
}
// Mot avec la lettre étudiée mise en évidence (la lettre et ses signes).
function motSouligne(m) {
  let fin = m.i + 1;
  while (fin < m.ar.length && /[\u064B-\u0652\u0670]/.test(m.ar[fin])) fin++;
  return h('span', { class: 'ar', lang: 'ar', dir: 'rtl' }, m.ar.slice(0, m.i), h('span', { class: 'lettre-cible' }, m.ar.slice(m.i, fin)), m.ar.slice(fin));
}
const PLACES = { debut: 'Au début', milieu: 'Au milieu', fin: 'À la fin' };
function ecranLettre(lettres, k) {
  const f = lettres[k], l = f.lettre;
  const fam = familles.find((x) => x.lettres.split(' ').includes(l));
  const lien = (j, texte) => (lettres[j] ? h('a', { class: 'bouton', href: `#/alphabet/${j}` }, texte) : h('span', {}));
  const versLettre = (x) => h('a', { href: `#/alphabet/${lettres.findIndex((y) => y.lettre === x)}` }, ar(x));
  const formes = l === 'ء' ? [['ء', 'seule'], ['أ', 'sur alif'], ['إ', 'sous alif'], ['ؤ', 'sur wāw'], ['ئ', 'sur yāʾ']] : formesDe(l).map((x, i) => [x, POSITIONS[i]]);
  const trace = h('div', { hidden: true });
  const boutonTrace = l === 'ء' ? null : h('button', { class: 'large', onclick: () => {
    trace.hidden = !trace.hidden;
    if (!trace.firstChild) trace.append(zoneTrace(formesDe(l), { nom: f.nom, nomAr: f.nom_ar }));
    boutonTrace.replaceChildren(icone('trace'), trace.hidden ? 'M’exercer à la tracer' : 'Fermer le tracé');
  } }, icone('trace'), 'M’exercer à la tracer');
  const { son: memeSon, forme: memeForme } = f.confusions || { son: [], forme: [] };
  const famille = fam && fam.lettres.includes(' ') ? h('p', {}, h('strong', {}, `Famille « ${fam.nom} » : `), ar(fam.lettres, 'petit'), ` (${fam.note})`) : null;
  afficher(
    h('div', { class: 'tete-lettre' }, h('a', { href: '#/alphabet', class: 'lien-retour' }, icone('retour'), 'Toutes les lettres'), h('span', { class: 'petit doux' }, `${k + 1} / ${lettres.length}`)),
    // La lettre et son écoute d'abord ; le reste est replié dessous.
    h('div', { class: 'bloc fiche-lettre' },
      h('div', { class: 'ligne' }, ar(l, 'grand geant'), h('div', { class: 'lettre-nom' }, h('h1', {}, f.nom, h('span', { class: 'sr-only' }, ' ', ar(l))), h('div', { class: 'doux petit' }, ...aere(f.son)))),
      h('div', { class: 'formes', dir: 'rtl' }, formes.map(([x, titre]) => h('div', {}, ar(x), h('div', { class: 'doux petit', dir: 'ltr' }, titre)))),
      pistesLettre(f)),
    boutonTrace, trace,
    repli('Prononcer et écrire', 'Où se place la bouche, comment la tracer', [detailsLettre(f), l === 'ء' ? null : h('button', { class: 'large', onclick: () => feuilleEcriture(formesDe(l), f.nom) }, icone('imprimer'), 'Feuille d’écriture à imprimer (PDF)')]),
    repli('Dans des mots', 'La lettre au début, au milieu, à la fin', [
      (f.mots || []).map((m) => h('div', { class: 'ligne mot-place', 'data-place': m.place }, h('span', { class: 'surtitre' }, PLACES[m.place]), motSouligne(m), boutonSon(m.ar), h('span', { class: 'doux' }, m.fr))),
      h('div', { class: 'grille-mots un' }, carteMot(f.exemple))]),
    memeSon.length || memeForme.length || famille ? repli('À ne pas confondre', 'Les lettres qui lui ressemblent', [
      memeSon.length ? h('p', {}, 'Par le son : ', ...memeSon.flatMap((x, i) => [i ? ', ' : '', versLettre(x), ` (${alphabet.get(x)?.nom || ''})`])) : null,
      // Contraste écouté avant d'être évalué (P09) : les deux syllabes l'une après l'autre, avec la même voyelle.
      ...memeSon.map((x) => { const a = `${l === 'ء' ? 'أ' : l}َ`, b = `${x === 'ء' ? 'أ' : x}َ`;
        return h('div', { class: 'ligne contraste-son', 'data-contraste': `${l}-${x}` }, ar(a), boutonSon(a), h('span', { class: 'doux' }, ' / '), ar(b), boutonSon(b),
          h('span', { class: 'translit' }, `${L.translitterer(a)} / ${L.translitterer(b)}`), sonDispo(a) ? null : h('span', { class: 'doux petit' }, ' (écoute à vérifier)')); }),
      memeForme.length ? h('p', {}, 'Par la forme : ', ...memeForme.flatMap((x, i) => [i ? ', ' : '', versLettre(x)])) : null, famille]) : null,
    h('div', { class: 'actions' }, lien(k - 1, [icone('gauche'), 'Précédente']), lien(k + 1, ['Suivante', icone('droite')])));
}

function barre(fait, total) {
  return h('div', { class: 'barre', role: 'progressbar', 'aria-label': `${fait} sur ${total}`, 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': fait }, h('span', { style: `width:${total ? (100 * fait) / total : 0}%` }));
}
const NOMS_TYPES = { ecriture: 'Écriture et orthographe', grammaire: 'Grammaire', lecture: 'Lecture', expression: 'Expression', revision: 'Révisions et tests' };
// ---------- Mes erreurs : choisir ses points faibles et ses mots difficiles, puis les réviser ----------
// Reprise ciblée d'une compétence : d'autres questions de la même compétence que celles ratées (pas le même corrigé),
// trois au plus ; une réussite fait baisser le compteur d'erreurs de la compétence.
async function reprendreCompetence(comp) {
  const c = etat.competences[comp];
  let s;
  try { s = await chargerJson(`content/fr/seances/${c.seance}.json`); }
  catch { return ecranErreurChargement(() => reprendreCompetence(comp), '#/erreurs'); }
  const tous = [...s.quiz.map((q) => ({ ...q })), ...s.exercices.flatMap((e) => e.items.map((it) => ({ forme: e.forme, consigne: e.consigne, ...it }))),
    ...s.contenu.filter((b) => b.t === 'verif').map((b) => ({ ...b }))].filter((it) => !AUTO_EVALUES.includes(it.forme) && compDe(it, s.id) === comp);
  const autres = tous.filter((it) => !c.items.includes(it.id));
  const items = melanger(autres.length ? autres : tous).slice(0, 3).map((it) => ({ ...it, ancien: undefined }));
  if (!items.length) return alert('Aucune autre question de cette compétence pour le moment.');
  seanceOuverte = { id: s.id, n: s.n, titre_fr: s.titre_fr, competence: s.competence || null, competences: s.competences, conseils: s.conseils };
  remplirDico(s); ecriture = s.type === 'ecriture'; palier = R().voyelles === 'toujours' ? 0 : L.PALIERS[royaume(s)] ?? 0;
  suiteItems(items, (i, n) => barreHaut(i / n, `${i + 1} / ${n}`), (res) => {
    seanceOuverte = null; ecriture = false; palier = 0;
    if (!etat.jours.includes(L.aujourdhui())) etat.jours.push(L.aujourdhui());
    sauver();
    const justes = res.filter((r) => r.juste && !r.statut).length;
    afficher(h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')), h('h1', {}, 'Reprise terminée'),
      h('p', {}, `${c.libelle} : ${justes} réponse${justes > 1 ? 's' : ''} juste${justes > 1 ? 's' : ''} sur ${res.length}.`),
      h('p', { class: 'doux petit' }, etat.competences[comp]?.ko ? 'Ce point reste à consolider : il reviendra.' : 'Ce point sort de la liste à reprendre.')),
    h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/erreurs' }, 'Retour à Mes erreurs')));
  }, { reprise: true });
}
// Écoutes restées « à vérifier » (voix absente ou muette) : reprises un autre jour, avec une voix qui répond.
async function reprendreEcoutes(liste) {
  const items = [];
  for (const sid of new Set(liste.map(([, e]) => e.seance))) {
    let s;
    try { s = await chargerJson(`content/fr/seances/${sid}.json`); }
    catch { return ecranErreurChargement(() => reprendreEcoutes(liste), '#/erreurs'); }
    const tous = [...s.quiz, ...s.exercices.flatMap((e) => e.items.map((it) => ({ forme: e.forme, consigne: e.consigne, ...it })))];
    for (const [id] of liste.filter(([, e]) => e.seance === sid)) {
      const it = tous.find((x) => x.id === id);
      if (it && !sonDispo(it.audio)) continue; // pas de son pour ce texte ici : l'écoute reste en attente
      if (it) items.push({ ...it, ancien: undefined, _seance: sid, _comps: s.competences, _titre: s.titre_fr, _n: s.n, _central: s.competence || null });
      else delete etat.ecoutes[id]; // question retirée d'une version plus récente de la séance
    }
  }
  if (!items.length) { sauver(); return ecranErreurs(); }
  suiteItems(items, (i, n) => barreHaut(i / n, `${i + 1} / ${n}`), (res) => {
    if (!etat.jours.includes(L.aujourdhui())) etat.jours.push(L.aujourdhui());
    sauver();
    const juges = res.filter((r) => !r.statut), justes = juges.filter((r) => r.juste).length;
    afficher(h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')), h('h1', {}, 'Écoutes reprises'),
      h('p', {}, juges.length ? `${justes} écoute${justes > 1 ? 's' : ''} réussie${justes > 1 ? 's' : ''} sur ${juges.length} jugée${juges.length > 1 ? 's' : ''}.` : 'Le son n’a pas pu être lu : les écoutes restent à vérifier.')),
    h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/erreurs' }, 'Retour à Mes erreurs')));
  }, { reprise: true });
}
// Lot 4 : pour chaque difficulté, une raison compréhensible, une activité de reprise et sa prochaine échéance.
const RAISONS = { reconnaissance: 'sens non retrouvé en lisant le mot', ecriture: 'lettres ou ordre des lettres à revoir en l’écrivant',
  ecoute: 'mot non reconnu à l’écoute', prononciation: 'expression à retrouver de mémoire (vous l’avez jugée vous-même)', reemploi: 'mot non retrouvé dans une phrase ou une forme liée' };
const REPRISES = { 'ar-fr': 'carte arabe → français', 'fr-ar': 'carte à écrire (lettres à toucher)', 'fr-ar-oral': 'carte à retrouver de mémoire',
  ecoute: 'carte à écouter', phrase: 'phrase à compléter', pluriel: 'pluriel à retrouver', masdar: 'masdar à retrouver', regle: 'carte de règle' };
const echeance = (d) => { const j = L.ecartJours(L.aujourdhui(), d); return j <= 0 ? 'aujourd’hui' : j === 1 ? 'demain' : `le ${fmtDate(d)}`; };
function detailDifficulte(k) {
  const r = etat.raisons?.[k] || {}, c = etat.cartes[k], d = dispoCarte(k), mods = Object.keys(r);
  // Une ligne par compétence (V27) : écoute et écriture ratées restent visibles même après une lecture juste.
  const lignes = mods.length ? mods.map((m) => {
    const x = r[m], sens = d.regle ? 'regle' : L.sensReprise(m, d);
    const quoi = `${x.diff ? 'noté « Difficile »' : x.auto ? 'autoévaluation' : x.src === 'exercice' ? 'erreur en exercice' : 'erreur en révision'}${x.n > 1 ? ` (${x.n} fois)` : ''}, ${RAISONS[m]}`;
    const reprise = sens ? REPRISES[sens] : m === 'ecoute' ? 'l’écoute reviendra quand le son sera lisible' : 'exercice de la séance (aucune carte ne l’évalue)';
    return h('span', { class: 'ligne-modalite', 'data-modalite': m }, `Raison : ${quoi}. Reprise : ${reprise}.`);
  }) : [h('span', {}, 'Raison : non enregistrée (erreur antérieure à ce suivi). Reprise : ', REPRISES[d.regle ? 'regle' : 'ar-fr'], '.')];
  return h('span', { class: 'petit doux detail-difficulte', 'data-modalite': mods.join(' ') },
    ...lignes.flatMap((l) => [l, h('br')]), `Prochaine échéance : ${c?.due ? echeance(c.due) : 'la révision lancée ici (la carte sera créée)'}.`);
}
function ecranErreurs() {
  const genre = (k) => (regles.has(k) ? 'regle' : mots.get(k)?.cat === 'lettre' ? 'lettre' : 'mot');
  const aConsolider = Object.entries(etat.erreurs).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ k, info: pluriel(n, 'erreur') }));
  // Une difficulté de compétence encore ouverte garde le mot dans la liste, même si d'autres réponses justes ont soldé ses erreurs (V27).
  for (const [k, r] of Object.entries(etat.raisons || {})) if (!etat.erreurs[k] && Object.keys(r).length && (etat.cartes[k] || motDe(k))) aConsolider.push({ k, info: Object.keys(r).length > 1 ? `${Object.keys(r).length} compétences` : '1 compétence' });
  const difficiles = Object.entries(etat.cartes).filter(([k, c]) => !etat.erreurs[k] && !aConsolider.some((x) => x.k === k) && c.box < L.ACQUIS && (c.diff || c.ko >= 2))
    .map(([k, c]) => ({ k, info: c.diff ? 'noté « Difficile »' : `${pluriel(c.ko, 'oubli')}` }));
  let filtre = 'tous';
  const coches = new Set([...aConsolider, ...difficiles].slice(0, 5).map((x) => x.k));
  const bouton = h('button', { class: 'principal large', onclick: lancer });
  const majBouton = () => { bouton.textContent = `Réviser la sélection (${coches.size})`; bouton.disabled = !coches.size; };
  const ligne = ({ k, info }) => {
    const id = `e-${[...k].map((c) => c.charCodeAt(0).toString(16)).join('')}`;
    const libelle = regles.has(k) ? h('span', {}, icone('regle'), ' ', ...mixte(regles.get(k).q)) : h('span', {}, ar(k, 'petit'), ' ', h('span', { class: 'doux' }, motDe(k)?.fr || ''));
    return h('div', { class: `ligne-erreur g-${genre(k)}` }, h('input', { type: 'checkbox', id, checked: coches.has(k), onchange: (e) => { if (e.target.checked) coches.add(k); else coches.delete(k); majBouton(); } }),
      h('label', { for: id }, libelle, h('br'), detailDifficulte(k)), h('span', { class: 'petit doux' }, info));
  };
  const listes = h('div', {});
  const remplir = () => {
    const garde = (x) => filtre === 'tous' || genre(x.k) === filtre;
    const a = aConsolider.filter(garde), d = difficiles.filter(garde);
    const comps = Object.entries(etat.competences || {}).filter(([, c]) => c.ko > 0).sort((a, b) => b[1].ko - a[1].ko);
    for (const [id, e] of Object.entries(etat.ecoutes || {})) if (phrase(e.audio)) delete etat.ecoutes[id]; // MAD-013 : phrase sans son, plus rien à reprendre
    const ecoutes = Object.entries(etat.ecoutes || {}); // reprises dès qu'un son répond, le jour même compris (MAD-009)
    // Seules les écoutes dont le texte a un son ici (fichier ou voix) sont reprises ; les autres attendent (contre-audit MAD-009, B).
    const jouable = ([, e]) => !!e.audio && sonDispo(e.audio), attente = ecoutes.filter((x) => !jouable(x));
    const raisons = [...new Set(ecoutes.map(([, e]) => RAISONS_HORS[e.raison] || RAISONS_HORS.absent))].join(' ; ');
    const reprendre = () => h('button', { type: 'button', class: 'principal', onclick: () => reprendreEcoutes(ecoutes.filter(jouable)) }, 'Reprendre les écoutes');
    // Avis recalculé à chaque arrivée de son : il suit le premier texte encore muet et disparaît quand tous répondent (contre-audit MAD-009/010, point 4).
    const avisAttente = () => { const reste = ecoutes.filter((x) => !jouable(x));
      return reste.length ? enAttente(reste[0][1].audio || 'ـ', h('p', { class: 'doux petit', 'data-ecoutes-sans-son': reste.length }, `${pluriel(reste.length, 'écoute')} en attente : pas encore de son pour ${reste.length > 1 ? 'ces textes' : 'ce texte'} sur cet appareil. Touchez « Tester le son » ; le son revient si l’application se recharge avec une connexion.`), avisAttente) : h('span'); };
    listes.replaceChildren(...[
      filtre === 'tous' && ecoutes.length ? h('h2', {}, 'Écoutes à vérifier') : null,
      filtre === 'tous' && ecoutes.length ? h('div', { class: 'bloc', 'data-ecoutes': ecoutes.length },
        h('p', {}, `${pluriel(ecoutes.length, 'écoute')} n’${ecoutes.length > 1 ? 'ont' : 'a'} pas pu être jugée${ecoutes.length > 1 ? 's' : ''} (${raisons}). Elle${ecoutes.length > 1 ? 's' : ''} ne compte${ecoutes.length > 1 ? 'nt' : ''} ni comme réussite ni comme erreur.`),
        attente.length < ecoutes.length ? reprendre() : enAttente(attente[0][1].audio || 'ـ', h('span', { hidden: true }), reprendre), // sons rechargés après l'ouverture : le bouton se pose
        avisAttente(),
        boutonDiagnostic()) : null,
      filtre === 'tous' && comps.length ? h('h2', {}, 'Compétences à reprendre') : null,
      filtre === 'tous' && comps.length ? h('div', { class: 'bloc liste-erreurs' }, comps.map(([k, c]) => h('div', { class: 'ligne-erreur' },
        h('span', {}, h('strong', {}, ...mixte(c.libelle)), h('span', { class: 'petit doux' }, ` · séance ${index.seances.find((x) => x.id === c.seance)?.n ?? c.seance} · ${pluriel(c.ko, 'erreur')}`),
          h('br'), h('span', { class: 'petit doux detail-difficulte' }, `Raison : ${c.items.length || c.ko} question${(c.items.length || c.ko) > 1 ? 's ratées' : ' ratée'} sur ce point. Reprise : jusqu’à 3 autres questions du même point. Prochaine échéance conseillée : ${echeance(c.dernierKo ? L.ajouterJours(c.dernierKo, 1) : L.aujourdhui())}.`)),
        h('button', { type: 'button', 'aria-label': `Reprendre : ${c.libelle}`, onclick: () => reprendreCompetence(k) }, 'Reprendre')))) : null,
      h('h2', {}, 'À consolider'), a.length ? h('div', { class: 'bloc liste-erreurs' }, a.map(ligne)) : h('p', { class: 'doux' }, 'Aucune erreur à reprendre ici.'),
      h('h2', {}, 'Mots difficiles'), d.length ? h('div', { class: 'bloc liste-erreurs' }, d.map(ligne)) : h('p', { class: 'doux' }, 'Aucun pour le moment : les cartes notées « Difficile » ou oubliées plusieurs fois apparaîtront ici.')]
      .filter(Boolean)); // replaceChildren écrirait « null » en texte
  };
  const filtres = h('div', { class: 'filtres', role: 'group', 'aria-label': 'Filtrer' }, [['tous', 'Tout'], ['lettre', 'Lettres'], ['mot', 'Mots'], ['regle', 'Règles']].map(([v, t]) =>
    h('button', { type: 'button', 'aria-pressed': String(v === filtre), onclick: (e) => { filtre = v; filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); remplir(); } }, t)));
  function lancer() {
    const liste = [...coches];
    for (const k of liste) if (!etat.cartes[k]) etat.cartes[k] = L.nouvelleCarte(L.aujourdhui()); // choisi par l'utilisateur : devient une carte
    sauver();
    revision(liste, () => {
      if (!etat.jours.includes(L.aujourdhui())) etat.jours.push(L.aujourdhui());
      sauver();
      afficher(h('div', { class: 'carte-pause' }, h('div', { class: 'pause-icone' }, icone('coche')), h('h1', {}, 'Révision terminée'),
        h('p', {}, 'Chaque réponse juste fait baisser le compteur d’erreurs ; à zéro, le point sort de la liste.')),
      h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: '#/erreurs' }, 'Retour à Mes erreurs')));
    });
  }
  remplir(); majBouton();
  afficher(h('div', { class: 'surtitre' }, 'Révision ciblée'), h('h1', {}, 'Mes erreurs'),
    h('p', { class: 'doux' }, 'Cochez ce que vous voulez revoir, puis lancez la révision. Elle compte comme une révision normale.'),
    resteJour() <= 0 ? h('p', { class: 'bandeau-libre petit', 'data-libre': '' }, `Plafond du jour atteint (${R().revisionsMax} révisions) : la révision sera un entraînement libre, sans effet sur le calendrier des cartes ni sur le compteur.`) : null,
    filtres, listes, h('div', { class: 'barre-action' }, bouton));
}

// Statistiques sobres, sans score : régularité, cartes par boîte, réussite des révisions, charge à venir.
function grilleJours() {
  const auj = L.aujourdhui(), etude = new Set(etat.jours);
  const debut = L.ajouterJours(L.lundi(auj), -77), n = etat.jours.filter((d) => d >= debut).length; // 12 semaines, du lundi
  // 12 colonnes (semaines) × 7 lignes (lundi → dimanche)
  return [h('div', { class: 'grille-jours', role: 'img', 'aria-label': `${n} jours d'étude sur les 12 dernières semaines` },
    Array.from({ length: 84 }, (_, k) => { const d = L.ajouterJours(debut, (k % 12) * 7 + Math.floor(k / 12)); return h('span', { class: `case-jour ${etude.has(d) ? 'oui' : ''} ${d > auj ? 'futur' : ''}`, title: fmtDate(d) }); })),
    h('p', { class: 'petit doux' }, `${pluriel(n, 'jour')} d'étude sur ces 12 semaines.`)];
}
function statistiques(cartes) {
  const auj = L.aujourdhui();
  // Trois états lisibles pour les six boîtes de la répétition espacée.
  const niveaux = [['à consolider', 1, 1, 2], ['en bonne voie', 4, 3, 5], ['acquis', 6, 6, 6]].map(([nom, teinte, de, a]) => [nom, teinte, cartes.filter((c) => c.box >= de && c.box <= a).length]);
  const ok = cartes.reduce((t, c) => t + (c.ok || 0), 0), ko = cartes.reduce((t, c) => t + (c.ko || 0), 0);
  const prevues = Array.from({ length: 7 }, (_, k) => { const d = L.ajouterJours(auj, k); return { d, n: cartes.filter((c) => c.due && (k === 0 ? c.due <= d : c.due === d)).length }; });
  const max = Math.max(1, ...prevues.map((x) => x.n));
  return [
    h('div', {}, h('div', { class: 'surtitre' }, 'Où en sont vos mots'),
      h('div', { class: 'boites' }, niveaux.map(([, b, n]) => (n ? h('span', { class: `boite b${b}`, style: `flex:${n}` }) : null))),
      h('div', { class: 'legende-boites petit' }, niveaux.map(([nom, b, n]) => h('span', {}, h('i', { class: `boite b${b}` }), `${nom} : ${n}`))),
      h('p', { class: 'petit doux' }, cartes.length ? 'Un mot acquis revient seulement tous les 90 jours.' : 'Vos mots apparaîtront après votre première séance.')),
    h('div', {}, h('div', { class: 'surtitre' }, 'Réussite des révisions'),
      h('p', {}, ok + ko ? `${ok} réponses justes sur ${ok + ko}.` : 'Pas encore de révision.')),
    h('div', {}, h('div', { class: 'surtitre' }, 'À revoir ces 7 prochains jours'),
      h('div', { class: 'charge' }, prevues.map(({ d, n }) => h('div', { class: 'charge-jour' }, h('span', { class: 'petit' }, String(n)),
        h('span', { class: 'charge-barre', style: `height:${Math.round((60 * n) / max)}px` }), h('span', { class: 'petit doux' }, NOMS_JOURS[L.jourSemaine(d)].slice(0, 3)))))),
    ...memoire(),
  ];
}
// P-13 (MAD-015) : ce que le journal des réponses dit, sans points ni série ; rien ne quitte l'appareil.
const NOMS_MODALITES = { reconnaissance: 'Reconnaître', ecriture: 'Écrire', ecoute: 'Écouter', prononciation: 'Dire', reemploi: 'Réemployer', autre: 'Autres cartes' };
function memoire() {
  const s = L.statsJournal(etat.journal);
  if (!s.total) return [h('div', { 'data-memoire': '0' }, h('div', { class: 'surtitre' }, 'Mémoire'), h('p', { class: 'petit doux' }, 'Vos cartes revues apparaîtront ici après vos premières révisions.'))];
  return [h('div', { 'data-memoire': String(s.total) }, h('div', { class: 'surtitre' }, `Mémoire · ${pluriel(s.total, 'carte')} revue${s.total > 1 ? 's' : ''}`),
    h('ul', { class: 'par-competence' }, Object.entries(s.parMod).map(([k, x]) => h('li', {}, h('span', {}, NOMS_MODALITES[k] || k), h('span', { class: 'doux' }, `${Math.round((100 * x.justes) / x.n)} % retrouvés (${x.justes} sur ${x.n})`)))),
    s.oublies.length ? [h('p', { class: 'petit' }, 'Les plus souvent oubliés depuis 30 jours :'), h('ul', { class: 'par-competence' }, s.oublies.map(([m, n]) => h('li', {},
      h('span', {}, ...(regles.has(m) ? mixte(regles.get(m).q) : [ar(m), ' ', motDe(m)?.fr || ''])), h('span', { class: 'doux' }, pluriel(n, 'oubli')))))] : null)];
}

// ---------- Certificats : un par château ----------
// Alphabet (A) : ses séances toutes faites. Tomes (B à E) : test de fin de château réussi (80 % au moins).
// États d'un certificat : 'a-venir', 'en-cours', 'diagnostic' (tome incomplet : rien à télécharger),
// 'participation' (alphabet fini, maîtrise pas encore démontrée), 'ancien' (obtenu avant les règles du cahier :
// gardé tel quel, vérification proposée), 'obtenu'. Seuls 'participation', 'ancien' et 'obtenu' se téléchargent.
const TELECHARGEABLES = ['obtenu', 'participation', 'ancien'];
function certificat(m) {
  const test = index.seances.find((s) => s.source?.test && royaume(s) === m) || (m === 'A' ? index.seances.find((s) => s.source?.test && s.source.modules.includes('A')) : null);
  const t = test ? etat.tests?.[test.id] : null;
  if (m === 'A') {
    const ids = index.seances.filter((s) => s.module === 'A').map((s) => s.id);
    // Maîtrise : une épreuve distincte (banque indépendante EPR-A), réussie complètement un autre jour (ordres V2).
    const ep = etat.epreuves?.['EPR-A'], epreuve = ep?.dernierValide ? { verdict: 'valide', date: ep.dernierValide } : ep ? { verdict: ep.dernier?.verdict, date: ep.date } : null;
    const c = L.certificatAlphabet({ ids, prevues: index.modules.A || 0, seances: etat.seances, epreuve, migreLe: etat.migreLe });
    const nbValidees = ids.filter((id) => L.seanceValidee(etat.seances[id])).length;
    const maitrise = `Certificat de maîtrise : validez chaque séance (${nbValidees} / ${ids.length}), puis réussissez l’épreuve de l’alphabet un autre jour${ep ? ` (dernier essai : ${ep.dernier?.correct} / ${ep.dernier?.verifie})` : ''}.`;
    if (c.etat === 'a-venir') return { etat: 'a-venir', condition: 'Les séances de ce château arrivent.' };
    if (c.etat === 'en-cours') return { etat: 'en-cours', condition: `Faites les ${c.total} séances de l’alphabet (${c.faites} / ${c.total}).` };
    if (c.etat === 'maitrise') return { etat: 'obtenu', date: c.date, detail: `Les ${ids.length} séances validées ; épreuve de l’alphabet réussie le ${fmtDate(c.date)}.` };
    if (c.etat === 'ancien') return { etat: 'ancien', date: c.date, epreuve: 'EPR-A', detail: `Les ${ids.length} séances de l’alphabet et de l’écriture sont faites.`, condition: maitrise };
    return { etat: 'participation', date: c.date, epreuve: 'EPR-A', titre: 'Attestation de participation', titreAr: 'شَهَادَةُ الْحُضُورِ', mention: 'pour avoir suivi le niveau 01 du parcours d’arabe classique MADINA :',
      detail: `Les ${ids.length} séances de l’alphabet et de l’écriture sont faites.`, condition: maitrise };
  }
  if (!test) return { etat: 'a-venir', condition: 'Le test de fin de château arrive avec ses séances.' };
  const construites = index.seances.filter((s) => royaume(s) === m && s.type !== 'revision').length, prevues = index.modules[m] || 0;
  const c = L.certificatTome({ test: t, migreLe: etat.migreLe }); // statut figé le jour de l'examen : jamais rétroactif
  const partiel = construites < prevues ? ` Tant que le tome n'est pas complet, ce test est un diagnostic partiel (${construites} / ${prevues} séances disponibles), sans certificat.` : '';
  if (c.etat === 'en-cours') return { etat: 'en-cours', test, condition: `Réussissez le test de fin de château (séance ${test.n}) à ${L.SEUIL_VALIDATION} % au moins${t ? ` ; dernier essai : ${t.pct} %` : ''}.${partiel}` };
  const incomplet = `Le tome n'est pas encore complet dans l'application (${construites} / ${prevues} séances) : le certificat attendra le test complet.`;
  if (c.etat === 'diagnostic') return { etat: 'diagnostic', test, date: c.date, condition: `Diagnostic partiel réussi le ${fmtDate(c.date)} (${t.meilleur ?? t.pct} %), sur les séances déjà disponibles. ${incomplet}` };
  return { etat: c.etat, test, date: c.date, detail: `Test de fin de château réussi à ${t.meilleur ?? t.pct} %.`, condition: incomplet };
}
// Épreuve indépendante (EPR-A) : questions jamais vues dans les séances, sans aide ni son, première réponse retenue.
// Le résultat est enregistré à part (etat.epreuves) avec la décision unique ; il ne touche ni aux séances ni aux cartes.
async function lancerEpreuve(id) {
  let ep;
  try { ep = await chargerJson(`content/fr/epreuves/${id}.json`); }
  catch { if (location.hash === `#/epreuve/${id}`) ecranErreurChargement(() => lancerEpreuve(id), '#/parcours'); return; }
  if (location.hash !== `#/epreuve/${id}`) return;
  protegerSeance();
  seanceOuverte = { id, n: null, titre_fr: ep.titre_fr, competence: ep.competence, competences: ep.competences };
  ecriture = true; enQuiz = true; // pas de translittération : elle donnerait la réponse
  const items = ep.quiz.map((q) => ({ ...q, _seance: id, _central: ep.competence, _comps: ep.competences, _titre: ep.titre_fr, _type: 'ecriture' }));
  const tentative = (etat.enCoursEpreuve?.id === id ? etat.enCoursEpreuve : (etat.enCoursEpreuve = { id, vus: [], reponses: {}, date: L.aujourdhui() }));
  const haut = (i, n) => barreHaut(i / n, `${String(i + 1).padStart(2, '0')} / ${n}`);
  const commencer = () => suiteItems(items, haut, (res) => {
    enQuiz = false;
    const date = L.aujourdhui(), d = L.decision(res, { central: ep.competence }), avant = etat.epreuves?.[id];
    const passe = { date, correct: d.correct, verifie: d.verifie, prevu: d.prevu, pct: d.pct, verdict: d.verdict };
    etat.epreuves = { ...etat.epreuves, [id]: { date, version: index.version || '', dernier: passe, passations: [...(avant?.passations || []), passe].slice(-20),
      premierValide: avant?.premierValide || (d.verdict === 'valide' ? date : null), dernierValide: d.verdict === 'valide' ? date : avant?.dernierValide || null } };
    delete etat.enCoursEpreuve; seanceFinie = true; sauver();
    afficher(barreHaut(1), h('h1', { class: 'centre' }, ep.titre_fr),
      h('div', { class: 'centre' }, h('div', { class: `score ${d.verdict === 'valide' ? 'valide' : ''}`, style: `--cible:${d.pct}` }, h('strong', {}, `${d.pctTexte} %`))),
      h('p', { class: 'centre', 'data-decision': `${d.correct}/${d.verifie}/${d.prevu}/${d.verdict}` }, `${d.correct} réponse${d.correct > 1 ? 's' : ''} juste${d.correct > 1 ? 's' : ''} sur ${d.verifie}.`),
      h('p', { class: 'centre verdict' }, d.verdict === 'valide' ? 'Épreuve réussie.' : [h('span', { class: 'mention' }, 'À consolider'), ` ${motifsTexte(d, ep)}. Vous pouvez la refaire quand vous voulez.`]),
      h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => sortirDeSeance('#/certificat/A') }, 'Voir le certificat')));
  }, { tentative });
  afficher(barreHaut(0), h('div', { class: 'surtitre' }, 'Épreuve'), h('h1', {}, ep.titre_fr), h('p', { class: 'chapeau' }, ep.consigne),
    h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: commencer }, ...avecIcone(tentative.vus?.length ? 'Reprendre l’épreuve' : 'Commencer', 'fleche'))));
}
// Tampon de l'application. shortcut: dessin d'attente (arc et ع) ; à remplacer par le logo quand il sera fait.
function dessinerTampon(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(-0.14);
  ctx.globalAlpha = 0.88;
  ctx.strokeStyle = ctx.fillStyle = '#1d5c53';
  ctx.lineWidth = r * 0.035; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = r * 0.015; ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2); ctx.stroke();
  // texte autour du cercle
  const texte = 'MADINA · MON ARABE DE MÉDINE · CERTIFIÉ · ';
  ctx.font = `700 ${r * 0.13}px "Source Serif 4", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const pas = (Math.PI * 2) / texte.length;
  [...texte].forEach((ch, i) => { ctx.save(); ctx.rotate(i * pas); ctx.fillText(ch, 0, -r * 0.76); ctx.restore(); });
  // centre : arc en fer à cheval et ع (comme l'icône)
  ctx.lineWidth = r * 0.03; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-r * 0.3, r * 0.4); ctx.lineTo(-r * 0.3, -r * 0.05); ctx.arc(0, -r * 0.05, r * 0.3, Math.PI, 0); ctx.lineTo(r * 0.3, r * 0.4); ctx.stroke();
  ctx.font = `400 ${r * 0.46}px "Noto Naskh Arabic", serif`; ctx.direction = 'rtl'; ctx.fillText('ع', 0, r * 0.1);
  ctx.restore();
}
// Étoile à huit branches (deux carrés croisés), ornement des coins
function etoile(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  for (const a of [0, Math.PI / 4]) { ctx.save(); ctx.rotate(a); ctx.strokeRect(-r / Math.SQRT2, -r / Math.SQRT2, r * Math.SQRT2, r * Math.SQRT2); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// Certificat A4 paysage, dessiné sur une toile de W pixels de large (aperçu petit, fichier en 300 ppp).
function dessinerCertificat(W, { prenom, nom, m, info }) {
  const H = Math.round(W * 210 / 297), u = W / 297; // u = 1 mm
  const toile = h('canvas', { width: W, height: H }), ctx = toile.getContext('2d');
  const P = '#102d32', E = '#246b61', O = '#b08d4f', OC = '#c5a36a', GRIS = '#5a6b6e';
  ctx.fillStyle = '#f8f7f2'; ctx.fillRect(0, 0, W, H);
  // cadre : filet pétrole, filet or, ornements aux coins
  ctx.strokeStyle = P; ctx.lineWidth = 1.6 * u; ctx.strokeRect(9 * u, 9 * u, W - 18 * u, H - 18 * u);
  ctx.strokeStyle = OC; ctx.lineWidth = 0.35 * u; ctx.strokeRect(12.5 * u, 12.5 * u, W - 25 * u, H - 25 * u);
  ctx.strokeStyle = O; ctx.fillStyle = O; ctx.lineWidth = 0.35 * u;
  for (const [x, y] of [[12.5, 12.5], [284.5, 12.5], [12.5, 197.5], [284.5, 197.5]]) etoile(ctx, x * u, y * u, 4.2 * u);
  const ligne = (texte, y, police, couleur, espacement = 0) => {
    ctx.font = police; ctx.fillStyle = couleur; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr';
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${espacement * u}px`;
    ctx.fillText(texte, W / 2, y * u);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  };
  const c = CHATEAUX[m], niveau = Object.keys(CHATEAUX).indexOf(m) + 1;
  ligne('MADINA', 34, `800 ${10 * u}px "Source Serif 4", Georgia, serif`, P, 3.2);
  ctx.direction = 'rtl'; ctx.font = `400 ${7.5 * u}px "Noto Naskh Arabic", serif`; ctx.fillStyle = E; ctx.fillText('مَدِينَة', W / 2, 45 * u);
  ligne('MON ARABE DE MÉDINE', 52, `600 ${2.9 * u}px Inter, sans-serif`, GRIS, 1.1);
  ctx.strokeStyle = OC; ctx.lineWidth = 0.3 * u; ctx.beginPath(); ctx.moveTo(W / 2 - 22 * u, 58 * u); ctx.lineTo(W / 2 + 22 * u, 58 * u); ctx.stroke();
  ligne(info.titre || 'Certificat de réussite', 75, `700 ${12.5 * u}px "Source Serif 4", Georgia, serif`, P, -0.2);
  ctx.direction = 'rtl'; ctx.font = `400 ${6 * u}px "Noto Naskh Arabic", serif`; ctx.fillStyle = E; ctx.fillText(info.titreAr || 'شَهَادَةُ النَّجَاحِ', W / 2, 86 * u);
  ligne('DÉCERNÉ À', 100, `600 ${3 * u}px Inter, sans-serif`, GRIS, 1.4);
  const plein = `${prenom} ${nom.toLocaleUpperCase('fr-FR')}`.trim();
  let taille = 13;
  ctx.font = `600 ${taille * u}px "Source Serif 4", Georgia, serif`;
  while (ctx.measureText(plein).width > 220 * u && taille > 7) ctx.font = `600 ${(taille -= 0.5) * u}px "Source Serif 4", Georgia, serif`;
  ligne(plein, 116, ctx.font, P);
  ctx.strokeStyle = OC; ctx.lineWidth = 0.4 * u; ctx.beginPath(); ctx.moveTo(W / 2 - 80 * u, 121 * u); ctx.lineTo(W / 2 + 80 * u, 121 * u); ctx.stroke();
  ligne(info.mention || `pour avoir mené à bien le niveau ${String(niveau).padStart(2, '0')} du parcours d’arabe classique MADINA :`, 132, `400 ${4 * u}px Inter, sans-serif`, '#3d5357');
  ligne(`${c.nom} · ${c.sous}`, 143, `700 ${5.6 * u}px "Source Serif 4", Georgia, serif`, E);
  ligne(info.detail, 152, `400 ${3.7 * u}px Inter, sans-serif`, '#3d5357');
  // bas de page : date et numéro à gauche, tampon à droite
  const date = new Date(info.date + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  ctx.textAlign = 'left'; ctx.direction = 'ltr'; ctx.fillStyle = P;
  ctx.font = `600 ${3.4 * u}px Inter, sans-serif`; ctx.fillText(`Délivré le ${date}`, 30 * u, 172 * u);
  ctx.font = `400 ${2.8 * u}px Inter, sans-serif`; ctx.fillStyle = GRIS; ctx.fillText(`N° ${L.numeroCertificat(plein, m, info.date)}`, 30 * u, 178 * u);
  ctx.strokeStyle = P; ctx.lineWidth = 0.25 * u; ctx.beginPath(); ctx.moveTo(30 * u, 165 * u); ctx.lineTo(95 * u, 165 * u); ctx.stroke();
  dessinerTampon(ctx, 247 * u, 164 * u, 19 * u);
  ligne("Certificat personnel délivré par l'application MADINA, sans valeur de diplôme. Application indépendante, non affiliée à l'Université islamique de Médine.",
    193, `400 ${2.3 * u}px Inter, sans-serif`, GRIS);
  return toile;
}
async function policesCertificat() {
  await Promise.all(['800 40px "Source Serif 4"', '600 40px "Source Serif 4"', '400 20px Inter', '600 20px Inter', '400 40px "Noto Naskh Arabic"'].map((f) => document.fonts.load(f, 'Aé مَدِينَة'))).catch(() => {}); // police absente : dessin avec la police de secours
}
function ecranCertificat(m) {
  if (!CHATEAUX[m]) return ecranProgres();
  const c = CHATEAUX[m], info = certificat(m), p = etat.profil;
  const retour = h('a', { class: 'lien-retour', href: '#/progres' }, icone('gauche'), 'Progrès');
  const lienTest = info.epreuve ? h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: `#/epreuve/${info.epreuve}` }, ...avecIcone('Passer l’épreuve de l’alphabet', 'fleche')))
    : info.test ? h('div', { class: 'actions' }, h('a', { class: 'bouton principal large', href: `#/seance/${info.test.id}` }, ...avecIcone(info.etat === 'en-cours' ? 'Passer le test' : 'Passer la vérification', 'fleche'))) : null;
  if (!TELECHARGEABLES.includes(info.etat)) {
    return afficher(retour, h('div', { class: 'surtitre', 'data-certificat': info.etat }, info.etat === 'diagnostic' ? 'Diagnostic partiel' : 'Certificat'), h('h1', {}, c.nom),
      h('div', { class: 'bloc' }, h('p', {}, info.condition), lienTest));
  }
  const apercu = h('img', { class: 'certificat-apercu', alt: `Aperçu du certificat : ${c.nom}` });
  const champ = (cle, texte) => h('div', { class: 'reglage colonne' }, h('label', { for: cle }, texte),
    h('input', { type: 'text', id: cle, maxlength: 40, autocomplete: cle === 'prenom' ? 'given-name' : 'family-name', value: p[cle] || '', oninput: (e) => { p[cle] = e.target.value.replace(/\s+/g, ' ').trimStart(); sauver(); redessiner(); } }));
  const pret = () => (p.prenom || '').trim().length >= 1 && (p.nom || '').trim().length >= 1;
  const msg = h('p', { class: 'aide', role: 'status' });
  const boutons = [h('button', { class: 'principal', onclick: () => fichier('pdf') }, icone('telecharger'), 'Télécharger (PDF)'),
    h('button', { onclick: () => fichier('png') }, 'Image')];
  let minuterie = 0;
  async function redessiner() {
    boutons.forEach((b) => { b.disabled = !pret(); });
    msg.textContent = pret() ? '' : 'Indiquez votre prénom et votre nom.';
    clearTimeout(minuterie);
    minuterie = setTimeout(async () => {
      await policesCertificat();
      apercu.src = dessinerCertificat(1188, { prenom: (p.prenom || 'Prénom').trim(), nom: (p.nom || 'Nom').trim(), m, info }).toDataURL('image/png');
    }, 150);
  }
  async function fichier(type) {
    await policesCertificat();
    const toile = dessinerCertificat(3508, { prenom: p.prenom.trim(), nom: p.nom.trim(), m, info });
    const nomFichier = `madina-certificat-niveau-${Object.keys(CHATEAUX).indexOf(m) + 1}`;
    if (type === 'png') return toile.toBlob((b) => telecharger(b, `${nomFichier}.png`), 'image/png');
    toile.toBlob(async (b) => telecharger(new Blob([L.pdfDepuisJpeg(new Uint8Array(await b.arrayBuffer()), toile.width, toile.height)], { type: 'application/pdf' }), `${nomFichier}.pdf`), 'image/jpeg', 0.93);
  }
  afficher(retour, h('div', { class: 'surtitre', 'data-certificat': info.etat }, { obtenu: 'Certificat obtenu', participation: 'Attestation de participation', ancien: 'Ancien parcours terminé · vérification proposée' }[info.etat]), h('h1', {}, c.nom),
    h('p', { class: 'chapeau' }, info.detail),
    info.etat === 'obtenu' ? null : h('div', { class: 'bloc' }, h('p', {}, info.etat === 'ancien' ? `Ce document a été obtenu avant les règles actuelles : il reste à vous. ${info.condition}` : info.condition), lienTest),
    h('div', { class: 'certificat-cadre' }, apercu),
    h('h2', {}, 'À votre nom'),
    champ('prenom', 'Prénom'), champ('nom', 'Nom'),
    h('p', { class: 'aide' }, 'Le nom est écrit tel que vous le saisissez, et reste sur cet appareil.'),
    h('div', { class: 'actions colonne' }, ...boutons), msg);
  redessiner();
}
// Liste des certificats (Progrès) : un par château
// Profil (V4, 5A) : acquis, réglages, certificats, sauvegardes.
function ecranProfil() {
  const n = nbFaitesConnues(), certificats = listeCertificats();
  afficher(h('div', { class: 'surtitre' }, 'Gardé sur cet appareil'), h('h1', {}, etat.profil.anonyme ? 'Mon profil' : etat.profil.pseudo),
    lienLigne('#/progres', 'progres', 'Mes progrès', `${pluriel(n, 'séance')} faite${n > 1 ? 's' : ''} · ${pluriel(Object.keys(etat.cartes).length, 'carte')}`),
    lienLigne('#/erreurs', 'cible', 'Mes erreurs', 'Ce qu’il reste à reprendre'),
    lienLigne('#/reglages', 'reglages', 'Réglages', 'Prénom, rythme, affichage, son, rappels'),
    lienLigne('#/reglages/sauvegarde', 'telecharger', 'Sauvegarde', 'Garder une copie, changer d’appareil'),
    lienLigne('#/credits', 'livre', 'Sources et crédits', 'Les livres, les voix, les licences'),
    certificats.length ? h('h2', {}, 'Certificats') : null, ...certificats);
}
// Seuls les certificats que l'on peut obtenir aujourd'hui (château complet) ou que l'on a déjà : pas de promesse vide.
function listeCertificats() {
  const complet = (m) => index.seances.filter((s) => s.module === m && !s.vide).length >= index.modules[m];
  return Object.keys(CHATEAUX).map((m) => [m, certificat(m)]).filter(([m, info]) => complet(m) || info.etat === 'diagnostic' || TELECHARGEABLES.includes(info.etat)).map(([m, info]) => {
    return h('a', { class: `lien-ligne certificat-${info.etat}`, href: `#/certificat/${m}` }, chateau(m, 'mini'),
      h('span', {}, h('strong', {}, `Certificat · ${CHATEAUX[m].nom}`), h('span', { class: 'petit doux' }, info.etat === 'obtenu' ? `Obtenu le ${fmtDate(info.date)} : à télécharger`
        : info.etat === 'participation' ? `Attestation de participation à télécharger. ${info.condition}` : info.etat === 'ancien' ? `Ancien parcours terminé · vérification proposée` : info.condition)),
      info.etat === 'obtenu' ? h('span', { class: 'mention mention-or' }, 'Obtenu') : info.etat === 'diagnostic' ? h('span', { class: 'mention' }, 'Partiel') : null, icone('droite'));
  });
}
function ecranProgres() {
  const dispo = seancesDisponibles(), faites = (l) => l.filter((s) => etat.seances[s.id]).length;
  const cartes = Object.values(etat.cartes), acquis = cartes.filter((c) => c.box >= L.ACQUIS).length;
  const faibles = Object.entries(etat.erreurs).sort((a, b) => b[1] - a[1]).slice(0, 8), certificats = listeCertificats();
  const chiffre = (n, texte) => h('div', { class: 'chiffre' }, h('strong', {}, String(n)), texte);
  const avancee = (titre, l, dessin = null) => h('div', { class: 'ligne-chateau' }, dessin, h('div', { class: 'avancee' },
    h('div', { class: 'avancee-titre petit' }, h('span', {}, titre), h('span', { class: 'doux' }, `${faites(l)} / ${l.length}`)), barre(faites(l), l.length)));
  afficher(h('div', { class: 'surtitre' }, 'À votre rythme'), h('h1', {}, 'Progrès'),
    h('div', { class: 'chiffres' }, chiffre(`${faites(dispo)} / ${dispo.length}`, 'séances faites'), chiffre(etat.jours.length, etat.jours.length > 1 ? 'jours d’étude' : 'jour d’étude'),
      chiffre(cartes.length - acquis, 'mots et règles en cours'), chiffre(acquis, 'bien acquis')),
    Object.keys(CHATEAUX).map((m) => [m, dispo.filter((s) => royaume(s) === m)]).filter(([, l]) => l.length).map(([m, l]) => avancee(CHATEAUX[m].nom, l, chateau(m, 'mini'))),
    dispo.length < index.total ? h('p', { class: 'petit doux' }, 'La suite arrive.') : null,
    lienLigne('#/erreurs', 'cible', 'Mes erreurs', faibles.length ? `${pluriel(Object.keys(etat.erreurs).length, 'point')} à reprendre` : 'Rien à signaler pour le moment'),
    ...certificats,
    repli('Mes jours d’étude', 'Les 12 dernières semaines', grilleJours()),
    repli('Mes mots', 'Réussite, révisions à venir, mots oubliés', [statistiques(cartes).map((x) => h('div', { class: 'stat' }, x)),
      etat.enAttente.length ? h('p', { class: 'petit doux' }, `${pluriel(etat.enAttente.length, 'mot')} en attente : ils arriveront peu à peu dans vos cartes.`) : null,
      faibles.length ? [h('div', { class: 'surtitre' }, 'À consolider'), ...faibles.map(([a, n]) => regles.has(a)
        ? h('div', { class: 'mot sans-image' }, h('div', {}, icone('regle'), ' ', ...mixte(regles.get(a).q)), h('span', { class: 'doux petit' }, pluriel(n, 'erreur')))
        : blocMot(motDe(a) || { ar: a, fr: '' }, h('span', { class: 'doux petit' }, pluriel(n, 'erreur'))))] : null]),
    repli('Séance par séance', 'Vos résultats', [
      Object.keys(NOMS_TYPES).map((k) => [k, dispo.filter((s) => s.type === k)]).filter(([, l]) => l.length).map(([k, l]) => avancee(NOMS_TYPES[k], l)),
      dispo.map((s, i) => {
        const r = etat.seances[s.id];
        return h('div', { class: 'ligne resultat' }, h('span', { class: r ? 'fait' : '' }, r ? icone('coche') : null, `${i + 1} · `, ar(s.titre_ar, 'petit')),
          h('span', { class: 'ligne' }, r ? h('span', { class: 'doux petit' }, `${r.pct} %`) : null, r ? mentionSeance(r) : null,
            h('a', { href: `#/seance/${s.id}`, class: 'lien-faire', 'aria-label': `${r ? 'Refaire' : 'Faire'} la séance ${i + 1}` }, r ? 'Refaire' : 'Faire')));
      })]));
}

// Choix exclusif en « segments » (thème, taille) : boutons à bascule, un seul enfoncé.
function segments(id, texte, options, valeur, changer) {
  const boutons = options.map(([v, lib]) => h('button', { type: 'button', 'aria-pressed': String(v === valeur), onclick: () => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === boutons[options.findIndex((o) => o[0] === v)]))); changer(v);
  } }, lib));
  return h('div', { class: 'reglage colonne' }, h('span', { id }, texte), h('div', { class: 'segments', role: 'group', 'aria-labelledby': id }, boutons));
}
// ouverte : rubrique dépliée (#/reglages/sauvegarde, #/reglages/rythme…).
function ecranReglages(ouverte = null) {
  const changer = (cle, valeur) => { etat.reglages[cle] = valeur; sauver(); };
  const caseACocher = (cle, texte, aide = null) => h('div', { class: 'reglage' }, h('label', { for: cle }, texte, aide ? h('small', {}, aide) : null),
    h('input', { type: 'checkbox', id: cle, checked: R()[cle], onchange: (e) => changer(cle, e.target.checked) }));
  const liste = (cle, texte, options, quand = null) => h('div', { class: 'reglage' }, h('label', { for: cle }, texte),
    h('select', { id: cle, onchange: (e) => { changer(cle, typeof options[0][0] === 'number' ? Number(e.target.value) : e.target.value); quand?.(); } },
      options.map(([v, t]) => h('option', { value: v, selected: (cle === 'parcours' ? L.parcoursDe(R()) : R()[cle]) === v }, t))));
  const fichier = h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none', onchange: importer });
  const msgControle = h('p', { class: 'aide', role: 'status' });
  const controle = h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none', 'aria-label': 'Fichier à vérifier', onchange: (e) => verifierFichier(e, msgControle) });
  const rubrique = (id, titre, sous, contenu) => repli(titre, sous, contenu, { id, ouvert: ouverte === id });
  afficher(h('div', { class: 'surtitre' }, 'Sur cet appareil'), h('h1', {}, 'Réglages'),
    rubrique('rythme', 'Prénom et rythme', 'Jours d’étude, durée des séances', [
    h('div', { class: 'reglage' }, h('label', { for: 'pseudo' }, 'Prénom ou pseudo'),
      h('input', { id: 'pseudo', type: 'text', maxlength: 20, placeholder: 'À compléter', value: etat.profil.anonyme ? '' : etat.profil.pseudo, onchange: (e) => { if (nommer(e.target.value) || !etat.profil.anonyme) e.target.value = etat.profil.pseudo; } })),
    h('div', { class: 'reglage colonne' }, h('span', {}, "Jours d'étude"), choixJours(R().jours, (j) => { etat.reglages.jours = j; etat.reglages.joursParSemaine = j.length; sauver(); })),
    liste('minParJour', 'Minutes par jour', [[15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '60 min']]),
    liste('parcours', 'Déroulé d’une séance', [['fractionne', 'En deux fois (15 min)'], ['standard', 'Normal (30 min)'], ['approfondi', 'Exercices en plus (45 min)'], ['libre', 'Sans pause conseillée']]),
    h('p', { class: 'aide' }, 'Une séance dure environ 30 min, parfois un peu plus. Vous pouvez vous arrêter à tout moment : elle reprend où vous en étiez.'),
    h('div', { class: 'reglage' }, h('label', { for: 'depart' }, 'Date de départ'),
      h('input', { type: 'date', id: 'depart', value: R().depart, onchange: (e) => e.target.value && changer('depart', e.target.value) }))]),
    rubrique('affichage', 'Affichage', 'Thème, taille de l’arabe, voyelles', [
    segments('l-mode', 'Thème', [['auto', 'Automatique'], ['clair', 'Clair'], ['sombre', 'Sombre']], R().mode, (v) => { changer('mode', v); appliquerApparence(); }),
    segments('l-taille', "Taille de l'arabe", [[1, 'Normale'], [1.15, 'Grande'], [1.3, 'Très grande'], [1.5, 'Maximale']], R().tailleAr, (v) => { changer('tailleAr', v); appliquerApparence(); }),
    h('div', { class: 'centre apercu-ar' }, ar('هَٰذَا كِتَابٌ', 'grand')),
    caseACocher('translit', 'Prononciation en lettres latines', 'بَيْتٌ s’accompagne de « baytun ».'),
    caseACocher('translitQuiz', 'La montrer aussi pendant les quiz', 'La masquer oblige à lire l’arabe seul.'),
    h('div', { class: 'reglage' }, h('label', { for: 'ordre' }, 'Afficher en premier'),
      h('select', { id: 'ordre', onchange: (e) => changer('arabeDabord', e.target.value === 'ar') },
        h('option', { value: 'ar', selected: R().arabeDabord }, "l'arabe"), h('option', { value: 'fr', selected: !R().arabeDabord }, 'la traduction'))),
    segments('l-voyelles', 'Voyelles des textes', [['paliers', 'Retirées peu à peu'], ['toujours', 'Toujours']], R().voyelles, (v) => changer('voyelles', v)),
    h('p', { class: 'aide' }, 'Toutes les voyelles restent affichées jusqu’à la fin du Tome 1. Ensuite, elles se retirent peu à peu ; toucher un passage les fait réapparaître.')]),
    rubrique('son', 'Son', 'Vitesse, lecture automatique, test', [
    liste('vitesseVoix', 'Vitesse', [[0.6, 'Lente'], [0.8, 'Normale'], [1, 'Rapide']]),
    caseACocher('lectureAuto', 'Lire les cartes automatiquement', 'Sur iPhone, la première carte peut rester muette : touchez-la.'),
    boutonDiagnostic(),
    h('p', { class: 'aide' }, `Touchez un haut-parleur ou un mot en arabe pour l’entendre. Une seule voix, ${lecteur.nombre()} sons enregistrés dans l’application, lus sans internet. Ils sont provisoires tant qu’un arabophone ne les a pas écoutés ; les phrases ne sont pas lues.`)]),
    rubrique('rappels', 'Rappels', 'Une alarme dans l’agenda du téléphone', [
    h('div', { class: 'reglage' }, h('label', { for: 'rappelHeure' }, 'Heure du rappel'),
      h('input', { type: 'time', id: 'rappelHeure', value: R().rappelHeure, onchange: (e) => e.target.value && changer('rappelHeure', e.target.value) })),
    liste('rappelAvance', 'Alarme', [[0, 'À l’heure'], [10, '10 min avant'], [30, '30 min avant']]),
    h('div', { class: 'reglage colonne' }, h('label', { for: 'rappelTitre' }, 'Texte du rappel'),
      h('input', { type: 'text', id: 'rappelTitre', maxlength: 40, value: R().rappelTitre, onchange: (e) => { const t = e.target.value.trim().replace(/\s+/g, ' '); if (t) changer('rappelTitre', t); else e.target.value = R().rappelTitre; } })),
    h('div', { class: 'actions colonne' },
      h('button', { class: 'principal', onclick: () => telecharger(new Blob([L.agendaIcs(parametresAgenda())], { type: 'text/calendar' }), 'madina-rappel.ics') }, icone('calendrier'), 'Ajouter à mon agenda'),
      h('button', { onclick: () => window.open(L.lienGoogleAgenda(parametresAgenda()), '_blank', 'noopener') }, 'Google Agenda')),
    h('ul', { class: 'aide' },
      h('li', {}, h('strong', {}, 'iPhone : '), 'le rappel s’ouvre dans Calendrier ; touchez « Tout ajouter ».'),
      h('li', {}, h('strong', {}, 'Android : '), 'ouvrez le fichier téléchargé avec votre agenda, ou touchez « Google Agenda » puis « Enregistrer ».'),
      h('li', {}, 'Après un changement d’heure ou de jours, ajoutez le nouveau rappel et supprimez l’ancien.')),
    liste('absenceJours', 'Message de retour après', [[2, '2 jours'], [3, '3 jours'], [5, '5 jours'], [7, '7 jours']]),
    absenceNotifPossible() ? (() => {
      const msg = h('p', { class: 'aide', role: 'status' });
      const c = h('input', { type: 'checkbox', id: 'absenceNotif', checked: R().absenceNotif, onchange: (e) => activerAbsence(e.target.checked, e.target, msg) });
      return [h('div', { class: 'reglage' }, h('label', { for: 'absenceNotif' }, 'Me prévenir par une notification', h('small', {}, 'Le téléphone choisit le moment exact de la vérification.')), c), msg];
    })() : h('p', { class: 'aide' }, 'Sur ce téléphone, l’application ne peut pas envoyer de notification seule (c’est le cas de l’iPhone, et d’une application non installée) : un message vous accueillera à votre retour, et le rappel de l’agenda continue de sonner.')]),
    rubrique('cartes', 'Révisions', 'Nombre de cartes, rythme des retours', [
    liste('revisionsMax', 'Cartes à revoir par jour, au plus', [[30, '30'], [60, '60'], [100, '100'], [200, '200']]),
    liste('nouveauxMax', 'Mots nouveaux par 30 minutes', [[5, '5'], [10, '10'], [15, '15'], [20, '20']]),
    h('div', { class: 'reglage' }, h('label', { for: 'delais' }, 'Retour des cartes', h('small', {}, 'Souple : un mot jugé difficile revient plus tôt. Régulier : 1, 3, 7, 14, 30 puis 90 jours. Vous pouvez changer à tout moment.')),
      h('select', { id: 'delais', onchange: (e) => { etat.choixDelais = { choix: e.target.value, date: L.aujourdhui() }; changer('delais', e.target.value); } }, [['essai', 'Souple'], ['valides', 'Régulier']].map(([v, x]) => h('option', { value: v, selected: R().delais === v }, x)))),
    h('p', { class: 'aide' }, 'Si vous prenez du retard, les mots nouveaux arrivent moins vite.')]),
    rubrique('sauvegarde', 'Sauvegarde', 'Garder une copie, changer d’appareil', [
    blocProtection(),
    h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: exporter }, icone('telecharger'), 'Exporter ma progression'), h('button', { onclick: () => fichier.click() }, icone('envoyer'), 'Importer')), fichier,
    etat.dernierExport ? h('p', { class: 'aide' }, `Dernier export demandé le ${fmtDate(etat.dernierExport)}. Pour être sûr du fichier enregistré, vérifiez-le ci-dessous.`) : null,
    h('div', { class: 'actions' }, h('button', { onclick: () => controle.click() }, 'Vérifier un fichier de sauvegarde')), controle, msgControle,
    lireCopieAvantImport() ? h('div', { class: 'actions' }, h('button', { onclick: restaurerAvantImport }, `Revenir à la progression d'avant l'import (${fmtDate(lireCopieAvantImport().date)})`)) : null,
    lireCopiesIllisibles().length ? h('div', { class: 'bloc' }, h('p', { class: 'petit' }, "Une ancienne sauvegarde illisible a été trouvée sur cet appareil. Elle a été mise de côté, sans être effacée."),
      h('div', { class: 'actions' }, h('button', { onclick: exporterIllisible }, icone('telecharger'), 'Télécharger cette copie'))) : null,
    h('details', { class: 'transfert' }, h('summary', {}, 'Changer d’appareil, en 3 étapes'),
      h('ol', {}, h('li', {}, 'Ici : « Exporter ma progression ». Un fichier madina-sauvegarde-….json est enregistré.'),
        h('li', {}, 'Faites passer ce fichier sur l’autre appareil : courriel à vous-même, messagerie, câble ou nuage.'),
        h('li', {}, 'Là-bas : ouvrez MADINA, Profil, puis Sauvegardes, « Importer » et « Remplacer ». L’ancienne progression de cet appareil reste récupérable par « Revenir à la progression d’avant l’import ».'))),
    h('h3', { class: 'sous-titre-reglage' }, 'Mes mots, ailleurs'),
    h('p', { class: 'aide' }, 'Vos mots dans un fichier texte, pour Anki ou un tableur : l’arabe, le sens, un exemple. Aucune donnée personnelle. Dans Anki : Fichier, puis Importer.'),
    h('div', { class: 'actions' }, h('button', { onclick: exporterAnki, 'data-export-anki': '' }, icone('telecharger'), `Exporter mes mots (${pluriel(motsExportables().length, 'mot')})`)),
    h('div', { class: 'actions' }, h('button', { class: 'danger', onclick: reinitialiser }, 'Tout effacer et recommencer'))]),
    lienLigne('#/credits', 'livre', 'Sources et crédits'));
}
// P-05 (MAD-015) : protection de la progression dite en clair, d'après navigator.storage.persisted() (lu, plus seulement demandé).
const estIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const estInstallee = () => !!navigator.standalone || !!window.matchMedia?.('(display-mode: standalone)').matches;
function blocProtection() {
  const b = h('div', { class: 'bloc protection', role: 'status', 'data-protection': '' });
  const remplir = (persistee) => {
    const p = L.etatProtection({ persistee, installee: estInstallee(), ios: estIOS(), dernierExport: etat.dernierExport, aujourdhui: L.aujourdhui() });
    b.className = `bloc protection ${p.niveau}`; b.dataset.protection = p.niveau;
    b.replaceChildren(h('strong', {}, p.titre), p.conseils.length ? h('ul', {}, p.conseils.map((c) => h('li', {}, c))) : null);
  };
  remplir(false);
  Promise.resolve(navigator.storage?.persisted?.()).then((x) => remplir(!!x), () => {});
  return b;
}
// Seuil dit en réponses, pas en pourcentage (MAD-018) : 80 % de 8 questions, c'est 7.
const seuilQuiz = (s) => `Il valide la séance à partir de ${Math.ceil((L.SEUIL_VALIDATION * s.quiz.length) / 100)} réponses justes sur ${s.quiz.length}.`;
// P-11 (MAD-015) : les mots en carte, pour Anki ou un tableur ; les cartes de règle (pas des mots) restent ici.
const motsExportables = () => Object.keys(etat.cartes).filter((k) => !regles.has(k));
function exporterAnki() {
  const lignes = motsExportables().map((k) => { const m = motDe(k) || { ar: k, fr: '' }, p = phrasesDe(k)[0];
    return { ar: m.ar, fr: m.fr, exemple: p ? `${p.ar} — ${p.fr}` : '' }; });
  telecharger(new Blob([L.exportAnki(lignes)], { type: 'text/tab-separated-values;charset=utf-8' }), `madina-mots-${L.aujourdhui()}.tsv`);
}
// Export : le navigateur reçoit le fichier ; l'application ne peut pas savoir s'il a bien été enregistré.
// On note donc un « export demandé », et l'on propose de vérifier le fichier (relu sans rien remplacer).
function exporter() {
  etat.dernierExport = L.aujourdhui(); sauver();
  telecharger(new Blob([JSON.stringify(etat, null, 1)], { type: 'application/json' }), `madina-sauvegarde-${L.aujourdhui()}.json`);
  ecranReglages('sauvegarde');
  document.getElementById('sauvegarde')?.scrollIntoView?.({ block: 'start' });
}
const idsConnus = () => new Set(index.seances.map((s) => s.id));
// Séances comptées : seulement celles de cette version (une séance inconnue reste dans la sauvegarde, sans gonfler « X / total »).
const nbFaitesConnues = () => L.compterSeances(etat.seances, idsConnus()).seances;
const resumeSauvegarde = (r) => `${r.pseudo ? `profil « ${r.pseudo} », ` : ''}${pluriel(r.seances, 'séance')} faite${r.seances > 1 ? 's' : ''}${r.inconnues ? ` (et ${pluriel(r.inconnues, 'séance')} inconnue${r.inconnues > 1 ? 's' : ''} de cette version, gardée${r.inconnues > 1 ? 's' : ''} sans être comptée${r.inconnues > 1 ? 's' : ''})` : ''}, ${pluriel(r.cartes, 'carte')}, ${pluriel(r.jours, "jour")} d'étude${r.dernier ? ` (dernier : ${fmtDate(r.dernier)})` : ''}`;
// Lecture et contrôle complet d'un fichier : renvoie { d, v } ou un message d'erreur.
async function lireSauvegarde(f) {
  if (f.size > 5e6) return { erreur: 'Ce fichier est trop gros pour être une sauvegarde de MADINA.' };
  let d;
  try { d = JSON.parse(await f.text()); } catch { return { erreur: "Ce fichier n'est pas une sauvegarde de MADINA (Mon arabe de Médine) : il est illisible." }; }
  const v = L.validerSauvegarde(d, idsConnus());
  if (!v.ok) return { erreur: `Ce fichier ne peut pas être importé : ${v.erreurs.slice(0, 3).join(' ; ')}${v.erreurs.length > 3 ? '…' : ''}. Votre progression n'a pas été modifiée.` };
  return { d, v };
}
async function verifierFichier(ev, msg) {
  const f = ev.target.files[0]; ev.target.value = '';
  if (!f) return;
  const r = await lireSauvegarde(f);
  msg.textContent = r.erreur || `Fichier vérifié : ${resumeSauvegarde(r.v.resume)}. Rien n'a été remplacé.`;
}
async function importer(ev) {
  const f = ev.target.files[0]; ev.target.value = '';
  if (!f) return;
  const r = await lireSauvegarde(f);
  if (r.erreur) return alert(r.erreur);
  if (!(await dialogue(`Remplacer la progression actuelle par celle du fichier : ${resumeSauvegarde(r.v.resume)} ? La progression actuelle est gardée de côté : elle pourra être restaurée depuis Réglages.`, 'Remplacer'))) return;
  const avant = JSON.stringify(etat);
  try { localStorage.setItem(CLE_AVANT_IMPORT, JSON.stringify({ date: L.aujourdhui(), texte: avant })); }
  catch { return alert("Import annulé : la mémoire de l'appareil est pleine, la progression actuelle n'a pas pu être mise de côté. Rien n'a été modifié."); }
  etat = completer(r.d);
  if (!sauver()) { etat = completer(JSON.parse(avant)); return alert("L'import n'a pas pu être enregistré. Votre progression n'a pas été modifiée."); }
  appliquerApparence(); alert('Progression importée.'); location.hash = '#/'; router();
}
// Copie d'avant-import relue sans planter, même si elle est abîmée (elle est alors ignorée).
function lireCopieAvantImport() {
  try {
    const copie = JSON.parse(localStorage.getItem(CLE_AVANT_IMPORT) || 'null');
    return copie && typeof copie.texte === 'string' ? copie : null;
  } catch { return null; }
}
async function restaurerAvantImport() {
  const copie = lireCopieAvantImport();
  if (!copie) return alert("La copie d'avant l'import est illisible : rien n'a été modifié.");
  let d;
  try { d = JSON.parse(copie.texte); } catch { return alert("La copie d'avant l'import est illisible : rien n'a été modifié."); }
  const v = L.validerSauvegarde(d);
  if (!v.ok) return alert(`La copie d'avant l'import ne peut pas être restaurée (${v.erreurs.slice(0, 2).join(' ; ')}) : rien n'a été modifié.`);
  if (!(await dialogue(`Revenir à la progression d'avant l'import du ${fmtDate(copie.date)} ? La progression actuelle sera gardée de côté : vous pourrez revenir en arrière de la même façon.`, 'Revenir'))) return;
  // Échange réversible : la progression actuelle devient la nouvelle copie d'avant-import.
  const avant = etat, texteAvant = JSON.stringify(etat);
  try { localStorage.setItem(CLE_AVANT_IMPORT, JSON.stringify({ date: L.aujourdhui(), texte: texteAvant })); }
  catch { return alert("Retour annulé : la mémoire de l'appareil est pleine, la progression actuelle n'a pas pu être mise de côté. Rien n'a été modifié."); }
  etat = completer(d);
  if (!sauver()) { etat = avant; try { localStorage.setItem(CLE_AVANT_IMPORT, JSON.stringify(copie)); } catch { /* copie d'origine déjà remplacée par l'actuelle, elle-même intacte */ } return alert("Le retour n'a pas pu être enregistré. Rien n'a été modifié."); }
  appliquerApparence(); location.hash = '#/'; router();
}
// Sauvegardes illisibles trouvées au démarrage : on les rend au propriétaire sous forme de fichier, telles quelles.
function exporterIllisible() {
  const copies = lireCopiesIllisibles();
  if (!copies.length) return;
  const derniere = copies.at(-1);
  const contenu = copies.length === 1 ? derniere.texte : JSON.stringify({ copies }, null, 1);
  telecharger(new Blob([contenu], { type: 'application/json' }), `madina-sauvegarde-illisible-${derniere.date || L.aujourdhui()}.json`);
}
function reinitialiser() {
  if (!confirm('Effacer toute votre progression sur cet appareil, y compris les copies de secours ? Cette action est définitive (sauf si vous avez exporté une sauvegarde).')) return;
  // « Tout effacer » efface tout : progression, copie d'avant-import, copies illisibles, cache de rappel.
  localStorage.removeItem(CLE_AVANT_IMPORT);
  localStorage.removeItem(CLE_ILLISIBLE);
  texteAProteger = null; rappelMemo = '';
  if ('caches' in window) caches.delete('madina-rappel').catch(() => {});
  etat = completer(etatVide()); sauver(); appliquerApparence(); location.hash = '#/'; router();
}

function ecranCredits() {
  afficher(h('a', { href: '#/reglages', class: 'lien-retour' }, icone('retour'), 'Réglages'), h('h1', {}, 'Sources et crédits'),
    h('div', { class: 'bandeau' }, "Application indépendante, non affiliée à l'Université islamique de Médine. Les textes et exercices sont originaux."),
    h('p', {}, "Le parcours suit les notions et le vocabulaire des manuels d'arabe de l'Université islamique de Médine (doyennat de la recherche scientifique, 1422 H / 2002). Aucun texte des livres n'est reproduit : explications, exemples, exercices et corrigés ont été rédigés pour cette application."),
    h('h2', {}, 'Auteurs et contributeurs des manuels'),
    h('ul', {},
      h('li', {}, "Dr V. 'Abdur-Raheem (", ar('ف. عبد الرحيم', 'petit'), ") : introductions (Médine, 1414 H) et leçons de grammaire du tome 3, diffusées par Fatwa-Online avec son autorisation."),
      h('li', {}, "'Ali ibn Muhammad Ibrahim Mujahid et Muhammad ibn 'Abd al-Majid Namankani : introduction."),
      h('li', {}, 'Nizar al-Mubayyid : introduction (1408 H).'),
      h('li', {}, "Abou Soulayman Muhammad 'Abd al-'Azim ibn Bikr al-Amriki : mise en page des fichiers des tomes 2 et 3.")),
    h('h2', {}, 'Numérotation'),
    h('p', {}, "Le volume appelé ici « tome 4 » se présente lui-même comme la « troisième partie » de sa série, ou « niveau 4 » dans son sommaire. L'application suit l'ordre de progression : tomes 1 à 4."),
    h('h2', {}, 'Signes utilisés'),
    h('p', {}, h('span', { class: 'de-moi' }, '✎'), " signale des voyelles, un sens ou une réponse qui ne sont pas imprimés dans le livre et ont été ajoutés par nous."),
    h('h2', {}, 'Polices, icônes, sons'),
    h('p', { class: 'doux petit' }, 'Polices : Scheherazade New, Source Serif 4, Noto Naskh Arabic et Inter (licence SIL OFL 1.1). Icônes : Tabler Icons (licence MIT) ; animaux, pierre, chaise, drapeaux et châteaux : dessins originaux. Voix : sons intégrés, synthèse préparée à l’avance avec le modèle VoxCPM2 (licence Apache 2.0), une seule lectrice ; aucune phrase n’est lue, seulement les lettres et les mots ; provisoires tant qu’un arabophone ne les a pas validés.'));
}

// ---------- Navigation ----------
// Menu (MAD-013) : un chemin, Alphabet → Séances → Révision ; le reste en second plan (Album dans Séances ; Lexique, grammaire,
// Mes erreurs dans Révision ; progrès, réglages, sauvegardes, certificats, crédits dans Profil).
const ESPACES = { '': '', semaine: '', alphabet: 'alphabet', parcours: 'parcours', seance: 'parcours', epreuve: 'parcours', album: 'parcours',
  cartes: 'cartes', erreurs: 'cartes', vocabulaire: 'cartes', lexique: 'cartes', grammaire: 'cartes', famille: 'cartes',
  lettres: 'alphabet', profil: 'profil', progres: 'profil', reglages: 'profil', certificat: 'profil', credits: 'profil' };
function router() {
  const [, page, param] = location.hash.split('/');
  lecteur.arreter(); // changer d'écran coupe la lecture en cours
  observateurs.splice(0).forEach((o) => o.disconnect());
  decouv = null; // remis par la séance ou la fiche d'album qui s'ouvre
  // Cinq espaces ; les anciennes adresses restent valables et allument l'espace qui les contient.
  const onglet = ESPACES[page] ?? '';
  const liens = [...document.querySelectorAll('.menu a')];
  liens.forEach((a) => { if (a.dataset.route === onglet) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.querySelector('.menu')?.style.setProperty('--i', Math.max(0, liens.findIndex((a) => a.dataset.route === onglet)));
  document.body.classList.toggle('en-seance', page === 'seance' || page === 'epreuve' || !etat.profil);
  gardeSeance = false; seanceFinie = false; enQuiz = false; palier = 0; ecriture = false; // la séance qui s'ouvre posera sa propre garde ; un quiz quitté ne masque plus la translittération ailleurs
  if (page !== 'seance') { delete document.body.dataset.theme; appliquerMiseAJour(); } // appliquerMiseAJour garde aussi épreuve et cartes
  if (!etat.profil) return ecranBienvenue();
  if (page === 'seance' && index.seances.some((s) => s.id === param)) return lancerSeance(param);
  if (page === 'epreuve' && (index.epreuves || []).some((x) => x.id === param)) return lancerEpreuve(param);
  ({ parcours: ecranParcours, vocabulaire: ecranLexique, profil: ecranProfil, erreurs: ecranErreurs, semaine: ecranSemaine, cartes: ecranCartes, lexique: ecranLexique, album: ecranAlbum, alphabet: ecranAlphabet, lettres: ecranLettres, grammaire: ecranGrammaire, famille: ecranFamille, progres: ecranProgres, certificat: ecranCertificat, reglages: ecranReglages, credits: ecranCredits }[page] || ecranAccueil)(param);
  if (page === 'reglages' && param) setTimeout(() => document.getElementById(param)?.scrollIntoView({ block: 'start' }), 0); // Profil → Sauvegardes
}

async function demarrer() {
  document.querySelectorAll('.menu a[data-icone]').forEach((a) => a.prepend(icone(a.dataset.icone)));
  etat = charger();
  appliquerApparence();
  if (versionFuture) {
    // Sauvegarde d'une version plus récente : rien n'est écrasé ni reparti à zéro ; on explique et on
    // laisse télécharger la copie. La mise à jour de l'application reste cherchée (service worker ci-dessous).
    afficher(h('h1', {}, 'Progression plus récente que cette version'),
      h('p', {}, `Votre progression a été enregistrée par une version plus récente de MADINA (version ${versionFuture}). Cette version-ci ne peut pas la lire, et elle n'y touchera pas : rien n'est effacé.`),
      h('p', {}, "Mettez l'application à jour, puis rouvrez-la : votre progression sera retrouvée. En attendant, vous pouvez télécharger une copie de sauvegarde."),
      h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: exporterIllisible }, icone('telecharger'), 'Télécharger la copie de sauvegarde')));
    enregistrerSW();
    return;
  }
  sombreSysteme?.addEventListener?.('change', appliquerApparence);
  navigator.storage?.persist?.(); // demande au navigateur de ne pas effacer la progression (utile sur iPhone)
  // Clavier ouvert (la zone visible rétrécit) : on cache la barre du bas, qui sinon remonte au-dessus du clavier sur Android.
  window.visualViewport?.addEventListener('resize', () => document.body.classList.toggle('clavier', visualViewport.height < window.innerHeight * 0.75));
  try {
    let d, a, g;
    [index, d, a, g] = await Promise.all(['index', 'mots', 'alphabet', 'grammaire'].map((n) => chargerJson(`content/fr/${n}.json`)));
    grammaire = g.tableaux;
    horsLivre = d.hors_livre || [];
    alphabet = new Map(a.lettres.map((x) => [x.lettre, x]));
    familles = a.familles;
    mots = new Map(d.mots.map((m) => [m.ar, m]));
    horsLivreMots = new Map(horsLivre.map((m) => [m.ar, m])); // mis en carte depuis le Lexique avant d'apparaître dans une séance
    regles = new Map((d.regles || []).map((rg) => [rg.id, rg]));
    phrases = d.phrases || [];
    await chargerSons(); // échec : sonsEnPanne, contrôles « indisponible » avec réessai (MAD-011)
  } catch {
    afficher(h('h1', {}, 'Le contenu ne peut pas être chargé'),
      h('p', {}, 'Vérifiez votre connexion pour la toute première ouverture, puis réessayez. Votre progression n’est pas touchée.'),
      h('div', { class: 'actions' }, h('button', { class: 'principal large', onclick: () => location.reload() }, 'Réessayer')));
    return;
  }
  window.addEventListener('online', () => { if (sonsEnPanne) chargerSons(); }); // sons non chargés (première ouverture hors ligne) : repris au retour du réseau
  window.addEventListener('hashchange', router);
  router();
  // Minuit passé, appli ouverte (V32) : les écrans qui montrent « aujourd'hui » sont recalculés (nouvelle date locale, nouveaux plafonds).
  // Une séance ou une révision en cours n'est pas interrompue : chaque réponse lit déjà la date du moment.
  let jourAffiche = L.aujourdhui();
  const nouveauJour = () => {
    const j = L.aujourdhui();
    if (j === jourAffiche) return;
    jourAffiche = j;
    rafraichirSiPassif();
  };
  setInterval(nouveauJour, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) nouveauJour(); });
  enregistrerSW();
}
function enregistrerSW() {
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  const surveiller = (worker) => worker?.addEventListener('statechange', () => {
    if (worker.state === 'redundant') signalerHorsLigneIncomplet(); // installation échouée (précache incomplet)
    appliquerMiseAJour();
  });
  navigator.serviceWorker.register('sw.js').then((reg) => {
    inscription = reg;
    surveiller(reg.installing);
    reg.addEventListener('updatefound', () => surveiller(reg.installing));
    appliquerMiseAJour();
  }).catch(() => signalerHorsLigneIncomplet());
  // La nouvelle version a pris la main : on recharge, hors activité seulement.
  // Seule la toute première prise de contrôle est ignorée (la page est déjà la bonne) ; une mise à jour
  // appliquée plus tard dans la même session recharge bien, même si la session a commencé sans contrôleur.
  let premierControle = !navigator.serviceWorker.controller, recharge = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (premierControle) { premierControle = false; return; }
    if (!recharge && navigator.serviceWorker.controller && !enActivite()) { recharge = true; location.reload(); }
  });
}
// Mise à jour hors ligne : une version téléchargée attend la sortie de la séance pour s'appliquer.
let inscription = null;
// Jamais de mise à jour ni de rechargement pendant une séance, une épreuve ou une révision de cartes.
const enActivite = () => ['#/seance', '#/epreuve', '#/cartes'].some((p) => location.hash.startsWith(p));
function appliquerMiseAJour() {
  if (inscription?.waiting && navigator.serviceWorker.controller && !enActivite()) inscription.waiting.postMessage('appliquer');
}
// Échec d'installation hors ligne (précache tout-ou-rien : un fichier manquant ou un quota dépassé) :
// dit à l'utilisateur, avec réessai, au lieu d'un silence qui laisse croire au hors-ligne.
// Montré à l'Accueil, comme les autres messages (messageAccueil) ; dit une fois par ouverture.
let horsLigneSignale = false, horsLigneIncomplet = false;
function signalerHorsLigneIncomplet() {
  if (horsLigneSignale) return;
  horsLigneSignale = horsLigneIncomplet = true;
  rafraichirSiPassif();
}
demarrer();
