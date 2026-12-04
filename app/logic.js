// Fonctions pures (sans affichage) : testées par logic.test.mjs.

export const INTERVALLES = [1, 3, 7, 14, 30, 90]; // jours d'attente selon la boîte 1 à 6
export const ACQUIS = 7; // boîte « acquis » : plus de révision programmée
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
export function reviser(carte, juste, date) {
  if (!juste) return { ...carte, box: 1, due: ajouterJours(date, 1), ko: carte.ko + 1 };
  const box = carte.box + 1;
  if (box >= ACQUIS) return { ...carte, box: ACQUIS, due: null, ok: carte.ok + 1 };
  return { ...carte, box, due: ajouterJours(date, INTERVALLES[box - 1]), ok: carte.ok + 1 };
}
// cartes : objet { motArabe: carte } ; renvoie les mots dus, les plus en retard d'abord.
export function cartesDues(cartes, date, max) {
  return Object.entries(cartes)
    .filter(([, c]) => c.due && c.due <= date)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0))
    .slice(0, max)
    .map(([ar]) => ar);
}
// À partir de la boîte 3, la carte peut aussi se présenter dans le sens français → arabe.
export function sensCarte(carte, hasard = Math.random) {
  return carte.box >= 3 && hasard() < 0.5 ? 'fr-ar' : 'ar-fr';
}
export function plafondNouveaux(nouveauxMax, minParJour) {
  return Math.max(1, Math.round((nouveauxMax * minParJour) / 30));
}

// ---- Suivi ----
export function score(justes, total) {
  const pct = total ? Math.round((100 * justes) / total) : 0;
  return { pct, valide: pct >= SEUIL_VALIDATION };
}
// Date de fin prévue : séances restantes × 30 min ÷ (minutes par jour × jours par semaine).
export function dateFin(restantes, minParJour, joursParSemaine, depuis) {
  if (restantes <= 0) return depuis;
  const semaines = (restantes * 30) / (minParJour * joursParSemaine);
  return ajouterJours(depuis, Math.ceil(semaines * 7));
}
// Série : jours d'étude qui se suivent. Les jours de repos prévus par le rythme ne la cassent pas.
export function serie(jours, date, joursParSemaine) {
  const ecartPermis = 8 - joursParSemaine; // 5 j/sem → jusqu'à 3 jours entre deux séances
  const tries = [...new Set(jours)].sort();
  if (!tries.length || ecartJours(tries[tries.length - 1], date) > ecartPermis) return 0;
  let n = 1;
  for (let i = tries.length - 1; i > 0; i--) {
    if (ecartJours(tries[i - 1], tries[i]) > ecartPermis) break;
    n++;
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
export function translitterer(texte) {
  return texte.split(/\s+/).filter(Boolean).map((m) => {
    // Lettre solaire (chadda juste après l'article) : le lām s'assimile, ash-shamsu
    const solaire = /^ال([\u0621-\u064A])([\u064B-\u0650]?)\u0651/.exec(m);
    if (solaire) return 'a' + translitMot(solaire[1]) + '-' + translitMot(solaire[1] + solaire[2] + m.slice(solaire[0].length));
    if (m.startsWith('ال') && m.length > 2) return 'al-' + translitMot(m.slice(2));
    return translitMot(m);
  }).join(' ').replace(/ ([?,.!])/g, '$1');
}
