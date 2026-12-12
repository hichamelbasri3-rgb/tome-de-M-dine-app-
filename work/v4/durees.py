"""Durée estimée des cinq pilotes, avant (commit cd1f726) et après V4, volet par volet.

Lancer : python3 -I work/v4/durees.py <dossier des séances avant> → docs/v4/preuves/lot5k_durees.md
Estimation, pas chronométrage : lecture du français à 150 mots/min (débutant attentif), arabe à
20 mots/min avec écoute, temps fixe par forme de question (table T). Même formule avant et après :
seul l'écart compte. La vraie mesure se fera pendant l'essai à dix personnes (etat.durees).
"""
import json, re, sys, os

PILOTES = ['A-001', 'A-002', 'A-004', 'B-001', 'B-006']
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'scripts'))
from duree import estimer  # noqa: E402  (formule unique, aussi écrite dans index.json)


def main():
    avant_dir = sys.argv[1]
    lignes = ['# Lot 5K : durée estimée des cinq pilotes, avant et après V4', '',
              'Généré par `python3 -I work/v4/durees.py <séances de cd1f726>`. **Estimation**, pas chronométrage : français lu à 150 mots/min, arabe à 20 mots/min avec écoute, temps fixe par forme de question (QCM 15 s, écriture 45 s, réponse libre 60 s, oral 60 s…). Même formule avant et après : seul l’écart est parlant. La mesure réelle (temps par volet enregistré dans `etat.durees`) se fera pendant l’essai à dix personnes.', '',
              '| Pilote | Version | Rappel | Leçon | Exemples corrigés | Exercices | Synthèse | Quiz | **Séance** | Album (hors séance) |', '|---|---|---|---|---|---|---|---|---|---|']
    for sid in PILOTES:
        for nom, chemin in (('avant', os.path.join(avant_dir, f'{sid}.json')), ('après', f'app/content/fr/seances/{sid}.json')):
            e = estimer(json.load(open(chemin, encoding='utf-8')))
            lignes.append(f"| {sid} | {nom} | {e['Rappel']} | {e['Leçon']} | {e['Exemples corrigés'] or '—'} | {e['Exercices']} | {e['Synthèse']} | {e['Quiz']} | **{e['Séance']} min** | {e['Album'] or '—'} |")
    lignes += ['', 'Durées en minutes. Le rythme de 15 min reste possible : la séance s’arrête après la Leçon et reprend aux Exemples corrigés le lendemain (point d’arrêt conservé, essai V4volets).']
    open('docs/v4/preuves/lot5k_durees.md', 'w', encoding='utf-8').write('\n'.join(lignes) + '\n')
    print('\n'.join(lignes[4:]))


if __name__ == '__main__':
    main()
