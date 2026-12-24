import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lignesTexte, lignesConsigne } from './logic.js';

test('une phrase par ligne, sans couper parenthèse, citation ni phrase arabe', () => {
  assert.deepEqual(lignesTexte('Il se colle au nom. هَلْ pose une question (oui. Ou non). Fin'), ['Il se colle au nom.', 'هَلْ pose une question (oui. Ou non).', 'Fin']);
  assert.deepEqual(lignesTexte('On dit « Je suis. Tu es. » ici'), ['On dit « Je suis. Tu es. » ici']);
  assert.deepEqual(lignesTexte('أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ.'), ['أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ.']);
  assert.deepEqual(lignesTexte('on dit :\nville + pays'), ['On dit :', 'Ville + pays']);
});
test('une consigne : amorce, question avec majuscule, note ; la transcription garde sa minuscule', () => {
  assert.deepEqual(lignesConsigne("Vérifiez : quelle phrase veut dire « Le Caire » ? (le Caire : al-qāhiratu ; l'Égypte : miṣru)").map((x) => [x.role, x.texte]),
    [['amorce', 'Vérifiez :'], ['', 'Quelle phrase veut dire « Le Caire » ?'], ['note', 'Le Caire : al-qāhiratu'], ['note', "L'Égypte : miṣru"]]);
  assert.deepEqual(lignesConsigne('bābun se lit').map((x) => x.texte), ['bābun se lit']);
});
