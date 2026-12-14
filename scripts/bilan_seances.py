# Bilan par séance (lot 5 du cahier) : mesures tirées des fichiers de séances, et état des demandes du cahier.
# Lancer : python3 -I scripts/bilan_seances.py  → écrit docs/bilan_seances.md
import glob, json, collections

AUTO = {'libre', 'oral', 'redaction', 'rapide'}
# État des demandes du cahier, séance par séance (mis à jour à la main après chaque correction ; « à faire » = contenu à écrire puis à relire).
ETAT = {
    'A-001': ('fait', 'Lots 1 et 3 : règle, بَابٌ / كِتَابٌ / كَلْبٌ, vérification, dictées en copie guidée, 6 étapes. V2 lot 3 : 2 productions au quiz, objectif qui ne donne plus la réponse de la devinette. V4 pilote : 3 exemples corrigés par notion, « À vous de jouer », 2 aides, album nouveau avec schéma. MAD-001 : transfert = assembler كِتَابٌ en deux morceaux (fausse coupure). MAD-009 : q3 et q7 jugent la coupure (بَا · بٌ, بَرْ · دٌ), q5 compte les groupes de دَرْسٌ ; plus d\'ordre des lettres dicté.'),
    'A-002': ('fait', 'Lot 1 : astuce retirée, trois associations, بَيْ = bay. V2 lot 3 : 6 étapes, 3 vérifications, compétences brèves / longues / ay-aw. V4 pilote : exemples corrigés, 3 aides, schéma d’album. MAD-001 : transfert écrit au clavier (نُو, lettres et signes, pièges).'),
    'A-003': ('fait', 'Écoute de بَيْتٌ avant l’explication ; 3 vérifications (lettre, soukoun, nombre) ; nombres en compétence à part. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-004': ('fait', 'Exemple جَ حَ خَ (seul le point change) ; 2 vérifications ; corrigés qui disent quel point a été confondu. V4 pilote : exemples corrigés, 2 aides, album nouveau avec schéma ; fiches de lettres avec pistes. MAD-001 : transfert écrit au clavier (حَجَرٌ), dictées sans voix non jugées, explications de جَيْبٌ et تَحْتَ. MAD-009 : 29 modèles sonores provisoires, séries Nom / Son / Mot, comparaison ح/خ, 3e notion « Entendre ح et خ », écoute guidée puis sans modèle, dictée de syllabe, réécoute comparée après erreur.'),
    'A-005': ('fait', '2 vérifications (د ne s’attache pas ; chadda) ; écriture de سُكَّرٌ avec ses signes. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-006': ('fait', 'Consigne du ر roulé (à relire) ; vérification à l’œil et à l’oreille séparées. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-007': ('fait', '2 vérifications (ش à l’œil, س / ث à l’oreille) ; nombres en compétence à part. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-008': ('fait', '2 écoutes sans image (ص / س, ض / د) ; lecture de الْفَصْلُ — الْفَضْلُ enregistrée et comparée au modèle (à relire). G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-009': ('fait', 'Paires dans l’ordre ت / ط, ذ / ظ, puis ض / ظ (à relire) ; une écoute par paire. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-010': ('fait', 'غ : « r grasseyé » donné comme approximation (à relire) ; ع à l’œil, غ / خ à l’oreille, à part. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-011': ('fait', 'Article : le nom est ici sujet ou seul (-u), la fin change ailleurs ; vérifications ق et « la chemise ». G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-012': ('fait', 'Listes des 14 lettres déplacées en référence ; 2 vérifications sur des mots nouveaux (al-bābu, an-najmu). G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-013': ('fait', '2 vérifications (م final, ى de عَلَى) ; dictée de عَلَى. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-014': ('fait', '3 vérifications (ه / ح à l’oreille, hamza sur و, hamza de liaison) ; dictée de أَخٌ. G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'A-015': ('fait', 'Conclusion remplacée par un vrai bilan (le quiz dit l’acquis et le reste) ; 3 vérifications (aw, ة, و qui ne touche pas). G3 (généralisation V4) : 3 exemples corrigés par notion, « À vous de jouer » et phrase inédite, une aide par partie, album avec schéma et 3 questions, conseils par compétence, corrections expliquées, mots de découverte remplacés par des mots lisibles.'),
    'B-001': ('fait', 'Lecture de la fin du mot (-un, muet à la pause) ; production (هَٰذَا مِفْتَاحٌ.). V2 lot 3 : démonstratif, question, réponse nominale distingués ; écriture guidée ; transfert. V4 pilote : progression de Médine (stylo, livre, clé, question), rôle inversé, 3 aides, schéma. MAD-001 : corrigés de e2.1 à e2.3 expliqués (le mot qui change). MAD-009 : suite d\'objets (répéter, répondre, demander مَا هَٰذَا؟, autre objet), clavier ou papier.'),
    'B-002': ('fait', 'Objectif et devinette ; oui / non, puis rectifier ; 3 vérifications. V2 lot 3 : rappel, écriture, variantes مَنْ / مَا après une erreur (V14). G4 (V4) : exemples sur أَ / نَعَمْ / لَا et مَنْ / مَا, rectification à faire seul, 3 aides, album « Qui est-ce ? » (dessin classe), conseils, corrections expliquées.'),
    'B-003': ('fait', 'Objectif et devinette ; même objet près puis loin ; 2 vérifications. V2 lot 3 : rappel, tri proche / éloigné en situations, réponse libre avec un autre objet. G4 (V4) : exemples proche / éloigné et questions avec ذَٰلِكَ, 2 aides, album « Le soir », conseils, corrections expliquées.'),
    'B-004': ('fait', 'Lecture globale avant l’aide ; 2 vérifications. V2 lot 3 : rappel ; idée générale, détail, interlocuteurs, vocabulaire séparés. G4 (V4) : exemples de méthode (retrouver un détail, savoir qui parle), « À vous de jouer » sur le texte, 2 aides, album « Nouveaux étudiants », conseils.'),
    'B-005': ('fait', 'Lots 2 et 3 : variantes, critères, 6 étapes. V2 lot 3 : 3 vérifications, oral guidé avec amorces avant l’écrit. G2 : pratique des dialogues (10 activités). G4 (V4) : 3 notions × 3 exemples, 3 aides, album « Autour d’un thé », conseils ; 53 min estimées ; MAD-002 : en deux jours, coupure après les exemples corrigés (≈ 23 puis 30 min).'),
    'B-006': ('fait', 'Lots 1 à 3 : objectif sans réponse, contraste الْبَابُ مَفْتُوحٌ / الْبَابُ الْمَفْتُوحُ, quiz de 8 items, album « La chambre ». V4 pilote : contrastes phrase / groupe nominal, phrase inédite, 3 aides, schéma.'),
    'R-001': ('fait', 'Lot 5 : séances disponibles annoncées, « consolidation, pas une couverture complète ». G5 : pièges des exemples corrigés repliés, conseil de la séance d’origine.'),
    'R-002': ('fait', 'Saut automatique ; ouverture directe et arrivée d’une source essayées (T15). G5 : mêmes ajouts dès qu’une source existe.'),
    'R-003': ('fait', 'Lot 5 : exercices et quiz répartis à parts égales entre lecture et écriture. G5 : pièges des exemples corrigés repliés, conseil de la séance d’origine.'),
    'R-004': ('fait', 'Lot 5 : une réponse écrite à un modèle entendu (sans parole depuis MAD-010) et un écrit, jugés par l’élève, annoncés hors score. G5 : pièges des exemples corrigés repliés, conseil de la séance d’origine.'),
    'R-005': ('fait', 'Lot 1 : diagnostic partiel tant que le tome est incomplet, aucun certificat complet (T14). Banque indépendante : à faire. G5 : conseil de la séance d’origine après chaque réponse ; pas de pièges avant le test (sans aide).'),
}

def mesures(s):
    quiz = s.get('quiz', [])
    exos = [dict(it, forme=e['forme']) for e in s.get('exercices', []) for it in e['items']]
    verif = [b for b in s.get('contenu', []) if b.get('t') == 'verif']
    evalues = [x for x in quiz + exos + verif + s.get('rappel', []) + ([s['devinette']] if s.get('devinette') else []) if x['forme'] not in AUTO]
    return {
        'etapes': 6 if (s.get('objectif') or s.get('retenir')) else 4,
        'quiz': len(quiz), 'quiz_verif': sum(q['forme'] not in AUTO for q in quiz),
        'quiz_ecoute': sum(q['forme'] == 'ecoute' or bool(q.get('audio')) for q in quiz),
        'production': sum(q['forme'] in ('ecrire', 'ordre') for q in quiz),
        'exos': len(exos), 'exos_auto': sum(x['forme'] in AUTO for x in exos),
        'verif': len(verif), 'faq': len(s.get('questions', [])),
        'ids': sum(bool(x.get('id')) for x in evalues), 'evalues': len(evalues),
        'comps': len(s.get('competences', {})), 'central': s.get('competence') or '',
        'avec_comp': sum(bool(x.get('comp')) for x in evalues),
        'album': 'oui' if s.get('album') else '',
    }

lignes = ['# Bilan par séance (lot 5 du cahier)', '',
          'Généré par `python3 -I scripts/bilan_seances.py` à partir des fichiers de séances. Les mesures sont exactes ; la colonne « État » dit ce qui a été fait des demandes du cahier.',
          'Légende : *vérif.* = questions jugées par l’application (hors réponses jugées par l’élève) ; *prod.* = questions de production au quiz (écrire, remettre en ordre) ; *éc.* = écoutes au quiz (sans voix arabe : « Écoute à vérifier », hors score).', '',
          '| Séance | Étapes | Quiz (vérif. / total) | Prod. | Éc. | Exercices (dont jugés par l’élève) | Vérifications du cours | Questions évaluées avec identifiant | Compétences (détaillées) | Questions fréquentes | Album |',
          '|---|---|---|---|---|---|---|---|---|---|---|']
etats = []
for p in sorted(glob.glob('app/content/fr/seances/*.json')):
    s = json.load(open(p, encoding='utf-8'))
    sid = s['id']
    if s.get('type') == 'revision':
        src = s['source']
        lignes.append(f"| {sid} | révision | composée à l’ouverture | — | — | — | — | — | par séance source | — | — |")
    else:
        m = mesures(s)
        comp = f"{m['comps']} ({m['avec_comp']} questions rattachées)" if m['comps'] else 'générale (1 par séance)'
        lignes.append(f"| {sid} | {m['etapes']} | {m['quiz_verif']} / {m['quiz']} | {m['production']} | {m['quiz_ecoute']} | {m['exos']} ({m['exos_auto']}) | {m['verif']} | {m['ids']} / {m['evalues']} | {comp} | {m['faq']} | {m['album']} |")
    e, note = ETAT.get(sid, ('à faire', 'Contenu à écrire puis à relire (hors de cette mission : aucune extension du contenu sans validation des pilotes).'))
    etats.append(f"| {sid} | **{e}** | {note} |")
lignes += ['', '## Demandes du cahier, séance par séance', '', 'Le texte des demandes est dans le cahier (document privé, non versé au dépôt).', '', '| Séance | État | Ce qui a été fait ou reste |', '|---|---|---|', *etats, '',
           'Les trois fiches d’Album (A-002, B-001, B-006) : voir `docs/suivi_cahier.md`, lot 5.']
open('docs/bilan_seances.md', 'w', encoding='utf-8').write('\n'.join(lignes) + '\n')
print('docs/bilan_seances.md :', len(etats), 'séances')
