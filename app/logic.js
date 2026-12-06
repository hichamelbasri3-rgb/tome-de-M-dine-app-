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
export function boiteApres(carte, note) {
  if (note === true) note = 2;
  if (!note) return 1;
  const pas = note === 1 ? 0 : note === 3 && carte.box > 1 ? 2 : 1;
  return Math.min(6, carte.box + pas);
}
// Délai en jours avant la prochaine révision (boîte 6 : 90 jours, à chaque fois).
export function delaiApres(carte, note) {
  return INTERVALLES[boiteApres(carte, note) - 1];
}
export function reviser(carte, note, date) {
  if (note === true) note = 2;
  const box = boiteApres(carte, note), d = delaiApres(carte, note);
  const juste = !!note;
  return { ...carte, box, due: ajouterJours(date, d), ok: carte.ok + (juste ? 1 : 0), ko: carte.ko + (juste ? 0 : 1), diff: note === 1 || undefined };
}
// cartes : objet { motArabe: carte } ; renvoie les mots dus : boîte la plus basse d'abord (les erreurs récentes), puis les plus en retard.
export function cartesDues(cartes, date, max) {
  return Object.entries(cartes)
    .filter(([, c]) => c.due && c.due <= date)
    .sort((a, b) => a[1].box - b[1].box || (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .slice(0, max)
    .map(([ar]) => ar);
}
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
export function score(justes, total) {
  const pct = total ? Math.round((100 * justes) / total) : 0;
  return { pct, valide: pct >= SEUIL_VALIDATION };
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
  if (n <= 0 || !jours.length || cap <= 0) return plan;
  let pos = 0, date = depuis;
  while (pos < n - 1e-9) {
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
  return restantes > 0 ? planifier(restantes, jours, depuis, minParJour).at(-1).date : depuis;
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

// ---- Correction d'une réponse écrite (dictée, traduction) : lettre par lettre, sans tenir compte des voyelles ----
// Rend le modèle découpé en morceaux ; ok = false pour chaque lettre attendue absente de la réponse
// (plus longue sous-suite commune). juste = mêmes lettres, dans le même ordre.
// ى/ي comptent pareil ; ة/ه aussi, mais la réponse est alors « presque juste » (orthographe à revoir)
const normal = (c) => ({ 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ى': 'ي', 'ة': 'ه' }[c] || c);
export function comparerLettres(attendu, saisi) {
  const g = groupes(attendu).map((x) => ({ t: x.l + x.s, lettre: LETTRE_AR.test(x.l), ok: true }));
  const idx = g.map((x, i) => (x.lettre ? i : -1)).filter((i) => i >= 0);
  const brutA = idx.map((i) => g[i].t[0]), brutB = [...saisi.replace(/[\u064B-\u065F\u0670\u0640]/g, '')].filter((c) => LETTRE_AR.test(c));
  const a = brutA.map(normal), b = brutB.map(normal);
  const T = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? 1 + T[i + 1][j + 1] : Math.max(T[i + 1][j], T[i][j + 1]);
  let i = 0, j = 0;
  const vus = new Set();
  let taMarbuta = false;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { vus.add(i); if ((brutA[i] === 'ة') !== (brutB[j] === 'ة') && 'ةه'.includes(brutA[i])) taMarbuta = true; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++;
  }
  idx.forEach((k, n) => { g[k].ok = vus.has(n); });
  return { juste: vus.size === a.length && b.length === a.length, taMarbuta, morceaux: g, manquantes: a.length - vus.size, enTrop: b.length - vus.size };
}
