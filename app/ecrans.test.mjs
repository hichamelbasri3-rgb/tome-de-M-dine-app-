// Découpage d'une leçon en écrans (MAD-016) : sur toutes les séances réelles.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ecransLecon, parPaquets } from './logic.js';

const dossier = new URL('./content/fr/seances/', import.meta.url);
test('ecransLecon : aucun bloc perdu, vérification seule, jamais un titre seul, un exemple au plus (deux en dialogue ou lecture)', () => {
  for (const f of fs.readdirSync(dossier)) {
    const s = JSON.parse(fs.readFileSync(new URL(f, dossier), 'utf8')), c = s.contenu || [];
    const paires = ['lecture', 'expression'].includes(s.type), e = ecransLecon(c, paires);
    assert.deepEqual(e.flatMap((x) => x.blocs), c.map((_, i) => i), s.id);
    for (const x of e) {
      const types = x.blocs.map((k) => c[k].t);
      assert.equal(x.bloc, x.blocs[0]);
      if (types.includes('verif')) assert.deepEqual([types.length, x.verif], [1, true], s.id);
      assert.ok(types.some((t) => t !== 'titre'), `${s.id} : titre seul`);
      assert.ok(types.filter((t) => t === 'exemple').length <= (paires ? 2 : 1), s.id);
    }
  }
});
test('parPaquets : tailles voisines, ordre gardé', () => {
  assert.deepEqual(parPaquets([...Array(13).keys()], 4).map((x) => x.length), [4, 3, 3, 3]);
  assert.deepEqual(parPaquets([1, 2, 3, 4, 5], 4), [[1, 2, 3], [4, 5]]);
  assert.deepEqual(parPaquets([], 4), []);
});
