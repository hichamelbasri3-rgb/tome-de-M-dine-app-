# Lot 3 du cahier : A-001 et B-005 passent à la structure pilote en 6 étapes (objectif, devinette, retenir, règles ; rappel pour B-005).
# Rejouable : chaque champ est posé tel quel. Lancer : python3 -I work/cahier/lot3_contenu.py
import json

def lire(sid):
    return json.load(open(f'app/content/fr/seances/{sid}.json', encoding='utf-8'))

def ecrire(sid, s):
    with open(f'app/content/fr/seances/{sid}.json', 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2); f.write('\n')

# ---- A-001 : première séance, pas de rappel (le cahier : « au premier lancement, commencer par l'objectif ») ----
s = lire('A-001')
s['objectif'] = [
    "dire dans quel sens s'écrit et se lit l'arabe",
    "reconnaître une lettre sous ses quatre formes : seule, au début, au milieu, à la fin",
    "dire si une lettre touche celle qui la précède, et choisir sa forme",
]
s['devinette'] = {
    'forme': 'qcm', 'id': 'A-001.d', 'comp': 'A001.formes',
    'consigne': "À votre avis, combien de formes peut prendre une même lettre arabe dans l'écriture ? Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.",
    'choix': ['quatre', 'une seule', 'deux'], 'rep': 0,
    'corrige': "Quatre : seule, au début, au milieu, à la fin d'un groupe de lettres. La leçon va vous les montrer.",
}
s['retenir'] = [
    "L'arabe s'écrit et se lit de droite à gauche.",
    "Une lettre a quatre formes : seule, au début, au milieu, à la fin. Ses points ne changent pas.",
    "ا د ذ ر ز و ne s'attachent pas à la lettre suivante : après elles, un nouveau groupe commence (بَابٌ : بَا + بٌ).",
]
s['regles'] = [
    {'q': "Quelles sont les six lettres qui ne s'attachent pas à la lettre suivante ?", 'r': "ا د ذ ر ز و"},
    {'q': "Dans بَابٌ, quelle est la forme du dernier ب ?", 'r': "Seule : il vient après ا, qui ne s'attache pas à la lettre suivante. Dans كَلْبٌ, au contraire, ب touche ل : forme de fin."},
]
ecrire('A-001', s)

# ---- B-005 : expression ----
s = lire('B-005')
s['rappel'] = [
    {'forme': 'qcm', 'id': 'B-005.r1', 'consigne': "Rappel de la séance d'avant : que veut dire مِنْ أَيْنَ أَنْتَ؟ ?",
     'choix': ["D'où es-tu ?", 'Où es-tu ?', 'Qui es-tu ?'], 'rep': 0, 'corrige': 'مِنْ أَيْنَ = d’où ; أَنْتَ = tu.', 'mot': 'مِنْ أَيْنَ'},
    {'forme': 'completer', 'id': 'B-005.r2', 'consigne': 'Rappel : complétez « Je suis du Japon. »', 'ar': '___ مِنَ الْيَابَانِ.',
     'choix': ['أَنَا', 'أَنْتَ', 'هُوَ'], 'rep': 0, 'corrige': '« je » = أَنَا.', 'mot': 'أَنَا'},
]
s['objectif'] = [
    "saluer quelqu'un, lui demander de ses nouvelles et répondre",
    "dire de quel pays on vient et sa nationalité",
    "dire qu'une ville est la capitale d'un pays",
    "tenir un court dialogue en jouant les deux rôles",
]
s['devinette'] = {
    'forme': 'qcm', 'id': 'B-005.d', 'comp': 'B005.salutations',
    'consigne': "On vous demande كَيْفَ حَالُكَ؟ « Comment vas-tu ? ». À votre avis, que répondez-vous ? Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.",
    'choix': ['بِخَيْرٍ', 'إِلَى اللِّقَاءِ', 'مَدِينَةٌ'], 'rep': 0,
    'corrige': 'بِخَيْرٍ « bien ». إِلَى اللِّقَاءِ veut dire « au revoir », et مَدِينَةٌ « une ville ».',
}
s['retenir'] = [
    'On salue avec السَّلَامُ عَلَيْكُمْ, on demande كَيْفَ حَالُكَ؟ et on répond بِخَيْرٍ، الْحَمْدُ لِلَّهِ.',
    'Nationalité : le nom du pays + ـِيٌّ, sans l’article : الْهِنْدُ → هِنْدِيٌّ ; فَرَنْسَا → فَرَنْسِيٌّ.',
    'Capitale : ville + عَاصِمَةُ + pays, sans verbe « être » : طُوكْيُو عَاصِمَةُ الْيَابَانِ.',
]
s['regles'] = [
    {'q': 'Comment dit-on « Je suis français » ?', 'r': 'أَنَا فَرَنْسِيٌّ. — le nom du pays + ـِيٌّ.'},
    {'q': 'Comment dit-on « Tokyo est la capitale du Japon » ?', 'r': 'طُوكْيُو عَاصِمَةُ الْيَابَانِ. — عَاصِمَةُ sans tanwine, puis le pays.'},
]
NOTE = "Dans ces dialogues, on s'adresse à un homme (أَنْتَ, كَيْفَ حَالُكَ؟, يَا أَخِي) et l'on parle de soi au masculin (فَرَنْسِيٌّ). Les formes pour s'adresser à une femme viendront plus tard : elles ne sont pas demandées ici."
if not any(b.get('fr') == NOTE for b in s['contenu']):
    i = next(k for k, b in enumerate(s['contenu']) if b.get('ar') == 'نَعَمْ. إِلَى اللِّقَاءِ يَا أَخِي.')
    s['contenu'].insert(i + 1, {'t': 'texte', 'fr': NOTE})
ecrire('B-005', s)
print('A-001 et B-005 : structure en 6 étapes')
