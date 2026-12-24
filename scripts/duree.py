"""Durée **estimée** d'une séance, volet par volet (une seule formule pour l'appli et les rapports).

Estimation, pas chronométrage : français lu à 150 mots/min (débutant attentif), arabe à 20 mots/min avec écoute,
temps fixe par forme de question (table T). La durée réelle est mesurée dans l'appli (etat.durees) et affichée
à part, sous le nom « mesurée ».
"""
import re

T = {'qcm': 15, 'vf': 10, 'ecoute': 20, 'ecrire': 45, 'ordre': 40, 'relier': 40, 'tri': 50, 'erreur': 30,
     'libre': 60, 'oral': 60, 'redaction': 300, 'rapide': 60, 'trace': 60, 'paires': 40}
AR = re.compile(r'[؀-ۿ]+')
TECH = {'id', 'comp', 'forme', 'img', 'mode', 'rep', 'sorte', 'partie', 't', 'audio', 'dessin', 'seance'}
VOLETS = ('Rappel', 'Leçon', 'Exemples corrigés', 'Exercices', 'Synthèse', 'Quiz')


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
    """Minutes par volet, plus « Approfondir » (parcours de 45 min) et « Album » (hors séance)."""
    v = {}
    # Rappel : cartes du jour (2 min ici), questions de la séance, puis celles que l'appli reprend des séances d'avant (MAD-017)
    repris = max(0, 2 - len(s.get('rappel', []))) + 1 if s.get('id') not in (None, 'A-001') else 0
    v['Rappel'] = sum(item(x) for x in s.get('rappel', [])) + 20 * repris + 120
    lecon = [b for b in s.get('contenu', []) if b.get('t') not in ('verif', 'pratique')]
    # pratique d'un dialogue (G2) : chaque réplique écoutée, répétée, jouée dans les deux rôles (environ 30 s par réplique)
    repliques, pratique = 0, 0
    for b in s.get('contenu', []):
        if b.get('t') == 'exemple' and re.match(r"^[A-ZÀ-Ý][\w'-]+ : ", b.get('fr', '')): repliques += 1
        elif b.get('t') == 'pratique': pratique += 30 * repliques; repliques = 0
        elif b.get('t') == 'titre': repliques = 0
    v['Leçon'] = lire(lecon) + pratique + sum(item(b) for b in s.get('contenu', []) if b.get('t') == 'verif') + lire(s.get('objectif', []))
    v['Exemples corrigés'] = sum(lire({k: it.get(k) for k in ('consigne', 'ar', 'fr', 'raisonnement', 'contraste')}) for n in s.get('exemples_corriges', []) for it in n['items'])
    exos = [item(it, g.get('forme')) for g in s.get('exercices', []) for it in g['items']]
    t = s.get('a_toi')
    v['Exercices'] = sum(exos) + (item(t) + (item(t['inedite']) if t.get('inedite') else 0) if t else 0)
    alb = s.get('album') or {}
    v['Synthèse'] = 60 + lire(s.get('retenir', [])) + (90 if alb.get('schema') else 0)  # redire de mémoire 1 min ; schéma
    v['Quiz'] = sum(item(q) for q in s.get('quiz', [])) + 30
    v['Approfondir'] = 6 * 25  # parcours de 45 min : jusqu'à 6 exercices facultatifs des séances précédentes du module
    v['Album'] = (lire({k: alb.get(k) for k in ('ar', 'fr', 'regle')}) + sum(item(q) for q in alb.get('questions', []))) if alb else 0
    m = {k: round(x / 60, 1) for k, x in v.items()}
    m['Séance'] = round(sum(m[k] for k in VOLETS), 1)
    return m


assert round(lire('un deux trois') * 150 / 60) == 3 and round(lire('هَذَا قَلَمٌ') * 20 / 60) == 2  # contrôle de la formule
assert estimer({'quiz': [{'forme': 'qcm'}] * 2})['Quiz'] == 1.0
assert estimer({'contenu': [{'t': 'exemple', 'ar': '', 'fr': 'Anas : '}] * 2 + [{'t': 'pratique'}]})['Leçon'] == 1.0
