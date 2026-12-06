# Lot 5 du cahier : trois questions par fiche d'Album (une question globale, un détail, une réutilisation).
# Rejouable. Lancer : python3 -I work/cahier/lot5_album.py
import json

Q = {
    'A-002': [
        {'forme': 'qcm', 'consigne': 'Question globale : quel point commun ont ces trois mots ?', 'choix': ['un son long', 'un soukoun', 'aucune voyelle'], 'rep': 0,
         'corrige': 'Chacun a un son long : بَا dans بَابٌ, سُو dans سُوقٌ, تِي dans تِينٌ.'},
        {'forme': 'qcm', 'consigne': 'Détail : dans سُوقٌ, quelle lettre allonge le son u ?', 'choix': ['و', 'ق', 'س'], 'rep': 0,
         'corrige': 'و après la damma allonge le u : سُو = sū.'},
        {'forme': 'qcm', 'consigne': 'Réutilisation : quel son long entend-on dans تِينٌ ?', 'choix': ['ī', 'ā', 'ū'], 'rep': 0,
         'corrige': 'ي après la kasra allonge le i : تِي = tī.'},
    ],
    'B-001': [
        {'forme': 'qcm', 'consigne': 'Question globale : que fait la personne qui parle ?', 'choix': ['elle demande ce que sont des objets', 'elle compte des objets', 'elle salue quelqu’un'], 'rep': 0,
         'corrige': 'Elle demande مَا هَٰذَا؟ « Qu’est-ce que c’est ? », puis elle répond.'},
        {'forme': 'qcm', 'consigne': 'Détail : comment le texte dit-il « C’est une clé » ?', 'choix': ['هَٰذَا مِفْتَاحٌ.', 'هَٰذَا كُرْسِيٌّ.', 'هَٰذَا سَرِيرٌ.'], 'rep': 0,
         'corrige': 'مِفْتَاحٌ = une clé.'},
        {'forme': 'qcm', 'consigne': 'Réutilisation, avec un autre objet : on vous montre une porte et l’on vous demande مَا هَٰذَا؟. Que répondez-vous ?', 'choix': ['هَٰذَا بَابٌ.', 'بَابٌ هَٰذَا.', 'مَا هَٰذَا بَابٌ؟'], 'rep': 0,
         'corrige': 'هَٰذَا + le nom : هَٰذَا بَابٌ. « C’est une porte. »'},
    ],
    'B-006': [
        {'forme': 'qcm', 'consigne': 'Question globale : combien d’objets le texte décrit-il ?', 'choix': ['trois', 'deux', 'quatre'], 'rep': 0,
         'corrige': 'Trois : le lit, la chaise et le bureau.'},
        {'forme': 'qcm', 'consigne': 'Détail : que dit le texte de la chaise ?', 'choix': ['elle est petite', 'elle est grande', 'elle est neuve'], 'rep': 0,
         'corrige': 'وَالْكُرْسِيُّ صَغِيرٌ. « et la chaise est petite ».'},
        {'forme': 'qcm', 'consigne': 'Réutilisation : comment dire « Le lit est grand. » ?', 'choix': ['السَّرِيرُ كَبِيرٌ.', 'السَّرِيرُ الْكَبِيرُ', 'سَرِيرٌ كَبِيرٌ'], 'rep': 0,
         'corrige': 'Ce dont on parle, défini, puis l’information, indéfinie : السَّرِيرُ كَبِيرٌ. (السَّرِيرُ الْكَبِيرُ = « le grand lit », un groupe de mots.)'},
    ],
}
for sid, qs in Q.items():
    p = f'app/content/fr/seances/{sid}.json'
    s = json.load(open(p, encoding='utf-8'))
    s['album']['questions'] = qs
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2); f.write('\n')
print('Album : 3 questions par fiche')
