"""Modèles sonores de MADINA (MAD-009) : fabrication, import et vérification des fichiers son.

Un modèle sonore = un fichier MP3 dans app/sons/, décrit dans app/content/fr/sons.json (texte arabe, provenance,
droits, durée, empreinte, statut). Une synthèse reste « provisoire » tant qu'un arabophone ne l'a pas validée (MAD-004).

  python3 -I scripts/sons.py test                          contrôles du convertisseur arabe → phonèmes
  python3 -I scripts/sons.py fabriquer --modele <.onnx>    synthèse locale (Piper, voix ClArTTS) des cibles du CSV
  python3 -I scripts/sons.py importer <dossier> --source … --licence … --auteur …
                                                           enregistrements humains nommés <id>.<ext> (remplacent la synthèse)
  python3 -I scripts/sons.py valider <id> [<id>…] --par <nom>   écoute faite par un arabophone : statut « valide »
  python3 -I scripts/sons.py verifier                      chaque cible : fichier présent, décodable, non vide, non muet, empreinte juste

Rien n'est envoyé à un service extérieur : la synthèse tourne sur la machine (voix téléchargée une fois, avec accord).
"""
import csv
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import wave

RACINE = pathlib.Path(__file__).resolve().parent.parent
CIBLES = RACINE / 'docs' / 'audits' / 'MAD-009_cibles_A-004.csv'
DOSSIER = RACINE / 'app' / 'sons'
CATALOGUE = RACINE / 'app' / 'content' / 'fr' / 'sons.json'
VOIX = {
    'nom': 'ClArTTS (Piper, ar_JO-clartts-medium)',
    'url': 'https://huggingface.co/rhasspy/piper-voices/tree/main/ar/ar_JO/clartts/medium',
    'licence': 'CC BY 4.0 (jeu de données ClArTTS, selon la fiche du modèle) ; modèle dans le dépôt piper-voices (MIT)',
    'attribution': 'Voix de synthèse entraînée sur ClArTTS, livre audio en arabe classique lu par un homme (www.clartts.com).',
    'onnx_sha256': '51b34b7b88800a6c76ec6e7ea9a6f968b7c8a76803ca7cf4410b0fc801bc8a09',
}

# ---------- Arabe vocalisé → phonèmes (alphabet de la voix : celui d'espeak-ng « ar ») ----------
# Écrit pour MADINA : espeak-ng supprime le tanwīn et allonge une syllabe brève isolée (حَ → ħaːʔ), ce qui
# trahirait la leçon. Ici, chaque signe écrit est prononcé ; un signe inconnu arrête tout (rien d'inventé).
CONS = {'ب': 'b', 'ت': 't', 'ث': 'θ', 'ج': 'dʒ', 'ح': 'ħ', 'خ': 'χ', 'د': 'd', 'ذ': 'ð', 'ر': 'r', 'ز': 'z', 'س': 's',
        'ش': 'ʃ', 'ص': 'sˤ', 'ض': 'dˤ', 'ط': 'tˤ', 'ظ': 'ðˤ', 'ع': 'ʕ', 'غ': 'ɣ', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l',
        'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'j', 'ء': 'ʔ', 'أ': 'ʔ', 'إ': 'ʔ', 'ؤ': 'ʔ', 'ئ': 'ʔ'}
VOY = {'َ': 'a', 'ُ': 'u', 'ِ': 'i'}
TANWIN = {'ً': 'an', 'ٌ': 'un', 'ٍ': 'in'}
SUKUN, CHADDA, ALIF, ALIF_SUSCRIT = 'ْ', 'ّ', 'ا', 'ٰ'
PONCT = '؟?.!،,:'


def syllabes_de(mot):
    """Un mot vocalisé → liste de syllabes [(attaque, noyau, coda)] ; noyau 'a', 'aː', 'ai'…"""
    unites = []  # (consonne, voyelle) ; voyelle '' = soukoun
    i, n = 0, len(mot)
    while i < n:
        c = mot[i]
        i += 1
        if c == ALIF and unites and unites[-1][1] in ('a', 'an'):  # alif de prolongation (ou support du tanwīn -an)
            if unites[-1][1] == 'a':
                unites[-1] = (unites[-1][0], 'aː')
            continue
        if c == 'ى' and unites and unites[-1][1] == 'a':
            unites[-1] = (unites[-1][0], 'aː')
            continue
        if c not in CONS:
            raise ValueError(f'lettre non traitée : {c!r} dans {mot!r}')
        cons, voy, double = CONS[c], None, False
        while i < n and mot[i] in VOY or i < n and mot[i] in TANWIN or i < n and mot[i] in (SUKUN, CHADDA, ALIF_SUSCRIT):
            s = mot[i]
            i += 1
            if s == CHADDA:
                double = True
            elif s == SUKUN:
                voy = ''
            elif s == ALIF_SUSCRIT:
                voy = 'aː'
            else:
                voy = VOY.get(s) or TANWIN[s]
        # و / ي sans voyelle propre : voyelle longue après damma / kasra, diphtongue après fatha
        if voy in (None, '') and c in 'وي' and unites and unites[-1][1] in ('u', 'i', 'a'):
            v = unites[-1][1]
            if (c, v) in (('و', 'u'), ('ي', 'i')):
                unites[-1] = (unites[-1][0], v + 'ː')
                continue
            if v == 'a':
                unites[-1] = (unites[-1][0], 'a' + ('u' if c == 'و' else 'i'))
                continue
        if voy is None:
            raise ValueError(f'consonne sans signe : {c!r} dans {mot!r} (écrire la voyelle ou le soukoun)')
        if double:
            unites.append((cons, ''))
        unites.append((cons, voy))
    # syllabes : chaque voyelle ouvre une syllabe ; une consonne sans voyelle ferme la précédente
    syl = []
    for cons, voy in unites:
        if voy == '':
            if not syl:
                raise ValueError(f'mot qui commence par deux consonnes : {mot!r}')
            syl[-1][2] += cons
        else:
            fin = voy[-1] == 'n' and voy in ('an', 'un', 'in')
            syl.append([cons, voy[0] if fin else voy, ''])
            if fin:
                syl[-1][2] = 'n'
    return syl


def accent(syl):
    """Indice de la syllabe accentuée (arabe classique, non pausal) : pénultième lourde, sinon antépénultième."""
    if len(syl) == 1:
        return 0
    lourde = lambda s: len(s[1]) > 1 or bool(s[2])  # voyelle longue, diphtongue ou syllabe fermée
    if lourde(syl[-2]) or len(syl) == 2:
        return len(syl) - 2
    return len(syl) - 3


def phonemes(texte):
    """Texte arabe vocalisé (un ou plusieurs mots) → chaîne de phonèmes pour la voix."""
    mots = [m.strip(PONCT) for m in texte.split()]
    sortie = []
    for m in filter(None, mots):
        syl = syllabes_de(m)
        k = accent(syl)
        sortie.append(''.join(a + ('ˈ' if j == k else '') + v + c for j, (a, v, c) in enumerate(syl)))
    return ' '.join(sortie) + ('?' if re.search(r'[؟?]\s*$', texte) else '.')


def test():
    attendu = {
        'حَ': 'ħˈa.', 'خِ': 'χˈi.', 'جُ': 'dʒˈu.', 'حَا': 'ħˈaː.', 'خُو': 'χˈuː.', 'جِي': 'dʒˈiː.',
        'جِيمٌ': 'dʒˈiːmun.', 'حَاءٌ': 'ħˈaːʔun.', 'خَاءٌ': 'χˈaːʔun.',
        'خَالٌ': 'χˈaːlun.', 'حَالٌ': 'ħˈaːlun.', 'جَيْبٌ': 'dʒˈaibun.', 'تَحْتَ': 'tˈaħta.',
        'مِفْتَاحٌ': 'miftˈaːħun.', 'بِخَيْرٍ': 'biχˈairin.', 'حَبِيبٌ': 'ħabˈiːbun.', 'خَابَ': 'χˈaːba.',
        'مَا هَٰذَا؟': 'mˈaː hˈaːðaː?', 'كِتَابٌ': 'kitˈaːbun.', 'قَلَمٌ': 'qˈalamun.', 'مُحَمَّدٌ': 'muħˈammadun.',
    }
    fautes = [f'{t} → {phonemes(t)} au lieu de {a}' for t, a in attendu.items() if phonemes(t) != a]
    for faux in ('حلم', 'ال', 'حَلxٌ'):
        try:
            phonemes(faux)
            fautes.append(f'{faux} accepté sans signe')
        except ValueError:
            pass
    print('\n'.join(fautes) or f'convertisseur : {len(attendu)} cas justes, signes manquants refusés')
    return not fautes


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


def vers_mp3(source, cible):
    """Normalise (mono, 44,1 kHz, volume EBU R128 −16 LUFS, 0,15 s de silence avant et après) puis encode en MP3."""
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-af',
                    'adelay=150:all=1,apad=pad_dur=0.15,loudnorm=I=-16:TP=-1.5:LRA=11', '-ac', '1', '-ar', '44100',
                    '-codec:a', 'libmp3lame', '-b:a', '96k', str(cible)], check=True)


# ---------- Durée des voyelles (syllabes isolées) ----------
# Mesuré le 13 décembre 2026 : sur une syllabe isolée, la voix ne distingue pas brève et longue (حِي plus court que حِ).
# On repère donc la voyelle (plus longue suite de trames voisées) et on fixe sa durée sans changer sa hauteur.
DUREE_VOYELLE = {'breve': 0.15, 'longue': 0.34}
RAPPORT_MIN = 1.8  # longue / brève, contrôlé par « verifier »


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


def etirer(x, sr, facteur):
    """Durée × facteur sans changer la hauteur ni le timbre (Rubber Band, intégré à ffmpeg ; atempo abîmait la voyelle)."""
    import numpy as np
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af',
                        f'rubberband=tempo={1 / facteur:.4f}:formant=preserved:window=long:transients=smooth', '-f', 'f32le', '-'],
                       input=x.astype('<f4').tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype='<f4')


def ajuster_voyelle(x, sr, cible):
    """Remplace la voyelle par sa version à la durée cible ; fondus de 8 ms aux raccords."""
    import numpy as np
    a, b = voyelle(x, sr)
    if b - a < sr * 0.04:
        raise ValueError('voyelle introuvable')
    v = etirer(x[a:b], sr, cible / ((b - a) / sr))
    f = int(sr * 0.008)
    rampe = np.linspace(0, 1, f)
    v = v.copy(); v[:f] *= rampe; v[-f:] *= rampe[::-1]
    avant, apres = x[:a].copy(), x[b:].copy()
    if len(avant) >= f: avant[-f:] *= rampe[::-1]
    if len(apres) >= f: apres[:f] *= rampe
    return np.concatenate([avant, v, apres])


def duree_voyelle(fichier):
    """Durée (s) de la voyelle d'un fichier son (décodé par ffmpeg), pour le contrôle brève / longue."""
    import numpy as np
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(fichier), '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True, check=True)
    x = np.frombuffer(r.stdout, dtype='<f4')
    a, b = voyelle(x, 22050)
    return (b - a) / 22050


def cibles():
    with open(CIBLES, encoding='utf-8') as f:
        return list(csv.DictReader(f))


def lire_catalogue():
    if CATALOGUE.exists():
        return json.loads(CATALOGUE.read_text(encoding='utf-8'))
    return {'_': 'Modèles sonores (MAD-009). Généré par scripts/sons.py : ne pas modifier à la main.', 'voix': VOIX, 'sons': {}}


def ecrire_catalogue(cat):
    cat['sons'] = dict(sorted(cat['sons'].items()))
    CATALOGUE.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def fabriquer(modele, longueur=1.15):
    if sha(modele) != VOIX['onnx_sha256']:
        raise SystemExit(f'{modele} : empreinte différente de la voix documentée')
    from piper_tts import PiperVoice, SynthesisConfig
    voix = PiperVoice.load(str(modele))
    conf = SynthesisConfig(length_scale=longueur)
    cat = lire_catalogue()
    DOSSIER.mkdir(parents=True, exist_ok=True)
    for c in cibles():
        ident, ar = c['id_cible'], c['texte_arabe']
        ancien = cat['sons'].get(ident)
        if ancien and ancien['source'] != 'synthese':
            print(f'{ident} : enregistrement humain gardé')
            continue
        ph = phonemes(ar)
        # Syllabe longue : la voix rend mal une longue isolée (voyelle courte puis souffle) ; elle est synthétisée
        # comme la brève correspondante, puis sa voyelle est allongée : même consonne, seule la durée change.
        ids = voix.phonemes_to_ids(list(ph.replace('ː', '') if c['usage'] == 'longue' else ph))
        import numpy as np
        traitement, essais = None, 1
        if c['usage'] in DUREE_VOYELLE:  # syllabe isolée : durée de la voyelle fixée (voir DUREE_VOYELLE)
            but = DUREE_VOYELLE[c['usage']]
            for essais in range(1, 9):  # la synthèse varie d'un essai à l'autre : on garde le premier dont la voyelle mesurée est juste
                audio = np.asarray(voix.phoneme_ids_to_audio(ids, conf), dtype='float32')
                for _ in range(3):  # la voyelle repérée après étirement peut différer un peu : on corrige jusqu'à 3 fois
                    try:
                        audio = ajuster_voyelle(audio, voix.config.sample_rate, but)
                    except ValueError:
                        break
                    a, b = voyelle(audio, voix.config.sample_rate)
                    if abs((b - a) / voix.config.sample_rate - but) <= 0.15 * but:
                        break
                if abs((b - a) / voix.config.sample_rate - but) <= 0.2 * but:
                    break
            else:
                raise SystemExit(f'{ident} : voyelle hors de la durée voulue après 8 essais')
            traitement = (('synthétisée comme la brève, puis ' if c['usage'] == 'longue' else '')
                          + f"voyelle portée à {but} s (Rubber Band, hauteur et timbre inchangés) ; essai retenu : {essais}")
        else:
            audio = voix.phoneme_ids_to_audio(ids, conf)
        brut = (np.clip(audio / max(1e-6, float(np.abs(audio).max())), -1, 1) * 32767 * 0.9).astype('<i2').tobytes()
        with tempfile.TemporaryDirectory() as t:
            w = pathlib.Path(t) / 'a.wav'
            with wave.open(str(w), 'wb') as f:
                f.setnchannels(1); f.setsampwidth(2); f.setframerate(voix.config.sample_rate); f.writeframes(brut)
            vers_mp3(w, DOSSIER / f'{ident}.mp3')
        duree, vol = mesure(DOSSIER / f'{ident}.mp3')
        cat['sons'][ident] = {'ar': ar, 'usage': c['usage'], 'fichier': f'sons/{ident}.mp3', 'duree': duree, 'volume_db': vol,
                              'sha256': sha(DOSSIER / f'{ident}.mp3'), 'source': 'synthese', 'phonemes': ph,
                              'reglages': {'length_scale': longueur}, **({'traitement': traitement} if traitement else {}), 'statut': 'provisoire',
                              'validation': 'à écouter par un arabophone sur haut-parleur de téléphone (MAD-004)'}
        print(f'{ident:12} {ar:10} {ph:18} {duree:5.2f} s {vol:6.1f} dB')
    ecrire_catalogue(cat)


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


def verifier():
    cat, fautes = lire_catalogue(), []
    voulues = cibles()
    for c in voulues:
        s = cat['sons'].get(c['id_cible'])
        if not s:
            fautes.append(f"{c['id_cible']} : fichier manquant")
            continue
        p = RACINE / 'app' / s['fichier']
        try:
            if s['ar'] != c['texte_arabe']:
                raise ValueError(f"texte {s['ar']} au lieu de {c['texte_arabe']}")
            if sha(p) != s['sha256']:
                raise ValueError('empreinte différente du catalogue')
            duree, vol = mesure(p)
            if not 0.4 <= duree <= 6:
                raise ValueError(f'durée {duree} s')
            if vol < -40:
                raise ValueError(f'muet ({vol} dB)')
        except (ValueError, FileNotFoundError) as e:
            fautes.append(f"{c['id_cible']} : {e}")
    # brève / longue : chaque longue dure nettement plus que la brève de même consonne et même timbre
    for c in voulues:
        if c['usage'] != 'longue' or c['id_cible'] not in cat['sons']:
            continue
        bref = c['id_cible'][:-1]
        if bref not in cat['sons']:
            continue
        try:
            db, dl = duree_voyelle(RACINE / 'app' / cat['sons'][bref]['fichier']), duree_voyelle(RACINE / 'app' / cat['sons'][c['id_cible']]['fichier'])
            if dl / db < RAPPORT_MIN:
                fautes.append(f"{c['id_cible']} : voyelle longue {dl:.2f} s pour {db:.2f} s en brève ({dl / db:.1f} < {RAPPORT_MIN})")
        except (ValueError, subprocess.CalledProcessError) as e:
            fautes.append(f"{c['id_cible']} : mesure de la voyelle impossible ({e})")
    n, ok = len(voulues), len(voulues) - len(fautes)
    valides = sum(1 for c in voulues if cat['sons'].get(c['id_cible'], {}).get('statut') == 'valide')
    print(f'cibles prévues : {n} | fichiers décodables et non muets : {ok} | approuvés par un humain : {valides}')
    print('\n'.join(fautes) or 'problemes: aucun')
    return not fautes


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] == 'test':
        sys.exit(0 if test() else 1)
    if a[0] == 'fabriquer':
        fabriquer(a[a.index('--modele') + 1])
    elif a[0] == 'importer':
        importer(a[1], a[a.index('--source') + 1], a[a.index('--licence') + 1], a[a.index('--auteur') + 1])
    elif a[0] == 'valider':
        valider([x for x in a[1:a.index('--par')]], a[a.index('--par') + 1])
    elif a[0] == 'verifier':
        sys.exit(0 if verifier() else 1)
    else:
        sys.exit(__doc__)
