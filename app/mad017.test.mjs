// MAD-017 : du plus guidé au plus autonome, nouvel essai aidé.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('MAD-017 : le nouvel essai aidé garde la bonne réponse et un seul autre choix', () => {
  for (const rep of [0, 1, 2]) {
    const it = { forme: 'qcm', choix: ['a', 'b', 'c'], rep }, x = L.aider(it);
    assert.equal(x.choix.length, 2); assert.equal(x.choix[x.rep], it.choix[rep]); assert.equal(it.choix.length, 3);
  }
  assert.equal(L.aider({ forme: 'vf', rep: true }).rep, true);
  assert.equal(L.aider({ forme: 'relier', paires: [] }), null);
  assert.equal(L.aider({ forme: 'ordre', mots: ['هَٰذَا', 'بَيْتٌ'] })._debut, 'هَٰذَا');
  assert.equal(L.aider({ forme: 'ecrire', rep: 'بَابٌ' })._debut, 'بَ');
});
test('MAD-017 : ordre du plus guidé au plus autonome, stable', () => {
  const l = ['libre', 'qcm', 'ordre', 'vf', 'ecrire', 'completer'].map((forme) => ({ forme }));
  assert.deepEqual(L.duPlusGuide(l).map((x) => x.forme), ['vf', 'qcm', 'completer', 'ordre', 'ecrire', 'libre']);
  assert.equal(l[0].forme, 'libre');
});
