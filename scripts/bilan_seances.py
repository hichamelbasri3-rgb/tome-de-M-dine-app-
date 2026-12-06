# Bilan par séance (lot 5 du cahier) : mesures tirées des fichiers de séances, et état des demandes du cahier.
# Lancer : python3 -I scripts/bilan_seances.py  → écrit docs/bilan_seances.md
import glob, json, collections

AUTO = {'libre', 'oral', 'redaction', 'rapide'}
# État des demandes du cahier, séance par séance (mis à jour à la main après chaque correction ; « à faire » = contenu à écrire puis à relire).
ETAT = {
    'A-001': ('fait', 'Lots 1 et 3 : règle, بَابٌ / كِتَابٌ / كَلْبٌ, vérification, dictées en copie guidée, 6 étapes.'),
    'A-002': ('fait', 'Lot 1 : astuce retirée, trois associations, بَيْ = bay.'),
    'B-004': ('partiel', 'Dictionnaire : forme voyellée exacte d’abord (مِنْ / مَنْ), lot 2. Lecture globale avant l’aide : à faire.'),
    'B-005': ('fait', 'Lots 2 et 3 : variantes, critères, formes masculines signalées, 6 étapes.'),
    'B-006': ('fait', 'Lots 1 à 3 : objectif sans réponse, contraste الْبَابُ مَفْتُوحٌ / الْبَابُ الْمَفْتُوحُ, quiz de 8 items, album « La chambre ».'),
    'R-001': ('fait', 'Lot 5 : séances disponibles annoncées, « consolidation, pas une couverture complète ».'),
    'R-002': ('fait', 'Saut automatique ; ouverture directe et arrivée d’une source essayées (T15).'),
    'R-003': ('fait', 'Lot 5 : exercices et quiz répartis à parts égales entre lecture et écriture.'),
    'R-004': ('fait', 'Lot 5 : une prise de parole guidée et un écrit, jugés par l’élève, annoncés hors score.'),
    'R-005': ('fait', 'Lot 1 : diagnostic partiel tant que le tome est incomplet, aucun certificat complet (T14). Banque indépendante : à faire.'),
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
