# MAD-009 et MAD-010 — Contre-audit du 14 décembre 2026

Astra · branche `main` · [MAD-009, f711b4b → 9de4849](https://github.com/hichamelbasri3-rgb/tome-de-M-dine-app-/compare/f711b4b...9de4849) · [MAD-010, 9de4849 → dcc118c](https://github.com/hichamelbasri3-rgb/tome-de-M-dine-app-/compare/9de4849...dcc118c). Essais sur le code final `dcc118c`, avec installation de `9de4849` pour le contrôle de mise à jour.

**MAD-001 validé sur les pilotes. MAD-002 reste validé. MAD-009 et MAD-010 à corriger.** Les quatre points ci-dessous délimitent la reprise. Ne pas rouvrir les corrections déjà validées. Aucun déploiement.

## Ce qui fonctionne

- **A, F1 validé.** J'ai rejoué séparément les trois reproductions initiales. Réponse à 600 ms, corrigé laissé ouvert 3,7 s. La fin du son intervient entre ces deux actions. Pour A-004.e5.1 juste, A-004.e5.2 fausse et B-006.e9.3 juste, le statut reste `non-juge`, le compteur de compétence reste absent et la reprise est enregistrée avec le motif `interrompue`. Les réponses déjà entendues restent évaluables.
- **B et C partiels.** Le corrigé expliqué est présent. La reprise filtre les pistes disponibles. Sortir de l'écran arrête bien la séquence. Les points 2 à 4 concernent des états encore mal gérés sur le même écran.
- **D et E validés pour le périmètre demandé.** La vérification des expositions confirme que حِ et la chemise relèvent du rappel. Dans les deux pilotes, جَيْبٌ est connu et هَٰذَا جَيْبٌ est inédit. À la seconde présentation, classer cette même réponse comme rappel. Avec les pistes actuelles, l'écoute ح/خ mesure le rappel. La description du locuteur est harmonisée. Aucune validation phonétique déduite.
- **MAD-010 sur installation neuve.** Comparaison des JSON des 26 séances entre les deux commits, 37 champs modifiés dans 13 séances. Pas de demande de prise de parole observée ni d'appel au micro. Les dix anciens exercices de type `oral` utilisent une réponse écrite. Les noms internes historiques peuvent rester pour les anciens profils.

## 1. MAD-010 · P0 · Une installation précédente garde le micro

Le fichier `app/sw.js` est identique dans les deux commits (blob `aab41cd691c6a321ec96f51892d78695ee370035`). Le cache réel s'appelle `mam-2026-12-14-mad009-4`. La version `mam-2026-12-14-mad010-1` annoncée dans STATUS au moment de la livraison est absente du code.

**Reproduction locale.** Servir `app/` de 9de4849. Sur un profil fictif ouvrir `#/alphabet/5`, attendre `navigator.serviceWorker.ready` et recharger sous contrôle du service worker. Remplacer les fichiers servis par ceux de dcc118c en conservant la même origine et le même navigateur. Demander `registration.update()`, recharger en ligne puis hors ligne. Ne vider aucun stockage.

| Observation | Script servi avec getUserMedia | Fiche ح |
|---|---|---|
| Après mise à jour vers dcc118c | Oui | Ancien code |
| Après rechargement hors ligne | Oui | Deux blocs .enregistreur et « M’enregistrer » |
| Installation neuve de dcc118c | Non | Nouveau code |
| Même mise à jour avec uniquement une nouvelle VERSION dans une copie locale | Non | Zéro bloc et aucun bouton d'enregistrement hors ligne |

La présence du bouton n'implique pas que le micro s'active seul. Le défaut concerne la mise à jour depuis la version intermédiaire testée. Aucune publication constatée ou effectuée dans cet audit.

**À faire.** Changer VERSION pour la livraison finale. Ajouter un essai d'installation puis de mise à jour réussie depuis 9de4849 sur la même origine. Vérifier la fiche et le profil, les échéances, l'absence de micro, les 29 fichiers hors ligne et le passage hors séance sans mélange de versions. Conserver T19 qui teste notamment le refus d'une mise à jour incomplète. Ne jamais demander à l'élève de vider ses données.

## 2. MAD-009 B et MAD-010 · P1 · Écrire de mémoire sans voix

Reproduit dans A-008.e5.1, B-001.e10.1 et B-004.e8.1. Avec le vrai catalogue et aucune voix système, l'écran présente à la fois « Pas de son », une consigne d'écoute et « Je l’ai écouté ». Après ce clic, l'arabe disparaît mais la réponse complète en lettres latines reste affichée pendant la saisie, par exemple « hādhā qalamun. » pour le stylo.

**À faire.** Dans `exOral` et les consignes, employer un libellé compatible avec le mode réel, par exemple « Masquer le modèle et écrire de mémoire ». Retirer simultanément le modèle et sa transcription avant la saisie de mémoire. Conserver la question quand c'est une réponse à construire, puis le modèle expliqué après l'essai. Tester avec et sans voix, avec voix tardive et transcription désactivée. Conserver l'autoévaluation écrite et la voie papier sans crédit d'écoute.

## 3. MAD-009 C et MAD-010 · P1 · Dialogue B-005

Dans le premier dialogue, avec la voix simulée parlante de la recette, lancer « Écouter tout le dialogue ». Le mot « null » est visible juste avant Rachid. Après la première réplique, pendant la pause de 300 ms, passer à « Jouer le rôle de Rachid ». Sans cliquer sur le modèle, le journal des lectures passe d'une à quatre répliques en 1,3 s. L'ancienne séquence continue pendant l'écriture.

**À faire.** Dans `blocPratique`, arrêter la lecture et les départs différés à tout changement de mode, de rôle et de réplique, y compris si la nouvelle étape est silencieuse. Filtrer les valeurs nulles de `sansSon()` avant `replaceChildren`. Vérifier les deux rôles et les trois modes avec voix, sans voix et lors d'un changement rapide. Aucune ancienne réplique ni solution automatique pendant l'écriture. Conserver la lecture intégrale quand rien ne l'interrompt.

## 4. MAD-009 B · P2 · Avis périmé dans Mes erreurs

Rejouer `B_reprise` avec B-006.e9.3 seule puis avec A-004.e5.1 en plus. Après `window.__arriveeVoix()`, le bouton de reprise fonctionne et la phrase de B-006 est lue, mais le message « 1 écoute en attente : pas encore de son pour ce texte » reste affiché dans les deux cas.

**À faire.** Recalculer le nombre de textes encore indisponibles et actualiser l'avis dès l'arrivée de la voix, même si le bouton existe déjà. Conserver les écoutes à reprendre et leur motif historique jusqu'à une vraie réponse. Tester le message et le contenu de la reprise, au-delà de la présence du bouton.

## Portée de la vérification indépendante

[Extraits des observations](preuves_MAD-009/contre_audit_009_010.txt) · profils fictifs et serveur local · Chromium 131 et Playwright. Les 31 fichiers modifiés de l'application, des tests, scripts et outils utilisés correspondent aux empreintes Git de dcc118c.

| Contrôle | Résultat |
|---|---|
| Contenu et profils | 26 séances, aucun problème, aucun échec de profil |
| Test V4 | 7 pilotes conformes, 45 contrôles réussis |
| Tests unitaires | 76/76 |
| Recette T01 à T20 | 20/20 |
| Scénarios ciblés hors T | 15/15 |
| Son | 21 tests de conversion, 29/29 MP3 décodables, non muets et lus jusqu'au bout hors ligne, 0 validation humaine |
| Parcours accélérés sur installations neuves | 26/26 séances à 390 × 844 et 26/26 en émulation iPhone SE. Zéro appel au micro et aucune erreur console dans les deux parcours |

Les scénarios ciblés sont `F1dictee`, `F1avantDelai`, `F1corrigeTardif`, `MAD009son`, `MAD009pedagogie`, `C_sequence`, `B_modele`, `B_reprise`, `MAD010silence`, `MAD002`, `MAD002calendrier`, `V04`, `V25`, `V27` et `G2dialogue`. Les sondes complémentaires 1 à 4 ci-dessus révèlent des cas non couverts par cette liste.

Le chemin de Chromium a été adapté dans des copies locales des tests. Pour les deux parcours complets uniquement, clics directs dans le DOM, captures et pauses de capture retirées, détection complémentaire des consignes et micro autorisé. Les deux occurrences de « dites » repérées qualifient des lettres lunaires ou emphatiques. Aucune invitation à parler observée. Ces parcours vérifient l'enchaînement, sans certifier l'ergonomie tactile. Les 49 scénarios nommés du développeur n'ont pas tous été rejoués. Aucun essai Safari, téléphone physique, lecteur d'écran, voix système réelle, page privée ou débutant.

**Suite.** Claude Code corrige 1 à 4 sur main, ajoute les tests de régression et renvoie les preuves avant et après ainsi que le diff. MAD-004 peut continuer en parallèle. Attendre la vérification des corrections et la validation humaine des pistes concernées avant MAD-005. Aucune généralisation, dépense ou publication.
