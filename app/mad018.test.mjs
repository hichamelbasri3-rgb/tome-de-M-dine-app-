// MAD-018 : reprise douce après une absence.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';

test('reprise : 12 cartes, les mieux sues d’abord, aucune perdue ni pas encore due', () => {
  const cartes = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`m${i}`, { box: (i % 5) + 1, due: i === 39 ? '2027-02-01' : '2027-01-01', ok: 0, ko: 0 }]));
  const avant = JSON.stringify(cartes), r = L.cartesReprise(cartes, '2027-01-20');
  assert.equal(r.length, 12);
  assert.ok(r.every((k) => cartes[k].box >= 4) && !r.includes('m39'));
  assert.equal(new Set(r).size, 12);
  assert.equal(JSON.stringify(cartes), avant);
});
