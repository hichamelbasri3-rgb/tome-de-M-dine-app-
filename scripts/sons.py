"""Modèles sonores de MADINA (MAD-009) : fabrication, import et vérification des fichiers son.

Un modèle sonore = un fichier MP3 dans app/sons/, décrit dans app/content/fr/sons.json (texte arabe, provenance,
droits, durée, empreinte, statut). Une synthèse reste « provisoire » tant qu'un arabophone ne l'a pas validée (MAD-004).

  python3 -I scripts/sons.py test                          contrôles du convertisseur arabe → phonèmes
  venv/bin/python -I scripts/sons.py produire --modele <VoxCPM2> --whisper <faster-whisper-large-v3> [--lot lettres|mots] [--refaire id,…]
                                                           voix F (MAD-013) : synthèse locale, contrôles, reprises, studio, MP3
  python3 -I scripts/sons.py ecoute                        page d'écoute (douteux d'abord) pour l'arabophone (MAD-004)
  python3 -I scripts/sons.py importer <dossier> --source … --licence … --auteur …
                                                           enregistrements humains nommés <id>.<ext> (remplacent la synthèse)
  python3 -I scripts/sons.py valider <id> [<id>…] --par <nom>   écoute faite par un arabophone : statut « valide »
  python3 -I scripts/sons.py verifier                      chaque cible : fichier présent, décodable, non vide, non muet, empreinte juste

Rien n'est envoyé à un service extérieur : la synthèse tourne sur la machine (modèle téléchargé une fois, avec accord).
"""
import csv
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import unicodedata

RACINE = pathlib.Path(__file__).resolve().parent.parent
DOSSIER = RACINE / 'app' / 'sons'
CATALOGUE = RACINE / 'app' / 'content' / 'fr' / 'sons.json'
# Voix F (MAD-012, choisie par le propriétaire le 17 décembre 2026) : VoxCPM2 local, clonage « fidèle » de sa référence.
REFERENCE_F = RACINE / 'docs' / 'audits' / 'MAD-012_voix' / 'F' / 'reference.wav'
# MAD-013 : la production clone une « liste » récitée par F (elle-même clonée de REFERENCE_F) : timbre plus régulier sur
# les syllabes et les mots seuls que le paragraphe d'origine (essai du 17 décembre 2026, MAD-013_livraison.md).
REFERENCE_PROD = RACINE / 'docs' / 'audits' / 'MAD-013_reference.wav'
# Liste choisie parmi 4 (2 textes × seeds 6606 / 6607) : la plus posée, riche en ع et ق, transcrite en entier ; une référence
# coupée avant la fin fait « finir la liste » au début de chaque son (écarté).
TEXTE_PROD = 'عَ. عُ. عِ. عَا. عُو. عِي. أَعْ. قَ. قُ. قِ. قَا. قُو. قِي. أَقْ. عَمَلٌ. صَبَاحٌ. طَعَامٌ. ضَيْفٌ.'
VOIX = {
    'nom': 'F, présentatrice (VoxCPM2, Voice Design, MAD-012)',
    'modele': 'openbmb/VoxCPM2, révision 7936080b41163874f38610f46f438e2c0757f9fd',
    'licence': 'Apache-2.0 (modèle VoxCPM2) ; voix entièrement synthétique, aucune personne réelle',
    'reference': 'docs/audits/MAD-012_voix/F/reference.wav (seed 6606) ; production clonée de docs/audits/MAD-013_reference.wav (liste récitée par F, seed 6606)',
    'reglages': '30 étapes, cfg 2,0, clonage fidèle (référence + sa transcription), traitement studio, MP3 44,1 kHz 96 kb/s',
}

# ---------- Arabe vocalisé → phonèmes (alphabet d'espeak-ng « ar ») ----------
# MAD-013 : la voix F lit le texte vocalisé ; ce convertisseur sert de contrôle (chaque lettre a sa voyelle, son soukoun
# ou sa chadda : un texte incomplet est refusé, rien n'est deviné) et donne la prononciation attendue au catalogue.
# Écrit pour MADINA : espeak-ng supprime le tanwīn et allonge une syllabe brève isolée (حَ → ħaːʔ), ce qui
# trahirait la leçon. Ici, chaque signe écrit est prononcé ; un signe inconnu arrête tout (rien d'inventé).
# MAD-011 : tā’ marbūṭa, article (lettres solaires et lunaires), hamzat al-waṣl (prononcée en tête, liée ailleurs),
# alif maqṣūra, alif madda, alif de prolongation sans fatha écrite (écriture des livres), alif muet après wāw final.
CONS = {'ب': 'b', 'ت': 't', 'ث': 'θ', 'ج': 'dʒ', 'ح': 'ħ', 'خ': 'χ', 'د': 'd', 'ذ': 'ð', 'ر': 'r', 'ز': 'z', 'س': 's',
        'ش': 'ʃ', 'ص': 'sˤ', 'ض': 'dˤ', 'ط': 'tˤ', 'ظ': 'ðˤ', 'ع': 'ʕ', 'غ': 'ɣ', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l',
        'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'j', 'ء': 'ʔ', 'أ': 'ʔ', 'إ': 'ʔ', 'ؤ': 'ʔ', 'ئ': 'ʔ', 'ة': 't'}
VOY = {'َ': 'a', 'ُ': 'u', 'ِ': 'i'}
TANWIN = {'ً': 'an', 'ٌ': 'un', 'ٍ': 'in'}
SUKUN, CHADDA, ALIF, ALIF_SUSCRIT, WASLA, MADDA, MAQSURA = 'ْ', 'ّ', 'ا', 'ٰ', 'ٱ', 'آ', 'ى'
SIGNES = set(VOY) | set(TANWIN) | {SUKUN, CHADDA, ALIF_SUSCRIT}
PONCT = '؟?.!'
PAUSE = '،,:—←→≠/'  # pause intérieure (ponctuation, flèches et signes des schémas) : le mot suivant repart comme en tête (hamzat al-waṣl prononcée)


def grappes(mot):
    """Lettre + ses signes : [(lettre, [signes])] ; un caractère inconnu arrête tout."""
    g = []
    for c in mot:
        if c in SIGNES:
            if not g:
                raise ValueError(f'signe sans lettre dans {mot!r}')
            g[-1][1].append(c)
        elif c in CONS or c in (ALIF, WASLA, MADDA, MAQSURA):
            g.append((c, []))
        else:
            raise ValueError(f'lettre non traitée : {c!r} dans {mot!r}')
    return g


def unites_de(mot, tete=True):
    """Mot vocalisé → [(consonne, voyelle)] ; voyelle '' = soukoun, 'aː' longue, 'ai' diphtongue, 'an' tanwīn.
    tete : le mot commence l'énoncé (ou suit une pause) ; sinon l'alif de liaison (waṣl) se tait."""
    g, u, article = grappes(mot), [], False
    sans = lambda s: not any(x in s for x in (*VOY, *TANWIN, SUKUN, ALIF_SUSCRIT))
    # alif sans signe suivi du lām de l'article (lām sans voyelle) : waṣl, pas une ā longue (وَالْبَيْتُ, بِالشَّمْسِ)
    lam_article = lambda k: k < len(g) and g[k][0] == 'ل' and not any(x in g[k][1] for x in (*VOY, *TANWIN)) and k + 1 < len(g)
    k = 0
    while k < len(g):
        c, s = g[k]
        k += 1
        if c == MADDA:  # آ = hamza + ā longue
            u.append(('ʔ', 'aː'))
            continue
        # alif sans signe après une voyelle, devant une consonne à soukoun : waṣl au milieu du mot (الِاجْتِمَاعِيُّ)
        if c in (ALIF, WASLA) and u and sans(s) and u[-1][1] in ('a', 'i', 'u') and k < len(g) and SUKUN in g[k][1]:
            continue
        if c in (ALIF, WASLA) and (not u or sans(s) and lam_article(k) and u[-1][1] in ('a', 'i', 'u')):
            article = lam_article(k)
            if not u and tete:  # en tête : hamza d'appui
                v = next((VOY[x] for x in s if x in VOY), None)
                u.append(('ʔ', v or ('a' if article else 'i')))
            continue  # ailleurs : muet, la consonne suivante se lie à ce qui précède
        if c in (ALIF, MAQSURA):
            if not u:
                raise ValueError(f'alif inattendu dans {mot!r}')
            p, v = u[-1]
            if v == 'an':  # support du tanwīn -an (كِتَابًا, هُدًى)
                continue
            if v in ('a', None):  # alif de prolongation (fatha écrite ou sous-entendue)
                u[-1] = (p, 'aː')
                continue
            if v == 'uː' and c == ALIF and k == len(g):  # alif muet après wāw final (كَتَبُوا)
                continue
            raise ValueError(f'alif inattendu après {p}{v} dans {mot!r}')
        cons, voy, double = CONS[c], None, CHADDA in s
        for x in s:
            if x == SUKUN:
                voy = ''
            elif x == ALIF_SUSCRIT:
                voy = 'aː'
            elif x in VOY:
                voy = VOY[x]
            elif x in TANWIN:
                voy = TANWIN[x]
        if c == 'ة' and voy is None and k == len(g):  # tā’ marbūṭa sans signe, en fin : h à la pause
            cons, voy = 'h', ''
        if c == 'ل' and article and voy is None:  # lām de l'article : muette devant une lettre doublée (solaire)
            article = False
            if CHADDA in g[k][1]:
                continue
            voy = ''
        article = False
        # و / ي sans voyelle propre : voyelle longue après damma / kasra, diphtongue après fatha
        if voy in (None, '') and c in 'وي' and u and u[-1][1] in ('u', 'i', 'a'):
            v = u[-1][1]
            if (c, v) in (('و', 'u'), ('ي', 'i')):
                u[-1] = (u[-1][0], v + 'ː')
                continue
            if v == 'a' and not (k < len(g) and g[k][0] in (ALIF, MAQSURA)):
                u[-1] = (u[-1][0], 'a' + ('u' if c == 'و' else 'i'))
                continue
        if voy is None and not (k < len(g) and g[k][0] in (ALIF, MAQSURA) and sans(g[k][1])):
            raise ValueError(f'consonne sans signe : {c!r} dans {mot!r} (écrire la voyelle ou le soukoun)')
        if double:
            u.append((cons, ''))
        u.append((cons, voy))
    return u


def syllabes_de(mot, tete=True):
    """Un mot vocalisé → (consonnes liées au mot précédent, [(attaque, noyau, coda)])."""
    orphelines, syl = '', []
    for cons, voy in unites_de(mot, tete):
        if voy is None:
            raise ValueError(f'voyelle manquante dans {mot!r}')
        if voy == '':
            if syl:
                syl[-1][2] += cons
            elif tete:
                raise ValueError(f'mot qui commence par deux consonnes : {mot!r}')
            else:
                orphelines += cons  # waṣl : la consonne ferme la syllabe du mot précédent
            continue
        fin = voy in ('an', 'un', 'in')
        syl.append([cons, voy[0] if fin else voy, 'n' if fin else ''])
    if not syl:
        raise ValueError(f'mot sans voyelle : {mot!r}')
    return orphelines, syl


def accent(syl):
    """Indice de la syllabe accentuée (arabe classique, non pausal) : pénultième lourde, sinon antépénultième."""
    if len(syl) == 1:
        return 0
    lourde = lambda s: len(s[1]) > 1 or bool(s[2])  # voyelle longue, diphtongue ou syllabe fermée
    if lourde(syl[-2]) or len(syl) == 2:
        return len(syl) - 2
    return len(syl) - 3


def allah(m, tete):
    """Nom de Dieu (lām emphatique, ā longue souvent non écrite) : (consonnes liées, reste) ou None."""
    nu = re.sub('[ً-ْٰ]', '', m)
    fin = {'ُ': 'u', 'ِ': 'i', 'َ': 'a'}.get(next((x for x in reversed(m) if x in VOY), ''), '')
    if nu == 'الله':
        return ('', 'ʔallˤˈaːh' + fin) if tete else ('l', 'lˤˈaːh' + fin)
    if nu == 'لله':
        return '', 'lillˤˈaːh' + fin
    return None


def phonemes(texte):
    """Texte arabe vocalisé (un ou plusieurs mots) → chaîne de phonèmes pour la voix."""
    texte = re.sub('[٠-٩]', '', unicodedata.normalize('NFC', texte))  # chiffre à côté du nom du nombre : le mot suffit
    question = bool(re.search(r'[؟?]\s*$', texte))
    texte = re.sub(r'[.!؟?](?=\s*\S)', ' , ', texte)  # fin de phrase à l'intérieur d'un texte : pause
    for p in PAUSE:
        texte = texte.replace(p, ' , ')
    sortie, tete, avant = [], True, ''
    for brut in texte.split():
        m = brut.strip(PONCT)
        if m == ',':
            if sortie and sortie[-1] != ',':
                sortie.append(',')
            tete = True
            continue
        if not m:
            continue
        a = allah(m, tete)
        if a:
            orph, corps = a
        else:
            orph, syl = syllabes_de(m, tete)
            k = accent(syl)
            corps = ''.join(x + ('ˈ' if j == k else '') + v + c for j, (x, v, c) in enumerate(syl))
        if orph:  # waṣl : liée au mot précédent (voyelle longue abrégée ; voyelle d'appui après une consonne)
            prec = sortie.pop()
            if prec.endswith('ː'):
                prec = prec[:-1]
            elif prec[-1] not in 'aiu':
                prec += 'a' if avant == 'مِنْ' else 'i'
            corps = prec + orph + corps
        sortie.append(corps)
        tete, avant = False, m
    while sortie and sortie[-1] == ',':
        sortie.pop()
    if not sortie:
        raise ValueError(f'rien à prononcer : {texte!r}')
    return ' '.join(sortie).replace(' ,', ',') + ('?' if question else '.')


def test():
    attendu = {
        'حَ': 'ħˈa.', 'خِ': 'χˈi.', 'جُ': 'dʒˈu.', 'حَا': 'ħˈaː.', 'خُو': 'χˈuː.', 'جِي': 'dʒˈiː.',
        'جِيمٌ': 'dʒˈiːmun.', 'حَاءٌ': 'ħˈaːʔun.', 'خَاءٌ': 'χˈaːʔun.',
        'خَالٌ': 'χˈaːlun.', 'حَالٌ': 'ħˈaːlun.', 'جَيْبٌ': 'dʒˈaibun.', 'تَحْتَ': 'tˈaħta.',
        'مِفْتَاحٌ': 'miftˈaːħun.', 'بِخَيْرٍ': 'biχˈairin.', 'حَبِيبٌ': 'ħabˈiːbun.', 'خَابَ': 'χˈaːba.',
        'مَا هَٰذَا؟': 'mˈaː hˈaːðaː?', 'كِتَابٌ': 'kitˈaːbun.', 'قَلَمٌ': 'qˈalamun.', 'مُحَمَّدٌ': 'muħˈammadun.',
        # MAD-011 : article, waṣl, tā’ marbūṭa, alif sans fatha écrite, nom de Dieu, pauses, chiffres
        'الْبَيْتُ': 'ʔalbˈaitu.', 'الشَّمْسُ': 'ʔaʃʃˈamsu.', 'فِي الْبَيْتِ': 'fˈilbˈaiti.', 'وَالْقَلَمُ': 'walqˈalamu.',
        'بِالْقَلَمِ': 'bilqˈalami.', 'مَدْرَسَةٌ': 'madrˈasatun.', 'مَدِينَة': 'madˈiːnah.', 'بابٌ': 'bˈaːbun.', 'إِلى': 'ʔˈilaː.',
        'هُدًى': 'hˈudan.', 'كَتَبُوا': 'kˈatabuː.', 'آمِنٌ': 'ʔˈaːminun.', 'اسْمٌ': 'ʔˈismun.', 'مَا اسْمُكَ؟': 'mˈasmˈuka?',
        'مِنْ الْبَيْتِ': 'mˈinalbˈaiti.', 'الْحَمْدُ لِلَّهِ': 'ʔalħˈamdu lillˤˈaːhi.', 'السَّلَامُ عَلَيْكُمْ': 'ʔassalˈaːmu ʕalˈaikum.',
        'التَّوَاصُلِ الِاجْتِمَاعِيِّ': 'ʔattawˈaːsˤuli lidʒtimaːʕˈijji.', 'كَيْفَ حَالُكَ — بِخَيْرٍ': 'kˈaifa ħˈaːluka, biχˈairin.',
        'قَلَمٌ ← الْقَلَمُ': 'qˈalamun, ʔalqˈalamu.', 'وَاحِدٌ ١': 'wˈaːħidun.', 'هَٰذَا حَجَرٌ.ذَٰلِكَ حَجَرٌ.': 'hˈaːðaː ħˈadʒarun, ðˈaːlika ħˈadʒarun.',
    }
    fautes = [f'{t} → {phonemes(t)} au lieu de {a}' for t, a in attendu.items() if phonemes(t) != a]
    for faux in ('حلم', 'ال', 'حَلxٌ', 'هذا', 'ذلِكَ', 'رْدٌ'):
        try:
            phonemes(faux)
            fautes.append(f'{faux} accepté sans signe')
        except ValueError:
            pass
    for t, j in (('ب بـ ـبـ ـب', 'بَاءٌ'), ('ا ن', 'أَلِفٌ، نُونٌ'), ('ة', 'تَاءٌ مَرْبُوطَةٌ'), ('إ', 'هَمْزَةٌ'),
                 ('الْـكِتَابُ', 'الْكِتَابُ'), ('بَيْتٌ', 'بَيْتٌ'), ('ـ', '')):
        if jouable(t) != j:
            fautes.append(f'jouable({t}) = {jouable(t)} au lieu de {j}')
    q = lambda v, d, *f: {'voyelle': v, 'duree': d, 'defauts': list(f)}
    b1, b2, l1, l2, l3 = q(0.3, 1.0), q(0.2, 1.0), q(0.4, 1.2), q(0.9, 1.3, 'timbre'), q(0.6, 0.9)
    if meilleure_paire([b1, b2], [l1, l2, l3]) != (b2, l1) or meilleure_paire([b1], [l2, l3]) is not None:
        fautes.append('meilleure_paire : mauvais choix')
    print('\n'.join(fautes) or f'convertisseur : {len(attendu)} cas justes, signes manquants refusés')
    return not fautes


# ---------- Inventaire (MAD-011) : tout l'arabe que l'application fait entendre, tiré du contenu actuel ----------
CONTENU = RACINE / 'app' / 'content' / 'fr'
INVENTAIRE = RACINE / 'docs' / 'audits' / 'MAD-011_inventaire.csv'
AR = re.compile(r'[ء-ي]')
LATIN = re.compile(r'[A-Za-zÀ-ÿ]')
FRAGMENT = re.compile(r'([؀-ۿ][؀-ۿ\sً-ْٰ،؟]*)')  # même découpage que mixte() dans app.js
# Champs où l'application pose un haut-parleur ou lance la lecture (app.js : boutonSon, parler, suite, dictées) :
# le reste de l'arabe affiché s'écoute en le touchant (rendreEcoutable).
BOUTONS = re.compile(r'(contenu\[\]\.(ar|audio|mot|paires\[\]\[\])|exemples_corriges\[\]\.items\[\]\.(ar|contraste\.ar)'
                     r'|aides\[\]\.exemple\.ar|\.(audio|modele|question)$|(exercices\[\]\.items|quiz|rappel|a_toi|inedite|devinette|album\.questions)(\[\])?\.ar$'
                     r'|compare\.paires\[\]\[\]|^S\.mots\[\]\.ar|^mots\.(mots|hors_livre)\[\]\.ar|^alphabet\.lettres\[\]\.(mots\[\]\.ar|exemple\.ar))')


def cle(t):
    """Même clé que le lecteur (app/lecteur.js) : NFC, ponctuation retirée, espaces réduits ; les signes restent."""
    return re.sub(r'\s+', ' ', re.sub(r'[؟?.!،,:;«»"“”✎٠-٩]', '', unicodedata.normalize('NFC', str(t)))).strip()


FORMES = {'ة': 'تَاءٌ مَرْبُوطَةٌ', 'ى': 'أَلِفٌ مَقْصُورَةٌ'}
SIEGES = {'أ': 'ء', 'إ': 'ء', 'ؤ': 'ء', 'ئ': 'ء', 'آ': 'ا'}
_NOMS = {}


def jouable(t):
    """Texte réellement lu (même règle que aJouer dans app.js) : une lettre ou une liste de lettres se lit par les noms
    (une lettre répétée sous ses formes : une fois), '' si une lettre n'a pas de nom ; un mot coupé par la tatouil se lit entier."""
    if not _NOMS:
        _NOMS.update({f['lettre']: f['nom_ar'] for f in json.loads((CONTENU / 'alphabet.json').read_text(encoding='utf-8'))['lettres']})
    l = [x.replace('ـ', '') for x in re.split(r'[\s/،,]+', t) if x]
    if not l or not all(re.fullmatch(r'[ءأ-ي]', x) for x in l):  # آ seul se lit « ʾā » (hamza longue), pas « alif »
        return t.replace('ـ', '')
    n = [FORMES.get(x) or _NOMS.get(SIEGES.get(x, x), '') for x in l]
    n = [x for i, x in enumerate(n) if not i or x != n[i - 1]]
    return '' if '' in n else '، '.join(n)


def exclusion(t):
    """Raison pour laquelle un texte arabe n'a pas de fichier, ou None s'il doit en avoir un."""
    if re.search(r'[_…]', t):
        return 'phrase à trou (jamais lue : la réponse s\'entendrait)'
    if not t:
        return 'rien à lire (trait de liaison ـ seul, ou lettre sans nom dans l\'alphabet)'
    if re.match(r'^\s*[\u0621-\u064A][\u064B-\u0650\u0651]*\u0652', t):
        return 'morceau de mot qui commence par un soukoun (le mot entier s\'écoute)'
    if re.search(r'[+=()0-9]', t):
        return 'schéma avec symboles (chaque mot a son propre son)'
    if ' ' in cle(t):
        return 'phrase : plus d\'un mot, pas de son (décision du propriétaire du 17 décembre 2026)'
    return None


def pistes_lettre(f):
    """Pistes d'une fiche de lettre (mêmes que pistesLettre et seriesSons dans app.js) : [(suffixe d'id, texte, usage)]."""
    l, B = f['lettre'], ['َ', 'ُ', 'ِ']
    p = [('nom', f['nom_ar'], 'nom')]
    # MAD-013 (décision du 17 décembre 2026) : les 7 positions (3 brèves, 3 longues, soukoun), puis tanwīn et chadda ;
    # ا et ء : cas adaptés (l'alif ne porte pas de voyelle ; la hamza longue s'écrit آ أُو إِي).
    if l == 'ا':
        return p + [(None, x, 'longue') for x in ('بَا', 'تَا', 'سَا')]
    if l == 'ء':
        return (p + [(s, x, 'breve') for s, x in zip(('a', 'u', 'i'), ('أَ', 'أُ', 'إِ'))]
                + [(s, x, 'longue') for s, x in zip(('aa', 'uu', 'ii'), ('آ', 'أُو', 'إِي'))] + [('as', 'بَأْ', 'soukoun')])
    return (p + [(s, l + v, 'breve') for s, v in zip(('a', 'u', 'i'), B)]
            + [(s, l + v, 'longue') for s, v in zip(('aa', 'uu', 'ii'), ('َا', 'ُو', 'ِي'))]
            + [('as', f'أَ{l}ْ', 'soukoun')]
            + [(s, x, 'tanwin') for s, x in zip(('un', 'an', 'in'), (f'{l}ٌ', f'{l}ًا', f'{l}ٍ'))]
            + [(s, x, 'chadda') for s, x in zip(('ac', 'uc', 'ic'), (f'أَ{l}َّ', f'أُ{l}ُّ', f'إِ{l}ِّ'))])


def inventaire():
    """Cibles écoutables : [{id, ar, cle, usage, mode, ou: {écrans}}] dédupliquées par clé du lecteur, plus les exclusions."""
    cibles, exclus, ancien = {}, {}, {cle(s['ar']): i for i, s in lire_catalogue()['sons'].items()}

    def ajouter(t, usage, ou, mode, ident=None):
        brut = unicodedata.normalize('NFC', t.replace('✎', '').strip())
        if not AR.search(cle(brut)):
            return
        t = jouable(brut)
        if t != brut and re.fullmatch(r'[\s/،,ء-يـ]+', brut):
            usage = 'nom'  # lettre(s) affichée(s) : on entend leur(s) nom(s)
        k = cle(t) or cle(brut)
        r = exclusion(t)
        if not r:
            try:
                phonemes(t)
            except ValueError as e:  # rien d'inventé : un texte sans toutes ses voyelles n'est pas lu
                r = f'voyelles incomplètes, non lu ({e})'
        if r:
            x = exclus.setdefault(k, {'ar': t or brut, 'raison': r, 'ou': set(), 'mode': mode})
            x['ou'].add(ou)
            if mode == 'bouton':
                x['mode'] = 'bouton'
            return
        if k not in cibles:
            ident = ident or ancien.get(k) or 'T' + hashlib.sha1(k.encode()).hexdigest()[:10]
            cibles[k] = {'id': ident, 'ar': t, 'cle': k, 'usage': usage, 'mode': mode, 'ou': set()}
        c = cibles[k]
        c['ou'].add(ou)
        if mode == 'bouton':
            c['mode'] = 'bouton'

    # 1. Alphabet : nom, syllabes (brèves, longues, soukoun, tanwīn, chadda), contrastes, mots des fiches
    alpha = json.loads((CONTENU / 'alphabet.json').read_text(encoding='utf-8'))
    # ا et ء en dernier : leurs pistes (بَا, أَ…) prennent l'identifiant de la syllabe de la lettre concernée
    for n, f in sorted(enumerate(alpha['lettres'], 1), key=lambda x: x[1]['lettre'] in 'اء'):
        for suffixe, t, usage in pistes_lettre(f):
            ajouter(t, usage, f'alphabet/{n}', 'bouton', suffixe and f'L{n:02d}.{suffixe}')
    for n, f in enumerate(alpha['lettres'], 1):  # contrastes après toutes les pistes : سَ garde l'identifiant de س
        for x in f.get('confusions', {}).get('son', []):
            for y in (f['lettre'], x):
                ajouter(f"{'أ' if y == 'ء' else y}َ", 'breve', f'alphabet/{n} (contraste)', 'bouton')
    # 2. Tout l'arabe du contenu : séances, épreuves, lexique
    def parcourir(o, chemin, ou):
        if isinstance(o, dict):
            for k2, v in o.items():
                parcourir(v, f'{chemin}.{k2}', ou)
            if chemin.endswith('contenu[]') and o.get('t') == 'decomposition' and o.get('sens'):
                ajouter(''.join(p['ar'] for p in o['parties']), 'mot', ou + ' (mot à mot)', 'bouton')
            if chemin.endswith('.album') and isinstance(o.get('ar'), str):
                ajouter(o['ar'].replace('\n', ' '), 'texte', ou + ' (album, texte entier)', 'bouton')
                for ligne in o['ar'].split('\n'):
                    ajouter(ligne, 'phrase', ou + ' (album)', 'bouton')
                    for w in ligne.split():
                        ajouter(w, 'mot', ou + ' (album, mot touché)', 'toucher')
        elif isinstance(o, list):
            for v in o:
                parcourir(v, chemin + '[]', ou)
        elif isinstance(o, str) and AR.search(o):
            if chemin.endswith('.album.ar'):
                return
            if LATIN.search(o):  # texte mêlé : chaque passage arabe s'affiche seul et se touche
                for frag in FRAGMENT.findall(o):
                    if AR.search(frag):
                        ajouter(frag, 'fragment', ou, 'toucher')
                return
            usage = 'mot' if ' ' not in o.strip() else 'phrase'
            ajouter(o, usage, ou, 'bouton' if BOUTONS.search(chemin) else 'toucher')
    for p in sorted((CONTENU / 'seances').glob('*.json')) + sorted((CONTENU / 'epreuves').glob('*.json')):
        parcourir(json.loads(p.read_text(encoding='utf-8')), 'S', p.stem)
    for n, f in enumerate(alpha['lettres'], 1):  # tout l'arabe des fiches (mots de position, exemples propres à la fiche)
        parcourir(f, 'alphabet.lettres[]', f'alphabet/{n}')
    for nom in ('mots', 'hors_livre', 'grammaire'):
        parcourir(json.loads((CONTENU / f'{nom}.json').read_text(encoding='utf-8')), nom, f'lexique/{nom}')
    # 3. Mots de découverte de l'alphabet (touchés pour être entendus)
    for s in json.loads((CONTENU / 'index.json').read_text(encoding='utf-8'))['seances']:
        for w in s.get('decouverte', {}):
            ajouter(w, 'mot', f"{s['id']} (mot de découverte)", 'bouton')
    return cibles, exclus


# ---------- Fichiers ----------
def sha(p):
    return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()


def mesure(fichier):
    """(durée en s, volume moyen en dB) d'un fichier décodé par ffmpeg ; lève une erreur s'il est illisible."""
    r = subprocess.run(['ffmpeg', '-v', 'info', '-nostats', '-i', str(fichier), '-af', 'volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True)
    if r.returncode:
        raise ValueError(f'illisible : {fichier} : {r.stderr.strip().splitlines()[-1:]}')
    d = re.search(r'time=(\d+):(\d+):([\d.]+)', r.stderr) or re.search(r'Duration: (\d+):(\d+):([\d.]+)', r.stderr)
    v = re.search(r'mean_volume: (-?[\d.]+) dB', r.stderr)
    if not (d and v):
        raise ValueError(f'mesure impossible : {fichier}')
    return round(int(d[1]) * 3600 + int(d[2]) * 60 + float(d[3]), 2), float(v[1])


# MAD-013 : voix F en 44,1 kHz, 96 kb/s mono (son « studio » ; environ 12 ko par son, hors ligne compris).
ENCODAGE = {'hz': '44100', 'debit': '96k'}


def vers_mp3(source, cible):
    """(Enregistrements humains, `importer`.) Normalise (mono, 44,1 kHz, volume EBU R128 −16 LUFS, 0,15 s de silence avant et après) puis encode en MP3."""
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-af',
                    'adelay=150:all=1,apad=pad_dur=0.15,loudnorm=I=-16:TP=-1.5:LRA=11', '-ac', '1', '-ar', ENCODAGE['hz'],
                    '-codec:a', 'libmp3lame', '-b:a', ENCODAGE['debit'], str(cible)], check=True)


# ---------- Durée des voyelles (contrôle brève / longue de « verifier ») ----------
# MAD-013 : aucune voyelle n'est retouchée (consigne du propriétaire : jamais étirer artificiellement) ; une prise dont la
# longue n'est pas nettement plus longue que la brève est refaite avec une autre seed.
RAPPORT_MIN = 1.2  # voyelle longue / voyelle brève (mesurées par voisement), contrôlé par « verifier »


def voisement(x, sr):
    """Trames de 10 ms (fenêtre 30 ms) : voisée si l'énergie est notable et l'autocorrélation périodique (70-400 Hz)."""
    import numpy as np
    pas, fen = int(sr * 0.01), int(sr * 0.03)
    seuil = 0.08 * max(1e-9, float(np.abs(x).max()))
    v = []
    for d in range(0, max(0, len(x) - fen), pas):
        t = x[d:d + fen] - x[d:d + fen].mean()
        if np.abs(t).max() < seuil:
            v.append(False)
            continue
        ac = np.correlate(t, t, 'full')[fen - 1:]
        lo, hi = int(sr / 400), int(sr / 70)
        v.append(bool(ac[0] > 0 and ac[lo:hi].max() / ac[0] > 0.45))
    return v, pas


def voyelle(x, sr):
    """(début, fin) en échantillons de la plus longue suite voisée."""
    v, pas = voisement(x, sr)
    meilleur, debut = (0, 0), None
    for k, b in enumerate(v + [False]):
        if b and debut is None:
            debut = k
        elif not b and debut is not None:
            if k - debut > meilleur[1] - meilleur[0]:
                meilleur = (debut, k)
            debut = None
    return meilleur[0] * pas, meilleur[1] * pas


def duree_voyelle(fichier):
    """Durée (s) de la voyelle d'un fichier son (décodé par ffmpeg), pour le contrôle brève / longue."""
    import numpy as np
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(fichier), '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True, check=True)
    x = np.frombuffer(r.stdout, dtype='<f4')
    a, b = voyelle(x, 22050)
    return (b - a) / 22050


def cibles(ecrire=False):
    """Cibles à produire, tirées de l'inventaire du contenu actuel (MAD-011) ; ecrire : met à jour le CSV d'inventaire."""
    inv, exclus = inventaire()
    l = [{'id_cible': c['id'], 'texte_arabe': c['ar'], 'usage': c['usage'], 'mode': c['mode'], 'ou': ' | '.join(sorted(c['ou']))}
         for c in sorted(inv.values(), key=lambda c: c['id'])]
    if ecrire:
        with open(INVENTAIRE, 'w', encoding='utf-8', newline='') as f:
            w = csv.writer(f)
            w.writerow(['id_cible', 'texte_arabe', 'usage', 'mode', 'ecrans', 'exclusion'])
            for c in l:
                w.writerow([c['id_cible'], c['texte_arabe'], c['usage'], c['mode'], c['ou'], ''])
            for k, x in sorted(exclus.items()):
                w.writerow(['', x['ar'], '', 'exclu', ' | '.join(sorted(x['ou'])), x['raison']])
    return l


def lire_catalogue():
    if CATALOGUE.exists():
        return json.loads(CATALOGUE.read_text(encoding='utf-8'))
    return {'_': 'Modèles sonores (MAD-009, MAD-011). Généré par scripts/sons.py : ne pas modifier à la main.', 'voix': VOIX, 'sons': {}}


def ecrire_catalogue(cat):
    cat['sons'] = dict(sorted(cat['sons'].items()))
    CATALOGUE.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


# ---------- Production avec la voix F (MAD-013) ----------
SEEDS = tuple(range(6606, 6611))  # 5 prises au plus par son ; 10 pour une paire brève / longue à départager
NIVEAU = -18.0  # dBFS, RMS des passages parlés (studio)
LETTRES = ('nom', 'breve', 'longue', 'soukoun', 'tanwin', 'chadda')
PLAFOND = {'breve': 0.8, 'longue': 1.1, 'soukoun': 1.0, 'tanwin': 1.1, 'chadda': 1.2, 'nom': 1.5}


def defauts(m, usage, texte, sim, asr):
    """Défauts mesurés d'une prise (vide = acceptée) : durée de parole hors bornes (syllabes inventées, son coupé),
    silence intérieur, son trop faible, timbre loin de la voix F, mot mal reconnu par Whisper (indicateur, jamais une validation)."""
    import voix
    n = len(AR.findall(texte))
    bas, haut = (0.12, PLAFOND[usage]) if usage in PLAFOND else (0.08 * n, 0.9 + 0.22 * n)
    d = []
    if not bas <= m['parole_s'] <= haut:
        d.append(f"durée de parole {m['parole_s']} s hors de [{bas:.2f} ; {haut:.2f}]")
    if m['plus_long_silence_interieur_s'] > 0.3:
        d.append(f"silence intérieur de {m['plus_long_silence_interieur_s']} s")
    if m['rms_dbfs'] < -40:
        d.append('son trop faible')
    if sim < 0.8:
        d.append(f'timbre éloigné de la voix F ({sim:.2f})')
    if asr is not None and not voix.reconnu(texte, asr):
        d.append(f'Whisper entend « {asr} »')
    return d


def trop_courte(l, b, rapport=RAPPORT_MIN + 0.05):
    """Mêmes mesures que « verifier » (voyelle voisée, durée du son fini), avec une marge : la longue l ne se distingue pas de la brève b."""
    return l['voyelle'] < rapport * b['voyelle'] or l['duree'] <= b['duree']


def meilleure_paire(breves, longues):
    """(brève, longue) sans défaut propre ni longue trop courte, au plus grand rapport de voyelle ; sinon None.
    On choisit entre des prises naturelles : aucune voyelle n'est étirée."""
    paires = [(l['voyelle'] / b['voyelle'], b, l) for b in breves for l in longues if not b['defauts'] and not l['defauts'] and not trop_courte(l, b)]
    r = max(paires, key=lambda t: t[0], default=None)
    return r[1:] if r else None


def produire(modele, whisper, lot=None, refaire=(), originaux=None):
    """Voix F pour chaque cible (lot « lettres » ou « mots ») : prises successives (seeds 6606…) jusqu'à une prise sans défaut,
    sinon la meilleure, marquée « douteux » ; traitement studio ; MP3 ; catalogue écrit après chaque son (reprise possible)."""
    import os, numpy as np, soundfile as sf, torch, librosa
    import voix
    from voxcpm import VoxCPM
    from faster_whisper import WhisperModel
    torch.set_num_threads(os.cpu_count())
    m = VoxCPM.from_pretrained(modele, load_denoiser=False, optimize=False)
    asr_modele = WhisperModel(whisper, device='cpu', compute_type='int8')
    sr = m.tts_model.sample_rate
    ref, _ = sf.read(REFERENCE_F, dtype='float32')
    _, mf_ref = voix.timbre(ref, sr)
    cat = lire_catalogue()
    cat['voix'] = VOIX
    voulues = [c for c in cibles(ecrire=True) if lot is None or (c['usage'] in LETTRES) == (lot == 'lettres')]

    def prise(texte, usage, seed):
        torch.manual_seed(seed); np.random.seed(seed)
        w = np.asarray(m.generate(text=texte, cfg_value=voix.CFG, inference_timesteps=30, max_len=min(4096, max(256, len(texte) * 6)),
                                  retry_badcase=True, retry_badcase_max_times=3, normalize=False, denoise=False,
                                  prompt_wav_path=str(REFERENCE_PROD), prompt_text=TEXTE_PROD, reference_wav_path=str(REFERENCE_PROD)),
                       dtype=np.float32).squeeze()
        mes = voix.mesurer(w, sr)
        _, mf = voix.timbre(w, sr)
        sim = float(np.dot(mf, mf_ref) / (np.linalg.norm(mf) * np.linalg.norm(mf_ref)))
        asr = None
        if usage not in LETTRES[1:] and len(AR.findall(texte)) >= 3:  # Whisper ne juge pas une syllabe
            segs, _ = asr_modele.transcribe(librosa.resample(w, orig_sr=sr, target_sr=16000), language='ar', beam_size=5,
                                            temperature=0, vad_filter=False, condition_on_previous_text=False)
            asr = ''.join(x.text for x in segs).strip()
        fini, _, _ = voix.studio_wav(w, sr, NIVEAU)
        a, b = voyelle(fini, sr)
        return {'seed': seed, 'wav': w, 'mesures': mes, 'timbre': round(sim, 3), 'whisper': asr, 'defauts': defauts(mes, usage, texte, sim, asr),
                'voyelle': (b - a) / sr, 'duree': len(fini) / sr}

    def garder(c, p, essais):
        ident = c['id_cible']
        if originaux:
            voix.ecrire(os.path.join(originaux, f"{ident}.s{p['seed']}.wav"), p['wav'], sr)
        w, _, _ = voix.studio_wav(p['wav'], sr, NIVEAU)
        with tempfile.TemporaryDirectory() as t:
            voix.ecrire(os.path.join(t, 'a.wav'), w, sr)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(t, 'a.wav'), '-ac', '1', '-ar', ENCODAGE['hz'],
                            '-codec:a', 'libmp3lame', '-b:a', ENCODAGE['debit'], str(DOSSIER / f'{ident}.mp3')], check=True)
        duree, vol = mesure(DOSSIER / f'{ident}.mp3')
        cat['sons'][ident] = {'ar': c['texte_arabe'], 'usage': c['usage'], 'fichier': f'sons/{ident}.mp3', 'duree': duree, 'volume_db': vol,
                              'sha256': sha(DOSSIER / f'{ident}.mp3'), 'source': 'synthese', 'voix': 'F', 'seed': p['seed'], 'essais': essais,
                              'phonemes': phonemes(c['texte_arabe']), 'parole_s': p['mesures']['parole_s'], 'timbre': p['timbre'],
                              **({'whisper': p['whisper']} if p['whisper'] is not None else {}), **({'douteux': p['defauts']} if p['defauts'] else {}),
                              'statut': 'provisoire', 'validation': 'à écouter par un arabophone sur haut-parleur de téléphone (MAD-004)'}
        ecrire_catalogue(cat)
        print(f"{ident:14} {c['texte_arabe']:14} seed {p['seed']} ({essais} essai{'s' if essais > 1 else ''}) {duree:.2f} s"
              + (f"  DOUTEUX : {' ; '.join(p['defauts'])}" if p['defauts'] else ''), flush=True)

    faites, breves = {}, {}  # prise (ou mesures) gardée ; prises des brèves (pour la règle de paire)
    for c in voulues:
        ident, texte = c['id_cible'], c['texte_arabe']
        ancien = cat['sons'].get(ident)
        if ancien and ancien['source'] != 'synthese':
            continue  # enregistrement humain gardé
        if ancien and ancien.get('voix') == 'F' and ancien['ar'] == texte and ident not in refaire:
            if re.fullmatch(r'L\d\d\.[aui]', ident):  # brève déjà faite : mesurée comme dans « verifier »
                faites[ident] = {'voyelle': duree_voyelle(RACINE / 'app' / ancien['fichier']), 'duree': ancien['duree']}
            continue
        try:
            phonemes(texte)  # toutes les voyelles écrites, sinon refus : corriger le contenu, ne rien deviner
        except ValueError as e:
            print(f'{ident} REFUSÉ : {e}', flush=True)
            continue
        # longue : nettement plus longue que la brève de même consonne et même voyelle (L02.aa ↔ L02.a)
        bref_id = ident[:-1] if re.fullmatch(r'L\d\d\.(aa|uu|ii)', ident) else None

        def manque(p):  # défauts propres + règle de paire
            b = faites.get(bref_id)
            return p['defauts'] + ([f"pas plus longue que la brève (voyelle {p['voyelle']:.2f} s contre {b['voyelle']:.2f} s ; "
                                    f"son {p['duree']:.2f} s contre {b['duree']:.2f} s)"] if b and trop_courte(p, b) else [])
        essayees = []
        for seed in (SEEDS + tuple(range(6611, 6616)) if bref_id in faites else SEEDS):
            essayees.append(prise(texte, c['usage'], seed))
            if not manque(essayees[-1]):
                break
        else:
            if bref_id in faites:  # aucune longue assez longue : d'autres prises de la brève, puis la meilleure paire
                cb = next(x for x in voulues if x['id_cible'] == bref_id)
                pb = breves.get(bref_id, [])
                pb += [prise(cb['texte_arabe'], cb['usage'], s) for s in SEEDS if s not in {q['seed'] for q in pb}]
                paire = meilleure_paire(pb, essayees)
                if paire:
                    garder(cb, paire[0], len(pb))
                    faites[bref_id] = paire[0]
        meilleure = min(essayees, key=lambda p: (len(manque(p)), -p['timbre']))
        meilleure['defauts'] = manque(meilleure)
        garder(c, meilleure, len(essayees))
        faites[ident] = meilleure
        if re.fullmatch(r'L\d\d\.[aui]', ident):
            breves[ident] = essayees


def ecoute():
    """Page d'écoute pour l'arabophone (MAD-004) : sons douteux d'abord, puis tous les autres, par catégorie."""
    import html
    cat = lire_catalogue()['sons']
    lignes = []
    for titre, filtre in (('Douteux (contrôles automatiques)', lambda x: x.get('douteux')), ('Tous les autres', lambda x: not x.get('douteux'))):
        l = sorted(((i, x) for i, x in cat.items() if filtre(x)), key=lambda t: (LETTRES.index(t[1]['usage']) if t[1]['usage'] in LETTRES else 9, t[0]))
        lignes.append(f'<h2>{titre} : {len(l)}</h2><table><tr><th>Texte</th><th>Écouter</th><th>Catégorie</th><th>Remarques</th></tr>')
        lignes += [f'<tr><td lang="ar" dir="rtl">{html.escape(x["ar"])}</td><td><audio controls preload="none" src="../../app/{x["fichier"]}"></audio></td>'
                   f'<td>{x["usage"]}</td><td>{html.escape(" ; ".join(x.get("douteux", [])))}</td></tr>' for i, x in l]
        lignes.append('</table>')
    sortie = RACINE / 'docs' / 'audits' / 'MAD-013_ecoute.html'
    sortie.write_text('<!doctype html><html lang="fr"><meta charset="utf-8"><title>MADINA : sons à écouter (MAD-004)</title>'
                      '<style>body{font:15px system-ui;margin:1rem}td,th{border:1px solid #ccc;padding:.3rem}table{border-collapse:collapse}'
                      'td[lang=ar]{font-size:1.6rem;font-family:"Noto Naskh Arabic",serif}</style>'
                      '<h1>Sons de MADINA à écouter (voix F)</h1><p>Page locale (ouvrir depuis une copie du dépôt). '
                      'Pour chaque son : la prononciation, les voyelles (brèves, longues, tanwīn, chadda, soukoun) et l\'emphase.</p>'
                      + ''.join(lignes) + '</html>\n', encoding='utf-8')
    print(f'{sortie.relative_to(RACINE)} : {sum(1 for x in cat.values() if x.get("douteux"))} douteux sur {len(cat)}')


def importer(dossier, source, licence, auteur):
    cat, ids = lire_catalogue(), {c['id_cible']: c for c in cibles()}
    for f in sorted(pathlib.Path(dossier).iterdir()):
        ident = f.stem
        if ident not in ids:
            print(f'ignoré (pas une cible) : {f.name}')
            continue
        vers_mp3(f, DOSSIER / f'{ident}.mp3')
        duree, vol = mesure(DOSSIER / f'{ident}.mp3')
        cat['sons'][ident] = {'ar': ids[ident]['texte_arabe'], 'usage': ids[ident]['usage'], 'fichier': f'sons/{ident}.mp3',
                              'duree': duree, 'volume_db': vol, 'sha256': sha(DOSSIER / f'{ident}.mp3'), 'source': 'enregistrement',
                              'provenance': source, 'licence': licence, 'auteur': auteur, 'original_sha256': sha(f),
                              'statut': 'provisoire', 'validation': 'à écouter par un arabophone (MAD-004)'}
        print(f'{ident} importé ({duree} s)')
    ecrire_catalogue(cat)


def valider(idents, par):
    cat = lire_catalogue()
    for i in idents:
        cat['sons'][i]['statut'] = 'valide'
        cat['sons'][i]['validation'] = f'écouté et approuvé par {par}'
    ecrire_catalogue(cat)


RAPPORT = RACINE / 'docs' / 'audits' / 'MAD-011_couverture.md'


def couverture():
    """Contrôle rapide pour la livraison (build_contenu.py) : chaque cible de l'inventaire a son fichier au catalogue,
    au même texte, présent et à la bonne empreinte ; aucun son sans cible. Le décodage complet est fait par « verifier »."""
    cat, fautes = lire_catalogue()['sons'], []
    voulues = cibles()
    for c in voulues:
        s = cat.get(c['id_cible'])
        if not s:
            fautes.append(f"cible sans fichier son : {c['texte_arabe']} ({c['ou']}) : lancer scripts/sons.py produire")
        elif cle(s['ar']) != cle(c['texte_arabe']):
            fautes.append(f"{c['id_cible']} : le son dit {s['ar']}, la cible est {c['texte_arabe']}")
        elif not (RACINE / 'app' / s['fichier']).exists():
            fautes.append(f"{c['id_cible']} : fichier {s['fichier']} absent")
        elif sha(RACINE / 'app' / s['fichier']) != s['sha256']:
            fautes.append(f"{c['id_cible']} : fichier {s['fichier']} modifié (empreinte)")
    ids = {c['id_cible'] for c in voulues}
    fautes += [f'{i} : son sans cible au catalogue' for i in cat if i not in ids]
    return fautes


def verifier(rapport=False):
    """C1 : chaque cible de l'inventaire a un fichier présent, décodable, non muet, au bon texte et à la bonne empreinte ;
    aucun fichier sans cible ; aucune cible à haut-parleur exclue (sauf phrase à trou, jamais lue). Rapport par catégorie et par séance."""
    cat, fautes, ok = lire_catalogue(), [], set()
    voulues = cibles()
    for c in voulues:
        s = cat['sons'].get(c['id_cible'])
        if not s:
            fautes.append(f"{c['id_cible']} ({c['texte_arabe']}) : fichier manquant")
            continue
        p = RACINE / 'app' / s['fichier']
        try:
            if cle(s['ar']) != cle(c['texte_arabe']):
                raise ValueError(f"texte {s['ar']} au lieu de {c['texte_arabe']}")
            if sha(p) != s['sha256']:
                raise ValueError('empreinte différente du catalogue')
            duree, vol = mesure(p)
            if not 0.4 <= duree <= 30:
                raise ValueError(f'durée {duree} s')
            if vol < -40:
                raise ValueError(f'muet ({vol} dB)')
            ok.add(c['id_cible'])
        except (ValueError, FileNotFoundError) as e:
            fautes.append(f"{c['id_cible']} : {e}")
    # brève / longue : chaque longue dure nettement plus que la brève de même consonne et même timbre
    for c in voulues:
        if c['usage'] != 'longue' or c['id_cible'] not in cat['sons'] or not re.fullmatch(r'L\d\d\.(aa|uu|ii)', c['id_cible']):
            continue
        bref = c['id_cible'][:-1]
        if bref not in cat['sons']:
            continue
        try:
            db, dl = duree_voyelle(RACINE / 'app' / cat['sons'][bref]['fichier']), duree_voyelle(RACINE / 'app' / cat['sons'][c['id_cible']]['fichier'])
            if dl / max(db, 1e-3) < RAPPORT_MIN:
                fautes.append(f"{c['id_cible']} : voyelle longue {dl:.2f} s pour {db:.2f} s en brève ({dl / max(db, 1e-3):.1f} < {RAPPORT_MIN})")
            # à l'oreille, la syllabe brève entière (consonne comprise) ne doit pas durer plus que la longue
            if cat['sons'][bref]['duree'] >= cat['sons'][c['id_cible']]['duree']:
                fautes.append(f"{bref} : syllabe brève ({cat['sons'][bref]['duree']} s) pas plus courte que la longue ({cat['sons'][c['id_cible']]['duree']} s) : la refaire (produire --refaire {bref})")
        except (ValueError, subprocess.CalledProcessError) as e:
            fautes.append(f"{c['id_cible']} : mesure de la voyelle impossible ({e})")
    # aucun fichier sans cible, ni de fichier hors catalogue (rien de faux servi, rien d'inutile en cache)
    ids = {c['id_cible'] for c in voulues}
    fautes += [f'{i} : fichier sans cible dans le catalogue' for i in cat['sons'] if i not in ids]
    connus = {pathlib.Path(x['fichier']).name for x in cat['sons'].values()}
    fautes += [f'{f.name} : fichier hors catalogue' for f in DOSSIER.iterdir() if f.name not in connus]
    _, exclus = inventaire()
    fautes += [f"{x['ar']} : texte à haut-parleur non lu ({x['raison']})" for x in exclus.values() if x['mode'] == 'bouton' and not x['raison'].startswith('phrase')]
    n = len(voulues)
    valides = sum(1 for c in voulues if cat['sons'].get(c['id_cible'], {}).get('statut') == 'valide')
    print(f'cibles prévues : {n} | fichiers décodables et non muets : {len(ok)} | approuvés par un humain : {valides} | exclusions justifiées : {len(exclus)}')
    print('\n'.join(fautes) or 'problemes: aucun')
    if rapport:
        ecrire_rapport(voulues, ok, exclus, cat)
    return not fautes


def ecrire_rapport(voulues, ok, exclus, cat):
    """Rapport de couverture (C1) : par catégorie, par séance (26), par écran ; exclusions et leurs raisons."""
    import collections
    index = json.loads((CONTENU / 'index.json').read_text(encoding='utf-8'))
    par_usage = collections.Counter((c['usage'], c['id_cible'] in ok) for c in voulues)
    lignes = ['# MAD-011 — Couverture audio (généré par `python3 -I scripts/sons.py verifier --rapport`)', '',
              f'- Cibles écoutables : {len(voulues)} (haut-parleur ou lecture lancée : {sum(c["mode"] == "bouton" for c in voulues)} ; '
              f'arabe à toucher : {sum(c["mode"] == "toucher" for c in voulues)}).',
              f'- Avec un fichier présent, décodable, non muet, au bon texte : {len(ok)} sur {len(voulues)}.',
              f'- Statut : générés {sum(1 for x in cat["sons"].values() if x["source"] == "synthese")}, valides techniquement {len(ok)}, '
              f'écoutés par un humain 0, approuvés {sum(1 for x in cat["sons"].values() if x.get("statut") == "valide")} (MAD-004).',
              f'- Exclusions justifiées : {len(exclus)} (à haut-parleur : seulement des phrases à trou, jamais lues).', '',
              '## Par catégorie', '', '| Catégorie | Cibles | Avec fichier |', '|---|---|---|']
    for u in sorted({c['usage'] for c in voulues}):
        lignes.append(f'| {u} | {par_usage[(u, True)] + par_usage[(u, False)]} | {par_usage[(u, True)]} |')
    lignes += ['', '## Par séance', '', '| Séance | Cibles | Avec fichier | Remarque |', '|---|---|---|---|']
    for s in index['seances'] + index.get('epreuves', []):
        mien = [c for c in voulues if any(o == s['id'] or o.startswith(s['id'] + ' ') for o in c['ou'].split(' | '))]
        rq = ''
        if s['id'].startswith('R-'):
            src = s.get('source', {})
            rq = f"révision composée des séances {', '.join(src.get('modules', []))} déjà construites : leurs cibles (ci-dessus) sont reprises"
        lignes.append(f"| {s['id']} | {len(mien)} | {sum(c['id_cible'] in ok for c in mien)} | {rq} |")
    alpha = [c for c in voulues if 'alphabet/' in c['ou']]
    lex = [c for c in voulues if 'lexique/' in c['ou']]
    lignes += ['', '## Écrans communs', '', '| Écran | Cibles | Avec fichier |', '|---|---|---|',
               f"| Alphabet (29 fiches : nom, syllabes, contrastes, mots) | {len(alpha)} | {sum(c['id_cible'] in ok for c in alpha)} |",
               f"| Lexique, cartes, Mes erreurs (mots, hors livre, phrases, tableaux) | {len(lex)} | {sum(c['id_cible'] in ok for c in lex)} |",
               '', '## Noms des 29 lettres', '', ' · '.join(f"{c['texte_arabe']} {'oui' if c['id_cible'] in ok else 'NON'}" for c in voulues if c['usage'] == 'nom'),
               '', '## Exclusions (aucun fichier, par choix)', '', '| Raison | Nombre | Exemples |', '|---|---|---|']
    par_raison = collections.defaultdict(list)
    for x in exclus.values():
        par_raison[re.sub(r' \(.*', '', x['raison'])].append(x['ar'].replace('\n', ' '))
    for r, l in sorted(par_raison.items()):
        lignes.append(f"| {r} | {len(l)} | {' ; '.join(l[:6])} |")
    lignes += ['', 'Liste complète, texte par texte, avec les écrans : `docs/audits/MAD-011_inventaire.csv`.']
    RAPPORT.write_text('\n'.join(lignes) + '\n', encoding='utf-8')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] == 'test':
        sys.exit(0 if test() else 1)
    arg = lambda n: a[a.index(n) + 1] if n in a else None
    if a[0] == 'produire':
        sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))  # voix.py, à côté
        produire(arg('--modele'), arg('--whisper'), arg('--lot'), (arg('--refaire') or '').split(','), arg('--originaux'))
    elif a[0] == 'ecoute':
        ecoute()
    elif a[0] == 'importer':
        importer(a[1], a[a.index('--source') + 1], a[a.index('--licence') + 1], a[a.index('--auteur') + 1])
    elif a[0] == 'valider':
        valider([x for x in a[1:a.index('--par')]], a[a.index('--par') + 1])
    elif a[0] == 'inventaire':
        print(f'{len(cibles(ecrire=True))} cibles : {INVENTAIRE.relative_to(RACINE)}')
    elif a[0] == 'verifier':
        sys.exit(0 if verifier('--rapport' in a) else 1)
    else:
        sys.exit(__doc__)
