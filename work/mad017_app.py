"""MAD-017 : applique au code de l'appli l'accompagnement pas à pas (déjà joué, une seule fois)."""
import re
def sub(f, paires):
    t = open(f, encoding='utf-8').read()
    for a, b in paires:
        assert t.count(a) == 1, (f, t.count(a), a[:90])
        t = t.replace(a, b)
    open(f, 'w', encoding='utf-8').write(t)

sub('app/logic.js', [("export function entrelacer(items, anciens) {\n", """// Du plus guidé au plus autonome (MAD-017) : deux choix, plusieurs choix, compléter, remettre en ordre, écrire guidé, écrire seul.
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
  if (item.forme === 'ecrire') return { ...item, _debut: item.rep.match(/^.[\\u064B-\\u0652\\u0670]*/u)[0] };
  return { ...item };
}
export function entrelacer(items, anciens) {
"""), ("  const out = [...items], pas = (items.length + 1) / (n + 1);\n", "  const out = [...items], pas = (items.length + 1) / (n + 1);\n  anciens = duPlusGuide(anciens.slice(0, n));\n")])

sub('app/app.js', [
# ton du retour
("    icone(juste ? 'coche' : 'refaire', 'icone marque-retour'), h('div', {}, h('strong', {}, juste ? 'Juste' : 'Pas tout à fait'), juste ? [' ', h('span', { class: 'petit' }, 'Bien vu.')] : null),\n    corrige ?",
 "    icone(juste ? 'coche' : 'refaire', 'icone marque-retour'), h('div', {}, h('strong', {}, juste ? 'Juste' : 'Pas tout à fait'), juste ? [' ', h('span', { class: 'petit' }, itemCourant?._reessai ? 'Bien rattrapé.' : 'Bien vu.')] : null),\n    corrige ?"),
("juste ? null : conseilBloc()); // juste : on passe vite à la suite",
 "juste ? null : conseilBloc(), // juste : on passe vite à la suite\n    !juste && itemCourant?._suite ? h('p', { class: 'petit suite-erreur', 'data-suite-erreur': '' }, itemCourant._suite) : null);"),
# nouveaux essais
("item._reessai ? h('div', { class: 'badge-ancien' }, icone('refaire'), item._variante ? 'Nouvel essai : même point, autre question' : 'Nouvel essai')",
 "item._reessai ? h('div', { class: 'badge-ancien', 'data-essai': item._reessai }, icone('refaire'), item._reessai === 'aide' ? 'Nouvel essai, avec un coup de pouce' : item._variante ? 'Nouvel essai : même point, autre question' : 'Nouvel essai, sans aide')"),
("enonce(item), seul ? null : aidesQuestion(item), revoir, zone);\n    itemCourant = item;\n",
 "enonce(item), seul ? null : aidesQuestion(item),\n      item._reessai === 'aide' ? coupDePouce(item) : null, revoir, zone);\n"),
("    const zone = h('div', { 'data-item': item.id || '', 'data-variante'",
 "    itemCourant = item; // avant le rendu : le conseil et le ton du retour en dépendent\n    item._suite = !reessai ? null : item._reessai === 'seul' ? 'Ce point demande encore un peu de temps : il reviendra dans vos révisions.' : 'Lisez la correction tranquillement : vous réessaierez dans un instant.';\n    const zone = h('div', { 'data-item': item.id || '', 'data-variante'"),
("      // Nouvel essai : la variante prévue (autre question sur la même distinction) si la séance en a une, sinon la même question.\n      if (reessai && !juste && !statut && !item._reessai) items.splice(Math.min(i + 3, items.length), 0, { ...item, ...item.variante, _reessai: true, _variante: !!item.variante });\n",
 """      // Après une erreur (MAD-017) : un essai aidé, puis un essai sans aide (la variante prévue si la séance en a une), puis on avance.
      // Deux reprises au plus : jamais une boucle. Relier et ranger n'ont que l'essai sans aide.
      const plusTard = (x) => items.splice(Math.min(i + 3, items.length), 0, x);
      if (reessai && !item._reessai && !juste && (!statut || statut === 'aide')) {
        const autonome = { ...item, ...item.variante, _reessai: 'seul', _variante: !!item.variante }, aide = L.aider(item);
        plusTard(aide ? { ...aide, _reessai: 'aide', _ensuite: autonome } : autonome);
      } else if (item._ensuite) plusTard(item._ensuite);
"""),
("function suiteItems(items, entete, fin,",
 """// Coup de pouce du nouvel essai : le conseil de la compétence, et le début de la réponse pour une phrase ou un mot à écrire.
const coupDePouce = (item) => h('div', { class: 'coup-de-pouce', 'data-coup-de-pouce': '' }, item._debut ? h('p', { class: 'petit' }, 'Commencez par ', ar(item._debut), '.') : null, conseilBloc());
function suiteItems(items, entete, fin,"""),
# séance : devinette retirée, rappel des séances d'avant
("    if (s.type === 'revision') s = await composerRevision(s);\n  } catch",
 "    if (s.type === 'revision') s = await composerRevision(s);\n    else s = { ...s, rappel: [...(s.rappel || []), ...await rappelAncien(s)] };\n  } catch"),
("let chargementSeance = 0;\n", """let chargementSeance = 0;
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
"""),
("  const avantLecon = (s.objectif ? 1 : 0) + (s.devinette ? 1 : 0);\n", "  const avantLecon = s.objectif ? 1 : 0;\n"),
("` question${nq > 1 ? 's' : ''} sur la séance d'avant`", "` question${nq > 1 ? 's' : ''} sur ce que vous avez déjà appris`"),
("  // 2. Objectif : ce que l'on saura faire, puis une devinette avant la leçon (une erreur ici ne compte pas)\n", "  // 2. Objectif : ce que l'on saura faire, puis la leçon tout de suite (MAD-017 : aucune question sur ce qui n'est pas encore expliqué)\n"),
("""    const devinette = () => {
      const zone = h('div', { class: 'reponses' });
      afficher(etapeHaut('Objectif', null, 1 / POIDS['Leçon'], objectif), h('div', { class: 'surtitre' }, 'Devinez avant d’apprendre'),
        h('h2', { class: 'consigne' }, ...mixte(s.devinette.consigne)), enonce(s.devinette), zone);
      RENDUS[s.devinette.forme](s.devinette, () => comprendre(), zone);
    };
""", ""),
("onclick: s.devinette ? devinette : () => comprendre() }", "onclick: () => comprendre() }"),
# exemples
("  // Exemples corrigés : trois applications par notion (direct, variation, contraste), une par écran : on cherche, puis on dévoile\n  // le raisonnement.",
 "  // Exemples corrigés : trois applications par notion (direct, variation, contraste), une par écran. Le premier de chaque notion est\n  // montré entièrement résolu (MAD-017) ; pour les suivants, on cherche, puis on dévoile le raisonnement."),
("enonce = estEnonce(x);\n      const corr = h('div', { class: 'raisonnement', hidden: true,", "enonce = estEnonce(x), resolu = x.sorte === 'direct';\n      const corr = h('div', { class: 'raisonnement', hidden: !resolu,"),
("      const cherche = h('p', { class: 'doux', 'data-p04': '' }, 'Cherchez d’abord dans votre tête. Rien n’est noté ici.');\n",
 "      const cherche = h('p', { class: 'doux', 'data-p04': '' }, resolu ? 'Exemple résolu : suivez le raisonnement.' : 'Cherchez d’abord dans votre tête. Rien n’est noté ici.');\n      const continuer = () => h('button', { class: 'principal large', 'data-continuer': '', onclick: () => aller(i + 1) }, 'Continuer');\n"),
("        h('button', { class: 'principal large', 'data-voir': x.id,", "        resolu ? continuer() : h('button', { class: 'principal large', 'data-voir': x.id,"),
("bas.replaceChildren(h('button', { class: 'principal large', 'data-continuer': '', onclick: () => aller(i + 1) }, 'Continuer'));", "bas.replaceChildren(continuer());"),
# exercices
("""  // Items des séances données (déjà vues), comptés pour elles comme dans une révision ; jamais pour la validation de celle-ci.
  const anciensDe = async (avant) => (await Promise.all(avant.map((x) => chargerJson(`content/fr/seances/${x.id}.json`))))
    .flatMap((x) => x.exercices.flatMap((e) => e.items.filter((it) => !AUTO_EVALUES.includes(e.forme) && !it.audio && !meles.has(it.id))
      .map((it) => ({ forme: e.forme, consigne: e.consigne, ...it, _type: x.type, _seance: x.id, _central: x.competence || null, _comps: x.competences, _conseils: x.conseils, ancien: true, _mele: true }))));
""", """  const anciensDe = async (avant) => (await itemsAnciens(avant)).filter((it) => !meles.has(it.id));
"""),
("  // Exercices déjà mêlés à cette séance (P-03) : le parcours approfondi ne les redonne pas.\n  const meles = new Set();\n",
 "  // Exercices déjà mêlés à cette séance (P-03) ou posés au Rappel : ils ne sont pas redonnés.\n  const meles = new Set((s.rappel || []).filter((x) => x._mele).map((x) => x.id));\n"),
("  const entrainer = async () => {\n    noter('entrainer');\n", """  // Jour 2 d'une séance en deux jours (MAD-017) : les cartes du jour et les vérifications de la leçon, de mémoire, avant les exercices.
  const rappelJour2 = () => {
    const questions = contenu.filter((b) => b.t === 'verif').map((b) => ({ ...b, ancien: true, _mele: true, _seance: s.id, _central: s.competence || null }));
    const suite = () => { noter('entrainer', { jour2: true }); entrainer(); };
    const verifs = () => suiteItems(questions, compteur('Rappel'), suite);
    afficher(etapeHaut('Rappel'), h('h1', { 'data-jour2': '' }, 'Jour 2'), h('p', { class: 'chapeau' }, 'D’abord, retrouvez de mémoire ce que vous avez appris au jour 1. Les exercices viennent juste après.'),
      pied(h('button', { class: 'principal large', onclick: () => (dues.length ? revision(dues, verifs, { entete: compteur('Rappel') }) : verifs()) }, 'Commencer')));
  };
  const entrainer = async () => {
    noter('entrainer');
    const t = tentative();
    if (t.finJour1 && t.finJour1 < L.aujourdhui() && !t.jour2) return rappelJour2();
"""),
])
t = open('app/style.css', encoding='utf-8').read()
t += """
/* MAD-017 : une erreur se signale clairement, sans rouge vif ni secousse ; le coup de pouce du nouvel essai */
.retour.faux { background: var(--or-doux); color: var(--or-texte); border-color: color-mix(in srgb, var(--or-texte) 40%, transparent); }
button.faux, button.faux:disabled { background: var(--or-doux); color: var(--or-texte); box-shadow: inset 0 0 0 1.5px var(--or-texte); animation: none; }
.suite-erreur { grid-column: 1 / -1; margin: 4px 0 0; color: var(--encre); }
.coup-de-pouce { background: var(--lapis-doux); border-radius: 6px; padding: 12px 16px; margin-top: 12px; }
.coup-de-pouce:empty { display: none; }
"""
open('app/style.css', 'w', encoding='utf-8').write(t)
t = open('app/sw.js', encoding='utf-8').read()
t = re.sub(r"VERSION = '[^']+'", "VERSION = 'mam-2026-12-24-mad017-1'", t); open('app/sw.js', 'w', encoding='utf-8').write(t)
