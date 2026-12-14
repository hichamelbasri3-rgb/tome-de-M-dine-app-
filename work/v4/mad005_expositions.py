"""Contre-audit MAD-009, D : où un texte arabe a-t-il déjà été montré ou entendu dans A-004 et B-001 ?
Rejouable : python3 -I work/v4/mad005_expositions.py. Sert à classer chaque question d'essai en « rappel » (déjà vu) ou « transfert » (inédit)."""
import json, pathlib, re, sys
RAC = pathlib.Path(__file__).resolve().parents[2]
SIGNES = re.compile('[ً-ْٰـ]')

def textes(x, chemin=''):  # tous les textes d'une séance, avec leur emplacement (variantes comprises)
    if isinstance(x, str): yield chemin, x
    elif isinstance(x, dict):
        for k, v in x.items(): yield from textes(v, f'{chemin}.{k}' if chemin else k)
    elif isinstance(x, list):
        for i, v in enumerate(x): yield from textes(v, f'{chemin}[{i}]')

def volet(chemin):
    return chemin.split('.')[0].split('[')[0]

def expositions(cible, seances, catalogue):
    nu = lambda t: re.sub(r'[؟?.!،]', '', t)
    vus = {}
    for sid, s in seances.items():
        for ch, t in textes(s):
            # mot entier (signes gardés : حِ ≠ حَ) ; une syllabe compte aussi dans un mot plus long (حِ dans حِي non, حِ isolé oui)
            if re.search(r'(?<![ء-يً-ْ])' + re.escape(cible) + r'(?![ء-يً-ْ])', nu(t)):
                vus.setdefault(f'{sid}:{volet(ch)}', ch)
    if cible in catalogue: vus['catalogue (séries Nom / Son / Mot, comparaisons)'] = catalogue[cible]
    return vus

CANDIDATS = {  # (texte, tâche) : examinés avant l'essai
    'A-004': ['خَا', 'حُو', 'حِ', 'خِي', 'جُو', 'حَبِيبٌ', 'خَابَ', 'بِخَيْرٍ'],
    'B-001': ['هَٰذَا قَمِيصٌ', 'هَٰذَا سَرِيرٌ', 'هَٰذَا مَكْتَبٌ', 'هَٰذَا بَابٌ', 'هَٰذَا بَيْتٌ', 'هَٰذَا مَسْجِدٌ', 'هَٰذَا كُرْسِيٌّ', 'هَٰذَا مِفْتَاحٌ', 'هَٰذَا جَيْبٌ', 'جَيْبٌ'],
}

def main():
    seances = {sid: json.loads((RAC / f'app/content/fr/seances/{sid}.json').read_text()) for sid in CANDIDATS}
    catalogue = {v['ar']: k for k, v in json.loads((RAC / 'app/content/fr/sons.json').read_text())['sons'].items()}
    for sid, liste in CANDIDATS.items():
        print(f'## {sid}')
        for c in liste:
            v = expositions(c, seances, catalogue)
            print(f"- {c} : {'RAPPEL' if v else 'INÉDIT'} ; " + ('; '.join(f'{k} ({x})' for k, x in v.items()) or 'jamais montré'))
    return 0

if __name__ == '__main__':
    sys.exit(main())
