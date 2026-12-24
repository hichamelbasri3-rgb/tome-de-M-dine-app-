// Test de bout en bout : fait toutes les séances de index.json dans un vrai navigateur.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/e2e.js
const { chromium } = require('playwright');
const fs = require('fs');
const SH = process.env.CAPTURES ? process.env.CAPTURES + '/' : require('os').tmpdir() + '/';
const URL = process.env.URL || 'http://localhost:8765/';
const seance = (id) => JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content') + `/fr/seances/${id}.json`, 'utf8'));
const erreurs = [];
// MAD-016 : l'appli met des espaces insécables (« … », avant : ; ? !) ; les textes lus par les tests les rendent ordinaires.
function espacesOrdinaires(page) {
  const l = Object.getPrototypeOf(page.locator('main')); if (l._ordinaires) return; l._ordinaires = true;
  const un = l.innerText, tous = l.allInnerTexts, net = (t) => t.replace(/\u00a0/g, ' ');
  l.innerText = async function (...a) { return net(await un.apply(this, a)); };
  l.allInnerTexts = async function (...a) { return (await tous.apply(this, a)).map(net); };
}
const exact = (t) => new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s') + '$'); // texte exact du bouton
const index = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8'));
// P-03 : exercices des séances déjà faites mêlés à « S'entraîner » ; on y répond juste, puis on reprend la séance.
let faites = 0; // séances déjà jouées dans ce parcours
async function passerMeles(p) {
  for (let n = 0; ; n++) {
    const b = p.locator('[data-mele-id]');
    if (!(await b.count())) return n;
    const [sid, id] = [await b.getAttribute('data-mele'), await b.getAttribute('data-mele-id')];
    const e = seance(sid).exercices.find((x) => x.items.some((it) => it.id === id));
    await repondre(p, e.items.find((it) => it.id === id), e.forme);
  }
}
async function repondre(p, item, forme, juste = true) {
  const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite : ' + t.slice(0, 200));
  if (['qcm', 'completer', 'ecoute'].includes(forme)) {
    const bonne = item.choix[item.rep], mauvaise = item.choix.find((c, i) => i !== item.rep);
    const cible = juste ? bonne : mauvaise, nom = imageDe?.(cible)?.[1]; // un émoji s'affiche en dessin nommé (aria-label)
    await p.locator('.choix button:not([disabled])').filter(nom ? { has: p.locator(`svg[aria-label="${nom}"]`) } : { hasText: exact(cible) }).first().click();
  } else if (forme === 'vf') {
    await p.locator('button:not([disabled])').filter({ hasText: exact((item.rep === juste) ? 'Vrai' : 'Faux') }).first().click();
  } else if (forme === 'relier') {
    for (const [a, b] of item.paires) {
      await p.locator('.colonnes button').filter({ hasText: exact(a) }).first().click();
      await p.locator('.colonnes button').filter({ hasText: exact(b) }).first().click();
    }
  } else if (forme === 'ordre') {
    const ordre = juste ? item.mots : [...item.mots].reverse();
    for (const m of ordre) await p.locator('.tuiles button:not([disabled])').filter({ hasText: exact(m) }).first().click();
    await p.getByRole('button', { name: 'Vérifier' }).click();
  } else if (forme === 'libre') { // écrite au clavier : comparée lettre par lettre ; vide = on juge soi-même
    if (!juste) { await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'À revoir' }).click(); return; }
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Voir le corrigé' }).click();
  } else if (forme === 'ecrire') {
    if (juste) for (const l of item.rep.replace(item.mode === 'vocalisation' ? /[\u0653-\u065F\u0670\u0640؟،.!?\s]/g : /[\u064B-\u065F\u0670\u0640؟،.!?\s]/g, '')) await p.locator(`.tuiles button:not([disabled])[data-v="${l}"]`).first().click();
    await p.getByRole('button', { name: juste ? 'Vérifier' : 'Je ne sais pas' }).click();
  } else if (forme === 'erreur') {
    const autre = item.mots.findIndex((m, i) => i !== item.faux && !/^[؟،.!:—-]$/.test(m));
    await p.locator('.phrase-erreur button').filter({ hasText: exact(item.mots[juste ? item.faux : autre]) }).first().click();
    if (juste) await p.locator('.choix button:not([disabled])').filter({ hasText: exact(item.choix[item.rep]) }).first().click();
  } else if (forme === 'tri') {
    for (const [t, c] of item.elements) {
      await p.locator('.tuiles button').filter({ hasText: exact(t) }).first().click();
      if (!juste && t === item.elements[0][0]) await p.locator('.tri-titre').nth((c + 1) % item.colonnes.length).click();
      await p.locator('.tri-titre').nth(c).click();
    }
  } else if (forme === 'oral') {
    // MAD-010 : plus aucun enregistrement ; s'il restait un bouton, on le touche pour que la sonde micro le signale.
    if (await p.getByRole('button', { name: 'M’enregistrer' }).count()) { oralEssaye = true; await p.getByRole('button', { name: 'M’enregistrer' }).first().click(); await p.waitForTimeout(400); }
    if (await p.getByRole('button', { name: /Masquer le modèle/ }).count()) await p.getByRole('button', { name: /Masquer le modèle/ }).click();
    await p.locator('textarea').last().fill(juste ? item.modele : 'لا').catch(() => {});
    await p.getByRole('button', { name: 'Voir la réponse modèle' }).click();
    await p.getByRole('button', { name: juste ? 'Réussi' : 'À revoir' }).click();
    return;
  } else if (forme === 'redaction') {
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Vérifier mon texte' }).click();
    const non = await p.locator('.controles li.non').allInnerTexts();
    if (non.length) throw new Error('rédaction : le modèle échoue aux contrôles : ' + non.join(' | '));
    await p.getByRole('button', { name: juste ? 'Réussi' : 'À reprendre' }).click();
    return;
  } else if (forme === 'rapide') {
    await p.getByRole('button', { name: 'Commencer', exact: true }).click();
    await p.getByRole('button', { name: 'J’ai fini' }).click();
    await p.getByRole('button', { name: 'Continuer' }).click();
    return;
  } else throw new Error('forme inconnue du test : ' + forme);
  const txt = await p.locator('.retour strong').last().innerText();
  if ((txt === 'Juste') !== juste) throw new Error(`réponse attendue ${juste} mais affichée « ${txt} » pour ${JSON.stringify(item).slice(0, 120)}`);
  await p.getByRole('button', { name: 'Continuer' }).click();
}
// Cartes (sens tiré au hasard) : arabe → français, français → arabe écrit, phrase à trou ; note « Bien » si possible.
const sorte = { 'ar-fr': 0, 'fr-ar': 0, phrase: 0 };
async function reviserCartes(p) {
  for (;;) {
    if (!(await p.locator('.carte-revision').count())) return;
    // MAD-011 : carte d'écoute (sons intégrés) : comme un élève, on attend la fin du son avant de répondre (F1).
    if (await p.locator('.grand-son').count()) {
      await p.locator('.grand-son.parle').waitFor({ timeout: 6000 }).catch(() => {});
      await p.locator('.grand-son.parle').waitFor({ state: 'detached', timeout: 15000 }).catch(() => {});
      if (await p.locator('[data-ecoute="a-verifier"]').count()) throw new Error('carte d’écoute : son intégré non lu jusqu’au bout');
      sorte.ecoute = (sorte.ecoute || 0) + 1;
    }
    if (await p.getByRole('button', { name: 'Voir la réponse' }).count()) { sorte['ar-fr']++; await p.getByRole('button', { name: 'Voir la réponse' }).click(); }
    else if (await p.getByRole('button', { name: 'Je ne sais pas' }).count()) { sorte['fr-ar']++; await p.getByRole('button', { name: 'Je ne sais pas' }).click(); }
    else if (await p.locator('.choix button').count()) { sorte.phrase++; await p.locator('.choix button').first().click(); }
    else throw new Error('carte de révision inconnue : ' + (await p.locator('main').innerText()).slice(0, 150));
    const notes = p.locator('.notes .note');
    if ((await notes.count()) === 4 && (await notes.allInnerTexts()).some((t) => /\bNaN|undefined/.test(t))) throw new Error('délai mal affiché');
    const bien = notes.filter({ hasText: 'Bien' });
    await ((await bien.count()) ? bien.first() : notes.first()).click();
  }
}
// Séance de révision : contenu tiré au hasard ; on répond sans connaître la question (les erreurs sont permises).
async function repondreAuHasard(p) {
  if (await p.locator('.tri-cols').count()) { // chaque élément essayé dans chaque colonne jusqu'à la bonne
    while (await p.locator('.tuiles button').count()) {
      const n = await p.locator('.tuiles button').count();
      for (let k = 0; k < await p.locator('.tri-titre').count() && (await p.locator('.tuiles button').count()) === n; k++) {
        await p.locator('.tuiles button').first().click(); await p.locator('.tri-titre').nth(k).click();
      }
    }
  } else if (await p.locator('.phrase-erreur').count()) {
    await p.locator('.phrase-erreur button').first().click();
    if (await p.locator('.choix button:not([disabled])').count()) await p.locator('.choix button:not([disabled])').first().click();
  } else if (await p.locator('.colonnes').count()) {
    const g = p.locator('.colonnes .pile').nth(0).locator('button'), d = p.locator('.colonnes .pile').nth(1).locator('button');
    for (let i = 0; i < await g.count(); i++) {
      for (let j = 0; j < await d.count(); j++) {
        if (await g.nth(i).isDisabled()) break;
        await g.nth(i).click(); if (!(await d.nth(j).isDisabled())) await d.nth(j).click();
      }
    }
  } else if (await p.locator('.tuiles').count()) {
    while (await p.locator('.tuiles button:not([disabled])').count()) await p.locator('.tuiles button:not([disabled])').first().click();
    await p.getByRole('button', { name: 'Vérifier' }).click();
  } else if (await p.getByRole('button', { name: /Masquer le modèle|Voir la réponse modèle/ }).count()) { // réponse écrite à un modèle entendu (révision R, MAD-010)
    if (await p.getByRole('button', { name: /Masquer le modèle/ }).count()) await p.getByRole('button', { name: /Masquer le modèle/ }).click();
    await p.getByRole('button', { name: 'Voir la réponse modèle' }).first().click(); await p.getByRole('button', { name: 'Réussi' }).click(); return;
  } else if (await p.getByRole('button', { name: 'Vérifier mon texte' }).count()) { // écrit guidé (révision R)
    await p.locator('textarea').fill('أَنَا'); await p.getByRole('button', { name: 'Vérifier mon texte' }).click();
    await p.getByRole('button', { name: 'À reprendre' }).click(); return;
  } else if (await p.locator('textarea').count()) {
    await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'Juste', exact: true }).click(); return;
  } else if (await p.locator('.choix button:not([disabled])').count()) await p.locator('.choix button:not([disabled])').first().click();
  else await p.getByRole('button', { name: 'Vrai', exact: true }).click();
  await p.getByRole('button', { name: 'Continuer' }).click();
}
async function faireRevision(p, id) {
  await p.goto(URL + '#/seance/' + id);
  await p.locator('.fermer').waitFor(); // séance affichée (chargement asynchrone)
  if (await p.getByRole('button', { name: 'Commencer', exact: true }).count()) { await p.getByRole('button', { name: 'Commencer', exact: true }).click(); await reviserCartes(p); }
  const vide = await p.getByText('pas encore construites').count();
  if (vide) return 'vide';
  await p.screenshot({ path: SH + id + '-synthese.png', fullPage: true });
  const ex = p.getByRole('button', { name: 'Passer aux exercices' });
  if (await ex.count()) {
    await ex.click(); while (!(await p.getByRole('button', { name: 'Commencer le quiz' }).count())) await repondreAuHasard(p);
    await p.getByRole('button', { name: 'Commencer le quiz' }).click();
  } else {
    await p.getByRole('button', { name: 'Commencer le test' }).click(); await p.waitForTimeout(150);
    if (await p.getByRole('button', { name: 'Commencer le quiz' }).count()) throw new Error('écran de pause inutile avant le test');
  }
  while (!(await p.getByText('Bilan de la séance').count())) await repondreAuHasard(p);
  await p.screenshot({ path: SH + id + '-bilan.png', fullPage: true });
  return await p.locator('main').innerText();
}
async function faireSeance(p, id, fauteQuiz = -1) {
  const s = seance(id);
  if (s.type === 'revision') return faireRevision(p, id);
  await p.goto(URL + '#/seance/' + id);
  await p.locator('.fermer').waitFor(); // séance affichée (chargement asynchrone)
  const reprendre = p.getByRole('button', { name: /^Reprendre à l’étape|^Reprendre à l'étape/ });
  if (await reprendre.count()) { console.log('reprise proposée :', await reprendre.innerText()); await reprendre.click(); }
  else if (await p.getByRole('button', { name: 'Commencer', exact: true }).count()) {
    await p.getByRole('button', { name: 'Commencer', exact: true }).click();
    await reviserCartes(p);
    for (const q of s.rappel || []) await repondre(p, q, q.forme);
    const repris = await passerMeles(p); // MAD-017 : 2 questions sur la séance d'avant, 1 plus ancienne
    if (faites && repris + (s.rappel?.length || 0) < 3) throw new Error(`rappel : ${repris} question(s) des séances d’avant`);
  }
  faites++;
  if (s.objectif) {
    await p.screenshot({ path: SH + id + '-objectif.png', fullPage: true });
    await p.getByRole('button', { name: 'Commencer la leçon' }).click();
    await p.locator('.ecran').first().waitFor();
    if (await p.locator('.choix button').count()) throw new Error('question posée avant la leçon : ' + id);
  }
  // MAD-016 : la leçon se lit un écran à la fois ; chaque écran est contrôlé puis passé (« Continuer » ou réponse).
  const verifs = s.contenu.filter((x) => x.t === 'verif'), fin = p.locator('.faq'); // dernier écran de la leçon : questions fréquentes
  let nv = 0, aides = 0, sensVu = false, pdfVu = false;
  for (let k = 0; ; k++) {
    if (k > 60) throw new Error('leçon sans fin');
    const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite : ' + t.slice(0, 200));
    await p.screenshot({ path: SH + id + `-lecon-${String(k).padStart(2, '0')}.png`, fullPage: true });
    if (await p.locator('[data-verif]').count()) {
      const b = verifs[nv++]; if (await p.locator('[data-verif]').getAttribute('data-verif') !== b.id) throw new Error('vérification hors de l’ordre : ' + b.id);
      aides += await p.locator('details.pas-compris').count(); await repondre(p, b, b.forme); continue;
    }
    aides += await p.locator('details.pas-compris').count();
    if (!sensVu && await p.locator('.mot-lu').count()) { // mode lecture : toucher un mot affiche son sens
      sensVu = true; await p.locator('.mot-lu').first().click();
      const sens = await p.locator('.sens-mot:not([hidden])').first().innerText();
      if (!sens.trim() || /undefined|null/.test(sens)) throw new Error('sens du mot touché absent : ' + sens);
      if (!lectureVue) { lectureVue = true; console.log('mot touché en lecture :', sens.replace(/\n/g, ' ')); }
    }
    if (id === 'A-001' && !pdfVu && await p.locator('.savoir-plus').count()) {
      pdfVu = true; await p.locator('.savoir-plus summary').click();
      const [pdf] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: /Feuille d’écriture/ }).first().click()]);
      console.log('feuille d’écriture :', pdf.suggestedFilename());
    }
    if (!(await p.locator('[data-continuer]').count())) break;
    await p.locator('[data-continuer]').click();
  }
  if (nv !== verifs.length) throw new Error(`${nv} vérifications vues sur ${verifs.length}`);
  if (s.album && !sensVu) throw new Error('aucun mot à toucher dans la leçon');
  if (id === 'A-001' && !pdfVu) throw new Error('feuille d’écriture introuvable');
  // V4 (5B) : une séance pilote passe par le volet « Exemples corrigés » avant les exercices
  const versSuite = s.exemples_corriges ? 'Voir les exemples corrigés' : 'Passer aux exercices';
  await p.getByRole('button', { name: versSuite }).waitFor();
  if (s.aides && aides !== s.aides.length) throw new Error(`il faut un « Je n’ai pas compris » par partie : ${aides} sur ${s.aides.length}`);
  if (s.questions) { // questions fréquentes : la réponse se déplie sous la question
    if ((await fin.locator('details').count()) !== 5) throw new Error('il faut 5 questions');
    await fin.locator('summary').first().click();
    if (!(await fin.locator('details').first().evaluate((d) => d.open))) throw new Error('la réponse ne se déplie pas');
  }
  await p.getByRole('button', { name: versSuite }).click();
  if (s.exemples_corriges) for (const x of s.exemples_corriges.flatMap((n) => n.items)) { // un exemple par écran : chercher, puis dévoiler
    if (await p.locator('[data-exemple]').getAttribute('data-exemple') !== x.id) throw new Error('exemple corrigé manquant : ' + x.id);
    const resolu = x.sorte === 'direct'; // MAD-017 : le premier de chaque notion est montré résolu
    if (!!(await p.locator('.raisonnement:not([hidden])').count()) !== resolu) throw new Error('correction montrée ou cachée à tort : ' + x.id);
    if (!resolu) await p.locator('[data-voir]').click();
    if ((await p.locator('.raisonnement:not([hidden]) li').count()) !== x.raisonnement.length || !(await p.locator('main').innerText()).includes(x.ar)) throw new Error('correction incomplète : ' + x.id);
    await p.screenshot({ path: SH + x.id + '.png', fullPage: true });
    await p.locator('[data-continuer]').click();
  }
  if (s.exemples_corriges) await p.getByRole('button', { name: 'Passer aux exercices' }).click();
  let k = 0;
  for (const e of s.exercices) for (const it of e.items) {
    await passerMeles(p);
    if (k++ === 0) await p.screenshot({ path: SH + id + '-ex1.png' });
    if (it.ancien) await p.screenshot({ path: SH + id + '-ancien.png' });
    if (e.forme === 'relier') await p.screenshot({ path: SH + id + '-relier.png' });
    if (e.forme === 'ordre' && it === e.items[0]) await p.screenshot({ path: SH + id + '-ordre.png' });
    if (['ecrire', 'erreur', 'tri', 'oral', 'redaction', 'rapide'].includes(e.forme) && it === e.items[0]) { await p.waitForTimeout(900); await p.screenshot({ path: SH + id + '-' + e.forme + '.png', fullPage: true }); }
    await repondre(p, it, e.forme);
  }
  if (s.a_toi) for (const a of [s.a_toi, s.a_toi.inedite].filter(Boolean)) { // « À vous de jouer », puis la phrase inédite
    await passerMeles(p);
    if (a === s.a_toi) await p.screenshot({ path: SH + id + '-a-toi.png', fullPage: true });
    await repondre(p, a, a.forme);
  }
  await passerMeles(p);
  if (s.retenir) {
    if (s.album?.schema) { // V4 (5I) : schéma à reconstruire avant la synthèse complète
      for (const l of await p.locator('.schema-album select').all()) await l.selectOption(await l.getAttribute('data-attendu'));
      await p.getByRole('button', { name: 'Vérifier mon schéma' }).click();
      if (!/retrouvés? de mémoire/.test(await p.locator('.schema-album [role=status]').innerText())) throw new Error('schéma : pas de résultat');
    }
    await p.getByRole('button', { name: "Voir l'essentiel" }).click();
    await p.screenshot({ path: SH + id + '-retenir.png', fullPage: true });
  }
  await p.getByRole('button', { name: 'Commencer le quiz' }).click();
  for (const [i, q] of s.quiz.entries()) await repondre(p, q, q.forme, i !== fauteQuiz);
  await p.getByText('Bilan de la séance').waitFor();
  await p.screenshot({ path: SH + id + '-bilan.png', fullPage: true });
  return await p.locator('main').innerText();
}
// Sonde MAD-010 : compte tout appel au micro (getUserMedia, MediaRecorder) et relève toute invitation à parler affichée, sur chaque écran.
const SONDE_SILENCE = `(() => {
  const plus = () => localStorage.setItem('__micro', +(localStorage.getItem('__micro') || 0) + 1);
  const g = navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
  if (g) navigator.mediaDevices.getUserMedia = (...a) => { plus(); return g(...a); };
  if (window.MediaRecorder) { const M = window.MediaRecorder; window.MediaRecorder = class extends M { constructor(...a) { plus(); super(...a); } }; }
  const RE = ${'/voix haute|répétez|répéter après|redites|redire|enregistrez|M’enregistrer|Comparer avec ma voix|\\b[Dd]ites\\b(?!\\s*«)|\\bmicro\\b/'};
  const voir = () => { const t = document.querySelector('main')?.innerText || '', m = t.match(RE); if (!m) return;
    const l = JSON.parse(localStorage.getItem('__parole') || '[]'), x = t.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\\s+/g, ' ');
    if (l.length < 10 && !l.includes(x)) localStorage.setItem('__parole', JSON.stringify([...l, x])); };
  let t; addEventListener('DOMContentLoaded', () => new MutationObserver(() => { clearTimeout(t); t = setTimeout(voir, 120); }).observe(document.body, { childList: true, subtree: true, characterData: true }));
})()`;
// Sonde MAD-011 : la voix de l'appareil est un piège (tout appel compté) ; tout contrôle « son indisponible » affiché est relevé
// avec son texte (une cible écoutable sans fichier) ; les haut-parleurs vus sont comptés.
const SONDE_SON = `(() => {
  const plus = (k) => localStorage.setItem(k, +(localStorage.getItem(k) || 0) + 1);
  const piege = () => { plus('__voix'); throw new Error('voix de l’appareil appelée'); };
  window.SpeechSynthesisUtterance = class { constructor() { piege(); } };
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => { plus('__voix'); return []; }, speak: piege, cancel() {}, addEventListener() {} } });
  const vus = new Set();
  const voir = () => { for (const b of document.querySelectorAll('button.son:not(.indisponible), .son-grand')) if (!b.dataset.__vu) { b.dataset.__vu = 1; plus('__hautparleurs'); }
    const l = JSON.parse(localStorage.getItem('__indispo') || '[]');
    for (const e of document.querySelectorAll('[data-son-indisponible]')) { const t = e.closest('[data-attente-son]')?.dataset.attenteSon || '?'; if (!l.includes(t)) l.push(t); }
    localStorage.setItem('__indispo', JSON.stringify(l)); };
  let t; addEventListener('DOMContentLoaded', () => new MutationObserver(() => { clearTimeout(t); t = setTimeout(voir, 120); }).observe(document.body, { childList: true, subtree: true }));
})()`;
let imageDe = null, page = null, L = null, oralEssaye = false, lectureVue = false;
(async () => {
  ({ imageDe } = await import(require('path').join(__dirname, '..', 'app', 'icones.js')));
  L = await import(require('path').join(__dirname, '..', 'app', 'logic.js'));
  // micro factice accepté sans fenêtre : la permission est déjà accordée, et la sonde MAD-010 doit pourtant rester à 0
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  // TELEPHONE="iPhone SE" (ou un autre nom de playwright.devices) : même essai avec écran, doigt et navigateur de téléphone
  const p = page = await b.newPage(process.env.TELEPHONE ? require('playwright').devices[process.env.TELEPHONE] : { viewport: { width: 390, height: 844 } });
  espacesOrdinaires(p);
  p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  p.on('pageerror', (e) => erreurs.push(String(e)));
  await p.addInitScript(SONDE_SILENCE);
  await p.addInitScript(SONDE_SON);
  // MAD-016 : un seul toucher ouvre la première leçon ; aucun prénom ni réglage demandé
  const c1 = await b.newContext({ viewport: { width: 390, height: 844 } }), p1 = await c1.newPage();
  await p1.goto(URL); await p1.getByRole('button', { name: 'Commencer ma première leçon' }).click(); await p1.locator('.fermer').waitFor();
  if (!p1.url().endsWith('#/seance/' + index.seances[0].id) || await p1.locator('input').count()) throw new Error('premier lancement : la leçon ne s’ouvre pas directement : ' + p1.url());
  await c1.close();
  await p.goto(URL); await p.getByRole('button', { name: 'Je connais déjà un peu l’arabe' }).waitFor();
  await p.screenshot({ path: SH + 'bienvenue.png' });
  await p.getByRole('button', { name: 'Je connais déjà un peu l’arabe' }).click();
  await p.getByRole('button', { name: 'Choisir moi-même dans la liste' }).click();
  await p.goto(URL + '#/'); await p.getByText('Commencer la séance').waitFor();
  if (!/^Bonjour\.$/.test((await p.locator('h1').innerText()).trim())) throw new Error('prénom inventé à l’accueil : ' + await p.locator('h1').innerText());
  // prénom donné plus tard, dans Réglages : trop court, il est refusé
  await p.goto(URL + '#/reglages/rythme');
  const enregistre = () => p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')).profil);
  await p.fill('#pseudo', ' x '); await p.locator('#pseudo').blur();
  if (!(await enregistre()).anonyme) throw new Error('pseudo trop court accepté');
  await p.fill('#pseudo', '  Testeur  '); await p.locator('#pseudo').blur();
  await p.screenshot({ path: SH + 'profil.png' });
  await p.goto(URL + '#/'); await p.getByText('Commencer la séance').waitFor();
  if (!(await p.locator('h1').innerText()).includes('Bonjour, Testeur')) throw new Error('pseudo absent de l’accueil');
  await p.screenshot({ path: SH + 'accueil.png', fullPage: true });
  // V4 (5A) : le chemin des séances est dans l'espace Parcours ; l'Accueil garde l'action principale
  await p.goto(URL + '#/parcours'); await p.locator('#niveau-B summary').click(); await p.locator('a[href="#/seance/B-005"]').first().waitFor({ timeout: 5000 }).catch(() => {});
  if (!(await p.locator('a[href="#/seance/B-005"]').first().isVisible())) throw new Error('les séances ne sont pas toutes ouvertes');
  await p.screenshot({ path: SH + 'parcours.png', fullPage: true });
  await p.goto(URL + '#/'); await p.getByText('Commencer la séance').waitFor();
  await p.evaluate(() => document.fonts.ready);
  const police = await p.evaluate(() => [...document.fonts].filter((f) => f.family.includes('Noto Naskh Arabic')).map((f) => f.status));
  console.log('police Noto Naskh Arabic :', police);
  if (!police.includes('loaded')) throw new Error('police arabe non chargée');
  for (const [k, se] of index.seances.entries()) {
    if (k > 0) { // « le lendemain » : toutes les cartes deviennent dues
      await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('mam_v1')); for (const c of Object.values(s.cartes)) c.due = '2000-01-01'; s.introduits = {}; localStorage.setItem('mam_v1', JSON.stringify(s)); });
      await p.reload();
    }
    const bilan = await faireSeance(p, se.id, k > 0 ? 2 : -1);
    if (k === 0) { // historique : « Continuer quand même » ouvre la suivante ; retour = fenêtre ; Quitter puis retour ne relance pas la séance
      await p.getByText('Continuer quand même').click(); await p.waitForTimeout(400);
      if (!p.url().endsWith('#/seance/' + index.seances[1].id) || await p.locator('dialog[open]').count()) throw new Error('« Continuer quand même » n’ouvre pas la séance suivante : ' + p.url());
      await p.goBack(); await p.locator('dialog[open]').waitFor();
      await p.getByRole('button', { name: 'Quitter', exact: true }).click(); await p.waitForTimeout(400);
      if (!p.url().endsWith('#/')) throw new Error('Quitter ne ramène pas à l’accueil : ' + p.url());
      await p.goBack(); await p.waitForTimeout(400);
      if (await p.locator('dialog[open]').count()) throw new Error('retour depuis l’accueil : fenêtre « Quitter » inattendue');
      console.log('historique : retour depuis l’accueil →', p.url().split('#')[1] || '/');
      // Séance quittée après le Rappel : l'accueil propose de la reprendre ; la séance suivante (k = 1) reprend à l'Objectif
      const s2 = seance(index.seances[1].id);
      await p.goto(URL + '#/seance/' + s2.id); await p.locator('.fermer').waitFor();
      if (await p.getByRole('button', { name: 'Commencer', exact: true }).count()) {
        await p.getByRole('button', { name: 'Commencer', exact: true }).click(); await reviserCartes(p);
        for (const q of s2.rappel || []) await repondre(p, q, q.forme);
        await passerMeles(p);
      }
      await p.locator('.fermer').click(); await p.locator('dialog[open]').waitFor();
      await p.getByRole('button', { name: 'Quitter', exact: true }).click(); await p.waitForTimeout(400);
      if (!(await p.getByText('Reprendre la séance').count())) throw new Error('l’accueil ne propose pas de reprendre la séance quittée');
    }
    const st = await p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
    console.log(`${se.id} (${se.type}) : ${(bilan.match(/\d+(,\d)? %/) || ['?'])[0]} | cartes ${Object.keys(st.cartes).length} | en attente ${st.enAttente.length} | erreurs ${Object.keys(st.erreurs || {}).length}`);
  }
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
  const nbRegles = Object.keys(st.cartes).filter((k) => k.includes('#')).length;
  console.log('cartes de règles :', nbRegles);
  if (!nbRegles) throw new Error('aucune carte de règle créée');
  console.log('sortes de cartes vues :', sorte);
  const tests = st.tests || {};
  console.log('test de fin de château :', JSON.stringify(tests));
  // Mes erreurs : sélection puis révision
  await p.goto(URL + '#/erreurs'); await p.waitForTimeout(200);
  await p.screenshot({ path: SH + 'erreurs.png', fullPage: true });
  const nbCoches = await p.locator('.liste-erreurs input:checked').count();
  console.log('Mes erreurs : lignes', await p.locator('.ligne-erreur').count(), '| cochées', nbCoches);
  if (nbCoches) { await p.getByRole('button', { name: /Réviser la sélection/ }).click(); await reviserCartes(p); await p.getByText('Révision terminée').waitFor(); }
  // retour du téléphone pendant une séance : fenêtre de confirmation, la séance reste ouverte si l'on annule
  await p.goto(URL + '#/seance/B-001'); await p.getByRole('button', { name: 'Commencer', exact: true }).or(p.getByText('La leçon')).first().waitFor();
  await p.goBack(); await p.locator('dialog.dialogue').waitFor();
  await p.getByRole('button', { name: 'Annuler' }).click(); await p.waitForTimeout(150);
  if (!p.url().includes('#/seance/B-001')) throw new Error('le geste retour a quitté la séance sans confirmation');
  await p.locator('.fermer').click(); await p.getByRole('button', { name: 'Quitter', exact: true }).click(); await p.waitForTimeout(200);
  if (p.url().includes('#/seance')) throw new Error('✕ puis Quitter : la séance reste ouverte');
  // réglages : mode sombre et taille de l'arabe, jours d'étude
  await p.goto(URL + '#/reglages/affichage'); await p.getByRole('group', { name: 'Thème' }).getByRole('button', { name: 'Sombre', exact: true }).click(); await p.getByRole('group', { name: "Taille de l'arabe" }).getByRole('button', { name: 'Très grande', exact: true }).click();
  if ((await p.evaluate(() => document.documentElement.dataset.mode)) !== 'sombre') throw new Error('mode sombre non appliqué');
  if ((await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ar').trim())) !== '1.3') throw new Error('taille de l’arabe non appliquée');
  await p.goto(URL + '#/reglages/rythme'); await p.getByRole('button', { name: 'samedi' }).click();
  await p.goto(URL + '#/semaine'); await p.waitForTimeout(200);
  await p.screenshot({ path: SH + 'semaine-sombre.png', fullPage: true });
  await p.goto(URL + '#/reglages/affichage'); await p.getByRole('group', { name: 'Thème' }).getByRole('button', { name: 'Clair', exact: true }).click(); await p.getByRole('group', { name: "Taille de l'arabe" }).getByRole('button', { name: 'Normale', exact: true }).click();
  const mj = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content', 'fr', 'mots.json'), 'utf8'));
  const gram = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content', 'fr', 'grammaire.json'), 'utf8'));
  const racine = mj.mots.find((m) => m.racine).racine;
  for (const page of ['', 'semaine', 'cartes', 'lexique', 'progres', 'reglages', 'credits', 'grammaire', ...gram.tableaux.map((x) => 'grammaire/' + x.id), 'famille/' + encodeURIComponent(racine)]) {
    await p.goto(URL + '#/' + page); await p.waitForTimeout(150);
    await p.screenshot({ path: SH + 'page-' + (page.replace(/[^a-z0-9]+/gi, '-') || 'accueil2') + '.png', fullPage: true });
    const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite sur ' + page);
  }
  // album : une fiche par séance ; un mot touché affiche son sens, la règle se déplie
  await p.goto(URL + '#/album'); await p.locator('.vignette-album').first().waitFor();
  const nbFiches = await p.locator('.vignette-album').count();
  await p.waitForTimeout(900); await p.screenshot({ path: SH + 'album.png', fullPage: true });
  await p.locator('.vignette-album').last().click(); await p.locator('.fiche-album .mot-lu').first().waitFor();
  await p.locator('.fiche-album .mot-lu').first().click();
  if (await p.locator('.fiche-album .sens-mot').isHidden()) throw new Error('album : le sens du mot ne s’affiche pas');
  // V4 5I : la règle de l'album s'ouvre après le schéma à reconstruire (journal J12) ; elle est alors dépliée.
  if (await p.locator('.fiche-album [data-schema] button').count()) await p.locator('.fiche-album [data-schema] button').click();
  else await p.locator('.fiche-album summary', { hasText: 'La règle' }).click();
  if (!(await p.locator('.fiche-album details.regle-album').evaluate((d) => !d.hidden && d.open))) throw new Error('album : la règle ne s’ouvre pas après le schéma');
  await p.waitForTimeout(900); await p.screenshot({ path: SH + 'album-fiche.png', fullPage: true });
  console.log('album :', nbFiches, 'fiches ; sens :', (await p.locator('.fiche-album .sens-mot').innerText()).replace(/\n/g, ' '));
  // alphabet : liste, fiche d'une lettre, tracé au doigt
  await p.goto(URL + '#/alphabet'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + 'alphabet.png', fullPage: true });
  if ((await p.locator('.tuile-lettre').count()) !== 29) throw new Error('il faut 29 lettres');
  await p.locator('.tuile-lettre').nth(4).click(); await p.locator('summary', { hasText: 'Prononcer et écrire' }).click(); await p.getByText('Où se prononce-t-elle ?').waitFor();
  await p.getByRole('button', { name: 'M’exercer à la tracer' }).click();
  const box = await p.locator('canvas.trace').boundingBox();
  await p.mouse.move(box.x + 250, box.y + 120); await p.mouse.down(); await p.mouse.move(box.x + 120, box.y + 200, { steps: 8 }); await p.mouse.up();
  await p.screenshot({ path: SH + 'lettre.png', fullPage: true });
  const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite sur la fiche de lettre');
  await p.goto(URL + '#/lexique'); await p.fill('input[type=search]', 'chat'); await p.waitForTimeout(400); // filtre différé de 150 ms (MAD-014)
  console.log('lexique "chat":', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | '));
  const plus = p.locator('main .bloc button', { hasText: '+ carte' });
  if (await plus.count()) { await plus.first().click(); console.log('après + carte:', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | ')); }
  // réglages : translittération désactivée, traduction d'abord
  await p.goto(URL + '#/reglages/affichage'); await p.uncheck('#translit'); await p.selectOption('#ordre', 'fr');
  await p.goto(URL + '#/lexique'); await p.waitForTimeout(100);
  console.log('lexique sans translit, fr d’abord:', (await p.locator('.mot').first().innerText()).replace(/\n/g, ' | '));
  // export
  await p.goto(URL + '#/reglages/sauvegarde');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Exporter ma progression' }).click()]);
  console.log('export:', dl.suggestedFilename());
  // hors ligne
  const sw = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(300);
  console.log('SW actif:', sw, '| hors ligne, titre:', await p.locator('main h1').first().innerText());
  const sonde = await p.evaluate(() => ({ micro: +(localStorage.getItem('__micro') || 0), parole: JSON.parse(localStorage.getItem('__parole') || '[]') }));
  console.log('SONDE MAD-010 : appels au micro', sonde.micro, '| invitations à parler vues', sonde.parole.length ? sonde.parole : 'aucune');
  if (sonde.micro || sonde.parole.length) erreurs.push('MAD-010 : ' + JSON.stringify(sonde));
  const son = await p.evaluate(() => ({ voix: +(localStorage.getItem('__voix') || 0), hautparleurs: +(localStorage.getItem('__hautparleurs') || 0), indisponibles: JSON.parse(localStorage.getItem('__indispo') || '[]') }));
  console.log('SONDE MAD-011 : appels à la voix de l’appareil', son.voix, '| haut-parleurs vus', son.hautparleurs, '| sons indisponibles', son.indisponibles.length ? son.indisponibles : 'aucun');
  if (son.voix || son.indisponibles.length) erreurs.push('MAD-011 : ' + JSON.stringify(son));
  console.log('ERREURS CONSOLE:', erreurs.length ? erreurs : 'aucune');
  await b.close();
  if (erreurs.length) process.exit(1);
})().catch(async (e) => { console.error('ECHEC', e); await page?.screenshot({ path: SH + 'ECHEC.png', fullPage: true }).catch(() => {}); console.log('ERREURS CONSOLE:', erreurs); process.exit(1); });
