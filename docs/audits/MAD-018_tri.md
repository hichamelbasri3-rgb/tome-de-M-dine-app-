# MAD-018 : tri du « Document unique hors audio » (24 décembre 2026)
Demande du propriétaire : « Évalue et réévalue et fais juste ce que tu penses être réellement pertinent. » Le document date d'avant MAD-017 (`b43042e`).

| Point | Décision | Raison |
|---|---|---|
| A.1 sens faux, A.3 ponctuation, A.5 langue, A.6 EPR-A q8 | fait | fautes vérifiées, contrôles ajoutés au build |
| A.4 compétences | fait pour A-005, A-013, A-014, A-012.q4 | A-008.e5.1 (modèle réellement écouté) et B-004 (libellé déjà exact) : pas de faute |
| A.2 féminin refusé | rien à faire | faux : seules les lettres sont comparées, كَيْفَ حَالُكِ est déjà « juste » (essayé) |
| A.3 tuile « ؟ » en B-006 | rien à faire | la ponctuation donnée par le corrigé n'est jamais exigée |
| A.7 vrai/faux | fait : 25 / 25 | au lieu de 32 / 18 ; règle « un vrai et un faux par séance » non retenue (un seul item en A-007 et A-008) |
| A.8 formes | phrase pour les lettres non liantes | ى, ء, ة sont déjà expliquées dans la leçon |
| B.2 Progrès | fait | réussite calculée sur les cartes seules, oublis sur 30 jours |
| B.1 journal v2, B.3 export du journal | différé | touche aux sauvegardes, sert à une étude future ; à refaire avec l'essai de vrais débutants |
| C.1 étaler les échéances | écarté | simulation refaite : le pic (59 à 70 cartes) vient surtout du lundi après deux jours de repos ; le plafond suffit |
| C.2 plafond 30, C.3 mots en attente, C.4 reprise douce | fait | plus jamais plus de 30 cartes par jour pour un nouveau profil ; plafond déjà choisi : inchangé |
| C.5 remplacer des exercices | écarté | contraire à la demande (« bien pratiquer », ne pas craindre de dépasser) |
| C.6 proposer une révision R | différé | chaque séance commence déjà par 3 rappels (MAD-017) |
| D.1 lettres notées trop tôt | fait pour ء (A-010) et ك (A-011) | les autres cas sont montrés dans la leçon ; mention « sans effet » retirée de A-003 et A-007 car les nombres comptent bien |
| D.2 variantes | rien à faire | ponctuation et voyelles déjà ignorées |
| D.3 seuil en réponses | fait | seuil inchangé |
| D.4 questions de mémoire au quiz | écarté | double emploi avec le rappel |
| D.5 banque EPR-A | différé | utile, après l'essai réel |
| D.6 titres et numéros | fait | révisions numérotées 22 à 25 partout ; R-001 ne promet plus « leçons 1 à 12 » |
| E.3 export Anki | colonne Son retirée | elle ne contenait aucun son |
| E.4 contrôle automatique | fait | `.github/workflows/controles.yml` ; `test_sons.py` (ffmpeg), recette et essais navigateur restent à la main |
| F.1 critères FSRS, F.3 | écarté | prépare un système dont personne n'a besoin aujourd'hui |
| F.2 essai de débutants | au propriétaire | à faire maintenant, pas en dernier |

Simulation (1 séance par jour, 5 jours sur 7, 180 jours, graine fixe) : au plus 60 cartes en un jour avant, 30 après ; charge moyenne semblable (4,7 à 14,8 par jour, contre 4,8 à 15,3). Retour après 7 à 30 jours : 88 à 105 cartes dues, présentées par 12 puis 30 au plus.
