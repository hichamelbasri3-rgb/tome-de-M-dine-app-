"""Durée estimée des cinq pilotes, avant (commit cd1f726) et après V4, volet par volet.

Lancer : python3 -I work/v4/durees.py <dossier des séances avant> → docs/v4/preuves/lot5k_durees.md
Estimation, pas chronométrage : lecture du français à 150 mots/min (débutant attentif), arabe à
20 mots/min avec écoute, temps fixe par forme de question (table T). Même formule avant et après :
seul l'écart compte. La vraie mesure se fera pendant l'essai à dix personnes (etat.durees).
"""
import json, re, sys, os

PILOTES = ['A-001', 'A-002', 'A-004', 'B-001', 'B-006']
T = {'qcm': 15, 'vf': 10, 'ecoute': 20, 'ecrire': 45, 'ordre': 40, 'relier': 40, 'tri': 50, 'erreur': 30,
     'libre': 60, 'oral': 60, 'redaction': 300, 'rapide': 60, 'trace': 60, 'paires': 40}
AR = re.compile(r'[؀-ۿ]+')


TECH = {'id', 'comp', 'forme', 'img', 'mode', 'rep', 'sorte', 'partie', 't', 'audio', 'dessin', 'seance'}


def textes(x):
    """Toutes les chaînes à lire dans x (valeurs des champs techniques exclues)."""
    if isinstance(x, str): yield x
    elif isinstance(x, list):
        for y in x: yield from textes(y)
    elif isinstance(x, dict):
        for k, y in x.items():
            if k not in TECH: yield from textes(y)


def lire(x):
    t = ' '.join(textes(x)); ar = len(AR.findall(t)); fr = len(AR.sub(' ', t).split())
    return fr / 150 * 60 + ar / 20 * 60


def item(it, forme=None):
    return T.get(it.get('forme') or forme, 30)


def estimer(s):
    v = {}
    v['Rappel'] = sum(item(x) for x in s.get('rappel', [])) + 120  # + cartes du jour (au plus 2 min ici : profil neuf)
    lecon = [b for b in s.get('contenu', []) if b.get('t') != 'verif']
    v['Leçon'] = lire(lecon) + sum(item(b) for b in s.get('contenu', []) if b.get('t') == 'verif') + lire(s.get('objectif', [])) + (item(s['devinette']) if s.get('devinette') else 0)
    ex = s.get('exemples_corriges', [])
    v['Exemples corrigés'] = sum(lire({k: it.get(k) for k in ('consigne', 'ar', 'fr', 'raisonnement', 'contraste')}) for n in ex for it in n['items'])
    exos = [item(it, g.get('forme')) for g in s.get('exercices', []) for it in g['items']]
    a_toi = [s['a_toi']] if s.get('a_toi') else []  # un seul « À vous de jouer » par séance, avec sa question inédite
    v['Exercices'] = sum(exos) + sum(item(x) + (item(x['inedite']) if x.get('inedite') else 0) for x in a_toi)
    alb = s.get('album') or {}
    v['Synthèse'] = 60 + lire(s.get('retenir', [])) + (90 if alb.get('schema') else 0)  # redire de mémoire 1 min ; schéma à reconstruire
    v['Quiz'] = sum(item(q) for q in s.get('quiz', [])) + 30
    v['Album (hors séance)'] = lire({k: alb.get(k) for k in ('ar', 'fr', 'regle')}) + sum(item(q) for q in alb.get('questions', [])) if alb else 0
    return {k: round(x / 60, 1) for k, x in v.items()}


def main():
    avant_dir = sys.argv[1]
    lignes = ['# Lot 5K : durée estimée des cinq pilotes, avant et après V4', '',
              'Généré par `python3 -I work/v4/durees.py <séances de cd1f726>`. **Estimation**, pas chronométrage : français lu à 150 mots/min, arabe à 20 mots/min avec écoute, temps fixe par forme de question (QCM 15 s, écriture 45 s, réponse libre 60 s, oral 60 s…). Même formule avant et après : seul l’écart est parlant. La mesure réelle (temps par volet enregistré dans `etat.durees`) se fera pendant l’essai à dix personnes.', '',
              '| Pilote | Version | Rappel | Leçon | Exemples corrigés | Exercices | Synthèse | Quiz | **Séance** | Album (hors séance) |', '|---|---|---|---|---|---|---|---|---|---|']
    for sid in PILOTES:
        for nom, chemin in (('avant', os.path.join(avant_dir, f'{sid}.json')), ('après', f'app/content/fr/seances/{sid}.json')):
            e = estimer(json.load(open(chemin, encoding='utf-8')))
            total = round(sum(v for k, v in e.items() if not k.startswith('Album')), 1)
            lignes.append(f"| {sid} | {nom} | {e['Rappel']} | {e['Leçon']} | {e['Exemples corrigés'] or '—'} | {e['Exercices']} | {e['Synthèse']} | {e['Quiz']} | **{total} min** | {e['Album (hors séance)'] or '—'} |")
    lignes += ['', 'Durées en minutes. Le rythme de 15 min reste possible : la séance s’arrête après la Leçon et reprend aux Exemples corrigés le lendemain (point d’arrêt conservé, essai V4volets).']
    open('docs/v4/preuves/lot5k_durees.md', 'w', encoding='utf-8').write('\n'.join(lignes) + '\n')
    print('\n'.join(lignes[4:]))


if __name__ == '__main__':
    assert round(lire('un deux trois') * 150 / 60) == 3 and round(lire('هَذَا قَلَمٌ') * 20 / 60) == 2  # contrôle de la formule
    main()
