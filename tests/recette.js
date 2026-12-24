// Recette du cahier (page 16) : les vingt cas T01 à T20, joués dans un vrai navigateur (Chromium) sur des profils fictifs.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/recette.js [T01 T13 …]
// Chaque cas dit ce qui a été fait et ce qui a été observé ; un cas non joué est signalé comme tel, jamais compté réussi.
// CAPTURES=<dossier> garde une capture de l'écran observé pour chaque cas joué.
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const URL = process.env.URL || 'http://localhost:8765/';
const CAPT = process.env.CAPTURES || null;
const FIXTURE = path.join(__dirname, 'fixtures', 'profil_ancien_v1.json');
const fixture = () => JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
const seance = (id) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'seances', `${id}.json`), 'utf8'));
const auj = (() => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const neuf = (extra = {}) => ({ version: 1, profil: { pseudo: 'Essai', cree: auj }, reglages: { jours: [1, 2, 3, 4, 5] }, seances: {}, cartes: {}, enAttente: [], introduits: {}, jours: [], erreurs: {}, dernierExport: auj, rappelExport: auj, ...extra });
const ids15 = Array.from({ length: 15 }, (_, i) => `A-${String(i + 1).padStart(3, '0')}`);

// MAD-016 : l'appli met des espaces insécables (« … », avant : ; ? !) ; les textes lus par les tests les rendent ordinaires.
function espacesOrdinaires(page) {
  const l = Object.getPrototypeOf(page.locator('main')); if (l._ordinaires) return; l._ordinaires = true;
  const un = l.innerText, tous = l.allInnerTexts, net = (t) => t.replace(/\u00a0/g, ' ');
  l.innerText = async function (...a) { return net(await un.apply(this, a)); };
  l.allInnerTexts = async function (...a) { return (await tous.apply(this, a)).map(net); };
}
let nav, imageDe = null;
// Contexte neuf avec un état posé dans le stockage local avant le premier chargement (une seule fois).
// options.horloge : date simulée (« 2026-12-08T10:00:00 ») ; le temps s'écoule normalement à partir de là.
async function ouvrir(etat, hash = '#/', { horloge, init, avant, sons = false, ...options } = {}) {
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR', acceptDownloads: true, ...(process.env.SOMBRE ? { colorScheme: 'dark' } : {}), ...options }); // SOMBRE=1 : captures en thème sombre
  // Sans « sons » et sans son simulé : catalogue vide, aucun son (MAD-011 : plus de voix de l'appareil). Un son simulé
  // (voixSimulee, sauf « absente ») lit le vrai catalogue pour savoir quels textes ont un fichier.
  if (!sons && !/__sonsSimules = '(?!absente)/.test(String(init || ''))) await ctx.route('**/content/fr/sons.json', (r) => r.fulfill({ json: { sons: {} } }));
  if (init) await ctx.addInitScript(init);
  if (avant) await avant(ctx); // ex. réponses réseau simulées (copie fictive d'une séance)
  if (horloge) await ctx.addInitScript(`(() => { const D = Date, debut = D.now(), fixe = new D('${horloge}').getTime();
    globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [fixe + D.now() - debut])); } static now() { return fixe + D.now() - debut; } }; })()`);
  if (etat) await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, etat);
  const p = await ctx.newPage();
  espacesOrdinaires(p); p.alertes = [];
  p.on('dialog', (d) => { p.alertes.push(d.message()); d.accept(); });
  await p.goto(URL + hash);
  await p.waitForTimeout(600);
  return p;
}
// Profil créé au premier lancement (MAD-016 : rien n'est demandé), puis Accueil.
async function premierLancement(p) {
  await p.getByRole('button', { name: 'Je connais déjà un peu l’arabe' }).click();
  await p.getByRole('button', { name: 'Choisir moi-même dans la liste' }).click(); await p.waitForTimeout(300);
  await p.goto(URL + '#/'); await p.getByText('Commencer la séance').waitFor();
}
const deplier = (p) => p.locator('main details').evaluateAll((l) => l.forEach((x) => { x.open = true; })); // rubriques repliées (MAD-016)
const texte = (p) => p.locator('main').innerText();
const lireEtat = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
const logique = (p, code) => p.evaluate(async (c) => { const L = await import('./logic.js'); return new Function('L', c)(L); }, code);
async function capture(p, nom) { if (CAPT) { fs.mkdirSync(CAPT, { recursive: true }); await p.screenshot({ path: path.join(CAPT, `${nom}.png`), fullPage: true }); } }
const etatCertificat = async (p) => { await p.locator('[data-certificat]').first().waitFor(); return p.locator('[data-certificat]').first().getAttribute('data-certificat'); };
// MAD-016 : la leçon et les exemples corrigés se lisent un écran à la fois. On avance comme l'élève (« Continuer », « Voir la
// réponse », réponse juste aux vérifications) jusqu'à l'élément voulu, ou jusqu'au dernier écran de l'étape.
// surEcran : appelé sur chaque écran traversé, le dernier compris.
async function avancer(p, s, jusqua = null, surEcran = null) {
  for (let k = 0; k < 90; k++) {
    if (surEcran) await surEcran();
    if (jusqua && await p.locator(jusqua).count()) return;
    const v = p.locator('[data-verif]'), voir = p.locator('[data-voir]'), suite = p.locator('[data-continuer]');
    if (await suite.count()) await suite.click();
    else if (await voir.count()) await voir.click();
    else if (await v.locator('.retour').count()) await v.getByRole('button', { name: 'Continuer' }).click(); // déjà répondue, revue par « Précédent »
    else if (await v.count()) { const id = await v.getAttribute('data-verif'); await repondre(p, s.contenu.find((b) => b.id === id), true);
      const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click(); }
    else { if (jusqua) throw new Error(`« ${jusqua} » absent de l'étape`); return; }
    await p.waitForTimeout(60);
  }
  throw new Error('étape sans fin');
}
const verifier = (cond, message) => { if (!cond) throw new Error(message); };

const CAS = {
  async T01() {
    const p = await ouvrir(neuf({ enCours: { id: 'A-001', etape: 'comprendre', date: auj } }), '#/seance/A-001');
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
    let t = ''; await avancer(p, seance('A-001'), null, async () => { t += await texte(p) + '\n'; });
    verifier(/Le dernier ب vient après ا, qui ne s'attache pas : il est seul/.test(t), 'le cours ne dit pas que le dernier ب de بَابٌ est seul');
    verifier(!/puis ب à la fin/.test(t), 'ancienne phrase fausse encore présente');
    await capture(p, 'T01');
    const q = seance('A-001').quiz;
    // MAD-009 : بَابٌ se juge par l'assemblage (dernier ب en morceau seul), كَلْبٌ par la forme de fin.
    const bab = q.find((x) => x.forme === 'ordre' && x.mots?.join('') === 'بَابٌ'), kalb = q.find((x) => x.ar === 'كَلْبٌ');
    verifier(bab && bab.mots.at(-1) === 'بٌ' && bab.pieges?.length && kalb && /^de fin/.test(kalb.choix[kalb.rep]), 'quiz : بَابٌ isolé, كَلْبٌ lié');
    return 'cours : « il est seul » pour بَابٌ, forme de fin pour كَلْبٌ ; quiz : بَابٌ recomposé (بٌ seul), forme de fin de كَلْبٌ';
  },
  async T02() {
    const p = await ouvrir(neuf());
    const r = await logique(p, "return ['بَا', 'بَيْ', 'يَوْمٌ'].map(L.translitterer)");
    verifier(JSON.stringify(r) === JSON.stringify(['bā', 'bay', 'yawmun']), 'translittération : ' + r.join(', '));
    const s = seance('A-002'), t = JSON.stringify(s.contenu);
    verifier(t.includes('بَيْ se lit bay') && !t.includes('allongez le son'), 'A-002 : mise en garde sur بَيْ absente ou astuce restée');
    return `بَا → ${r[0]}, بَيْ → ${r[1]}, يَوْمٌ → ${r[2]} ; A-002 prévient que بَيْ se lit bay`;
  },
  async T03() {
    const cible = 'الْبَابُ';
    const p = await ouvrir(neuf({ enCours: { id: 'B-006', etape: 'objectif', date: auj } }), '#/seance/B-006');
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
    const objectif = await p.locator('.objectif').innerText(), titre = await p.locator('.titre-seance').innerText();
    verifier(!objectif.includes(cible) && !titre.includes(cible), 'la réponse d’un exercice se lit dans l’objectif ou le titre');
    verifier(!/porte/i.test(objectif + titre), 'la traduction de la cible se lit dans l’objectif ou le titre');
    await p.getByRole('button', { name: 'Commencer la leçon' }).click(); await p.locator('.ecran').first().waitFor();
    verifier(await p.locator('.choix button').count() === 0, 'une question est posée avant la leçon');
    await capture(p, 'T03');
    return `« ${cible} » absent du titre et de l’objectif ; « Commencer la leçon » ouvre la leçon, sans question avant`;
  },
  async T04() { return await expression(true); },
  async T05() { return await expression(false); },
  async T06() {
    const p = await ouvrir(neuf());
    const r = await logique(p, "return L.comparerLettres('هَٰذَا كِتَابٌ', 'هذاكتاب', 'orthographe')");
    verifier(!r.juste && r.espaces > 0 && /espace/.test(r.remarques.join(' ')), 'espace manquant non signalé : ' + JSON.stringify(r.remarques));
    return `« هذاكتاب » : refusé, remarque « ${r.remarques[0]} »`;
  },
  async T07() {
    const p = await ouvrir(neuf());
    const r = await logique(p, `return [
      L.comparerLettres('مَدْرَسَةٌ', 'مدرسه', 'orthographe'), L.comparerLettres('مَدْرَسَةٌ', 'مدرسه', 'lettres'),
      L.comparerLettres('أَنَا', 'انا', 'orthographe'), L.comparerLettres('أَنَا', 'انا', 'lettres'),
      L.comparerLettres('عَلَى', 'علي', 'orthographe'), L.comparerLettres('عَلَى', 'علي', 'lettres')]`);
    verifier(!r[0].juste && /deux points de la dernière lettre/.test(r[0].remarques.join(' ')), 'ة/ه en orthographe');
    verifier(r[1].juste && r[1].remarques.length, 'ة/ه toléré en mode lettres, avec remarque');
    verifier(!r[2].juste && /hamza/.test(r[2].remarques.join(' ')) && r[3].juste, 'hamza');
    verifier(!r[4].juste && r[5].juste, 'ى/ي');
    return 'orthographe : ة/ه, أ/ا, ى/ي refusés avec une remarque ciblée ; mode lettres : tolérés et signalés';
  },
  async T08() {
    const p = await ouvrir(neuf());
    const r = await logique(p, "return [L.comparerLettres('كَتَبَ', 'كُتِبَ', 'vocalisation'), L.comparerLettres('كَتَبَ', 'كتب', 'vocalisation'), L.comparerLettres('كَتَبَ', 'كُتِبَ', 'lettres')]");
    verifier(!r[0].juste && r[0].signes.incorrects === 2, 'كُتِبَ : 2 signes faux attendus, vu ' + JSON.stringify(r[0].signes));
    verifier(!r[1].juste && r[1].signes.absents === 3, 'كتب : 3 signes absents attendus');
    verifier(r[2].juste, 'en mode lettres, la vocalisation n’est pas évaluée');
    return 'vocalisation : كُتِبَ → 2 signes faux localisés ; كتب → 3 signes absents ; mode lettres : non évalué';
  },
  async T09() {
    const s = seance('A-001'), q = s.quiz.find((x) => !x.mot && x.comp);
    verifier(q, 'A-001 : aucune question sans mot avec une compétence');
    const p = await ouvrir(neuf({ enCours: { id: 'A-001', etape: 'verifier', date: auj, tentative: 'essai-T09' } }), '#/seance/A-001');
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouerQuiz(p, s.quiz, (item) => item !== q);
    const e = await lireEtat(p);
    verifier(e.competences?.[q.comp]?.ko >= 1, 'compétence non enregistrée : ' + JSON.stringify(e.competences));
    await p.goto(URL + '#/erreurs'); await p.waitForTimeout(400);
    const t = await texte(p);
    verifier(t.includes(s.competences[q.comp]), 'Mes erreurs ne montre pas la compétence');
    await capture(p, 'T09');
    await p.getByRole('button', { name: new RegExp('Reprendre') }).first().click(); await p.waitForTimeout(300);
    const ecran = await texte(p);
    verifier(!ecran.includes(q.consigne) || s.quiz.filter((x) => x.comp === q.comp).length + s.exercices.flatMap((g) => g.items).filter((x) => x.comp === q.comp).length === 1, 'la reprise repose la même question alors qu’une autre existe');
    return `question ratée sans mot → « ${s.competences[q.comp]} » dans Mes erreurs ; reprise sur une autre question de la même compétence`;
  },
  async T10() {
    const p = await ouvrir(neuf());
    const r = await logique(p, `const c = { box: 6, due: '2026-12-07', ok: 9, ko: 0 };
      return { essai: L.reviser(c, 1, '2026-12-07', 'essai'), valides: L.reviser(c, 1, '2026-12-07') }`);
    verifier(r.essai.due === '2027-01-06' && r.essai.box === 5 && r.essai.diff, 'modèle proposé : 30 jours, boîte 5, marquée difficile ; vu ' + JSON.stringify(r.essai));
    verifier(r.valides.due === '2027-03-07' && r.valides.box === 6, 'délais validés inchangés par défaut');
    return 'modèle d’essai : Difficile en boîte 6 → 30 jours (boîte 5, marquée) ; délais validés (par défaut) : 90 jours, inchangés';
  },
  async T11() {
    const s = seance('B-006');
    const p = await ouvrir(neuf({ enCours: { id: 'B-006', etape: 'verifier', date: auj, tentative: 'essai-T11' } }), '#/seance/B-006');
    await p.getByRole('button', { name: /Reprendre/ }).click();
    const k = s.quiz.findIndex((q) => q.mot); // première question liée à un mot : ratée
    await jouerQuiz(p, s.quiz.slice(0, k + 1), (item, i) => i !== k);
    const avant = await lireEtat(p);
    await p.reload(); await p.waitForTimeout(500);
    await p.getByRole('button', { name: /Reprendre/ }).click();
    // V2 (V09) : les deux questions déjà jugées ne reviennent pas ; la reprise ouvre la suivante, la première réponse reste.
    await jouerQuiz(p, s.quiz.slice(k + 1, k + 2), () => true);
    const apres = await lireEtat(p);
    const mot = s.quiz[k].mot;
    verifier(apres.erreurs[mot] === avant.erreurs[mot] && apres.erreurs[mot] === 1, `erreur comptée ${apres.erreurs[mot]} fois`);
    return `question ${k + 1} ratée puis rechargement : elle ne revient pas, la reprise ouvre la suivante ; 1 seule erreur (« ${mot} »)`;
  },
  async T12() {
    const p = await ouvrir(neuf());
    const r = await logique(p, 'return [L.score(6, 8), L.score(7, 8)]');
    verifier(!r[0].valide && r[1].valide && r[1].pctTexte === '87,5', JSON.stringify(r));
    return '6/8 = 75 % : non validé ; 7/8 = 87,5 % : validé';
  },
  async T13() {
    const zero = neuf({ migreLe: '2026-01-01', seances: Object.fromEntries(ids15.map((id) => [id, { date: auj, pct: 0, fois: 1 }])) });
    const p = await ouvrir(zero, '#/certificat/A');
    const t = await texte(p), ec = await etatCertificat(p);
    verifier(ec === 'participation' && /Attestation de participation/i.test(t), `écran (${ec}) : ` + t.slice(0, 400));
    await capture(p, 'T13');
    const q = await ouvrir(fixture(), '#/certificat/A');
    const t2 = await texte(q);
    const ec2 = await etatCertificat(q);
    verifier(/Ancien parcours terminé/i.test(t2) && ec2 === 'ancien', `profil ancien (${ec2}) : ` + t2.slice(0, 120));
    await capture(q, 'T13-ancien');
    return '15 séances A à 0 % : attestation de participation, pas de certificat ; profil ancien : « Ancien parcours terminé · vérification proposée »';
  },
  async T14() {
    const recent = neuf({ seances: { 'R-005': { date: auj, pct: 90, fois: 1, valideLe: auj } }, tests: { 'R-005': { date: auj, pct: 90, meilleur: 90, reussiLe: auj, parType: {} } } });
    const p = await ouvrir(recent, '#/certificat/B');
    const t = await texte(p);
    verifier(/Diagnostic partiel/i.test(t) && (await etatCertificat(p)) === 'diagnostic' && !(await p.getByRole('button', { name: /Télécharger/ }).count()), 'écran : ' + t.slice(0, 160));
    await capture(p, 'T14');
    return 'R-005 réussi aujourd’hui, tome 1 incomplet : « Diagnostic partiel », rien à télécharger';
  },
  async T15() {
    const p = await ouvrir(neuf(), '#/seance/R-002');
    const vide = await p.getByText('pas encore construites').count();
    const accueil = await ouvrir(neuf({ seances: Object.fromEntries(['R-001'].map((id) => [id, { date: auj, pct: 90 }])) }), '#/');
    const conseil = await accueil.locator('main').innerText();
    // Arrivée d'une première source (séance de grammaire de la leçon 13, fictive) : la révision n'est plus vide.
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 } });
    const index = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8'));
    const essai = { ...seance('B-006'), id: 'B-099', n: 70, fiche: 'T1-GRAM-L13', titre_fr: 'Séance fictive de la leçon 13' };
    index.seances.push({ id: 'B-099', n: 70, module: 'B', semaine: 14, type: 'grammaire', titre_fr: essai.titre_fr, titre_ar: essai.titre_ar });
    index.seances.forEach((s) => { if (s.id === 'R-002') delete s.vide; });
    await ctx.route('**/content/fr/index.json', (r) => r.fulfill({ json: index }));
    await ctx.route('**/content/fr/seances/B-099.json', (r) => r.fulfill({ json: essai }));
    await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, neuf());
    const q = await ctx.newPage();
    await q.goto(URL + '#/seance/R-002'); await q.waitForTimeout(800);
    if (await q.getByRole('button', { name: 'Commencer', exact: true }).count()) { await q.getByRole('button', { name: 'Commencer', exact: true }).click(); }
    const t = await q.locator('main').innerText();
    verifier(vide === 1, 'R-002 ouverte directement : message de révision vide absent');
    verifier(!/R-002|Révision : grammaire du tome 1 \(leçons 13/.test(conseil.split('\n').slice(0, 12).join(' ')), 'l’accueil propose R-002 vide');
    verifier(/Séance fictive de la leçon 13/.test(t) || /Passer aux exercices|questions/.test(t), 'R-002 ne reprend pas la nouvelle source : ' + t.slice(0, 150));
    return 'R-002 ouverte directement : « pas encore construites » ; sautée à l’accueil ; avec une source de la leçon 13, elle la reprend';
  },
  async T16() {
    // MAD-013 : le quiz de B-006 n'a plus d'écoute (son de phrase devenu lecture) ; l'écoute d'un mot au quiz est jouée sur A-013.
    const s = seance('A-013'), q = s.quiz.findIndex((x) => x.forme === 'ecoute');
    const p = await ouvrir(neuf({ enCours: { id: 'A-013', etape: 'verifier', date: auj } }), '#/seance/A-013', { permissions: [] });
    await p.addInitScript(() => { Object.defineProperty(window, 'speechSynthesis', { value: undefined }); });
    await p.evaluate(() => { try { delete window.speechSynthesis; } catch { /* */ } });
    await p.reload(); await p.waitForTimeout(500);
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouerQuiz(p, s.quiz, () => true, async (i) => { if (i === q) { const t = await texte(p); verifier(/Écoute à vérifier/i.test(t), 'écoute sans voix non signalée'); await capture(p, 'T16'); } });
    await p.getByText('Bilan de la séance').first().waitFor({ timeout: 5000 }).catch(() => {}); // A-013 finit par deux dictées « écrire » : le bilan vient un peu après
    const t = await texte(p);
    verifier(/écoutes? à vérifier/i.test(t) && /Bilan de la séance/i.test(t), // A-013 : 3 écoutes (q6 et ses deux dictées de mots)
      'bilan sans mention de l’écoute non jugée : ' + t.slice(0, 300));
    // MAD-010 : l'étape Retenir se fait en silence (plus de micro) ; la séance continue.
    const m = await ouvrir(neuf({ enCours: { id: 'B-006', etape: 'retenir', date: auj } }), '#/seance/B-006', { permissions: [] });
    await m.getByRole('button', { name: /Reprendre/ }).click(); await m.waitForTimeout(300);
    const tm = await texte(m);
    verifier(!(await m.getByRole('button', { name: /M’enregistrer/ }).count()) && /de mémoire/.test(tm), 'Retenir : enregistrement encore proposé : ' + tm.slice(0, 300));
    // V4 5I : le schéma d'album vient avant « Voir l'essentiel » (non bloquant : cases vides admises).
    if (await m.getByRole('button', { name: 'Vérifier mon schéma' }).count()) await m.getByRole('button', { name: 'Vérifier mon schéma' }).click();
    await m.getByRole('button', { name: "Voir l'essentiel" }).click();
    verifier(await m.getByRole('button', { name: 'Commencer le quiz' }).count(), 'séance bloquée après le refus du micro');
    await capture(m, 'T16-micro');
    return 'sans voix arabe : « Écoute à vérifier », séance finie, écoute hors score au bilan ; Retenir sans micro (MAD-010), la séance continue';
  },
  async T17() {
    const p = await ouvrir(neuf({ seances: { 'A-001': { date: auj, pct: 100 } } }), '#/reglages');
    const avant = await p.evaluate(() => localStorage.getItem('mam_v1'));
    const abime = path.join(os.tmpdir(), 'madina-abime.json');
    fs.writeFileSync(abime, JSON.stringify({ ...fixture(), cartes: { 'بَابٌ': { box: 12 } } }));
    await p.locator('input[type=file]').first().setInputFiles(abime); await p.waitForTimeout(400);
    verifier(p.alertes.some((a) => /ne peut pas être importé/.test(a) && /boîte/.test(a)), 'message de refus absent : ' + p.alertes.join(' | '));
    verifier(avant === await p.evaluate(() => localStorage.getItem('mam_v1')), 'la progression a changé après un import refusé');
    // Mémoire pleine : l'écriture échoue ; aucune alerte de réussite, ancienne progression intacte.
    await p.evaluate(() => { const orig = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'mam_v1') throw new DOMException('plein', 'QuotaExceededError'); return orig.call(this, k, v); }; });
    p.alertes.length = 0;
    await p.locator('input[type=file]').first().setInputFiles(FIXTURE); await p.waitForTimeout(300);
    await p.getByRole('button', { name: 'Remplacer' }).click(); await p.waitForTimeout(400);
    verifier(!p.alertes.some((a) => /Progression importée/.test(a)), 'fausse réussite affichée');
    verifier(p.alertes.some((a) => /n'a pas pu être enregistré/.test(a)), 'échec non signalé : ' + p.alertes.join(' | '));
    verifier(avant === await p.evaluate(() => localStorage.getItem('mam_v1')), 'progression modifiée malgré l’échec');
    await capture(p, 'T17');
    return 'fichier abîmé (boîte 12) : refusé avec la raison, rien changé ; mémoire pleine : échec annoncé, aucun « Progression importée », ancienne progression intacte';
  },
  async T18() {
    const p = await ouvrir(neuf(), '#/reglages');
    await p.locator('input[type=file]').first().setInputFiles(FIXTURE); await p.waitForTimeout(300);
    await p.getByRole('button', { name: 'Remplacer' }).click(); await p.waitForTimeout(500);
    const e = await lireEtat(p), f = fixture();
    verifier(Object.keys(e.seances).length === Object.keys(f.seances).length && e.reglages.tailleAr === 1.15 && e.reglages.jours.length === 3, 'séances ou réglages perdus');
    verifier(e.cartes['بَابٌ'].box === 6 && e.cartes['ب'].due === '2026-11-28' && e.cartes['T1-GRAM-L1#1'].due === '2026-12-01', 'cartes ou échéances perdues : ' + JSON.stringify(e.cartes));
    await p.goto(URL + '#/reglages/sauvegarde'); await p.waitForTimeout(400);
    const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: /Exporter ma progression/ }).click()]);
    const fichier = path.join(os.tmpdir(), 'madina-reexport.json'); await dl.saveAs(fichier);
    const re = JSON.parse(fs.readFileSync(fichier, 'utf8'));
    verifier(JSON.stringify(re.seances) === JSON.stringify(e.seances) && JSON.stringify(re.cartes) === JSON.stringify(e.cartes), 'l’export diffère de la progression');
    await p.locator('input[aria-label="Fichier à vérifier"]').setInputFiles(fichier); await p.waitForTimeout(400);
    const t = await texte(p);
    verifier(/Fichier vérifié/.test(t) && /Rien n'a été remplacé/.test(t), 'vérification du fichier absente');
    await capture(p, 'T18');
    return 'profil v1 importé : 17 séances, réglages (taille 115 %, 3 jours), échéances gardées ; boîte 7 → boîte 6 ; réexport identique et vérifié sans remplacement';
  },
  async T19() {
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    await p.goto(URL + '#/'); await p.evaluate(() => caches.open('autre-appli').then((c) => c.put('/x', new Response('x'))));
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(800);
    const caches1 = await p.evaluate(() => caches.keys());
    await ctx.setOffline(true);
    await p.reload(); await p.waitForTimeout(800);
    const horsLigne = await p.locator('main').innerText();
    await ctx.setOffline(false);
    verifier(caches1.includes('autre-appli'), 'cache d’une autre application effacé : ' + caches1.join(', '));
    verifier(/MADINA|Bonjour|Commencer/.test(horsLigne), 'hors ligne, l’application ne s’ouvre pas');
    // Mise à jour interrompue : un fichier manque, la nouvelle version ne s'installe pas, l'ancienne reste en service.
    const actif = await p.evaluate(async () => (await navigator.serviceWorker.getRegistration()).active.scriptURL);
    await ctx.route('**/sw.js', async (r) => { const t = await (await r.fetch()).text(); r.fulfill({ body: t.replace(/const VERSION = '([^']+)'/, "const VERSION = '$1-essai'").replace("'icones.js',", "'icones.js', 'fichier-absent.js',"), contentType: 'text/javascript' }); });
    const etat = await p.evaluate(async () => { const reg = await navigator.serviceWorker.getRegistration(); try { await reg.update(); } catch { /* */ } await new Promise((f) => setTimeout(f, 1500)); return { attente: !!reg.waiting, installe: !!reg.installing, actif: reg.active.scriptURL }; });
    const cles = await p.evaluate(() => caches.keys());
    verifier(!etat.attente && etat.actif === actif && !cles.some((k) => k.endsWith('-essai')), 'mise à jour incomplète installée : ' + JSON.stringify(etat) + ' ' + cles.join(','));
    await ctx.close();
    return `cache « autre-appli » préservé ; ouverture hors ligne réussie ; mise à jour avec un fichier manquant refusée, version précédente gardée (${cles.filter((k) => k.startsWith('mam-')).join(', ')})`;
  },
  async T20() {
    const notes = [];
    for (const largeur of [320, 360, 390, 430, 768]) {
      for (const sombre of [false, true]) {
        const ctx = await nav.newContext({ viewport: { width: largeur, height: 740 }, colorScheme: sombre ? 'dark' : 'light' });
        await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, neuf({ enCours: { id: 'B-006', etape: 'comprendre', date: auj } }));
        const p = await ctx.newPage();
        await p.goto(URL + '#/seance/B-006'); await p.waitForTimeout(500);
        await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
        const debord = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        const petites = await p.evaluate(() => [...document.querySelectorAll('button, a.bouton, .choix button')].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 44 || b.getBoundingClientRect().width < 44)).map((b) => b.textContent.trim().slice(0, 20)));
        const sansNom = await p.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.offsetParent && !(b.textContent.trim() || b.getAttribute('aria-label'))).length);
        if (largeur === 320 && !sombre) await capture(p, 'T20-320');
        if (largeur === 390 && sombre) await capture(p, 'T20-390-sombre');
        notes.push({ largeur, sombre, debord, petites: petites.length, sansNom });
        await ctx.close();
      }
    }
    // Texte agrandi à 200 % (réglage du navigateur simulé par la taille de police de base)
    const ctx = await nav.newContext({ viewport: { width: 390, height: 740 } });
    await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, neuf());
    const p = await ctx.newPage(); await p.goto(URL + '#/'); await p.waitForTimeout(400);
    await p.addStyleTag({ content: 'html{font-size:200% !important}' }); await p.waitForTimeout(200);
    const debord200 = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await capture(p, 'T20-texte-200');
    await ctx.close();
    const mauvais = notes.filter((n) => n.debord > 0 || n.sansNom);
    verifier(!mauvais.length && debord200 <= 0, 'débordement ou bouton sans nom : ' + JSON.stringify(mauvais) + ` ; 200 % : ${debord200}px`);
    const petits = notes.reduce((a, n) => a + n.petites, 0);
    return `5 largeurs × clair/sombre : aucun débordement, aucun bouton sans nom ; texte à 200 % : aucun débordement ; zones < 44 px : ${petits} (voir le rapport) ; lecteur d’écran : non essayé`;
  },
};

// V2 · lot 1 : cas joués dans le navigateur (« node tests/recette.js V01 V04 V09 »).
const sansVoixDuTout = async (p) => {
  await p.addInitScript(() => { Object.defineProperty(window, 'speechSynthesis', { value: undefined }); });
  await p.reload(); await p.waitForTimeout(500);
};
// V01 : sans voix arabe, les dix séances qui ont 3 écoutes sur 8 questions, jouées justes → 5 vérifiées sur 8 :
// bilan partiel pour chacune, rien de validé, même après réouverture (Progrès, Cartes, certificat).
CAS.V01 = async () => {
  const dir = path.join(__dirname, '..', 'app', 'content', 'fr', 'seances');
  const ids = fs.readdirSync(dir).map((f) => f.slice(0, -5)).filter((id) => { const q = seance(id).quiz || []; return q.length === 8 && q.filter((x) => x.audio).length === 3; }).sort();
  verifier(ids.length === 10, 'séances concernées : ' + ids.join(','));
  let e = neuf();
  const vus = [];
  for (const id of ids) {
    const s = seance(id);
    const p = await ouvrir({ ...e, enCours: { id, etape: 'verifier', date: auj, tentative: 'v01-' + id } }, '#/seance/' + id);
    await sansVoixDuTout(p);
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouerQuiz(p, s.quiz, () => true);
    await p.getByText('Bilan de la séance').waitFor();
    const dec = await p.locator('[data-decision]').first().getAttribute('data-decision');
    const t = await texte(p);
    verifier(dec === '5/5/8/partiel' && /Bilan partiel/i.test(t) && !/Séance validée/i.test(t), `${id} : ${dec}`);
    if (id === ids[0]) await capture(p, 'V01-bilan');
    e = await lireEtat(p); delete e.enCours;
    verifier(!e.seances[id].valideLe && e.seances[id].dernier.verdict === 'partiel', `${id} enregistré : ` + JSON.stringify(e.seances[id]));
    vus.push(`${id} ${dec}`);
    await p.context().close();
  }
  for (const page of ['#/progres', '#/cartes']) {
    const q = await ouvrir(e, page);
    const st = await q.locator('[data-statut]').evaluateAll((l) => l.map((x) => x.dataset.statut));
    verifier(st.filter((x) => x === 'partiel').length >= ids.length && !st.includes('valide') && !st.includes('maitrise'), `${page} après réouverture : ${st.join(',')}`);
    await capture(q, 'V01-' + page.slice(2));
    await q.context().close();
  }
  const c = await ouvrir(e, '#/certificat/A');
  const ec = await etatCertificat(c);
  verifier(ec !== 'obtenu' && ec !== 'maitrise', 'certificat A : ' + ec);
  return `sans voix, ${ids.length} séances jouées justes : ${vus.join(' ; ')} ; aucune validée (valideLe absent) ; après réouverture, Progrès et Cartes : « bilan partiel » ; certificat A non obtenu`;
};
// V06 : A terminé avec toutes les preuves (15 séances validées le jour 1), puis épreuve distincte : le jour même → pas de
// certificat ; le jour 2, épreuve ratée → pas de certificat ; épreuve réussie → certificat (dates gardées).
CAS.V06 = async () => {
  const ep = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'epreuves', 'EPR-A.json'), 'utf8'));
  const J1 = '2026-12-07', J2 = '2026-12-08';
  const valide = { v: 2, date: J1, pct: 100, valideLe: J1, fois: 1, meilleur: { pct: 100, date: J1 }, dernier: { date: J1, correct: 8, verifie: 8, prevu: 8, pct: 100, verdict: 'valide' }, tentatives: [] };
  const e0 = neuf({ seances: Object.fromEntries(ids15.map((id) => [id, valide])) });
  const passer = async (date, juste) => {
    const p = await ouvrir(e0Courant, '#/epreuve/EPR-A', { horloge: date + 'T10:00:00' });
    await p.getByRole('button', { name: /Commencer|Reprendre l’épreuve/ }).click();
    await jouerQuiz(p, ep.quiz, juste);
    await p.getByRole('button', { name: 'Voir le certificat' }).click();
    const ec = await etatCertificat(p), t = await texte(p), e = await lireEtat(p);
    await p.context().close();
    return { t, e, ec };
  };
  let e0Courant = e0;
  const avant = await ouvrir(e0, '#/certificat/A', { horloge: J1 + 'T09:00:00' });
  const t0 = await texte(avant), ec0 = await etatCertificat(avant);
  verifier(ec0 !== 'obtenu' && /épreuve/i.test(t0), `15 séances validées sans épreuve (${ec0}) : ` + t0.slice(0, 300));
  await capture(avant, 'V06-sans-epreuve'); await avant.context().close();
  const r1 = await passer(J1, () => true);
  verifier(r1.ec !== 'obtenu', 'épreuve réussie le jour de la dernière validation : certificat donné');
  e0Courant = r1.e;
  const r2 = await passer(J2, (it, i) => i > 3);
  verifier(r2.ec !== 'obtenu' && r2.e.epreuves['EPR-A'].dernier.verdict !== 'valide', 'épreuve ratée le jour 2 : ' + JSON.stringify(r2.e.epreuves['EPR-A'].dernier));
  e0Courant = r2.e;
  const r3 = await passer(J2, () => true);
  verifier(r3.ec === 'obtenu' && r3.e.epreuves['EPR-A'].dernierValide === J2, `épreuve réussie le jour 2 (${r3.ec}) : ` + JSON.stringify(r3.e.epreuves['EPR-A']).slice(0, 600));
  const q = await ouvrir(r3.e, '#/certificat/A'); await capture(q, 'V06-certificat');
  return `15 séances validées le ${J1}, sans épreuve : état « ${ec0} » ; épreuve réussie le même jour : « ${r1.ec} » ; ${J2}, épreuve à ${r2.e.epreuves['EPR-A'].dernier.correct}/${ep.quiz.length} : « ${r2.ec} » ; épreuve réussie (${r3.e.epreuves['EPR-A'].dernier.correct}/${ep.quiz.length}) : « ${r3.ec} » (Certificat obtenu)`;
};
// V18 (partie déjà construite) : un profil créé aujourd'hui prend les délais du cahier ; un ancien profil garde les siens.
CAS.V18 = async () => {
  const p = await ouvrir(null, '#/');
  await premierLancement(p);
  const neufDelais = (await lireEtat(p)).reglages.delais;
  await p.goto(URL + '#/reglages'); await p.waitForTimeout(300);
  const ecranNeuf = await p.locator('#delais').inputValue();
  const q = await ouvrir(neuf(), '#/reglages');
  const ecranAncien = await q.locator('#delais').inputValue();
  verifier(neufDelais === 'essai' && ecranNeuf === 'essai' && ecranAncien === 'valides', `nouveau : ${neufDelais}/${ecranNeuf} ; ancien : ${ecranAncien}`);
  return `profil créé : délais « ${ecranNeuf} » (enregistré : ${neufDelais}) ; ancien profil sans ce réglage : « ${ecranAncien} », inchangé`;
};
// ---------- Lot 4 : révisions et autonomie ----------
const MOTS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'mots.json'), 'utf8'));
const jours = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); const q = (k) => String(k).padStart(2, '0'); return `${x.getFullYear()}-${q(x.getMonth() + 1)}-${q(x.getDate())}`; };
const ecart = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const texteDelai = (d) => (d <= 0 ? 'aujourd’hui' : d === 1 ? 'demain' : `${d} jours`);
// Révise les cartes affichées (« Voir la réponse » puis le bouton n° note) jusqu'à ce qu'il n'y en ait plus ;
// noteRepasse : bouton choisi quand une carte ratée revient dans la même révision. Rend ce qui était écrit sous le bouton.
async function reviserTout(p, note, noteRepasse = note) {
  const vus = [];
  for (;;) {
    // « Voir la réponse » (carte à lire) ou « Je ne sais pas » (carte à écrire, par exemple la variante d'une carte ratée)
    const voir = p.getByRole('button', { name: /^(Voir la réponse|Je ne sais pas)$/ });
    if (!(await voir.first().waitFor({ timeout: 2500 }).then(() => true, () => false))) return vus;
    const repasse = (await p.locator('[data-repasse]').count()) > 0, forme = repasse ? await p.locator('[data-repasse]').getAttribute('data-repasse') : null;
    const ecrire = (await voir.first().innerText()) === 'Je ne sais pas';
    await voir.first().click();
    const b = p.locator('.notes button.note').nth(ecrire ? 0 : repasse ? noteRepasse : note);
    vus.push({ repasse, forme, ecrire, delai: (await b.locator('small').count()) ? await b.locator('small').innerText() : null });
    await b.click();
  }
}
// V18 (lot 4) : dans l'écran, le délai écrit sous chaque bouton est celui appliqué ; 2 modèles × 6 boîtes × 4 boutons.
// Six cartes de règle (une seule forme, donc toujours « Voir la réponse »), une par boîte, dues aujourd'hui.
CAS.V18delais = async () => {
  const cles = MOTS.regles.slice(0, 6).map((r) => r.id);
  let n = 0;
  const lignes = [];
  for (const modele of ['valides', 'essai']) for (let note = 0; note < 4; note++) {
    const cartes = Object.fromEntries(cles.map((k, i) => [k, { box: i + 1, due: auj, ok: 0, ko: 0 }]));
    const p = await ouvrir(neuf({ cartes, reglages: { jours: [1, 2, 3, 4, 5], delais: modele }, choixDelais: { choix: modele, date: auj } }), '#/cartes');
    await p.getByRole('button', { name: /Commencer/ }).click();
    const vus = await reviserTout(p, note, 2); // une carte ratée revient : « Bien » à la reprise immédiate
    const e = await lireEtat(p);
    const attendu = await logique(p, `return [1, 2, 3, 4, 5, 6].map((box) => [L.boiteApres({ box }, ${note}, '${modele}'), L.delaiApres({ box }, ${note}, '${modele}')])`);
    const premiers = vus.filter((v) => !v.repasse), reprises = vus.filter((v) => v.repasse);
    verifier(premiers.length === 6, `${modele}/${note} : ${premiers.length} cartes vues`);
    cles.forEach((k, i) => {
      const c = e.cartes[k], d = ecart(auj, c.due);
      verifier(premiers[i].delai === texteDelai(d), `${modele}, boîte ${i + 1}, bouton ${note} : écrit « ${premiers[i].delai} », appliqué ${d} j`);
      verifier(d === attendu[i][1] && c.box === attendu[i][0], `${modele}, boîte ${i + 1}, bouton ${note} : ${c.box}/${d} j au lieu de ${attendu[i]}`);
      verifier(c.ok + c.ko === 1, `${modele}, boîte ${i + 1} : ${c.ok + c.ko} révisions comptées pour une`);
      n++;
    });
    // ratée puis réussie tout de suite : la reprise est annoncée sans effet et ne remplace pas le rappel du lendemain
    if (note === 0) verifier(reprises.length === 6 && reprises.every((v) => v.delai === 'inchangée : demain') && cles.every((k) => e.cartes[k].box === 1 && e.cartes[k].due === jours(auj, 1)),
      `reprise immédiate : ${JSON.stringify(reprises)}`);
    verifier((e.revues || {})[auj] === 6, `révisions du jour comptées : ${JSON.stringify(e.revues)}`);
    lignes.push(`${modele}/${['À revoir', 'Difficile', 'Bien', 'Facile'][note]} : ${premiers.map((v) => v.delai).join(', ')}`);
    if (modele === 'essai' && note === 1) await capture(p, 'V18-delais');
    await p.context().close();
  }
  return `${n} combinaisons jouées dans l'écran, délai écrit = délai appliqué = logique ; ${lignes.join(' ; ')} ; reprise immédiate après « À revoir » : « inchangée : demain », boîte 1, due demain`;
};
// V18 (lot 4) : proposition explicite et réversible aux anciens profils ; échéances et préférences gardées.
CAS.V18offre = async () => {
  const cles = MOTS.regles.slice(0, 3).map((r) => r.id);
  const cartes = Object.fromEntries(cles.map((k, i) => [k, { box: i + 2, due: jours(auj, 3 + i), ok: 1, ko: 0 }]));
  const p = await ouvrir(neuf({ cartes, reglages: { jours: [1, 3, 5], revisionsMax: 100 } }), '#/');
  verifier(await p.locator('[data-offre="delais"]').count() === 1, 'ancien profil : pas de proposition');
  await capture(p, 'V18-offre');
  await p.getByRole('button', { name: 'Garder mon rythme' }).click();
  let e = await lireEtat(p);
  verifier(e.reglages.delais === 'valides' && e.choixDelais?.choix === 'valides' && JSON.stringify(e.cartes) === JSON.stringify(cartes), 'garder : ' + JSON.stringify(e.reglages.delais));
  await p.reload(); await p.waitForTimeout(500);
  verifier(await p.locator('[data-offre="delais"]').count() === 0, 'la proposition revient après un refus');
  const q = await ouvrir(neuf({ cartes, reglages: { jours: [1, 3, 5], revisionsMax: 100 } }), '#/');
  await q.getByRole('button', { name: 'Essayer', exact: true }).click();
  e = await lireEtat(q);
  verifier(e.reglages.delais === 'essai' && JSON.stringify(e.cartes) === JSON.stringify(cartes) && e.reglages.revisionsMax === 100 && e.reglages.jours.join() === '1,3,5', 'essayer : ' + JSON.stringify(e.reglages));
  await q.goto(URL + '#/reglages/cartes'); await q.waitForTimeout(300);
  const ecran = await q.locator('#delais').inputValue();
  await q.locator('#delais').selectOption('valides'); await q.waitForTimeout(200);
  e = await lireEtat(q);
  await q.goto(URL + '#/'); await q.waitForTimeout(300);
  verifier(ecran === 'essai' && e.reglages.delais === 'valides' && await q.locator('[data-offre="delais"]').count() === 0, `retour arrière : écran ${ecran}, enregistré ${e.reglages.delais}`);
  const r = await ouvrir(null, '#/');
  await premierLancement(r);
  verifier(await r.locator('[data-offre="delais"]').count() === 0, 'proposition montrée à un profil neuf');
  return 'ancien profil : proposition affichée une fois ; « Garder » : délais validés, cartes identiques, plus de proposition après rechargement ; « Essayer » : modèle du cahier, échéances, plafond et jours d’étude identiques ; retour aux délais validés dans Réglages ; profil neuf : aucune proposition';
};
// V19 : carte hors échéance, entraînement libre, deux ouvertures, retour après une absence ; aucun double comptage.
// D9 (lot 5J) : la barre « Réviser la sélection » ne laisse pas voir le texte qu'elle recouvre (clair et sombre, 320 et 390 px).
CAS.V4d9 = async () => {
  const k = MOTS.regles[0].id, obs = [];
  for (const [w, hgt, theme] of [[390, 844, 'clair'], [320, 568, 'sombre']]) {
    const p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], mode: theme }, cartes: { [k]: { box: 3, due: jours(auj, 5), ok: 2, ko: 1 } }, erreurs: { [k]: 1 }, raisons: { [k]: { mod: 'reconnaissance', le: auj, src: 'revision' } } }), '#/erreurs', { viewport: { width: w, height: hgt } });
    const r = await p.evaluate(() => {
      const el = document.querySelector('.barre-action'), bar = el.getBoundingClientRect(), fond = getComputedStyle(el).backgroundColor;
      const dessous = [...document.querySelectorAll('main h2, main p, main label')].filter((e) => { const q = e.getBoundingClientRect(); return q.height && q.bottom > bar.top + 2 && q.top < bar.bottom - 2 && !el.contains(e); }).length;
      const a = fond.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number);
      return { fond, opaque: a.length < 4 || a[3] === 1, dessous };
    });
    verifier(!r.dessous || r.opaque, `${w} px ${r.theme || theme} : barre transparente au-dessus de ${r.dessous} texte(s) (fond ${r.fond})`);
    await capture(p, `V4d9-${w}`);
    obs.push(`${w} px ${theme} : fond ${r.fond}, ${r.dessous} texte(s) recouvert(s)`);
    await p.context().close();
  }
  return obs.join(' ; ');
};
// P07 / P08 (lot 6) : chaque fiche de lettre suit la progression sonore du livre audio (nom, brèves, longues,
// soukoun, tanwīn, chadda), brèves et longues séparées ; trois mots repérés ; sans voix, « Écoute à vérifier ».
CAS.V4lettres = async () => {
  // MAD-013 : pistes repérées par leur clé (data-piste) ; le nom, puis les 7 positions (brèves, longues, soukoun), rien d'autre.
  const ORDRE = ['nom', 'breves', 'longues', 'soukoun'];
  const p = await ouvrir(neuf(), '#/alphabet/0');
  const n = (await p.evaluate(async () => (await (await fetch('content/fr/alphabet.json')).json()).lettres.length));
  const ko = [];
  for (let k = 0; k < n; k++) {
    await p.goto(URL + '#/alphabet/' + k); await p.waitForTimeout(250);
    const titres = await p.locator('.piste').evaluateAll((l) => l.map((e) => e.dataset.piste));
    const rangs = titres.map((t) => ORDRE.indexOf(t));
    const enOrdre = rangs.every((r, i) => r >= 0 && (i === 0 || r > rangs[i - 1]));
    // P08 : une lettre ordinaire a ses brèves puis ses longues ; ا (allonge le son a) et ء (sur un support) ont leurs pistes propres.
    const breveLongue = !titres.includes('breves') || titres.includes('longues');
    const mots = await p.locator('.mot-place').count(), sansVoix = /Écoute à vérifier/.test(await texte(p));
    if (!(titres[0] === 'nom' && enOrdre && titres.length >= 2 && breveLongue && mots >= 2 && sansVoix)) ko.push(`lettre ${k + 1} : ${titres.join(' > ')} ; ${mots} mots ; sans voix signalé : ${sansVoix}`);
  }
  verifier(!ko.length, ko.join(' | '));
  await capture(p, 'V4lettres');
  return `${n} fiches : progression nom > brèves > longues > soukoun respectée (cas propres à ا et ء), au moins 2 mots repérés, « Écoute à vérifier » sans voix arabe`;
};
CAS.V19 = async () => {
  const obs = [];
  // 1. carte pas encore due, revue depuis Mes erreurs
  const k = MOTS.regles[0].id, dans5 = jours(auj, 5);
  let p = await ouvrir(neuf({ cartes: { [k]: { box: 3, due: dans5, ok: 2, ko: 1 } }, erreurs: { [k]: 1 }, raisons: { [k]: { mod: 'reconnaissance', le: jours(auj, -2), src: 'revision' } } }), '#/erreurs');
  const detail = await p.locator('.detail-difficulte').first().innerText();
  verifier(/Raison : erreur en révision, sens non retrouvé/.test(detail) && /Reprise : carte de règle/.test(detail) && new RegExp(`Prochaine échéance : le `).test(detail), 'Mes erreurs : ' + detail);
  verifier(!/null|undefined/.test(await texte(p)), 'Mes erreurs affiche « null » ou « undefined »');
  await capture(p, 'V19-mes-erreurs');
  await p.getByRole('button', { name: /Réviser la sélection/ }).click();
  const vus1 = await reviserTout(p, 2);
  let e = await lireEtat(p);
  verifier(vus1[0].delai === 'inchangée : 5 jours' && e.cartes[k].due === dans5 && e.cartes[k].ok === 2 && !(e.revues || {})[auj] && !e.erreurs[k], `hors échéance : « ${vus1[0].delai} », ${JSON.stringify(e.cartes[k])}, revues ${JSON.stringify(e.revues)}`);
  obs.push(`carte due dans 5 jours revue (Bien) : bouton « ${vus1[0].delai} », échéance et compteurs inchangés, erreur retirée`);
  await p.context().close();
  // 2. entraînement libre (séance B-001 faite) : rien ne bouge
  const deB = MOTS.mots.filter((m) => m.seance === 'B-001').map((m) => m.ar);
  const cartesB = Object.fromEntries(deB.map((x) => [x, { box: 2, due: jours(auj, 3), ok: 1, ko: 0 }]));
  p = await ouvrir(neuf({ cartes: cartesB, seances: { 'B-001': fixture().seances?.['B-001'] || { date: auj, score: 100 } } }), '#/cartes');
  await deplier(p);
  await p.locator('.chapitre', { hasText: seance('B-001').titre_fr }).getByRole('button', { name: /Entraînement/ }).click();
  const vus2 = await reviserTout(p, 0);
  e = await lireEtat(p);
  verifier(vus2.length >= deB.length && vus2.every((v) => v.delai === null) && JSON.stringify(e.cartes) === JSON.stringify(cartesB) && !(e.revues || {})[auj] && !Object.keys(e.erreurs).length && !Object.keys(e.raisons || {}).length,
    `entraînement : ${vus2.length} cartes, ${JSON.stringify(e.revues)}, ${JSON.stringify(e.erreurs)}`);
  const variantes = vus2.filter((v) => v.repasse);
  verifier(variantes.length === deB.length + 3 && variantes.every((v) => v.forme && v.forme !== 'ar-fr' || v.forme === null), 'variantes : ' + JSON.stringify(variantes.slice(0, 3)));
  obs.push(`entraînement libre : ${vus2.length - variantes.length} cartes notées « À revoir », chacune revenue une fois après deux autres sous une autre forme (${[...new Set(variantes.map((v) => v.forme || 'règle'))].join(', ')}), aucune échéance, erreur ni révision comptée`);
  await p.context().close();
  // 3. deux ouvertures le même jour, plafond de 30 révisions : la seconde n'en propose plus
  const quarante = MOTS.mots.slice(0, 40).map((m) => m.ar);
  const cartes40 = Object.fromEntries(quarante.map((x) => [x, { box: 1, due: auj, ok: 0, ko: 0 }]));
  p = await ouvrir(neuf({ cartes: cartes40, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: 30 } }), '#/cartes');
  const avant = await p.locator('.grand-chiffre').innerText();
  await p.getByRole('button', { name: /Commencer/ }).click();
  const vus3 = await reviserTout(p, 2);
  e = await lireEtat(p);
  await p.context().close();
  const q = await ouvrir(e, '#/cartes');
  const apres = await q.locator('.grand-chiffre').innerText(), attente = await q.locator('[data-plafond]').getAttribute('data-plafond');
  await capture(q, 'V19-plafond');
  await q.goto(URL + '#/'); await q.waitForTimeout(300);
  const accueil = await q.locator('.indicateur').nth(1).innerText();
  verifier(vus3.length === 30 && (e.revues || {})[auj] === 30 && /^0/.test(apres) && attente === '10' && /^0/.test(accueil),
    `deux ouvertures : 1re ${avant} (${vus3.length} revues), 2e « ${apres} », en attente ${attente}, accueil « ${accueil} »`);
  obs.push(`plafond 30 : 1re ouverture ${avant.replace(/\s+/g, ' ')}, 30 revues ; 2e ouverture : 0 à réviser, 10 en attente (avant le lot 4 : 10 de plus)`);
  // 4. retour après 12 jours : 80 cartes en retard ; Rappel de séance (20 au plus) puis onglet Cartes, total du jour ≤ 60
  const quatreVingts = MOTS.mots.slice(0, 80).map((m) => m.ar);
  const cartes80 = Object.fromEntries(quatreVingts.map((x) => [x, { box: 1, due: jours(auj, -10), ok: 0, ko: 0 }]));
  p = await ouvrir(neuf({ cartes: cartes80, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: 60 }, jours: [jours(auj, -12)], seances: { 'A-001': { date: jours(auj, -12) } } }), '#/');
  const bandeau = await p.locator('.retour-absence').count(), indic = await p.locator('.indicateur').nth(1).innerText();
  await p.goto(URL + '#/seance/B-001'); await p.waitForTimeout(400);
  await p.getByRole('button', { name: 'Commencer', exact: true }).click();
  const vus4 = await reviserTout(p, 2);
  e = await lireEtat(p);
  await p.context().close();
  const r = await ouvrir(e, '#/cartes');
  const reste = await r.locator('.grand-chiffre').innerText();
  const revu = Object.entries(e.cartes).filter(([, c]) => c.due > auj);
  verifier(bandeau === 1 && /^60/.test(indic) && vus4.length === 20 && (e.revues || {})[auj] === 20 && new RegExp(`^${60 - 20}`).test(reste) && revu.length === 20 && revu.every(([, c]) => c.due === jours(auj, 3) && c.box === 2 && c.ok === 1),
    `absence : bandeau ${bandeau}, accueil « ${indic.replace(/\s+/g, " ")} », Rappel ${vus4.length}, revues ${JSON.stringify(e.revues)}, Cartes « ${reste.replace(/\s+/g, " ")} »`);
  obs.push(`absence de 12 jours, 80 cartes en retard : « Bon retour », accueil ${indic.replace(/\s+/g, ' ')} ; Rappel : 20 ; Cartes ensuite : ${reste.replace(/\s+/g, ' ')} (60 − 20) ; chaque carte revue une fois (boîte 2, échéance dans 3 jours comptée depuis aujourd’hui)`);
  // 5. à distance, la forme ratée : بَابٌ raté à l'écrit revient à écrire ; écrit juste, la raison sort de la liste
  const bab = 'بَابٌ';
  p = await ouvrir(neuf({ cartes: { [bab]: { box: 1, due: auj, ok: 0, ko: 1 } }, erreurs: { [bab]: 1 }, raisons: { [bab]: { mod: 'ecriture', le: jours(auj, -1), src: 'revision' } } }), '#/cartes');
  await p.getByRole('button', { name: /Commencer/ }).click();
  await p.getByRole('button', { name: 'Je ne sais pas' }).waitFor();
  for (const l of ['ب', 'ا', 'ب']) await p.locator('.tuiles button:not([disabled])', { hasText: l }).first().click();
  await p.getByRole('button', { name: 'Vérifier' }).click();
  const juste = await p.locator('.retour.juste').count();
  await p.locator('.notes button.note', { hasText: 'Bien' }).click(); await p.waitForTimeout(200);
  e = await lireEtat(p);
  verifier(juste === 1 && !e.raisons?.[bab] && !e.erreurs[bab] && e.cartes[bab].box === 2, `reprise à l'écrit : juste ${juste}, ${JSON.stringify(e.raisons)}, ${JSON.stringify(e.cartes[bab])}`);
  obs.push('بَابٌ raté à l’écrit la veille : revient comme carte à écrire ; écrit juste puis « Bien » → raison et erreur retirées, boîte 2');
  return obs.join(' ; ');
};
// V10 / V12 : B-005, « Saluez votre voisin » joué dans l'écran. Les exercices d'avant sont répondus justes.
async function jusquA(p, s, cible) {
  const tous = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })));
  for (;;) {
    await p.locator('[data-item]').first().waitFor();
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    if (id === cible) return tous.find((x) => x.id === id);
    await repondre(p, tous.find((x) => x.id === id), true);
    const cont = p.getByRole('button', { name: 'Continuer' });
    if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(120);
  }
}
CAS.V12 = async () => {
  const s = seance('B-005'), cible = 'B-005.e8.1';
  const ouvrirExercice = async (nom) => {
    const p = await ouvrir(neuf({ enCours: { id: 'B-005', etape: 'entrainer', date: auj, tentative: nom } }), '#/seance/B-005');
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jusquA(p, s, cible);
    return p;
  };
  // 1. Salut seul → « À compléter », second essai proposé avant tout modèle ; second essai juste → le premier compte.
  const p = await ouvrirExercice('v12-a');
  await p.locator('textarea').fill('السَّلَامُ عَلَيْكُمْ');
  await p.getByRole('button', { name: 'Voir le corrigé' }).click();
  const v1 = await p.locator('[data-verdict]').getAttribute('data-verdict'), t1 = await texte(p);
  const modeles1 = await p.locator('[data-item] .bloc.accent').count();
  verifier(v1 === 'incomplet' && /Ajoutez une question sur son état/.test(t1) && !modeles1, `1er essai : ${v1} ; ${t1.slice(-300).replace(/\n/g, " | ")}`);
  await p.waitForTimeout(600); await capture(p, 'V12-premier-essai');
  await p.getByRole('button', { name: 'Réessayer' }).click();
  await p.locator('textarea').fill('السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟');
  await p.getByRole('button', { name: 'Vérifier mon second essai' }).click();
  const t2 = await texte(p);
  verifier(/Juste au second essai/.test(t2) && /Corrigé modèle/i.test(t2) && /يَا أَخِي sont facultatifs/.test(t2), 'second essai : ' + t2.slice(-400));
  await p.waitForTimeout(600); await capture(p, 'V12-second-essai');
  await p.getByRole('button', { name: 'Continuer' }).last().click(); await p.waitForTimeout(200);
  const e = await lireEtat(p), hist = e.historique?.[cible];
  verifier(hist && hist.pj === false && !hist.s && e.competences['B005.salutations']?.ko === 1, 'premier résultat non gardé : ' + JSON.stringify({ hist, c: e.competences['B005.salutations'] }));
  // 2. Phrase en plus → « À comparer », autoévaluation annoncée ; le choix est noté « auto », pas réussite vérifiée.
  const q = await ouvrirExercice('v12-b');
  await q.locator('textarea').fill('السَّلَامُ عَلَيْكُمْ، هَذَا كِتَابٌ، كَيْفَ حَالُكَ؟');
  await q.getByRole('button', { name: 'Voir le corrigé' }).click();
  const v2 = await q.locator('[data-verdict]').getAttribute('data-verdict');
  verifier(v2 === 'a-comparer' && await q.locator('[data-autoeval]').count() && /هَذَا كِتَابٌ/.test(await texte(q)), 'phrase en plus : ' + v2);
  await q.waitForTimeout(600); await capture(q, 'V12-a-comparer');
  const okAvant = (await lireEtat(q)).competences?.['B005.salutations']?.ok || 0;
  await q.getByRole('button', { name: 'Ma réponse convient' }).click(); await q.waitForTimeout(200);
  const e2 = await lireEtat(q), h2 = e2.historique?.[cible];
  verifier(h2 && h2.s === 'auto' && (e2.competences?.['B005.salutations']?.ok || 0) === okAvant, 'autoévaluation comptée comme réussite : ' + JSON.stringify({ h2, c: e2.competences?.['B005.salutations'] }));
  return `salut seul : « À compléter », second essai sans modèle ; second essai juste : « Juste au second essai », modèle expliqué, premier résultat gardé (faux, 1 erreur de compétence) ; phrase en plus : « À comparer », autoévaluation annoncée, notée « auto » (aucune réussite vérifiée)`;
};
// V14 : rater مَنْ (B-002) fait revenir, en fin de série, une autre question sur le même choix (variante), sans compter deux fois.
CAS.V14 = async () => {
  const s = seance('B-002'), cible = 'B-002.e1.1';
  const tous = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })));
  const p = await ouvrir(neuf({ enCours: { id: 'B-002', etape: 'entrainer', date: auj, tentative: 'v14' } }), '#/seance/B-002');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const item = await jusquA(p, s, cible);
  const imgAvant = await p.locator('.centre svg[aria-label]').first().getAttribute('aria-label');
  await repondre(p, item, false); // مَا au lieu de مَنْ
  await p.getByRole('button', { name: 'Continuer' }).last().click(); await p.waitForTimeout(150);
  let aide = 0;
  for (let n = 0; n < 9 && !(await p.locator('[data-variante]').count()); n++) {
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    if (await p.locator('[data-essai="aide"]').count()) { aide++; verifier(id === cible && n === 2, `essai aidé : ${id}, ${n} activités après`); }
    await repondre(p, tous.find((x) => x.id === id), true);
    const cont = p.getByRole('button', { name: 'Continuer' });
    if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(150);
  }
  verifier(aide === 1, `essais aidés : ${aide}`);
  verifier(await p.locator('[data-variante]').count(), 'aucune variante après l’erreur sur مَنْ');
  const t = await texte(p), imgApres = await p.locator('.centre svg[aria-label]').first().getAttribute('aria-label');
  verifier(/Nouvel essai : même point, autre question/i.test(t) && /مَنْ/.test(t) && /مَا/.test(t), 'variante sans le même choix : ' + t.replace(/\n/g, ' | ').slice(0, 300));
  verifier(imgApres === 'un garçon' && imgApres !== imgAvant, `image de la variante : ${imgAvant} → ${imgApres}`);
  await capture(p, 'V14-variante');
  await repondre(p, { ...item, ...item.variante }, true);
  await p.waitForTimeout(200);
  const e = await lireEtat(p), c = e.competences?.['B002.choix'];
  verifier(c?.ko === 1 && e.historique?.[cible]?.pj === false, 'erreur comptée deux fois ou effacée : ' + JSON.stringify({ c, h: e.historique?.[cible] }));
  return `مَا choisi pour « un homme » → un essai avec un coup de pouce, puis « Nouvel essai : même point, autre question » (image : ${imgApres}, choix مَنْ / مَا) ; réponse juste à la variante : l'erreur reste comptée une fois, le premier essai reste faux`;
};
// V16 : A-001, A-002, A-005, B-006 jouées dans le navigateur ; avant chaque réponse, l'écran (hors options) ne montre pas la réponse.
CAS.V16 = async () => {
  const reponse = (it) => (['qcm', 'completer', 'ecoute', 'erreur'].includes(it.forme) && it.choix ? it.choix[it.rep] : it.forme === 'ecrire' ? it.rep : null);
  const mots = (x) => String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z-]+/).map((m) => m.replace(/-/g, '')).filter(Boolean);
  const voy = (x) => x.replace(/[ـ؟،.!?\s]/g, '');
  // une lettre seule (« par quelle lettre finit وَلَدٌ ? ») n'est visible que si elle est écrite à part, pas dans le mot à analyser
  const montre = (ecran, c) => (/[\u0621-\u064A]/.test(c) ? (voy(c).length === 1 ? ecran.split(/[\s،؟.!:()«»]+/).includes(c) : voy(ecran).includes(voy(c))) : ((a, b) => a.some((_, i) => b.every((m, k) => a[i + k] === m)))(mots(ecran), mots(c)));
  let vus = 0;
  const controler = async (p, it) => {
    const rep = reponse(it);
    if (!rep || (it.forme === 'ecrire' && /copi/i.test(it.consigne || ''))) return;
    const ecran = await p.evaluate(() => { // texte et noms d'images de l'écran, sans les boutons de réponse
      const m = document.querySelector('main').cloneNode(true);
      m.querySelectorAll('button, .tuiles, .choix, .phrase-erreur, .colonnes, .tri-cols').forEach((x) => x.remove());
      return [m.innerText, ...[...m.querySelectorAll('[aria-label]')].map((x) => x.getAttribute('aria-label'))].join(' \n ');
    });
    vus++;
    if (montre(ecran, rep) && !(it.choix || []).every((c) => montre(ecran, c))) throw new Error(`${it.id} : la réponse « ${rep} » est visible avant validation`);
  };
  const jouer = async (p, items) => {
    for (const it of items) {
      await p.locator('h2.consigne').first().waitFor();
      const id = await p.locator('[data-item]').first().getAttribute('data-item');
      const item = items.find((x) => x.id === id) || it;
      await controler(p, item);
      await repondre(p, item, true);
      const cont = p.getByRole('button', { name: 'Continuer' });
      if (await cont.count()) await cont.last().click();
      await p.waitForTimeout(100);
    }
  };
  for (const sid of ['A-001', 'A-002', 'A-005', 'B-006']) {
    const s = seance(sid);
    const ex = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })));
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: auj, tentative: 'v16-' + sid } }), '#/seance/' + sid);
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouer(p, ex);
    const q = await ouvrir(neuf({ enCours: { id: sid, etape: 'verifier', date: auj, tentative: 'v16q-' + sid } }), '#/seance/' + sid);
    await q.getByRole('button', { name: /Reprendre/ }).click();
    await jouer(q, s.quiz);
  }
  return `${vus} questions contrôlées à l'écran (exercices et quiz de A-001, A-002, A-005, B-006) : aucune réponse visible hors des options`;
};
// V17 : les révisions R-001 à R-005, composées à partir des séances construites.
CAS.V17 = async () => {
  const ids = fs.readdirSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'seances')).filter((f) => /^[AB]-/.test(f)).map((f) => f.slice(0, -5));
  const pool = Object.fromEntries(ids.flatMap((id) => { const s = seance(id); return [...s.quiz, ...s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })))].map((it) => [it.id, it]); }));
  const jouer = async (p, juste, vus = []) => { // joue l'étape en cours jusqu'à l'écran suivant ; juste(item) décide de la réponse
    for (;;) {
      await p.waitForTimeout(150);
      if (!(await p.locator('[data-item]').count())) return vus;
      const id = await p.locator('[data-item]').first().getAttribute('data-item'), it = pool[id];
      vus.push({ id, consigne: await p.locator('h2.consigne').first().innerText() });
      await repondre(p, it, juste(it));
      const cont = p.getByRole('button', { name: 'Continuer' });
      if (await cont.count()) await cont.last().click();
    }
  };
  const index = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8'));
  const r = [];
  // R-001 : sources = séances de grammaire du tome 1, leçons 1 à 12 (fiches T1-GRAM-L1 à L12)
  const attendues = ids.filter((id) => { const s = seance(id); return s.type === 'grammaire' && +(/-L(\d+)/.exec(s.fiche)?.[1]) <= 12; });
  let p = await ouvrir(neuf({ enCours: { id: 'R-001', etape: 'comprendre', date: auj } }), '#/seance/R-001');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  const liens = (await p.locator('a', { hasText: 'Refaire cette séance' }).evaluateAll((l) => l.map((a) => a.getAttribute('href').split('/').pop()))).sort();
  verifier(JSON.stringify(liens) === JSON.stringify(attendues.sort()), `R-001 : sources ${liens} au lieu de ${attendues}`);
  r.push(`R-001 : sources ${liens.join(', ')}`);
  // R-002 : vide (aucune leçon 13 à 23 construite), puis alimentée par une copie fictive de leçon 13
  verifier(index.seances.find((x) => x.id === 'R-002').vide === true, 'R-002 non marquée vide');
  p = await ouvrir(neuf(), '#/seance/R-002');
  verifier(/pas encore construites/.test(await texte(p)), 'R-002 vide : ' + (await texte(p)).slice(0, 200));
  const fictive = { ...seance('B-006'), id: 'B-900', n: 22, fiche: 'T1-GRAM-L13', titre_fr: 'Copie fictive (leçon 13)' };
  const avant = async (ctx) => {
    await ctx.route('**/content/fr/index.json', async (rt) => { const i = JSON.parse(JSON.stringify(index)); i.seances.find((x) => x.id === 'R-002').vide = false;
      i.seances.push({ id: 'B-900', n: 22, module: 'B', semaine: 5, type: 'grammaire', titre_fr: fictive.titre_fr, titre_ar: fictive.titre_ar }); await rt.fulfill({ json: i }); });
    await ctx.route('**/content/fr/seances/B-900.json', (rt) => rt.fulfill({ json: fictive }));
  };
  p = await ouvrir(neuf({ enCours: { id: 'R-002', etape: 'comprendre', date: auj } }), '#/seance/R-002', { avant, serviceWorkers: 'block' });
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  const t2 = await texte(p), l2 = await p.locator('a', { hasText: 'Refaire cette séance' }).evaluateAll((l) => l.map((a) => a.getAttribute('href')));
  verifier(/Copie fictive/.test(t2) && l2.length === 1 && l2[0].endsWith('B-900'), 'R-002 alimentée : ' + l2);
  await capture(p, 'V17-R002-alimentee');
  r.push('R-002 : vide (« pas encore construites »), puis alimentée par la seule copie fictive de leçon 13');
  // R-003 : lecture et écriture à parts égales dans les 12 exercices vérifiables
  p = await ouvrir(neuf({ enCours: { id: 'R-003', etape: 'entrainer', date: auj } }), '#/seance/R-003');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const v3 = (await jouer(p, () => true)).filter((x) => !/hors score/.test(x.consigne)).slice(0, 12);
  const lect = v3.filter((x) => x.id.startsWith('B-')).length, ecr = v3.filter((x) => x.id.startsWith('A-')).length;
  verifier(lect === 6 && ecr === 6, `R-003 : ${lect} lecture / ${ecr} écriture`);
  r.push(`R-003 : ${lect} exercices de lecture, ${ecr} d'écriture`);
  // R-004 : réponse écrite à un modèle entendu (forme « oral », MAD-010) et écrit présentés « hors score » ; ratés exprès, quiz juste → séance validée à 100 %
  p = await ouvrir(neuf({ enCours: { id: 'R-004', etape: 'entrainer', date: auj } }), '#/seance/R-004');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const v4 = await jouer(p, (it) => !['oral', 'redaction'].includes(it.forme));
  const hors = v4.filter((x) => /hors score/.test(x.consigne));
  verifier(hors.length === 2 && hors.every((x) => ['oral', 'redaction'].includes(pool[x.id].forme)), 'R-004 : activités hors score ' + JSON.stringify(hors.map((x) => x.id)));
  const quizBtn = p.getByRole('button', { name: /quiz|Vérifier|Commencer/i });
  if (await quizBtn.count()) await quizBtn.first().click();
  const q4 = await jouer(p, () => true);
  await p.waitForTimeout(400);
  const e4 = (await lireEtat(p)).seances['R-004'];
  verifier(q4.length && e4 && e4.pct === 100 && e4.dernier?.verdict === 'valide', 'R-004 : ' + JSON.stringify(e4));
  r.push(`R-004 : ${hors.map((x) => pool[x.id].forme).join(' et ')} « hors score », ratés ; quiz de ${q4.length} questions juste → ${e4.dernier.verdict}, ${e4.pct} %`);
  r.push('R-005 : diagnostic partiel tant que le tome 1 est incomplet (cas T14)');
  return r.join(' ; ');
};
// G5 : révisions au format V4. Comprendre montre les pièges des exemples corrigés (contrastes) des séances reprises ;
// après une réponse, le conseil « pour une question semblable » vient de la séance d'origine de l'item.
CAS.G5revision = async () => {
  const ids = fs.readdirSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'seances')).filter((f) => /^[AB]-/.test(f)).map((f) => f.slice(0, -5));
  const sources = ids.map(seance).filter((s) => s.type === 'grammaire' && +(/-L(\d+)/.exec(s.fiche)?.[1]) <= 12);
  const contrastes = sources.flatMap((s) => (s.exemples_corriges || []).flatMap((n) => n.items.filter((x) => x.sorte === 'contraste')));
  let p = await ouvrir(neuf({ enCours: { id: 'R-001', etape: 'comprendre', date: auj } }), '#/seance/R-001');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  const pieges = await p.locator('[data-piege]').evaluateAll((l) => l.map((x) => x.getAttribute('data-piege')));
  verifier(contrastes.length > 0 && JSON.stringify(pieges.sort()) === JSON.stringify(contrastes.map((x) => x.id).sort()), `R-001 : pièges ${pieges} au lieu de ${contrastes.map((x) => x.id)}`);
  for (const d of await p.locator('details.reprise > summary').all()) await d.click(); // MAD-016 : l'essentiel de chaque séance est replié
  for (const d of await p.locator('[data-pieges] summary').all()) await d.click();
  const tp = await texte(p);
  verifier(contrastes.every((x) => tp.includes(x.raisonnement.at(-1).slice(0, 30))), 'R-001 : texte du piège absent');
  await capture(p, 'G5-R001-pieges');
  await p.context().close();
  // une réponse fausse dans les exercices : le conseil affiché est celui de la séance d'origine
  const pool = Object.fromEntries(sources.flatMap((s) => [...s.quiz, ...s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })))].map((it) => [it.id, { ...it, _s: s }])));
  p = await ouvrir(neuf({ enCours: { id: 'R-001', etape: 'entrainer', date: auj } }), '#/seance/R-001');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await p.locator('[data-item]').first().waitFor();
  const id = await p.locator('[data-item]').first().getAttribute('data-item'), it = pool[id];
  await repondre(p, it, false); await p.waitForTimeout(200);
  const attendu = it._s.conseils[it.comp || it._s.competence];
  const vu = (await p.locator('[data-conseil]').count()) ? await p.locator('[data-conseil]').first().innerText() : '';
  verifier(attendu && vu.includes(attendu.slice(0, 25)), `${id} : conseil « ${vu} » au lieu de « ${attendu} »`);
  await capture(p, 'G5-R001-conseil');
  return `R-001 : ${pieges.length} pièges repris des exemples corrigés (${sources.map((s) => s.id).join(', ')}) ; ${id} raté → conseil de ${it._s.id} affiché`;
};
// Son simulé (MAD-011 : remplace l'ancienne voix arabe simulée ; mêmes noms de modes, même sens pour l'élève).
// L'appli ne lit plus que ses fichiers : le faux lecteur audio remplace window.Audio et note le texte de chaque fichier
// réellement « émis » (démarré) dans window.__parles. « parlante » (démarre puis finit), « muette » (ne démarre jamais),
// « panne » (erreur aussitôt), « interrompue » (démarre puis s'arrête sans finir), « tardive » (part au bout de 3 s),
// « retard » (sons indisponibles à l'ouverture, revenus quand le test appelle window.__arriveeVoix(), comme une connexion
// retrouvée), « absente » (aucun faux lecteur : les vrais fichiers si le cas charge le catalogue, sinon aucun son).
// Dans tous les modes, la voix de l'appareil est un piège : tout appel est compté dans window.__voixAppelee (C3, MAD-011).
const voixSimulee = (mode) => `(() => {
  window.__voixAppelee = 0; window.__parles = [];
  const piege = () => { window.__voixAppelee++; throw new Error('voix de l’appareil appelée'); };
  window.SpeechSynthesisUtterance = class { constructor() { piege(); } };
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => { window.__voixAppelee++; return [{ name: 'Simulée', lang: 'ar-SA' }]; }, speak: piege, cancel() {}, pause() {}, resume() {}, speaking: false, addEventListener() {}, onvoiceschanged: null } });
  if (${mode === 'absente'}) return;
  window.__sonsSimules = '${mode}';
  const f0 = window.fetch.bind(window); let carte = {};
  f0('content/fr/sons.json').then((r) => r.json()).then((j) => { carte = Object.fromEntries(Object.values(j.sons).map((x) => [x.fichier, x.ar])); }).catch(() => {});
  if (${mode === 'retard'}) window.fetch = (u, ...r) => (String(u).includes('sons.json') && !window.__voixArrivee ? Promise.reject(new TypeError('hors ligne')) : f0(u, ...r));
  window.__arriveeVoix = () => { window.__voixArrivee = true; window.dispatchEvent(new Event('online')); };
  const mode = '${mode}';
  window.Audio = class { constructor(src) { this.src = src; this.t = []; }
    pause() { this.coupe = true; this.t.forEach(clearTimeout); }
    plus(f, ms) { this.t.push(setTimeout(() => { if (!this.coupe) f(); }, ms)); }
    play() { const texte = carte[this.src] ?? this.src;
      if (mode === 'parlante' || mode === 'retard') this.plus(() => { window.__parles.push(texte); this.onplaying?.(); this.plus(() => this.onended?.(), 50); }, 20);
      if (mode === 'panne') this.plus(() => this.onerror?.(), 20);
      if (mode === 'interrompue') this.plus(() => { this.onplaying?.(); }, 20); // démarre, puis plus rien : jamais de fin
      if (mode === 'tardive') this.plus(() => { window.__parles.push(texte); this.onplaying?.(); this.plus(() => this.onended?.(), 100); }, 3000);
      return Promise.resolve(); } };
})()`;
// MAD-001 F1 : une dictée écrite (libre + audio) sans voix utilisable n'est jamais jugée : clavier juste ou faux, ou papier.
// Témoin : avec une voix qui parle, la même dictée juste est créditée.
const avantItem = (s, cible) => { const r = {}; for (const g of s.exercices) for (const it of g.items) { if (it.id === cible) return r; r[it.id] = { juste: true }; } return r; }; // cible absente : tous les exercices
CAS.F1dictee = async () => {
  const obs = [];
  const cas = [['A-004', 'A-004.e5.1'], ['A-004', 'A-004.e5.2'], ['A-015', 'A-015.e5.1']];
  const essais = [['absente', 'juste'], ['absente', 'faux'], ['absente', 'papier'], ['muette', 'juste'], ['panne', 'juste'], ['panne', 'papier'], ['parlante', 'juste']];
  for (const [sid, cible] of cas) {
    const s = seance(sid), item = s.exercices.flatMap((g) => g.items).find((x) => x.id === cible);
    for (const [mode, rep] of essais) {
      const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: `f1${mode}${rep}`, reponses: avantItem(s, cible) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
      await p.getByRole('button', { name: /Reprendre/ }).click();
      await p.locator(`[data-item="${cible}"]`).waitFor();
      if (mode !== 'parlante') await p.locator('[data-ecoute="a-verifier"]').waitFor({ timeout: 8000 });
      else await p.locator(`[data-item="${cible}"][data-entendu]`).waitFor({ timeout: 4000 }); // témoin : répond une fois le son entendu jusqu'au bout (F1, contre-audit)
      if (rep === 'papier') { await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'Juste', exact: true }).click(); }
      else await repondre(p, { ...item, forme: 'libre' }, rep === 'juste');
      const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
      await p.waitForTimeout(250);
      const e = await lireEtat(p), c = e.competences?.[item.comp], r = e.enCours?.reponses?.[cible], h = e.historique?.[cible];
      if (mode === 'parlante') verifier(c?.ok === 1 && !r?.statut && !e.ecoutes?.[cible], `${cible} témoin voix parlante : ${JSON.stringify({ c, r, ecoute: e.ecoutes?.[cible] })}`);
      else verifier(!c && r?.statut === 'non-juge' && h?.s === 'non-juge' && e.ecoutes?.[cible], `${cible} voix ${mode}, ${rep} : ${JSON.stringify({ c, r, h, ecoute: e.ecoutes?.[cible] })}`);
      await p.context().close();
    }
    obs.push(`${cible} : sans voix (absente, muette, panne ; clavier juste, faux, papier) non jugée, à vérifier, compétence intacte ; voix parlante : créditée`);
  }
  return obs.join(' ; ');
};
// MAD-009 : lecteur commun et sons intégrés. Dictée A-004.e5.1 (fichier جَيْبٌ) : réussite, retard, piste trop lente,
// illisible, absente, silence ; hors ligne ; sons revenus après l'ouverture ; diagnostic ; séries de la leçon.
// MAD-011 (C3) : « fichier absent » n'est plus rattrapé par la voix de l'appareil (ancien attendu : crédité) ; il reste
// hors score. La voix de l'appareil est piégée dans chaque essai : aucun appel admis.
CAS.MAD009son = async () => {
  const sid = 'A-004', cible = 'A-004.e5.1', s = seance(sid), item = s.exercices.flatMap((g) => g.items).find((x) => x.id === cible);
  const mp3 = '**/sons/A-004.e5.1.mp3', obs = [], fautes = [];
  const essais = [
    ['fichier', 'absente', null, true],
    ['retard 2 s', 'absente', (c) => c.route(mp3, async (r) => { await new Promise((f) => setTimeout(f, 2000)); r.continue(); }), true],
    ['trop lent (7 s)', 'absente', (c) => c.route(mp3, async (r) => { await new Promise((f) => setTimeout(f, 7000)); r.continue().catch(() => {}); }), false],
    ['illisible', 'absente', (c) => c.route(mp3, (r) => r.fulfill({ status: 200, contentType: 'audio/mpeg', body: 'pas un mp3' })), false],
    ['fichier absent (404), aucun repli sur la voix', 'absente', (c) => c.route(mp3, (r) => r.fulfill({ status: 404, body: '' })), false],
    ['son muet (ne démarre jamais)', 'muette', null, false],
  ];
  for (const [nom, mode, avant, credite] of essais) {
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'son' + nom, reponses: avantItem(s, cible) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee(mode), avant, sons: true });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await p.locator(`[data-item="${cible}"]`).waitFor();
    if (credite) await p.locator(`[data-item="${cible}"][data-entendu]`).waitFor({ timeout: 6000 });
    else { await p.locator('[data-ecoute="a-verifier"]').waitFor({ timeout: 9000 }); if (!(await p.locator('[data-tester-son]').count())) fautes.push(`${nom} : pas de « Tester le son »`); }
    await repondre(p, { ...item, forme: 'libre' }, true);
    const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(250);
    const e = await lireEtat(p), c = e.competences?.[item.comp], r = e.enCours?.reponses?.[cible];
    const ok = credite ? c?.ok === 1 && !r?.statut && !e.ecoutes?.[cible] : !c && r?.statut === 'non-juge' && e.ecoutes?.[cible];
    if (!ok) fautes.push(`${nom} : ${JSON.stringify({ c, r })}`);
    if (await p.evaluate(() => window.__voixAppelee)) fautes.push(`${nom} : voix de l’appareil appelée`);
    obs.push(`${nom} → ${credite ? 'entendue, jugée' : 'à reprendre, hors score'}`);
    await p.context().close();
  }
  // Hors ligne, voix de l'appareil absente : le fichier en cache se lit.
  const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'horsligne', reponses: avantItem(s, cible) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee('absente'), sons: true });
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.waitForFunction(async () => (await caches.keys()).length && !!(await caches.match('sons/A-004.e5.1.mp3')), null, { timeout: 30000 });
  await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(600);
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await p.locator(`[data-item="${cible}"][data-entendu]`).waitFor({ timeout: 6000 }).then(() => obs.push('hors ligne sans voix : fichier en cache lu jusqu’au bout'), () => fautes.push('hors ligne : fichier non lu'));
  // Les 29 fichiers de MAD-009, hors ligne : chacun lu jusqu'au bout (événement « ended ») ; le catalogue entier : CAS.MAD011.
  const [lus, tous] = await p.evaluate(async () => { const cat = await (await fetch('content/fr/sons.json')).json(); let ok = 0;
    const s29 = Object.values(cat.sons).filter((x) => /^sons\/(A-004\.(e1\.[123]|e5\.[12]|q[378])|L0[567]\.(nom|a|u|i|aa|uu|ii))\.mp3$/.test(x.fichier));
    for (const x of s29) ok += await new Promise((f) => { const a = new Audio(x.fichier); a.onended = () => f(1); a.onerror = () => f(0); setTimeout(() => f(0), 8000); a.play().catch(() => f(0)); });
    return [ok, s29.length]; });
  if (lus !== tous || tous !== 29) fautes.push(`hors ligne : ${lus} fichiers lus sur ${tous}`); else obs.push(`hors ligne : ${lus} fichiers sur ${tous} lus jusqu’au bout`);
  await capture(p, 'MAD009-hors-ligne');
  await p.context().close();
  // Sons revenus après l'ouverture (A-015.e5.1 ; catalogue non chargé à l'ouverture, repris au retour du réseau) : la commande apparaît, la réponse commencée reste.
  const s6 = seance('A-015'), c6 = 'A-015.e5.1';
  const q = await ouvrir(neuf({ enCours: { id: 'A-015', etape: 'entrainer', date: J1, tentative: 'retard', reponses: avantItem(s6, c6) } }), '#/seance/A-015', { horloge: J1 + 'T10:00:00', init: voixSimulee('retard'), sons: true });
  await q.getByRole('button', { name: /Reprendre/ }).click();
  await q.locator(`[data-item="${c6}"] [data-attente-son]`).waitFor();
  await q.locator('#libre').fill('بَيْتٌ');
  await q.evaluate(() => window.__arriveeVoix());
  await q.locator(`[data-item="${c6}"] .son-grand`).waitFor({ timeout: 3000 }).catch(() => fautes.push('voix arrivée : pas de bouton Écouter'));
  if ((await q.locator('#libre').inputValue()) !== 'بَيْتٌ') fautes.push('voix arrivée : réponse effacée');
  else obs.push('voix arrivée après l’ouverture : bouton ajouté, réponse gardée');
  await q.context().close();
  // Diagnostic visible dans Réglages.
  const g = await ouvrir(neuf(), '#/reglages/son', { init: voixSimulee('absente'), sons: true });
  await g.locator('[data-tester-son]').first().click();
  const diag = await g.locator('[data-diagnostic]').first().getAttribute('data-diagnostic', { timeout: 8000 }).catch(() => '');
  if (!/Son intégré : lu jusqu’au bout/.test(diag) || /voix/i.test(diag) || await g.evaluate(() => window.__voixAppelee)) fautes.push('diagnostic : ' + diag); else obs.push(`diagnostic : « ${diag} »`);
  await g.context().close();
  // Leçon A-004 : séries Nom / Son / Mot (une visible), comparaison ح/خ. Une lettre nue touchée fait entendre son nom,
  // jamais une consonne nue (MAD-011, fiche : « formes nues … nom de la lettre » ; remplace « aucune lettre nue écoutable »).
  const l = await ouvrir(neuf({ enCours: { id: sid, etape: 'comprendre', date: J1, tentative: 'lecon' } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante'), sons: true });
  await l.getByRole('button', { name: /Reprendre/ }).click();
  await avancer(l, s, '[data-serie]');
  const seriesVisibles = await l.locator('[data-serie]').count(); // une lettre par écran : ج, puis ح
  await l.locator('[data-continuer]').click(); await l.locator('[data-serie]').first().waitFor();
  await l.locator('[data-serie="Son"]').first().click();
  const sons = await l.locator('.series-sons').first().locator('.ar').count();
  const nues = await l.evaluate(() => [...document.querySelectorAll('.ecoutable')].map((e) => e.textContent.trim()).filter((t) => /^[\sـ]*[ء-ي][\sـ]*$/.test(t)));
  await l.locator('.ecoutable').filter({ hasText: /^[\sـ]*ح[\sـ]*$/ }).first().click(); await l.waitForTimeout(400);
  const ditNue = await l.evaluate(() => window.__parles.at(-1));
  await l.locator('.series-sons').first().scrollIntoViewIfNeeded(); await l.waitForTimeout(1500); // fin des animations d'apparition
  await capture(l, 'MAD009-lecon-series');
  let series = seriesVisibles; await avancer(l, s, '[data-contraste]', async () => { series += await l.locator('[data-serie]').count(); });
  const paires = await l.locator('[data-contraste] [data-paire]').count();
  // MAD-013 : la série « Son » a les 7 positions (3 brèves, 3 longues, soukoun أَ…ْ), comme la fiche de la lettre.
  if (series !== 9 || seriesVisibles !== 3 || paires !== 1 || sons !== 7 || ditNue !== 'حَاءٌ') fautes.push(`leçon : ${JSON.stringify({ series, seriesVisibles, paires, sons, nues: nues.length, ditNue })}`);
  else obs.push(`leçon : 3 lettres × 3 séries (une visible), 7 positions dans « Son », paires ح/خ une à la fois ; ${nues.length} lettres nues à toucher, ح touchée → son nom ${ditNue}, jamais une consonne nue`);
  await l.context().close();
  verifier(!fautes.length, fautes.join(' ‖ '));
  return obs.join(' ; ');
};
// MAD-009 étape 3 : parcours pédagogique des pilotes (A-004 avec ses sons, voix de l'appareil absente ; B-001 ; A-001 q3, q5, q7).
CAS.MAD009pedagogie = async () => {
  const obs = [], fautes = [], o = { horloge: J1 + 'T10:00:00', init: voixSimulee('absente'), sons: true };
  const a4 = seance('A-004'), it = (s, id) => s.exercices.flatMap((g) => g.items.map((x) => ({ forme: g.forme, ...x }))).find((x) => x.id === id);
  // Leçon : paires ح/خ une à la fois.
  let p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'comprendre', date: J1, tentative: 'p1' } }), '#/seance/A-004', o);
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await avancer(p, a4, '[data-contraste]');
  const c = p.locator('[data-contraste]').first();
  const vues = [];
  for (let k = 0; k < 3; k++) { vues.push((await c.locator('[data-paire] .ar').allInnerTexts()).join('/')); if (k < 2) await c.locator('[data-paire-suivante]').click(); }
  if (vues.join(' ; ') !== 'حَ/خَ ; حِ/خِ ; حَالٌ/خَالٌ' || /null|undefined/.test(await c.innerText())) fautes.push('paires : ' + vues.join(' ; ') + ' | ' + (await c.innerText()).slice(-60)); else obs.push('leçon : حَ/خَ, puis حِ/خِ, puis حَالٌ/خَالٌ, une paire visible');
  await p.context().close();
  // Exemples corrigés : 3 par notion, un par écran ; correction cachée tant qu'on cherche, puis dévoilée (MAD-016).
  p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'exemples', date: J1, tentative: 'p2' } }), '#/seance/A-004', o);
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator('[data-exemple="A-004.x1"]').waitFor();
  const exVus = new Set(), devoiles = new Set();
  await avancer(p, a4, null, async () => { if (!(await p.locator('[data-exemple]').count())) return;
    const id = await p.locator('[data-exemple]').getAttribute('data-exemple'); exVus.add(id); if (await p.locator('.raisonnement:not([hidden])').count()) devoiles.add(id); });
  if (exVus.size !== 9 || devoiles.size !== 9) fautes.push(`exemples : ${exVus.size}, dévoilés ${devoiles.size}`); else obs.push('exemples : 3 notions × 3, un par écran, correction dévoilée après recherche');
  await capture(p, 'MAD009-A004-exemples');
  await p.context().close();
  // Exercices : écoute guidée ratée → réécoute des deux sons + explication, puis autre exemple (variante) ; sans modèle ; dictée de syllabe.
  p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'entrainer', date: J1, tentative: 'p3', reponses: avantItem(a4, 'A-004.e6.1') } }), '#/seance/A-004', o);
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const jouer = async (x, juste) => { await p.locator(`[data-item="${x.id}"]:not([data-variante])${x._v ? '' : ''}`).first().waitFor();
    await p.locator(`[data-item="${x.id}"][data-entendu]`).last().waitFor({ timeout: 6000 }); await repondre(p, x, juste); };
  const e61 = it(a4, 'A-004.e6.1');
  await jouer(e61, false);
  const cmp = p.locator('[data-item="A-004.e6.1"] [data-contraste]');
  if (!(await cmp.count()) || !/Réécoutez les deux/.test(await cmp.innerText()) || !/frotte/.test(await cmp.innerText()) || /null|undefined/.test(await cmp.innerText())) fautes.push('réécoute comparée après erreur absente ou abîmée : ' + (await cmp.innerText().catch(() => '')).slice(-60));
  await capture(p, 'MAD009-A004-reecoute');
  await p.getByRole('button', { name: 'Continuer' }).last().click();
  for (const id of ['A-004.e6.2', 'A-004.e7.1']) {
    const x = it(a4, id);
    if (id === 'A-004.e7.1') { await p.locator(`[data-item="${id}"]`).waitFor(); if (await p.locator(`[data-item="${id}"] .translit`).count()) fautes.push('sans modèle : translittération visible avant la réponse'); }
    await jouer(x, true); await p.getByRole('button', { name: 'Continuer' }).last().click(); await p.waitForTimeout(150);
  }
  for (let n = 0; n < 4 && !(await p.locator('[data-variante]').count()); n++) { // MAD-017 : l'essai aidé, puis deux questions
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    await jouer(it(a4, id), true); await p.getByRole('button', { name: 'Continuer' }).last().click(); await p.waitForTimeout(150);
  }
  await p.locator('[data-variante]').waitFor({ timeout: 5000 }).catch(() => fautes.push('pas d’autre exemple après l’erreur'));
  const autre = await p.locator('[data-variante] .choix').innerText().catch(() => '');
  if (!/خَا/.test(autre)) fautes.push('variante : ' + autre); else obs.push('erreur ح/خ : les deux sons réécoutés, différence expliquée, puis autre exemple (خَا) ; sans modèle : aucune translittération avant la réponse');
  await p.context().close();
  p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'entrainer', date: J1, tentative: 'p4', reponses: avantItem(a4, 'A-004.e8.1') } }), '#/seance/A-004', o);
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const e81 = it(a4, 'A-004.e8.1');
  await p.locator('[data-item="A-004.e8.1"][data-entendu]').waitFor({ timeout: 6000 });
  const tuiles = (await p.locator('.tuiles button').allInnerTexts()).join(' ');
  if (!['ح', 'ج', 'خ', 'ـِ'].every((t) => tuiles.includes(t))) fautes.push('dictée de syllabe, tuiles : ' + tuiles);
  await repondre(p, e81, true);
  const c81 = p.getByRole('button', { name: 'Continuer' }); if (await c81.count()) await c81.last().click(); await p.waitForTimeout(250);
  const e = await lireEtat(p);
  const r81 = e.enCours?.reponses?.['A-004.e8.1'];
  if (!r81 || r81.statut || !r81.juste) fautes.push('dictée de syllabe : ' + JSON.stringify({ r81, etape: e.enCours?.etape }));
  else obs.push('dictée de syllabe : signes jugés (ح, ج, خ et voyelles proposés), entendue puis créditée');
  await p.context().close();
  // B-001 : objet, écouter-répéter, autre objet, rôles inversés (مَا هَٰذَا؟), phrase sur un autre objet ; clavier ou papier.
  const b1 = seance('B-001');
  p = await ouvrir(neuf({ enCours: { id: 'B-001', etape: 'entrainer', date: J1, tentative: 'p5', reponses: avantItem(b1, 'B-001.e10.1') } }), '#/seance/B-001', { horloge: J1 + 'T10:00:00' });
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const vus = [];
  for (const id of ['B-001.e10.1', 'B-001.e10.2', 'B-001.e11.1', 'B-001.e11.2']) {
    const x = it(b1, id); await p.locator(`[data-item="${id}"]`).waitFor();
    vus.push(`${id}:${await p.locator(`[data-item="${id}"]`).locator('xpath=..').locator('.vignette').count()}`);
    await capture(p, 'MAD009-' + id);
    if (id === 'B-001.e11.1') { // papier : champ vide, corrigé, puis on se juge
      await p.getByRole('button', { name: 'Voir le corrigé' }).click();
      const t = await texte(p); if (!/ne met pas de verbe/.test(t)) fautes.push('B-001.e11.1 : explication absente');
      const b = p.getByRole('button', { name: /^(Juste|Réussi|Ma réponse est juste aussi)$/ }); if (await b.count()) await b.first().click();
    } else await repondre(p, x, true);
    const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click(); await p.waitForTimeout(150);
  }
  if (vus.some((v) => v.endsWith(':0'))) fautes.push('B-001 : objet non montré ' + vus.join(' ')); else obs.push('B-001 : 🖊️ répéter, 📖 répondre, 🔑 demander مَا هَٰذَا؟ (papier, explication), 🪑 autre phrase');
  await p.context().close();
  // A-001 : q3 et q7 jugent la coupure (bonne ou mauvaise), q5 compte les groupes ; plus d'ordre des lettres dicté.
  const a1 = seance('A-001');
  for (const q of a1.quiz.filter((x) => ['A-001.q3', 'A-001.q5', 'A-001.q7'].includes(x.id))) if (/puis|dans l'ordre/.test(q.consigne)) fautes.push(`${q.id} dicte l'ordre`);
  for (const juste of [true, false]) {
    p = await ouvrir(neuf({ enCours: { id: 'A-001', etape: 'verifier', date: J1, tentative: 'q' + juste } }), '#/seance/A-001', { horloge: J1 + 'T10:00:00' });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouerQuiz(p, a1.quiz, (x) => (['A-001.q3', 'A-001.q7'].includes(x.id) ? juste : true));
    await p.getByText('Bilan de la séance').waitFor();
    const d = await p.locator('[data-decision]').first().getAttribute('data-decision');
    if (!d.startsWith(juste ? '8/8' : '6/8')) fautes.push(`A-001 coupure ${juste ? 'juste' : 'fausse'} : ${d}`);
    if (juste) await capture(p, 'MAD009-A001-bilan');
    await p.context().close();
  }
  obs.push('A-001 : bonne coupure (بَا · بٌ, بَرْ · دٌ) 8/8 ; mauvais assemblage 6/8');
  verifier(!fautes.length, fautes.join(' ‖ '));
  return obs.join(' ; ');
};
// MAD-001 F1, contre-audit du 13 décembre 2026 : réponse donnée AVANT la détection d'une voix muette (600 ms, 2 s < 5 s),
// et cas voisins (après le délai, voix interrompue, voix qui part trop tard, événement tardif après changement de question).
// Chaque essai est isolé : un échec n'en masque pas un autre ; tous les échecs sont listés ensemble.
CAS.F1avantDelai = async () => {
  const obs = [], fautes = [];
  const cas = [['A-004', 'A-004.e5.1'], ['A-004', 'A-004.e5.2'], ['A-015', 'A-015.e5.1']];
  const essais = [['muette', 'juste', 600], ['muette', 'juste', 2000], ['muette', 'faux', 2000], ['muette', 'papier', 2000], ['muette', 'juste', 6000],
    ['interrompue', 'juste', 600], ['tardive', 'juste', 600], ['parlante', 'juste', 600]];
  for (const [sid, cible] of cas) {
    const s = seance(sid), items = s.exercices.flatMap((g) => g.items), k = items.findIndex((x) => x.id === cible), item = items[k], apres = items[k + 1];
    for (const [mode, rep, ms] of essais) {
      const nom = `${cible} voix ${mode}, ${rep} à ${ms} ms`;
      try {
        const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: `f1b${mode}${rep}${ms}`, reponses: avantItem(s, cible) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
        await p.getByRole('button', { name: /Reprendre/ }).click();
        await p.locator(`[data-item="${cible}"]`).waitFor();
        await p.waitForTimeout(ms);
        if (mode === 'parlante') await p.locator(`[data-item="${cible}"][data-entendu]`).waitFor({ timeout: 4000 });
        let horsScore;
        if (rep === 'papier') { await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'Juste', exact: true }).waitFor();
          horsScore = await p.locator('[data-ecoute-hors], [data-ecoute="a-verifier"]').count(); // vu AVANT de se juger
          await p.getByRole('button', { name: 'Juste', exact: true }).click(); }
        else { await repondre(p, { ...item, forme: 'libre' }, rep === 'juste'); horsScore = await p.locator('[data-ecoute-hors], [data-ecoute="a-verifier"]').count(); }
        const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
        if (apres) await p.locator(`[data-item="${apres.id}"]`).waitFor();
        await p.waitForTimeout(mode === 'tardive' ? 3500 : 300); // laisse arriver un événement tardif
        const e = await lireEtat(p), c = e.competences?.[item.comp], r = e.enCours?.reponses?.[cible], h = e.historique?.[cible];
        const rApres = apres && e.enCours?.reponses?.[apres.id];
        if (mode === 'parlante') {
          if (!(c?.ok === 1 && !r?.statut && !e.ecoutes?.[cible] && h?.n === 1 && !horsScore)) fautes.push(`${nom} (témoin) : ${JSON.stringify({ c, r, h, ecoute: e.ecoutes?.[cible], horsScore })}`);
        } else if (!(!c && r?.statut === 'non-juge' && h?.s === 'non-juge' && h?.n === 1 && e.ecoutes?.[cible] && !Object.keys(e.cartes || {}).length && horsScore)) {
          fautes.push(`${nom} : ${JSON.stringify({ c, r, h, ecoute: e.ecoutes?.[cible], cartes: Object.keys(e.cartes || {}), horsScore })}`);
        }
        if (rApres) fautes.push(`${nom} : la question suivante ${apres.id} a reçu une réponse sans qu'on y réponde : ${JSON.stringify(rApres)}`);
        await p.context().close();
      } catch (err) { fautes.push(`${nom} : ${err.message.split('\n')[0]}`); }
    }
    obs.push(`${cible} : muette (600 ms, 2 s, 6 s ; juste, faux, papier), interrompue, tardive → non jugée, à reprendre, rien de crédité ; témoin parlant crédité une fois`);
  }
  // Cartes, sens « écoute » (reprise d'une écoute ratée depuis Mes erreurs) : réponse vue et notée à 600 ms, voix muette → carte inchangée.
  for (const mode of ['muette', 'parlante']) {
    const nom = `carte d'écoute كِتَابٌ, voix ${mode}`;
    try {
      const K = 'كِتَابٌ', carte = { box: 2, due: J1, ok: 1, ko: 0 };
      const p = await ouvrir(neuf({ cartes: { [K]: carte }, introduits: { [K]: 'B-001' }, erreurs: { [K]: 1 }, raisons: { [K]: { ecoute: { le: J1, src: 'exercice', n: 1, seance: 'B-001' } } } }), '#/erreurs', { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
      await p.getByRole('button', { name: /Réviser la sélection/ }).click();
      await p.locator('.grand-son').waitFor();
      await p.waitForTimeout(600);
      await p.getByRole('button', { name: 'Voir la réponse' }).click();
      await p.locator('.note').first().click(); // « À revoir » : la pire note, qui renverrait la carte en boîte 1
      await p.waitForTimeout(200);
      const msg = await p.locator('[data-ecoute="a-verifier"]').count(), c = (await lireEtat(p)).cartes[K];
      if (mode === 'muette' && !(msg === 1 && JSON.stringify(c) === JSON.stringify(carte))) fautes.push(`${nom} : ${JSON.stringify({ msg, c })}`);
      if (mode === 'parlante' && !(msg === 0 && c.box === 1)) fautes.push(`${nom} (témoin) : la note n'a pas été prise : ${JSON.stringify({ msg, c })}`);
      await p.context().close();
    } catch (err) { fautes.push(`${nom} : ${err.message.split('\n')[0]}`); }
  }
  verifier(!fautes.length, `${fautes.length} échec(s) : ` + fautes.join(" ‖ "));
  return obs.join(' ; ');
};
// Contre-audit MAD-009, point A : le son finit APRÈS la réponse et AVANT « Continuer ». L'admissibilité de l'écoute
// est figée au premier envoi (sur papier : à l'ouverture du modèle) ; ni la fin tardive ni la réécoute du corrigé ne la changent.
// Clavier, choix, tuiles, papier, juste et faux ; attente courte puis longue sur le corrigé. Témoin : lecture finie avant la réponse.
CAS.F1corrigeTardif = async () => {
  const obs = [], fautes = [];
  const lent = async (ctx) => ctx.route('**/sons/*.mp3', async (r) => { await new Promise((ok) => setTimeout(ok, 2050)); await r.continue(); });
  const cas = [['A-004', 'A-004.e5.1', 'libre', 'juste'], ['A-004', 'A-004.e5.2', 'libre', 'faux'], ['A-004', 'A-004.e5.1', 'libre', 'papier'],
    ['A-004', 'A-004.e6.1', 'ecoute', 'juste'], ['A-004', 'A-004.e6.2', 'ecoute', 'faux'], ['A-004', 'A-004.e8.1', 'ecrire', 'juste'], ['A-004', 'A-004.e8.1', 'ecrire', 'faux'],
    ['A-015', 'A-015.e5.1', 'libre', 'juste'], ['A-015', 'A-015.e5.1', 'libre', 'papier']];
  for (const [sid, cible, forme, rep] of cas) for (const attente of [300, 3700]) for (const temoin of [false, true]) {
    if (temoin && attente === 300) continue; // témoin : une fois par question (MAD-013 : toutes à son de fichier)
    const nom = `${cible} ${forme} ${rep}, corrigé ${attente} ms${temoin ? ' (témoin : son fini avant la réponse)' : ''}`;
    try {
      const s = seance(sid), item = s.exercices.flatMap((g) => g.items.map((x) => ({ forme: g.forme, ...x }))).find((x) => x.id === cible);
      const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: `f1c${cible}${rep}${attente}${temoin}`, reponses: avantItem(s, cible) } }), '#/seance/' + sid,
        { horloge: J1 + 'T10:00:00', sons: true, serviceWorkers: 'block', init: voixSimulee('absente'), avant: lent });
      await p.getByRole('button', { name: /Reprendre/ }).click();
      const z = p.locator(`[data-item="${cible}"]`); await z.waitFor();
      if (temoin) await p.locator(`[data-item="${cible}"][data-entendu]`).waitFor({ timeout: 8000 }); else await p.waitForTimeout(600);
      if (rep === 'papier') await p.getByRole('button', { name: 'Voir le corrigé' }).click();
      else if (forme === 'libre') { await p.locator('#libre').fill(rep === 'juste' ? item.modele : 'ب'); await p.getByRole('button', { name: 'Voir le corrigé' }).click();
        const m = p.getByRole('button', { name: 'Voir le modèle' }); if (await m.count()) await m.click(); }
      else await repondre(p, item, rep === 'juste');
      const hors = await z.locator('[data-ecoute-hors]').count();
      await p.waitForTimeout(attente);
      const entenduAvantSuite = await z.evaluate((e) => 'entendu' in e.dataset);
      await p.getByRole('button', { name: rep === 'papier' ? 'Juste' : 'Continuer', exact: true }).last().click();
      await p.waitForTimeout(300);
      const e = await lireEtat(p), c = e.competences?.[item.comp], r = e.enCours?.reponses?.[cible], h = e.historique?.[cible];
      if (temoin) { if (hors || r?.statut === 'non-juge' || e.ecoutes?.[cible] || h?.n !== 1) fautes.push(`${nom} : ${JSON.stringify({ hors, r, h, c })}`); }
      else if (!(hors && !c && r?.statut === 'non-juge' && h?.s === 'non-juge' && h?.n === 1 && e.ecoutes?.[cible] && !Object.keys(e.cartes || {}).length))
        fautes.push(`${nom} : ${JSON.stringify({ hors, entenduAvantSuite, c, r, h, ecoute: e.ecoutes?.[cible], cartes: Object.keys(e.cartes || {}) })}`);
      else if (attente === 3700 && !entenduAvantSuite) obs.push(`${nom} : fin du son non observée avant Continuer`);
      await p.context().close();
    } catch (err) { fautes.push(`${nom} : ${err.message.split('\n')[0]}`); }
  }
  // Carte d'écoute (Mes erreurs) : réponse ouverte à 600 ms, la voix tardive finit ensuite, note 3,7 s plus tard → carte inchangée.
  // Lecture automatique coupée : sinon la lecture du mot à la réponse interrompt l'ancien son et masque le défaut.
  try {
    const K = 'كِتَابٌ', carte = { box: 2, due: J1, ok: 1, ko: 0 };
    const p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], lectureAuto: false }, cartes: { [K]: carte }, introduits: { [K]: 'B-001' }, erreurs: { [K]: 1 }, raisons: { [K]: { ecoute: { le: J1, src: 'exercice', n: 1, seance: 'B-001' } } } }), '#/erreurs', { horloge: J1 + 'T10:00:00', init: voixSimulee('tardive') });
    await p.getByRole('button', { name: /Réviser la sélection/ }).click(); await p.locator('.grand-son').waitFor(); await p.waitForTimeout(600);
    await p.getByRole('button', { name: 'Voir la réponse' }).click(); await p.waitForTimeout(3700);
    await p.locator('.note').first().click(); await p.waitForTimeout(200);
    const msg = await p.locator('[data-ecoute="a-verifier"]').count(), c = (await lireEtat(p)).cartes[K];
    if (!(msg === 1 && JSON.stringify(c) === JSON.stringify(carte))) fautes.push(`carte d'écoute, voix tardive : ${JSON.stringify({ msg, c })}`);
    await p.context().close();
  } catch (err) { fautes.push(`carte d'écoute, voix tardive : ${err.message.split('\n')[0]}`); }
  verifier(!fautes.length, `${fautes.length} échec(s) : ` + fautes.join(' ‖ '));
  return `carte d'écoute notée après une fin tardive : inchangée ; ${cas.length} réponses (clavier, choix, tuiles, papier ; juste et faux ; A-004 et A-015 fichier retardé de 2 050 ms), corrigé 300 ms et 3,7 s : hors score figé à l'envoi, non jugé, à reprendre, rien de crédité ; témoins (son fini avant) crédités une fois` + (obs.length ? ' ; ' + obs.join(' ; ') : '');
};
// Contre-audit MAD-009, C : la paire réécoutée après une erreur (A-004.e6.2, حِ puis خِ) ne repart pas après un changement d'écran,
// ni pendant le délai de départ, ni pendant la pause entre les deux sons ; laissée à elle-même, elle est lue en entier.
CAS.C_sequence = async () => {
  const s = seance('A-004'), cible = 'A-004.e6.2', item = s.exercices.flatMap((g) => g.items.map((x) => ({ forme: g.forme, ...x }))).find((x) => x.id === cible), obs = [];
  for (const quand of ['depart', 'pause', 'rien']) {
    const p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'entrainer', date: J1, tentative: 'c' + quand, reponses: avantItem(s, cible) } }), '#/seance/A-004', { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante') });
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator(`[data-item="${cible}"]`).waitFor(); await p.waitForTimeout(600);
    await repondre(p, item, false);
    if (quand === 'depart') await p.waitForTimeout(100);
    if (quand === 'pause') await p.waitForFunction(() => window.__parles.filter((t) => t === 'حِ').length >= 2); // le modèle de la question, puis le 1er son de la paire
    const avant = await p.evaluate(() => window.__parles.length);
    if (quand !== 'rien') await p.getByRole('button', { name: 'Continuer', exact: true }).last().click();
    await p.waitForTimeout(1500);
    const apres = await p.evaluate((n) => window.__parles.slice(n), avant), tous = await p.evaluate(() => window.__parles);
    if (quand === 'rien') verifier(tous.slice(-2).join(' ') === 'حِ خِ', 'paire laissée à elle-même : ' + tous.join(' '));
    else verifier(!apres.includes('خِ') && (quand === 'pause' || !apres.includes('حِ')), `sortie (${quand}) : lu après coup ${apres.join(' ')}`);
    obs.push(`${quand} : ${quand === 'rien' ? tous.slice(-2).join(' ') : 'après sortie ' + (apres.join(' ') || 'rien')}`);
    await p.context().close();
  }
  return obs.join(' ; ');
};
// Contre-audit MAD-009, B : modèle de B-001.e10 sans son (catalogue réel, pas de voix) → travail des yeux et sur papier dit, corrigé rendu ;
// avec voix : question et réponse lues. Mes erreurs : seules les écoutes dont le texte a un son ici sont reprises.
CAS.B_modele = async () => {
  const b1 = seance('B-001'), obs = [], fautes = [];
  for (const mode of ['absente', 'parlante']) {
    const p = await ouvrir(neuf({ enCours: { id: 'B-001', etape: 'entrainer', date: J1, tentative: 'b' + mode, reponses: avantItem(b1, 'B-001.e10.1') } }), '#/seance/B-001', { horloge: J1 + 'T10:00:00', sons: mode !== 'absente', init: voixSimulee(mode) }); // sans son = catalogue vide (MAD-011)
    await p.getByRole('button', { name: /Reprendre/ }).click();
    for (const id of ['B-001.e10.1', 'B-001.e10.2']) {
      const z = p.locator(`[data-item="${id}"]`), x = b1.exercices.flatMap((g) => g.items).find((y) => y.id === id); await z.waitFor(); await p.waitForTimeout(700);
      const note = await z.locator('[data-sans-modele]').count(), sons = await z.locator('button.son:not(.indisponible)').count();
      const ecoute = z.getByRole('button', { name: /Masquer le modèle/ }); if (await ecoute.count()) await ecoute.click();
      await z.getByRole('button', { name: 'Voir la réponse modèle' }).click();
      const t = await z.innerText(), corrige = t.includes(x.corrige.slice(0, 25));
      // MAD-013 : modèle et question sont des phrases, lues des yeux sans aucun son, avec ou sans voix (ni bouton, ni « Pas de son »).
      const dits = await p.evaluate(() => window.__parles || []);
      if (note || sons || dits.length || !corrige || !/Comparez votre réponse écrite/.test(t)) fautes.push(`${id} (${mode}) : ${JSON.stringify({ note, sons, dits, corrige })}`);
      await z.getByRole('button', { name: 'Réussi' }).click();
    }
    obs.push(`${mode === 'absente' ? 'sans son' : 'avec voix'} : phrases sans bouton son ni lecture, corrigé expliqué`);
    await p.context().close();
  }
  verifier(!fautes.length, fautes.join(' ‖ '));
  return 'B-001.e10.1 et e10.2 : ' + obs.join(' ; ');
};
CAS.B_reprise = async () => {
  const e9 = 'مَدِينَةٌ', obs = []; // MAD-013 : dictée d'un mot de A-015 (B-006.e9.3 n'a plus de son)
  // MAD-011 : B-006 a désormais son fichier ; « sans son ici » = catalogue réduit aux sons de A-004 (comme avant MAD-011).
  const seulA004 = (c) => c.route('**/content/fr/sons.json', async (r) => { const res = await r.fetch(), j = await res.json();
    j.sons = Object.fromEntries(Object.entries(j.sons).filter(([k]) => k.startsWith('A-004.'))); await r.fulfill({ response: res, json: j }); });
  const prep = (ecoutes, mode = 'absente', complet = false) => ouvrir(neuf({ ecoutes }), '#/erreurs', { horloge: J1 + 'T10:00:00', sons: true, init: voixSimulee(mode), avant: complet ? null : seulA004 });
  // 1. une seule entrée sans son ici, catalogue A-004 chargé : pas de bouton, attente dite
  let p = await prep({ 'A-015.e5.1': { seance: 'A-015', date: J1, audio: e9 } }); // sans texte, l'entrée est écartée au chargement (migration)
  await p.locator('[data-ecoutes-sans-son="1"]').waitFor({ timeout: 5000 }); // la rubrique se pose après la lecture de la séance
  verifier(!(await p.getByRole('button', { name: 'Reprendre les écoutes' }).count()), 'A-015 seule : bouton proposé sans son');
  obs.push('A-015 seule : pas de bouton, « en attente »'); await p.context().close();
  // 2. liste mixte : seule A-004.e5.1 (fichier) est reprise ; A-015 reste en attente
  p = await prep({ 'A-015.e5.1': { seance: 'A-015', date: J1, audio: e9, raison: 'interrompue' }, 'A-004.e5.1': { seance: 'A-004', date: J1, audio: 'جَيْبٌ', raison: 'absent' } });
  const tx = await texte(p);
  verifier(/n’ont pas été entendu jusqu’au bout|pas été entendu jusqu’au bout/.test(tx) && /aucun son ne répondait/.test(tx), 'raisons non distinguées : ' + tx.slice(0, 300));
  await p.getByRole('button', { name: 'Reprendre les écoutes' }).click();
  await p.locator('[data-item="A-004.e5.1"]').waitFor();
  verifier(/1 \/ 1/.test(await texte(p)), 'la reprise ne contient pas une seule écoute');
  obs.push('liste mixte : A-004.e5.1 reprise seule (1 / 1), A-015 en attente ; raisons « interrompue » et « absent » distinguées'); await p.context().close();
  // 3. sons arrivés après l'ouverture (catalogue complet, chargé au retour de la connexion) : le bouton apparaît
  p = await prep({ 'A-015.e5.1': { seance: 'A-015', date: J1, audio: e9, raison: 'absent' } }, 'retard', true);
  verifier(!(await p.getByRole('button', { name: 'Reprendre les écoutes' }).count()), 'bouton avant la voix');
  await p.evaluate(() => window.__arriveeVoix()); await p.getByRole('button', { name: 'Reprendre les écoutes' }).waitFor({ timeout: 3000 });
  obs.push('voix tardive : bouton posé à son arrivée'); await p.context().close();
  return obs.join(' ; ');
};
// MAD-010 : parcours silencieux. Sonde : un appel au micro (permission déjà accordée) ou une invitation à parler affichée fait échouer.
const SONDE_MICRO = `(() => { window.__micro = 0; const ok = () => { window.__micro++; return Promise.resolve(new MediaStream()); };
  if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = ok; else Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: ok } });
  window.MediaRecorder = class { constructor() { window.__micro++; } start() {} stop() {} };
  const q = navigator.permissions?.query?.bind(navigator.permissions); if (q) navigator.permissions.query = (d) => (d?.name === 'microphone' ? Promise.resolve({ state: 'granted' }) : q(d)); })();`;
const PAROLE = /voix haute|répétez|répéter après|redites|redire|enregistrez|M’enregistrer|Comparer avec ma voix|\b[Dd]ites\b(?!\s*«)|\bmicro\b/;
CAS.MAD010silence = async () => {
  const obs = [], fautes = [];
  const sonde = async (p, ou) => { // touche tout reste d'enregistrement, ouvre les volets repliés, puis lit l'écran et le compteur
    for (const b of await p.getByRole('button', { name: /M’enregistrer/ }).all()) await b.click().catch(() => {});
    await p.locator('main details').evaluateAll((l) => l.forEach((x) => { x.open = true; })); await p.waitForTimeout(150);
    const t = await texte(p), m = t.match(PAROLE), n = await p.evaluate(() => window.__micro);
    if (m || n) fautes.push(`${ou} : ${n} appel(s) au micro${m ? ' ; « …' + t.slice(Math.max(0, m.index - 30), m.index + 30).replace(/\s+/g, ' ') + '… »' : ''}`);
  };
  const opt = (mode = 'parlante') => ({ permissions: ['microphone'], init: SONDE_MICRO + voixSimulee(mode), sons: true, horloge: J1 + 'T10:00:00' });
  // 1. Leçons : séries et contraste (A-004), dialogue (B-005) dans tous ses modes
  let p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'comprendre', date: J1, tentative: 's1' } }), '#/seance/A-004', opt());
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, seance('A-004'), null, async () => { await sonde(p, 'A-004 écran de leçon');
    for (const b of await p.locator('[data-serie]').all()) { await b.click(); await sonde(p, 'A-004 série ' + await b.innerText()); } });
  await p.context().close();
  p = await ouvrir(neuf({ enCours: { id: 'B-005', etape: 'comprendre', date: J1, tentative: 's2' } }), '#/seance/B-005', opt());
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300); await avancer(p, seance('B-005'), '[data-pratique]'); const pr = p.locator('[data-pratique]').first();
  await sonde(p, 'B-005 dialogue');
  await pr.locator('[data-mode="repeter"]').click(); await sonde(p, 'B-005 réplique par réplique');
  for (const r of await pr.locator('.choix-aides [data-role]').all()) { await r.click(); await sonde(p, 'B-005 jeu de rôle');
    while (await pr.locator('[data-suite]').count()) { if (await pr.locator('[data-modele]').count()) { await pr.locator('[data-a-vous] textarea').fill('أَنَا'); await pr.locator('[data-modele]').click(); } await sonde(p, 'B-005 jeu de rôle'); await pr.locator('[data-suite]').click(); } }
  obs.push('leçons : séries Nom / Son / Mot, contraste, dialogue (tout, réplique par réplique, deux rôles écrits)');
  await p.context().close();
  // 2. Fiche de lettre (pistes à écouter)
  p = await ouvrir(neuf(), '#/alphabet/5', opt()); await deplier(p); await sonde(p, 'fiche de lettre'); await p.context().close();
  // 3. Les dix exercices de forme historique « oral » : écouter, écrire (modèle caché s'il était sous les yeux), comparer, se juger
  const oraux = [];
  for (const sid of ['A-008', 'B-001', 'B-004', 'B-005']) for (const g of seance(sid).exercices) if (g.forme === 'oral') for (const it of g.items) oraux.push([sid, it]);
  for (const [sid, it] of oraux) {
    const s = seance(sid);
    p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'o' + it.id, reponses: avantItem(s, it.id) } }), '#/seance/' + sid, opt());
    await p.getByRole('button', { name: /Reprendre/ }).click(); const z = p.locator(`[data-item="${it.id}"]`); await z.waitFor(); await p.waitForTimeout(400);
    await sonde(p, it.id + ' (ouverture)');
    if (!it.question) { verifier(await z.innerText().then((t) => t.includes(it.modele)), it.id + ' : modèle à écouter absent');
      await z.getByRole('button', { name: /Masquer le modèle/ }).click(); verifier(!(await z.innerText()).includes(it.modele), it.id + ' : modèle encore visible pendant l’écriture'); }
    await z.locator('textarea').fill(it.modele); await z.getByRole('button', { name: 'Voir la réponse modèle' }).click(); await sonde(p, it.id + ' (corrigé)');
    await z.getByRole('button', { name: 'Réussi' }).click(); await p.waitForTimeout(200);
    const e = await lireEtat(p), r = e.enCours?.reponses?.[it.id];
    if (!(r?.statut === 'auto' && !e.competences?.[it.comp])) fautes.push(`${it.id} : ${JSON.stringify({ r, c: e.competences?.[it.comp] })}`);
    await p.context().close();
  }
  obs.push(`${oraux.length} exercices « oral » : écouter puis écrire (clavier ou papier), comparer ; autoévalués, aucun crédit de compétence`);
  // 4. Retenir
  p = await ouvrir(neuf({ enCours: { id: 'B-001', etape: 'retenir', date: J1 } }), '#/seance/B-001', opt());
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300); await sonde(p, 'Retenir'); await p.context().close();
  // 5. Ancien profil : carte longue (« à dire ») avec difficulté de prononciation ; la carte se révise en silence et garde la répétition espacée
  const K = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', carte = { box: 3, due: J1, ok: 2, ko: 1 };
  p = await ouvrir({ ...fixture(), cartes: { [K]: carte }, introduits: { [K]: 'B-005' }, erreurs: { [K]: 1 }, raisons: { [K]: { prononciation: { le: J1, src: 'revision', n: 1, auto: true } } } }, '#/erreurs', opt());
  await sonde(p, 'Mes erreurs (ancien profil)');
  await p.getByRole('button', { name: /Réviser la sélection/ }).click(); await p.waitForTimeout(300); await sonde(p, 'carte longue');
  await p.getByRole('button', { name: 'Voir la réponse' }).click(); await sonde(p, 'carte longue (réponse)');
  await p.locator('.note').nth(2).click(); await p.waitForTimeout(200);
  const e = await lireEtat(p), c = e.cartes[K];
  if (!(c && c.box !== carte.box && c.due > J1 && !e.raisons?.[K]?.prononciation)) fautes.push('carte longue : ' + JSON.stringify({ c, r: e.raisons?.[K] }));
  obs.push('ancien profil : carte longue révisée en silence, boîte et échéance avancées, ancienne difficulté levée');
  for (const h of ['#/progres', '#/cartes', '#/reglages']) { await p.goto(URL + h); await deplier(p); await p.waitForTimeout(300); await sonde(p, h); }
  await p.context().close();
  verifier(!fautes.length, `${fautes.length} écart(s) : ` + fautes.join(' ‖ '));
  return obs.join(' ; ') + ' ; 0 appel au micro, permission accordée ; aucune invitation à parler affichée';
};
// MAD-001 F2 : « À vous de jouer », phrase inédite (t2) : ni règle, ni indice, ni rappel avant la première réponse ;
// la règle redevient accessible après la tentative, sans changer le résultat (réussite seule, pas « avec aide »).
CAS.F2transfert = async () => {
  const obs = [];
  for (const sid of ['A-001', 'A-002', 'A-004', 'B-001', 'B-005', 'B-006']) {
    const s = seance(sid), t2 = s.a_toi.inedite, avant = { ...avantItem(s, '__fin'), [s.a_toi.id]: { juste: true } };
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'f2', reponses: avant } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00' });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await p.locator(`[data-item="${t2.id}"]`).waitFor();
    const regleAvant = await p.locator('.revoir-regle:visible').count(), aidesAvant = await p.locator('[data-aide]:visible').count();
    verifier(!regleAvant && !aidesAvant, `${sid} t2 avant réponse : règle ${regleAvant}, aides ${aidesAvant}`);
    await repondre(p, t2, true);
    await p.waitForTimeout(150);
    const regleApres = await p.locator('.revoir-regle:visible').count();
    verifier(regleApres === 1, `${sid} t2 après réponse : règle ${regleApres}`);
    await p.locator('.revoir-regle button').click(); await p.waitForTimeout(150);
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(200);
    const r = (await lireEtat(p)).enCours?.reponses?.[t2.id];
    verifier(r?.juste === true && r.statut !== 'aide', `${sid} t2 : règle ouverte après la réponse a changé le résultat : ${JSON.stringify(r)}`);
    obs.push(`${sid} : aucune aide avant, règle après, réussite seule`);
    await p.context().close();
  }
  return obs.join(' ; ');
};
// MAD-001 F3 : l'essai seul (t2) des pilotes A fait produire : ni suite de lettres donnée, ni simple choix.
// A-001 : morceaux à assembler, dont deux mal coupés ; A-002 : lettres et voyelle (ي, ا contre و) ; A-004 : signes (tanwine).
const toucher = async (p, unites) => { for (const v of unites) await p.locator(`.tuiles button:not([disabled])[data-v="${v}"]`).first().click(); };
CAS.F3production = async () => {
  const obs = [], noms = ['bāʾ', 'alif', 'rāʾ', 'dāl', 'tāʾ', 'kāf'];
  const essais = {
    'A-001': (t) => [['juste', t.mots], ['mauvaise coupure', t.pieges]],
    'A-002': () => [['juste', ['ن', 'ُ', 'و']], ['ي au lieu de و', ['ن', 'ُ', 'ي']], ['fatha au lieu de damma', ['ن', 'َ', 'و']]],
    'A-004': () => [['juste', ['ح', 'َ', 'ج', 'َ', 'ر', 'ٌ']], ['-in au lieu de -un', ['ح', 'َ', 'ج', 'َ', 'ر', 'ٍ']]],
  };
  for (const sid of Object.keys(essais)) {
    const s = seance(sid), t2 = s.a_toi.inedite;
    verifier(['ordre', 'ecrire'].includes(t2.forme), `${sid} t2 : forme ${t2.forme}, pas une production`);
    if (sid === 'A-001') verifier(noms.filter((n) => t2.consigne.includes(n)).length < 2 && t2.pieges?.length, `A-001 t2 : suite de lettres donnée ou sans piège : ${t2.consigne}`);
    for (const [quoi, unites] of essais[sid](t2)) {
      const avant = { ...avantItem(s, '__fin'), [s.a_toi.id]: { juste: true } };
      const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'f3' + quoi, reponses: avant } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00' });
      await p.getByRole('button', { name: /Reprendre/ }).click();
      await p.locator(`[data-item="${t2.id}"]`).waitFor();
      if (t2.forme === 'ordre') for (const m of unites) await p.locator('.tuiles button:not([disabled])').filter({ hasText: exact(m) }).first().click();
      else await toucher(p, unites);
      await p.getByRole('button', { name: 'Vérifier' }).click();
      await p.waitForTimeout(150);
      const ok = await p.locator('.retour.juste').count(), corr = await texte(p);
      verifier((quoi === 'juste') === (ok === 1), `${sid} t2, ${quoi} : jugé ${ok ? 'juste' : 'faux'}`);
      verifier(corr.includes(t2.correction.slice(0, 12)), `${sid} t2 : correction expliquée absente`);
      await p.context().close();
    }
    obs.push(`${sid} : ${essais[sid](t2).map(([q]) => q).join(', ')} jugés comme attendu, correction expliquée`);
  }
  return obs.join(' ; ');
};
// MAD-001 F4 : sur papier (champ vide), le corrigé garde son explication (le pourquoi) avant le choix Juste / À revoir.
CAS.F4papier = async () => {
  const obs = [];
  for (const [sid, n] of [['B-001', 1], ['B-001', 2], ['B-005', 1], ['B-005', 2], ['B-006', 1], ['B-006', 2]]) {
    const s = seance(sid), t = n === 1 ? s.a_toi : s.a_toi.inedite;
    const avant = { ...avantItem(s, '__fin'), ...(n === 2 ? { [s.a_toi.id]: { juste: true } } : {}) };
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'f4', reponses: avant } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00' });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await p.locator(`[data-item="${t.id}"]`).waitFor();
    await p.getByRole('button', { name: 'Voir le corrigé' }).click();
    await p.getByRole('button', { name: 'Juste', exact: true }).waitFor();
    const z = await p.locator(`[data-item="${t.id}"]`).innerText();
    verifier(z.includes(t.correction.slice(0, 20)) && !/\bnull\b/.test(z), `${sid} ${t.id} sur papier : explication absente ou texte parasite : ${z.slice(0, 300).replace(/\n/g, ' | ')}`);
    obs.push(`${t.id} : explication visible sur papier`);
    await p.context().close();
  }
  // B-001.e2 : le corrigé d'écoute nomme le mot distinctif entendu
  for (const it of seance('B-001').exercices.flatMap((g) => g.items).filter((x) => /^B-001\.e2\./.test(x.id))) verifier(/c'est le mot qui change/.test(it.corrige), `${it.id} : corrigé sans mot distinctif : ${it.corrige}`);
  return obs.join(' ; ') + ' ; B-001.e2 : mot distinctif expliqué';
};
// MAD-001 F5 : aucun « null » autour du corrigé d'une dictée (avec ou sans voix) ; repère juste pour تَحْتَ et جَيْبٌ.
CAS.F5dictee = async () => {
  for (const [sid, cible] of [['A-004', 'A-004.e5.1'], ['A-004', 'A-004.e5.2'], ['A-015', 'A-015.e5.1']]) for (const mode of ['absente', 'parlante']) {
    const s = seance(sid), item = s.exercices.flatMap((g) => g.items).find((x) => x.id === cible);
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'f5' + mode, reponses: avantItem(s, cible) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await p.locator(`[data-item="${cible}"]`).waitFor();
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.waitForTimeout(150);
    const z = await p.locator(`[data-item="${cible}"]`).innerText();
    verifier(!/\bnull\b/.test(z), `${cible}, voix ${mode} : « null » affiché : ${z.replace(/\n/g, ' | ').slice(0, 300)}`);
    if (cible === 'A-004.e5.2') verifier(z.includes('تَ + حْ + تَ'), `${cible} : repère du ح au milieu absent`);
    if (cible === 'A-004.e5.1') verifier(z.includes('جَيْبٌ : jīm'), `${cible} : repère de جَيْبٌ absent`);
    await p.context().close();
  }
  return 'A-004.e5.1, A-004.e5.2, A-015.e5.1 : sans « null », avec ou sans voix ; repères جَيْبٌ (début) et تَ + حْ + تَ (milieu)';
};
// MAD-002, contre-audit du 13 décembre 2026 : même profil avant, après « Terminer le jour 1 » et après la fin de B-005.
// Le calendrier réserve 2, puis 1, puis 0 jour à la séance 20 ; le jour 1 fait n'est pas déplacé ; la date de fin n'est pas allongée.
CAS.MAD002calendrier = async () => {
  const faites = Object.fromEntries(['A-001', 'A-002', 'A-003', 'A-004', 'A-005', 'A-006', 'A-007', 'A-008', 'A-009', 'A-010', 'A-011', 'A-012', 'A-013', 'A-014', 'A-015', 'B-001', 'B-002', 'B-003', 'B-004'].map((x) => [x, { date: '2026-12-01' }]));
  const base = neuf({ seances: faites, reglages: { jours: [0, 1, 2, 3, 4, 5, 6], minParJour: 30, parcours: 'standard' } });
  const premier = seance('B-005').exercices[0].items[0].id, fautes = [];
  const vue = async (etat, jour) => { // séances 20 de la semaine, celle du jour, date de fin
    const p = await ouvrir(etat, '#/semaine', { horloge: jour + 'T10:00:00' });
    const jours = await p.locator('.jour-semaine').evaluateAll((l) => l.map((b) => ({ auj: b.classList.contains('aujourdhui'), n: b.querySelector('.jour-seance').textContent.split(', ') })));
    const k = jours.findIndex((j) => j.auj), fin = await p.locator('.grand-chiffre.date').innerText();
    await p.context().close();
    // aujourd'hui et les jours suivants de la semaine (les jours passés ne montrent que ce qui est fait)
    return { n20: jours.slice(k).filter((j) => j.n.includes('20')).length, aujourdhui: jours[k].n.includes('20'), apres: jours.slice(k + 1).filter((j) => j.n.includes('20')).length, fin };
  };
  const avant = await vue(base, J1);
  if (!(avant.n20 === 2 && avant.aujourdhui)) fautes.push('avant le début : ' + JSON.stringify(avant));
  // Jour 1 joué jusqu'aux exemples, puis « Terminer le jour 1 »
  const p = await ouvrir({ ...base, enCours: { id: 'B-005', etape: 'exemples', date: J1 } }, '#/seance/B-005', { horloge: J1 + 'T10:00:00' });
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, seance('B-005'), '[data-arret="exemples"]');
  await p.locator('[data-arret="exemples"]').click(); await p.waitForTimeout(400);
  const e = await lireEtat(p); await p.context().close();
  if (e.enCours?.etape !== 'entrainer') fautes.push('après le jour 1 : étape ' + JSON.stringify(e.enCours));
  const apresJ1 = await vue(e, J1), lendemain = await vue(e, J2);
  if (!(apresJ1.n20 === 1 && !apresJ1.aujourdhui)) fautes.push('après « Terminer le jour 1 », le jour même : ' + JSON.stringify(apresJ1));
  if (!(lendemain.n20 === 1 && lendemain.aujourdhui)) fautes.push('le lendemain : ' + JSON.stringify(lendemain));
  if (apresJ1.fin !== avant.fin) fautes.push(`date de fin allongée : ${avant.fin} → ${apresJ1.fin}`);
  // Continuer le jour même : la reprise mène droit aux exercices
  const q = await ouvrir(e, '#/seance/B-005', { horloge: J1 + 'T18:00:00' });
  await q.getByRole('button', { name: /Reprendre/ }).click(); await q.locator('[data-item]').first().waitFor();
  const repris = await q.locator('[data-item]').first().getAttribute('data-item'); await q.context().close();
  if (repris !== premier) fautes.push('continuer le jour même : reprise à ' + repris);
  // Après la fin
  const fin = await vue({ ...e, enCours: null, seances: { ...faites, 'B-005': { date: J2 } } }, J2);
  if (fin.apres !== 0) fautes.push('après la fin : ' + JSON.stringify(fin)); // aujourd'hui, la séance 20 apparaît comme faite
  verifier(!fautes.length, `${fautes.length} échec(s) : ` + fautes.join(' ‖ '));
  return `séance 20 : ${avant.n20} jours avant, ${apresJ1.n20} après le jour 1 (prévu le lendemain, pas le jour même), ${fin.apres} après la fin ; fin du parcours inchangée (${avant.fin}) ; continuer le jour même possible`;
};
// MAD-002 (décision du 13 décembre 2026) : B-005 se fait en deux jours, coupure après les exemples corrigés.
// Jour 1 : rappel, leçon, exemples ; jour 2 : reprise aux exercices sans refaire la leçon. Le calendrier lui donne deux jours.
CAS.MAD002 = async () => {
  const s = seance('B-005'), premier = s.exercices[0].items[0].id;
  for (const parcours of ['standard', 'libre', 'fractionne']) {
    const p = await ouvrir(neuf({ reglages: { jours: [0, 1, 2, 3, 4, 5, 6], parcours }, enCours: { id: 'B-005', etape: 'exemples', date: J1 } }), '#/seance/B-005', { horloge: J1 + 'T10:00:00' });
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
    await avancer(p, s, '[data-arret="exemples"]');
    verifier(await p.locator('[data-arret-jour="1"]').count() === 1, `${parcours} : fin du jour 1 absente après les exemples`);
    const t = await texte(p);
    verifier(/jour 1/i.test(t) && /exercices/.test(t), `${parcours} : message du jour 1 : ${t.slice(-300)}`);
    if (parcours !== 'standard') { await p.context().close(); continue; }
    await p.locator('[data-arret="exemples"]').click(); await p.waitForTimeout(400);
    const e = await lireEtat(p);
    verifier(e.enCours.etape === 'entrainer' && e.jours.includes(J1), 'jour 1 : reprise ou jour d’étude perdus ' + JSON.stringify(e.enCours));
    await p.context().close();
    // Jour 2 : reprise directe aux exercices, sans la leçon
    const q = await ouvrir(e, '#/seance/B-005', { horloge: J2 + 'T10:00:00' });
    const d = await q.locator('[data-duree]').innerText();
    verifier(/deux jours/.test(d), 'durée : ' + d);
    await q.getByRole('button', { name: /Reprendre/ }).click();
    await q.locator('[data-jour2]').waitFor(); await q.getByRole('button', { name: 'Commencer', exact: true }).click(); // MAD-017 : rappel du jour 1
    for (const v of s.contenu.filter((b) => b.t === 'verif')) {
      await q.locator(`[data-item="${v.id}"]`).waitFor(); await repondre(q, v, true);
      const c = q.getByRole('button', { name: 'Continuer' }); if (await c.count()) await c.last().click();
    }
    await q.locator(`[data-item="${premier}"]`).waitFor();
    await q.reload(); await q.getByRole('button', { name: /Reprendre/ }).click(); await q.locator(`[data-item="${premier}"]`).waitFor(); // rappel fait : pas redemandé
    await q.context().close();
  }
  // Calendrier : B-005 occupe deux jours d'étude
  const faites = Object.fromEntries(['A-001', 'A-002', 'A-003', 'A-004', 'A-005', 'A-006', 'A-007', 'A-008', 'A-009', 'A-010', 'A-011', 'A-012', 'A-013', 'A-014', 'A-015', 'B-001', 'B-002', 'B-003', 'B-004'].map((x) => [x, { date: J1 }]));
  const p = await ouvrir(neuf({ seances: faites, reglages: { jours: [0, 1, 2, 3, 4, 5, 6], minParJour: 30 } }), '#/semaine', { horloge: J2 + 'T10:00:00' });
  const jours = await p.locator('.jour-seance').allInnerTexts();
  verifier(jours.filter((x) => x.split(', ').includes('20')).length === 2, 'calendrier : B-005 (séance 20) sur ' + JSON.stringify(jours));
  await p.context().close();
  return 'B-005 : fin du jour 1 après les exemples (standard, libre, fractionné) ; jour 2 : vérifications du jour 1 de mémoire (une fois), puis premier exercice, sans la leçon ; durée annoncée en deux jours ; calendrier : deux jours';
};
// V04 : voix annoncée mais muette → écoute « à vérifier », hors score ; le lendemain, avec une voix qui répond, elle revient dans Mes erreurs.
CAS.V04 = async () => {
  // MAD-013 : le quiz de B-006 n'a plus d'écoute (phrase devenue lecture) ; A-013 : une écoute et deux dictées de mots, toutes hors score sans son.
  const s = seance('A-013'), ie = s.quiz.findIndex((x) => x.forme === 'ecoute'), sonores = s.quiz.filter((x) => x.audio), nA = sonores.length;
  const J1 = '2026-12-07', J2 = '2026-12-08';
  const p = await ouvrir(neuf({ enCours: { id: 'A-013', etape: 'verifier', date: J1, tentative: 'v04' } }), '#/seance/A-013', { horloge: J1 + 'T10:00:00', init: voixSimulee('muette') });
  await p.getByRole('button', { name: /Reprendre/ }).click();
  let vu = false;
  await jouerQuiz(p, s.quiz, () => true, async (i) => {
    if (i !== ie) return;
    await p.locator('[data-ecoute="a-verifier"]').waitFor({ timeout: 8000 });
    vu = /Le son n’a pas pu être lu/.test(await texte(p)); await capture(p, 'V04-ecoute');
  });
  await p.getByText('Bilan de la séance').waitFor();
  const dec = await p.locator('[data-decision]').first().getAttribute('data-decision');
  const [, verifie, prevu] = dec.split('/').map(Number);
  // Autoévaluées : oral, rédaction, lecture rapide. Une réponse libre donnée exactement est jugée par l'application (lot 2).
  const auto = s.quiz.filter((x) => ['oral', 'redaction', 'rapide'].includes(x.forme)).length;
  verifier(vu && verifie === prevu - auto - nA, `voix muette : message ${vu}, décision ${dec}`);
  verifier(await p.locator('[data-ecoutes-attente]').count(), 'bilan : écoutes en attente non séparées des réponses vérifiées');
  await capture(p, 'V04-bilan');
  const e1 = await lireEtat(p);
  const idE = s.quiz[ie].id;
  verifier(e1.ecoutes?.[idE]?.date === J1 && !(e1.competences?.[s.quiz[ie].comp || s.competence]?.ko), 'écoute non notée à reprendre, ou comptée comme erreur : ' + JSON.stringify(e1.ecoutes));
  delete e1.enCours;
  const memeJour = await ouvrir(e1, '#/erreurs', { horloge: J1 + 'T18:00:00', init: voixSimulee('parlante') });
  verifier(await memeJour.locator('[data-ecoutes]').count(), 'même jour, son revenu : écoute non proposée (MAD-009 : reprise le jour même)');
  const q = await ouvrir(e1, '#/erreurs', { horloge: J2 + 'T10:00:00', init: voixSimulee('parlante') });
  verifier(await q.locator('[data-ecoutes]').count(), 'jour 2 : « Écoutes à vérifier » absent');
  await capture(q, 'V04-jour2-erreurs');
  await q.getByRole('button', { name: 'Reprendre les écoutes' }).click();
  // Répond une fois le son entendu jusqu'au bout : avant, la réponse resterait hors score (F1).
  await jouerQuiz(q, sonores, () => true, (i) => q.locator(`[data-item="${sonores[i].id}"][data-entendu]`).waitFor({ timeout: 4000 }));
  await q.getByText('Écoutes reprises').waitFor();
  const fin = await texte(q), e2 = await lireEtat(q);
  verifier(new RegExp(`${nA} écoutes réussies sur ${nA} jugées`).test(fin) && !e2.ecoutes?.[idE], 'jour 2 : ' + fin.slice(0, 200));
  return `voix muette (jour 1) : « Le son n’a pas pu être lu » (son intégré muet, MAD-011), écoute « à vérifier », bilan ${dec} (${nA} écoutes hors du compte ; ${auto} réponse autoévaluée), aucune erreur notée ; même jour avec une voix qui répond : proposée (MAD-009) ; jour 2 avec une voix qui répond : « Écoutes à vérifier » → reprise jugée, ${nA}/${nA}, sortie de la liste`;
};
// V09 : 2e question ratée, page rechargée : elle ne revient pas, et le bilan garde la première réponse (7/8).
CAS.V09 = async () => {
  const s = seance('B-001');
  const p = await ouvrir(neuf({ enCours: { id: 'B-001', etape: 'verifier', date: auj, tentative: 'v09' } }), '#/seance/B-001');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await jouerQuiz(p, s.quiz.slice(0, 2), (item, i) => i !== 1);
  await p.reload(); await p.waitForTimeout(500);
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await jouerQuiz(p, s.quiz.slice(2), () => true);
  await p.getByText('Bilan de la séance').waitFor();
  const dec = await p.locator('[data-decision]').first().getAttribute('data-decision');
  verifier(dec.startsWith('7/8/8/'), 'bilan après rechargement : ' + dec);
  await capture(p, 'V09-bilan');
  return `2e question ratée, rechargement, reste juste : bilan ${dec} (la première réponse est gardée, rien n’est rejoué)`;
};

// Lot 3 · rappel différé (pas un cas du cahier : lancé seulement par « node tests/recette.js L3 »).
// Jour 1 : B-006 réussie à 7/8, la question ratée porte sur la compétence centrale. Jour 2 : Mes erreurs → Reprendre,
// d'autres questions de la même compétence, réussies → la compétence sort de la liste, la séance devient « maîtrisée ».
CAS.L3 = async () => {
  const s = seance('B-006'), central = s.competence, J1 = '2026-12-07', J2 = '2026-12-08';
  const iq = s.quiz.findIndex((q) => q.comp === central && q.forme === 'qcm');
  const p = await ouvrir(neuf({ enCours: { id: 'B-006', etape: 'verifier', date: J1, tentative: 'demo-L3' } }), '#/seance/B-006', { horloge: J1 + 'T10:00:00' });
  await p.getByRole('button', { name: /Reprendre/ }).click();
  await jouerQuiz(p, s.quiz, (item, i) => i !== iq);
  await p.getByText('Bilan de la séance').waitFor();
  const bilan = await texte(p);
  verifier(/séance validée/i.test(bilan) && bilan.includes(s.competences[central]), 'bilan du jour 1 : ' + bilan.slice(0, 300));
  await capture(p, 'L3-jour1-bilan');
  const e1 = await lireEtat(p);
  verifier(e1.seances['B-006'].valideLe === J1 && e1.competences[central].ko === 1 && !e1.seances['B-006'].revuLe, 'jour 1 : ' + JSON.stringify(e1.seances['B-006']));
  const memeJour = await ouvrir(e1, '#/progres', { horloge: J1 + 'T18:00:00' });
  await deplier(memeJour);
  verifier(!/maîtrisée/i.test(await texte(memeJour)), 'maîtrisée dès le jour 1');
  delete e1.enCours;
  const q = await ouvrir(e1, '#/erreurs', { horloge: J2 + 'T10:00:00' });
  verifier((await texte(q)).includes('Compétences à reprendre'), 'jour 2 : compétence absente de Mes erreurs');
  await capture(q, 'L3-jour2-erreurs');
  await q.getByRole('button', { name: 'Reprendre : ' + s.competences[central] }).click();
  const tous = [...s.quiz, ...s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, ...it }))), ...s.contenu.filter((b) => b.t === 'verif')];
  const poses = [];
  for (;;) {
    await q.waitForTimeout(200);
    if (await q.getByText('Reprise terminée').count()) break;
    const id = await q.locator('[data-item]').first().getAttribute('data-item');
    const item = tous.find((x) => x.id === id);
    verifier(item && item.id !== s.quiz[iq].id, 'question reposée ou inconnue : ' + id);
    poses.push(id);
    await repondre(q, item, true);
    const cont = q.getByRole('button', { name: 'Continuer' });
    if (await cont.count()) await cont.last().click();
  }
  await capture(q, 'L3-jour2-reprise');
  const e2 = await lireEtat(q);
  verifier(!e2.competences[central].ko && e2.seances['B-006'].revuLe === J2, 'jour 2 : ' + JSON.stringify({ c: e2.competences[central], s: e2.seances['B-006'] }));
  await q.goto(URL + '#/progres'); await q.waitForTimeout(400); await deplier(q);
  verifier(/maîtrisée/i.test(await texte(q)), 'Progrès ne dit pas « maîtrisée »');
  await capture(q, 'L3-jour2-progres');
  return `jour 1 (${J1}) : 7/8, validée, « ${s.competences[central]} » à revoir ; même jour : pas « maîtrisée » ; jour 2 (${J2}) : reprise sur ${poses.join(', ')} (pas ${s.quiz[iq].id}), réussie → compétence sortie de la liste, séance « maîtrisée »`;
};

// Lot 4 · point d'arrêt après Comprendre (rythme de 15 minutes) : « node tests/recette.js L4 ».
CAS.L4 = async () => {
  const s = seance('A-001');
  const p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], minParJour: 15 }, enCours: { id: 'A-001', etape: 'comprendre', date: auj } }), '#/seance/A-001');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, s);
  await p.getByRole('button', { name: 'M’arrêter ici pour aujourd’hui' }).click(); await p.waitForTimeout(500);
  const e = await lireEtat(p);
  // V4 (5B) : la séance reprend au volet qui suit la leçon (« Exemples corrigés » dans une séance pilote, sinon « Exercices »)
  const [suite, nom] = s.exemples_corriges ? ['exemples', 'Exemples corrigés'] : ['entrainer', 'Exercices'];
  verifier(e.enCours?.etape === suite && e.jours.includes(auj), 'état après l’arrêt : ' + JSON.stringify(e.enCours));
  await p.goto(URL + '#/seance/A-001'); await p.waitForTimeout(500);
  verifier((await texte(p)).includes(`Reprendre à l'étape « ${nom} »`), 'la reprise ne propose pas le volet suivant');
  await capture(p, 'L4-arret');
  return `rythme 15 min : « M’arrêter ici pour aujourd’hui » après la leçon → jour d’étude compté, reprise proposée à « ${nom} »`;
};

// Lot 4 · anciennes adresses : chacune ouvre encore son écran, sans erreur (« node tests/recette.js L4routes »).
CAS.L4routes = async () => {
  const routes = [['#/', /Bonjour/], ['#/semaine', /semaine/i], ['#/cartes', /réviser|cartes/i], ['#/lexique', /Lexique/i], ['#/album', /Album/i],
    ['#/album/B-006', /chambre/i], ['#/alphabet', /alphabet/i], ['#/alphabet/2', /Toutes les lettres/], ['#/grammaire', /grammaire/i], ['#/progres', /Progrès/i],
    ['#/erreurs', /erreurs/i], ['#/certificat/A', /certificat|attestation/i], ['#/reglages', /Réglages/i], ['#/credits', /Crédits|Université/i],
    ['#/seance/B-006', /phrase nominale|Commencer/i], ['#/adresse-inconnue', /Bonjour/]];
  const p = await ouvrir(neuf()); const fautes = [];
  p.on('pageerror', (e) => fautes.push(e.message));
  for (const [r, attendu] of routes) {
    await p.goto(URL + r); await p.waitForTimeout(350);
    const t = await texte(p);
    if (!attendu.test(t)) fautes.push(`${r} : ${t.slice(0, 80)}`);
    if (r.startsWith('#/seance')) { await p.goto(URL + '#/'); await p.waitForTimeout(200); }
  }
  verifier(!fautes.length, fautes.join(' | '));
  return `${routes.length} adresses ouvertes, chacune sur son écran, aucune erreur de page`;
};

// Lot 5 · les trois fiches d'Album : texte, traduction repliée, trois questions (« node tests/recette.js L5album »).
CAS.L5album = async () => {
  const notes = [];
  for (const id of ['A-002', 'B-001', 'B-006']) {
    const a = seance(id).album;
    const p = await ouvrir(neuf(), '#/album/' + id); await p.waitForTimeout(400);
    verifier(!(await p.locator('details.traduction').first().evaluate((d) => d.open)), `${id} : traduction dépliée d’office`);
    await p.getByText('Trois questions sur la fiche').click();
    for (const [k, q] of a.questions.entries()) {
      const z = p.locator('.question-album').nth(k);
      await z.locator('.choix button').filter({ hasText: new RegExp('^' + q.choix[q.rep].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s') + '$') }).first().click();
      verifier(/Juste/i.test(await z.innerText()), `${id} question ${k + 1} : réponse juste refusée`);
    }
    await capture(p, 'L5-album-' + id);
    notes.push(`${id} « ${a.titre} » : 3 questions justes`);
  }
  return notes.join(' ; ') + ' ; traductions repliées';
};


// ---------- V4, lot 4 bis : chaque cas est joué sur la version de départ (cd1f726, URL=…:8766) puis sur le correctif ----------
const J1 = '2026-12-07', J2 = '2026-12-08';
const KITAB = 'كِتَابٌ';
// Changer d'écran comme à la réouverture de l'appli (un écran de séance retient le geste retour ; même adresse = pas de rechargement).
const aller = async (p, hash) => { await p.goto(URL + hash); await p.reload(); await p.waitForTimeout(500); };
const motsDe = (sid, n) => MOTS.mots.filter((m) => m.seance === sid && m.cat !== 'lettre').slice(0, n).map((m) => m.ar);
// V25 : écoute indisponible (voix absente, muette, en panne) : « à vérifier » seulement ; boîte, échéance, compteurs, difficultés gardés.
CAS.V25 = async () => {
  const s = seance('A-004'), iq = s.quiz.findIndex((q) => q.id === 'A-004.q3'), mot = s.quiz[iq].mot;
  const carte0 = { box: 4, due: jours(J1, 6), ok: 3, ko: 1, diff: true }, obs = [];
  for (const mode of ['absente', 'muette', 'panne']) for (const juste of [true, false]) {
    const p = await ouvrir(neuf({ cartes: { [mot]: carte0 }, enCours: { id: 'A-004', etape: 'verifier', date: J1, tentative: `v25${mode}${juste}` } }), '#/seance/A-004', { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
    await p.getByRole('button', { name: /Reprendre/ }).click();
    await jouerQuiz(p, s.quiz, (it, i) => (i === iq ? juste : true), async (i) => { if (i === iq) { await p.locator('[data-ecoute="a-verifier"]').waitFor({ timeout: 8000 }); if (mode === 'panne' && !juste) await capture(p, 'V25-exercice'); } });
    await p.getByText('Bilan de la séance').waitFor();
    const e = await lireEtat(p);
    verifier(JSON.stringify(e.cartes[mot]) === JSON.stringify(carte0), `${mode}, réponse ${juste ? 'juste' : 'fausse'} : carte ${JSON.stringify(e.cartes[mot])} au lieu de ${JSON.stringify(carte0)}`);
    verifier(!e.erreurs[mot] && !Object.keys(e.raisons?.[mot] || {}).length, `${mode}/${juste} : erreur ${e.erreurs[mot]}, raison ${JSON.stringify(e.raisons?.[mot])}`);
    verifier(e.ecoutes?.['A-004.q3'], `${mode}/${juste} : écoute non mise « à vérifier »`);
    obs.push(`${mode}/${juste ? 'juste' : 'faux'} : à vérifier, carte inchangée`);
    await p.context().close();
  }
  // Carte d'écoute en révision : la voix annoncée ne répond pas → « Écoute à vérifier », sans note ni effet.
  for (const mode of ['muette', 'panne']) {
    const c0 = { box: 4, due: J1, ok: 2, ko: 1 }, r0 = { [KITAB]: { ecoute: { le: '2026-12-01', src: 'revision', n: 1 } } };
    const p = await ouvrir(neuf({ cartes: { [KITAB]: c0 }, raisons: r0 }), '#/cartes', { horloge: J1 + 'T10:00:00', init: voixSimulee(mode) });
    await p.getByRole('button', { name: /Commencer/ }).click();
    await p.locator('[data-ecoute="a-verifier"]').waitFor({ timeout: 8000 });
    if (mode === 'muette') await capture(p, 'V25-carte');
    await p.getByRole('button', { name: 'Continuer' }).click(); await p.waitForTimeout(300);
    const e = await lireEtat(p);
    verifier(JSON.stringify(e.cartes[KITAB]) === JSON.stringify(c0) && JSON.stringify(e.raisons) === JSON.stringify(r0) && !(e.revues || {})[J1], `carte d'écoute, voix ${mode} : ${JSON.stringify([e.cartes[KITAB], e.raisons, e.revues])}`);
    obs.push(`carte d'écoute, voix ${mode} : à vérifier, rien compté`);
    await p.context().close();
  }
  return obs.join(' ; ');
};
// V26 : plafond commun à toutes les entrées (Cartes, Mes erreurs, révision R), plusieurs ouvertures, plafonds 30/60/100/200.
CAS.V26 = async () => {
  const obs = [], ws = motsDe('B-001', 3);
  for (const cap of [30, 60, 100, 200]) {
    const cartes = Object.fromEntries(ws.map((k) => [k, { box: 2, due: J1, ok: 1, ko: 0 }]));
    const p = await ouvrir(neuf({ cartes, erreurs: Object.fromEntries(ws.map((k) => [k, 1])), revues: { [J1]: cap - 1 }, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: cap }, seances: { 'B-001': { date: J1, pct: 100 } } }), '#/cartes', { horloge: J1 + 'T10:00:00' });
    await p.getByRole('button', { name: /Commencer/ }).click();
    const vus = await reviserTout(p, 2);
    let e = await lireEtat(p);
    verifier(vus.length === 1 && e.revues[J1] === cap, `plafond ${cap}, Cartes : ${vus.length} cartes, compteur ${e.revues[J1]}`);
    const apres = JSON.stringify(e.cartes);
    // Mes erreurs : annoncé, puis sans effet
    await aller(p, '#/erreurs');
    const annonce = await p.locator('[data-libre]').count();
    if (cap === 30) await capture(p, 'V26-erreurs');
    await p.getByRole('button', { name: /Réviser la sélection/ }).click();
    const erreursVus = await reviserTout(p, 2);
    e = await lireEtat(p);
    verifier(e.revues[J1] === cap && JSON.stringify(e.cartes) === apres, `plafond ${cap}, Mes erreurs après ${cap}/${cap} : compteur ${e.revues[J1]}, cartes ${JSON.stringify(e.cartes) === apres ? 'inchangées' : 'changées'}`);
    verifier(annonce === 1, `plafond ${cap} : Mes erreurs ne l'annonce pas`);
    // Cartes : à plafond, entraînement libre annoncé, sans effet
    await aller(p, '#/cartes');
    await p.locator('[data-entrainement-libre]').click();
    const libres = await reviserTout(p, 2);
    // Révision R (rappel des cartes faibles du tome 1)
    await aller(p, '#/seance/R-001');
    let rVus = [];
    const commencer = p.getByRole('button', { name: 'Commencer', exact: true });
    if (await commencer.count()) { await commencer.click(); await p.locator('[data-libre]').first().waitFor(); rVus = await reviserTout(p, 2); }
    // nouvelle ouverture
    await p.reload(); await p.waitForTimeout(500);
    e = await lireEtat(p);
    verifier(libres.length && libres.every((v) => v.delai === null) && erreursVus.length && erreursVus.every((v) => v.delai === null) && rVus.every((v) => v.delai === null), `plafond ${cap} : délai affiché en entraînement libre`);
    verifier(e.revues[J1] === cap && JSON.stringify(e.cartes) === apres, `plafond ${cap} : compteur ${e.revues[J1]}, cartes ${JSON.stringify(e.cartes) === apres ? 'inchangées' : 'changées'}`);
    obs.push(`${cap} : ${cap - 1}+1, puis Cartes (${libres.length}), Mes erreurs (${erreursVus.length}) et R-001 (${rVus.length}) en entraînement libre ; compteur ${e.revues[J1]}`);
    await p.context().close();
  }
  // Deux onglets : A atteint le plafond pendant que B révise d'autres cartes depuis Mes erreurs.
  const w = motsDe('B-001', 4), cartes = Object.fromEntries(w.map((k) => [k, { box: 2, due: J1, ok: 1, ko: 0 }]));
  const a = await ouvrir(neuf({ cartes, erreurs: Object.fromEntries(w.map((k) => [k, 1])), revues: { [J1]: 28 }, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: 30 } }), '#/cartes', { horloge: J1 + 'T10:00:00' });
  const b = await a.context().newPage(); await b.goto(URL + '#/erreurs'); await b.waitForTimeout(500);
  for (const k of w.slice(0, 2)) { const id = `e-${[...k].map((c) => c.charCodeAt(0).toString(16)).join('')}`; if (await b.locator(`#${id}`).isChecked()) await b.locator(`#${id}`).uncheck(); }
  await a.getByRole('button', { name: /Commencer/ }).click();
  const vusA = await reviserTout(a, 2);
  await b.getByRole('button', { name: /Réviser la sélection/ }).click();
  const vusB = await reviserTout(b, 2);
  await capture(b, 'V26-onglets');
  await b.waitForTimeout(300);
  const e = await lireEtat(a);
  verifier(vusA.length === 2 && e.revues[J1] === 30, `deux onglets : compteur ${e.revues[J1]} (A ${vusA.length}, B ${vusB.length})`);
  verifier(w.slice(0, 2).every((k) => e.cartes[k].box === 3 && e.cartes[k].ok === 2) && w.slice(2).every((k) => JSON.stringify(e.cartes[k]) === JSON.stringify(cartes[k])), `deux onglets : cartes ${JSON.stringify(e.cartes)}`);
  verifier(vusB.length === 2 && vusB.every((v) => v.delai === null), `onglet B : ${JSON.stringify(vusB)}`);
  obs.push('deux onglets : A 28 → 30 ; B en entraînement libre, ses cartes inchangées ; les révisions de A gardées');
  return obs.join(' ; ');
};
// V27 / V28 : copie d'essai de B-001 (trois items sur كِتَابٌ en tête) ; écoute puis écriture ratées, lecture juste.
CAS.V27 = async () => {
  const copie = seance('B-001');
  copie.exercices.unshift(
    { forme: 'ecoute', consigne: 'Écoutez, puis choisissez le mot entendu.', items: [{ id: 'B-001.t1', audio: KITAB, mot: KITAB, choix: [KITAB, 'بَابٌ'], rep: 0, corrige: 'كِتَابٌ = un livre.', comp: 'B001.ecoute' }] },
    { forme: 'ecrire', consigne: 'Écrivez le mot en touchant les lettres.', items: [{ id: 'B-001.t2', fr: 'un livre', rep: KITAB, mot: KITAB, corrige: 'كِتَابٌ = un livre.', comp: 'B001.vocab' }] },
    { forme: 'qcm', consigne: 'Que veut dire ce mot ?', items: [{ id: 'B-001.t3', ar: KITAB, choix: ['un livre', 'une porte'], rep: 0, mot: KITAB, corrige: 'كِتَابٌ = un livre.', comp: 'B001.vocab' }] });
  const avant = (ctx) => ctx.route('**/content/fr/seances/B-001.json', (r) => r.fulfill({ json: copie }));
  const p = await ouvrir(neuf({ cartes: { [KITAB]: { box: 3, due: jours(J1, 4), ok: 2, ko: 0 } }, enCours: { id: 'B-001', etape: 'entrainer', date: J1, tentative: 'v27' } }), '#/seance/B-001', { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante'), avant });
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const items = copie.exercices.slice(0, 3).map((g) => ({ forme: g.forme, ...g.items[0] }));
  for (const [it, juste] of [[items[0], false], [items[1], false], [items[2], true]]) {
    await p.locator(`[data-item="${it.id}"]`).waitFor();
    if (it.audio) await p.locator(`[data-item="${it.id}"][data-entendu]`).waitFor({ timeout: 4000 }); // écoute jugée seulement une fois entendue (F1)
    await repondre(p, it, juste);
    await p.getByRole('button', { name: 'Continuer' }).last().click(); await p.waitForTimeout(150);
  }
  let e = await lireEtat(p);
  const r1 = e.raisons?.[KITAB] || {};
  verifier(r1.ecoute && r1.ecriture && r1.ecriture.seance === 'B-001', `après écoute et écriture ratées puis lecture juste : ${JSON.stringify(r1)}`);
  await aller(p, '#/erreurs');
  const mods = await p.locator('.detail-difficulte[data-modalite]').first().getAttribute('data-modalite');
  verifier(/ecoute/.test(mods) && /ecriture/.test(mods), `Mes erreurs : ${mods}`);
  await capture(p, 'V27-erreurs');
  await p.context().close();
  // J2, sans voix : la reprise est l'écriture (l'écoute attend une voix) ; écrit juste → seule l'écriture est consolidée.
  const q = await ouvrir(e, '#/cartes', { horloge: J2 + 'T10:00:00', init: voixSimulee('absente') });
  await q.getByRole('button', { name: /Commencer/ }).click();
  await q.getByText('Écrivez-le en arabe').waitFor();
  for (const l of KITAB.replace(/[ً-ٰٟ]/g, '')) await q.locator('.tuiles button:not([disabled])').filter({ hasText: exact(l) }).first().click();
  await q.getByRole('button', { name: 'Vérifier' }).click();
  await q.locator('.notes button.note').nth(1).click(); await q.waitForTimeout(300);
  e = await lireEtat(q);
  verifier(e.raisons?.[KITAB]?.ecoute && !e.raisons[KITAB].ecriture, `J2, écrit juste : ${JSON.stringify(e.raisons?.[KITAB])}`);
  await aller(q, '#/erreurs');
  const t = await texte(q);
  verifier(/mot non reconnu à l’écoute/.test(t) && /quand le son sera lisible/.test(t), 'J2 : l’écoute ratée n’est plus visible');
  await capture(q, 'V27-J2');
  return `J1 : écoute ratée, écriture ratée, lecture juste → ${Object.keys(r1).join(' + ')} restent (Mes erreurs : ${mods}) ; J2 sans voix : reprise à l’écrit, juste → écoute seule reste, annoncée pour une voix qui répond`;
};
// V29 / V30 : ancien profil sans réglages ; imports incomplets, incohérents, abîmés : la progression reste entière.
CAS.V29 = async () => {
  const ancien = neuf({ cartes: { [KITAB]: { box: 3, due: jours(J1, 2), ok: 2, ko: 0 } } }); delete ancien.reglages;
  const p = await ouvrir(ancien, '#/reglages', { horloge: J1 + 'T10:00:00' });
  const ecran = await p.locator('#delais').inputValue();
  await p.goto(URL + '#/'); await p.waitForTimeout(500);
  verifier(ecran === 'valides' && await p.locator('[data-offre="delais"]').count() === 1, `ancien profil sans réglages : délais « ${ecran} », proposition ${await p.locator('[data-offre="delais"]').count()}`);
  return 'profil sans « reglages » : délais validés gardés, choix réversible proposé à l’Accueil';
};
CAS.V30 = async () => {
  const p = await ouvrir(neuf({ cartes: { [KITAB]: { box: 3, due: jours(J1, 2), ok: 2, ko: 0 } }, revues: { [J1]: 4 } }), '#/reglages', { horloge: J1 + 'T10:00:00' });
  const avant = await p.evaluate(() => localStorage.getItem('mam_v1'));
  const base = { version: 1, profil: { pseudo: 'Import' }, seances: {}, cartes: { 'بَابٌ': { box: 2, due: J1, ok: 1, ko: 0 } }, jours: [J1] };
  const refus = { 'revues négatives': { revues: { [J1]: -3 } }, 'choix de délais inconnu': { choixDelais: { choix: 'rapide', date: J1 } },
    'raison abîmée': { raisons: { 'بَابٌ': { danse: { le: J1, n: 1 } } } }, 'compteur décimal': { cartes: { 'بَابٌ': { box: 2, due: J1, ok: 1.5, ko: 0 } } },
    'date illisible': { seances: { 'A-001': { date: J1, pct: 100, revuLe: '07/12/2026' } } } };
  const obs = [];
  for (const [nom, x] of Object.entries(refus)) {
    const f = path.join(os.tmpdir(), 'madina-v30.json'); fs.writeFileSync(f, JSON.stringify({ ...base, ...x }));
    p.alertes.length = 0;
    await p.locator('input[type=file]').first().setInputFiles(f); await p.waitForTimeout(300);
    verifier(p.alertes.some((a) => /ne peut pas être importé/.test(a)), `${nom} : accepté (${p.alertes.join(' | ')})`);
    verifier(avant === await p.evaluate(() => localStorage.getItem('mam_v1')), `${nom} : progression changée`);
    obs.push(`${nom} : refusé`);
  }
  // fichier du lot 4 (raisons à l'ancienne, sans « reglages ») : accepté, migré, délais validés
  const f = path.join(os.tmpdir(), 'madina-v30-ok.json');
  fs.writeFileSync(f, JSON.stringify({ ...base, raisons: { 'بَابٌ': { mod: 'ecriture', le: J1, src: 'revision' } } }));
  await p.locator('input[type=file]').first().setInputFiles(f); await p.waitForTimeout(300);
  await p.getByRole('button', { name: 'Remplacer' }).click(); await p.waitForTimeout(500);
  const e = await lireEtat(p);
  verifier(e.raisons['بَابٌ']?.ecriture?.n === 1 && e.reglages.delais === 'valides' && e.cartes['بَابٌ'].box === 2, `import du lot 4 : ${JSON.stringify([e.raisons, e.reglages.delais])}`);
  obs.push('sauvegarde du lot 4 incomplète : acceptée, raison migrée par compétence, délais validés');
  return obs.join(' ; ');
};
// V31 : raté à l'écrit, variante réussie, fermeture, réouverture le lendemain : le mot revient à écrire.
CAS.V31 = async () => {
  const c0 = { box: 3, due: J1, ok: 2, ko: 0 };
  const p = await ouvrir(neuf({ cartes: { [KITAB]: c0 } }), '#/cartes', { horloge: J1 + 'T10:00:00', init: 'Math.random = () => 0;' });
  await p.getByRole('button', { name: /Commencer/ }).click();
  await p.getByText('Écrivez-le en arabe').waitFor();
  const vus = await reviserTout(p, 0, 2); // « Je ne sais pas », puis la variante (lecture) : « Bien »
  let e = await lireEtat(p);
  verifier(vus.length === 2 && vus[0].ecrire && vus[1].repasse && vus[1].forme !== 'fr-ar', `J1 : ${JSON.stringify(vus)}`);
  verifier(e.cartes[KITAB].box === 1 && e.cartes[KITAB].due === J2 && (e.raisons[KITAB]?.ecriture || e.raisons[KITAB]?.mod === 'ecriture'), `J1 : ${JSON.stringify([e.cartes[KITAB], e.raisons])}`);
  await p.context().close(); // fermeture
  const q = await ouvrir(e, '#/cartes', { horloge: J2 + 'T09:00:00' });
  await q.getByRole('button', { name: /Commencer/ }).click();
  await q.getByText('Écrivez-le en arabe').waitFor();
  await capture(q, 'V31-J2');
  for (const l of KITAB.replace(/[ً-ٰٟ]/g, '')) await q.locator('.tuiles button:not([disabled])').filter({ hasText: exact(l) }).first().click();
  await q.getByRole('button', { name: 'Vérifier' }).click();
  await q.locator('.notes button.note').nth(1).click(); await q.waitForTimeout(300);
  e = await lireEtat(q);
  verifier(!e.raisons[KITAB] && e.cartes[KITAB].box === 2 && !e.erreurs[KITAB], `J2 : ${JSON.stringify([e.cartes[KITAB], e.raisons, e.erreurs])}`);
  return 'J1 : écrit raté (boîte 1, demain), variante en lecture réussie sans effet ; fermé ; J2 : revient à écrire, écrit juste → boîte 2, difficulté soldée';
};
// V32 : minuit passe, application ouverte : date locale et plafonds du nouveau jour.
CAS.V32 = async () => {
  const ws = motsDe('B-001', 3), cartes = Object.fromEntries(ws.map((k) => [k, { box: 2, due: J2, ok: 1, ko: 0 }]));
  const p = await ouvrir(neuf({ cartes, revues: { [J1]: 30 }, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: 30 } }), '#/cartes', { horloge: J1 + 'T23:59:40' });
  const avantMinuit = await p.locator('.grand-chiffre').innerText();
  await p.waitForFunction(() => /^3/.test(document.querySelector('.grand-chiffre')?.innerText || ''), null, { timeout: 50000 });
  const date = await logique(p, 'return L.aujourdhui()');
  await p.getByRole('button', { name: /Commencer/ }).click();
  const vus = await reviserTout(p, 2);
  const e = await lireEtat(p);
  verifier(date === J2 && vus.length === 3 && vus.every((v) => v.delai) && e.revues[J2] === 3 && !e.revues[J1], `après minuit : date ${date}, ${vus.length} cartes, compteur ${JSON.stringify(e.revues)}`);
  await capture(p, 'V32');
  return `23:59:40, ${avantMinuit.replace(/\s+/g, ' ')} (plafond de la veille atteint) ; après minuit sans recharger : ${date}, 3 cartes dues, révisées et comptées sur le nouveau jour`;
};
// V33 : la même carte ratée plusieurs fois : la reprise immédiate ne compte pas ; une nouvelle tentative, si.
CAS.V33 = async () => {
  const p = await ouvrir(neuf({ cartes: { [KITAB]: { box: 3, due: J1, ok: 2, ko: 0 } } }), '#/cartes', { horloge: J1 + 'T10:00:00', init: 'Math.random = () => 0.4;' });
  await p.getByRole('button', { name: /Commencer/ }).click();
  const vus = await reviserTout(p, 0, 0); // raté, puis raté encore à la reprise immédiate
  let e = await lireEtat(p);
  const r1 = JSON.stringify([e.cartes[KITAB].ko, e.erreurs[KITAB], e.revues[J1], Object.values(e.raisons[KITAB]).map((x) => x.n)]);
  verifier(vus.length === 2 && e.cartes[KITAB].ko === 1 && e.erreurs[KITAB] === 1 && e.revues[J1] === 1, `reprise immédiate comptée : ${r1}`);
  // nouvelle tentative le même jour (Mes erreurs) : comptée une fois de plus
  await aller(p, '#/erreurs');
  await p.getByRole('button', { name: /Réviser la sélection/ }).click();
  await reviserTout(p, 0, 0);
  e = await lireEtat(p);
  const r2 = JSON.stringify([e.cartes[KITAB].ko, e.erreurs[KITAB], e.revues[J1]]);
  verifier(e.cartes[KITAB].ko === 2 && e.erreurs[KITAB] === 2 && e.revues[J1] === 2, `nouvelle tentative : ${r2}`);
  return `révision : ratée deux fois de suite (reprise immédiate) → [échecs, erreurs, révisions, n] ${r1} ; nouvelle tentative dans Mes erreurs → ${r2}`;
};
// V4 · lots 5B, 5C, 5H sur B-006 : volets, aides « Je n'ai pas compris », exemples corrigés (P04), reprise au bon volet,
// « Revoir la règle » puis retour à la même question, « À vous de jouer » avec indice (réussite accompagnée) puis inédite seule.
// G1 (12 décembre 2026) : parcours 15 / 30 / 45 min / libre, points d'arrêt après la Leçon et après les Exemples corrigés,
// exercices facultatifs du parcours approfondi, durée estimée distinguée de la durée mesurée.
CAS.G1parcours = async () => {
  const s = seance('B-006'), obs = [];
  // Réglages : quatre parcours ; sans choix, 30 min par jour donne « standard » ; le choix est gardé en texte
  let p = await ouvrir(neuf(), '#/reglages/rythme');
  const opts = await p.locator('#parcours option').evaluateAll((l) => l.map((o) => o.value));
  verifier(JSON.stringify(opts) === '["fractionne","standard","approfondi","libre"]', 'parcours proposés : ' + opts);
  verifier(await p.locator('#parcours').inputValue() === 'standard', 'parcours par défaut');
  await p.selectOption('#parcours', 'fractionne');
  verifier((await lireEtat(p)).reglages.parcours === 'fractionne', 'choix du parcours non gardé');
  obs.push('Réglages : 4 parcours, standard par défaut, choix gardé');
  // Fractionné : arrêt conseillé après la leçon ; s'arrêter garde « Exemples corrigés » pour la reprise
  p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], parcours: 'fractionne' }, enCours: { id: 'B-006', etape: 'comprendre', date: auj } }), '#/seance/B-006');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, s);
  verifier(await p.locator('[data-arret-conseille="comprendre"]').count() === 1, 'fractionné : arrêt conseillé après la leçon absent');
  await p.locator('[data-arret="comprendre"]').click(); await p.waitForTimeout(300);
  let e = await lireEtat(p);
  verifier(e.enCours.etape === 'exemples' && e.jours.includes(auj), 'arrêt après la leçon : reprise ou jour d’étude perdus ' + JSON.stringify(e.enCours.etape));
  obs.push('fractionné : arrêt conseillé après la leçon, reprise aux exemples corrigés');
  // Standard : l'arrêt conseillé est après les exemples ; il reprend aux exercices (A-014 : séance en un jour)
  p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], parcours: 'standard' }, enCours: { id: 'A-014', etape: 'exemples', date: auj } }), '#/seance/A-014');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, seance('A-014'), '[data-arret="exemples"]');
  verifier(await p.locator('[data-arret-conseille="exemples"]').count() === 1 && await p.locator('[data-arret="exemples"]').count() === 1, 'standard : arrêt après les exemples absent');
  await p.locator('[data-arret="exemples"]').click(); await p.waitForTimeout(300);
  verifier((await lireEtat(p)).enCours.etape === 'entrainer', 'arrêt après les exemples : reprise perdue');
  obs.push('standard : arrêt conseillé après les exemples corrigés, reprise aux exercices');
  // Libre : arrêt possible, jamais « conseillé »
  p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], parcours: 'libre' }, enCours: { id: 'A-014', etape: 'exemples', date: auj } }), '#/seance/A-014');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, seance('A-014'), '[data-arret="exemples"]');
  verifier(await p.locator('[data-arret="exemples"]').count() === 1 && !(await p.locator('[data-arret-conseille]').count()), 'libre : arrêt possible sans conseil attendu');
  // Approfondi : exercices facultatifs des séances précédentes, que l'on peut passer
  p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], parcours: 'approfondi' }, enCours: { id: 'B-006', etape: 'approfondir', date: auj } }), '#/seance/B-006');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(500);
  verifier(await p.locator('[data-approfondir]').count() === 1 && /Facultatif/.test(await texte(p)), 'approfondi : exercices facultatifs absents');
  await p.locator('[data-passer="approfondir"]').click(); await p.waitForTimeout(300);
  verifier((await texte(p)).includes('Se rappeler de mémoire'), 'passer les exercices facultatifs ne mène pas à la synthèse');
  obs.push('approfondi : exercices facultatifs proposés, que l’on peut passer');
  // Durée : estimation affichée au début ; durée mesurée distinguée après un passage complet
  p = await ouvrir(neuf({ durees: { 'A-014': { le: auj, durees: { comprendre: 900, entrainer: 900 }, aides: 0 } } }), '#/seance/A-014');
  const d = await p.locator('[data-duree]').first().innerText();
  verifier(/environ \d+ min \(estimation\)/.test(d) && /30 min mesurées/.test(d), 'durée : ' + d);
  obs.push('durée : « ' + d + ' »');
  return obs;
};

// G1b (12 décembre 2026) : mots de découverte de l'alphabet, montrés avec aide, jamais exigés.
CAS.G1bdecouverte = async () => {
  const s = seance('A-004'), obs = [];
  const idx = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8')).seances.find((x) => x.id === 'A-004');
  verifier(idx.decouverte && idx.cibles === 'جحخ', 'index.json : mots de découverte de A-004 absents');
  // Album : mot souligné, lettre étudiée en couleur, liaisons gardées (même largeur qu'un mot sans couleur), sens et son sur demande
  let p = await ouvrir(neuf(), '#/album/A-004');
  await p.locator('.decouverte').first().waitFor();
  verifier(await p.locator('.note-decouverte').count() === 1, 'album : note sur les mots de découverte absente');
  const d = p.locator('.decouverte', { has: p.locator('.lettre-cible') }).first();
  const mot = await d.getAttribute('data-mot');
  verifier(Object.keys(idx.decouverte).includes(mot), 'mot marqué hors de la liste : ' + mot);
  const ecart = await d.evaluate((el) => { const html = el.innerHTML, avec = el.getBoundingClientRect().width; el.textContent = el.textContent; // même place, sans couleur
    const r = Math.abs(el.getBoundingClientRect().width - avec); el.innerHTML = html; return r; });
  verifier(ecart < 2, `liaisons rompues par la couleur : écart de ${ecart.toFixed(1)} px`);
  await d.click(); await p.waitForTimeout(150);
  const sens = await p.locator('.sens-mot:not([hidden]), .sens-decouverte').first().innerText();
  verifier(sens.includes(idx.decouverte[mot]) && /lettre en couleur/.test(sens), 'album : sens du mot de découverte absent : ' + sens);
  obs.push(`album : « ${mot} » souligné, lettre étudiée en couleur sans rompre les liaisons (écart ${ecart.toFixed(1)} px), sens « ${idx.decouverte[mot]} » sur demande`);
  // Exercices : dans une question, ni couleur ni sens ; seulement le son et « seule la lettre étudiée compte »
  p = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'entrainer', date: auj } }), '#/seance/A-004');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  const tous = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })));
  let vu = false;
  for (let k = 0; k < 30 && !vu; k++) {
    await p.locator('[data-item]').first().waitFor();
    if (await p.locator('.decouverte').count()) {
      verifier(!(await p.locator('.decouverte .lettre-cible').count()), 'question : la lettre étudiée est colorée (réponse lisible dans l’énoncé)');
      await p.locator('.decouverte').first().click(); await p.waitForTimeout(150);
      const t = await p.locator('.sens-decouverte').first().innerText();
      verifier(/seule la lettre étudiée compte/.test(t) && !Object.values(idx.decouverte).some((f) => t.includes(f)), 'question : sens montré ou consigne absente : ' + t);
      vu = true; break;
    }
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    await repondre(p, tous.find((x) => x.id === id), true);
    const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(150);
  }
  verifier(vu, 'aucun mot de découverte rencontré dans les exercices de A-004');
  obs.push('question : mot de découverte sans couleur ni sens, « seule la lettre étudiée compte »');
  return obs;
};

// Correction (arbitrage du 12 décembre 2026) : pourquoi, puis comment réussir une question semblable (conseil de la compétence).
CAS.G1correction = async () => {
  const obs = [];
  for (const sid of ['A-004', 'B-006']) {
    const s = seance(sid);
    const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'entrainer', date: auj } }), '#/seance/' + sid);
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
    const tous = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it })));
    let id, it; // le conseil n'apparaît qu'après une erreur : on avance jusqu'à une question que l'on peut rater
    for (;;) {
      id = await p.locator('[data-item]').first().getAttribute('data-item'); it = tous.find((x) => x.id === id);
      const ratable = it.forme !== 'relier';
      await repondre(p, it, !ratable); await p.waitForTimeout(200);
      if (ratable) break;
      verifier(!(await p.locator('[data-conseil]').count()), `${sid} : conseil affiché après une réponse juste`);
      await p.getByRole('button', { name: 'Continuer' }).click(); await p.waitForTimeout(200);
    }
    const conseil = s.conseils[it.comp || s.competence];
    const txt = await p.locator('[data-conseil]').first().innerText();
    verifier(txt.startsWith('Pour une question semblable') && txt.replace(/\s+/g, ' ').includes(conseil.replace(/\s+/g, ' ').slice(0, 30)), `${sid} : conseil absent ou faux : ${txt}`);
    const corr = await p.locator('.retour .corrige').first().innerText();
    verifier(corr.trim().length > 20, `${sid} : correction vide`);
    obs.push(`${sid} ${id} raté : correction (« ${corr.slice(0, 50)}… ») puis « ${txt.slice(0, 70)}… »`);
  }
  return obs;
};

// G2 (12 décembre 2026) : pratique des dialogues de B-005 (dix activités demandées par l'utilisateur).
CAS.G2dialogue = async () => {
  const s = seance('B-005'), obs = [];
  const d1 = []; for (const b of s.contenu) { if (b.t === 'pratique') break; const m = /^([A-ZÀ-Ý][\p{L}'-]+) : (.+)$/u.exec(b.fr || ''); if (b.t === 'exemple' && m) d1.push({ qui: m[1], ar: b.ar, fr: m[2] }); }
  const p = await ouvrir(neuf({ enCours: { id: 'B-005', etape: 'comprendre', date: auj } }), '#/seance/B-005');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  await avancer(p, s, '[data-pratique]');
  const pr = p.locator('[data-pratique]').first();
  // 1-2-4 (MAD-013) : toutes les répliques de B-005 sont des phrases : lecture complète, une ligne par réplique, sans bouton son
  // ni « Écoute à vérifier » (rien à entendre), lettres latines selon le réglage (activées par défaut), traduction repliée.
  await pr.locator('[data-mode="tout"]').click();
  verifier(await pr.locator('.pratique-ligne').count() === d1.length && !(await pr.locator('.pratique-ligne .son, .pratique-ligne [data-attente-son]').count()) && /Lire tout le dialogue/.test(await pr.innerText()), 'lecture complète : répliques manquantes ou bouton son présent');
  verifier(!(await pr.locator('.pratique-ligne details.traduction[open]').count()), 'traduction ouverte d’office');
  verifier(!(await pr.locator('[data-ecoute="a-verifier"]').count()) && await pr.locator('.pratique-ligne .translit').count() === d1.length, 'phrases : « Écoute à vérifier » affiché ou lettres latines absentes');
  obs.push(`lecture complète : ${d1.length} répliques lues des yeux (phrases sans son), lettres latines, traduction repliée`);
  // 3 : réplique par réplique, à écouter ; plus d'enregistrement (MAD-010)
  await pr.locator('[data-mode="repeter"]').click();
  for (let i = 1; i < d1.length; i++) {
    verifier((await pr.locator('h3').innerText()).includes(`réplique ${i} sur ${d1.length}`), 'répétition : mauvais rang');
    verifier(!(await pr.locator('details', { hasText: 'Comparer avec ma voix' }).count()) && !/répétez/i.test(await pr.innerText()), 'réplique par réplique : enregistrement ou répétition encore demandés');
    await pr.locator('[data-suite]').click();
  }
  verifier(await pr.getByRole('button', { name: 'Terminer' }).count() === 1, 'répétition : fin absente');
  obs.push('réplique par réplique : lecture seule, sans enregistrement ni répétition');
  // 6-7 : jeu de rôle (Anas), réplique cachée jusqu'au modèle, puis inversion des rôles (Rachid)
  const [r1, r2] = [...new Set(d1.map((l) => l.qui))];
  await pr.locator(`.choix-aides [data-role="${r2}"]`).click();
  for (const l of d1) {
    if (l.qui === r2) {
      verifier(await pr.locator('[data-a-vous]').count() === 1 && !(await pr.locator('.pratique-zone').innerText()).includes(l.ar), `jeu de rôle : la réplique de ${r2} est visible avant le modèle`);
      verifier((await pr.locator('[data-a-vous]').innerText()).includes(l.fr) && await pr.locator('[data-a-vous] textarea').count() === 1, 'jeu de rôle : sens de la réplique ou zone d’écriture absents');
      await pr.locator('[data-modele]').click();
      verifier((await pr.locator('.pratique-ligne .phrase-ar').innerText()).includes(l.ar), 'jeu de rôle : modèle absent');
    } else verifier((await pr.locator('.pratique-ligne .phrase-ar').innerText()).includes(l.ar), `jeu de rôle : réplique de ${r1} absente`);
    await pr.locator('[data-suite]').click();
  }
  await pr.locator(`.pratique-zone [data-role="${r1}"]`).click();
  verifier(await pr.locator('[data-a-vous]').count() === 1, 'inversion des rôles : la première réplique n’est pas à écrire');
  obs.push(`jeu de rôle (${r2}) : réplique écrite, cachée puis modèle ; inversion des rôles (${r1})`);
  // 5-8-9 : réplique à compléter, autre situation, réponse personnelle sans modèle visible (contenu contrôlé par build_contenu.py)
  const items = s.exercices.flatMap((e) => e.items.map((it) => ({ forme: e.forme, ...it })));
  verifier(items.some((it) => it.replique) && items.some((it) => it.forme === 'oral' && it.situation) && items.some((it) => it.forme === 'oral' && it.personnel && !it.debuts), 'exercices de dialogue manquants');
  obs.push(`exercices : ${items.filter((it) => it.replique).length} répliques à compléter, ${items.filter((it) => it.situation).length} situations nouvelles, réponse personnelle sans modèle visible`);
  return obs;
};

// MAD-016 : reprise de la leçon. Nouvelle sauvegarde (bloc) : l'écran quitté ; ancienne (pos seul) : l'écran qui suit la dernière
// vérification faite ; position hors limites : la leçon s'ouvre quand même. La barre avance à chaque écran, sans débordement.
CAS.MAD016seance = async () => {
  const obs = [], s = seance('A-003'), verifs = s.contenu.filter((b) => b.t === 'verif');
  const ouvrirA = async (enCours, options) => { const p = await ouvrir(neuf({ enCours: { id: 'A-003', etape: 'comprendre', date: auj, ...enCours } }), '#/seance/A-003', options);
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator('.ecran').waitFor(); return p; };
  let p = await ouvrirA({ pos: 1 });
  const apres = s.contenu[s.contenu.indexOf(verifs[0]) + 1].fr;
  verifier((await texte(p)).includes(apres), 'ancienne sauvegarde (pos 1) : ' + (await texte(p)).slice(0, 120));
  await p.getByRole('button', { name: 'Précédent' }).click(); await p.locator('[data-verif]').waitFor();
  verifier(await p.locator('[data-continuer]').count() === 1, 'vérification faite avant le rechargement : à refaire pour avancer');
  await p.context().close();
  for (const enCours of [{ pos: 99 }, { pos: 0, bloc: 9999 }]) { const x = await ouvrirA(enCours); verifier(await x.locator('.ecran').count() === 1, 'position hors limites : ' + JSON.stringify(enCours)); await x.context().close(); }
  for (const largeur of [320, 375]) {
    p = await ouvrirA({}, { viewport: { width: largeur, height: 667 } });
    let avance = -1, n = 0;
    await avancer(p, s, null, async () => {
      const m = await p.evaluate(() => ({ l: document.documentElement.scrollWidth - innerWidth, a: +document.querySelector('.progression span').style.width.replace('%', ''), b: document.querySelector('.pied')?.getBoundingClientRect().bottom, h: innerHeight, f: document.activeElement?.id }));
      n++; verifier(m.l <= 0, `débordement de ${m.l} px à ${largeur} px, écran ${n}`); verifier(m.a >= avance, `la barre recule : ${avance} → ${m.a}`); avance = m.a;
      verifier(m.b === undefined || Math.abs(m.b - m.h) < 2, `bouton principal hors du bas de l’écran : ${m.b} / ${m.h}`);
      verifier(m.f === 'vue', 'focus non déplacé sur le nouvel écran');
      if (n === 8 && largeur === 375) { const avant = await p.locator('.ecran').innerText(); await p.reload(); await p.waitForTimeout(400); await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator('.ecran').waitFor();
        verifier(await p.locator('.ecran').innerText() === avant, 'rechargement : écran quitté perdu'); }
    });
    obs.push(`${largeur} px : ${n} écrans, bouton toujours en bas, aucun débordement`);
    await p.context().close();
  }
  return 'reprise : ancienne sauvegarde après la vérification faite, nouvelle à l’écran quitté ; ' + obs.join(' ; ');
};

// MAD-017 : rappel des séances d'avant ; après une erreur, un essai aidé puis un essai sans aide, jamais plus ; ton encourageant.
// MAD-018 : retour après une absence (12 cartes les mieux sues d'abord, le reste gardé), seuil en réponses, lettres non liantes.
CAS.MAD018 = async () => {
  const cles = MOTS.mots.slice(0, 40).map((m) => m.ar), jadis = jours(auj, -10);
  const cartes = Object.fromEntries(cles.map((k, i) => [k, { box: i < 28 ? 1 : 2, due: jours(auj, -3), ok: 1, ko: 0 }]));
  const depart = { cartes, jours: [jadis], seances: { 'A-001': { date: jadis, pct: 90 } }, reglages: { jours: [1, 2, 3, 4, 5], revisionsMax: 30 } };
  let p = await ouvrir(neuf(depart), '#/');
  verifier(await p.locator('.retour-absence a[href="#/cartes"]').count() === 1, 'l’accueil propose une courte révision');
  await p.context().close();
  p = await ouvrir(neuf(depart), '#/cartes');
  verifier(await p.locator('[data-reprise]').getAttribute('data-reprise') === '12' && (await p.locator('.grand-chiffre').innerText()).startsWith('12'), 'reprise de 12 cartes');
  await capture(p, 'MAD018-reprise');
  await p.locator('[data-reprise]').click(); await reviserTout(p, 2);
  const e = await lireEtat(p), vues = cles.filter((k) => e.cartes[k].due > auj);
  verifier(vues.length === 12 && vues.every((k) => cartes[k].box === 2) && Object.keys(e.cartes).length === 40, `12 cartes les mieux sues revues, aucune perdue : ${vues.length}`);
  await p.context().close();
  p = await ouvrir(e, '#/cartes'); // la reprise faite, la journée redevient ordinaire : 30 - 12
  verifier(await p.locator('[data-reprise]').count() === 0 && (await p.locator('.grand-chiffre').innerText()).startsWith('18'), 'ensuite : 18 cartes au plus');
  await p.context().close();
  p = await ouvrir(neuf({ ...depart, jours: [jours(auj, -3)] }), '#/cartes');
  verifier(await p.locator('[data-reprise]').count() === 0, 'absence de 3 jours : révision ordinaire');
  await p.context().close();
  // mots restés en attente : ils entrent en ouvrant Révision
  p = await ouvrir(neuf({ enAttente: cles.slice(0, 3) }), '#/cartes');
  verifier(Object.keys((await lireEtat(p)).cartes).length === 3, 'mots en attente introduits sans refaire de séance');
  await p.context().close();
  return 'reprise douce, plafond, mots en attente';
};
CAS.MAD017 = async () => {
  const obs = [], tousItems = (id) => seance(id).exercices.flatMap((g) => g.items.map((x) => ({ forme: g.forme, ...x })));
  const suivre = async (p) => { const c = p.getByRole('button', { name: 'Continuer' }); if (await c.count()) await c.last().click(); await p.waitForTimeout(120); };
  // Rappel de A-004 : 2 questions de A-003, 1 plus ancienne
  let p = await ouvrir(neuf({ seances: Object.fromEntries(['A-001', 'A-002', 'A-003'].map((k) => [k, { date: auj, pct: 90 }])) }), '#/seance/A-004');
  await p.getByRole('button', { name: 'Commencer', exact: true }).click();
  const vues = [];
  while (await p.locator('[data-mele-id]').count()) {
    const sid = await p.locator('[data-mele]').getAttribute('data-mele'), id = await p.locator('[data-mele]').getAttribute('data-mele-id'); vues.push(sid);
    await repondre(p, tousItems(sid).find((x) => x.id === id), true); await suivre(p);
  }
  verifier(vues.filter((x) => x === 'A-003').length === 2 && vues.length === 3 && vues.some((x) => x < 'A-003'), 'rappel de A-004 : ' + vues);
  verifier(await p.getByRole('button', { name: 'Commencer la leçon' }).count() === 1, 'le rappel ne mène pas à l’objectif');
  await p.context().close(); obs.push(`rappel de A-004 : ${vues.join(', ')}`);
  // A-005 : premier QCM à 3 choix raté trois fois
  const items = tousItems('A-005'), cible = items.find((x) => x.forme === 'qcm' && x.choix.length > 2 && !x.audio), avant = {};
  for (const x of items) { if (x.id === cible.id) break; avant[x.id] = { juste: true }; }
  p = await ouvrir(neuf({ enCours: { id: 'A-005', etape: 'entrainer', date: auj, tentative: 'm17', reponses: avant } }), '#/seance/A-005');
  await p.getByRole('button', { name: /Reprendre/ }).click();
  const essais = [];
  for (let n = 0; n < 40 && await p.locator('[data-item]').count(); n++) {
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    if (id === cible.id) {
      const b = p.locator('[data-essai]'), genre = await b.count() ? await b.getAttribute('data-essai') : 'premier', nb = await p.locator('.choix button').count();
      const bon = cible.choix[cible.rep], k = await p.locator('.choix button').evaluateAll((l, x) => l.findIndex((y) => y.textContent.trim() !== x), bon);
      await p.locator('.choix button').nth(k).click();
      const fond = await p.locator('.retour').evaluate((x) => getComputedStyle(x).backgroundColor);
      essais.push({ genre, nb, suite: await p.locator('[data-suite-erreur]').innerText(), n, fond }); await suivre(p);
      if (essais.length === 1) await capture(p, 'MAD017-apres'); continue;
    }
    if (essais.length === 3 && n > essais[2].n + 5) break;
    const x = items.find((y) => y.id === id); if (!x) break; // « À vous de jouer »
    if (x.audio && x.forme === 'libre') { await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'Juste', exact: true }).click(); await p.waitForTimeout(120); continue; }
    await repondre(p, x, true); await suivre(p);
  }
  verifier(essais.map((x) => x.genre).join() === 'premier,aide,seul' && essais[1].nb === 2 && essais[0].nb === cible.choix.length && essais[2].nb === cible.choix.length, 'essais : ' + JSON.stringify(essais));
  verifier(/réessaierez/.test(essais[0].suite) && /reviendra dans vos révisions/.test(essais[2].suite), 'ton : ' + JSON.stringify(essais));
  verifier((await lireEtat(p)).competences[cible.comp].ko === 1, 'une même difficulté comptée plusieurs fois');
  await p.context().close(); obs.push(`${cible.id} raté 3 fois : ${essais.map((x) => `${x.genre} (${x.nb} choix)`).join(', ')}, puis on avance ; comptée une seule fois`);
  return obs.join(' ; ');
};
CAS.V4volets = async () => {
  const s = seance('B-006'), obs = [];
  const p = await ouvrir(neuf({ enCours: { id: 'B-006', etape: 'comprendre', date: auj } }), '#/seance/B-006');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300);
  verifier(/Leçon/i.test(await p.locator('.tete-etape').first().innerText()), 'en-tête : volet « Leçon » attendu');
  // cinq aides sous la première notion, ouvertes sur place
  await avancer(p, s, 'details.pas-compris');
  const vusAides = new Set();
  await p.locator('details.pas-compris summary').first().click();
  for (const k of ['simple', 'exemple', 'compare', 'erreur', 'prerequis']) {
    await p.locator('details.pas-compris').first().locator(`[data-aide="${k}"]`).click(); await p.waitForTimeout(150);
    const t = await p.locator('details.pas-compris .aide-contenu').first().innerText();
    verifier(t.trim().length > 10 && !/null|undefined/.test(t), `aide « ${k} » vide : ${t}`);
  }
  let e = await lireEtat(p);
  verifier((e.enCours.aides || []).length === 5 && e.enCours.etape === 'comprendre', 'aides consultées non notées : ' + JSON.stringify(e.enCours.aides));
  obs.push('« Je n’ai pas compris » : 5 aides ouvertes sur place, notées dans la séance en cours');
  await avancer(p, s, null, async () => { for (const x of await p.locator('details.pas-compris > summary').allInnerTexts()) vusAides.add(x); });
  verifier(vusAides.size === s.aides.length, 'une aide par partie attendue');
  // « Précédent » : l'écran d'avant revient ; une vérification déjà faite garde sa réponse et ne bloque plus
  await p.getByRole('button', { name: 'Précédent' }).click(); await p.locator('.fiche-album').waitFor();
  await p.getByRole('button', { name: 'Précédent' }).click(); await p.getByRole('button', { name: 'Précédent' }).click();
  verifier(await p.locator('[data-verif] .retour').count() === 1 && await p.locator('main .actions button').count() === 1, '« Précédent » : la vérification faite a perdu sa réponse');
  await avancer(p, { contenu: [] }); // aucune question à refaire pour revenir à la fin
  const compAvant = JSON.stringify((await lireEtat(p)).competences || {});
  await p.getByRole('button', { name: 'Voir les exemples corrigés' }).click(); await p.waitForTimeout(300);
  const nEx = s.exemples_corriges.reduce((t, n) => t + n.items.length, 0);
  verifier(await p.locator('.exemple-corrige').count() === 1 && await p.locator('.raisonnement:not([hidden])').count() === 1 && !(await p.locator('[data-voir]').count()), 'premier exemple : un par écran, résolu d’emblée (MAD-017)');
  verifier(await p.locator('.raisonnement:not([hidden]) ol li').count() >= 2, 'premier exemple : raisonnement absent');
  await capture(p, 'V4-exemples');
  const exVus = new Set();
  await p.locator('[data-continuer]').click(); await p.waitForTimeout(150);
  e = await lireEtat(p);
  verifier(JSON.stringify(e.competences || {}) === compAvant && e.enCours.etape === 'exemples' && e.enCours.pos === 1, 'étudier un exemple a changé les compétences (P04) ou la position');
  obs.push(`${nEx} exemples corrigés, un par écran, le premier résolu, ensuite on cherche puis on dévoile, aucune compétence modifiée (P04)`);
  // reprise après rechargement : au volet « Exemples corrigés »
  await p.reload(); await p.waitForTimeout(400);
  verifier((await texte(p)).includes('Reprendre à l\'étape « Exemples corrigés »'), 'reprise : volet perdu');
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator('[data-exemple]').waitFor();
  verifier(await p.locator('[data-exemple]').getAttribute('data-exemple') === s.exemples_corriges[0].items[1].id, 'reprise : pas au 2e exemple');
  verifier(await p.locator('.raisonnement[hidden]').count() === 1 && await p.locator('[data-voir]').count() === 1, '2e exemple : correction cachée d’abord');
  exVus.add(s.exemples_corriges[0].items[0].id);
  await avancer(p, s, null, async () => { if (await p.locator('[data-exemple]').count()) exVus.add(await p.locator('[data-exemple]').getAttribute('data-exemple')); });
  verifier(exVus.size === nEx, `exemples vus : ${exVus.size} sur ${nEx}`);
  await p.getByRole('button', { name: 'Passer aux exercices' }).click(); await p.waitForTimeout(300);
  // « Revoir la règle » : fenêtre, puis retour à la même question ; réussite comptée « avec aide »
  const id1 = await p.locator('[data-item]').first().getAttribute('data-item');
  await p.getByRole('button', { name: 'Revoir la règle' }).click();
  verifier(await p.locator('dialog.regle-dialogue[open]').count(), 'la règle ne s’ouvre pas');
  await p.getByRole('button', { name: 'Revenir à la question' }).click(); await p.waitForTimeout(150);
  verifier(!(await p.locator('dialog[open]').count()) && (await p.locator('[data-item]').first().getAttribute('data-item')) === id1, 'retour à une autre question');
  const aToi = (a) => ({ ...a });
  const tous = [...s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, consigne: g.consigne, ...it }))), aToi(s.a_toi), aToi(s.a_toi.inedite)];
  for (;;) {
    await p.locator('[data-item]').first().waitFor();
    const id = await p.locator('[data-item]').first().getAttribute('data-item');
    if (id === s.a_toi.id) { await p.locator('[data-aide="indice"]').click(); await capture(p, 'V4-a-toi'); }
    await repondre(p, tous.find((x) => x.id === id), true);
    const cont = p.getByRole('button', { name: 'Continuer' }); if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(150);
    if (id === s.a_toi.inedite.id) break;
  }
  e = await lireEtat(p);
  const r = e.enCours.reponses || {};
  verifier(r[id1]?.juste && r[id1]?.statut === 'aide', `question après « Revoir la règle » : ${JSON.stringify(r[id1])}`);
  verifier(r[s.a_toi.id]?.juste && r[s.a_toi.id]?.statut === 'aide' && r[s.a_toi.inedite.id]?.juste && !r[s.a_toi.inedite.id]?.statut,
    `« À vous de jouer » : ${JSON.stringify([r[s.a_toi.id], r[s.a_toi.inedite.id]])}`);
  verifier(['comprendre', 'exemples'].every((k) => k in (e.enCours.durees || {})), 'durées par volet non mesurées : ' + JSON.stringify(e.enCours.durees));
  obs.push(`« Revoir la règle » : retour à ${id1}, réponse juste notée « avec aide » ; « À vous de jouer » avec indice : juste avec aide ; phrase inédite seule : juste, autonome ; durées mesurées par volet (${Object.keys(e.enCours.durees).join(', ')})`);
  return obs.join(' ; ');
};

// V4 · lot 5I : fiche d'album avec schéma à reconstruire avant la règle, trois questions, accès aux erreurs de la séance.
CAS.V4album = async () => {
  const obs = [];
  for (const id of ['A-001', 'A-002', 'A-004', 'B-001', 'B-006']) {
    const a = seance(id).album;
    const p = await ouvrir(neuf({ competences: { [`${id}.essai`]: { ko: 1, ok: 0, items: [], seance: id, libelle: 'essai' } } }), '#/album/' + id); await p.waitForTimeout(400);
    verifier(await p.locator('.regle-album').evaluate((d) => d.hidden), `${id} : règle visible avant le schéma`);
    const listes = await p.locator('.schema-album select').all();
    verifier(listes.length === a.schema.trous.length, `${id} : ${listes.length} cases vides au lieu de ${a.schema.trous.length}`);
    // une case fausse exprès : le corrigé de la case s'affiche, la règle s'ouvre quand même
    for (const [i, l] of listes.entries()) {
      const att = await l.getAttribute('data-attendu');
      const autre = (await l.locator('option').allInnerTexts()).find((o) => o !== att && o !== '…');
      await l.selectOption(i === 0 && autre ? autre : att);
    }
    await p.getByRole('button', { name: 'Vérifier mon schéma' }).click(); await p.waitForTimeout(150);
    const res = await p.locator('.schema-album [role=status]').innerText();
    verifier(!(await p.locator('.regle-album').evaluate((d) => d.hidden)) && (await p.locator('.corrige-trou').count()) === 1, `${id} : après le schéma : ${res}`);
    verifier((await p.locator('[data-erreurs-seance]').getAttribute('data-erreurs-seance')).endsWith('/1'), `${id} : erreur personnelle non signalée`);
    if (id === 'B-006') await capture(p, 'V4-album-schema');
    obs.push(`${id} : ${listes.length} cases, ${res.split('.')[0]}`);
    await p.context().close();
  }
  return obs.join(' ; ') + ' ; règle ouverte après le schéma, une erreur personnelle signalée avec lien vers « Mes erreurs »';
};

// Joue une suite de questions déjà affichée (étape Vérifier) : juste(item, i) dit s'il faut répondre juste.
async function jouerQuiz(p, items, juste, avant = null) {
  for (let i = 0; i < items.length; i++) {
    const item = items[i], j = juste(item, i);
    await p.locator('h2.consigne').first().waitFor();
    if (avant) await avant(i);
    await repondre(p, item, j);
    const cont = p.getByRole('button', { name: 'Continuer' });
    if (await cont.count()) await cont.last().click();
    await p.waitForTimeout(120);
  }
}
// Unités à toucher d'un exercice « écrire » : lettres seules, ou lettres et signes (mode vocalisation, F3).
const uniteesEcrire = (item) => [...item.rep.replace(item.mode === 'vocalisation' ? /[\u0653-\u065F\u0670\u0640؟،.!?\s]/g : /[\u064B-\u065F\u0670\u0640؟،.!?\s]/g, '')];
const exact = (t) => new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s') + '$');
async function repondre(p, item, juste) {
  const f = item.forme;
  if (['qcm', 'completer', 'ecoute'].includes(f)) {
    const c = juste ? item.choix[item.rep] : item.choix.find((x, i) => i !== item.rep);
    imageDe ??= (await import(path.join(__dirname, '..', 'app', 'icones.js'))).imageDe;
    const nom = imageDe(c)?.[1]; // un émoji du contenu s'affiche en dessin nommé (aria-label)
    await p.locator('.choix button:not([disabled])').filter(nom ? { has: p.locator(`svg[aria-label="${nom}"]`) } : { hasText: exact(c) }).first().click();
  } else if (f === 'vf') await p.getByRole('button', { name: (item.rep === juste) ? 'Vrai' : 'Faux', exact: true }).click();
  else if (f === 'ecrire') {
    if (juste) for (const l of uniteesEcrire(item)) await p.locator(`.tuiles button:not([disabled])[data-v="${l}"]`).first().click();
    await p.getByRole('button', { name: juste ? 'Vérifier' : 'Je ne sais pas' }).click();
  } else if (f === 'ordre') {
    for (const m of juste ? item.mots : [...item.mots].reverse()) await p.locator('.tuiles button:not([disabled])').filter({ hasText: exact(m) }).first().click();
    await p.getByRole('button', { name: 'Vérifier' }).click();
  } else if (f === 'erreur') {
    const autre = item.mots.findIndex((m, i) => i !== item.faux && !/^[؟،.!:—-]$/.test(m));
    await p.locator('.phrase-erreur button').filter({ hasText: exact(item.mots[juste ? item.faux : autre]) }).first().click();
    if (juste) await p.locator('.choix button:not([disabled])').filter({ hasText: exact(item.choix[item.rep]) }).first().click();
  } else if (f === 'libre') {
    await p.locator('textarea').fill(juste ? item.modele : 'لا');
    await p.getByRole('button', { name: 'Voir le corrigé' }).click();
    const b = p.getByRole('button', { name: /^(Continuer|Juste|Ma réponse est juste aussi|À revoir|Réussi|Voir le modèle)$/ });
    await b.first().waitFor();
    if (await p.getByRole('button', { name: 'Voir le modèle' }).count()) { await p.getByRole('button', { name: 'Voir le modèle' }).click(); await b.first().waitFor(); }
    if (!(await p.getByRole('button', { name: 'Continuer' }).count())) await p.getByRole('button', { name: juste ? /Juste|Réussi|juste aussi/ : /À revoir|À reprendre/ }).first().click();
  } else if (f === 'tri') {
    // réponse fausse : une mauvaise colonne d'abord (erreur en chemin), puis la bonne, sinon la question ne se termine jamais
    for (const [x, c] of item.elements) { await p.locator('.tuiles button').filter({ hasText: exact(x) }).first().click(); if (!juste) await p.locator('.tri-titre').nth((c + 1) % item.colonnes.length).click(); await p.locator('.tri-titre').nth(c).click(); }
  } else if (f === 'relier') {
    for (const [a, b] of item.paires) { await p.locator('.colonnes button').filter({ hasText: exact(a) }).first().click(); await p.locator('.colonnes button').filter({ hasText: exact(b) }).first().click(); }
  } else if (f === 'oral') { // MAD-010 : écouter (le modèle se cache), écrire, puis voir le modèle
    const ecoute = p.getByRole('button', { name: /Masquer le modèle/ }); if (await ecoute.count()) await ecoute.click();
    await p.locator('#libre').fill(juste ? item.modele : 'لا');
    await p.getByRole('button', { name: 'Voir la réponse modèle' }).click();
    await p.getByRole('button', { name: juste ? 'Réussi' : 'À revoir' }).click();
  } else if (f === 'redaction') {
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Vérifier mon texte' }).click();
    await p.getByRole('button', { name: juste ? 'Réussi' : 'À reprendre' }).click();
  } else if (f === 'rapide') {
    await p.getByRole('button', { name: 'Commencer', exact: true }).click();
    await p.getByRole('button', { name: 'J’ai fini' }).click();
  } else throw new Error('forme non jouée par la recette : ' + f);
}
// T04 / T05 : la salutation de B-005, avec ou sans يَا أَخِي, puis sans la question sur l'état.
async function expression(complete) {
  const s = seance('B-005');
  const g = s.exercices.findIndex((e) => e.items.some((it) => /Saluez votre voisin/.test(it.fr || '')));
  const item = s.exercices[g].items.find((it) => /Saluez votre voisin/.test(it.fr || ''));
  verifier(item, 'exercice de salutation introuvable');
  const p = await ouvrir(neuf());
  const saisie = complete ? 'السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟' : 'السَّلَامُ عَلَيْكُمْ';
  const r = await p.evaluate(async ({ item, saisie }) => { const L = await import('./logic.js'); return L.jugerLibre(item, saisie); }, { item, saisie });
  if (complete) {
    verifier(r.verdict === 'juste', 'salutation sans يَا أَخِي refusée : ' + JSON.stringify(r));
    return 'السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟ (sans يَا أَخِي) : admise sans pénalité';
  }
  verifier(r.verdict === 'incomplet' && r.messages.join(' ') === 'Vous avez salué votre voisin. Ajoutez une question sur son état.', 'message attendu absent : ' + JSON.stringify(r));
  return '« السَّلَامُ عَلَيْكُمْ » seul : « Vous avez salué votre voisin. Ajoutez une question sur son état. »';
}

// Contre-audit MAD-009/010, point 1 : mise à jour d'une installation existante. Même origine : un petit serveur dont on change
// les fichiers servis (ancienne version tirée de Git, puis version de travail). Cache HTTP d'une heure, comme un hébergeur.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const serveur = (racine) => new Promise((ok) => { const s = require('http').createServer((q, r) => {
  const f = path.join(racine.dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (err, b) => { if (err) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=3600' }); r.end(b); });
}); s.listen(0, () => ok(s)); });
// Catalogue des sons de cette version (MAD-011) : le nombre de fichiers attendus en cache.
const CATALOGUE = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'sons.json'), 'utf8')).sons;
const NSONS = Object.keys(CATALOGUE).length;
CAS.MAJ = async () => {
  const depuis = process.env.MAJ_DEPUIS || '9de4849', tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'madina-maj-'));
  require('child_process').execSync(`git archive ${depuis} app | tar -x -C ${tmp}`, { cwd: path.join(__dirname, '..') });
  const racine = { dir: path.join(tmp, 'app') }, srv = await serveur(racine), O = `http://localhost:${srv.address().port}/`;
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR', permissions: ['microphone'] });
  await ctx.addInitScript(SONDE_MICRO);
  await ctx.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, fixture());
  const p = await ctx.newPage(), fiche = () => p.locator('.enregistreur, button:has-text("M’enregistrer")').count();
  const version = () => p.evaluate(() => caches.keys().then((k) => k.filter((x) => x.startsWith('mam-'))));
  try {
    await p.goto(O + '#/alphabet/5'); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(800);
    const v0 = await version(), avant = await lireEtat(p);
    // l'enregistreur n'existe qu'avant MAD-010 (ex. 9de4849) ; depuis une version plus récente (ex. 5bd85c7), il est déjà absent
    const avaitMicro = require('child_process').execSync(`git show ${depuis}:app/app.js`, { cwd: path.join(__dirname, '..') }).toString().includes('M’enregistrer');
    verifier((await fiche() > 0) === avaitMicro && await p.evaluate(() => !!navigator.serviceWorker.controller), `installation ${depuis} : enregistreur ${avaitMicro ? 'absent' : 'présent'} ou hors service worker`);
    // Mise à jour publiée pendant une séance : téléchargée, mais appliquée seulement à la sortie de la séance
    await p.evaluate(() => { location.hash = '#/seance/B-006'; window.__marque = 1; }); await p.waitForTimeout(500);
    racine.dir = path.join(__dirname, '..', 'app');
    const attente = await p.evaluate(async () => { const reg = await navigator.serviceWorker.getRegistration(); await reg.update().catch(() => {});
      for (let i = 0; i < 100 && !reg.waiting; i++) await new Promise((f) => setTimeout(f, 100)); return !!reg.waiting; });
    verifier(attente, `aucune nouvelle version trouvée depuis ${depuis} (${v0.join(', ')}) : VERSION inchangée dans sw.js ?`);
    verifier(await p.evaluate(() => window.__marque === 1), 'page rechargée pendant la séance (versions mêlées)');
    await Promise.all([p.waitForEvent('load', { timeout: 10000 }), p.evaluate(() => { location.hash = '#/alphabet/5'; })]); await p.waitForTimeout(800);
    const v1 = await version(), apres = await lireEtat(p);
    const code = await p.evaluate(async () => (await (await caches.match('app.js')).text()).includes('getUserMedia'));
    verifier(v1.length === 1 && !v0.includes(v1[0]), `caches après mise à jour : ${v1.join(', ')} (avant : ${v0.join(', ')})`);
    verifier(!code && !(await fiche()), 'ancien code servi après la mise à jour (enregistreur ou getUserMedia)');
    // Référence : même profil, même parcours (séance puis fiche), sur une installation neuve de la version finale (l'ancien format y est rangé de la même façon)
    const ctx2 = await nav.newContext({ locale: 'fr-FR' }); await ctx2.addInitScript((e) => { if (!sessionStorage.getItem('pose')) { localStorage.setItem('mam_v1', JSON.stringify(e)); sessionStorage.setItem('pose', '1'); } }, fixture());
    const q = await ctx2.newPage(); await q.goto(O + '#/seance/B-006'); await q.waitForTimeout(500); await q.evaluate(() => { location.hash = '#/alphabet/5'; }); await q.waitForTimeout(500); const ref = await lireEtat(q); await ctx2.close();
    verifier(Object.keys(avant.cartes).length && JSON.stringify(apres.cartes) === JSON.stringify(ref.cartes) && JSON.stringify(apres.seances) === JSON.stringify(ref.seances), 'profil, cartes ou échéances différents d’une installation neuve : ' + JSON.stringify([...Object.keys(ref.cartes).filter((k) => JSON.stringify(apres.cartes[k]) !== JSON.stringify(ref.cartes[k])).slice(0, 2).map((k) => [k, ref.cartes[k], apres.cartes[k]]), ...Object.keys(ref.seances).filter((k) => JSON.stringify(apres.seances[k]) !== JSON.stringify(ref.seances[k])).slice(0, 2).map((k) => [k, ref.seances[k], apres.seances[k]])]).slice(0, 700));
    await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(800);
    const hors = await p.evaluate(async () => { const s = (await (await fetch('content/fr/sons.json')).json()).sons; let n = 0;
      for (const x of Object.values(s)) { const r = await fetch(x.fichier); if (r.ok && (await r.blob()).size > 1000) n++; } return [n, Object.keys(s).length]; });
    verifier(!(await fiche()) && hors[0] === hors[1] && hors[1] === NSONS, `hors ligne : fiche ${await fiche()} bloc(s) d'enregistrement, sons ${hors.join('/')} (catalogue : ${NSONS})`);
    verifier(await p.evaluate(() => window.__micro) === 0, 'appel au micro');
    return `${depuis} (${v0[0]}) → ${v1[0]} : téléchargée pendant la séance sans rechargement, appliquée à la sortie ; fiche ح sans enregistrement, en ligne et hors ligne ; profil, cartes et échéances identiques à une installation neuve ; ${hors[0]}/${NSONS} sons hors ligne ; 0 appel au micro`;
  } finally { await ctx.close(); srv.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
};
// Point 2 : « écrire de mémoire » sans voix, avec voix, voix tardive, translittération coupée : ni modèle ni lettres latines pendant l'écriture.
CAS.ORAL_memoire = async () => {
  const obs = [], fautes = [];
  const items = [['A-008', 'A-008.e5.1'], ['B-001', 'B-001.e10.1'], ['B-004', 'B-004.e8.1'], ['B-001', 'B-001.e10.2']];
  for (const [mode, translit] of [['absente', true], ['parlante', true], ['retard', true], ['absente', false]]) {
    for (const [sid, id] of items) {
      const s = seance(sid), it = s.exercices.flatMap((g) => g.items).find((x) => x.id === id), ou = `${id} (${mode}${translit ? '' : ', sans translittération'})`;
      const p = await ouvrir(neuf({ reglages: { jours: [1, 2, 3, 4, 5], translit }, enCours: { id: sid, etape: 'entrainer', date: J1, tentative: 'm' + id, reponses: avantItem(s, id) } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', sons: true, init: voixSimulee(mode) });
      await p.getByRole('button', { name: /Reprendre/ }).click(); const z = p.locator(`[data-item="${id}"]`); await z.waitFor(); await p.waitForTimeout(500);
      if (mode === 'retard') { await p.evaluate(() => window.__arriveeVoix()); await p.waitForTimeout(300); }
      const tr = await logique(p, `return L.translitterer(${JSON.stringify(it.modele)})`), t0 = await texte(p);
      if (/Je l’ai écouté/.test(t0)) fautes.push(ou + ' : « Je l’ai écouté » proposé');
      if (await z.locator('[data-sans-modele]').count() && /(?<!\p{L})écoutez(?! ou lisez)/iu.test(t0)) fautes.push(ou + ' : « Pas de son » et consigne d’écoute seule');
      if (!it.question) await z.getByRole('button', { name: 'Masquer le modèle et écrire de mémoire' }).click();
      const t1 = await z.innerText();
      if (t1.includes(it.modele) || t1.includes(tr)) fautes.push(`${ou} : modèle ou « ${tr} » visible pendant l’écriture`);
      if (it.question && !t1.includes(it.question)) fautes.push(ou + ' : question masquée');
      await z.locator('textarea').fill(it.modele); await z.getByRole('button', { name: 'Voir la réponse modèle' }).click();
      const t2 = await z.innerText(); if (!t2.includes(it.modele) || !t2.includes((it.corrige || '').slice(0, 20))) fautes.push(ou + ' : modèle ou corrigé absent après l’essai');
      await z.getByRole('button', { name: 'Réussi' }).click(); await p.waitForTimeout(200);
      const e = await lireEtat(p), r = e.enCours?.reponses?.[id]; if (!(r?.statut === 'auto' && !e.competences?.[it.comp])) fautes.push(`${ou} : ${JSON.stringify(r)}`);
      await p.context().close();
    }
    obs.push(`${mode}${translit ? '' : ' sans translittération'} : 4 items`);
  }
  verifier(!fautes.length, `${fautes.length} écart(s) : ` + fautes.join(' ‖ '));
  return obs.join(' ; ') + ' ; « Masquer le modèle et écrire de mémoire », rien du modèle pendant l’écriture, modèle et corrigé après, autoévalué sans crédit';
};
// Point 3 : dialogue B-005 : tout changement de mode, de rôle ou de réplique coupe la lecture en cours et les départs différés.
CAS.DIALOGUE_changement = async () => {
  // MAD-013 : les répliques de B-005 sont toutes des phrases, donc sans son : aucun mode, rôle ou réplique ne lit quoi que ce soit,
  // avec ou sans voix, et aucun avis « Son indisponible » ni « null ». La coupure d'une lecture en cours reste testée dans lecteur.test.mjs.
  const obs = [], fautes = [];
  for (const mode of ['parlante', 'absente']) {
    const p = await ouvrir(neuf({ enCours: { id: 'B-005', etape: 'comprendre', date: J1, tentative: 'd' + mode } }), '#/seance/B-005', { horloge: J1 + 'T10:00:00', sons: mode !== 'absente', init: voixSimulee(mode) });
    await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300); await avancer(p, seance('B-005'), '[data-pratique]'); const pr = p.locator('[data-pratique]').first();
    const roles = await pr.locator('.choix-aides [data-role]').evaluateAll((l) => l.map((b) => b.dataset.role));
    let audio = 0; p.on('request', (q) => { if (/\/sons\/.+\.mp3/.test(q.url())) audio++; });
    for (const sel of ['[data-mode="tout"]', '[data-mode="repeter"]', '[data-suite]', ...roles.map((r) => `.choix-aides [data-role="${r}"]`), '[data-suite]', '[data-modele]']) {
      const b = pr.locator(sel).first(); if (!(await b.count())) continue;
      await b.click(); await p.waitForTimeout(400); const tx = await pr.innerText();
      if (/\bnull\b/.test(tx) || /Son indisponible/.test(tx)) fautes.push(`${mode} ${sel} : ${tx.slice(0, 80)}`);
    }
    const dits = await p.evaluate(() => (window.__parles || []).length);
    if (dits || audio || await pr.locator('.pratique-ligne .son').count()) fautes.push(`${mode} : ${dits} voix, ${audio} fichiers, boutons son présents`);
    obs.push(`${mode === 'absente' ? 'sans voix' : 'avec voix'} : modes, rôles et répliques parcourus, rien lu, aucun avis ni « null »`);
    await p.context().close();
  }
  verifier(!fautes.length, `${fautes.length} écart(s) : ` + fautes.join(' ‖ '));
  return obs.join(' ; ');
};
// Point 4 : Mes erreurs : à l'arrivée d'une voix, l'avis « en attente » se recalcule et la reprise contient les bonnes écoutes.
CAS.B_avis = async () => {
  const e9 = 'مَدِينَةٌ', obs = []; // MAD-013 : dictée d'un mot de A-015 (B-006.e9.3 n'a plus de son)
  const cas = [['A-015 seule', { 'A-015.e5.1': { seance: 'A-015', date: J1, audio: e9, raison: 'interrompue' } }, ['A-015.e5.1']],
    ['A-015 et A-004', { 'A-015.e5.1': { seance: 'A-015', date: J1, audio: e9, raison: 'interrompue' }, 'A-004.e5.1': { seance: 'A-004', date: J1, audio: 'جَيْبٌ', raison: 'absent' } }, ['A-004.e5.1', 'A-015.e5.1']]];
  for (const [nom, ecoutes, attendus] of cas) {
    const p = await ouvrir(neuf({ ecoutes }), '#/erreurs', { horloge: J1 + 'T10:00:00', sons: true, init: voixSimulee('retard') });
    // MAD-011 : avant l'arrivée du catalogue (mode « retard »), aucun son n'est lisible : toutes les écoutes sont en attente
    // (avant MAD-011, les sons de A-004 étaient déjà là et seule B-006 attendait la voix de l'appareil).
    verifier(await p.locator(`[data-ecoutes-sans-son="${attendus.length}"]`).count(), `${nom} : avis absent avant l’arrivée des sons`);
    await p.evaluate(() => window.__arriveeVoix()); await p.waitForTimeout(300);
    const avis = await p.locator('[data-ecoutes-sans-son]').count(), t = await texte(p);
    verifier(!avis && !/en attente : pas encore de son/.test(t), `${nom} : avis « en attente » resté après l’arrivée de la voix`);
    verifier(/interrompue|entendu jusqu’au bout/.test(t), `${nom} : motif historique perdu`);
    await p.getByRole('button', { name: 'Reprendre les écoutes' }).click();
    const z = p.locator('[data-item]').first(); await z.waitFor(); const id = await z.getAttribute('data-item');
    verifier(new RegExp(`1 \\/ ${attendus.length}`).test(await texte(p)) && attendus.includes(id), `${nom} : reprise ouverte sur ${id}, attendu 1 / ${attendus.length}`);
    obs.push(`${nom} : avis retiré à l’arrivée de la voix, motif gardé, reprise de ${attendus.length} écoute(s)`);
    await p.context().close();
  }
  return obs.join(' ; ');
};
// MAD-011 : audio intégré exclusif. C3 : voix de l'appareil absente, puis piégée (tout appel est une faute) : les vrais
// fichiers se lisent jusqu'au bout (noms ا et ب, syllabes, بَيْتٌ, كِتَابٌ, A-001, A-002). C4 : sur les 29 fiches, les leçons
// des 21 séances A et B, l'Album et le Lexique, chaque haut-parleur joue le fichier de son propre texte (lettre seule → son nom),
// aucun « indisponible » ; lent et ×3. C5 : catalogue entier lu hors ligne après installation, morceau (206) servi par le cache.
const cleSon = (t) => String(t || '').normalize('NFC').replace(/[؟?.!،,:;«»"“”✎٠-٩]/g, '').replace(/\s+/g, ' ').trim();
CAS.MAD011 = async () => {
  const obs = [], fautes = [], alpha = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'alphabet.json'), 'utf8')).lettres;
  const nomDe = (t) => {  // lettre(s) affichée(s) -> nom(s) ; mot coupé par la tatouil -> mot entier
    const l = t.split(/[\s/،,]+/).filter(Boolean).map((x) => x.replace(/ـ/g, ''));
    if (!l.every((x) => /^[ءأ-ي]$/.test(x))) return t.replace(/ـ/g, ''); // MAD-013 : آ seul n'est pas le nom de l'alif (même règle que aJouer)
    const nom = (c) => ({ 'ة': 'تَاءٌ مَرْبُوطَةٌ', 'ى': 'أَلِفٌ مَقْصُورَةٌ' }[c] || alpha.find((f) => f.lettre === ({ 'أ': 'ء', 'إ': 'ء', 'ؤ': 'ء', 'ئ': 'ء', 'آ': 'ا' }[c] || c))?.nom_ar || '?');
    return l.map(nom).filter((x, i, a) => x !== a[i - 1]).join('، ');
  };
  // 1. Vrais fichiers, voix absente puis piégée : lecture jusqu'au bout (classe « parle » posée puis retirée, sans « en-panne »).
  const ecouter = async (p, sel, quoi) => { const b = p.locator(sel).first();
    if (!(await b.count())) return fautes.push(`${quoi} : pas de haut-parleur`);
    await b.click(); await p.waitForFunction((el) => el.classList.contains('parle'), await b.elementHandle(), { timeout: 5000 }).catch(() => fautes.push(`${quoi} : son non démarré`));
    await p.waitForFunction((el) => !el.classList.contains('parle'), await b.elementHandle(), { timeout: 8000 }).catch(() => fautes.push(`${quoi} : son jamais fini`));
    if (await b.evaluate((el) => el.classList.contains('en-panne'))) fautes.push(`${quoi} : en panne`); };
  const sansVoix = `Object.defineProperty(window, 'speechSynthesis', { value: undefined }); delete window.SpeechSynthesisUtterance;`;
  for (const [mode, init] of [['speechSynthesis absent', sansVoix], ['voix piégée', voixSimulee('absente')]]) {
    let n = 0;
    // MAD-013 : plus de ligne « nom » à part ni de lent/×3 sur la fiche : chaque case de « Écouter » se touche (le nom d'abord).
    for (const [hash, sel, quoi] of [['#/alphabet/0', '.pistes-lettre [data-piste="nom"] .case-son', 'nom de ا'], ['#/alphabet/1', '.pistes-lettre [data-piste="nom"] .case-son', 'nom de ب'],
      ['#/alphabet/1', '.pistes-lettre [data-piste="breves"] .case-son', 'بَ'], ['#/alphabet/1', '.pistes-lettre [data-piste="longues"] .case-son', 'بَا (longue)'],
      ['#/alphabet/1', '.pistes-lettre [data-piste="soukoun"] .case-son', 'أَبْ (soukoun)'], ['#/alphabet/1', '.mot-place button.son', 'mot de ب'],
      ['#/lexique', 'button.son[data-son="بَيْتٌ"]', 'بَيْتٌ'], ['#/lexique', 'button.son[data-son="كِتَابٌ"]', 'كِتَابٌ']]) {
      const p = await ouvrir(neuf(), hash, { init, sons: true }); await deplier(p); await p.waitForTimeout(300);
      await ecouter(p, sel, `${mode}, ${quoi}`); n++;
      if (await p.evaluate(() => window.__voixAppelee || 0)) fautes.push(`${mode} : voix de l’appareil appelée`);
      await p.context().close();
    }
    for (const sid of ['A-001', 'A-002']) {
      const p = await ouvrir(neuf({ enCours: { id: sid, etape: 'comprendre', date: J1, tentative: 'l' } }), '#/seance/' + sid, { horloge: J1 + 'T10:00:00', init, sons: true });
      await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(400);
      await avancer(p, seance(sid), 'main button.son:not(.lent)');
      await ecouter(p, 'main button.son:not(.lent)', `${mode}, leçon ${sid}`); n++;
      await p.context().close();
    }
    obs.push(`${mode} : ${n} sons réels lus jusqu’au bout`);
  }
  // 2. Tous les haut-parleurs des écrans communs et des leçons : bon fichier, aucun indisponible (lecteur simulé, rapide).
  const ecrans = [...alpha.map((_, k) => [`#/alphabet/${k}`]), ['#/lexique'], ['#/album/A-004'], ['#/album/B-004'],
    ...['A-001', 'A-002', 'A-004', 'A-011', 'A-015', 'B-001', 'B-002', 'B-003', 'B-004', 'B-005', 'B-006', ...ids15.filter((x) => !['A-001', 'A-002', 'A-004', 'A-011', 'A-015'].includes(x))].map((x) => ['#/seance/' + x, x])];
  let clics = 0, vus = 0;
  for (const [hash, sid] of ecrans) {
    const p = await ouvrir(sid ? neuf({ enCours: { id: sid, etape: 'comprendre', date: J1, tentative: 'c' } }) : neuf(), hash, { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante') });
    if (sid) { await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(400); }
    if (hash.startsWith('#/alphabet')) await deplier(p);
    const faits = new Set(), ecran = async () => {
      const indispo = await p.locator('[data-son-indisponible]').count();
      if (indispo) fautes.push(`${hash} : ${indispo} son(s) indisponible(s)`);
      const textes = await p.locator('button[data-son]:not(.lent)').evaluateAll((l) => l.filter((b) => b.offsetParent).map((b) => b.dataset.son));
      vus += textes.length;
      for (const t of [...new Set(textes)].filter((t) => !faits.has(t)).slice(0, 40)) { // 40 au plus par écran : le reste est couvert par le contrôle de livraison
        await p.evaluate(() => { window.__parles.length = 0; });
        await p.locator(`button[data-son="${t.replace(/"/g, '\\"')}"]:not(.lent)`).first().click();
        const dit = await p.waitForFunction(() => window.__parles[0], null, { timeout: 3000 }).then((h) => h.jsonValue(), () => null);
        clics++; faits.add(t);
        if (cleSon(dit) !== cleSon(nomDe(t))) fautes.push(`${hash} : « ${t} » a joué « ${dit} »`);
      }
    };
    if (sid) await avancer(p, seance(sid), null, ecran); else await ecran(); // leçon : chacun de ses écrans
    if (await p.evaluate(() => window.__voixAppelee)) fautes.push(`${hash} : voix de l’appareil appelée`);
    await p.context().close();
  }
  obs.push(`${ecrans.length} écrans (29 fiches, Lexique, 2 albums, 20 leçons) : ${vus} haut-parleurs visibles, ${clics} clics, chacun a joué le fichier de son texte, 0 indisponible`);
  // Case de fiche (une lecture, débit normal) et lent d'une paire de sons proches (débit 0,75 au même timbre). MAD-013 : ×3 retiré.
  {
    const debits = `;(() => { const A = window.Audio; window.Audio = class extends A { play() { (window.__debits ||= []).push(this.playbackRate); return super.play(); } }; })()`;
    const p = await ouvrir(neuf(), '#/alphabet/1', { init: voixSimulee('parlante') + debits });
    await p.locator('.pistes-lettre [data-piste="breves"] .case-son').first().click(); await p.waitForTimeout(1500);
    const une = await p.evaluate(() => [window.__parles.length, window.__debits.at(-1)]);
    await p.context().close();
    const q = await ouvrir(neuf({ enCours: { id: 'A-004', etape: 'comprendre', date: J1, tentative: 'l' } }), '#/seance/A-004', { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante') + debits });
    await q.getByRole('button', { name: /Reprendre/ }).click(); await avancer(q, seance('A-004'), '[data-contraste] button.lent');
    await q.locator('[data-contraste] button.lent').first().click(); await q.waitForTimeout(300);
    const debit = await q.evaluate(() => window.__debits.at(-1));
    if (une[0] !== 1 || une[1] !== 1 || debit !== 0.75) fautes.push(`case : ${une[0]} lecture(s), débit ${une[1]} ; lent : débit ${debit}`); else obs.push('case : 1 lecture au débit normal ; lent (paire ح/خ) : débit 0,75');
    await q.context().close();
  }
  // 3. Hors ligne après installation : catalogue entier en cache, lu jusqu'au bout ; morceau demandé (Range) servi en 206.
  {
    const p = await ouvrir(neuf(), '#/alphabet/1', { init: voixSimulee('absente'), sons: true });
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForFunction(async (n) => { const k = (await caches.keys()).find((x) => x.startsWith('mam-')); if (!k) return false; const c = await caches.open(k); return (await c.keys()).filter((r) => r.url.includes('/sons/')).length >= n; }, NSONS, { timeout: 120000, polling: 1000 });
    await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(800);
    const r = await p.evaluate(async () => { const cat = (await (await fetch('content/fr/sons.json')).json()).sons, l = Object.values(cat);
      const m = await fetch(l[0].fichier, { headers: { Range: 'bytes=0-99' } }), plage = [m.status, m.headers.get('Content-Range'), (await m.arrayBuffer()).byteLength];
      let lus = 0, k = 0; const echecs = {};
      const un = (x) => new Promise((f) => { const a = new Audio(x.fichier), t = setTimeout(() => f('délai'), 15000), fin = (v) => { clearTimeout(t); f(v); };
        a.playbackRate = 4; a.onended = () => fin('ok'); a.onerror = () => fin('erreur ' + a.error?.code); a.play().catch((e) => fin('play ' + e.name)); });
      const ouvrier = async () => { while (k < l.length) { const x = l[k++], v = await un(x); if (v === 'ok') lus++; else (echecs[v] ||= []).push(x.fichier); } };
      await Promise.all(Array.from({ length: 12 }, ouvrier));
      return { lus, tous: l.length, plage, echecs: Object.entries(echecs).map(([v, f]) => `${v} : ${f.length} (${f.slice(0, 3).join(', ')})`) }; });
    if (r.lus !== r.tous || r.tous !== NSONS) fautes.push(`hors ligne : ${r.lus} lus sur ${r.tous} (catalogue ${NSONS}) ; ${r.echecs.join(' ; ')}`);
    else obs.push(`hors ligne, voix piégée : ${r.lus} fichiers sur ${r.tous} lus jusqu’au bout`);
    if (r.plage[0] !== 206 || r.plage[2] !== 100 || !/^bytes 0-99\//.test(r.plage[1] || '')) fautes.push('Range : ' + JSON.stringify(r.plage)); else obs.push('morceau (Range) servi en 206 depuis le cache');
    await ecouter(p, '.pistes-lettre [data-piste="nom"] .case-son', 'hors ligne, nom de ب');
    if (await p.evaluate(() => window.__voixAppelee)) fautes.push('hors ligne : voix de l’appareil appelée');
    await capture(p, 'MAD011-hors-ligne');
    await p.context().close();
  }
  verifier(!fautes.length, fautes.slice(0, 12).join(' ‖ '));
  return obs.join(' ; ');
};
// MAD-013 : fiche de lettre à 7 positions (mêmes textes et même ordre que pistes_lettre de scripts/sons.py), accessible ;
// une phrase (plus d'un mot) n'a aucune commande de son, n'est pas « écoutable » et n'est jamais lue d'office ; les mots seuls gardent tout.
// MAD-014 (revérification muse, lot 1.3) : sauvegarde et chargement rejoués dans un vrai navigateur.
// MAD-015 : propositions du document unique (P-05 protection, P-02 journal, P-13 mémoire, P-11 export Anki, P-06 lettres).
CAS.MAD015 = async () => {
  const fautes = [], obs = [];
  const w = motsDe('B-001', 3), cartes = Object.fromEntries(w.map((k) => [k, { box: 1, due: auj, ok: 0, ko: 0 }]));
  const p = await ouvrir(neuf({ cartes, dernierExport: null }), '#/reglages/sauvegarde');
  const prot = await p.locator('[data-protection]').getAttribute('data-protection'), tprot = await p.locator('[data-protection]').innerText();
  if (!['fragile', 'risque', 'protegee'].includes(prot) || !/Exportez votre progression : aucun fichier/.test(tprot)) fautes.push(`protection : ${prot} « ${tprot.slice(0, 80)} »`); else obs.push(`protection « ${prot} » dite, export conseillé`);
  if (!(await p.getByText('Changer d’appareil, en 3 étapes').count())) fautes.push('transfert guidé absent');
  const [d] = await Promise.all([p.waitForEvent('download'), p.locator('[data-export-anki]').click()]);
  const tsv = fs.readFileSync(await d.path(), 'utf8').split('\n');
  if (tsv[0] !== '#separator:tab' || tsv.filter((l) => l && !l.startsWith('#')).length !== 3 || /Essai/.test(tsv.join())) fautes.push('export Anki : ' + tsv.slice(0, 6).join(' | ')); else obs.push('export Anki : 3 mots, sans donnée personnelle');
  await p.goto(URL + '#/cartes'); await p.waitForTimeout(400);
  await p.getByRole('button', { name: /Commencer/ }).click();
  const vus = await reviserTout(p, 2);
  const e = await lireEtat(p);
  if (!(e.journal?.length >= vus.length && e.journal.every((x) => x.length === 7 && w.includes(x[1])))) fautes.push(`journal : ${JSON.stringify(e.journal)?.slice(0, 120)} pour ${vus.length} réponses`); else obs.push(`journal : ${e.journal.length} réponses notées`);
  await p.goto(URL + '#/progres'); await p.waitForTimeout(400);
  const mem = await p.locator('[data-memoire]').getAttribute('data-memoire');
  if (+mem !== e.journal.length) fautes.push(`mémoire : ${mem}`); else obs.push('Progrès : mémoire tirée du journal');
  await p.context().close();
  // Entraînement des lettres : 10 questions, une erreur volontaire sur la première, comptée une fois, bilan.
  const q = await ouvrir(neuf(), '#/alphabet', { sons: true });
  await q.locator('[data-entrainement-lettres]').click();
  const modes = new Set(); let premiere = null;
  for (let i = 0; i < 10; i++) {
    const b = q.locator('[data-mode-lettre]'), m = await b.getAttribute('data-mode-lettre'), l = await b.getAttribute('data-lettre-cible'); modes.add(m);
    if (i === 0) premiere = l;
    if (m === 'syllabe') { await b.locator('button.son').click(); await q.getByRole('button', { name: i ? 'Je l’avais lue juste' : 'Je l’avais mal lue' }).click(); }
    else await q.locator(i ? `.choix-lettre[data-lettre="${l}"]` : `.choix-lettre:not([data-lettre="${l}"])`).first().click();
    if (!i && (await q.locator('.choix-lettre:not([disabled])').count())) fautes.push('lettres : choix encore actifs après la première réponse');
    await q.getByRole('button', { name: /Continuer|Voir le bilan/ }).click();
  }
  const bil = await q.locator('[data-bilan-lettres]').getAttribute('data-bilan-lettres'), st = (await lireEtat(q)).lettres;
  if (bil !== '9' || st[premiere]?.dernierKo !== auj) fautes.push(`lettres : bilan ${bil}, ${JSON.stringify(st)}`); else obs.push(`lettres : 10 questions (${[...modes].join(', ')}), 9/10, erreur gardée pour le tirage`);
  await q.context().close();
  // P-03 : B-001 faite, S'entraîner de B-002 mêle des items de B-001 seulement, hors de la tentative de B-002.
  const s2 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'seances', 'B-002.json'), 'utf8'));
  const propres = s2.exercices.flatMap((x) => x.items.map((it) => ({ forme: x.forme, ...it })));
  const r = await ouvrir(neuf({ seances: { 'B-001': { date: auj, pct: 90 } }, enCours: { id: 'B-002', etape: 'entrainer', date: auj, tentative: 'p03' } }), '#/seance/B-002');
  await r.getByRole('button', { name: /Reprendre/ }).click(); await r.waitForTimeout(300);
  let mele = null;
  for (let i = 0; i < 6 && !mele; i++) {
    mele = await r.locator('[data-mele]').getAttribute('data-mele', { timeout: 300 }).catch(() => null);
    if (!mele) { await repondre(r, propres[i], true); await r.getByRole('button', { name: /Continuer|Suivant/ }).first().click(); await r.waitForTimeout(150); }
  }
  const t2 = (await lireEtat(r)).enCours?.reponses || {};
  if (mele !== 'B-001' || Object.keys(t2).some((k) => !k.startsWith('B-002.'))) fautes.push(`intercalage : ${mele}, ${Object.keys(t2)}`); else obs.push('intercalage : item de B-001 (déjà faite) mêlé à B-002, hors de sa tentative');
  await r.context().close();
  verifier(!fautes.length, fautes.join(' ‖ '));
  return obs.join(' ; ');
};
// MAD-016 : premier lancement, point de départ suivi à l'Accueil, un seul message fermable, compteurs des séances disponibles.
CAS.MAD016ecrans = async () => {
  const idx = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8'));
  const dispo = idx.seances.filter((s) => !s.vide).length, obs = [];
  let p = await ouvrir(null, '#/');
  await p.getByRole('button', { name: 'Je connais déjà un peu l’arabe' }).click();
  await p.locator('[data-depart="bases"]').click();
  for (let i = 0; i < 3; i++) { await p.locator('.choix button').first().click(); await p.getByRole('button', { name: 'Continuer' }).click(); }
  await p.getByRole('button', { name: 'Commencer cette séance' }).click(); await p.locator('.fermer').waitFor();
  verifier(p.url().endsWith('#/seance/B-001'), 'séance conseillée non ouverte : ' + p.url());
  let e = await lireEtat(p); delete e.enCours; await p.context().close();
  p = await ouvrir(e, '#/');
  verifier(await p.locator('main .principal').first().getAttribute('href') === '#/seance/B-001', 'Accueil : le point de départ choisi n’est pas suivi');
  await p.context().close();
  p = await ouvrir({ ...e, seances: { 'A-001': { date: auj, pct: 90 } } }, '#/');
  verifier(await p.locator('main .principal').first().getAttribute('href') === '#/seance/A-002', 'reprise au début : la suite n’est pas A-002');
  obs.push('point de départ B-001 suivi à l’Accueil ; A-001 faite → A-002');
  verifier(await p.locator('.message').count() === 1 && await p.locator('.message #pseudo').count() === 1, 'prénom : un seul message attendu');
  await p.getByRole('button', { name: 'Fermer ce message' }).click(); await p.reload(); await p.waitForTimeout(500);
  verifier(await p.locator('.message #pseudo').count() === 0 && await p.locator('.message').count() <= 1, 'message fermé revenu');
  obs.push('un seul message à la fois, fermé pour de bon');
  await p.goto(URL + '#/parcours'); await p.waitForTimeout(300);
  const t = await texte(p);
  verifier(t.toLowerCase().includes(`1 séance faite sur ${dispo}`) && !t.includes(String(idx.total)) && await p.locator('.repli').count() === 2 && /La suite arrive/.test(t), 'Séances : ' + t.slice(0, 200));
  obs.push(`Séances : 1 sur ${dispo}, deux châteaux disponibles, « La suite arrive »`);
  await p.context().close();
  return obs.join(' ; ');
};
CAS.MUSE = async () => {
  const fautes = [], obs = [];
  // Réglages corrompus : l'accueil s'affiche au lieu de geler.
  const a = await ouvrir(neuf({ reglages: { jours: [9], depart: 'zz', minParJour: 0 } }), '#/');
  const ok = await a.getByText('Bonjour').first().waitFor({ timeout: 5000 }).then(() => true, () => false);
  if (!ok) fautes.push('réglages corrompus : accueil non affiché'); else obs.push('réglages corrompus : accueil affiché');
  await a.context().close();
  // Export après EPR-A, puis import par l'écran Réglages.
  const passe = { date: auj, correct: 10, verifie: 12, prevu: 12, pct: 83.3, verdict: 'valide' };
  const sauvegarde = neuf({ epreuves: { 'EPR-A': { date: auj, version: '', dernier: passe, passations: [passe], premierValide: auj } } });
  const p = await ouvrir(neuf({ seances: { 'A-001': { date: auj, pct: 90 } } }), '#/reglages');
  await p.locator('input[type=file]').first().setInputFiles({ name: 'madina.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(sauvegarde)) });
  await p.getByRole('button', { name: 'Remplacer' }).click(); await p.waitForTimeout(500);
  const e = await lireEtat(p);
  if (!e.epreuves?.['EPR-A'] || !p.alertes.includes('Progression importée.')) fautes.push('import après EPR-A : ' + JSON.stringify(p.alertes)); else obs.push('import après EPR-A accepté');
  // Tout effacer : progression et copies de secours retirées.
  const avant = await p.evaluate(() => localStorage.getItem('mam_v1_avant_import') !== null);
  await p.goto(URL + '#/reglages/sauvegarde'); await p.waitForTimeout(300);
  await p.getByRole('button', { name: 'Tout effacer et recommencer' }).click(); await p.waitForTimeout(500);
  const apres = await p.evaluate(() => [localStorage.getItem('mam_v1_avant_import'), localStorage.getItem('mam_v1_illisible')]);
  if (!avant || apres.some((x) => x !== null)) fautes.push(`tout effacer : copie avant ${avant}, restes ${JSON.stringify(apres)}`); else obs.push('tout effacer : copies de secours retirées');
  await p.context().close();
  // ة et ى au Lexique : commande « à venir », jamais cachée.
  const l = await ouvrir(neuf(), '#/lexique', { sons: true });
  const venir = await l.locator('[data-son-indisponible]', { hasText: 'à venir' }).count();
  if (venir < 2) fautes.push(`lexique : ${venir} commande(s) « à venir »`); else obs.push(`lexique : ${venir} commandes « à venir » (ة, ى)`);
  await l.context().close();
  // Séance introuvable (hors ligne sans cache) : écran avec « Réessayer », pas d'écran figé.
  const h = await ouvrir(neuf(), '#/', { avant: (ctx) => ctx.route('**/content/fr/seances/A-002.json', (r) => r.abort()) });
  await h.goto(URL + '#/seance/A-002'); await h.waitForTimeout(800);
  if (!(await h.getByRole('button', { name: 'Réessayer' }).count())) fautes.push('séance sans fichier : pas de « Réessayer »'); else obs.push('séance sans fichier : « Réessayer » proposé');
  await h.context().close();
  // Deux onglets : une séance finie dans l'onglet B apparaît dans Séances de l'onglet A sans recharger (lot 6).
  const o1 = await ouvrir(neuf(), '#/parcours'), o2 = await o1.context().newPage();
  await o2.goto(URL + '#/'); await o2.waitForTimeout(400);
  await o2.evaluate(() => { const e = JSON.parse(localStorage.getItem('mam_v1')); e.seances['A-001'] = { date: new Date().toISOString().slice(0, 10), pct: 100 }; localStorage.setItem('mam_v1', JSON.stringify(e)); });
  const suit = await o1.getByText(/^1 séance faite sur \d+$/).waitFor({ timeout: 3000 }).then(() => true, () => false);
  if (!suit) fautes.push('deux onglets : Séances non redessiné après la fusion'); else obs.push('deux onglets : Séances redessiné après la fusion');
  await o1.context().close();
  verifier(!fautes.length, fautes.join(' ‖ '));
  return obs.join(' ; ');
};
CAS.MAD013 = async () => {
  const obs = [], fautes = [];
  const attendu = { 1: ['بَاءٌ', 'بَ', 'بُ', 'بِ', 'بَا', 'بُو', 'بِي', 'أَبْ'], 0: ['أَلِفٌ', 'بَا', 'تَا', 'سَا'], 28: ['هَمْزَةٌ', 'أَ', 'أُ', 'إِ', 'آ', 'أُو', 'إِي', 'بَأْ'] };
  const alpha = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'app', 'content', 'fr', 'alphabet.json'), 'utf8')).lettres;
  for (const [k, liste] of Object.entries(attendu)) {
    liste[0] = alpha[k].nom_ar;
    const p = await ouvrir(neuf(), `#/alphabet/${k}`, { init: voixSimulee('parlante') });
    await deplier(p);
    const vus = await p.locator('.pistes-lettre .case-son .ar').allInnerTexts();
    if (JSON.stringify(vus) !== JSON.stringify(liste)) fautes.push(`fiche ${k} : ${vus.join(' ')}`);
    if (k === '1') {
      const rangs = await p.locator('.pistes-lettre [data-piste]').evaluateAll((l) => l.map((e) => `${e.dataset.piste}:${e.querySelectorAll('.case-son').length}`));
      const apart = await p.locator('[data-bloc="tanwin-chadda"] [data-piste]').count();
      if (rangs.join(' ') !== 'nom:1 breves:3 longues:3 soukoun:1' || apart !== 0) fautes.push(`rangées : ${rangs.join(' ')} ; à part : ${apart}`);
      const petites = await p.locator('.case-son').evaluateAll((l) => l.filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length);
      const sansNom = await p.locator('button.case-son:not([aria-label])').count();
      await p.locator('.pistes-lettre [data-piste="soukoun"] .case-son').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
      const dit = await p.evaluate(() => window.__parles.at(-1));
      if (petites || sansNom || dit !== 'أَبْ') fautes.push(`accessibilité : ${petites} case(s) < 44 px, ${sansNom} sans nom, clavier → ${dit}`);
      else obs.push('ب : nom et 7 positions (3 brèves, 3 longues, soukoun), sans tanwīn ni chadda (décision du 18 décembre) ; cases ≥ 44 px, nommées, Entrée → أَبْ');
    }
    if (k === '0' && !/ne porte pas de voyelle/.test(await texte(p))) fautes.push('ا : note sur l’alif absente');
    await p.context().close();
  }
  obs.push('ا (3 longues) et ء (7 positions adaptées) : textes exacts');
  // Phrases : album, dialogue, exercice devenu lecture. Aucune commande, rien d'écoutable, rien lu d'office.
  const sansSonDePhrase = async (p, ou) => {
    const r = await p.evaluate(() => ({
      boutons: [...document.querySelectorAll('[data-son], [data-attente-son]')].map((e) => e.dataset.son || e.dataset.attenteSon).filter((t) => /\S\s+\S/.test(t.trim())),
      ecoutables: [...document.querySelectorAll('.ecoutable')].map((e) => (e.dataset.complet || e.textContent).trim()).filter((t) => /\S\s+\S/.test(t)),
      lus: window.__parles.filter((t) => /\S\s+\S/.test(t) && !/،/.test(t)), voix: window.__voixAppelee }));
    if (r.boutons.length || r.ecoutables.length || r.lus.length || r.voix) fautes.push(`${ou} : ${JSON.stringify(r).slice(0, 200)}`);
  };
  let p = await ouvrir(neuf(), '#/album/B-004', { init: voixSimulee('parlante') }); await p.waitForTimeout(500);
  await sansSonDePhrase(p, 'album B-004');
  if (/Écoutez tout le texte/.test(await texte(p))) fautes.push('album : aide « Écoutez tout le texte »');
  const mot = p.locator('.fiche-album .album-texte .ecoutable').first(); await mot.click(); await p.waitForTimeout(400);
  if (!(await p.evaluate(() => window.__parles.length))) fautes.push('album : un mot touché n’est pas lu');
  await p.context().close();
  const b1 = seance('B-001');
  p = await ouvrir(neuf({ enCours: { id: 'B-001', etape: 'entrainer', date: J1, tentative: 'p', reponses: avantItem(b1, 'B-001.e2.1') } }), '#/seance/B-001', { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante') });
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.locator('[data-item="B-001.e2.1"]').waitFor(); await p.waitForTimeout(800);
  const z = p.locator('main'), zt = await z.innerText();
  if (!zt.includes('هَٰذَا سَرِيرٌ') || !/Lisez la phrase/.test(zt) || await z.locator('.son-grand, [data-ecoute]').count() || await z.locator('.choix.images button').count() !== 3) fautes.push('B-001.e2.1 : ' + zt.slice(0, 160));
  await sansSonDePhrase(p, 'B-001.e2.1');
  await p.context().close();
  const b5 = seance('B-005');
  p = await ouvrir(neuf({ enCours: { id: 'B-005', etape: 'comprendre', date: J1, tentative: 'p' } }), '#/seance/B-005', { horloge: J1 + 'T10:00:00', init: voixSimulee('parlante') });
  await p.getByRole('button', { name: /Reprendre/ }).click(); await p.waitForTimeout(300); await avancer(p, seance('B-005'), '[data-pratique]'); const pr = p.locator('[data-pratique]').first();
  await pr.locator('[data-mode="tout"]').click(); await p.waitForTimeout(800);
  if (await pr.locator('[data-ecoute="a-verifier"]').count() || !/Lire tout le dialogue/.test(await pr.innerText())) fautes.push('dialogue B-005 : ' + (await pr.innerText()).slice(0, 120));
  await sansSonDePhrase(p, 'leçon B-005');
  await p.context().close();
  obs.push(`phrases (album B-004, exercice B-001.e2.1 devenu lecture, dialogue de ${b5.id}) : 0 commande de son, 0 écoutable, 0 lecture ; un mot touché reste lu`);
  verifier(!fautes.length, fautes.join(' ‖ '));
  return obs.join(' ; ');
};
(async () => {
  nav = await chromium.launch();
  const voulus = process.argv.slice(2);
  const res = [];
  for (const [nom, f] of Object.entries(CAS)) {
    if (voulus.length ? !voulus.includes(nom) : !/^T/.test(nom)) continue;
    try { res.push([nom, 'réussi', await f()]); } catch (e) { if (process.env.DETAIL) console.log(e.stack); res.push([nom, 'ÉCHEC', e.message.split('\n')[0]]); }
    console.log(res.at(-1).join(' | '));
  }
  await nav.close();
  console.log(`\n${res.filter((r) => r[1] === 'réussi').length} réussis sur ${res.length} joués`);
  if (process.env.RAPPORT) fs.writeFileSync(process.env.RAPPORT, res.map((r) => `| ${r.join(' | ')} |`).join('\n') + '\n');
  process.exit(res.some((r) => r[1] !== 'réussi') ? 1 : 0);
})();
