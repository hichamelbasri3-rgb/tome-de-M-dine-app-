# V2 · lot 3, V15 : degrés d'autonomie par séance (reconnaître, reconstruire, produire avec guidage, produire sans choix),
# et, pour chaque séance B, la production sans liste et la tâche de transfert. Lancer : python3 -I scripts/autonomie.py
import json, pathlib, sys
ICI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
import build_contenu as B  # noqa: E402

lignes = ["# Degrés d'autonomie (V15)", "",
          "Comptés sur tous les items évalués (exercices, quiz, vérifications) par `degre()` de `scripts/build_contenu.py` :",
          "lettres proposées et mots à réordonner = reconstruire ; dictée, oral, lecture d'une traite, rédaction avec amorces = guidé ;",
          "réponse libre sans son et rédaction sans amorces = sans choix.", "",
          "| Séance | Type | Reconnaître | Reconstruire | Guidé | Sans choix |", "|---|---|---|---|---|---|"]
details = []
for f in sorted((ICI.parent / 'app/content/fr/seances').glob('*.json')):
    s = json.loads(f.read_text(encoding='utf8'))
    if s['type'] == 'revision':
        continue
    n = B.autonomie(s)
    lignes.append('| %s | %s | %s |' % (s['id'], s['type'], ' | '.join(str(n[d]) for d in B.DEGRES)))
    if s['module'] == 'B':
        ex = [(f_, it) for f_, it, ou in B.items_evalues(s) if ou == 'exercice']
        libres = [it['id'] for f_, it in ex if B.degre(it, f_) == 'sans_choix']
        transferts = ['%s (%s)' % (it['id'], it.get('fr', '')[:60]) for f_, it in ex if it.get('transfert')]
        details.append('- %s : sans liste : %s ; transfert : %s' % (s['id'], ', '.join(libres), '; '.join(transferts)))
print('\n'.join(lignes + ['', '## Séances B : production sans liste et transfert', ''] + details))
