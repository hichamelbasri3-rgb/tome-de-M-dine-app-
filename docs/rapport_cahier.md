# Rapport final · cahier de correction MADINA (lots 0 à 6)

Branche `ccr-ceb0d18e-now3g9`, partie du commit `fe4308e`. Rien n'a été fusionné dans `main`, rien n'a été mis en ligne.
Détail lot par lot : `docs/suivi_cahier.md`. Bilan par séance : `docs/bilan_seances.md`. Protocole de l'essai réel : `docs/protocole_essai_10.md`.

## Contrôles finaux (6 décembre 2026, version `mam-2026-12-06-20`)
- `python3 -I scripts/build_contenu.py` : `problemes: aucun` (26 séances, 106 mots).
- `node --test app/*.test.mjs` : 25 réussis sur 25.
- `node tests/recette.js` : 20 réussis sur 20 (tableau ci-dessous).
- `node tests/recette.js L3 L4 L4routes L5album` : 4 réussis sur 4.
- `node tests/e2e.js` : les 26 séances jouées de bout en bout (R-002, vide, sautée), aucune erreur dans la console.
- Captures : `docs/captures/avant/` (avant correction) et `docs/captures/apres/` (après), téléphone de 390 px, profils fictifs seulement.

## Les vingt cas de recette
| Cas | Résultat | Observé |
|---|---|---|
| T01 | réussi | cours : « il est seul » pour بَابٌ, forme de fin pour كَلْبٌ ; quiz : 2 questions sur ces deux mots |
| T02 | réussi | بَا → bā, بَيْ → bay, يَوْمٌ → yawmun ; A-002 prévient que بَيْ se lit bay |
| T03 | réussi | devinette « الْبَابُ » : absente du titre et de l’objectif ; 0 translittération affichée avant la réponse |
| T04 | réussi | السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟ (sans يَا أَخِي) : admise sans pénalité |
| T05 | réussi | « السَّلَامُ عَلَيْكُمْ » seul : « Vous avez salué votre voisin. Ajoutez une question sur son état. » |
| T06 | réussi | « هذاكتاب » : refusé, remarque « Un espace manque entre deux mots. » |
| T07 | réussi | orthographe : ة/ه, أ/ا, ى/ي refusés avec une remarque ciblée ; mode lettres : tolérés et signalés |
| T08 | réussi | vocalisation : كُتِبَ → 2 signes faux localisés ; كتب → 3 signes absents ; mode lettres : non évalué |
| T09 | réussi | question ratée sans mot → « Les quatre formes d'une lettre » dans Mes erreurs ; reprise sur une autre question de la même compétence |
| T10 | réussi | modèle d’essai : Difficile en boîte 6 → 30 jours (boîte 5, marquée) ; délais validés (par défaut) : 90 jours, inchangés |
| T11 | réussi | même question ratée avant et après rechargement : 1 seule erreur (« كَبِيرٌ ») |
| T12 | réussi | 6/8 = 75 % : non validé ; 7/8 = 87,5 % : validé |
| T13 | réussi | 15 séances A à 0 % : attestation de participation, pas de certificat ; profil ancien : « Ancien parcours terminé · vérification proposée » |
| T14 | réussi | R-005 réussi aujourd’hui, tome 1 incomplet : « Diagnostic partiel », rien à télécharger |
| T15 | réussi | R-002 ouverte directement : « pas encore construites » ; sautée à l’accueil ; avec une source de la leçon 13, elle la reprend |
| T16 | réussi | sans voix arabe : « Écoute à vérifier », séance finie, écoute hors score au bilan ; micro refusé : « Micro refusé : autorisez-le pour cette application dans les réglages du téléphone, ou dites-le simplement à voix haute. », la séance continue |
| T17 | réussi | fichier abîmé (boîte 12) : refusé avec la raison, rien changé ; mémoire pleine : échec annoncé, aucun « Progression importée », ancienne progression intacte |
| T18 | réussi | profil v1 importé : 17 séances, réglages (taille 115 %, 3 jours), échéances gardées ; boîte 7 → boîte 6 ; réexport identique et vérifié sans remplacement |
| T19 | réussi | cache « autre-appli » préservé ; ouverture hors ligne réussie ; mise à jour avec un fichier manquant refusée, version précédente gardée (mam-2026-12-06-20) |
| T20 | réussi | 5 largeurs × clair/sombre : aucun débordement, aucun bouton sans nom ; texte à 200 % : aucun débordement ; zones < 44 px : 0 (voir le rapport) ; lecteur d’écran : non essayé |

## Démonstrations supplémentaires
| Démonstration | Résultat | Observé |
|---|---|---|
| L3 | réussi | jour 1 (2026-12-07) : 7/8, validée, « La phrase nominale : ce dont on parle, puis l’information » à revoir ; même jour : pas « maîtrisée » ; jour 2 (2026-12-08) : reprise sur B-006.v2, B-006.e6.1, B-006.e4.1 (pas B-006.q2), réussie → compétence sortie de la liste, séance « maîtrisée » |
| L4 | réussi | rythme 15 min : « M’arrêter ici pour aujourd’hui » après Comprendre → jour d’étude compté, reprise proposée à « S’entraîner » |
| L4routes | réussi | 16 adresses ouvertes, chacune sur son écran, aucune erreur de page |
| L5album | réussi | A-002 « Au marché » : 3 questions justes ; B-001 « Dans la maison » : 3 questions justes ; B-006 « La chambre » : 3 questions justes ; traductions repliées |

## Couverture
- **26 séances** : chaque question évaluée a un identifiant stable et une compétence (100 %, contrôle bloquant) ; A-001, B-005 et B-006 sont des pilotes complets (6 étapes, compétences détaillées) ; B-001 à B-003 étaient déjà en 6 étapes ; les 5 révisions R sont corrigées (R-001, R-003, R-004 au lot 5 ; R-002 et R-005 au lot 1). Les demandes de contenu pour A-003 à A-015 et B-001 à B-004 restent **à faire** (voir `docs/bilan_seances.md`).
- **3 fiches d'Album** (A-002, B-001, B-006) : B-006 recentrée sur « La chambre » ; trois questions par fiche (globale, détail, réutilisation) ; écoute de tout le texte puis phrase par phrase ; traductions repliées.
- **20 cas de recette** : tous joués, tous réussis, avec les limites ci-dessous.

## À arbitrer par vous
1. **Délais de révision** : ceux du cahier sont proposés dans Réglages → Cartes (« Essai du cahier ») ; les délais validés le 5 décembre 2026 restent le choix par défaut.
2. **Navigation en 5 onglets** : non appliquée (la charte du 6 décembre 2026 garde les onglets).
3. **Durées des étapes** (4, 1, 7, 10, 2, 6 min) : non appliquées (structure validée le 5 décembre 2026 ; l'application n'affiche pas de minuterie).
4. **Premier lancement « essayer avant le profil »** : non appliqué ; le cahier lui-même demande de le comparer avec de vrais débutants.
5. **Réécriture des 17 autres séances** selon le cahier : faite à votre demande (« Ok continue »), voir `docs/suivi_cahier.md`, section « Suite ».

## À relire par un arabophone qualifié
- les indications de prononciation modifiées : ر roulé (A-006), ordre et description des emphatiques (A-009), غ comparé au r grasseyé (A-010) ;
- les autres indications de prononciation de A-008 à A-014 (non modifiées) ;
- les nouvelles vérifications et dictées des séances A-003 à A-015 et B-001 à B-004 ;
- شَهَادَةُ الْحُضُورِ comme titre de l'attestation de participation ;
- les nouveaux textes arabes des pilotes (objectifs, devinettes, règles, questions d'Album) : ils n'emploient que des mots du relevé, voyellés en entier, mais n'ont pas été relus par un humain.

## Ce qui n'a pas pu être vérifié ici
- Safari et un vrai iPhone ; un vrai téléphone Android ;
- les voix arabes (le navigateur d'essai n'en a pas) : l'écoute par phrase et la voix coupée en changeant d'écran ne sont pas essayées ;
- un lecteur d'écran (VoiceOver, TalkBack) ;
- le passage réel d'un jour à l'autre (les dates sont simulées dans la démonstration L3) ;
- l'essai auprès de dix personnes : protocole prêt, **aucun résultat**.

## Retour en arrière
- **Code et contenu** : à votre demande, le travail est dans `main`. Pour en retirer une partie : `git revert <commit>` (un commit par groupe de lots ; la suite B-001 à B-004 et A-003 à A-015 est dans un commit à part).
- **Progressions déjà enregistrées** : les nouveaux champs (`migreLe`, `competences`, `historique`, `valideLe`, `revuLe`, `dernier`, `fois`) s'ajoutent sans rien effacer ; une ancienne version de l'application les ignore. Une sauvegarde exportée avant la mise à jour reste importable.
- **Import** : Réglages → « Revenir à la progression d'avant l'import ».
- **Délais** : Réglages → Cartes → « Délais de révision » → « Validés ».
- **Hors ligne** : une nouvelle version ne s'installe que si tous ses fichiers sont là ; sinon l'ancienne reste en service (T19).
