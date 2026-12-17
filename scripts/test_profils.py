# V2 · lot 3, V13 : le contrôle par type de séance refuse une séance rendue volontairement non conforme.
# Lancer : python3 -I scripts/test_profils.py   (résultat attendu : « 0 échec »)
import copy, json, pathlib, sys
ICI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import build_contenu as B  # noqa: E402

SEANCES = ICI.parent / 'app/content/fr/seances'


def charger(sid):
    return json.loads((SEANCES / f'{sid}.json').read_text(encoding='utf8'))


def problemes(s):
    p = []
    B.controler_profil(s, s['id'], p)
    return p


def items(s):
    return [*s['quiz'], *[i for g in s['exercices'] for i in g['items']]]


def sans_forme(s, forme):
    s['exercices'] = [g for g in s['exercices'] if g['forme'] != forme]


def sans_transfert(s):
    for it in items(s): it.pop('transfert', None)


# (exemplaire conforme, nom de l'atteinte, atteinte, fragment attendu du message de refus)
CAS = [
    ('A-002', 'objectif retiré', lambda s: s.pop('objectif'), '« objectif » manquant'),
    ('A-002', 'synthèse retirée', lambda s: s.pop('retenir'), '« retenir » manquant'),
    ('A-002', 'vérifications retirées', lambda s: s.update(contenu=[b for b in s['contenu'] if b.get('t') != 'verif']), 'vérification'),
    ('A-002', 'compétence ôtée à un item', lambda s: s['quiz'][0].pop('comp'), 'sans compétence'),
    ('A-002', 'trois objectifs secondaires', lambda s: s.update(secondaires=['A002.breves', 'A002.ay', 'A002.ecoute']), 'au plus deux objectifs secondaires'),
    ('A-002', 'quiz de 7 questions', lambda s: s['quiz'].pop(), 'quiz de 7 questions'),
    ('A-002', 'copie ou dictée retirée', lambda s: sans_forme(s, 'libre'), 'exercices attendus'),
    ('A-015', 'bilan de 11 questions (exception : 12)', lambda s: s['quiz'].pop(), 'quiz de 11 questions, 12 attendues'),
    ('B-001', 'tri retiré (grammaire)', lambda s: sans_forme(s, 'tri'), 'exercices attendus pour ce type : tri'),
    ('B-001', 'rappel retiré (grammaire)', lambda s: s.pop('rappel'), 'rappel de 2 ou 3 questions'),
    ('B-001', 'transfert retiré', sans_transfert, 'tâche de transfert'),
    ('B-001', 'production sans liste retirée', lambda s: sans_forme(s, 'libre'), 'réponse personnelle sans liste'),
    ('B-001', 'compétence centrale absente du quiz', lambda s: [q.update(comp='B001.vocab') for q in s['quiz'] if q['comp'] == 'B001.reponse'], 'compétence centrale doit être mesurée'),
    ('B-001', 'une seule production au quiz', lambda s: s['quiz'][-1].update(forme='qcm'), '2 questions de production'),
    # MAD-013 : la dictée de phrase n'est plus exigée (plus de son pour une phrase) ; c'est le son d'une phrase qui est refusé.
    ('B-004', 'son de phrase remis (dictée)', lambda s: [g['items'][0].update(audio=g['items'][0]['modele']) for g in s['exercices'] if g['forme'] == 'libre'][:1], "son d'une phrase"),
    ('B-004', 'lecture rapide retirée (lecture)', lambda s: sans_forme(s, 'rapide'), 'rapide'),
    ('B-005', 'rédaction retirée (expression)', lambda s: sans_forme(s, 'redaction'), 'redaction'),
    ('B-005', 'oral retiré (expression)', lambda s: sans_forme(s, 'oral'), 'oral'),
    ('R-002', 'révision sans source', lambda s: s.pop('source'), 'source.modules'),
    ('R-002', 'révision avec un quiz propre', lambda s: s.update(quiz=[{'forme': 'qcm'}]), 'pas de « quiz » propre'),
]

echecs = 0
temoins = sorted({c[0] for c in CAS})
for sid in temoins:
    p = problemes(charger(sid))
    print('%s conforme : %s' % (sid, 'oui' if not p else 'NON ' + '; '.join(p)))
    echecs += bool(p)
for sid, nom, atteinte, attendu in CAS:
    s = copy.deepcopy(charger(sid))
    atteinte(s)
    p = problemes(s)
    ok = any(attendu in x for x in p)
    echecs += not ok
    print('%s %s · %s → %s' % ('ok ' if ok else 'ÉCHEC', sid, nom, next((x for x in p if attendu in x), 'aucun refus : ' + '; '.join(p) or 'aucun refus')))
print('\nExceptions et règles désactivées :')
for (sid, cle), (n, pourquoi) in B.EXCEPTIONS.items():
    print('- %s, %s = %d : %s' % (sid, cle, n, pourquoi))
for t, prof in B.PROFILS.items():
    if prof.get('note'): print('- profil %s : %s' % (t, prof['note']))
print('\n%d échec%s' % (echecs, 's' if echecs > 1 else ''))
sys.exit(1 if echecs else 0)
