# MAD-010 : apprendre sans parler ni utiliser le micro, 14 décembre 2026

Claude Code · `main` · après le commit `9de4849` (MAD-009, corrections A à E) · décision du 14 décembre (`DECISIONS.md`, `PEDAGOGY.md`).
Preuves avant/après : `docs/audits/preuves_MAD-009/mad010/`. MAD-002 (calendrier de B-005) n'est pas touché ; aucune leçon, aucune piste sonore ajoutée.

## C1 : plus d'invitation à parler, plus de micro
- **Contenus** : 37 textes changés dans 13 séances (A-003, A-004, A-006, A-007, A-008, A-012, A-015, B-001 à B-006), par `work/v4/mad010_silence.py`. Le script vérifie l'ancien texte avant de remplacer et ne change rien s'il est relancé. Exemples : « Répétez à voix haute » devient « Réécoutez » ou « écrivez » ; « dire لَا puis répéter le mot faux » devient « écrire لَا puis reprendre le mot faux ».
- **Code** (`app/app.js`) : `enregistreur()` et `arreterMicro` supprimés ; plus de bouton « M'enregistrer » ni « Comparer » ; plus d'autoévaluation de prononciation. Icônes `micro`, `stop`, `parole` et styles de l'enregistreur retirés (`app/icones.js`, `scripts/build_icones.py`, `app/style.css`).
- **Contrôle permanent** : `scripts/build_contenu.py` refuse toute séance qui invite à parler (`PAROLE` : voix haute, répétez, redites, enregistrez, micro, prononcez, « dites » au sens de « parlez »). « dites « solaires » » (au sens de « appelées ») reste admis. Deux défauts provoqués ajoutés à `scripts/test_v4.py` (B-005, A-003).

## C2 : l'écoute est gardée
- Modèles audio, vitesse lente, ×3, séries Nom / Son / Mot, contraste ح / خ, dictée et dialogues : inchangés. Les séries et pistes de l'alphabet s'intitulent « Écouter ».
- **Exercices `oral`** (10 items : A-008.e5.1, B-001.e10.1-2, B-004.e8.1-2, B-005.e9.1-5) : écouter le modèle autant de fois que voulu, le cacher (« Je l'ai écouté : je l'écris de mémoire »), écrire au clavier ou sur papier, puis voir la réponse modèle et le corrigé expliqué, et se juger. Sans son : « Pas de son », lettres latines, travail sur papier (règle F1 et point B de MAD-009 inchangés).
- **Dialogue B-005** : « Écoute complète », « Réplique par réplique » (écoute seule), jeu de rôle où l'on écrit sa réplique, cachée puis comparée au modèle ; inversion des rôles conservée.

## C3 : Retenir, cartes, Mes erreurs, protocole
- **Retenir** : « Se rappeler de mémoire », dans sa tête ou par écrit, sans enregistrement.
- **Cartes longues `fr-ar-oral`** : « Retrouvez-le en arabe de mémoire (dans votre tête ou sur papier), puis vérifiez. » La raison historique `prononciation` est gardée pour lire les anciens profils ; elle s'affiche « expression à retrouver de mémoire ». Boîtes, échéances et répétition espacée inchangées.
- **Modalités** (`app/logic.js`) : un item `oral` compte en écriture, un item `rapide` en reconnaissance. Aucun crédit de prononciation : les exercices `oral` restent autoévalués, sans crédit de compétence.
- **Protocole MAD-005** : déjà sans prise de parole depuis les corrections D ; il note maintenant MAD-010 comme livré.

## C4 : sources et contrôles
- Formes et identifiants gardés pour la compatibilité : forme `oral`, sens `fr-ar-oral`, clé `prononciation`. L'exigence de profil « oral retiré (expression) » (`scripts/test_profils.py`) reste valable : l'item `oral` est désormais une production écrite.
- `ARCHITECTURE.md` (format `oral`, cartes, « Sans parole ni micro », recette), `PEDAGOGY.md`, `ETAT` de R-004 dans `scripts/bilan_seances.py` mis à jour. Cache annoncé `mam-2026-12-14-mad010-1` mais **non changé** dans `app/sw.js` (contre-audit, point 1) ; corrigé en `mam-2026-12-14-mad010-2` : [corrections](MAD-009_010_corrections.md).

## Tests adaptés (et pourquoi)
- `T16` : Retenir ne doit plus proposer d'enregistrement.
- `G2dialogue` : plus de « Comparer », jeu de rôle écrit.
- `B_modele`, `repondre` (exercices `oral`) : clic sur « Je l'ai écouté », réponse écrite, « Voir la réponse modèle ».
- Recette : titre attendu « Se rappeler de mémoire ».
- `tests/e2e.js` : branches `oral` et révisions R adaptées ; sonde `SONDE_SILENCE` qui compte tout appel à `getUserMedia` ou `MediaRecorder` (Chromium lancé avec un faux micro, permission déjà accordée) et toute invitation à parler affichée.
- `app/lot4bis.test.mjs` : `oral` → écriture, `rapide` → reconnaissance.
- Nouveau cas `MAD010silence` : séries A-004, dialogue B-005 dans tous ses modes, `#/alphabet/5`, les 10 exercices `oral`, Retenir B-001, un ancien profil avec carte longue et difficulté de prononciation (révisée en silence : boîte et échéance avancées, difficulté levée), Progrès, Cartes, Réglages ; 0 appel au micro attendu.

## Résultats
| Contrôle | Avant | Après |
|---|---|---|
| Essai complet 26 séances (ordinateur) | 20 appels au micro, 10 invitations à parler | 0 appel, aucune invitation, 0 erreur console |
| Essai complet iPhone SE simulé | — | 26 séances, 0 appel, aucune invitation, 0 erreur console |
| `MAD010silence`, `G2dialogue`, `T16` | 0 sur 3 | réussis |
| Contenu (`build_contenu.py`) | 32 refus « invitation à parler » | aucun problème, 26 séances |
| Défauts provoqués (`test_v4.py`) | 6 échecs | 0 échec |
| Profils, unitaires | — | 0 échec ; 76 sur 76 |
| Recette T01-T20 ; cas nommés | — | 20 sur 20 ; 49 sur 49 (dont `F1corrigeTardif`, `C_sequence`, `B_modele`, `B_reprise`, `MAD002calendrier`, `MAD009son`) |
| Sons ; affichage | — | 29 décodables, 0 approuvé ; 0 défaut (et albums A-004, B-001) |

Les mesures « avant » ont été prises avec le nouveau contrôle et les nouveaux tests sur l'ancien contenu et l'ancien code.

## Limites
- Chromium seulement : Safari, vrais téléphones et lecteur d'écran non essayés.
- Les 37 nouveaux textes n'ont pas été relus par un humain. La détection `PAROLE` est une liste de mots : une invitation formulée autrement passerait.
- Les 29 voix A-004 restent provisoires (MAD-004). Page d'essai non mise à jour (pas d'autorisation).
