// MAD-013 : fiche de lettre à 7 positions ; les pistes de l'appli (logic.js) sont exactement celles de scripts/sons.py (mêmes textes, même ordre).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pistesLettre } from './logic.js';

const racine = new URL('..', import.meta.url).pathname;
const lettres = JSON.parse(readFileSync(new URL('content/fr/alphabet.json', import.meta.url), 'utf8')).lettres;
const textes = (p) => [...p.positions, ...p.plus].flatMap(([, , xs]) => xs);

test('les 7 positions : 3 brèves (a, ou, i), 3 longues, soukoun, puis tanwīn et chadda à part', () => {
  const p = pistesLettre('ب');
  assert.deepEqual(p.positions.map(([k, , xs]) => [k, xs]), [['breves', ['بَ', 'بُ', 'بِ']], ['longues', ['بَا', 'بُو', 'بِي']], ['soukoun', ['أَبْ']]]);
  assert.deepEqual(p.plus.map(([k, , xs]) => [k, xs]), [['tanwin', ['بٌ', 'بًا', 'بٍ']], ['chadda', ['أَبَّ', 'أُبُّ', 'إِبِّ']]]);
  for (const f of lettres.filter((x) => !'اء'.includes(x.lettre))) assert.equal(pistesLettre(f.lettre).positions.flatMap(([, , xs]) => xs).length, 7, f.lettre);
  assert.deepEqual(textes(pistesLettre('ء')), ['أَ', 'أُ', 'إِ', 'آ', 'أُو', 'إِي', 'بَأْ']);
  assert.deepEqual(textes(pistesLettre('ا')), ['بَا', 'تَا', 'سَا']);
});

test('pistesLettre (appli) = pistes_lettre (scripts/sons.py) pour les 29 fiches, nom compris', () => {
  const py = JSON.parse(execFileSync('python3', ['-I', '-c', `import sys, json; sys.path.insert(0, ${JSON.stringify(racine + 'scripts')}); import sons
L = json.load(open(${JSON.stringify(racine + 'app/content/fr/alphabet.json')}, encoding='utf-8'))['lettres']
print(json.dumps({f['lettre']: [t for _, t, _ in sons.pistes_lettre(f)] for f in L}, ensure_ascii=False))`], { encoding: 'utf8' }));
  assert.equal(Object.keys(py).length, 29);
  for (const f of lettres) assert.deepEqual([f.nom_ar, ...textes(pistesLettre(f.lettre))], py[f.lettre], f.lettre);
});
