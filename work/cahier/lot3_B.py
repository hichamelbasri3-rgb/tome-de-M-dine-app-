# V2 · lot 3 : séances B au profil de leur type (compétences fines, rappel, exercices exigés, transfert, variantes).
# - B-001 : démonstratif proche, question مَا, réponse nominale distingués ; écriture guidée ; transfert sur un mot d'une autre séance ;
# - B-002 : question fermée, rectification, choix مَنْ / مَا distingués ; rappel ; écriture ; variantes sur le choix مَنْ / مَا (V14) ;
# - B-003 : tri proche / éloigné dans d'autres situations ; rappel ; réponse libre avec un autre objet (transfert) ;
# - B-004 : idée générale, détail, interlocuteurs, vocabulaire séparés ; rappel ; transfert ;
# - B-005 : trois vérifications ; réponse orale guidée avec amorces, avant l'écrit ; deux objectifs secondaires ; transfert ;
# - B-006 : deux objectifs secondaires, étiquette des notions déjà vues, transfert.
# Mots arabes : déjà présents dans les séances, ou pris dans le relevé (القاهرة, مصر, باكستان : T1, expression). Rejouable.
import json, pathlib
DOSSIER = pathlib.Path(__file__).resolve().parents[2] / 'app/content/fr/seances'


def charger(sid):
    return json.loads((DOSSIER / f'{sid}.json').read_text(encoding='utf8'))


def ecrire(s):
    (DOSSIER / f"{s['id']}.json").write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf8')


def tous(s):
    return [*s['quiz'], *[i for g in s['exercices'] for i in g['items']], *[b for b in s['contenu'] if b.get('t') == 'verif']]


def comps(s, prefixe, table):
    par_id = {x['id']: x for x in tous(s)}
    for c, ids in table.items():
        for i in ids.split():
            par_id[f"{s['id']}.{i}"]['comp'] = f'{prefixe}.{c}'
    sans = [x['id'] for x in tous(s) if not x.get('comp')]
    assert not sans, (s['id'], 'sans compétence', sans)


def item(s, iid):
    return next(x for x in tous(s) if x['id'] == f"{s['id']}.{iid}")


def groupe(s, gid, g, avant=None):
    """Ajoute le groupe d'exercices g (identifiants <séance>.<gid>.n) avant le groupe dont le premier item est « avant »."""
    s['exercices'] = [x for x in s['exercices'] if not x['items'][0]['id'].startswith(f"{s['id']}.{gid}.")]
    for n, it in enumerate(g['items'], 1):
        it['id'] = f"{s['id']}.{gid}.{n}"
    k = next((i for i, x in enumerate(s['exercices']) if x['items'][0]['id'] == f"{s['id']}.{avant}"), len(s['exercices']))
    s['exercices'].insert(k, g)


def verif(s, apres, b):
    """Place la vérification b juste après le bloc dont le texte arabe ou français vaut « apres » (rejouable)."""
    s['contenu'] = [x for x in s['contenu'] if x.get('id') != b['id']]
    k = next(i for i, x in enumerate(s['contenu']) if apres in (x.get('ar'), x.get('fr')))
    s['contenu'].insert(k + 1, b)


# ---------- B-001 ----------
s = charger('B-001')
s['competence'] = 'B001.reponse'
s['competences'] = {
    "B001.reponse": "Répondre par une phrase nominale : هَٰذَا + nom (« c'est un… »)",
    "B001.question": "Demander « qu'est-ce que c'est ? » : مَا هَٰذَا؟",
    "B001.demonstratif": "Montrer une chose proche avec هَٰذَا, sans verbe « être »",
    "B001.tanwine": "Lire et écrire la terminaison -un",
    "B001.vocab": "Les noms d'objets de la séance",
    "B001.ecoute": "Comprendre à l'oreille",
    "B001.ancien": "Notions déjà vues (signes de l'alphabet)",
}
s['secondaires'] = ['B001.question', 'B001.demonstratif']
groupe(s, 'e9', {"forme": "ecrire", "consigne": "Regardez l'image, puis écrivez la réponse en touchant les lettres dans l'ordre.", "items": [
    {"img": "🛏️", "ar": "مَا هَٰذَا؟", "fr": "Répondez par une phrase complète.", "rep": "هَٰذَا سَرِيرٌ.",
     "corrige": "هَٰذَا سَرِيرٌ. : هَٰذَا, puis le nom avec sa terminaison -un, sans verbe « être »."},
    {"img": "👕", "ar": "مَا هَٰذَا؟", "fr": "Répondez par une phrase complète.", "rep": "هَٰذَا قَمِيصٌ.",
     "corrige": "هَٰذَا قَمِيصٌ. : la terminaison ـٌ s'écrit sur la dernière lettre du nom."}]}, avant='e8.1')
comps(s, 'B001', {
    'reponse': 'e0.1 e0.2 e0.4 e0.5 e7.2 e8.1 e9.1 e9.2 q1 q2 q3 q7',
    'question': 'v3 e7.1 e8.2 q5 q8', 'demonstratif': 'v1', 'tanwine': 'v2 e3.1 e3.2 e5.1 q6',
    'vocab': 'e1.1 e6.1 q4', 'ecoute': 'e2.1 e2.2 e2.3', 'ancien': 'e0.3 e0.6 e4.1'})
item(s, 'e8.2')['transfert'] = True  # نَجْمٌ : un mot de l'alphabet (A-013), pas de cette séance
ecrire(s)

# ---------- B-002 ----------
s = charger('B-002')
s['competence'] = 'B002.fermee'
s['competences'] = {
    "B002.fermee": "Poser une question fermée avec أَ et répondre نَعَمْ ou لَا",
    "B002.rectifier": "Corriger une désignation fausse : لَا، هَٰذَا…",
    "B002.choix": "Choisir مَنْ (personne) ou مَا (animal, chose)",
    "B002.wa": "Relier avec وَ « et »",
    "B002.vocab": "Les noms de personnes et d'animaux de la séance",
    "B002.ecoute": "Comprendre à l'oreille",
}
s['secondaires'] = ['B002.rectifier', 'B002.choix']
s['rappel'] = [
    {"forme": "qcm", "id": "B-002.r1", "consigne": "Rappel de la séance d'avant : comment demande-t-on « Qu'est-ce que c'est ? » ?",
     "choix": ["مَا هَٰذَا؟", "هَٰذَا مَا؟"], "rep": 0, "corrige": "مَا vient en premier : مَا هَٰذَا؟", "mot": "مَا"},
    {"forme": "qcm", "id": "B-002.r2", "consigne": "Rappel : comment se lit la fin de بَابٌ ?", "ar": "بَابٌ",
     "choix": ["-un : bābun", "-u : bābu", "-a : bāba"], "rep": 0, "corrige": "Le signe doublé ـٌ se lit -un : bābun, « une porte »."},
]
groupe(s, 'e8', {"forme": "ecrire", "consigne": "Écrivez en arabe : touchez les lettres dans l'ordre.", "items": [
    {"img": "👦", "fr": "Demandez qui c'est.", "rep": "مَنْ هَٰذَا؟",
     "corrige": "Un garçon est une personne : مَنْ هَٰذَا؟ (avec un ن, pas مَا)."},
    {"img": "🐈", "ar": "أَهَٰذَا قِطٌّ؟", "fr": "Répondez « oui ».", "rep": "نَعَمْ",
     "corrige": "نَعَمْ « oui » : ن, ع, م."}]}, avant='e7.1')
V = {'e1.1': ("👦", "Un garçon est une personne : مَنْ هَٰذَا؟"), 'e1.2': ("🐪", "Un chameau est un animal : مَا هَٰذَا؟"),
     'e1.3': ("🔑", "Une clé est une chose : مَا هَٰذَا؟"), 'e1.4': ("🧑‍🏫", "Un enseignant est une personne : مَنْ هَٰذَا؟")}
for iid, (img, corrige) in V.items():
    item(s, iid)['variante'] = {"img": img, "corrige": corrige}
item(s, 'e4.1')['variante'] = {"mots": ["مَا", "هَٰذَا", "؟", "—", "هَٰذَا", "وَلَدٌ", "."],
                               "corrige": "Un garçon est une personne : on demande مَنْ هَٰذَا؟"}
comps(s, 'B002', {
    'fermee': 'v1 e0.2 e5.1 e8.2 q3 q6', 'rectifier': 'v2 e0.1 e0.3 e0.4 e5.2 e7.2 q5',
    'choix': 'v3 e1.1 e1.2 e1.3 e1.4 e2.1 e4.1 e7.1 e8.1 q1 q2 q8', 'wa': 'e5.3',
    'vocab': 'e6.1 q4 q7', 'ecoute': 'e3.1 e3.2 e3.3'})
item(s, 'e7.2')['transfert'] = True  # rectification avec des noms de la séance d'avant (maison, mosquée)
ecrire(s)

# ---------- B-003 ----------
s = charger('B-003')
s['competence'] = 'B003.distance'
s['competences'] = {
    "B003.distance": "Choisir هَٰذَا (proche) ou ذَٰلِكَ (éloigné)",
    "B003.questions": "Poser مَا, مَنْ et أَ sur une chose éloignée",
    "B003.vocab": "Les mots de la séance",
    "B003.ecoute": "Comprendre à l'oreille",
}
s['secondaires'] = ['B003.questions']
s['rappel'] = [
    {"forme": "qcm", "id": "B-003.r1", "consigne": "Rappel de la séance d'avant : on montre un enseignant. Quelle question pose-t-on ?",
     "choix": ["مَنْ هَٰذَا؟", "مَا هَٰذَا؟"], "rep": 0, "corrige": "Pour une personne : مَنْ هَٰذَا؟", "mot": "مَنْ"},
    {"forme": "qcm", "id": "B-003.r2", "consigne": "Rappel : l'image montre un chameau. Que répond-on ?", "ar": "أَهَٰذَا حِصَانٌ؟", "img": "🐪",
     "choix": ["لَا، هَٰذَا جَمَلٌ.", "نَعَمْ، هَٰذَا جَمَلٌ.", "لَا، هَٰذَا حِصَانٌ."], "rep": 0,
     "corrige": "La désignation est fausse : لَا, puis la bonne réponse, هَٰذَا جَمَلٌ."},
]
groupe(s, 'e8', {"forme": "tri", "consigne": "Proche ou éloigné ? Rangez chaque situation sous le mot qui convient.", "items": [
    {"colonnes": ["هَٰذَا (proche)", "ذَٰلِكَ (éloigné)"],
     "elements": [["le stylo dans votre main", 0], ["l'étoile dans le ciel", 1], ["le lait dans votre verre", 0],
                  ["la mosquée au bout de la rue", 1], ["le livre ouvert devant vous", 0], ["l'homme de l'autre côté de la place", 1]],
     "corrige": "Ce qui est à portée de main : هَٰذَا. Ce qui est loin de vous : ذَٰلِكَ."}]}, avant='e1.1')
groupe(s, 'e9', {"forme": "libre", "consigne": "Un autre objet : écrivez la question et la réponse (sur papier ou à l'écran), puis comparez.", "items": [
    {"img": "🐪", "fr": "Un chameau est loin de vous. Demandez ce que c'est, puis répondez.",
     "modele": "مَا ذَٰلِكَ؟ — ذَٰلِكَ جَمَلٌ.", "transfert": True,
     "corrige": "Loin de vous : ذَٰلِكَ, dans la question comme dans la réponse. Un chameau est un animal : مَا."}]})
comps(s, 'B003', {
    'distance': 'v1 e0.1 e0.2 e0.3 e0.4 e1.1 e2.1 e5.2 e7.2 e8.1 e9.1 q1 q2',
    'questions': 'v2 e1.2 e1.3 e4.1 e5.1 e7.1 q5 q8', 'vocab': 'e6.1 q3 q4 q6 q7', 'ecoute': 'e3.1 e3.2'})
ecrire(s)

# ---------- B-004 ----------
s = charger('B-004')
s['competence'] = 'B004.detail'
s['competences'] = {
    "B004.detail": "Retrouver une information précise dans le texte, avant la traduction",
    "B004.global": "Comprendre l'idée générale",
    "B004.interlocuteurs": "Savoir qui parle et de qui l'on parle (أَنَا, أَنْتَ, هُوَ, اسْمِي, اسْمُكَ)",
    "B004.vocab": "Les mots de la séance",
    "B004.salut": "Saluer et répondre au salut",
    "B004.presenter": "Se présenter : nom et origine",
    "B004.ecoute": "Comprendre à l'oreille, écrire sous la dictée",
    "B004.lecture": "Lire à voix haute, d'une traite",
}
s['secondaires'] = ['B004.global', 'B004.interlocuteurs']
s['rappel'] = [
    {"forme": "completer", "id": "B-004.r1", "consigne": "Rappel de la séance d'avant : la mosquée est loin de vous. Complétez.",
     "ar": "___ مَسْجِدٌ.", "choix": ["ذَٰلِكَ", "هَٰذَا"], "rep": 0, "corrige": "Loin de vous : ذَٰلِكَ مَسْجِدٌ.", "mot": "ذَٰلِكَ"},
    {"forme": "qcm", "id": "B-004.r2", "consigne": "Rappel : que veut dire نَعَمْ ?", "ar": "نَعَمْ",
     "choix": ["oui", "non", "qui ?"], "rep": 0, "corrige": "نَعَمْ = oui ; لَا = non ; مَنْ = qui ?", "mot": "نَعَمْ"},
]
comps(s, 'B004', {
    'detail': 'v2 e2.1 e2.2 e2.3 e2.4 e2.5 e3.1 q3', 'global': 'v1 e1.1', 'interlocuteurs': 'e3.2 e3.3 q4',
    'vocab': 'e4.2 e5.1 q2 q5 q7', 'salut': 'e4.1 q1', 'presenter': 'e6.1 e6.2 e8.2 e9.1 e9.2 q8',
    'ecoute': 'e7.1 q6', 'lecture': 'e0.1 e8.1'})
item(s, 'e9.1').pop('transfert', None)
item(s, 'e9.2')['transfert'] = True  # changer de rôle : accueillir à son tour un nouvel étudiant, hors du dialogue lu
ecrire(s)

# ---------- B-005 ----------
s = charger('B-005')
s['secondaires'] = ['B005.nationalites', 'B005.capitales']  # B005.vocabulaire : étiquette de diagnostic
verif(s, "نَعَمْ. إِلَى اللِّقَاءِ يَا أَخِي.", {"t": "verif", "id": "B-005.v1", "comp": "B005.salutations", "forme": "qcm",
      "consigne": "Vérifiez : que veut dire cette question ?", "ar": "كَيْفَ حَالُكَ؟",
      "choix": ["Comment vas-tu ?", "D'où es-tu ?", "Quelle est ta langue ?"], "rep": 0,
      "corrige": "كَيْفَ حَالُكَ؟ : « Comment vas-tu ? ». On y répond بِخَيْرٍ « bien »."})
verif(s, "الصِّينُ فِي آسْيَا.", {"t": "verif", "id": "B-005.v2", "comp": "B005.capitales", "forme": "qcm",
      "consigne": "Vérifiez avec un autre pays : quelle phrase veut dire « Le Caire est la capitale de l'Égypte » ?",
      "choix": ["الْقَاهِرَةُ عَاصِمَةُ مِصْرَ.", "مِصْرُ عَاصِمَةُ الْقَاهِرَةِ.", "الْقَاهِرَةُ عَاصِمَةٌ مِصْرَ."], "rep": 0,
      "corrige": "La ville d'abord, puis عَاصِمَةُ (sans tanwine), puis le pays : الْقَاهِرَةُ عَاصِمَةُ مِصْرَ."})
verif(s, "أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ.", {"t": "verif", "id": "B-005.v3", "comp": "B005.nationalites", "forme": "completer",
      "consigne": "Vérifiez avec un autre pays : « Je suis du Pakistan. Je suis pakistanais. »",
      "ar": "أَنَا مِنْ بَاكِسْتَانَ. أَنَا ___.", "choix": ["بَاكِسْتَانِيٌّ", "بَاكِسْتَانُ", "هِنْدِيٌّ"], "rep": 0,
      "corrige": "Le nom du pays, puis ـِيٌّ : بَاكِسْتَانِيٌّ."})
for iid, c in {'e9.1': 'salutations', 'e9.2': 'nationalites', 'e10.1': 'nationalites'}.items():
    item(s, iid)['comp'] = 'B005.' + c
# Échange oral d'abord (ordres V2 : prioriser l'oral), avec des amorces ; rejouable sur papier si le micro est refusé.
oral = next(g for g in s['exercices'] if g['forme'] == 'oral')
s['exercices'].remove(oral)
s['exercices'].insert(next(i for i, g in enumerate(s['exercices']) if g['forme'] == 'libre'), oral)
oral['consigne'] = ("Échange oral guidé : écoutez la question, préparez votre réponse avec les amorces, dites-la en vous enregistrant, "
                    "puis comparez avec le modèle. Sans micro : écrivez votre réponse sur papier, puis comparez.")
item(s, 'e9.1')['debuts'] = ["بِخَيْرٍ …"]
item(s, 'e9.2')['debuts'] = ["أَنَا مِنْ …", "أَنَا …ـِيٌّ"]
item(s, 'e10.1')['transfert'] = True  # se présenter soi-même : son pays, sa nationalité
ecrire(s)

# ---------- B-006 ----------
s = charger('B-006')
s['competences']['B006.ancien'] = "Notions déjà vues (séances 17 et 18)"
s['secondaires'] = ['B006.article.tanwine', 'B006.wa']  # B006.vocabulaire, B006.ancien : étiquettes de diagnostic
comps(s, 'B006', {'ancien': 'e2.4 e3.1 e4.3'})
item(s, 'e9.1')['transfert'] = True  # décrire un objet de la séance 16 (la chaise) avec un adjectif nouveau
ecrire(s)
print('B-001 à B-006 : fait')
