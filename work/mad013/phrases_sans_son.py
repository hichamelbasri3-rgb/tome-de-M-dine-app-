"""MAD-013 (décision du propriétaire du 17 décembre 2026) : un texte de plus d'un mot n'a plus de son.
Les exercices dont la consigne était un son de phrase deviennent des exercices de lecture (ou de traduction) :
- écoute + images (B-001 à B-005, quiz B-004) : la phrase est écrite (champ « ar »), forme « qcm », « Lisez la phrase… » ;
- quiz B-006 (deux phrases à choisir) : on choisit la phrase qui a le sens donné en français ;
- dictées de phrases (B-004, B-006) : traduction écrite (le français est donné, le modèle reste le même) ;
- consignes, conseils et libellés qui promettaient d'écouter une phrase : « lisez ».
Rien d'autre ne change (aucun mot arabe ajouté ni retiré). Rejouable : un second passage ne change rien.
usage : python3 -I work/mad013/phrases_sans_son.py"""
import json
import pathlib

S = pathlib.Path(__file__).resolve().parents[2] / 'app' / 'content' / 'fr' / 'seances'
LIRE_IMAGE = "Lisez la phrase, puis choisissez l'image qui correspond."
LIRE_DRAPEAU = 'Lisez la phrase, puis choisissez le drapeau qui correspond.'
LUE = 'Comprendre une phrase lue'


def lecture(bloc, consigne):
    """Bloc ou question d'écoute à images : la phrase entendue devient la phrase à lire."""
    for it in bloc.get('items', [bloc]):
        if 'audio' in it:
            it['ar'] = it.pop('audio')
            it['corrige'] = it['corrige'].replace('On entend ', 'On lit ')
    bloc['forme'], bloc['consigne'] = 'qcm', consigne


def remplacer(d, chemin, ancien, nouveau):
    """Texte français : remplacement exact, ou rien s'il est déjà fait."""
    *tete, cle = chemin
    o = d
    for k in tete:
        o = o[k]
    if o[cle] == nouveau:
        return
    assert o[cle] == ancien, (d['id'], chemin, o[cle])
    o[cle] = nouveau


def b001(d):
    remplacer(d, ['exercices', 0, 'consigne'], 'Un objet, une phrase : écoutez ou lisez le modèle, masquez-le, puis écrivez-le de mémoire et comparez.',
              'Un objet, une phrase : lisez le modèle, masquez-le, puis écrivez-le de mémoire et comparez.')
    remplacer(d, ['exercices', 0, 'items', 0, 'fr'], "On vous montre un stylo. Écoutez ou lisez, masquez, puis écrivez de mémoire : « C'est un stylo. »",
              "On vous montre un stylo. Lisez, masquez, puis écrivez de mémoire : « C'est un stylo. »")
    lecture(d['exercices'][4], LIRE_IMAGE)
    d['competences']['B001.ecoute'] = LUE
    remplacer(d, ['conseils', 'B001.ecoute'], "Écoutez d'abord le début du mot : la première syllabe suffit souvent à le reconnaître.",
              "Lisez d'abord le mot qui suit هَٰذَا : c'est lui qui change d'une phrase à l'autre.")


def b002(d):
    lecture(d['exercices'][3], LIRE_IMAGE)
    d['competences']['B002.ecoute'] = LUE
    remplacer(d, ['conseils', 'B002.ecoute'], "Écoutez d'abord le premier mot : مَنْ, مَا ou أَ annonce le type de question.",
              "Lisez d'abord le premier mot : مَنْ, مَا ou أَ annonce le type de question.")


def b003(d):
    lecture(d['exercices'][4], LIRE_IMAGE)
    d['competences']['B003.ecoute'] = LUE
    remplacer(d, ['conseils', 'B003.ecoute'], 'Écoutez le premier mot : ذَٰلِكَ (dhālika) commence par le son dh.',
              'Lisez le premier mot : ذَٰلِكَ (dhālika) montre ce qui est loin, هَٰذَا ce qui est proche.')


def b004(d):
    e = d['exercices'][7]
    remplacer(d, ['exercices', 7, 'consigne'], 'Dictée : écoutez, puis écrivez la phrase au clavier arabe (ou sur papier).',
              'Traduction : écrivez la phrase en arabe au clavier (ou sur papier), puis comparez.')
    it = e['items'][0]
    assert it['modele'] == 'أَنَا طَالِبٌ جَدِيدٌ.'
    it.pop('audio', None)
    it['fr'] = 'Je suis un nouvel étudiant.'
    remplacer(d, ['exercices', 8, 'consigne'], 'Écoutez ou lisez le modèle, puis écrivez (de mémoire, modèle masqué, ou en réponse) et comparez.',
              'Lisez le modèle, puis écrivez (de mémoire, modèle masqué, ou en réponse) et comparez.')
    remplacer(d, ['exercices', 8, 'items', 0, 'fr'], 'Écoutez ou lisez la réplique de Hasan, puis masquez-la et écrivez-la de mémoire.',
              'Lisez la réplique de Hasan, puis masquez-la et écrivez-la de mémoire.')
    lecture(d['quiz'][5], LIRE_DRAPEAU)
    remplacer(d, ['questions', 3, 'r'], "Non. Lisez d'abord pour saisir l'idée générale, écoutez, puis relisez : le sens des mots se précise à chaque lecture.",
              "Non. Lisez d'abord pour saisir l'idée générale, puis relisez : le sens des mots se précise à chaque lecture.")
    d['competences']['B004.ecoute'] = "Comprendre une phrase lue, l'écrire en arabe"
    remplacer(d, ['conseils', 'B004.ecoute'], "Écoutez le dernier mot : c'est souvent le pays ou le nom demandé.",
              "Lisez le dernier mot : c'est souvent le pays ou le nom demandé.")


def b005(d):
    remplacer(d, ['contenu', 0, 'fr'], "Séance d'expression : on apprend des phrases toutes faites pour parler avec quelqu'un. Écoutez le dialogue en suivant le texte, puis jouez les deux rôles par écrit.",
              "Séance d'expression : on apprend des phrases toutes faites pour parler avec quelqu'un. Lisez le dialogue, puis jouez les deux rôles par écrit.")
    lecture(d['exercices'][7], LIRE_DRAPEAU)
    remplacer(d, ['exercices', 8, 'consigne'], 'Échange guidé : écoutez ou lisez la question, préparez votre réponse avec les amorces, écrivez-la (au clavier ou sur papier), puis comparez avec le modèle.',
              'Échange guidé : lisez la question, préparez votre réponse avec les amorces, écrivez-la (au clavier ou sur papier), puis comparez avec le modèle.')
    remplacer(d, ['exemples_corriges', 0, 'items', 2, 'raisonnement', 2], 'Piège fréquent : répondre بِخَيْرٍ à toute question de début de conversation. Écoutez le premier mot : كَيْفَ ou مِنْ أَيْنَ.',
              'Piège fréquent : répondre بِخَيْرٍ à toute question de début de conversation. Regardez le premier mot : كَيْفَ ou مِنْ أَيْنَ.')
    remplacer(d, ['conseils', 'B005.salutations'], 'Écoutez le premier mot de la question : كَيْفَ (des nouvelles) ou مِنْ أَيْنَ (le pays).',
              'Regardez le premier mot de la question : كَيْفَ (des nouvelles) ou مِنْ أَيْنَ (le pays).')


def b006(d):
    it = d['exercices'][9]['items'][2]
    assert it['id'] == 'B-006.e9.3' and it['modele'] == 'الْمَسْجِدُ نَظِيفٌ.'
    it.pop('audio', None)
    it.pop('consigne', None)  # la consigne du bloc suffit : « Écrivez la phrase en arabe… »
    q = d['quiz'][4]
    assert q['id'] == 'B-006.q5'
    q.pop('audio', None)
    q['forme'], q['consigne'] = 'qcm', 'Choisissez la phrase qui veut dire « Le lait est chaud. »'


for sid, f in [('B-001', b001), ('B-002', b002), ('B-003', b003), ('B-004', b004), ('B-005', b005), ('B-006', b006)]:
    p = S / f'{sid}.json'
    d = json.loads(p.read_text(encoding='utf-8'))
    f(d)
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

# Contrôle : plus aucun son de phrase dans un exercice (le contenu reste juste, sans son).
for p in sorted(S.glob('*.json')):
    d = json.loads(p.read_text(encoding='utf-8'))
    for it in d.get('quiz', []) + [i for e in d.get('exercices', []) for i in e['items']]:
        assert ' ' not in it.get('audio', '').strip(), (p.stem, it.get('id'))
print('ok')
