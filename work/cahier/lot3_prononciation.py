# V3 §8 · prononciation pour un public francophone : plus de comparaison avec l'anglais, l'espagnol, l'italien ou l'allemand.
# On décrit le geste (place de la langue, vibration de la gorge). Les conventions de translittération (th, dh, kh) restent.
# Chaque remplacement doit trouver son texte (sinon arrêt) ; rejouable : un texte déjà remplacé est ignoré.
import json, pathlib
RACINE = pathlib.Path(__file__).resolve().parents[2] / 'app/content/fr'
TH = "la pointe de la langue posée légèrement entre les dents, l'air passe sans que la gorge vibre"
DH = "la même position que ث, mais la gorge vibre"
REMPLACEMENTS = {
    'seances/A-003.json': [
        ("thā' : le son th de l'anglais « think » (trois points dessus)", "thā' : %s (trois points dessus)" % TH),
        ("son th de l'anglais « think », langue entre les dents ; trois points dessus", "%s ; trois points dessus" % TH),
        ("Quelle lettre se lit comme le « th » de « think » ?", "Pour quelle lettre pose-t-on la pointe de la langue entre les dents, sans que la gorge vibre ?"),
        ("Comme le th de l'anglais « think » : le bout de la langue entre les dents, sans voix.", "Placez légèrement la pointe de la langue entre les dents. Laissez passer l'air sans faire vibrer la gorge. Posez deux doigts sur la gorge : rien ne vibre."),
    ],
    'seances/A-004.json': [
        ("khā' : son rauque et soufflé, comme la jota espagnole ; ce n'est pas un r (un point dessus)", "khā' : son rauque et soufflé, l'air frotte au fond du palais ; ce n'est pas un r (un point dessus)"),
        ("son rauque et soufflé au fond de la bouche, comme la jota espagnole (ce n'est pas un r) ; un point dessus", "son rauque et soufflé : l'air frotte au fond du palais, sans que la gorge vibre (ce n'est pas un r) ; un point dessus"),
        ("Quelle lettre se lit comme la jota espagnole ?", "Quelle lettre a un son rauque et soufflé, l'air frottant au fond du palais ?"),
    ],
    'seances/A-005.json': [
        ("dhāl : le th de l'anglais « this » (un point dessus)", "dhāl : %s (un point dessus)" % DH),
        ("son th de l'anglais « this », langue entre les dents ; un point dessus", "%s ; un point dessus" % DH),
        ("Attention : ذ (dhāl, « this ») et ث (thā', « think ») se prononcent tous deux la langue entre les dents. ذ est sonore, ث est soufflé.",
         "Attention : ذ (dhāl) et ث (thā') se prononcent tous deux la pointe de la langue entre les dents. Posez doucement deux doigts sur la gorge : avec ذ, elle vibre ; avec ث, rien ne vibre. Écoutez, imitez, puis comparez."),
        ("Écoutez le mot : entendez-vous د (d) ou ذ (th de « this ») ?", "Écoutez le mot : entendez-vous د (d) ou ذ (langue entre les dents) ?"),
        ("Quelle lettre se lit comme le « th » de « this » ?", "Pour quelle lettre pose-t-on la langue entre les dents en faisant vibrer la gorge ?"),
        ("ذ (dhāl) ; ث est le « th » de « think ».", "ذ (dhāl) : langue entre les dents, gorge qui vibre. ث : même position, gorge immobile."),
        ("Comme le th de l'anglais « this » : la langue entre les dents, avec la voix.", "Gardez la position de ث (la pointe de la langue entre les dents), puis faites vibrer la gorge en laissant passer l'air."),
    ],
    'seances/A-006.json': [
        ("r roulé : la pointe de la langue frappe vite, juste derrière les dents du haut (comme en espagnol ou en italien) ; pas de point", "r roulé : la pointe de la langue frappe vite, juste derrière les dents du haut ; pas de point"),
        ("ز (z) et ذ (th de « this ») ont tous deux", "ز (z) et ذ (langue entre les dents) ont tous deux"),
        ("r à l'anglaise, sans toucher le palais", "r sans toucher le palais, la langue retenue en arrière"),
        ("C'est un r roulé du bout de la langue, comme en espagnol ou en italien.", "C'est un r roulé : la pointe de la langue frappe une ou deux fois juste derrière les dents du haut."),
    ],
    'seances/A-007.json': [
        ("ث se dit la langue entre les dents (« think »).", "ث se dit la pointe de la langue entre les dents, sans que la gorge vibre."),
        ("ثَوْبٌ : th de « think ».", "ثَوْبٌ : langue entre les dents, donc ث."),
        ("ثَلَاثَةٌ (thalāthatun) : th de l'anglais « think », donc ث.", "ثَلَاثَةٌ (thalāthatun) : langue entre les dents, gorge immobile, donc ث."),
    ],
    'seances/A-014.json': [
        ("hā' : un h léger et expiré, comme en anglais « house »", "hā' : un h léger que l'on entend : un simple souffle expiré"),
        ("ه est un souffle léger, comme le h anglais de « house » ; ح est un souffle forcé, du fond de la gorge.", "ه est un souffle léger que l'on entend (le h du français, lui, ne se prononce pas) ; ح est un souffle forcé, du fond de la gorge."),
    ],
    'seances/A-015.json': [
        ('"th de « think »"', '"langue entre les dents, gorge immobile"'),
        ('"th de « this »"', '"langue entre les dents, gorge qui vibre"'),
        ('"jota espagnole"', '"air qui frotte au fond du palais"'),
        ("ث think · ذ this · خ jota ·", "ث gorge immobile · ذ gorge qui vibre · خ air au fond du palais ·"),
    ],
    'alphabet.json': [
        ('"th de l\'anglais « think »."', '"Placez légèrement la pointe de la langue entre les dents. Laissez passer l\'air sans faire vibrer la gorge."'),
        ("Ne pas confondre avec ه (h léger) ni خ (son rauque, comme la jota espagnole).", "Ne pas confondre avec ه (h léger) ni خ (son rauque, l'air frotte au fond du palais)."),
        ("Son rauque et soufflé, comme la jota espagnole ou le « ch » allemand de « Bach ». Ce n'est pas un r", "Son rauque et soufflé : l'air frotte au fond du palais, sans que la gorge vibre. Ce n'est pas un r"),
        ('"th de l\'anglais « this »."', '"Gardez la position de ث, puis faites vibrer la gorge en laissant passer l\'air."'),
        ("r roulé, du bout de la langue (comme en espagnol).", "r roulé : la pointe de la langue frappe derrière les dents du haut."),
        ("dh épais : le th de « this », prononcé grave.", "dh épais : la position de ذ (langue entre les dents, gorge qui vibre), avec un son plus grave."),
        ("h léger et expiré, comme dans l'anglais « house ».", "h léger que l'on entend : un simple souffle expiré (le h du français, lui, ne se prononce pas)."),
    ],
}
for fichier, paires in REMPLACEMENTS.items():
    p = RACINE / fichier
    brut = p.read_text(encoding='utf8')
    texte = json.dumps(json.loads(brut), ensure_ascii=False)
    for vieux, neuf in paires:
        v, n = json.dumps(vieux, ensure_ascii=False)[1:-1], json.dumps(neuf, ensure_ascii=False)[1:-1]
        if vieux.startswith('"'): v, n = vieux, neuf  # chaîne entière, guillemets compris
        if n in texte and v not in texte: continue
        assert texte.count(v) >= 1, (fichier, vieux)
        texte = texte.replace(v, n)
    p.write_text(json.dumps(json.loads(texte), ensure_ascii=False, indent=2 if '\n  "' in brut[:200] else 1) + '\n', encoding='utf8')
    print(fichier, ':', len(paires), 'remplacements')
