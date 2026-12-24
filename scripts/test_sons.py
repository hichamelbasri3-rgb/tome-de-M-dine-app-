"""Défauts provoqués des sons intégrés (MAD-011, C1) : chacun doit être refusé par le contrôle de livraison.

  python3 -I scripts/test_sons.py      attendu : « 0 échec »

Sur une copie du contenu et des sons (dossier temporaire) : piste supprimée, fichier corrompu, fichier muet, empreinte
changée, son au mauvais texte, son sans cible, nouvelle séance dont l'arabe n'a pas de son. Le dépôt n'est pas touché.
"""
import json
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sons  # noqa: E402

VRAI = sons.RACINE
echecs = []


def cas(nom, cond):
    print(('ok    ' if cond else 'ÉCHEC ') + nom)
    if not cond:
        echecs.append(nom)


with tempfile.TemporaryDirectory() as t:
    racine = pathlib.Path(t)
    shutil.copytree(VRAI / 'app' / 'content', racine / 'app' / 'content')
    shutil.copytree(VRAI / 'app' / 'sons', racine / 'app' / 'sons')
    sons.RACINE, sons.CONTENU = racine, racine / 'app' / 'content' / 'fr'
    sons.DOSSIER, sons.CATALOGUE = racine / 'app' / 'sons', racine / 'app' / 'content' / 'fr' / 'sons.json'
    propre = sons.CATALOGUE.read_text(encoding='utf-8')
    cat = lambda: json.loads(sons.CATALOGUE.read_text(encoding='utf-8'))
    ecrire = lambda c: sons.CATALOGUE.write_text(json.dumps(c, ensure_ascii=False), encoding='utf-8')
    fichier = lambda i: racine / 'app' / cat()['sons'][i]['fichier']

    def remettre():
        shutil.rmtree(sons.DOSSIER)
        shutil.copytree(VRAI / 'app' / 'sons', sons.DOSSIER)
        sons.CATALOGUE.write_text(propre, encoding='utf-8')

    def verifier_sur(ids):
        """« verifier » complet (décodage) limité à quelques cibles, pour rester rapide."""
        toutes, garde = sons.cibles(), sons.cibles
        sons.cibles = lambda ecrire=False: [c for c in toutes if c['id_cible'] in ids]
        c = cat(); c['sons'] = {i: x for i, x in c['sons'].items() if i in ids}; ecrire(c)
        for f in sons.DOSSIER.iterdir():
            if f.stem not in ids:
                f.unlink()
        try:
            return sons.verifier()
        finally:
            sons.cibles = garde

    # ة et ى (noms en deux mots) sont des cibles depuis la revérification du 24 décembre 2026 :
    # leurs 2 fichiers restent à enregistrer, la couverture doit les nommer, et rien d'autre.
    manquants = sons.couverture()
    cas('copie intacte : couverture complète sauf ة et ى à enregistrer',
        len(manquants) == 2 and any('مَرْبُوطَة' in x for x in manquants) and any('مَقْصُورَة' in x for x in manquants))
    cas('copie intacte : verifier vert sur L01.nom, L02.a, L02.aa', verifier_sur({'L01.nom', 'L02.a', 'L02.aa'}))
    remettre()
    fichier('L02.nom').unlink()
    cas('piste supprimée : refusée', any('L02.nom' in x and 'absent' in x for x in sons.couverture()))
    remettre()
    f = fichier('L02.a'); f.write_bytes(b'pas un mp3' * 50)
    c = cat(); c['sons']['L02.a']['sha256'] = sons.sha(f); ecrire(c)  # même empreinte : seul le décodage peut la voir
    cas('fichier corrompu (empreinte mise à jour) : refusé par verifier', not verifier_sur({'L02.a', 'L01.nom'}))
    remettre()
    f = fichier('L02.a')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=22050:cl=mono', '-t', '1', '-b:a', '48k', str(f)], check=True)
    c = cat(); c['sons']['L02.a']['sha256'] = sons.sha(f); ecrire(c)
    cas('fichier muet : refusé par verifier', not verifier_sur({'L02.a', 'L01.nom'}))
    remettre()
    with open(fichier('L03.nom'), 'ab') as x:
        x.write(b'\0')
    cas('fichier modifié sans mise à jour du catalogue : refusé', any('L03.nom' in x and 'empreinte' in x for x in sons.couverture()))
    remettre()
    c = cat(); c['sons']['L02.nom']['ar'] = 'تَاءٌ'; ecrire(c)
    cas('son au mauvais texte (erreur de correspondance) : refusé', any('L02.nom' in x and 'تَاءٌ' in x for x in sons.couverture()))
    remettre()
    c = cat(); c['sons']['Tfaux000000'] = dict(c['sons']['L02.nom']); ecrire(c)
    cas('son sans cible : refusé', any('Tfaux000000' in x for x in sons.couverture()))
    remettre()
    s = json.loads((sons.CONTENU / 'seances' / 'B-006.json').read_text(encoding='utf-8'))
    s['id'] = 'B-099'; s['contenu'] += [{'t': 'phrase', 'ar': 'مِظَلَّةٌ', 'fr': 'un parapluie'},
                                        {'t': 'phrase', 'ar': 'هَٰذَا بَابٌ جَدِيدٌ جِدًّا.', 'fr': 'Ceci est une porte toute neuve.'}]
    (sons.CONTENU / 'seances' / 'B-099.json').write_text(json.dumps(s, ensure_ascii=False), encoding='utf-8')
    fautes = sons.couverture()
    cas('nouvelle séance avec un mot écoutable sans son : refusée', any('مِظَلَّةٌ' in x for x in fautes))
    cas('phrase de plus d\'un mot : aucun son exigé (MAD-013)', not any('جَدِيدٌ جِدًّا' in x for x in fautes))

print(f'{len(echecs)} échec' + ('s' if len(echecs) > 1 else ''))
sys.exit(1 if echecs else 0)
