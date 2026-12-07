# Journal des décisions (ordres V4)

Chaque écart entre la V4 et les consignes antérieures (V2, V3, CLAUDE.md) est noté ici, avec ce qui a été retenu.
Règle : la V4 l'emporte en cas de contradiction ; les consignes antérieures restent en vigueur pour le reste.

| N° | Date | Sujet | Avant | Décision V4 | Conséquence |
|---|---|---|---|---|---|
| J1 | 7 déc. 2026 | Compétences suivies pour un mot | Lot 4 : 4 modalités (reconnaissance, écriture, écoute, réemploi) ; « dire le mot » comptait comme réemploi | V27 : 5 compétences ; la **prononciation** est séparée et toujours marquée autoévaluée | `app/lot4.test.mjs` : l'attente « 4 modalités » est remplacée par les 5 de la V4 (changement de spécification, pas d'un résultat pour faire passer un test). Les anciennes raisons sont migrées (`L.migrerRaisons`). |
| J2 | 7 déc. 2026 | Une difficulté par mot | Lot 4 : une seule raison par mot (la dernière erreur écrasait la précédente) | V27 / V28 : une raison par compétence ; seule une activité de la même compétence la consolide | Mes erreurs montre une ligne par compétence ; un mot reste listé tant qu'une compétence est ouverte, même si ses erreurs sont soldées. |
| J3 | 7 déc. 2026 | Réemploi sans activité de carte | Lot 4 : à défaut de phrase ou de forme liée, le réemploi revenait en carte « à dire » | V27 : « seule une activité adaptée consolide la compétence visée » | `sensReprise('reemploi')` rend `null` sans phrase, pluriel ni masdar : la reprise passe par les exercices de la séance (annoncé dans Mes erreurs). |
| J4 | 7 déc. 2026 | Plafond du jour atteint | Lot 4 : la révision s'arrêtait au plafond dans Cartes ; Mes erreurs et les révisions R le dépassaient | V26 : contrôle centralisé ; au plafond, entraînement libre annoncé, sans effet | Contrôle dans `noterCarte` (toutes les entrées) ; bandeau « Plafond du jour atteint… entraînement libre » ; aucun délai sous les boutons. |
| J5 | 7 déc. 2026 | Deux onglets ouverts | Chaque onglet écrasait l'autre | V26 : plafond juste avec deux onglets | Fusion rubrique par rubrique (et mot par mot pour cartes, raisons, erreurs) à chaque écriture de l'autre onglet ; compteur du jour relu sur l'appareil avant chaque décision. Limite : deux réponses données dans la même milliseconde dans deux onglets peuvent compter une révision de trop (pas de verrou dans le stockage du navigateur). |
| J6 | 7 déc. 2026 | Ancien profil sans réglages | Lot 4 : un fichier sans rubrique `reglages` recevait le modèle du cahier | V29 : il garde le modèle validé et reçoit le choix réversible | `L.delaisDe()` ; valeur inconnue = délais validés. |
| J7 | 7 déc. 2026 | Fusion dans `main` | V2 : avance rapide de `main` après chaque lot vérifié | V4 : aucune fusion ni mise en ligne avant validation | Tout reste sur la branche `ccr-ceb0d18e-now3g9`. La page d'essai dans Claude n'est pas mise à jour. |
| J8 | 7 déc. 2026 | Navigation | Accueil = chemin des séances ; onglets Accueil, Cartes, Lexique, Album, Progrès | 5A : cinq espaces (Accueil, Parcours, Vocabulaire, Album, Profil). L'Accueil garde l'action principale (reprendre, révision du jour, séance conseillée) et « Mes erreurs » ; le chemin passe dans Parcours | Anciennes adresses gardées. `tests/e2e.js` vérifie désormais les séances ouvertes dans `#/parcours` au lieu de l'Accueil : la spécification a changé, le résultat attendu (toutes les séances libres d'accès) reste le même. L'écran Vocabulaire garde un intitulé « Lexique » au-dessus de la liste des mots. |
| J9 | 7 déc. 2026 | Première ouverture | Présentation puis profil | 5A : trois points de départ, un essai de 3 questions avant le profil (résultat gardé dans `etat.essai`), restauration d'un ancien profil proposée | Les questions de l'essai sont originales et prises dans des séances existantes (A-001, A-015, B-001). |

## Commits par lot

| Lot | Commit | Contenu |
|---|---|---|
| Audit | (avec le lot 4 bis) | `docs/v4/audit_initial.md` |
| 4 bis + 5A | voir `git log` | V25 à V33 corrigés, preuves avant / après ; cinq espaces et première activité |
