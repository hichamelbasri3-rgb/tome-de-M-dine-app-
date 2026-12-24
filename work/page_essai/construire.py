"""Construit la page d'essai privée dans Claude (MAD-007) à partir de app/ : python3 -I work/page_essai/construire.py DOSSIER
La page refuse le service worker et plus de 512 fichiers : sans sw.js, manifeste ni icônes, polices Google en secours,
et les sons regroupés dans sons/paquet.mp3 + sons/paquet.json, lus par essai-sons.js. Le code de l'appli n'est pas modifié."""
import hashlib, json, os, shutil, sys

ICI = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(ICI, '..', '..', 'app'); D = sys.argv[1]
shutil.rmtree(D, ignore_errors=True); os.makedirs(D + '/sons')
for f in ['app.js', 'chateaux.js', 'dessins.js', 'icones.js', 'logic.js', 'lecteur.js', 'style.css']: shutil.copy(f'{APP}/{f}', D)
for d in ['content', 'fonts']: shutil.copytree(f'{APP}/{d}', f'{D}/{d}')
shutil.copy(f'{ICI}/essai-sons.js', D)

h = open(f'{APP}/index.html', encoding='utf-8').read()
avant = '''  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" sizes="180x180" href="icon-180.png">
  <link rel="stylesheet" href="style.css">
'''
apres = '''  <meta name="claude:search" content="Application d'apprentissage de l'arabe pas à pas, en français, d'après le programme des Tomes de Médine. On suit des séances courtes (rappel, leçon, exemples, exercices, synthèse, quiz) avec un son pour chaque lettre et chaque mot arabe, des cartes de révision et un album de progression. Fond ivoire, vert pétrole et or mat, texte arabe vocalisé.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Source+Serif+4:wght@400..800&family=Scheherazade+New:wght@500;700&family=Noto+Naskh+Arabic:wght@400..700&display=swap">
  <link rel="stylesheet" href="style.css">
  <script src="essai-sons.js"></script>
'''
assert h.count(avant) == 1, "en-tête de app/index.html changé : adapter construire.py"
open(f'{D}/index.html', 'w', encoding='utf-8').write(h.replace(avant, apres))

idx, o = {}, 0
with open(f'{D}/sons/paquet.mp3', 'wb') as out:
    for n in sorted(os.listdir(f'{APP}/sons')):
        b = open(f'{APP}/sons/{n}', 'rb').read(); out.write(b); idx['sons/' + n] = [o, len(b)]; o += len(b)
json.dump(idx, open(f'{D}/sons/paquet.json', 'w'), separators=(',', ':'))
# Contrôle : chaque extrait du paquet a l'empreinte du catalogue.
b = open(f'{D}/sons/paquet.mp3', 'rb').read()
for k, v in json.load(open(f'{APP}/content/fr/sons.json', encoding='utf-8'))['sons'].items():
    a, n = idx[v['fichier']]; assert hashlib.sha256(b[a:a + n]).hexdigest() == v['sha256'], k
nb = sum(len(fs) for _, _, fs in os.walk(D))
assert nb <= 512, nb
print(f'{nb} fichiers, {len(idx)} sons dans le paquet ({o} octets), empreintes conformes')
