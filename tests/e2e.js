// Test de bout en bout : fait toutes les séances de index.json dans un vrai navigateur.
// Lancer : (cd app && python3 -m http.server 8765) puis node tests/e2e.js
const { chromium } = require('playwright');
const fs = require('fs');
const SH = process.env.CAPTURES ? process.env.CAPTURES + '/' : require('os').tmpdir() + '/';
const URL = process.env.URL || 'http://localhost:8765/';
const seance = (id) => JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content') + `/fr/seances/${id}.json`, 'utf8'));
const erreurs = [];
const exact = (t) => new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'); // texte exact du bouton
const index = JSON.parse(fs.readFileSync(require('path').join(__dirname, '..', 'app', 'content', 'fr', 'index.json'), 'utf8'));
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
    for (const m of item.mots) await p.locator('.tuiles button:not([disabled])').filter({ hasText: exact(m) }).first().click();
    await p.getByRole('button', { name: 'Vérifier' }).click();
  } else if (forme === 'libre') {
    await p.locator('textarea').fill(item.modele);
    await p.getByRole('button', { name: 'Voir le corrigé' }).click();
    await p.getByRole('button', { name: 'Juste', exact: true }).click();
    return;
  }
  const txt = await p.locator('.retour strong').last().innerText();
  if ((txt === 'Juste') !== juste) throw new Error(`réponse attendue ${juste} mais affichée « ${txt} » pour ${JSON.stringify(item).slice(0, 120)}`);
  await p.getByRole('button', { name: 'Continuer' }).click();
}
// Cartes (sens tiré au hasard) : arabe → français, français → arabe écrit, phrase à trou ; note « Bien » si possible.
const sorte = { 'ar-fr': 0, 'fr-ar': 0, phrase: 0 };
async function reviserCartes(p) {
  for (;;) {
    if (!(await p.locator('.carte-revision').count())) return;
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
  if (await p.locator('.colonnes').count()) {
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
  } else if (await p.locator('textarea').count()) {
    await p.getByRole('button', { name: 'Voir le corrigé' }).click(); await p.getByRole('button', { name: 'Juste', exact: true }).click(); return;
  } else if (await p.locator('.choix button:not([disabled])').count()) await p.locator('.choix button:not([disabled])').first().click();
  else await p.getByRole('button', { name: 'Vrai', exact: true }).click();
  await p.getByRole('button', { name: 'Continuer' }).click();
}
async function faireRevision(p, id) {
  await p.goto(URL + '#/seance/' + id);
  await p.waitForTimeout(400);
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
  if (await p.getByRole('button', { name: 'Commencer', exact: true }).count()) {
    await p.getByRole('button', { name: 'Commencer', exact: true }).click();
    await reviserCartes(p);
    for (const q of s.rappel || []) await repondre(p, q, q.forme);
  }
  if (s.objectif) {
    await p.screenshot({ path: SH + id + '-objectif.png', fullPage: true });
    if (s.devinette) await repondre(p, s.devinette, s.devinette.forme, false); // une erreur à la devinette ne compte pas
    else await p.getByRole('button', { name: 'Commencer la leçon' }).click();
  }
  for (const b of s.contenu.filter((x) => x.t === 'verif')) {
    if (b === s.contenu.find((x) => x.t === 'verif')) await p.screenshot({ path: SH + id + '-verif.png', fullPage: true });
    await repondre(p, b, b.forme);
  }
  await p.getByRole('button', { name: 'Passer aux exercices' }).waitFor();
  if (s.questions) { // questions fréquentes : la réponse se déplie sous la question
    if ((await p.locator('.faq details').count()) !== 5) throw new Error('il faut 5 questions');
    await p.locator('.faq summary').first().click();
    if (!(await p.locator('.faq details').first().evaluate((d) => d.open))) throw new Error('la réponse ne se déplie pas');
  }
  await p.screenshot({ path: SH + id + '-contenu.png', fullPage: true });
  await p.getByRole('button', { name: 'Passer aux exercices' }).click();
  let k = 0;
  for (const e of s.exercices) for (const it of e.items) {
    if (k++ === 0) await p.screenshot({ path: SH + id + '-ex1.png' });
    if (it.ancien) await p.screenshot({ path: SH + id + '-ancien.png' });
    if (e.forme === 'relier') await p.screenshot({ path: SH + id + '-relier.png' });
    if (e.forme === 'ordre' && it === e.items[0]) await p.screenshot({ path: SH + id + '-ordre.png' });
    await repondre(p, it, e.forme);
  }
  if (s.retenir) {
    await p.getByRole('button', { name: "Voir l'essentiel" }).click();
    await p.screenshot({ path: SH + id + '-retenir.png', fullPage: true });
  }
  await p.getByRole('button', { name: 'Commencer le quiz' }).click();
  for (const [i, q] of s.quiz.entries()) await repondre(p, q, q.forme, i !== fauteQuiz);
  await p.getByText('Bilan de la séance').waitFor();
  await p.screenshot({ path: SH + id + '-bilan.png', fullPage: true });
  return await p.locator('main').innerText();
}
let imageDe = null, page = null;
(async () => {
  ({ imageDe } = await import(require('path').join(__dirname, '..', 'app', 'icones.js')));
  const b = await chromium.launch();
  // TELEPHONE="iPhone SE" (ou un autre nom de playwright.devices) : même essai avec écran, doigt et navigateur de téléphone
  const p = page = await b.newPage(process.env.TELEPHONE ? require('playwright').devices[process.env.TELEPHONE] : { viewport: { width: 390, height: 844 } });
  p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  p.on('pageerror', (e) => erreurs.push(String(e)));
  // premier lancement : présentation, puis profil (un pseudo vide est refusé)
  await p.goto(URL); await p.getByRole('button', { name: 'Créer mon profil' }).waitFor();
  await p.screenshot({ path: SH + 'bienvenue.png' });
  await p.getByRole('button', { name: 'Créer mon profil' }).click();
  await p.screenshot({ path: SH + 'profil.png' });
  await p.getByRole('button', { name: "C'est parti" }).click();
  if (!(await p.locator('.erreur-champ').innerText()).includes('pseudo')) throw new Error('pseudo vide accepté');
  await p.fill('#pseudo', '  Testeur  '); await p.getByRole('button', { name: "C'est parti" }).click();
  await p.getByText('Commencer la séance').waitFor();
  if (!(await p.locator('h1').innerText()).includes('Bonjour, Testeur')) throw new Error('pseudo absent de l’accueil');
  if (!(await p.locator('a[href="#/seance/B-005"]').count())) throw new Error('les séances ne sont pas toutes ouvertes');
  await p.screenshot({ path: SH + 'accueil.png', fullPage: true });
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
    }
    const st = await p.evaluate(() => JSON.parse(localStorage.getItem('mam_v1')));
    console.log(`${se.id} (${se.type}) : ${(bilan.match(/\d+ %/) || ['?'])[0]} | cartes ${Object.keys(st.cartes).length} | en attente ${st.enAttente.length} | erreurs ${Object.keys(st.erreurs || {}).length}`);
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
  await p.goto(URL + '#/reglages'); await p.getByRole('group', { name: 'Thème' }).getByRole('button', { name: 'Sombre', exact: true }).click(); await p.getByRole('group', { name: "Taille de l'arabe" }).getByRole('button', { name: 'Très grande', exact: true }).click();
  if ((await p.evaluate(() => document.documentElement.dataset.mode)) !== 'sombre') throw new Error('mode sombre non appliqué');
  if ((await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ar').trim())) !== '1.3') throw new Error('taille de l’arabe non appliquée');
  await p.getByRole('button', { name: 'samedi' }).click();
  await p.goto(URL + '#/semaine'); await p.waitForTimeout(200);
  await p.screenshot({ path: SH + 'semaine-sombre.png', fullPage: true });
  await p.goto(URL + '#/reglages'); await p.getByRole('group', { name: 'Thème' }).getByRole('button', { name: 'Clair', exact: true }).click(); await p.getByRole('group', { name: "Taille de l'arabe" }).getByRole('button', { name: 'Normale', exact: true }).click();
  for (const page of ['', 'semaine', 'cartes', 'lexique', 'progres', 'reglages', 'credits']) {
    await p.goto(URL + '#/' + page); await p.waitForTimeout(150);
    await p.screenshot({ path: SH + 'page-' + (page || 'accueil2') + '.png', fullPage: true });
    const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite sur ' + page);
  }
  // alphabet : liste, fiche d'une lettre, tracé au doigt
  await p.goto(URL + '#/alphabet'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + 'alphabet.png', fullPage: true });
  if ((await p.locator('.tuile-lettre').count()) !== 29) throw new Error('il faut 29 lettres');
  await p.locator('.tuile-lettre').nth(4).click(); await p.getByText('Où se prononce-t-elle ?').waitFor();
  await p.getByRole('button', { name: 'M’exercer à la tracer' }).click();
  const box = await p.locator('canvas.trace').boundingBox();
  await p.mouse.move(box.x + 250, box.y + 120); await p.mouse.down(); await p.mouse.move(box.x + 120, box.y + 200, { steps: 8 }); await p.mouse.up();
  await p.screenshot({ path: SH + 'lettre.png', fullPage: true });
  const t = await p.locator('main').innerText(); if (/\bnull\b|undefined|NaN/.test(t)) throw new Error('texte parasite sur la fiche de lettre');
  await p.goto(URL + '#/lexique'); await p.fill('input[type=search]', 'chat'); await p.waitForTimeout(100);
  console.log('lexique "chat":', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | '));
  await p.locator('main .bloc button', { hasText: '+ carte' }).first().click();
  console.log('après + carte:', (await p.locator('main .bloc').innerText()).replace(/\n/g, ' | '));
  // réglages : translittération désactivée, traduction d'abord
  await p.goto(URL + '#/reglages'); await p.uncheck('#translit'); await p.selectOption('#ordre', 'fr');
  await p.goto(URL + '#/lexique'); await p.waitForTimeout(100);
  console.log('lexique sans translit, fr d’abord:', (await p.locator('.mot').first().innerText()).replace(/\n/g, ' | '));
  // export
  await p.goto(URL + '#/reglages');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Exporter ma progression' }).click()]);
  console.log('export:', dl.suggestedFilename());
  // hors ligne
  const sw = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  await p.context().setOffline(true); await p.reload(); await p.waitForTimeout(300);
  console.log('SW actif:', sw, '| hors ligne, titre:', await p.locator('main h1').first().innerText());
  console.log('ERREURS CONSOLE:', erreurs.length ? erreurs : 'aucune');
  await b.close();
})().catch(async (e) => { console.error('ECHEC', e); await page?.screenshot({ path: SH + 'ECHEC.png', fullPage: true }).catch(() => {}); console.log('ERREURS CONSOLE:', erreurs); process.exit(1); });
