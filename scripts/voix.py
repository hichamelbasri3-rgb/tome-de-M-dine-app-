"""MAD-012 : trois voix candidates VoxCPM2 (Voice Design), échantillons phonétiques et mesures objectives.

Ne touche ni aux sons de MADINA (app/sons) ni à VoiceStudio. Rien n'est envoyé à un service : modèle local.

  python3 scripts/voix.py generer  --modele DOSSIER_VOXCPM2 --sortie DOSSIER [--voix A,B,C] [--etapes 30] [--mode fidele|consigne] [--groupes lettres,…] [--candidats SEED,SEED,…] [--textes FICHIER.json] [--seed N]
  python3 scripts/voix.py choisir  --sortie DOSSIER --whisper DOSSIER_FASTER_WHISPER_LARGE_V3
  python3 scripts/voix.py studio   --sortie DOSSIER
  python3 scripts/voix.py compter  --sortie DOSSIER
  python3 scripts/voix.py analyser --sortie DOSSIER [--whisper DOSSIER_FASTER_WHISPER_LARGE_V3]

generer : pour chaque voix, 1) référence par Voice Design (description + seed), 2) chaque test isolé, en clonage
« ultime » de sa propre référence (même timbre), 3) chaque groupe en série, puis découpé aux silences.
Tous les paramètres sont écrits dans DOSSIER/parametres.json ; WAV 48 kHz, 24 bits, sans traitement.
"""
import json, os, re, sys, time

MODELE_REVISION = '7936080b41163874f38610f46f438e2c0757f9fd'  # openbmb/VoxCPM2, révision épinglée par VoiceStudio
CFG = 2.0
# Mode « consigne » : clonage contrôlable (timbre de la référence, sans sa transcription) + cette consigne de diction.
DICTION = ('a language teacher pronouncing for a beginner, calm natural pace, clear careful articulation, '
           'every vowel and ending fully pronounced')

VOIX = {
    'A': {'nom': 'Professeur neutre', 'seed': 1101, 'description': (
        'A native Arabic male language teacher in his early thirties, speaking impeccable Modern Standard Arabic '
        'with neutral Fusha pronunciation. Clear, warm, balanced mid-low voice. Calm, patient, precise and educational '
        'delivery. Carefully articulated consonants, natural vowel lengths, distinct grammatical endings. Slightly '
        'slower than conversational speech. Clean, dry, professional studio recording.')},
    'B': {'nom': 'Narrateur professionnel', 'seed': 2202, 'description': (
        'A professional native Arabic male educational narrator aged 35, with a smooth, rich, resonant and reassuring '
        'voice. Pure Modern Standard Arabic pronunciation, exceptionally clear diction and precise articulation. '
        'Measured natural rhythm, balanced intonation and excellent intelligibility. Neutral educational delivery, '
        'pristine close-microphone studio sound.')},
    'C': {'nom': 'Professeur moderne', 'seed': 3303, 'description': (
        'A native Arabic male teacher aged 28, with a very clear, friendly, natural and approachable voice. Neutral '
        'Modern Standard Arabic, precise consonant articulation, carefully pronounced short vowels, long vowels and '
        'grammatical endings. Gentle, confident delivery with a natural teaching rhythm and clean professional '
        'recording quality.')},
    # Ajoutée à la demande du propriétaire (15 décembre 2026) : voix féminine, littéraire, native, plutôt lente et claire.
    'D': {'nom': 'Professeure lente et claire', 'seed': 4404, 'description': (
        'A native Arabic female language teacher in her early thirties, speaking perfect Modern Standard Arabic with '
        'neutral Fusha pronunciation and no dialectal accent. Clear, warm, gentle mid-range voice. Slow, calm, patient '
        'and very clear delivery for beginners, carefully articulated consonants, natural short and long vowels, '
        'distinct grammatical endings. Clean, dry, professional studio recording.')},
    # Ajoutées à la demande du propriétaire (16 décembre 2026) : voix plus professionnelles, son de studio, très uniformes.
    # La seed est celle de la référence retenue parmi les candidates (commande `generer --candidats`, voir MAD-012_livraison.md).
    'E': {'nom': 'Présentateur studio', 'seed': 5525, 'description': (
        'A professional native Arabic male broadcast presenter in his late thirties, the standard voice of a formal '
        'Modern Standard Arabic news and documentary channel. Perfect neutral Fusha with no dialectal accent. Deep, '
        'smooth, warm and authoritative voice. Very steady, even and consistent delivery with constant pitch and volume, '
        'measured unhurried pace, every consonant, short vowel, long vowel and grammatical ending pronounced precisely. '
        'Close-microphone recording in a professional sound-treated studio, no reverb, no background noise.')},
    'F': {'nom': 'Présentatrice studio', 'seed': 6606, 'description': (
        'A professional native Arabic female broadcast presenter in her early thirties, the standard voice of a formal '
        'Modern Standard Arabic news and documentary channel. Perfect neutral Fusha with no dialectal accent. Clear, '
        'smooth, warm and confident mid-range voice. Very steady, even and consistent delivery with constant pitch and '
        'volume, measured unhurried pace, every consonant, short vowel, long vowel and grammatical ending pronounced '
        'precisely. Close-microphone recording in a professional sound-treated studio, no reverb, no background noise.')},
}

REFERENCE = ('مَرْحَبًا بِكُمْ فِي دَرْسٍ جَدِيدٍ مِنْ دُرُوسِ اللُّغَةِ الْعَرَبِيَّةِ. '
             'الْيَوْمَ سَنَتَعَلَّمُ بَعْضَ الْحُرُوفِ وَالْكَلِمَاتِ الْجَدِيدَةِ. '
             'هَذَا كِتَابٌ، وَهَذَا قَلَمٌ، وَهَذِهِ مَدْرَسَةٌ. '
             'الْكِتَابُ عَلَى الْمَكْتَبِ، وَالْقَلَمُ فِي الْحَقِيبَةِ.')

TESTS = [  # (groupe, éléments) : textes tels que donnés dans la commande MAD-012
    ('lettres', ['أَلِفٌ', 'بَاءٌ', 'تَاءٌ', 'ثَاءٌ', 'جِيمٌ', 'حَاءٌ', 'خَاءٌ']),
    ('voyelles', ['بَ', 'بَا', 'بِ', 'بِي', 'بُ', 'بُو']),
    ('proches', ['حَ', 'خَ', 'هَ', 'عَ', 'غَ']),
    ('emphatiques', ['سَ', 'صَ', 'تَ', 'طَ', 'دَ', 'ضَ', 'ذَ', 'ظَ']),
    ('contrastes', ['قَلْبٌ', 'كَلْبٌ', 'حَالٌ', 'خَالٌ']),
    ('tanwin', ['كِتَابٌ', 'كِتَابًا', 'كِتَابٍ']),
    ('chadda', ['مُعَلِّمٌ', 'مُدَرِّسٌ']),
    ('solaires', ['الشَّمْسُ', 'الْقَمَرُ']),
    ('phrases', ['هَذَا كِتَابٌ جَدِيدٌ.', 'هَذِهِ مَدْرَسَةٌ كَبِيرَةٌ.', 'أَيْنَ الْكِتَابُ؟', 'الْكِتَابُ عَلَى الْمَكْتَبِ.']),
]
assert sum(len(e) for _, e in TESTS) == 41


def nom_fichier(groupe, i):
    return f'{groupe}_{i + 1:02d}'


def ecrire(chemin, wav, sr):
    import soundfile as sf
    sf.write(chemin, wav, sr, subtype='PCM_24')  # 24 bits : aucune compression, aucun traitement


def generer(modele, sortie, voix, etapes, mode='fidele', groupes=None, candidats=None, textes=None, seed=None):
    global TESTS
    if textes:  # essai sur d'autres textes : JSON [[groupe, [textes…]], …] à la place des tests de la commande
        TESTS = [(g, e) for g, e in json.load(open(textes, encoding='utf-8'))]
    import importlib.metadata, numpy as np, torch
    from voxcpm import VoxCPM
    os.makedirs(sortie, exist_ok=True)
    torch.set_num_threads(os.cpu_count())
    t0 = time.time()
    m = VoxCPM.from_pretrained(modele, load_denoiser=False, optimize=False)
    sr = m.tts_model.sample_rate
    chemin_p = os.path.join(sortie, 'parametres.json')
    p = json.load(open(chemin_p, encoding='utf-8')) if os.path.exists(chemin_p) else {'fichiers': {}}
    p.update({'modele': 'openbmb/VoxCPM2', 'revision': MODELE_REVISION, 'voxcpm': importlib.metadata.version('voxcpm'),
              'torch': torch.__version__, 'appareil': 'cpu', 'cfg_value': CFG, 'inference_timesteps': etapes, 'retry_badcase': 'oui, 3 essais au plus (défaut de voxcpm)', 'normalize': False, 'denoise': False,
              'mode': mode, 'diction': DICTION if mode == 'consigne' else None, 'frequence': sr, 'format': 'WAV PCM 24 bits mono', 'chargement_s': round(time.time() - t0, 1),
              'voix': {**p.get('voix', {}), **{k: VOIX[k] for k in voix}}, 'reference': REFERENCE, 'tests': TESTS})

    def un(cle, texte, seed, **kw):
        if os.path.exists(os.path.join(sortie, cle + '.wav')):
            return None
        torch.manual_seed(seed); np.random.seed(seed)
        d = time.time()
        wav = m.generate(text=texte, cfg_value=CFG, inference_timesteps=etapes, max_len=min(4096, max(256, len(texte) * 6)),
                         retry_badcase=True, retry_badcase_max_times=3, normalize=False, denoise=False, **kw)
        wav = np.asarray(wav, dtype=np.float32).squeeze()
        os.makedirs(os.path.dirname(os.path.join(sortie, cle)), exist_ok=True)
        ecrire(os.path.join(sortie, cle + '.wav'), wav, sr)
        p['fichiers'][cle] = {'texte': texte, 'seed': seed, 'duree_s': round(len(wav) / sr, 3),
                              'calcul_s': round(time.time() - d, 1)}
        json.dump(p, open(chemin_p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float)
        print(f'{cle} : {len(wav) / sr:.2f} s en {time.time() - d:.0f} s', flush=True)
        return wav

    for v in voix:
        s, desc = seed or VOIX[v]['seed'], VOIX[v]['description']  # --seed : reprise d'une prise ratée (fichier effacé avant)
        if candidats:  # références candidates seules (une par seed), comparées par `choisir` avant de fixer la seed de VOIX
            for c in candidats:
                un(f'{v}/candidats/{c}', f'({desc}){REFERENCE}', c)
            continue
        # 1) Référence : Voice Design (description entre parenthèses, sans audio de référence).
        un(f'{v}/reference', f'({desc}){REFERENCE}', s)
        ref = os.path.join(sortie, v, 'reference.wav')
        # fidele : clonage « ultime » (référence + sa transcription, suite de la même diction) ;
        # consigne : clonage contrôlable (timbre seul) + consigne DICTION.
        clone = dict(prompt_wav_path=ref, prompt_text=REFERENCE, reference_wav_path=ref) if mode == 'fidele' else dict(reference_wav_path=ref)
        pre = '' if mode == 'fidele' else f'({DICTION})'
        tests = [(g, e) for g, e in TESTS if not groupes or g in groupes]
        # 2) Tests isolés, chacun seul.
        for g, elements in tests:
            for i, t in enumerate(elements):
                un(f'{v}/isole/{nom_fichier(g, i)}', pre + t, s, **clone)
        # 3) Série : un groupe d'un seul tenant, découpé ensuite par `analyser` ; le point marque une vraie pause (guide VoxCPM).
        for g, elements in tests:
            un(f'{v}/serie/{g}', pre + ' '.join(e if e[-1] in '.؟' else e + '.' for e in elements), s, **clone)


# ---------- mesures objectives (aucune ne valide une prononciation) ----------

def mesurer(wav, sr):
    import numpy as np
    a = np.abs(wav)
    trame = int(0.02 * sr)
    n = max(1, len(wav) // trame)
    rms = np.sqrt(np.mean(wav[:n * trame].reshape(n, trame) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms)
    actif = db > (db.max() - 40)
    idx = np.flatnonzero(actif)
    debut, fin = (idx[0] * 0.02, (n - 1 - idx[-1]) * 0.02) if len(idx) else (0, 0)
    # plus long silence intérieur (entre première et dernière trame active)
    plus_long, cur = 0, 0
    for x in actif[idx[0]:idx[-1] + 1] if len(idx) else []:
        cur = 0 if x else cur + 1; plus_long = max(plus_long, cur)
    return {'duree_s': round(len(wav) / sr, 3), 'crete_dbfs': round(20 * np.log10(a.max() + 1e-12), 1),
            'ecretage': int((a >= 0.999).sum()), 'rms_dbfs': round(float(20 * np.log10(np.sqrt(np.mean(wav[:n * trame][actif.repeat(trame)] ** 2)) + 1e-12)) if actif.any() else -120, 1),
            'silence_debut_s': round(debut, 2), 'silence_fin_s': round(fin, 2), 'plus_long_silence_interieur_s': round(plus_long * 0.02, 2),
            'parole_s': round(float(actif.sum()) * 0.02, 2)}


def timbre(wav, sr):
    """F0 médiane (Hz) et empreinte spectrale moyenne (MFCC 1-19) : indicateurs grossiers de stabilité du timbre."""
    import numpy as np, librosa
    y = librosa.resample(wav, orig_sr=sr, target_sr=16000)
    f0, voise, _ = librosa.pyin(y, fmin=60, fmax=300, sr=16000)
    f0 = f0[voise] if voise is not None and voise.any() else np.array([np.nan])
    mf = librosa.feature.mfcc(y=y, sr=16000, n_mfcc=20)[1:]
    return float(np.nanmedian(f0)), mf.mean(axis=1)


def decouper(wav, sr, n):
    """Coupe une série en n morceaux aux n-1 plus longs silences ; None si la série n'en a pas assez."""
    import numpy as np
    trame = int(0.01 * sr); k = len(wav) // trame
    db = 20 * np.log10(np.sqrt(np.mean(wav[:k * trame].reshape(k, trame) ** 2, axis=1)) + 1e-12)
    actif = db > db.max() - 35
    i = 0  # clics de moins de 50 ms avant la première parole : ignorés (sinon découpage décalé d'un rang, voix E)
    while i < k:
        j = i
        while j < k and actif[j] == actif[i]: j += 1
        if actif[i] and j - i >= 5: break
        actif[i:j] = False
        i = j
    trous, i = [], 0
    while i < k:
        if not actif[i]:
            j = i
            while j < k and not actif[j]: j += 1
            if i > 0 and j < k: trous.append((j - i, i, j))
            i = j
        else: i += 1
    if len(trous) < n - 1: return None
    coupes = sorted(sorted(trous, reverse=True)[:n - 1], key=lambda t: t[1])
    bornes = [0] + [((a + b) // 2) * trame for _, a, b in coupes] + [len(wav)]
    return [wav[bornes[x]:bornes[x + 1]] for x in range(n)]


def analyser(sortie, whisper=None):
    import numpy as np, soundfile as sf
    p = json.load(open(os.path.join(sortie, 'parametres.json'), encoding='utf-8'))
    res = {'fichiers': {}, 'voix': {}}
    for v in sorted(p['voix']):
        ref, sr = sf.read(os.path.join(sortie, v, 'reference.wav'), dtype='float32')
        f0r, mfr = timbre(ref, sr)
        res['fichiers'][f'{v}/reference'] = mesurer(ref, sr)
        sims, f0s = [], []
        for g, elements in p['tests']:
            if not os.path.exists(os.path.join(sortie, v, 'serie', g + '.wav')):
                continue  # groupe non généré (--groupes)
            serie, _ = sf.read(os.path.join(sortie, v, 'serie', g + '.wav'), dtype='float32')
            morceaux = decouper(serie, sr, len(elements))
            res['fichiers'][f'{v}/serie/{g}'] = dict(mesurer(serie, sr), decoupage='réussi' if morceaux else 'échec (silences insuffisants)')
            for i, _t in enumerate(elements):
                cle = f'{v}/isole/{nom_fichier(g, i)}'
                w, _ = sf.read(os.path.join(sortie, cle + '.wav'), dtype='float32')
                m = mesurer(w, sr)
                f0, mf = timbre(w, sr)
                m['f0_mediane_hz'] = None if np.isnan(f0) else round(f0, 1)
                m['similarite_timbre_ref'] = round(float(np.dot(mf, mfr) / (np.linalg.norm(mf) * np.linalg.norm(mfr))), 3)
                sims.append(m['similarite_timbre_ref']); f0s.append(f0)
                res['fichiers'][cle] = m
                if morceaux:
                    os.makedirs(os.path.join(sortie, v, 'decoupe'), exist_ok=True)
                    ecrire(os.path.join(sortie, v, 'decoupe', nom_fichier(g, i) + '.wav'), morceaux[i], sr)
                    res['fichiers'][f'{v}/decoupe/{nom_fichier(g, i)}'] = mesurer(morceaux[i], sr)
        if whisper:  # mots et phrases seulement : une syllabe isolée n'est pas un mot pour Whisper
            cles = [(f'{v}/reference', p['reference'])] + [(f'{v}/isole/{nom_fichier(g, i)}', t) for g, el in p['tests']
                    if g not in ('voyelles', 'proches', 'emphatiques') for i, t in enumerate(el)
                    if os.path.exists(os.path.join(sortie, v, 'isole', nom_fichier(g, i) + '.wav'))]
            cles += [(f'{v}/decoupe/{nom_fichier(g, i)}', t) for g, el in p['tests'] if g not in ('voyelles', 'proches', 'emphatiques')
                     for i, t in enumerate(el) if os.path.exists(os.path.join(sortie, v, 'decoupe', nom_fichier(g, i) + '.wav'))]
            for k, x in transcrire(sortie, whisper, cles).items():
                res['fichiers'].setdefault(k, {})['asr'] = x
        f0s = np.array([x for x in f0s if not np.isnan(x)])
        mr = {k: x for k, x in res['fichiers'][f'{v}/reference'].items() if k != 'asr'}
        res['voix'][v] = {'reference': dict(mr, f0_mediane_hz=round(f0r, 1)),
                          'f0_isoles_mediane_hz': round(float(np.median(f0s)), 1), 'f0_isoles_ecart_type_hz': round(float(np.std(f0s)), 1),
                          'similarite_timbre_min': min(sims), 'similarite_timbre_moyenne': round(float(np.mean(sims)), 3),
                          'ecretages': sum(res['fichiers'][k]['ecretage'] for k in res['fichiers'] if k.startswith(v + '/')),
                          'silences_interieurs_sup_0_5s': [k for k in res['fichiers'] if k.startswith(v + '/isole') and res['fichiers'][k]['plus_long_silence_interieur_s'] > 0.5],
                          'asr_ecart_moyen_mots_phrases': round(float(np.mean([f['asr']['ecart_lettres'] for k, f in res['fichiers'].items()
                                                                     if k.startswith(v + '/isole') and 'asr' in f])), 3) if whisper else None,
                          'asr_ecart_moyen_decoupe': round(float(np.mean([f['asr']['ecart_lettres'] for k, f in res['fichiers'].items()
                                                                     if k.startswith(v + '/decoupe') and 'asr' in f])), 3) if whisper else None,
                          'asr_ecart_reference': res['fichiers'].get(f'{v}/reference', {}).get('asr', {}).get('ecart_lettres'),
                          'calcul_moyen_s': round(float(np.mean([f['calcul_s'] for k, f in p['fichiers'].items() if k.startswith(v + '/')])), 1)}
    json.dump(res, open(os.path.join(sortie, 'mesures.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float)
    page(sortie, p, res)
    print(json.dumps(res['voix'], ensure_ascii=False, indent=1, default=float))


def choisir(sortie, whisper):
    """Compare les références candidates (generer --candidats) : exactitude Whisper, puis régularité de la hauteur
    (écart type de F0 en demi-tons, plus faible = plus uniforme). Écrit DOSSIER/candidats.json ; l'écoute tranche."""
    import glob, numpy as np, soundfile as sf, librosa
    p = json.load(open(os.path.join(sortie, 'parametres.json'), encoding='utf-8'))
    cles = [(os.path.relpath(f, sortie)[:-4], p['reference']) for f in sorted(glob.glob(os.path.join(sortie, '*', 'candidats', '*.wav')))]
    asr = transcrire(sortie, whisper, cles)
    res = {}
    for cle, _ in cles:
        wav, sr = sf.read(os.path.join(sortie, cle + '.wav'), dtype='float32')
        f0, voise, _ = librosa.pyin(librosa.resample(wav, orig_sr=sr, target_sr=16000), fmin=60, fmax=400, sr=16000)
        f0 = f0[voise]
        res[cle] = dict(mesurer(wav, sr), asr=asr[cle], f0_mediane_hz=round(float(np.median(f0)), 1),
                        f0_ecart_demi_tons=round(float(np.std(12 * np.log2(f0 / np.median(f0)))), 2))
    choix = {}
    for v in sorted({c.split('/')[0] for c in res}):
        c = [k for k in res if k.startswith(v + '/')]
        meilleur = min(res[k]['asr']['ecart_lettres'] for k in c)
        choix[v] = min((k for k in c if res[k]['asr']['ecart_lettres'] <= meilleur + 0.01), key=lambda k: res[k]['f0_ecart_demi_tons'])
    json.dump({'candidats': res, 'choix': choix}, open(os.path.join(sortie, 'candidats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float)
    for k, m in res.items():
        print(k, m['asr']['ecart_lettres'], m['f0_mediane_hz'], m['f0_ecart_demi_tons'], m['parole_s'], m['rms_dbfs'])
    print('choix :', choix)


def studio_wav(wav, sr, cible=-20.0):
    """Traitement « studio » d'un son : silences de début et de fin égalisés (0,1 s de marge + 0,25 s), coupe-bas 70 Hz,
    compression douce 2:1, niveau de parole commun (RMS actif = cible dBFS), crête limitée à -1 dBFS. Aucun étirement :
    la durée est vérifiée égale, à l'échantillon près, au morceau gardé plus ses bords (une voyelle n'est jamais allongée)."""
    import subprocess, tempfile, numpy as np, soundfile as sf
    ff = lambda a, b, filtre: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', filtre, '-c:a', 'pcm_s24le', b], check=True)
    m = mesurer(wav, sr)
    a, b = int(max(0, m['silence_debut_s'] - 0.1) * sr), len(wav) - int(max(0, m['silence_fin_s'] - 0.1) * sr)
    w, fondu, bord = wav[a:b].copy(), np.linspace(0, 1, int(0.01 * sr), dtype=np.float32), np.zeros(int(0.25 * sr), np.float32)
    w[:len(fondu)] *= fondu; w[-len(fondu):] *= fondu[::-1]
    with tempfile.TemporaryDirectory() as t:
        ecrire(os.path.join(t, '1.wav'), np.concatenate([bord, w, bord]), sr)
        ff(os.path.join(t, '1.wav'), os.path.join(t, '2.wav'), 'highpass=f=70,acompressor=threshold=0.125:ratio=2:attack=10:release=150')
        gain = cible - mesurer(sf.read(os.path.join(t, '2.wav'), dtype='float32')[0], sr)['rms_dbfs']
        ff(os.path.join(t, '2.wav'), os.path.join(t, '3.wav'), f'volume={gain:.2f}dB,alimiter=limit=0.891:attack=5:release=50:level=disabled:latency=1')
        sortie = sf.read(os.path.join(t, '3.wav'), dtype='float32')[0]
    ms = mesurer(sortie, sr)
    # aucun étirement (durée = morceau gardé + 2 bords, à l'échantillon près) et aucune saturation
    assert ms['crete_dbfs'] <= -0.9 and abs(ms['duree_s'] - (len(w) + 2 * len(bord)) / sr) <= 0.002, (m, ms)
    return sortie, m, ms


def studio(sortie, cible=-20.0):
    """Copie « studio » (studio_wav) de chaque son d'un dossier de MAD-012 dans DOSSIER/studio/ ; originaux intacts."""
    import glob, numpy as np, soundfile as sf
    p = json.load(open(os.path.join(sortie, 'parametres.json'), encoding='utf-8'))
    bilan = {}
    for v in sorted(p['voix']):
        for f in [os.path.join(sortie, v, 'reference.wav')] + sorted(glob.glob(os.path.join(sortie, v, 'isole', '*.wav')) + glob.glob(os.path.join(sortie, v, 'decoupe', '*.wav')) + glob.glob(os.path.join(sortie, v, 'serie', '*.wav'))):
            rel = os.path.relpath(f, sortie)
            wav, sr = sf.read(f, dtype='float32')
            w, m, ms = studio_wav(wav, sr, cible)
            dest = os.path.join(sortie, 'studio', rel)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            ecrire(dest, w, sr)
            bilan[rel] = {'brut': m, 'studio': ms}
    ecart = lambda v, cote: round(float(np.std([x[cote]['rms_dbfs'] for k, x in bilan.items() if k.startswith(v + '/isole')])), 2)
    resume = {v: {'niveau_ecart_type_db_brut': ecart(v, 'brut'), 'niveau_ecart_type_db_studio': ecart(v, 'studio')} for v in sorted(p['voix'])}
    json.dump({'cible_rms_dbfs': cible, 'resume': resume, 'fichiers': bilan}, open(os.path.join(sortie, 'studio', 'mesures_studio.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float)
    print(json.dumps(resume, indent=1))


def reconnu(attendu, transcrit):
    """Lettres transcrites = lettres attendues ; un tanwin entendu (« ون » ou « ن » final) est accepté."""
    a, b = squelette(attendu), squelette(transcrit)
    return b == a or re.sub('(ون|ن)$', '', b) == a


def compter(sortie):
    """Ajoute à mesures.json, par voix, le nombre de mots et phrases reconnus (22), isolés et découpés de la série."""
    chemin = os.path.join(sortie, 'mesures.json')
    res = json.load(open(chemin, encoding='utf-8'))
    f = res['fichiers']
    for v in res['voix']:
        for t in ('isole', 'decoupe'):
            res['voix'][v][f'reconnus_{t}'] = sum(reconnu(f[k]['asr']['attendu'], f[k]['asr']['transcrit']) for k in f if k.startswith(f'{v}/{t}/') and 'asr' in f[k])
        print(v, res['voix'][v]['reconnus_isole'], res['voix'][v]['reconnus_decoupe'])
    json.dump(res, open(chemin, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=float)


def squelette(t):
    """Lettres seules (sans voyelles, ponctuation ni variantes d'alif) : Whisper n'écrit pas les harakat."""
    import re, unicodedata
    t = ''.join(c for c in unicodedata.normalize('NFC', t) if not ('\u064b' <= c <= '\u065f' or c in '\u0670\u0640'))
    t = re.sub('[أإآٱ]', 'ا', t).replace('ى', 'ي').replace('ة', 'ه')
    return re.sub(r'[^\u0621-\u064a]', '', t)


def distance(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        prec, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            prec, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prec + (x != y))
    return d[-1]


def transcrire(sortie, whisper, cles_textes):
    """Transcription locale (faster-whisper large-v3, CPU) : indicateur d'intelligibilité, jamais une validation."""
    import librosa
    from faster_whisper import WhisperModel
    w = WhisperModel(whisper, device='cpu', compute_type='int8')
    out = {}
    for cle, texte in cles_textes:
        y, _ = librosa.load(os.path.join(sortie, cle + '.wav'), sr=16000)  # tableau 16 kHz : évite le décodeur av de faster-whisper
        segs, _ = w.transcribe(y, language='ar', beam_size=5, temperature=0, vad_filter=False,
                               condition_on_previous_text=False)
        obtenu = ''.join(s.text for s in segs).strip()
        a, b = squelette(texte), squelette(obtenu)
        out[cle] = {'attendu': texte, 'transcrit': obtenu, 'ecart_lettres': round(distance(a, b) / max(1, len(a)), 3)}
    return out


def page(sortie, p, res):
    """Page locale de comparaison (non publiée) : ouvrir DOSSIER/comparer.html dans un navigateur."""
    import html
    voix = sorted(p['voix'])
    st = lambda rel: (f'<small>studio :</small><audio controls preload="none" src="studio/{rel}"></audio>'
                      if os.path.exists(os.path.join(sortie, 'studio', rel)) else '')
    lignes = ['<tr><th>Référence</th>' + ''.join(f'<td><audio controls preload="none" src="{v}/reference.wav"></audio>{st(v + "/reference.wav")}</td>' for v in voix) + '</tr>']
    for g, elements in p['tests']:
        lignes.append(f'<tr class="g"><th colspan="{len(voix) + 1}">{g} : série <span>' + ''.join(
            f' {v} <audio controls preload="none" src="{v}/serie/{g}.wav"></audio>' for v in voix) + '</span></th></tr>')
        for i, t in enumerate(elements):
            cle = nom_fichier(g, i)
            cel = ''
            for v in voix:
                m = res['fichiers'].get(f'{v}/isole/{cle}', {})
                dec = (f'<small>découpé de la série :</small><audio controls preload="none" src="{v}/decoupe/{cle}.wav"></audio>'
                       if f'{v}/decoupe/{cle}' in res['fichiers'] else '<small>découpage impossible</small>')
                cel += (f'<td><small>isolé :</small><audio controls preload="none" src="{v}/isole/{cle}.wav"></audio>{st(f"{v}/isole/{cle}.wav")}{dec}'
                        f'<small>{m.get("duree_s", "?")} s · F0 {m.get("f0_mediane_hz", "?")} Hz · timbre {m.get("similarite_timbre_ref", "?")}</small>'
                        + (f'<small lang="ar" dir="rtl">Whisper : {html.escape(m["asr"]["transcrit"])} (écart {m["asr"]["ecart_lettres"]})</small>' if 'asr' in m else '')
                        + '</td>')
            lignes.append(f'<tr><th lang="ar" dir="rtl">{html.escape(t)}</th>{cel}</tr>')
    tete = ''.join(f'<th>Voix {v} : {html.escape(p["voix"][v]["nom"])}<br><small>seed {p["voix"][v]["seed"]}</small></th>' for v in voix)
    open(os.path.join(sortie, 'comparer.html'), 'w', encoding='utf-8').write(f'''<!doctype html><html lang="fr"><meta charset="utf-8">
<title>MAD-012 : comparer les voix</title><style>body{{font:15px system-ui;margin:1rem}}table{{border-collapse:collapse}}td,th{{border:1px solid #ccc;padding:.3rem;vertical-align:top}}
th[lang=ar]{{font-size:1.6rem;font-family:"Noto Naskh Arabic",serif}}small{{display:block;color:#555}}audio{{width:14rem}}tr.g th{{background:#eef;text-align:left}}</style>
<h1>MAD-012 : voix candidates (VoxCPM2, local)</h1>
<p>Page locale, non publiée. Aucune prononciation n'est validée par ces mesures : écoute humaine obligatoire.</p>
<table><tr><th>Texte</th>{tete}</tr>{"".join(lignes)}</table></html>''')


if __name__ == '__main__':
    a = sys.argv[1:]
    arg = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    if a and a[0] == 'generer':
        generer(arg('--modele'), arg('--sortie'), arg('--voix', 'A,B,C').split(','), int(arg('--etapes', '30')),
                arg('--mode', 'fidele'), arg('--groupes') and arg('--groupes').split(','),
                arg('--candidats') and [int(x) for x in arg('--candidats').split(',')], arg('--textes'), arg('--seed') and int(arg('--seed')))
    elif a and a[0] == 'choisir':
        choisir(arg('--sortie'), arg('--whisper'))
    elif a and a[0] == 'compter':
        compter(arg('--sortie'))
    elif a and a[0] == 'studio':
        studio(arg('--sortie'))
    elif a and a[0] == 'analyser':
        analyser(arg('--sortie'), arg('--whisper'))
    else:
        print(__doc__)
