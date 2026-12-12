"""G4 : format V4 pour B-002 à B-005 (point 3 de l'utilisateur, étape 4). Rejouable.
Contenu propre au type de chaque leçon : grammaire (B-002, B-003), lecture (B-004), expression (B-005).
Tous les mots arabes sont déjà montrés dans la séance ou avant (P03, P13)."""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from g3_outils import aide, appliquer, ex, qcm  # noqa: E402

L = {}

# ------------------------------------------------------------------ B-002 : أَ, نَعَمْ / لَا, مَنْ
L["B-002"] = {
    "exemples_corriges": [
        {"notion": "Question fermée avec أَ, réponse نَعَمْ ou لَا", "comp": "B002.fermee", "items": [
            ex("B-002", 1, "direct", "Un stylo est devant vous. Demandez si c'est un stylo, puis répondez oui.",
               "أَهَٰذَا قَلَمٌ؟ — نَعَمْ، هَٰذَا قَلَمٌ.", "Est-ce un stylo ? — Oui, c'est un stylo.", [
                "On part de la phrase connue : هَٰذَا قَلَمٌ.",
                "On colle أَ devant هَٰذَا : la phrase devient une question, sans changer d'ordre.",
                "La réponse commence par نَعَمْ, puis reprend la phrase entière."]),
            ex("B-002", 2, "variation", "On demande si c'est une porte, mais c'est une maison. Répondez.",
               "أَهَٰذَا بَابٌ؟ — لَا، هَٰذَا بَيْتٌ.", "Est-ce une porte ? — Non, c'est une maison.", [
                "La question garde la même forme : أَ + هَٰذَا + nom.",
                "La désignation est fausse : on commence par لَا « non ».",
                "Après la virgule, on donne le bon nom : هَٰذَا بَيْتٌ."]),
            ex("B-002", 3, "contraste", "Comparez ces deux phrases : laquelle pose une question ?",
               "أَهَٰذَا كَلْبٌ؟", "Est-ce un chien ?", [
                "Les deux phrases ont les mêmes mots : هَٰذَا et كَلْبٌ.",
                "Seule la question porte أَ au début, et le point d'interrogation retourné ؟.",
                "Piège fréquent : chercher un autre ordre des mots. L'ordre ne change pas ; seul أَ s'ajoute."],
               ("هَٰذَا كَلْبٌ.", "C'est un chien. (affirmation : pas de أَ)")),
        ]},
        {"notion": "مَنْ pour une personne, مَا pour un animal ou une chose", "comp": "B002.choix", "items": [
            ex("B-002", 4, "direct", "On vous montre un enseignant. Demandez qui c'est, puis répondez.",
               "مَنْ هَٰذَا؟ — هَٰذَا مُدَرِّسٌ.", "Qui est-ce ? — C'est un enseignant.", [
                "Un enseignant est une personne : on demande avec مَنْ « qui ? ».",
                "La réponse reprend هَٰذَا et donne le nom de la personne.",
                "مَنْ disparaît dans la réponse : il ne sert qu'à demander."]),
            ex("B-002", 5, "variation", "Même question devant un commerçant.",
               "مَنْ هَٰذَا؟ — هَٰذَا تَاجِرٌ.", "Qui est-ce ? — C'est un commerçant.", [
                "C'est encore une personne : la question reste مَنْ هَٰذَا؟.",
                "Seul le nom de la réponse change : تَاجِرٌ « un commerçant ».",
                "Même structure, un seul mot remplacé."]),
            ex("B-002", 6, "contraste", "On vous montre un cheval. Faut-il مَنْ ou مَا ?",
               "مَا هَٰذَا؟ — هَٰذَا حِصَانٌ.", "Qu'est-ce que c'est ? — C'est un cheval.", [
                "Un cheval est un animal, pas une personne.",
                "Pour un animal comme pour une chose, on demande avec مَا.",
                "Piège fréquent : employer مَنْ pour un animal, parce qu'il est vivant. مَنْ est réservé aux personnes."],
               ("مَنْ هَٰذَا؟ — هَٰذَا رَجُلٌ.", "Qui est-ce ? — C'est un homme. (une personne : مَنْ)")),
        ]},
    ],
    "a_toi": {
        "id": "B-002.t1", "forme": "libre", "comp": "B002.rectifier", "mode": "lettres",
        "consigne": "À vous : on vous montre un chameau et l'on vous demande أَهَٰذَا حِصَانٌ؟. Répondez en arabe, en corrigeant.",
        "fr": "Non, c'est un chameau.", "modele": "لَا، هَٰذَا جَمَلٌ.",
        "indice": "Commencez par le mot « non », puis nommez l'animal : il commence par ج.",
        "rappel": "Désignation fausse : لَا, une virgule, puis هَٰذَا + le bon nom.",
        "correction": "لَا، هَٰذَا جَمَلٌ. : لَا refuse « cheval », puis هَٰذَا جَمَلٌ donne le bon nom. Ne répétez pas حِصَانٌ après لَا.",
        "inedite": {
            "id": "B-002.t2", "forme": "libre", "comp": "B002.fermee", "mode": "lettres",
            "consigne": "À votre tour de demander : un chat est devant vous. Demandez en arabe si c'est un chat.",
            "fr": "Est-ce un chat ?", "modele": "أَهَٰذَا قِطٌّ؟",
            "correction": "أَهَٰذَا قِطٌّ؟ : أَ collé devant هَٰذَا, puis le nom, et le point d'interrogation retourné."},
    },
    "aides": [
        aide(1, "أَ : poser une question fermée",
             "Pour demander « est-ce que… ? », on colle أَ devant la phrase. Rien d'autre ne change.",
             ("أَهَٰذَا بَيْتٌ؟", "Est-ce une maison ?", "هَٰذَا بَيْتٌ. devient une question avec أَ devant."),
             "En français, on ajoute « est-ce que » ou l'on change le ton. En arabe, une seule lettre suffit : أَ.",
             "Confusion fréquente : séparer أَ du mot. Il s'écrit collé : أَهَٰذَا.",
             "هَٰذَا + nom : « c'est un… ».", "B-001"),
        aide(2, "نَعَمْ ou لَا, puis la bonne désignation",
             "On répond نَعَمْ (oui) ou لَا (non). Si c'est non, on donne ensuite le bon nom avec هَٰذَا.",
             ("أَهَٰذَا كَلْبٌ؟ — لَا، هَٰذَا قِطٌّ.", "Est-ce un chien ? — Non, c'est un chat.", "لَا refuse ; la suite corrige."),
             "نَعَمْ confirme la phrase de la question ; لَا la remplace par une autre.",
             "Confusion fréquente : dire لَا puis répéter le mot faux (لَا، هَٰذَا كَلْبٌ). Après لَا vient le bon nom.",
             "أَ pour la question fermée (partie 1 de cette séance)."),
        aide(3, "مَنْ ou مَا",
             "مَنْ demande « qui ? » pour une personne. مَا demande « quoi ? » pour un animal ou une chose.",
             ("مَنْ هَٰذَا؟ — هَٰذَا طَبِيبٌ.", "Qui est-ce ? — C'est un médecin.", "Un médecin est une personne : مَنْ."),
             "Comme en français « qui ? » et « qu'est-ce que ? », mais un animal se demande avec مَا.",
             "Confusion fréquente : مَنْ pour un animal. Demandez-vous : est-ce une personne ?",
             "مَا هَٰذَا؟ « qu'est-ce que c'est ? ».", "B-001"),
    ],
    "album": {
        "titre": "Qui est-ce ?", "dessin": "classe",
        "ar": "مَنْ هَٰذَا؟\nهَٰذَا مُدَرِّسٌ.\n\nأَهَٰذَا طَالِبٌ؟\nنَعَمْ، هَٰذَا طَالِبٌ.\n\nأَهَٰذَا طَبِيبٌ؟\nلَا، هَٰذَا تَاجِرٌ.",
        "fr": "Qui est-ce ?\nC'est un enseignant.\n\nEst-ce un étudiant ?\nOui, c'est un étudiant.\n\nEst-ce un médecin ?\nNon, c'est un commerçant.",
        "regle": "مَنْ هَٰذَا؟ = « Qui est-ce ? » (une personne)\nأَ + phrase = « est-ce… ? »\nOui : نَعَمْ ; non : لَا, puis la bonne réponse",
        "questions": [
            qcm("Question globale : de quoi parle ce texte ?",
                ["on demande qui sont des personnes", "on compte des animaux", "on décrit une maison"],
                "Chaque groupe pose une question sur une personne : مَنْ هَٰذَا؟ ou أَهَٰذَا…؟."),
            qcm("Détail : qui est la dernière personne ?", ["un commerçant", "un médecin", "un étudiant"],
                "On demande « un médecin ? », la réponse corrige : لَا، هَٰذَا تَاجِرٌ. « Non, c'est un commerçant. »"),
            qcm("Réutilisation, avec une autre personne : on vous montre un homme et l'on demande مَنْ هَٰذَا؟. Que répondez-vous ?",
                ["هَٰذَا رَجُلٌ.", "مَنْ رَجُلٌ.", "نَعَمْ، رَجُلٌ."],
                "On répond avec هَٰذَا + le nom : هَٰذَا رَجُلٌ. مَنْ ne sert qu'à demander, et نَعَمْ répond à une question fermée."),
        ],
        "schema": {"titre": "Demander et répondre", "branches": [
            {"titre": "Question fermée", "items": ["أَ + phrase", "أَهَٰذَا طَالِبٌ؟"]},
            {"titre": "Réponse", "items": ["نَعَمْ", "لَا، هَٰذَا…"]},
            {"titre": "Qui ou quoi ?", "items": ["مَنْ : une personne", "مَا : un animal, une chose"]}],
            "trous": [[0, 0], [1, 1], [2, 0]]},
    },
    "conseils": {
        "B002.fermee": "Pour une question fermée, collez أَ devant la phrase, sans changer l'ordre des mots.",
        "B002.rectifier": "Après لَا, donnez le bon nom avec هَٰذَا ; ne répétez pas le mot refusé.",
        "B002.choix": "Demandez-vous d'abord : est-ce une personne ? Oui : مَنْ ; non : مَا.",
        "B002.wa": "وَ « et » s'écrit collé au mot suivant : وَهَٰذَا.",
        "B002.vocab": "Dites chaque mot à voix haute avec son image avant de répondre.",
        "B002.ecoute": "Écoutez d'abord le premier mot : مَنْ, مَا ou أَ annonce le type de question.",
    },
    "glossaire": [],
    "items": {},
    "corriges": {
        "B-002.v3": "Un étudiant est une personne : on demande مَنْ هَٰذَا؟. مَا servirait pour un animal ou une chose.",
        "B-002.e5.1": "أَهَٰذَا دِيكٌ؟ : أَ (déjà collé à هَٰذَا) ouvre la question, le nom suit, ؟ ferme la phrase.",
        "B-002.e5.2": "لَا، هَٰذَا تَاجِرٌ. : d'abord لَا, puis la virgule, puis la bonne désignation avec هَٰذَا.",
        "B-002.e5.3": "هَٰذَا رَجُلٌ وَهَٰذَا وَلَدٌ. : deux phrases reliées par وَ, collé au second هَٰذَا.",
        "B-002.e8.2": "La question أَهَٰذَا قِطٌّ؟ attend oui ou non ; oui se dit نَعَمْ : ن, ع, م, avec un soukoun final.",
        "B-002.q7": "كَلْبٌ (kalbun) s'écrit ك, ل, ب ; la fin -un est le tanwine, posé sur ب. Un son, une lettre.",
        "B-002.q8": "مَنْ هَٰذَا؟ هَٰذَا طَالِبٌ. : la question commence par مَنْ ; la réponse reprend هَٰذَا et nomme la personne.",
    },
}

# ------------------------------------------------------------------ B-003 : ذَٰلِكَ
L["B-003"] = {
    "exemples_corriges": [
        {"notion": "هَٰذَا (proche) ou ذَٰلِكَ (éloigné)", "comp": "B003.distance", "items": [
            ex("B-003", 1, "direct", "Une mosquée est au loin. Comment dire « C'est une mosquée » ?",
               "ذَٰلِكَ مَسْجِدٌ.", "C'est une mosquée (là-bas).", [
                "La mosquée est loin de vous : on prend ذَٰلِكَ « cela ».",
                "On ajoute le nom avec sa fin -un : مَسْجِدٌ.",
                "Comme avec هَٰذَا, pas de verbe « être »."]),
            ex("B-003", 2, "variation", "Le soir, une étoile brille au-dessus de vous. Qu'est-ce qui change ?",
               "ذَٰلِكَ نَجْمٌ.", "C'est une étoile (là-bas).", [
                "L'étoile est loin : ذَٰلِكَ reste.",
                "Seul le nom change : مَسْجِدٌ devient نَجْمٌ.",
                "Même structure : ذَٰلِكَ + nom indéfini."]),
            ex("B-003", 3, "contraste", "La même clé, d'abord dans votre main, puis sur la table du fond.",
               "ذَٰلِكَ مِفْتَاحٌ.", "C'est une clé (là-bas).", [
                "Le nom ne change pas : مِفْتَاحٌ dans les deux phrases.",
                "Seule la distance change le premier mot : هَٰذَا près de soi, ذَٰلِكَ loin.",
                "Piège fréquent : choisir d'après l'objet. On choisit d'après sa place par rapport à soi."],
               ("هَٰذَا مِفْتَاحٌ.", "C'est une clé. (dans ma main : هَٰذَا)")),
        ]},
        {"notion": "Les questions مَا, مَنْ et أَ avec ذَٰلِكَ", "comp": "B003.questions", "items": [
            ex("B-003", 4, "direct", "Une maison est au loin. Demandez ce que c'est, puis répondez.",
               "مَا ذَٰلِكَ؟ — ذَٰلِكَ بَيْتٌ.", "Qu'est-ce que c'est, là-bas ? — C'est une maison.", [
                "Une chose éloignée : مَا pour demander, ذَٰلِكَ pour montrer.",
                "La réponse reprend ذَٰلِكَ, puis le nom.",
                "La question est celle de la séance d'avant ; seul ذَٰلِكَ remplace هَٰذَا."]),
            ex("B-003", 5, "variation", "Un médecin passe au loin. Demandez qui c'est.",
               "مَنْ ذَٰلِكَ؟ — ذَٰلِكَ طَبِيبٌ.", "Qui est-ce, là-bas ? — C'est un médecin.", [
                "C'est une personne : on demande avec مَنْ.",
                "Elle est loin : ذَٰلِكَ, dans la question comme dans la réponse.",
                "Deux choix à faire : personne ou chose, proche ou loin."]),
            ex("B-003", 6, "contraste", "On croit voir un chameau au loin, mais c'est un cheval.",
               "أَذَٰلِكَ جَمَلٌ؟ — لَا، ذَٰلِكَ حِصَانٌ.", "Est-ce un chameau, là-bas ? — Non, c'est un cheval.", [
                "Question fermée : أَ se colle devant ذَٰلِكَ comme devant هَٰذَا.",
                "La réponse لَا corrige avec le bon nom, toujours avec ذَٰلِكَ.",
                "Piège fréquent : répondre avec هَٰذَا. La distance ne change pas entre la question et la réponse."],
               ("مَا ذَٰلِكَ؟ — ذَٰلِكَ جَمَلٌ.", "Qu'est-ce que c'est, là-bas ? — C'est un chameau. (question ouverte : مَا)")),
        ]},
    ],
    "a_toi": {
        "id": "B-003.t1", "forme": "libre", "comp": "B003.questions", "mode": "lettres",
        "consigne": "À vous : un médecin est loin de vous. Demandez en arabe qui c'est.",
        "fr": "Qui est-ce, là-bas ?", "modele": "مَنْ ذَٰلِكَ؟",
        "indice": "Une personne : le mot pour « qui ? » ; loin : le mot qui commence par ذ.",
        "rappel": "Personne → مَنْ ; éloigné → ذَٰلِكَ ; la question finit par ؟.",
        "correction": "مَنْ ذَٰلِكَ؟ : مَنْ parce que c'est une personne, ذَٰلِكَ parce qu'elle est loin.",
        "inedite": {
            "id": "B-003.t2", "forme": "libre", "comp": "B003.distance", "mode": "lettres",
            "consigne": "Une étoile brille au loin. Dites en arabe ce que c'est.",
            "fr": "C'est une étoile (là-bas).", "modele": "ذَٰلِكَ نَجْمٌ.",
            "correction": "ذَٰلِكَ نَجْمٌ. : l'étoile est loin, donc ذَٰلِكَ, puis le nom avec sa fin -un."},
    },
    "aides": [
        aide(1, "ذَٰلِكَ : montrer ce qui est loin",
             "ذَٰلِكَ veut dire « cela, là-bas ». Il s'emploie comme هَٰذَا, mais pour ce qui est loin de soi.",
             ("ذَٰلِكَ حَجَرٌ.", "C'est une pierre (là-bas).", "La pierre est loin : ذَٰلِكَ, puis le nom."),
             "هَٰذَا حَجَرٌ : la pierre est près de moi. ذَٰلِكَ حَجَرٌ : elle est loin. Le reste ne change pas.",
             "Confusion fréquente : choisir d'après l'objet. C'est sa place par rapport à vous qui décide.",
             "هَٰذَا + nom : « c'est un… ».", "B-001"),
        aide(2, "Les questions avec ذَٰلِكَ",
             "On garde les questions connues : مَا (chose, animal), مَنْ (personne), أَ (oui ou non). ذَٰلِكَ remplace هَٰذَا.",
             ("مَنْ ذَٰلِكَ؟ — ذَٰلِكَ إِمَامٌ.", "Qui est-ce, là-bas ? — C'est un imam.", "Une personne loin : مَنْ et ذَٰلِكَ."),
             "مَا هَٰذَا؟ devient مَا ذَٰلِكَ؟ : un seul mot change.",
             "Confusion fréquente : répondre avec هَٰذَا à une question posée avec ذَٰلِكَ.",
             "مَنْ, مَا et أَ avec هَٰذَا.", "B-002"),
    ],
    "album": {
        "titre": "Le soir", "dessin": "nuit",
        "ar": "مَا ذَٰلِكَ؟\nذَٰلِكَ نَجْمٌ.\n\nأَذَٰلِكَ مَسْجِدٌ؟\nنَعَمْ، ذَٰلِكَ مَسْجِدٌ.\n\nوَمَا هَٰذَا؟\nهَٰذَا لَبَنٌ.",
        "fr": "Qu'est-ce que c'est, là-bas ?\nC'est une étoile.\n\nEst-ce une mosquée, là-bas ?\nOui, c'est une mosquée.\n\nEt qu'est-ce que c'est, ici ?\nC'est du lait.",
        "regle": "Près de moi : هَٰذَا\nLoin de moi : ذَٰلِكَ\nLes questions ne changent pas : مَا, مَنْ, أَ",
        "questions": [
            qcm("Question globale : que fait la personne qui parle ?",
                ["elle demande ce que sont des choses proches et lointaines", "elle salue un ami", "elle compte des étoiles"],
                "Elle pose مَا ذَٰلِكَ؟ pour ce qui est loin, et مَا هَٰذَا؟ pour ce qui est près."),
            qcm("Détail : qu'est-ce qui est près de la personne ?", ["du lait", "une étoile", "une mosquée"],
                "Le lait est désigné avec هَٰذَا (près) ; l'étoile et la mosquée avec ذَٰلِكَ (loin)."),
            qcm("Réutilisation, avec un autre objet : une pierre est au loin. Que dites-vous ?",
                ["ذَٰلِكَ حَجَرٌ.", "هَٰذَا حَجَرٌ.", "مَا حَجَرٌ."],
                "La pierre est loin : ذَٰلِكَ + le nom. هَٰذَا servirait pour une pierre près de vous."),
        ],
        "schema": {"titre": "Près ou loin", "branches": [
            {"titre": "Près", "items": ["هَٰذَا", "هَٰذَا لَبَنٌ."]},
            {"titre": "Loin", "items": ["ذَٰلِكَ", "ذَٰلِكَ نَجْمٌ."]},
            {"titre": "Questions", "items": ["مَا ذَٰلِكَ؟", "مَنْ ذَٰلِكَ؟", "أَذَٰلِكَ…؟"]}],
            "trous": [[0, 0], [1, 0], [2, 1]]},
    },
    "conseils": {
        "B003.distance": "Regardez où est la chose par rapport à vous : près, هَٰذَا ; loin, ذَٰلِكَ.",
        "B003.questions": "Gardez la question connue (مَا, مَنْ, أَ) et remplacez seulement هَٰذَا par ذَٰلِكَ.",
        "B003.vocab": "Dites chaque mot avec son image ; reliez-le à un objet que vous voyez.",
        "B003.ecoute": "Écoutez le premier mot : ذَٰلِكَ (dhālika) commence par le son dh.",
    },
    "glossaire": [],
    "items": {},
    "corriges": {
        "B-003.v1": "La clé est sur la table du fond, donc loin de vous : ذَٰلِكَ مِفْتَاحٌ. هَٰذَا servirait si elle était dans votre main.",
        "B-003.e5.1": "مَنْ ذَٰلِكَ؟ : مَنْ pour une personne, ذَٰلِكَ parce qu'elle est loin, puis ؟.",
        "B-003.e5.2": "هَٰذَا سُكَّرٌ وَذَٰلِكَ لَبَنٌ. : le proche d'abord avec هَٰذَا, puis وَ collé à ذَٰلِكَ pour le lointain.",
        "B-003.q5": "On demande « qui » : une personne, donc مَنْ ; « là-bas » : loin, donc ذَٰلِكَ. Deux choix, deux mots.",
        "B-003.q7": "لَبَنٌ (labanun) s'écrit ل, ب, ن ; la fin -un est le tanwine posé sur ن.",
        "B-003.q8": "مَا ذَٰلِكَ؟ ذَٰلِكَ حَجَرٌ. : la question commence par مَا ; la réponse garde ذَٰلِكَ et nomme la chose.",
    },
}

# ------------------------------------------------------------------ B-004 : lecture, se présenter
L["B-004"] = {
    "exemples_corriges": [
        {"notion": "Retrouver un détail dans le texte", "comp": "B004.detail", "items": [
            ex("B-004", 1, "direct", "D'où vient Hasan ? Cherchez la réponse dans le texte.",
               "حَسَنٌ مِنَ الْهِنْدِ.", "Hasan est d'Inde.", [
                "On cherche d'abord le nom حَسَنٌ dans le texte, sans tout traduire.",
                "Juste après vient مِنَ « de », puis le nom du pays.",
                "On lit الْهِنْدِ : Hasan est d'Inde."]),
            ex("B-004", 2, "variation", "Même méthode : d'où vient Muhammad ?",
               "مُحَمَّدٌ طَالِبٌ جَدِيدٌ مِنْ فَرَنْسَا.", "Muhammad est un nouvel étudiant, de France.", [
                "On repère le nom مُحَمَّدٌ au début de la phrase.",
                "Deux mots le décrivent : طَالِبٌ جَدِيدٌ ; on les saute pour trouver مِنْ.",
                "Après مِنْ : فَرَنْسَا. Muhammad est de France."]),
            ex("B-004", 3, "contraste", "La phrase cite deux étudiants. Khalid vient-il de Chine ?",
               "خَالِدٌ مِنْ تُرْكِيَا وَعَلِيٌّ مِنَ الصِّينِ.", "Khalid est de Turquie et Ali de Chine.", [
                "La phrase contient deux noms et deux pays.",
                "Chaque pays suit son propre nom : خَالِدٌ مِنْ تُرْكِيَا, puis عَلِيٌّ مِنَ الصِّينِ.",
                "Piège fréquent : prendre le dernier pays lu. Khalid est de Turquie ; c'est Ali qui est de Chine."],
               ("عَلِيٌّ مِنَ الصِّينِ.", "Ali est de Chine. (le pays suit le nom d'Ali)")),
        ]},
        {"notion": "Qui parle, et de qui parle-t-on ?", "comp": "B004.interlocuteurs", "items": [
            ex("B-004", 4, "direct", "Muhammad dit : اسْمِي مُحَمَّدٌ. Que veut dire اسْمِي ?",
               "اسْمِي مُحَمَّدٌ.", "Je m'appelle Muhammad.", [
                "اسْمِي se compose de اسْمٌ « nom » et de la fin ـِي « mon ».",
                "Mot à mot : « mon nom (est) Muhammad ».",
                "C'est celui qui parle qui dit son propre nom."]),
            ex("B-004", 5, "variation", "Muhammad demande à Hasan : مَا اسْمُكَ؟. Qu'est-ce qui change ?",
               "مَا اسْمُكَ؟", "Comment t'appelles-tu ?", [
                "On retrouve اسْمٌ « nom », mais avec la fin ـُكَ « ton ».",
                "مَا demande quel est ce nom : « quel est ton nom ? ».",
                "ـِي parle de moi ; ـُكَ parle de toi."]),
            ex("B-004", 6, "contraste", "Le texte dit هُوَ يَدْرُسُ… Qui étudie ?",
               "هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.", "Il étudie la langue arabe.", [
                "هُوَ veut dire « il » : on parle de quelqu'un d'autre.",
                "Le verbe commence par يَـ : يَدْرُسُ « il étudie ».",
                "Piège fréquent : traduire par « j'étudie ». Pour soi, on dirait أَدْرُسُ, avec أَ au début."],
               ("أَنَا أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.", "J'étudie la langue arabe. (je : أَنَا, verbe en أَ)")),
        ]},
    ],
    "a_toi": {
        "id": "B-004.t1", "forme": "libre", "comp": "B004.detail", "mode": "lettres",
        "consigne": "À vous : relisez le texte. D'où vient Ali ? Répondez en arabe par une phrase.",
        "fr": "Ali est de Chine.", "modele": "عَلِيٌّ مِنَ الصِّينِ.",
        "indice": "Cherchez le nom d'Ali dans la quatrième phrase du texte ; le pays vient juste après « de ».",
        "rappel": "Nom de la personne + مِنْ + pays (مِنَ devant l'article).",
        "correction": "عَلِيٌّ مِنَ الصِّينِ. : le texte place الصِّينِ juste après le nom d'Ali ; devant l'article, مِنْ devient مِنَ.",
        "inedite": {
            "id": "B-004.t2", "forme": "libre", "comp": "B004.interlocuteurs", "mode": "lettres",
            "consigne": "Présentez un camarade en arabe : il s'appelle Khalid et il est de Turquie. Commencez par « il ».",
            "fr": "Il est Khalid. Il est de Turquie.", "modele": "هُوَ خَالِدٌ. هُوَ مِنْ تُرْكِيَا.",
            "correction": "هُوَ خَالِدٌ. هُوَ مِنْ تُرْكِيَا. : هُوَ parle d'un autre que vous ; مِنْ + le pays dit d'où il vient."},
    },
    "aides": [
        aide(1, "Comprendre l'idée générale",
             "Lisez tout une fois sans vous arrêter. Cherchez seulement : qui parle, et de quoi ?",
             ("السَّلَامُ عَلَيْكُمْ — اسْمِي مُحَمَّدٌ.", "Bonjour — je m'appelle Muhammad.", "Un salut, puis un nom : on fait connaissance."),
             "Comme pour un dialogue en français : les premiers mots (salut, nom, pays) suffisent à deviner la situation.",
             "Confusion fréquente : vouloir traduire chaque mot avant de répondre. L'idée générale vient des mots connus.",
             "Lire un nom avec l'article et le tanwine.", "A-015"),
        aide(2, "Trouver un détail précis",
             "Repérez le nom de la personne dans le texte, puis lisez les mots qui le suivent.",
             ("حَسَنٌ مِنَ الْهِنْدِ.", "Hasan est d'Inde.", "Le pays vient juste après le nom et مِنَ."),
             "On cherche comme dans un annuaire : d'abord le nom, ensuite l'information.",
             "Confusion fréquente : prendre le pays d'une autre personne dans la même phrase.",
             "Idée générale du texte (partie 1 de cette séance)."),
    ],
    "album": {
        "titre": "Nouveaux étudiants", "dessin": "ville",
        "ar": "أَنَا طَالِبٌ جَدِيدٌ.\nاسْمِي مُحَمَّدٌ.\nأَنَا مِنْ فَرَنْسَا.\n\nمَا اسْمُكَ؟\nاسْمِي حَسَنٌ.\nأَنَا مِنَ الْهِنْدِ.",
        "fr": "Je suis un nouvel étudiant.\nJe m'appelle Muhammad.\nJe suis de France.\n\nComment t'appelles-tu ?\nJe m'appelle Hasan.\nJe suis d'Inde.",
        "regle": "اسْمِي… = « je m'appelle… »\nمَا اسْمُكَ؟ = « comment t'appelles-tu ? »\nأَنَا مِنْ + pays = « je suis de… »",
        "questions": [
            qcm("Question globale : que font les deux personnes ?",
                ["elles se présentent", "elles se disent au revoir", "elles parlent d'une leçon"],
                "Chacune dit son nom (اسْمِي…) et son pays (أَنَا مِنْ…) : elles se présentent."),
            qcm("Détail : d'où vient Hasan ?", ["d'Inde", "de France", "de Chine"],
                "Hasan dit اسْمِي حَسَنٌ, puis أَنَا مِنَ الْهِنْدِ. « je suis d'Inde »."),
            qcm("Réutilisation, avec un autre pays : vous êtes du Japon et l'on vous demande مِنْ أَيْنَ أَنْتَ؟. Que répondez-vous ?",
                ["أَنَا مِنَ الْيَابَانِ.", "أَنْتَ مِنَ الْيَابَانِ.", "اسْمِي الْيَابَانُ."],
                "Pour parler de soi : أَنَا + مِنْ + pays ; devant l'article, مِنْ devient مِنَ. أَنْتَ veut dire « tu »."),
        ],
        "schema": {"titre": "Se présenter", "branches": [
            {"titre": "Le nom", "items": ["اسْمِي…", "مَا اسْمُكَ؟"]},
            {"titre": "Le pays", "items": ["أَنَا مِنْ…", "مِنْ أَيْنَ أَنْتَ؟"]},
            {"titre": "Saluer", "items": ["السَّلَامُ عَلَيْكُمْ", "وَعَلَيْكُمُ السَّلَامُ"]}],
            "trous": [[0, 0], [1, 1], [2, 1]]},
    },
    "conseils": {
        "B004.detail": "Repérez d'abord le nom de la personne dans le texte, puis lisez les mots qui le suivent.",
        "B004.global": "Lisez tout une fois sans traduire ; cherchez qui parle et de quoi.",
        "B004.interlocuteurs": "Regardez la fin du mot : ـِي = mon (moi), ـُكَ = ton (toi) ; هُوَ = il.",
        "B004.vocab": "Relisez chaque mot dans sa phrase du texte avant de répondre.",
        "B004.salut": "Au salut, on répond en inversant l'ordre : وَعَلَيْكُمُ السَّلَامُ.",
        "B004.presenter": "Pour vous présenter : اسْمِي + votre nom, puis أَنَا مِنْ + votre pays.",
        "B004.lecture": "Lisez d'abord lentement, en entier, puis relisez d'une traite.",
        "B004.ecoute": "Écoutez le dernier mot : c'est souvent le pays ou le nom demandé.",
    },
    "glossaire": [],
    "items": {},
    "corriges": {
        "B-004.e2.1": "Vrai : Muhammad dit lui-même أَنَا مِنْ فَرَنْسَا. Cherchez le nom, puis le pays qui suit مِنْ.",
        "B-004.e2.3": "Faux : c'est Hasan qui est d'Inde. Le texte dit مُحَمَّدٌ… مِنْ فَرَنْسَا. Vérifiez à quel nom le pays est attaché.",
        "B-004.e2.4": "Vrai : le texte dit هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ, et هُوَ désigne Muhammad, dont on parle depuis le début.",
        "B-004.e2.5": "Vrai : la dernière phrase dit que les autres aussi (هُمْ أَيْضًا) sont étudiants à la faculté ; Hasan en fait partie.",
        "B-004.e6.1": "مِنْ أَيْنَ أَنْتَ؟ : مِنْ أَيْنَ « d'où » ouvre la question, أَنْتَ « tu » suit, puis ؟.",
        "B-004.e6.2": "أَنَا طَالِبٌ جَدِيدٌ. : « je » d'abord, puis le nom, puis l'adjectif qui le suit, comme dans le texte.",
        "B-004.q2": "مِنْ أَيْنَ veut dire « d'où » et أَنْتَ « tu » : « d'où es-tu ? ». « Comment t'appelles-tu ? » serait مَا اسْمُكَ؟.",
        "B-004.q4": "« Je suis du Japon » : on parle de soi, donc أَنَا. أَنْتَ = tu, هُوَ = il.",
        "B-004.q5": "كُلِّيَّةٌ veut dire une faculté : une partie de l'université. Dans le texte : كُلِّيَّةِ اللُّغَةِ الْعَرَبِيَّةِ.",
        "B-004.q7": "أَيْنَ (ayna) s'écrit أ, ي, ن : la hamza sur l'alif au début, ي avec soukoun pour le son ay.",
        "B-004.q8": "أَنَا مِنْ فَرَنْسَا. : « je » d'abord, puis مِنْ « de », puis le pays.",
    },
}

# ------------------------------------------------------------------ B-005 : expression, faire connaissance
L["B-005"] = {
    "exemples_corriges": [
        {"notion": "Saluer et demander des nouvelles", "comp": "B005.salutations", "items": [
            ex("B-005", 1, "direct", "Un ami arrive et vous salue. Que répondez-vous ?",
               "السَّلَامُ عَلَيْكُمْ. — وَعَلَيْكُمُ السَّلَامُ.", "Que la paix soit sur vous. — Et sur vous la paix.", [
                "On salue avec السَّلَامُ عَلَيْكُمْ.",
                "La réponse inverse l'ordre et ajoute وَ : وَعَلَيْكُمُ السَّلَامُ.",
                "Devant l'article, la fin de عَلَيْكُمْ prend une voyelle u pour lier les mots."]),
            ex("B-005", 2, "variation", "L'ami vous demande comment vous allez. Répondez.",
               "كَيْفَ حَالُكَ؟ — بِخَيْرٍ، الْحَمْدُ لِلَّهِ.", "Comment vas-tu ? — Bien, Dieu merci.", [
                "كَيْفَ « comment » et حَالُكَ « ton état » : on demande des nouvelles.",
                "On répond بِخَيْرٍ « bien », souvent suivi de الْحَمْدُ لِلَّهِ.",
                "La réponse parle de la santé : elle n'a pas besoin de أَنَا."]),
            ex("B-005", 3, "contraste", "On vous demande d'où vous êtes. La réponse بِخَيْرٍ convient-elle ?",
               "مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ فَرَنْسَا.", "D'où es-tu ? — Je suis de France.", [
                "مِنْ أَيْنَ demande un lieu d'origine, pas des nouvelles.",
                "On répond donc par un pays : أَنَا مِنْ فَرَنْسَا.",
                "Piège fréquent : répondre بِخَيْرٍ à toute question de début de conversation. Écoutez le premier mot : كَيْفَ ou مِنْ أَيْنَ."],
               ("كَيْفَ حَالُكَ؟ — بِخَيْرٍ.", "Comment vas-tu ? — Bien. (on parle de la santé)")),
        ]},
        {"notion": "Dire la capitale d'un pays", "comp": "B005.capitales", "items": [
            ex("B-005", 4, "direct", "Dites que Paris est la capitale de la France.",
               "بَارِيسُ عَاصِمَةُ فَرَنْسَا.", "Paris est la capitale de la France.", [
                "On commence par la ville : بَارِيسُ.",
                "Puis عَاصِمَةُ « capitale de », sans tanwine, collé au pays qui suit.",
                "Pas de verbe « être », comme avec هَٰذَا."]),
            ex("B-005", 5, "variation", "Même phrase pour Tokyo et le Japon.",
               "طُوكْيُو عَاصِمَةُ الْيَابَانِ.", "Tokyo est la capitale du Japon.", [
                "La ville change : طُوكْيُو ; عَاصِمَةُ reste.",
                "Le pays a l'article : الْيَابَانِ, avec la fin -i après عَاصِمَةُ.",
                "Structure : ville + عَاصِمَةُ + pays."]),
            ex("B-005", 6, "contraste", "Delhi n'est pas la capitale de l'Inde. Comment dire où elle se trouve ?",
               "دَلْهِي مَدِينَةٌ فِي الْهِنْدِ.", "Delhi est une ville en Inde.", [
                "Ici, on ne dit pas « capitale » : on dit مَدِينَةٌ « une ville ».",
                "مَدِينَةٌ garde son tanwine, puis فِي « en » et le pays.",
                "Piège fréquent : mettre le tanwine à عَاصِمَةُ (عَاصِمَةٌ). Devant le pays, عَاصِمَةُ n'a qu'une damma."],
               ("طُوكْيُو عَاصِمَةُ الْيَابَانِ.", "Tokyo est la capitale du Japon. (عَاصِمَةُ, sans -un, collé au pays)")),
        ]},
        {"notion": "Dire sa nationalité avec ـِيٌّ", "comp": "B005.nationalites", "items": [
            ex("B-005", 7, "direct", "Vous êtes d'Inde. Dites votre nationalité.",
               "أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ.", "Je suis d'Inde. Je suis indien.", [
                "Le pays est الْهِنْدُ.",
                "On retire l'article et on ajoute ـِيٌّ : هِنْدِيٌّ « indien ».",
                "On dit d'abord le pays avec مِنَ, puis la nationalité."]),
            ex("B-005", 8, "variation", "Même chose pour la France.",
               "أَنَا مِنْ فَرَنْسَا. أَنَا فَرَنْسِيٌّ.", "Je suis de France. Je suis français.", [
                "Le pays فَرَنْسَا finit par un ā long.",
                "Ce ā long tombe avant ـِيٌّ : فَرَنْسِيٌّ.",
                "La règle est la même : pays sans article ni voyelle longue finale, puis ـِيٌّ."]),
            ex("B-005", 9, "contraste", "Comparez « je suis d'Inde » et « je suis indien ».",
               "أَنَا هِنْدِيٌّ.", "Je suis indien.", [
                "Pour le pays : مِنَ + الْهِنْدِ, avec l'article.",
                "Pour la nationalité : هِنْدِيٌّ, sans article et sans مِنْ.",
                "Piège fréquent : garder l'article (الْهِنْدِيٌّ). L'article et le tanwine ne vont jamais ensemble."],
               ("أَنَا مِنَ الْهِنْدِ.", "Je suis d'Inde. (le pays : مِنَ et l'article)")),
        ]},
    ],
    "a_toi": {
        "id": "B-005.t1", "forme": "libre", "comp": "B005.salutations", "mode": "lettres",
        "consigne": "À vous : un ami vous demande كَيْفَ حَالُكَ؟. Répondez en arabe que vous allez bien, Dieu merci.",
        "fr": "Bien, Dieu merci.", "modele": "بِخَيْرٍ، الْحَمْدُ لِلَّهِ.",
        "indice": "Le mot « bien » commence par بِـ ; l'expression qui suit commence par l'article.",
        "rappel": "كَيْفَ حَالُكَ؟ demande des nouvelles ; on répond بِخَيْرٍ, puis الْحَمْدُ لِلَّهِ.",
        "correction": "بِخَيْرٍ، الْحَمْدُ لِلَّهِ. : بِخَيْرٍ dit que vous allez bien ; الْحَمْدُ لِلَّهِ est l'expression habituelle qui suit.",
        "inedite": {
            "id": "B-005.t2", "forme": "libre", "comp": "B005.nationalites", "mode": "lettres",
            "consigne": "Un ami est d'Inde. Dites sa nationalité en arabe, en commençant par « il ».",
            "fr": "Il est indien.", "modele": "هُوَ هِنْدِيٌّ.",
            "correction": "هُوَ هِنْدِيٌّ. : هُوَ parle de l'ami ; الْهِنْدُ perd son article et prend ـِيٌّ."},
    },
    "aides": [
        aide(1, "Saluer et demander des nouvelles",
             "On salue avec السَّلَامُ عَلَيْكُمْ. On demande كَيْفَ حَالُكَ؟ ; on répond بِخَيْرٍ.",
             ("كَيْفَ حَالُكَ؟ — بِخَيْرٍ.", "Comment vas-tu ? — Bien.", "كَيْفَ demande « comment » ; بِخَيْرٍ répond « bien »."),
             "Comme « Bonjour. Ça va ? — Bien », mais la réponse au salut inverse ses mots : وَعَلَيْكُمُ السَّلَامُ.",
             "Confusion fréquente : répondre au salut par le même السَّلَامُ عَلَيْكُمْ. La réponse commence par وَعَلَيْكُمُ.",
             "Saluer et se présenter.", "B-004"),
        aide(2, "Dire la capitale d'un pays",
             "Ville + عَاصِمَةُ + pays. عَاصِمَةُ veut dire « capitale de » : il est collé au pays, sans -un.",
             ("بَارِيسُ عَاصِمَةُ فَرَنْسَا.", "Paris est la capitale de la France.", "La ville, puis عَاصِمَةُ, puis le pays."),
             "En français, « de » relie capitale et pays. En arabe, il suffit de poser les deux noms côte à côte.",
             "Confusion fréquente : inverser ville et pays (فَرَنْسَا عَاصِمَةُ بَارِيسَ). La ville vient en premier.",
             "La phrase sans verbe « être » (هَٰذَا + nom).", "B-001"),
        aide(3, "Dire sa nationalité",
             "On prend le nom du pays, on enlève l'article et la voyelle longue finale, et on ajoute ـِيٌّ.",
             ("الْهِنْدُ ← هِنْدِيٌّ", "l'Inde → indien", "L'article tombe ; ـِيٌّ s'ajoute."),
             "En français, la fin change aussi : Inde → indien, France → français. En arabe, la fin est toujours ـِيٌّ.",
             "Confusion fréquente : garder l'article (الْهِنْدِيٌّ). Avec ـِيٌّ, jamais d'article.",
             "Le pays avec مِنْ : أَنَا مِنْ فَرَنْسَا.", "B-004"),
    ],
    "album": {
        "titre": "Autour d'un thé", "dessin": "the",
        "ar": "كَيْفَ حَالُكَ؟\nبِخَيْرٍ، الْحَمْدُ لِلَّهِ.\n\nمِنْ أَيْنَ أَنْتَ؟\nأَنَا مِنَ الْهِنْدِ.\nأَنَا هِنْدِيٌّ.",
        "fr": "Comment vas-tu ?\nBien, Dieu merci.\n\nD'où es-tu ?\nJe suis d'Inde.\nJe suis indien.",
        "regle": "كَيْفَ حَالُكَ؟ → بِخَيْرٍ\nPays + ـِيٌّ = nationalité\nVille + عَاصِمَةُ + pays = capitale",
        "questions": [
            qcm("Question globale : que font les deux personnes ?",
                ["elles prennent des nouvelles et font connaissance", "elles cherchent une ville", "elles parlent d'une leçon difficile"],
                "Elles demandent كَيْفَ حَالُكَ؟ (des nouvelles), puis مِنْ أَيْنَ أَنْتَ؟ (le pays)."),
            qcm("Détail : quelle est la nationalité de la personne qui répond ?", ["indienne", "française", "saoudienne"],
                "Elle dit أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ. : d'Inde, donc indienne."),
            qcm("Réutilisation, avec un autre pays : vous êtes de France. Comment dites-vous votre nationalité ?",
                ["أَنَا فَرَنْسِيٌّ.", "أَنَا فَرَنْسَا.", "أَنَا الْفَرَنْسِيٌّ."],
                "On enlève le ā final de فَرَنْسَا et l'on ajoute ـِيٌّ, sans article : فَرَنْسِيٌّ."),
        ],
        "schema": {"titre": "Faire connaissance", "branches": [
            {"titre": "Saluer", "items": ["السَّلَامُ عَلَيْكُمْ", "كَيْفَ حَالُكَ؟", "بِخَيْرٍ"]},
            {"titre": "Le pays", "items": ["أَنَا مِنْ…", "pays + ـِيٌّ"]},
            {"titre": "La capitale", "items": ["ville + عَاصِمَةُ + pays"]}],
            "trous": [[0, 1], [1, 1], [2, 0]]},
    },
    "conseils": {
        "B005.salutations": "Écoutez le premier mot de la question : كَيْفَ (des nouvelles) ou مِنْ أَيْنَ (le pays).",
        "B005.nationalites": "Nationalité : le pays sans article ni ā final, puis ـِيٌّ.",
        "B005.capitales": "Capitale : la ville, puis عَاصِمَةُ (sans -un), puis le pays.",
        "B005.vocabulaire": "Classez les noms : un pays (بَلَدٌ) ou une ville (مَدِينَةٌ) ?",
    },
    "glossaire": [],
    "items": {},
    "corriges": {
        "B-005.e0.1": "Paris est la capitale : on dit عَاصِمَةُ, collé au pays. مَدِينَةٌ dirait seulement « une ville ».",
        "B-005.e0.4": "Delhi est une ville d'Inde, pas sa capitale : مَدِينَةٌ فِي الْهِنْدِ. عَاصِمَةُ ne se dit que de la capitale.",
        "B-005.e1.1": "Pays (بَلَدٌ) : فَرَنْسَا, الْهِنْدُ, الْيَابَانُ, تُرْكِيَا. Villes (مَدِينَةٌ) : بَارِيسُ, دَلْهِي, طُوكْيُو, أَنْقَرَةُ. Demandez-vous : peut-on dire « capitale de » devant ce nom ?",
        "B-005.e3.1": "صَعْبٌ veut dire difficile ; son contraire est سَهْلٌ, facile. جَدِيدٌ veut dire nouveau.",
        "B-005.e6.1": "لَنْدَنُ عَاصِمَةُ إِنْجِلْتِرَا. : la ville d'abord, puis عَاصِمَةُ, puis le pays.",
        "B-005.e6.2": "إِلَى اللِّقَاءِ يَا أَخِي. : l'expression إِلَى اللِّقَاءِ d'abord, puis يَا pour interpeller l'ami.",
        "B-005.q7": "مَدِينَةٌ (madīnatun) s'écrit م, د, ي, ن, ة : ي long au milieu, ة à la fin.",
        "B-005.q8": "طُوكْيُو عَاصِمَةُ الْيَابَانِ. : la ville, puis عَاصِمَةُ, puis le pays avec l'article.",
    },
}

for sid, d in L.items():
    appliquer(sid, d)
print("G4 lot 1 :", ", ".join(L))
