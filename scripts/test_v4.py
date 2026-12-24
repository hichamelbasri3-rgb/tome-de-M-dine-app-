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
    ('A-004', 'conseil (question semblable)', lambda s: s['conseils'].pop('A004.signe'), 'compétence sans conseil « pour une question semblable » : A004.signe'),
    ('B-006', 'correction (pourquoi)', lambda s: next(q for q in s['quiz'] if q['id'] == 'B-006.q1').update(corrige='جَدِيدٌ', explication='جَدِيدٌ'), 'correction sans explication (pourquoi) : B-006.q1'),
    ('A-004', 'MAD-009 (comparaison à un seul son)', lambda s: s['contenu'].append({'t': 'contraste', 'titre': 'x', 'fr': 'x', 'paires': [['حَ']]}), 'comparaison n°'),
    ('B-005', 'MAD-010 (parole)', lambda s: s['exercices'][8].update(consigne='Dites-la en vous enregistrant.'), 'invitation à parler interdite (MAD-010)'),
    ('A-003', 'MAD-010 (répétez)', lambda s: s['conseils'].update({'A003.nombres': 'Répétez à voix haute.'}), 'invitation à parler interdite (MAD-010)'),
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


def complet(sid, atteinte):
    """Contrôle complet (build_contenu.main) sur une copie temporaire du contenu où la séance sid est altérée."""
    with tempfile.TemporaryDirectory() as tmp:
        dest = pathlib.Path(tmp) / 'fr'
        shutil.copytree(B.CONTENU, dest)
        s = json.loads((dest / 'seances' / (sid + '.json')).read_text(encoding='utf8'))
        atteinte(s)
        (dest / 'seances' / (sid + '.json')).write_text(json.dumps(s, ensure_ascii=False), encoding='utf8')
        ancien, B.CONTENU, sortie = B.CONTENU, str(dest), io.StringIO()
        try:
            with contextlib.redirect_stdout(sortie):
                try: B.main()
                except SystemExit: pass
        finally:
            B.CONTENU = ancien
        return sortie.getvalue()


def quiz(s, iid):
    return next(q for q in s['quiz'] if q['id'] == iid)


def exo(s, iid):
    return next(it for e in s['exercices'] for it in e['items'] if it.get('id') == iid)


# G1b : trois niveaux de vocabulaire dans l'alphabet (mots de découverte montrés avec aide, jamais exigés)
G1B = [
    ('A-004', 'dictée d\'un mot de découverte', lambda s: quiz(s, 'A-004.q7').update(audio='جَمَلٌ', rep='جَمَلٌ'), 'A-004.q7 demande de déchiffrer un mot de découverte (rep) : جَمَلٌ'),
    ('A-004', 'choix entre mots de découverte', lambda s: exo(s, 'A-004.e1.3').update(choix=['مِفْتَاحٌ', 'مَسْجِدٌ', 'خُبْزٌ']), 'A-004.e1.3 demande de déchiffrer un mot de découverte (choix)'),
    ('A-004', 'mot de découverte sans traduction', lambda s: s.update(glossaire=[g for g in s['glossaire'] if g['ar'] != 'خُبْزٌ']), 'mot de découverte sans traduction (à mettre dans le glossaire) : خُبْزٌ'),
    ('A-004', 'lettres à ordonner d\'un mot de découverte', lambda s: exo(s, 'A-004.e4.1').update(mots=['ج', 'م', 'ل']), 'A-004.e4.1 demande de déchiffrer un mot de découverte (mots) : جمل'),
    ('A-002', 'carte sur un mot de découverte', lambda s: exo(s, 'A-002.e2.3').update(mot='سُوقٌ'), 'A-002.e2.3 demande de déchiffrer un mot de découverte (mot) : سُوقٌ'),
]
for sid, ctrl, atteinte, attendu in G1B:
    sortie = complet(sid, atteinte)
    ok = attendu in sortie
    echecs += not ok
    print('%s %s · G1b (%s, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', sid, ctrl, next((l.strip() for l in sortie.splitlines() if 'G1b' in l), 'aucun refus')))
# G2 : dialogues de B-005 (pratique après chaque dialogue, réplique à compléter, autre situation, réponse personnelle)
def sans_pratique(s):
    i = next(k for k, b in enumerate(s['contenu']) if b.get('t') == 'pratique')
    del s['contenu'][i]


def oral(s, iid):
    return next(it for e in s['exercices'] if e['forme'] == 'oral' for it in e['items'] if it['id'] == iid)


G2 = [
    ('dialogue sans pratique', sans_pratique, 'B-005 (G2) : dialogue (Rachid / Anas) sans pratique juste après'),
    ('pas de réplique à compléter', lambda s: [it.pop('replique', None) for e in s['exercices'] for it in e['items']], 'aucune réplique de dialogue à compléter'),
    ('pas d\'autre situation', lambda s: [it.pop('situation', None) for e in s['exercices'] for it in e['items']], 'aucun jeu de rôle dans une autre situation'),
    ('réponse personnelle avec amorces', lambda s: oral(s, 'B-005.e9.5').update(debuts=['أَنَا مِنْ …']), 'aucune réponse personnelle sans modèle visible'),
]
for ctrl, atteinte, attendu in G2:
    sortie = complet('B-005', atteinte)
    ok = attendu in sortie
    echecs += not ok
    print('%s B-005 · G2 (%s, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', ctrl, next((l.strip() for l in sortie.splitlines() if 'G2' in l), 'aucun refus')))
# G3 : les séances généralisées ont les mêmes exigences que les pilotes (V4 et découverte)
G3 = [
    ('A-003', 'sans exemples corrigés', lambda s: s.pop('exemples_corriges'), 'A-003 (V4) : leçon pilote sans exemples corrigés (P01)'),
    ('A-006', 'sans aides', lambda s: s.pop('aides'), 'A-006 (V4) : leçon pilote sans aides'),
    ('A-007', 'correction sans pourquoi', lambda s: quiz(s, 'A-007.q4').update(corrige='عَشَرَةٌ'), 'A-007 (V4) : correction sans explication (pourquoi) : A-007.q4'),
    ('A-005', 'dictée d\'un mot de découverte', lambda s: quiz(s, 'A-005.q8').update(audio='دَفْتَرٌ', rep='دَفْتَرٌ'), 'A-005.q8 demande de déchiffrer un mot de découverte (rep) : دَفْتَرٌ'),
]
for sid, ctrl, atteinte, attendu in G3:
    sortie = complet(sid, atteinte)
    ok = attendu in sortie
    echecs += not ok
    print('%s %s · G3 (%s, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', sid, ctrl, next((l.strip() for l in sortie.splitlines() if l.strip().startswith(sid)), 'aucun refus')))
# G4 : B-002 à B-005 (grammaire, lecture, expression) ont les mêmes exigences V4, P03 et P13 compris
G4 = [
    ('B-003', 'sans schéma d\'album', lambda s: s['album'].pop('schema'), 'B-003 (V4) : fiche d\'album sans schéma à reconstruire (5I)'),
    ('B-004', '« À vous de jouer » avec un mot jamais montré', lambda s: s['a_toi'].update(modele='عَلِيٌّ مِنْ مِصْرَ.'), 'B-004 (V4, P03) : mot jamais montré avant cette séance : مِصْرَ'),
    ('B-002', 'mot d\'album jamais montré', lambda s: s['album'].update(ar=s['album']['ar'].replace('تَاجِرٌ', 'نَجَّارٌ')), 'B-002 (V4, P13) : mot d\'album jamais montré : نَجَّارٌ'),
    ('B-005', 'compétence sans conseil', lambda s: s['conseils'].pop('B005.capitales'), 'B-005 (V4) : compétence sans conseil « pour une question semblable » : B005.capitales'),
]
for sid, ctrl, atteinte, attendu in G4:
    sortie = complet(sid, atteinte)
    ok = attendu in sortie
    echecs += not ok
    print('%s %s · G4 (%s, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', sid, ctrl, next((l.strip() for l in sortie.splitlines() if l.strip().startswith(sid)), 'aucun refus')))
# MAD-001 F6 : seul compte ce qui vient avant à l'écran (quiz et album viennent après les exemples ; le quiz après l'album).
MOT = 'مُسْتَشْفًى'  # mot du relevé (T2), jamais montré jusqu'à B-006
def ajoute(s, *ou):
    if 'exemple' in ou: s['exemples_corriges'][0]['items'][0]['ar'] += ' ' + MOT
    if 'quiz' in ou: s['quiz'][0]['corrige'] = s['quiz'][0].get('corrige', '') + ' ' + MOT
    if 'album' in ou: s['album']['ar'] = s['album']['ar'].replace('\n', ' ' + MOT + '\n', 1)
    if 'exercice' in ou: s['exercices'][0]['items'][0]['corrige'] = s['exercices'][0]['items'][0].get('corrige', '') + ' ' + MOT
    if 'a_toi' in ou: s['a_toi']['correction'] += ' ' + MOT
F6 = [
    ('exemple et quiz', ('exemple', 'quiz'), 'B-006 (V4, P03) : mot jamais montré avant cette séance : ' + MOT),
    ('album et quiz', ('album', 'quiz'), "B-006 (V4, P13) : mot d'album jamais montré : " + MOT),
]
for quoi, ou, attendu in F6:
    sortie = complet('B-006', lambda s: ajoute(s, *ou))
    ok = attendu in sortie
    echecs += not ok
    print('%s B-006 · F6 (%s : le quiz vient après, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', quoi, next((l.strip() for l in sortie.splitlines() if MOT in l), 'aucun refus')))
sortie = complet('B-006', lambda s: ajoute(s, 'exercice', 'a_toi'))
ok = MOT not in sortie
echecs += not ok
print('%s B-006 · F6 (mot vu en exercice puis dans « À vous de jouer » : admis, l\'exercice vient avant) → %s' % ('ok ' if ok else 'ÉCHEC', 'aucun refus' if ok else next(l.strip() for l in sortie.splitlines() if MOT in l)))
# MAD-001 F3 : la phrase inédite d'un pilote fait produire ; des morceaux à assembler doivent former un mot du relevé.
F3 = [
    ('A-002', 'phrase inédite redevenue un choix', lambda s: s['a_toi'].update(inedite={**s['a_toi']['inedite'], 'forme': 'qcm', 'choix': ['ū', 'ī'], 'rep': 0}), 'A-002 (V4) : a_toi.inedite : production attendue'),
    ('A-001', 'morceaux qui ne forment pas un mot', lambda s: s['a_toi']['inedite'].update(mots=['كِتَا', 'رٌ'], pieges=['كِتَ', 'ارٌ']), 'A-001 : mot à assembler inconnu du relevé'),
]
for sid, ctrl, atteinte, attendu in F3:
    sortie = complet(sid, atteinte)
    ok = attendu in sortie
    echecs += not ok
    print('%s %s · F3 (%s, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', sid, ctrl, next((l.strip() for l in sortie.splitlines() if l.strip().startswith(sid)), 'aucun refus')))
# MAD-014 (4.1) : une chadda sans voyelle est refusée (hors relevé du livre et signe seul « ـّ »).
sortie = complet('A-015', lambda s: s['contenu'].append({'t': 'texte', 'ar': 'إِلّا'}))
ok = 'chadda sans voyelle dans إِلّا' in sortie
echecs += not ok
print('%s A-015 · 4.1 (chadda sans voyelle, contrôle complet sur copie) → %s' % ('ok ' if ok else 'ÉCHEC', next((l.strip() for l in sortie.splitlines() if 'chadda' in l), 'aucun refus')))
# MAD-015 (P-09) : variantes d'ordre = autres ordres des mêmes mots ; une variante faite d'autres mots est refusée.
def ordre_variante(v):
    def f(s):
        it = next(e for e in s['exercices'] if e['forme'] == 'ordre')['items'][0]
        it['variantes'] = [v(it['mots'])]
    return f
bonne = complet('B-001', ordre_variante(lambda m: m[::-1]))
mauvaise = complet('B-001', ordre_variante(lambda m: m[:-1] + ['قَلَمٌ']))
ok = "variantes d'ordre invalides" not in bonne and "variantes d'ordre invalides" in mauvaise
echecs += not ok
print('%s B-001 · P-09 (variante d\'ordre : mêmes mots admis, autres mots refusés) → %s' % ('ok ' if ok else 'ÉCHEC', 'conforme' if ok else 'contrôle absent'))
# MAD-016 : la première leçon porte sur ب ; tout mot arabe qu'elle montre contient ب (le propriétaire y avait trouvé des mots sans ب).
import re
texte = json.dumps({k: v for k, v in charger('A-001').items() if k != 'titre_ar'}, ensure_ascii=False)
sans = {m for m in re.findall('[\u0621-\u0652]+', texte) if len(re.sub('[\u064b-\u0652\u0640]', '', m)) >= 3 and 'ب' not in m and m != 'كِتَا'}
echecs += bool(sans)
print('%s A-001 · MAD-016 (chaque mot contient ب) → %s' % ('ÉCHEC' if sans else 'ok ', ' '.join(sans) or 'conforme'))
# Admis : choix qui ne diffèrent que par la lettre ciblée (حَالٌ / خَالٌ), copie d'un modèle affiché, lettres nommées dans la consigne
sortie = complet('A-004', lambda s: None)
# Seuls refus admis : les 2 sons ة/ى à enregistrer (revérification du 24 décembre 2026), nommés par la couverture.
problemes = [l.strip() for l in sortie.splitlines() if l.strip().startswith('sons : cible sans fichier son')]
ok = 'G1b' not in sortie and len(problemes) == 2 and all(('مَرْبُوطَة' in l or 'مَقْصُورَة' in l) for l in problemes)
echecs += not ok
print('%s A-004 · G1b (choix ne différant que par la lettre ciblée admis) → %s' % ('ok ' if ok else 'ÉCHEC', 'aucun refus' if ok else sortie[-300:]))
print('\n%d échec%s' % (echecs, 's' if echecs > 1 else ''))
sys.exit(1 if echecs else 0)
