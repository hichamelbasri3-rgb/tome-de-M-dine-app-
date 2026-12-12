"""G2 (12 décembre 2026) : dialogues de B-005. Rejouable.
Après chaque dialogue, un bloc « pratique » (écoute complète, répétition, jeu de rôle, inversion des rôles, enregistrement
facultatif). Exercices ajoutés : compléter une réplique (« replique »), changer de situation (« situation »),
répondre pour soi sans modèle visible (« personnel »)."""
import json, os

CHEMIN = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "app", "content", "fr", "seances", "B-005.json")
s = json.load(open(CHEMIN, encoding="utf-8"))

# 1. un bloc de pratique à la fin de chaque dialogue (dernière réplique « Nom : … » avant un autre bloc)
c = [b for b in s["contenu"] if b.get("t") != "pratique"]
sortie = []
for i, b in enumerate(c):
    sortie.append(b)
    dialogue = b.get("t") == "exemple" and ":" in b.get("fr", "")[:12]
    suivant = c[i + 1] if i + 1 < len(c) else {}
    if dialogue and not (suivant.get("t") == "exemple" and ":" in suivant.get("fr", "")[:12]):
        sortie.append({"t": "pratique"})
s["contenu"] = sortie


def groupe(forme):
    return next(e for e in s["exercices"] if e["forme"] == forme)


def ajouter(forme, item):
    g = groupe(forme)
    g["items"] = [it for it in g["items"] if it["id"] != item["id"]] + [item]


# 2. compléter une réplique du dialogue
ajouter("completer", {"id": "B-005.e0.5", "consigne": "Complétez la réponse d'Anas.", "replique": True,
                      "ar": "كَيْفَ حَالُكَ؟ ___، الْحَمْدُ لِلَّهِ.", "indice": "Rachid demande des nouvelles ; Anas répond.",
                      "choix": ["بِخَيْرٍ", "إِلَى اللِّقَاءِ", "نَعَمْ"], "rep": 0, "mot": "بِخَيْرٍ", "comp": "B005.salutations",
                      "corrige": "بِخَيْرٍ، الْحَمْدُ لِلَّهِ : à كَيْفَ حَالُكَ؟ on répond « bien ». إِلَى اللِّقَاءِ sert à se quitter ; نَعَمْ répond par oui à une question fermée."})
ajouter("completer", {"id": "B-005.e0.6", "consigne": "Complétez la réponse d'Anas.", "replique": True,
                      "ar": "مِنْ أَيْنَ أَنْتَ؟ أَنَا ___ فَرَنْسَا.", "indice": "Rachid demande d'où vient Anas.",
                      "choix": ["مِنْ", "فِي", "عَاصِمَةُ"], "rep": 0, "comp": "B005.nationalites",
                      "corrige": "أَنَا مِنْ فَرَنْسَا : la question مِنْ أَيْنَ (d'où) appelle مِنْ (de) dans la réponse. فِي veut dire « dans » ; عَاصِمَةُ sert pour une capitale."})
# 3. changer de situation, puis répondre pour soi sans modèle visible
ajouter("oral", {"id": "B-005.e9.3", "situation": "Cette fois, vous êtes d'Inde.", "question": "مِنْ أَيْنَ أَنْتَ؟",
                 "fr": "Changement de situation : vous venez d'Inde. Répondez : votre pays, puis votre nationalité.",
                 "debuts": ["أَنَا مِنَ …", "أَنَا …ـِيٌّ"], "modele": "أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ.", "comp": "B005.nationalites"})
ajouter("oral", {"id": "B-005.e9.4", "situation": "On vous interroge sur le Japon.", "question": "مَا عَاصِمَةُ الْيَابَانِ؟",
                 "fr": "Changement de situation : on vous demande la capitale du Japon. Répondez par une phrase complète.",
                 "debuts": ["… عَاصِمَةُ …"], "modele": "طُوكْيُو عَاصِمَةُ الْيَابَانِ.", "comp": "B005.capitales"})
ajouter("oral", {"id": "B-005.e9.5", "personnel": True, "question": "مِنْ أَيْنَ أَنْتَ؟",
                 "fr": "Pour vous-même, sans aide : votre pays, puis votre nationalité. Le modèle n'apparaît qu'après votre réponse.",
                 "modele": "أَنَا مِنْ فَرَنْسَا. أَنَا فَرَنْسِيٌّ.", "comp": "B005.nationalites"})

with open(CHEMIN, "w", encoding="utf-8") as f:
    json.dump(s, f, ensure_ascii=False, indent=2)
    f.write("\n")
print("B-005 : %d blocs de pratique, exercices de dialogue ajoutés" % sum(b.get("t") == "pratique" for b in s["contenu"]))
