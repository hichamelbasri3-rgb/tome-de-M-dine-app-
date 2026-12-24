"""Chiffres d'état régénérés depuis les données, jamais recopiés à la main (MAD-014, lot 3.1).
  python3 -I scripts/chiffres.py             écrit le bloc entre les repères de STATUS.md
  python3 -I scripts/chiffres.py --verifier  échoue si STATUS.md ne correspond plus aux données"""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sons  # noqa: E402

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STATUS = os.path.join(RACINE, 'STATUS.md')
DEBUT, FIN = '<!-- chiffres:debut (scripts/chiffres.py) -->', '<!-- chiffres:fin -->'


def chiffres():
    index = json.load(open(os.path.join(RACINE, 'app/content/fr/index.json'), encoding='utf-8'))
    cat = sons.lire_catalogue()['sons']
    seances = [s for s in index['seances'] if s['module'] != 'R']
    revisions = len(index['seances']) - len(seances)
    octets = sum(os.path.getsize(os.path.join(RACINE, 'app', x['fichier'])) for x in cat.values())
    return [
        f"- Séances avec contenu : {len(seances)} (+ {revisions} révisions R) sur {index['total']} annoncées ; épreuves : {len(index['epreuves'])}.",
        f"- Sons : {len(cat)} fichiers pour {len(sons.cibles())} cibles, {octets} octets ; "
        f"{sum(1 for x in cat.values() if x.get('douteux'))} marqués douteux ; "
        f"{sum(1 for x in cat.values() if x.get('statut') != 'provisoire')} validés par un humain.",
    ]


def bloc():
    return '\n'.join([DEBUT, *chiffres(), FIN])


if __name__ == '__main__':
    texte = open(STATUS, encoding='utf-8').read()
    assert DEBUT in texte and FIN in texte, 'repères absents de STATUS.md'
    actuel = texte[texte.index(DEBUT):texte.index(FIN) + len(FIN)]
    neuf = bloc()
    if '--verifier' in sys.argv:
        print('chiffres de STATUS.md : conformes' if actuel == neuf else 'chiffres de STATUS.md : périmés, lancer scripts/chiffres.py')
        sys.exit(actuel != neuf)
    open(STATUS, 'w', encoding='utf-8').write(texte.replace(actuel, neuf))
    print(neuf)
