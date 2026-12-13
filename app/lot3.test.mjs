// V2 · lot 3 : réponses visibles par mégarde (V16) et variantes du choix interrogatif (V14).
// Lancer : node --test app/lot3.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as L from './logic.js';
import { imageDe } from './icones.js';

const DOSSIER = new URL('./content/fr/seances/', import.meta.url);
const seance = (id) => JSON.parse(fs.readFileSync(new URL(`${id}.json`, DOSSIER), 'utf8'));
const toutes = fs.readdirSync(DOSSIER).filter((f) => /^[A-F]-\d+\.json$/.test(f)).map((f) => seance(f.slice(0, -5)));
const arabe = (t) => /[ء-ي]/.test(t);
// mots latins entiers (« -in » ne se trouve pas dans « fin ») ; wa-l-waladu = un seul mot
const mots = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z-]+/).map((m) => m.replace(/-/g, '')).filter(Boolean);
const contient = (v, c) => { const a = mots(v), b = mots(c); return b.length > 0 && a.some((_, i) => b.every((m, k) => a[i + k] === m)); };

// Tout ce qu'une question affiche avant la réponse (même écran) : consigne, énoncé, indice, sens, image (son nom), translittération.
function items(s) {
  const out = [];
  const pousser = (it, ou, consigne) => out.push({ ...it, consigne: it.consigne || consigne, _ou: ou, _type: s.type });
  if (s.devinette) pousser(s.devinette, 'devinette');
  (s.rappel || []).forEach((it) => pousser(it, 'rappel'));
  s.contenu.filter((b) => b.t === 'verif').forEach((b) => pousser(b, 'verification'));
  s.exercices.forEach((g) => g.items.forEach((it) => {
    pousser({ forme: g.forme, ...it }, 'exercice', g.consigne);
    if (it.variante) pousser({ forme: g.forme, ...it, ...it.variante, id: it.id + '.variante' }, 'variante', g.consigne);
  }));
  s.quiz.forEach((q) => pousser(q, 'quiz'));
  return out;
}
function reponse(it) {
  if (['qcm', 'completer', 'ecoute', 'erreur'].includes(it.forme) && Array.isArray(it.choix)) return it.choix[it.rep];
  if (it.forme === 'ecrire') return it.rep;
  return null;
}
export function reponsesVisibles(s) {
  const fuites = [];
  for (const it of items(s)) {
    const rep = reponse(it);
    if (!rep) continue;
    const img = it.img ? imageDe(it.img)?.[1] || '' : '';
    const translit = it.ar && s.type !== 'ecriture' && !['completer', 'rapide'].includes(it.forme) && !L.translitTrahit(it) ? L.translitterer(it.ar) : '';
    const visibles = [it.consigne, it.fr, it.indice, it.forme === 'completer' || it.forme === 'erreur' ? '' : it.ar, img, translit].filter(Boolean);
    const copie = it.forme === 'ecrire' && /copi/i.test(it.consigne || '');
    const tous = (f) => (it.choix || [rep]).every((c) => visibles.some((v) => f(v, c))); // toutes les options écrites : rien ne désigne la réponse
    if (arabe(rep)) {
      // avec les voyelles d'abord (الْقَلَمُ / الْقَلَمَ ne diffèrent que par elles) ; sans voyelles si le squelette suffit à distinguer les options
      const voy = (x) => x.replace(/[\u0640؟،.!?\s]/g, ''), sq = (it.choix || [rep]).map(L.squelette);
      const r = L.squelette(rep), dans = (v, c) => voy(v).includes(voy(c)) || (sq.filter((x) => x.includes(L.squelette(c))).length === 1 && L.squelette(v).includes(L.squelette(c)));
      if (!copie && r.length >= 2 && visibles.some((v) => dans(v, rep)) && !(it.choix && tous(dans))) fuites.push(`${it.id} (${it._ou}) : « ${rep} » se lit à côté`);
    } else {
      if (mots(rep).join('').length >= 2 && visibles.some((v) => contient(v, rep)) && !tous(contient)) fuites.push(`${it.id} (${it._ou}) : « ${rep} » se lit à côté`);
    }
  }
  if (s.devinette) {
    const r = s.devinette.choix[s.devinette.rep];
    for (const t of [s.titre_fr, ...(s.objectif || [])]) if (t.includes(r)) fuites.push(`${s.id}.d : la réponse « ${r} » se lit dans « ${t} »`);
  }
  return fuites;
}

test('V16 : aucune réponse visible par mégarde, dans les 21 leçons', () => {
  const fuites = toutes.flatMap(reponsesVisibles);
  assert.deepEqual(fuites, []);
});

test('V16 : contre-exemples sur A-001, A-002, A-005 et B-006 (le contrôle les refuse)', () => {
  const casse = (id, f) => { const s = structuredClone(seance(id)); f(s); return reponsesVisibles(s); };
  // A-001 : la réponse écrite dans la consigne d'une production (MAD-009 : q3 est devenu un assemblage, on prend la production écrite e3.1)
  assert.equal(casse('A-001', (s) => { s.exercices.flatMap((g) => g.items).find((q) => q.id === 'A-001.e3.1').consigne = 'Réponse : بَابٌ'; }).length, 1);
  // A-002 : la syllabe demandée donnée en clair dans la vérification
  assert.equal(casse('A-002', (s) => { s.contenu.find((b) => b.id === 'A-002.v1').fr = 'bi'; }).length, 1);
  // A-002 : la devinette répondue par l'objectif
  assert.equal(casse('A-002', (s) => { s.objectif.push('savoir que l’arabe a trois, chacune brève ou longue voyelles'); s.devinette.choix[0] = 'trois, chacune brève ou longue'; }).length, 1);
  // A-005 : une image dont le nom est la réponse
  assert.equal(casse('A-005', (s) => { const q = s.quiz.find((x) => x.forme === 'qcm' && !arabe(x.choix[x.rep])); q.img = '👂'; q.choix[q.rep] = 'une oreille'; }).length, 1);
  // B-006 : sous وَالْبَيْتُ, la translittération affichée donnait la lecture demandée (défaut trouvé par V16) ; l'énoncé la masque
  const e51 = seance('B-006').exercices.flatMap((g) => g.items).find((x) => x.id === 'B-006.e5.1');
  assert.equal(L.translitterer(e51.ar), e51.choix[e51.rep]);
  assert.equal(L.translitTrahit(e51), true);
  assert.equal(L.translitTrahit({ ...e51, choix: ['la maison', 'le livre'], rep: 0 }), false); // un sens en français reste affiché avec la translittération
  // B-006 : la correction dans l'énoncé d'une question « erreur »
  assert.equal(casse('B-006', (s) => { const e = s.exercices.flatMap((g) => g.items).find((x) => x.id === 'B-006.e6.2'); e.fr = 'Indice : الْقَلَمُ'; e.forme = 'erreur'; }).length, 1);
});

test('V14 : chaque question مَنْ / مَا de B-002 a une variante sur la même distinction', () => {
  const s = seance('B-002'), ex = s.exercices.flatMap((g) => g.items.map((it) => ({ forme: g.forme, ...it })));
  const choix = ex.filter((it) => it.comp === 'B002.choix' && ['completer', 'erreur'].includes(it.forme));
  assert.ok(choix.length >= 5);
  for (const it of choix) {
    assert.ok(it.variante, `${it.id} sans variante`);
    const v = { ...it, ...it.variante };
    assert.equal(v.comp, 'B002.choix'); // la variante garde la compétence
    assert.notDeepEqual([v.img, v.mots], [it.img, it.mots], `${it.id} : variante identique`);
    assert.ok(/مَنْ|مَا/.test(v.corrige), `${it.id} : le corrigé de la variante nomme le choix`);
  }
});
