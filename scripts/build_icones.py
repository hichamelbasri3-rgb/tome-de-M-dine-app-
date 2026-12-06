"""Construit app/icones.js : icônes Tabler (licence MIT) + dessins originaux.
Usage : python3 -I scripts/build_icones.py <dossier icons/outline du paquet npm @tabler/icons>
(npm pack @tabler/icons, puis décompresser). Le fichier produit est enregistré dans le dépôt :
l'application n'a besoin d'aucun paquet pour fonctionner."""
import json, re, sys, pathlib

SRC = pathlib.Path(sys.argv[1])
RACINE = pathlib.Path(__file__).resolve().parent.parent

# Icônes d'interface : clé → nom Tabler
UI = {
    'son': 'volume', 'fermer': 'x', 'coche': 'check', 'fleche': 'arrow-right', 'retour': 'arrow-left',
    'bas': 'chevron-down', 'droite': 'chevron-right', 'gauche': 'chevron-left', 'lecture': 'player-play',
    'refaire': 'repeat', 'cible': 'target', 'synthese': 'hierarchy-3', 'parole': 'message-circle', 'regle': 'ruler-2',
    'lien': 'link', 'attention': 'alert-triangle', 'trace': 'writing', 'articulation': 'dental',
    'cartes': 'cards', 'livre': 'book', 'calendrier': 'calendar-week', 'reglages': 'adjustments-horizontal',
    'accueil': 'home-2', 'lexique': 'vocabulary', 'progres': 'chart-line', 'alphabet': 'alphabet-arabic',
    'question': 'help-circle', 'main': 'hand-stop', 'ampoule': 'bulb', 'telecharger': 'download', 'envoyer': 'upload',
    'melanger': 'arrows-shuffle', 'cadenas': 'lock', 'etincelle': 'sparkles', 'horloge': 'clock', 'oreille': 'ear',
    'micro': 'microphone', 'stop': 'player-stop', 'imprimer': 'printer', 'tableau': 'table', 'famille': 'binary-tree', 'album': 'library-photo',
}
# Images des mots (contenu) : émoji du contenu → (icône, nom français pour les lecteurs d'écran)
IMAGES = {
    '🧑': ('user', 'une personne'), '🕌': ('building-mosque', 'une mosquée'), '🥛': ('milk', 'du lait'),
    '⭐': ('star', 'une étoile'), '🔑': ('key', 'une clé'), '📖': ('book', 'un livre'), '🐪': ('*chameau', 'un chameau'),
    '👨': ('man', 'un homme'), '🪨': ('*pierre', 'une pierre'), '🚪': ('door', 'une porte'), '🏠': ('home', 'une maison'),
    '👦': ('mood-kid', 'un garçon'), '🛏': ('bed', 'un lit'), '🪑': ('*chaise', 'une chaise'), '🖊': ('ballpen', 'un stylo'),
    '🐕': ('dog', 'un chien'), '⚕': ('stethoscope', 'un médecin'), '🐎': ('horse', 'un cheval'), '👕': ('shirt', 'une chemise'),
    '⌚': ('device-watch', 'une montre'), '🧑‍🎓': ('school', 'un étudiant'), '🧑‍🏫': ('chalkboard', 'un enseignant'),
    '🧑‍⚕': ('stethoscope', 'un médecin'), '👜': ('shopping-bag', 'un sac'),
    '🎓': ('school', 'un étudiant'), '🏫': ('chalkboard', 'un enseignant'), '🫏': ('*ane', 'un âne'), '🐓': ('*coq', 'un coq'),
    '🛒': ('shopping-cart', 'un marché'), '🐟': ('fish', 'un poisson'), '🌳': ('tree', 'un arbre'), '✈': ('plane', 'un avion'),
    '🐈': ('cat', 'un chat'), '🍞': ('bread', 'du pain'), '📒': ('notebook', 'un cahier'), '👂': ('ear', 'une oreille'),
    '🌸': ('flower', 'une fleur'), '🏡': ('home-2', 'une demeure'), '☀': ('sun', 'le soleil'), '🤒': ('mood-sick', 'malade'),
    '🥚': ('egg', 'un œuf'), '🩺': ('stethoscope', 'un médecin'), '🍽': ('tools-kitchen-2', 'un restaurant'),
    '✉': ('mail', 'une enveloppe'), '👁': ('eye', 'un œil'), '🐘': ('*elephant', 'un éléphant'), '🌙': ('moon', 'la lune'),
    '🏙': ('building-skyscraper', 'une ville'), '☕': ('coffee', 'du café'), '💧': ('droplet', "de l'eau"), '✋': ('hand-stop', 'une main'),
    '🇫🇷': ('*fr', 'la France'), '🇮🇳': ('*in', "l'Inde"), '🇸🇦': ('*sa', "l'Arabie saoudite"), '🇨🇳': ('*cn', 'la Chine'),
    '🇯🇵': ('*jp', 'le Japon'), '🇺🇸': ('*us', 'les États-Unis'), '🇹🇷': ('*tr', 'la Turquie'),
}
# Dessins originaux (même trait que les icônes Tabler : 24 × 24, trait 2, bouts arrondis)
P = lambda *ds: ''.join(f'<path d="{d}"/>' for d in ds)
CADRE = '<rect x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="none" stroke-width="1.2" opacity=".35"/>'
def drapeau(corps): return f'<g stroke="none">{corps}</g>' + CADRE
DESSINS = {
    'chameau': P('M3.5 14c0-3 1.4-5 3.2-5 1.4 0 2 1.5 3.1 1.5 1.2 0 1.8-2 3.4-2 1.7 0 2.8 2 2.8 4',
                 'M16 12.5l1.6-6.3c.2-.7.8-1.2 1.5-1.2h1.2l.7 1.3-1.3.5-1.1 6.2c-.2 1.2-1.2 2-2.4 2h-10.7c-1.1 0-2-.4-2-1',
                 'M6 15v5', 'M8.5 15v5', 'M13.5 15v5', 'M16 15v5', 'M3.6 12.6l-1.1 2'),
    'ane': P('M4 12.5c0-1.9 1.3-3.5 3-3.5h7.5l2-3 3 1.5c.8.4 1.1 1.4.6 2.1l-.5.7c-.4.5-1.1.6-1.6.2l-1.2-.7-.3 2.7c-.2 1.4-1.3 2.5-2.7 2.5h-6.8c-1.7 0-3-1.1-3-2.5z',
             'M16.5 6l-.6-3.2', 'M17.7 6.6l1-3.2', 'M6.5 15v5', 'M9 15v5', 'M12.3 15v5', 'M14.5 15v5', 'M4 12l-1.3 3'),
    'coq': P('M8 9c-2 0-3 1.6-3 3.5 0 3 2.5 5.5 6 5.5s6-2 6-6', 'M17 12c.5-3 2-5 4-6-1 2.5-.8 4 0 5.5-1.4-.1-2.6.5-4 .5',
             'M8 9v-2.5a2 2 0 1 1 4 0v3.5', 'M8.5 4.8l.2-1.8 1 .9.7-1.4.6 1.5.8-.5-.2 1.5', 'M8 6.5l-1.7.7 1.7.6',
             'M10 18v3', 'M13 18v3', 'M9 21h2', 'M12 21h2'),
    'elephant': P('M3.6 18.4c.8.5 1.7.2 2-.6.5-1.5.4-3.3.9-4.6 1 .6 2.5 1.2 4.5 1.4v5.4h2.5v-4.5h5v4.5h2.5v-8.5c0-2.6-2.1-4.5-4.7-4.5h-5.8c-1.2-1-2.6-1.5-4-1.4-1.8.2-3 1.8-3 3.7 0 2.2.5 4.7.1 7-.1.7-.2 1.5 0 2.1z',
                  'M9 7.5c2.2.1 3.4 2 2.8 4.8-1.2.1-2.2-.4-2.8-1.2', 'M6.3 9.2h.01', 'M21 11l1 2'),
    'pierre': P('M5 17.5l-1-4c-.4-1.7.4-3.5 2-4.2l4.2-1.9c1.2-.5 2.6-.4 3.7.3l4.7 2.9c1.1.7 1.7 2 1.5 3.3l-.4 2.6c-.2 1.4-1.4 2.5-2.8 2.5h-10.3c-.7 0-1.4-.6-1.6-1.5z',
                'M10.5 7.4l1.5 4.1 8 1.5', 'M12 11.5l-3 7.5'),
    'chaise': P('M7 3h10v8h-10z', 'M5.5 11h13v2.5h-13z', 'M7 13.5v7.5', 'M17 13.5v7.5', 'M7 7h10'),
    'fr': drapeau('<rect x="2.5" y="5.5" width="6.4" height="13" fill="#2b4aa8"/><rect x="8.9" y="5.5" width="6.3" height="13" fill="#fff"/><rect x="15.2" y="5.5" width="6.3" height="13" fill="#d6363e"/>'),
    'in': drapeau('<rect x="2.5" y="5.5" width="19" height="4.4" fill="#f29a35"/><rect x="2.5" y="9.9" width="19" height="4.3" fill="#fff"/><rect x="2.5" y="14.2" width="19" height="4.3" fill="#1f8a42"/><circle cx="12" cy="12" r="1.6" fill="none" stroke="#24308f" stroke-width=".7"/>'),
    'sa': drapeau('<rect x="2.5" y="5.5" width="19" height="13" fill="#1c6b3d"/><path d="M6.5 10h11M7.5 12h9" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-dasharray="1.6 1"/><path d="M6.5 14.8h10l1-.8" stroke="#fff" stroke-width=".9" fill="none" stroke-linecap="round"/>'),
    'cn': drapeau('<rect x="2.5" y="5.5" width="19" height="13" fill="#d8312a"/><path d="M6.2 7.4l.6 1.7h1.8l-1.5 1 .6 1.7-1.5-1-1.5 1 .6-1.7-1.5-1h1.8z" fill="#ffd84a"/><circle cx="9.6" cy="7.6" r=".45" fill="#ffd84a"/><circle cx="10.6" cy="9" r=".45" fill="#ffd84a"/><circle cx="10.6" cy="10.8" r=".45" fill="#ffd84a"/><circle cx="9.6" cy="12" r=".45" fill="#ffd84a"/>'),
    'jp': drapeau('<rect x="2.5" y="5.5" width="19" height="13" fill="#fff"/><circle cx="12" cy="12" r="3.6" fill="#c8202f"/>'),
    'us': drapeau('<rect x="2.5" y="5.5" width="19" height="13" fill="#fff"/>' + ''.join(f'<rect x="2.5" y="{5.5 + k * 2.6:.1f}" width="19" height="1.3" fill="#c22d3a"/>' for k in range(5)) + '<rect x="2.5" y="5.5" width="8.5" height="7" fill="#2a3f86"/>'),
    'tr': drapeau('<rect x="2.5" y="5.5" width="19" height="13" fill="#d7262f"/><circle cx="10.3" cy="12" r="3.4" fill="#fff"/><circle cx="11.2" cy="12" r="2.7" fill="#d7262f"/><path d="M14.6 12l1.9-.6-1.2 1.6v-2l1.2 1.6z" fill="#fff"/>'),
}

def tabler(nom):
    t = (SRC / f'{nom}.svg').read_text()
    corps = re.findall(r'<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*/>', t)
    corps = [c for c in corps if 'stroke="none"' not in c]
    assert corps, nom
    return ''.join(re.sub(r'\s+', ' ', c).replace(' />', '/>') for c in corps)

T = {k: tabler(v) for k, v in UI.items()}
for e, (nom, _) in IMAGES.items():
    cle = nom.lstrip('*')
    T.setdefault(cle, DESSINS[cle] if nom.startswith('*') else tabler(nom))
images = {e: [nom.lstrip('*'), fr] for e, (nom, fr) in IMAGES.items()}

js = f"""// Icônes de l'application. Généré par scripts/build_icones.py : ne pas modifier à la main.
// Tracés « Tabler Icons » (licence MIT, voir icones-LICENCE.txt) ; animaux, pierre, chaise et drapeaux : dessins originaux.
const TRACES = {json.dumps(T, ensure_ascii=False, indent=0)};
// Image d'un mot du contenu : l'émoji noté dans le fichier de séance → [icône, nom français].
export const IMAGES = {json.dumps(images, ensure_ascii=False)};
const sansVariante = (e) => e.replace(/\\uFE0F/g, '');
export const imageDe = (e) => IMAGES[sansVariante(e || '')] || null;
// Élément SVG d'une icône (tracés fixes : aucune donnée de l'utilisateur).
export function icone(nom, classe = 'icone', titre = null) {{
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  e.setAttribute('viewBox', '0 0 24 24'); e.setAttribute('class', classe);
  e.setAttribute('fill', 'none'); e.setAttribute('stroke', 'currentColor'); e.setAttribute('stroke-width', '1.6');
  e.setAttribute('stroke-linecap', 'round'); e.setAttribute('stroke-linejoin', 'round');
  if (titre) {{ e.setAttribute('role', 'img'); e.setAttribute('aria-label', titre); }} else e.setAttribute('aria-hidden', 'true');
  e.innerHTML = TRACES[nom] || '';
  return e;
}}
// Image d'un mot : icône dessinée ; plusieurs émojis séparés par une espace : côte à côte ; émoji inconnu : rendu tel quel (texte).
export function image(e, classe = 'icone image') {{
  const x = imageDe(e);
  if (!x && /\\s/.test(e.trim())) {{ const s = document.createElement('span'); s.className = 'images'; s.append(...e.trim().split(/\\s+/).map((p) => image(p, classe))); return s; }}
  if (!x) {{ const s = document.createElement('span'); s.textContent = e; return s; }}
  return icone(x[0], classe + (x[0].length === 2 ? ' drapeau' : ''), x[1]);
}}
"""
(RACINE / 'app' / 'icones.js').write_text(js)
(RACINE / 'app' / 'icones-LICENCE.txt').write_text('Tracés d\'icônes : Tabler Icons (https://tabler.io/icons)\n\n' + (SRC.parent.parent / 'LICENSE').read_text())
print(len(T), 'icônes ;', len(images), 'images')
