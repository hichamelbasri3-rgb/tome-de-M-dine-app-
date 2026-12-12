# V4 · lot 6 : défauts provoqués sur des copies des pilotes ; le contrôle doit les refuser.
# Lancer : python3 -I scripts/test_v4.py   (résultat attendu : « 0 échec »)
# Les séances du dépôt ne sont jamais modifiées : atteintes en mémoire, ou sur une copie temporaire du contenu (P03).
import contextlib, copy, io, json, pathlib, shutil, sys, tempfile
ICI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import build_contenu as B  # noqa: E402

SEANCES = ICI.parent / 'app/content/fr/seances'
IDS = {p.stem for p in SEANCES.glob('*.json')}


def charger(sid):
    return json.loads((SEANCES / f'{sid}.json').read_text(encoding='utf8'))


def problemes(s):
    p = []
    B.controler_v4(s, s['id'], p, IDS)
    return p


def ex(s, n=0):
    return s['exemples_corriges'][n]['items']


# (pilote, contrôle, atteinte, fragment attendu du message de refus)
CAS = [
    ('B-006', 'P01', lambda s: ex(s).pop(), '3 au minimum (P01)'),
    ('A-002', 'P01', lambda s: s.pop('exemples_corriges'), 'sans exemples corrigés (P01)'),
    ('B-001', 'P02', lambda s: ex(s)[0].update(raisonnement=['Voilà la réponse.']), 'raisonnement en 2 étapes'),
    ('A-004', 'P02', lambda s: ex(s)[1].update(raisonnement=['ok', 'oui']), 'raisonnement en 2 étapes'),
    ('B-001', 'P09 (contraste montré)', lambda s: [x.pop('contraste', None) for x in ex(s) if x['sorte'] == 'contraste'], 'un contraste montre la forme comparée'),
    ('A-001', 'P01 (trois sortes)', lambda s: ex(s)[2].update(sorte='direct'), 'une variation et un contraste'),
    ('B-006', 'P06', lambda s: s.pop('a_toi'), 'production autonome, P06'),
    ('B-006', 'P05 (indice)', lambda s: s['a_toi'].pop('indice'), 'indice manquant'),
    ('B-001', 'P02 (correction expliquée)', lambda s: s['a_toi'].pop('correction'), 'correction manquant'),
    ('B-001', 'P14', lambda s: s['a_toi']['inedite'].update(modele=s['a_toi']['modele']), 'doit différer de la première (transfert, P14)'),
    ('A-002', '5H (une aide par partie)', lambda s: s['aides'].pop(), 'une aide par partie'),
    ('B-006', '5H (cinq aides)', lambda s: s['aides'][0].pop('erreur'), 'les cinq aides attendues'),
    ('B-006', '5H (prérequis)', lambda s: s['aides'][0]['prerequis'].update(seance='Z-999'), 'séance du prérequis introuvable'),
    ('A-001', '5I (schéma)', lambda s: s['album'].pop('schema'), 'sans schéma à reconstruire'),
    ('B-001', '5I (trous)', lambda s: s['album']['schema'].update(trous=[[9, 0], [0, 0]]), 'schéma d\'album invalide'),
]


def p03():
    """P03 : un mot jamais montré avant B-006 glissé dans un exemple corrigé est refusé par le contrôle complet."""
    with tempfile.TemporaryDirectory() as tmp:
        dest = pathlib.Path(tmp) / 'fr'
        shutil.copytree(B.CONTENU, dest)
        s = json.loads((dest / 'seances/B-006.json').read_text(encoding='utf8'))
        s['exemples_corriges'][0]['items'][0]['ar'] += ' مُسْتَشْفًى'  # mot du relevé (T2), jamais montré avant B-006
        s['album']['ar'] = s['album']['ar'].replace('\n', ' مِلْعَقَةٌ\n', 1)  # P13 : mot du relevé (T2) absent de la séance et des précédentes
        (dest / 'seances/B-006.json').write_text(json.dumps(s, ensure_ascii=False), encoding='utf8')
        ancien, B.CONTENU, sortie = B.CONTENU, str(dest), io.StringIO()
        try:
            with contextlib.redirect_stdout(sortie):
                try: B.main()
                except SystemExit: pass
        finally:
            B.CONTENU = ancien
        return sortie.getvalue()


echecs = 0
for sid in sorted({c[0] for c in CAS}):
    p = problemes(charger(sid))
    print('%s conforme : %s' % (sid, 'oui' if not p else 'NON ' + '; '.join(p)))
    echecs += bool(p)
for sid, ctrl, atteinte, attendu in CAS:
    s = copy.deepcopy(charger(sid))
    atteinte(s)
    p = problemes(s)
    ok = any(attendu in x for x in p)
    echecs += not ok
    print('%s %s · %s → %s' % ('ok ' if ok else 'ÉCHEC', sid, ctrl, next((x for x in p if attendu in x), 'aucun refus : ' + ('; '.join(p) or 'rien'))))
sortie = p03()
ok = 'P03) : mot jamais montré avant cette séance : مُسْتَشْفًى' in sortie
echecs += not ok
print('%s B-006 · P03 (mot non enseigné, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', next((l.strip() for l in sortie.splitlines() if 'P03' in l), 'aucun refus')))
ok = 'P13) : mot d\'album jamais montré : مِلْعَقَةٌ' in sortie
echecs += not ok
print('%s B-006 · P13 (album hors acquis, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', next((l.strip() for l in sortie.splitlines() if 'P13' in l), 'aucun refus')))
print('\n%d échec%s' % (echecs, 's' if echecs > 1 else ''))
sys.exit(1 if echecs else 0)
