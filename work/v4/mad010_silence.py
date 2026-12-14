# MAD-010 (décision du 14 décembre 2026) : l'élève écoute l'arabe et répond en silence.
# Retire des 26 séances toute invitation à parler, répéter, lire à voix haute ou s'enregistrer ; garde l'écoute des modèles.
# Rejouable : python3 -I work/v4/mad010_silence.py, puis python3 -I scripts/build_contenu.py (qui refuse désormais ces invitations).
# Les exercices de forme historique « oral » restent sous ce nom (anciens identifiants et profils) : écouter ou lire, masquer, écrire et comparer
# (libellés « écoutez ou lisez » : contre-audit MAD-009/010, point 2, le modèle se lit aussi sans son).
import json
import pathlib

SEANCES = pathlib.Path(__file__).resolve().parents[2] / "app" / "content" / "fr" / "seances"

# (séance, chemin séparé par « / », texte attendu, texte nouveau) : le texte attendu protège d'une modification faite entre-temps.
REMPLACER = [
    ("A-003", "contenu/14/fr", "Écoutez et répétez chaque nom de nombre.", "Écoutez chaque nom de nombre, autant de fois que nécessaire."),
    ("A-003", "conseils/A003.nombres", "Répétez chaque nom de nombre avec son chiffre à voix haute", "Réécoutez chaque nom de nombre en regardant son chiffre"),
    ("A-004", "contenu/5/fr", "normalement puis lentement, et répétez.", "normalement puis lentement."),
    ("A-006", "conseils/A006.ecoute", "répétez les trois à voix haute", "réécoutez les trois l'un après l'autre"),
    ("A-007", "exercices/2/items/0/corrige", "répétez-les dans l'ordre.", "relisez-les dans l'ordre."),
    ("A-007", "conseils/A007.nombres", "Répétez les nombres dans l'ordre à voix haute", "Relisez les nombres dans l'ordre"),
    ("A-008", "exercices/5/consigne", "Lisez à voix haute, enregistrez-vous, puis comparez avec le modèle.", "Écoutez ou lisez le modèle, masquez-le, puis écrivez-le de mémoire et comparez."),
    ("A-008", "exercices/5/items/0/fr", "Lisez la paire : « il est devenu » — « il a marché ».", "Écoutez ou lisez la paire « il est devenu » — « il a marché », puis masquez-la et écrivez-la de mémoire."),
    ("A-012", "exercices/1/items/1/corrige", "Pour trouver, dites al- devant la lettre.", "Pour trouver, écoutez al- devant la lettre."),
    ("A-015", "contenu/16/fr", "Écoutez-les et lisez-les à voix haute, de droite à gauche.", "Écoutez-les en les suivant des yeux, de droite à gauche."),
    ("B-001", "exercices/0/consigne", "écoutez le modèle, répétez-le à voix haute, puis comparez.", "écoutez ou lisez le modèle, masquez-le, puis écrivez-le de mémoire et comparez."),
    ("B-001", "exercices/0/items/0/fr", "Écoutez, puis répétez : « C'est un stylo. »", "Écoutez ou lisez, masquez, puis écrivez de mémoire : « C'est un stylo. »"),
    ("B-001", "exercices/0/items/1/fr", "Répondez à voix haute (ou sur papier).", "Écrivez votre réponse (au clavier ou sur papier)."),
    ("B-001", "exemples_corriges/1/items/0/consigne", "Posez la question, puis répondez.", "Écrivez la question, puis la réponse."),
    ("B-001", "conseils/B001.reponse", "Pour répondre, dites هَٰذَا", "Pour répondre, écrivez هَٰذَا"),
    ("B-001", "conseils/B001.vocab", "puis dites-le à voix haute avant de répondre.", "puis réécoutez-le avant de répondre."),
    ("B-002", "a_toi/correction", "Ne répétez pas حِصَانٌ après لَا.", "Ne reprenez pas حِصَانٌ après لَا."),
    ("B-002", "aides/1/erreur", "dire لَا puis répéter le mot faux", "écrire لَا puis reprendre le mot faux"),
    ("B-002", "conseils/B002.rectifier", "ne répétez pas le mot refusé.", "ne reprenez pas le mot refusé."),
    ("B-002", "conseils/B002.vocab", "Dites chaque mot à voix haute avec son image avant de répondre.", "Réécoutez chaque mot en regardant son image avant de répondre."),
    ("B-003", "a_toi/inedite/consigne", "Dites en arabe ce que c'est.", "Écrivez en arabe ce que c'est."),
    ("B-003", "album/questions/2/consigne", "Que dites-vous ?", "Que répondez-vous ?"),
    ("B-003", "conseils/B003.vocab", "Dites chaque mot avec son image ;", "Réécoutez chaque mot en regardant son image ;"),
    ("B-004", "exercices/8/consigne", "À voix haute : écoutez le modèle, enregistrez-vous, puis comparez.", "Écoutez ou lisez le modèle, puis écrivez (de mémoire, modèle masqué, ou en réponse) et comparez."),
    ("B-004", "exercices/8/items/0/fr", "Lisez la réplique de Hasan.", "Écoutez ou lisez la réplique de Hasan, puis masquez-la et écrivez-la de mémoire."),
    ("B-004", "exercices/8/items/1/fr", "Répondez : vous êtes de France.", "Répondez par écrit : vous êtes de France."),
    ("B-004", "quiz/0/consigne", "que dites-vous en premier ?", "quelle phrase vient en premier ?"),
    ("B-004", "competences/B004.lecture", "Lire à voix haute, d'une traite", "Lire d'une traite"),
    ("B-005", "contenu/0/fr", "Lisez le dialogue à voix haute, en jouant les deux rôles.", "Écoutez le dialogue en suivant le texte, puis jouez les deux rôles par écrit."),
    ("B-005", "exercices/8/consigne", "Échange oral guidé : écoutez la question, préparez votre réponse avec les amorces, dites-la en vous enregistrant, puis comparez avec le modèle. Sans micro : écrivez votre réponse sur papier, puis comparez.",
     "Échange guidé : écoutez ou lisez la question, préparez votre réponse avec les amorces, écrivez-la (au clavier ou sur papier), puis comparez avec le modèle."),
    ("B-005", "exercices/9/consigne", "écrivez (ou dites à voix haute), puis comparez", "écrivez, puis comparez"),
    ("B-005", "exercices/10/items/0/grille/3", "J'ai relu à voix haute.", "J'ai relu mon texte."),
    ("B-005", "exemples_corriges/1/items/0/consigne", "Dites que Paris", "Écrivez que Paris"),
    ("B-005", "exemples_corriges/2/items/0/consigne", "Dites votre nationalité.", "Écrivez votre nationalité."),
    ("B-005", "a_toi/inedite/consigne", "Dites sa nationalité en arabe", "Écrivez sa nationalité en arabe"),
    ("B-005", "album/questions/2/consigne", "Comment dites-vous votre nationalité ?", "Comment écrivez-vous votre nationalité ?"),
    ("B-006", "a_toi/inedite/consigne", "dites que le stylo est cassé.", "écrivez que le stylo est cassé."),
]


def acceder(s, chemin):
    *parents, dernier = [int(k) if k.isdigit() else k for k in chemin.split("/")]
    for k in parents:
        s = s[k]
    return s, dernier


def main():
    faits = deja = 0
    for sid in sorted({r[0] for r in REMPLACER}):
        f = SEANCES / f"{sid}.json"
        s = json.loads(f.read_text(encoding="utf-8"))
        for _, chemin, avant, apres in (r for r in REMPLACER if r[0] == sid):
            parent, k = acceder(s, chemin)
            if apres in parent[k] and avant not in parent[k]:
                deja += 1
                continue
            assert avant in parent[k], f"{sid} {chemin} : texte attendu absent : {parent[k]!r}"
            parent[k] = parent[k].replace(avant, apres)
            faits += 1
        f.write_text(json.dumps(s, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"MAD-010 : {faits} textes changés, {deja} déjà faits")


if __name__ == "__main__":
    main()
