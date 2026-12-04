import * as L from './logic.js';

const CLE = 'mam_v1';
const DEFAUTS = {
  translit: true, arabeDabord: true, minParJour: 30, joursParSemaine: 5,
  depart: L.aujourdhui(), nouveauxMax: 10, revisionsMax: 60,
};
let etat, index, mots, voixArabe = null;
const vue = document.getElementById('vue');

// ---------- Données enregistrées sur l'appareil ----------
function etatVide() {
  return { version: 1, reglages: { ...DEFAUTS }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, dernierExport: null };
}
function charger() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE));
    if (brut && brut.version === 1) return { ...etatVide(), ...brut, reglages: { ...DEFAUTS, ...brut.reglages } };
  } catch { /* données illisibles : on repart à neuf, sans écraser tant qu'on n'a rien enregistré */ }
  return etatVide();
}
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); }
  catch { alert("Impossible d'enregistrer la progression sur cet appareil (mémoire pleine ou navigation privée). Pensez à exporter votre sauvegarde."); }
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
function afficher(...enfants) { vue.replaceChildren(...enfants.filter((e) => e != null && e !== false)); vue.focus({ preventScroll: true }); window.scrollTo(0, 0); }
const R = () => etat.reglages;

// Texte français pouvant contenir de l'arabe : chaque passage arabe est isolé et affiché en police arabe.
function mixte(texte) {
  return texte.split(/([؀-ۿ][؀-ۿ\sً-ْٰ،؟]*)/).filter(Boolean)
    .flatMap((p) => (/[\u0621-\u064A]/.test(p) ? [ar(p.trim(), 'petit'), /\s$/.test(p) ? ' ' : ''] : [p]));
}

// ---------- Voix de l'appareil ----------
function chercherVoix() {
  if (!('speechSynthesis' in window)) return;
  voixArabe = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('ar')) || null;
  document.body.classList.toggle('sans-voix', !voixArabe);
}
function parler(texte) {
  if (!voixArabe) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texte);
  u.voice = voixArabe; u.lang = voixArabe.lang; u.rate = 0.8;
  speechSynthesis.speak(u);
}
const boutonSon = (texte) => h('button', { class: 'son', type: 'button', 'aria-label': 'Écouter', title: 'Écouter', onclick: () => parler(texte) }, '🔊');

// ---------- Affichage d'un mot (ordre arabe / traduction selon le réglage) ----------
function marqueDeMoi(m) {
  return m.de_moi ? h('span', { class: 'de-moi', title: 'Voyelles ajoutées par nous : non imprimées dans le livre' }, '✎') : null;
}
function blocMot(m, extra = null) {
  const arabe = h('div', {}, ar(m.ar, 'grand'), marqueDeMoi(m));
  const tr = R().translit && m.cat !== 'lettre' ? h('div', { class: 'translit' }, L.translitterer(m.ar)) : null;
  const fr = h('div', { class: 'fr' }, m.fr);
  const textes = h('div', { class: 'pile' }, ...(R().arabeDabord ? [arabe, tr, fr] : [fr, arabe, tr]));
  return h('div', { class: `mot ${m.img ? '' : 'sans-image'}` },
    m.img ? h('div', { class: 'img', 'aria-hidden': 'true' }, m.img) : null, textes,
    h('div', { class: 'ligne' }, boutonSon(m.ar), extra));
}
function blocPhrase(texteAr, texteFr, img) {
  const a = h('div', {}, ar(texteAr), ' ', boutonSon(texteAr));
  const tr = R().translit ? h('div', { class: 'translit' }, L.translitterer(texteAr)) : null;
  const f = h('div', { class: 'fr doux' }, texteFr);
  return h('div', { class: 'bloc' }, img ? h('div', { class: 'img', 'aria-hidden': 'true' }, img) : null,
    ...(R().arabeDabord ? [a, tr, f] : [f, a, tr]));
}

const POSITIONS = ['seule', 'au début', 'au milieu', 'à la fin'];
function blocFormes(b) {
  return h('div', { class: 'bloc' },
    h('div', { class: 'ligne' }, ar(b.formes[0], 'grand'), boutonSon(b.formes[0]), h('div', { style: 'flex:1;min-width:0' }, h('strong', {}, b.nom), h('div', { class: 'doux petit' }, b.fr))),
    h('div', { class: 'formes', dir: 'rtl' }, b.formes.map((f, i) => h('div', {}, ar(f), h('div', { class: 'doux petit', dir: 'ltr' }, POSITIONS[i])))));
}

// ---------- Cartes ----------
function noterCarte(motAr, juste) {
  const c = etat.cartes[motAr];
  if (c) etat.cartes[motAr] = L.reviser(c, juste, L.aujourdhui());
  if (!juste) etat.erreurs[motAr] = (etat.erreurs[motAr] || 0) + 1;
}
function introduireNouveaux() {
  const date = L.aujourdhui();
  const plafond = L.plafondNouveaux(R().nouveauxMax, R().minParJour);
  let deja = etat.introduits[date] || 0, n = 0;
  while (deja < plafond && etat.enAttente.length) {
    const m = etat.enAttente.shift();
    if (!etat.cartes[m]) { etat.cartes[m] = L.nouvelleCarte(date); deja++; n++; }
  }
  etat.introduits = { [date]: deja };
  return n;
}
// Révision : une carte ratée revient une fois en fin de liste.
function revision(liste, fin) {
  const file = [...liste], deuxieme = new Set();
  let i = 0;
  const suivante = () => {
    if (i >= file.length) return fin();
    const motAr = file[i++], m = mots.get(motAr) || { ar: motAr, fr: '' };
    const sens = L.sensCarte(etat.cartes[motAr] || { box: 1 });
    const question = sens === 'ar-fr' ? h('div', {}, ar(m.ar, 'grand'), ' ', boutonSon(m.ar)) : h('div', { class: 'fr', style: 'font-size:1.4rem' }, m.fr);
    const zone = h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: montrer }, 'Voir la réponse'));
    afficher(
      h('p', { class: 'doux centre' }, `Carte ${i} sur ${file.length}`),
      h('div', { class: 'bloc carte-revision' }, m.img ? h('div', { class: 'img' }, m.img) : null, question,
        h('p', { class: 'doux petit' }, m.cat === 'lettre' ? (sens === 'ar-fr' ? 'Quelle est cette lettre ? Quel son fait-elle ?' : 'Quelle lettre fait ce son ?')
          : sens === 'ar-fr' ? 'Que veut dire ce mot ?' : 'Comment dit-on cela en arabe ?')),
      zone);
    function montrer() {
      zone.replaceWith(
        blocMot(m),
        h('div', { class: 'actions' },
          h('button', { onclick: () => noter(false) }, 'À revoir'),
          h('button', { class: 'principal', onclick: () => noter(true) }, 'Je savais')));
    }
    function noter(juste) {
      if (!deuxieme.has(motAr)) noterCarte(motAr, juste);
      if (!juste && !deuxieme.has(motAr)) { deuxieme.add(motAr); file.push(motAr); }
      sauver(); suivante();
    }
  };
  suivante();
}

// ---------- Exercices : 7 formes ----------
// Chaque rendu appelle fini(juste) une fois la réponse donnée et le corrigé lu.
function retour(juste, corrige, fini) {
  const bouton = h('button', { class: 'principal large', onclick: () => fini(juste) }, 'Continuer');
  const b = h('div', { class: `retour ${juste ? 'juste' : 'faux'}`, role: 'status' },
    h('strong', {}, juste ? 'Juste ✓' : 'Pas tout à fait'),
    corrige ? h('div', { class: 'corrige' }, ...mixte(corrige)) : null);
  setTimeout(() => bouton.focus(), 0);
  return [b, h('div', { class: 'actions' }, bouton)];
}
function enonce(item) {
  return h('div', { class: 'centre' },
    item.img ? h('div', { class: 'img', 'aria-hidden': 'true' }, item.img) : null,
    item.indice ? h('div', { class: 'doux petit' }, ...mixte(item.indice)) : null,
    item.ar ? h('div', {}, ar(item.ar, 'grand'), item.forme === 'completer' ? null : boutonSon(item.ar)) : null,
    item.ar && R().translit && item.forme !== 'completer' ? h('div', { class: 'translit' }, L.translitterer(item.ar)) : null);
}
function exChoix(item, fini, zone) {
  const images = item.forme === 'ecoute';
  const ordre = melanger(item.choix.map((c, i) => i));
  const boutons = ordre.map((i) => {
    const c = item.choix[i], estAr = /[ء-ي]/.test(c);
    return h('button', { class: estAr ? 'ar' : '', lang: estAr ? 'ar' : null, onclick: () => choisir(i) }, c);
  });
  const ecoute = images ? h('div', { class: 'centre' },
    voixArabe ? h('button', { class: 'principal', onclick: () => parler(item.audio) }, '🔊 Écouter')
      : h('div', {}, h('p', { class: 'doux petit' }, "Pas de voix arabe sur cet appareil : lisez la phrase."), ar(item.audio, 'grand'))) : null;
  if (ecoute) zone.append(ecoute);
  zone.append(h('div', { class: `choix ${images ? 'images' : ''}` }, boutons));
  if (images && voixArabe) setTimeout(() => parler(item.audio), 300);
  function choisir(i) {
    const juste = i === item.rep;
    boutons.forEach((b, k) => { b.disabled = true; if (ordre[k] === item.rep) b.classList.add('juste'); else if (ordre[k] === i) b.classList.add('faux'); });
    zone.append(...retour(juste, item.corrige, fini));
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
    gauche.forEach((b) => b.classList.toggle('choisi', b.idx === i));
  }
  function clicD(i, bouton) {
    if (choisiG === null) return;
    if (i === choisiG) {
      const bg = gauche.find((b) => b.idx === i);
      [bg, bouton].forEach((b) => { b.classList.remove('choisi'); b.classList.add('relie'); b.disabled = true; });
      choisiG = null;
      if (--restant === 0) zone.append(...retour(erreurs === 0, item.corrige + (erreurs ? ` (${erreurs} erreur${erreurs > 1 ? 's' : ''} en chemin)` : ''), fini));
    } else {
      erreurs++;
      bouton.classList.add('faux'); setTimeout(() => bouton.classList.remove('faux'), 600);
    }
  }
}
function exOrdre(item, fini, zone) {
  const choisis = [];
  const reponse = h('div', { class: 'reponse', 'aria-label': 'Votre phrase' });
  const tuiles = melanger(item.mots.map((m, i) => ({ m, i }))).map((x) =>
    h('button', { class: 'ar', lang: 'ar', onclick: (ev) => prendre(x, ev.currentTarget) }, x.m));
  const verifier = h('button', { class: 'principal large', disabled: true, onclick: valider }, 'Vérifier');
  zone.append(h('p', { class: 'fr' }, `« ${item.fr} »`), reponse, h('div', { class: 'tuiles' }, tuiles), h('div', { class: 'actions' }, verifier));
  function prendre(x, tuile) {
    tuile.disabled = true; choisis.push(x.m);
    const b = h('button', { class: 'ar', lang: 'ar', onclick: () => { b.remove(); tuile.disabled = false; choisis.splice(choisis.indexOf(x.m), 1); verifier.disabled = true; } }, x.m);
    reponse.append(b);
    verifier.disabled = choisis.length !== item.mots.length;
  }
  function valider() {
    const juste = choisis.join(' ') === item.mots.join(' ');
    [...tuiles, ...reponse.children, verifier].forEach((b) => { b.disabled = true; });
    zone.append(...retour(juste, item.corrige, fini));
  }
}
function exLibre(item, fini, zone) {
  const voir = h('button', { class: 'principal large', onclick: montrer }, 'Voir le corrigé');
  zone.append(...[h('p', { class: 'fr' }, `« ${item.fr} »`),
    item.audio && voixArabe ? h('div', { class: 'centre' }, h('button', { class: 'principal', onclick: () => parler(item.audio) }, '🔊 Écouter')) : null,
    h('label', { for: 'libre' }, 'Votre réponse (facultatif : vous pouvez écrire sur papier)'),
    h('textarea', { id: 'libre', rows: 2, lang: 'ar', dir: 'rtl' }), h('div', { class: 'actions' }, voir)].filter(Boolean));
  function montrer() {
    voir.remove();
    zone.append(h('div', { class: 'bloc accent' }, h('div', { class: 'doux petit' }, 'Corrigé modèle'), ar(item.modele, 'grand'), ' ', boutonSon(item.modele),
      R().translit ? h('div', { class: 'translit' }, L.translitterer(item.modele)) : null),
    h('p', {}, 'Comparez avec votre réponse :'),
    h('div', { class: 'actions' }, h('button', { onclick: () => fini(false) }, 'À revoir'), h('button', { class: 'principal', onclick: () => fini(true) }, 'Juste')));
  }
}
const RENDUS = { qcm: exChoix, completer: exChoix, ecoute: exChoix, vf: exVraiFaux, relier: exRelier, ordre: exOrdre, libre: exLibre };

function suiteItems(items, entete, fin) {
  // items : [{ forme, consigne, ...item }]
  const resultats = [];
  let i = 0;
  const suivant = () => {
    if (i >= items.length) return fin(resultats);
    const item = items[i];
    const zone = h('div', {});
    afficher(entete(i, items.length), h('h2', {}, ...mixte(item.consigne)), enonce(item), zone);
    RENDUS[item.forme](item, (juste) => {
      resultats.push({ juste, mot: item.mot });
      // Seules les révisions de cartes font monter un mot ; une erreur d'exercice le renvoie en boîte 1.
      if (item.mot && !juste) noterCarte(item.mot, false);
      sauver(); i++; suivant();
    }, zone);
  };
  suivant();
}

// ---------- Séance : cartes → contenu du jour → exercices → mini-quiz → bilan ----------
const ETAPES = ['Cartes', 'Contenu du jour', 'Exercices', 'Mini-quiz', 'Bilan'];
function barreEtapes(n, sousTitre) {
  return [h('div', { class: 'etapes', 'aria-hidden': 'true' }, ETAPES.map((_, k) => h('span', { class: k <= n ? 'fait' : '' }))),
    h('p', { class: 'doux petit' }, `Étape ${n + 1} sur 5 : ${ETAPES[n]}${sousTitre ? ' · ' + sousTitre : ''}`)];
}
async function lancerSeance(id) {
  const s = await (await fetch(`content/fr/seances/${id}.json`)).json();
  const dues = L.cartesDues(etat.cartes, L.aujourdhui(), R().revisionsMax);
  const etape1 = () => {
    if (!dues.length) return etape2();
    afficher(...barreEtapes(0), h('h1', {}, 'Révision des cartes'), h('p', {}, `${dues.length} carte${dues.length > 1 ? 's' : ''} à revoir aujourd'hui.`),
      h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: () => revision(dues, etape2) }, 'Commencer')));
  };
  const etape2 = () => {
    const blocs = s.contenu.map((b) => b.t === 'titre' ? h('h2', {}, ...mixte(b.fr))
      : b.t === 'exemple' ? blocPhrase(b.ar, b.fr, b.img) : b.t === 'formes' ? blocFormes(b) : h('p', {}, ...mixte(b.fr)));
    afficher(...barreEtapes(1), h('h1', {}, ar(s.titre_ar), h('br'), s.titre_fr),
      s.mots.length ? h('h2', {}, s.type === 'ecriture' ? 'Les lettres et les mots nouveaux' : 'Les mots nouveaux') : null,
      s.mots.length ? h('div', { class: 'bloc' }, s.mots.map((m) => blocMot(mots.get(m.ar) || m))) : null,
      h('h2', {}, 'La leçon'), ...blocs,
      h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: etape3 }, 'Passer aux exercices')));
  };
  const etape3 = () => {
    const items = s.exercices.flatMap((e) => e.items.map((it) => ({ forme: e.forme, consigne: e.consigne, ...it })));
    suiteItems(items, (i, n) => h('div', {}, ...barreEtapes(2, `${i + 1} / ${n}`)), () => {
      afficher(...barreEtapes(2), h('h1', {}, 'Exercices terminés'), h('p', {}, 'Place au mini-quiz : il compte pour valider la séance (80 % de bonnes réponses).'),
        h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: etape4 }, 'Commencer le quiz')));
    });
  };
  const etape4 = () => suiteItems(s.quiz, (i, n) => h('div', {}, ...barreEtapes(3, `${i + 1} / ${n}`)), etape5);
  const etape5 = (res) => {
    const date = L.aujourdhui();
    const { pct, valide } = L.score(res.filter((r) => r.juste).length, res.length);
    const ancienne = etat.seances[s.id];
    etat.seances[s.id] = { date, pct: Math.max(pct, ancienne?.pct ?? 0), fois: (ancienne?.fois ?? 0) + 1 };
    if (!etat.jours.includes(date)) etat.jours.push(date);
    for (const m of s.mots) {
      const w = mots.get(m.ar);
      if (w?.essentiel && !etat.cartes[m.ar] && !etat.enAttente.includes(m.ar)) etat.enAttente.push(m.ar);
    }
    const nouveaux = introduireNouveaux();
    sauver();
    afficher(...barreEtapes(4), h('h1', {}, 'Bilan de la séance'),
      h('div', { class: `bloc ${valide ? 'accent' : ''} centre` }, h('strong', { style: 'font-size:2rem' }, `${pct} %`),
        h('p', {}, valide ? 'Séance validée.' : 'Séance terminée. Les points ratés reviendront dans vos révisions ; vous pourrez la refaire plus tard.')),
      h('p', {}, nouveaux ? `${nouveaux} nouvelle${nouveaux > 1 ? 's' : ''} carte${nouveaux > 1 ? 's' : ''} ajoutée${nouveaux > 1 ? 's' : ''} à vos révisions (première révision demain).` : 'Aucune nouvelle carte aujourd\'hui (plafond du jour atteint).'),
      etat.enAttente.length ? h('p', { class: 'doux petit' }, `${etat.enAttente.length} mot${etat.enAttente.length > 1 ? 's' : ''} en attente : ils entreront dans les cartes lors des prochaines séances.`) : null,
      h('div', { class: 'actions' }, h('a', { class: 'bouton principal', href: '#/' }, "Retour à l'accueil")));
  };
  etape1();
}

// ---------- Écrans ----------
const fmtDate = (d) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function ecranAccueil() {
  const prochaine = index.seances.find((s) => !etat.seances[s.id]);
  const dues = L.cartesDues(etat.cartes, L.aujourdhui(), 9999).length;
  const nbFaites = Object.keys(etat.seances).length;
  const fin = L.dateFin(index.total - nbFaites, R().minParJour, R().joursParSemaine, L.aujourdhui() > R().depart ? L.aujourdhui() : R().depart);
  const rappel = nbFaites && (!etat.dernierExport || L.ecartJours(etat.dernierExport, L.aujourdhui()) >= 7);
  afficher(
    rappel ? h('div', { class: 'bandeau' }, 'Pensez à sauvegarder votre progression (Réglages → Exporter). ', h('a', { href: '#/reglages' }, 'Y aller')) : null,
    h('h1', {}, 'Bonjour'),
    prochaine
      ? h('div', { class: 'bloc accent' }, h('div', { class: 'doux petit' }, `Prochaine séance · n° ${prochaine.n} sur ${index.total} · ${prochaine.type}`),
        h('h2', { style: 'margin-top:.3rem' }, ar(prochaine.titre_ar), h('br'), prochaine.titre_fr),
        h('a', { class: 'bouton principal large centre', href: `#/seance/${prochaine.id}` }, 'Commencer la séance'))
      : h('div', { class: 'bloc' }, h('p', {}, 'Vous avez terminé toutes les séances disponibles pour le moment. Les suivantes arrivent bientôt.'),
        h('p', {}, 'En attendant, révisez vos cartes ou refaites une séance depuis la page Progrès.')),
    h('div', { class: 'chiffres' },
      h('div', { class: 'chiffre' }, h('strong', {}, String(dues)), 'cartes à revoir'),
      h('div', { class: 'chiffre' }, h('strong', {}, String(L.serie(etat.jours, L.aujourdhui(), R().joursParSemaine))), "jours d'étude d'affilée"),
      h('div', { class: 'chiffre' }, h('strong', {}, `${nbFaites} / ${index.total}`), 'séances faites'),
      h('div', { class: 'chiffre' }, h('strong', { style: 'font-size:1.1rem' }, fmtDate(fin)), 'fin prévue')),
    dues ? h('div', { class: 'actions' }, h('a', { class: 'bouton', href: '#/cartes' }, 'Réviser mes cartes maintenant')) : null);
}

function ecranCartes() {
  const dues = L.cartesDues(etat.cartes, L.aujourdhui(), R().revisionsMax);
  if (!dues.length) {
    const total = Object.keys(etat.cartes).length;
    return afficher(h('h1', {}, 'Cartes'), h('p', {}, total ? "Aucune carte à revoir aujourd'hui. Revenez demain !" : 'Vos premières cartes apparaîtront après votre première séance.'));
  }
  afficher(h('h1', {}, 'Cartes'), h('p', {}, `${dues.length} carte${dues.length > 1 ? 's' : ''} à revoir.`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: () => revision(dues, () => {
      if (!etat.jours.includes(L.aujourdhui())) { etat.jours.push(L.aujourdhui()); sauver(); }
      afficher(h('h1', {}, 'Révision terminée'), h('p', {}, 'Bravo. Les cartes reviendront au bon moment.'), h('a', { class: 'bouton principal', href: '#/' }, "Retour à l'accueil"));
    }) }, 'Commencer')));
}

function etatMot(a) {
  const c = etat.cartes[a];
  if (c) return c.box >= L.ACQUIS ? 'acquis' : `en cours (boîte ${c.box})`;
  return etat.enAttente.includes(a) ? 'en attente' : 'pas en carte';
}
function ecranLexique() {
  const champ = h('input', { type: 'search', placeholder: 'Chercher un mot (français, arabe ou translittération)', 'aria-label': 'Chercher un mot' });
  const liste = h('div', { class: 'bloc' });
  const remplir = () => {
    const q = champ.value.trim().toLowerCase();
    const tous = [...mots.values()].filter((m) => !q || m.fr.toLowerCase().includes(q) || m.ar.includes(q) || L.translitterer(m.ar).toLowerCase().includes(q));
    liste.replaceChildren(...(tous.length ? tous.map((m) => {
      const statut = etatMot(m.ar);
      const ajout = statut === 'pas en carte'
        ? h('button', { class: 'petit', onclick: () => { etat.cartes[m.ar] = L.nouvelleCarte(L.aujourdhui()); sauver(); remplir(); } }, '+ carte')
        : h('span', { class: 'doux petit' }, statut);
      return blocMot(m, ajout);
    }) : [h('p', { class: 'doux' }, 'Aucun mot trouvé.')]));
  };
  champ.addEventListener('input', remplir);
  afficher(h('h1', {}, 'Lexique'), h('p', { class: 'doux petit' }, `${mots.size} mots des séances disponibles. « + carte » ajoute un mot à vos révisions.`), champ, liste);
  remplir();
}

function barre(fait, total) {
  return h('div', { class: 'barre', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': fait }, h('span', { style: `width:${total ? (100 * fait) / total : 0}%` }));
}
const NOMS_MODULES = { A: 'A · Alphabet et écriture', B: 'B · Tome 1', C: 'C · Tome 2', D: 'D · Tome 3', E: 'E · Tome 4', R: 'R · Révisions et tests' };
const NOMS_TYPES = { ecriture: 'Écriture et orthographe', grammaire: 'Grammaire', lecture: 'Lecture', expression: 'Expression', revision: 'Révisions et tests' };
function ecranProgres() {
  const parModule = {}, parType = {};
  for (const s of index.seances) if (etat.seances[s.id]) { parModule[s.module] = (parModule[s.module] || 0) + 1; parType[s.type] = (parType[s.type] || 0) + 1; }
  const cartes = Object.values(etat.cartes);
  const acquis = cartes.filter((c) => c.box >= L.ACQUIS).length;
  const faibles = Object.entries(etat.erreurs).sort((a, b) => b[1] - a[1]).slice(0, 8);
  afficher(h('h1', {}, 'Progrès'),
    h('h2', {}, 'Par tome'), ...Object.entries(index.modules).map(([m, t]) => h('div', { class: 'pile', style: 'margin:.6rem 0' }, h('div', { class: 'ligne petit' }, NOMS_MODULES[m], h('span', { class: 'doux' }, `${parModule[m] || 0} / ${t}`)), barre(parModule[m] || 0, t))),
    h('h2', {}, 'Par type de cours'), ...Object.entries(index.totaux_types).map(([k, t]) => h('div', { class: 'pile', style: 'margin:.6rem 0' }, h('div', { class: 'ligne petit' }, NOMS_TYPES[k], h('span', { class: 'doux' }, `${parType[k] || 0} / ${t}`)), barre(parType[k] || 0, t))),
    h('h2', {}, 'Mots'),
    h('div', { class: 'chiffres' },
      h('div', { class: 'chiffre' }, h('strong', {}, String(etat.enAttente.length)), 'en attente'),
      h('div', { class: 'chiffre' }, h('strong', {}, String(cartes.length - acquis)), 'en cours'),
      h('div', { class: 'chiffre' }, h('strong', {}, String(acquis)), 'acquis'),
      h('div', { class: 'chiffre' }, h('strong', {}, String(etat.jours.length)), "jours d'étude")),
    h('h2', {}, 'Points faibles'),
    faibles.length ? h('div', { class: 'bloc' }, faibles.map(([a, n]) => blocMot(mots.get(a) || { ar: a, fr: '' }, h('span', { class: 'doux petit' }, `${n} erreur${n > 1 ? 's' : ''}`))))
      : h('p', { class: 'doux' }, 'Rien à signaler pour le moment.'),
    h('h2', {}, 'Séances'),
    h('div', { class: 'bloc' }, index.seances.map((s) => {
      const r = etat.seances[s.id];
      return h('div', { class: 'ligne', style: 'justify-content:space-between;padding:.4rem 0' },
        h('span', {}, `n° ${s.n} · `, ar(s.titre_ar, 'petit')),
        h('span', { class: 'ligne' }, r ? h('span', { class: 'doux petit' }, `${r.pct} %`) : null, h('a', { href: `#/seance/${s.id}` }, r ? 'Refaire' : 'Faire')));
    })));
}

function ecranReglages() {
  const changer = (cle, valeur) => { etat.reglages[cle] = valeur; sauver(); };
  const caseACocher = (cle, texte) => h('div', { class: 'reglage' }, h('label', { for: cle }, texte),
    h('input', { type: 'checkbox', id: cle, checked: R()[cle], onchange: (e) => changer(cle, e.target.checked) }));
  const liste = (cle, texte, options) => h('div', { class: 'reglage' }, h('label', { for: cle }, texte),
    h('select', { id: cle, onchange: (e) => changer(cle, Number(e.target.value)) },
      options.map(([v, t]) => h('option', { value: v, selected: R()[cle] === v }, t))));
  const fichier = h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none', onchange: importer });
  afficher(h('h1', {}, 'Réglages'),
    h('h2', {}, 'Affichage'),
    caseACocher('translit', 'Afficher la translittération'),
    h('div', { class: 'reglage' }, h('label', { for: 'ordre' }, 'Afficher en premier'),
      h('select', { id: 'ordre', onchange: (e) => changer('arabeDabord', e.target.value === 'ar') },
        h('option', { value: 'ar', selected: R().arabeDabord }, "l'arabe"), h('option', { value: 'fr', selected: !R().arabeDabord }, 'la traduction'))),
    h('div', { class: 'reglage' }, h('span', {}, 'Voix arabe de l’appareil'),
      voixArabe ? h('button', { onclick: () => parler('هَٰذَا كِتابٌ.') }, '🔊 Tester') : h('span', { class: 'doux petit' }, 'non disponible')),
    h('h2', {}, 'Rythme'),
    liste('minParJour', 'Minutes par jour', [[15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '60 min']]),
    liste('joursParSemaine', 'Jours par semaine', [1, 2, 3, 4, 5, 6, 7].map((n) => [n, `${n} jour${n > 1 ? 's' : ''}`])),
    h('div', { class: 'reglage' }, h('label', { for: 'depart' }, 'Date de départ'),
      h('input', { type: 'date', id: 'depart', value: R().depart, onchange: (e) => e.target.value && changer('depart', e.target.value) })),
    h('h2', {}, 'Cartes'),
    liste('nouveauxMax', 'Mots nouveaux par tranche de 30 min', [[5, '5'], [10, '10'], [15, '15'], [20, '20']]),
    liste('revisionsMax', 'Révisions au maximum par jour', [[30, '30'], [60, '60'], [100, '100'], [200, '200']]),
    h('h2', {}, 'Sauvegarde'),
    h('p', { class: 'doux petit' }, "Votre progression est enregistrée uniquement sur cet appareil. Exportez-la régulièrement : le fichier permet de la retrouver sur un autre appareil, ou après avoir vidé le navigateur."),
    h('div', { class: 'actions' }, h('button', { class: 'principal', onclick: exporter }, 'Exporter ma progression'), h('button', { onclick: () => fichier.click() }, 'Importer')), fichier,
    etat.dernierExport ? h('p', { class: 'doux petit' }, `Dernier export : ${fmtDate(etat.dernierExport)}`) : null,
    h('h2', {}, 'À propos'),
    h('p', {}, h('a', { href: '#/credits' }, 'Sources et crédits')),
    h('div', { class: 'actions' }, h('button', { onclick: reinitialiser }, 'Tout effacer et recommencer')));
}
function exporter() {
  etat.dernierExport = L.aujourdhui(); sauver();
  const lien = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(etat, null, 1)], { type: 'application/json' })), download: `mon-arabe-de-medine-${L.aujourdhui()}.json` });
  document.body.append(lien); lien.click(); lien.remove();
  ecranReglages();
}
async function importer(ev) {
  const f = ev.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.version !== 1 || typeof d.cartes !== 'object' || typeof d.seances !== 'object') throw new Error('format');
    if (!confirm('Remplacer la progression actuelle par celle du fichier ?')) return;
    etat = { ...etatVide(), ...d, reglages: { ...DEFAUTS, ...d.reglages } };
    sauver(); alert('Progression importée.'); location.hash = '#/';
  } catch { alert("Ce fichier n'est pas une sauvegarde de « Mon arabe de Médine »."); }
}
function reinitialiser() {
  if (!confirm('Effacer toute votre progression sur cet appareil ? Cette action est définitive (sauf si vous avez exporté une sauvegarde).')) return;
  etat = etatVide(); sauver(); location.hash = '#/';
}

function ecranCredits() {
  afficher(h('h1', {}, 'Sources et crédits'),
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
    h('p', { class: 'doux petit' }, 'Images : émojis du système de votre appareil. Voix : synthèse vocale de votre appareil.'));
}

// ---------- Navigation ----------
function router() {
  const [, page, param] = location.hash.split('/');
  document.querySelectorAll('.menu a').forEach((a) => { if (a.dataset.route === (page || '')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (page === 'seance' && index.seances.some((s) => s.id === param)) return lancerSeance(param);
  ({ cartes: ecranCartes, lexique: ecranLexique, progres: ecranProgres, reglages: ecranReglages, credits: ecranCredits }[page] || ecranAccueil)();
}

async function demarrer() {
  etat = charger();
  try {
    [index, mots] = await Promise.all([
      fetch('content/fr/index.json').then((r) => r.json()),
      fetch('content/fr/mots.json').then((r) => r.json()).then((d) => new Map(d.mots.map((m) => [m.ar, m]))),
    ]);
  } catch {
    afficher(h('p', {}, 'Le contenu ne peut pas être chargé. Vérifiez votre connexion pour la toute première ouverture.'));
    return;
  }
  chercherVoix();
  if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', chercherVoix);
  window.addEventListener('hashchange', router);
  router();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
demarrer();
