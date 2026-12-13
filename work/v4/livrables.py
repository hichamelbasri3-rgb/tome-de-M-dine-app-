"""Livrables du lot 6 (V4) produits à partir des séances : rien n'est recopié à la main.

python3 -I work/v4/livrables.py → docs/v4/referentiel_exemples_corriges.md, matrice_competences.md, couverture_lecons.md,
tableau_seances.md
"""
import glob, json, os, sys

sys.path.insert(0, 'scripts')
from build_contenu import EXCEPTIONS, PILOTES as _P, V4  # noqa: E402  (une seule liste des séances V4)

SEANCES = 'app/content/fr/seances'
PILOTES = list(_P)
V4 = sorted(V4, key=lambda x: (x[0], x))  # pilotes et séances généralisées (G3, G4)
TOTAL_PROGRAMME = 300
# Modalités V4 (principe « Production ») : reconnaissance, reconstruction, guidage, autonomie.
MODALITE = {'qcm': 'reconnaissance', 'vf': 'reconnaissance', 'ecoute': 'reconnaissance', 'tri': 'reconnaissance', 'erreur': 'reconnaissance',
            'relier': 'reconnaissance', 'paires': 'reconnaissance', 'ordre': 'reconstruction', 'ecrire': 'reconstruction', 'trace': 'reconstruction',
            'libre': 'autonomie', 'redaction': 'autonomie', 'oral': 'autonomie (autoévaluée)', 'rapide': 'autonomie (autoévaluée)'}
AUTO = {'libre', 'oral', 'redaction', 'rapide'}


def seances():
    for p in sorted(glob.glob(f'{SEANCES}/*.json')):
        yield json.load(open(p, encoding='utf-8'))


def charger(sid):
    return json.load(open(f'{SEANCES}/{sid}.json', encoding='utf-8'))


def referentiel():
    L = ['# Référentiel des exemples corrigés (séances au format V4)', '',
         'Généré par `python3 -I work/v4/livrables.py` depuis les fichiers des séances. Chaque notion principale a trois exemples : **application directe**, **variation** (un seul élément change), **contraste** (la forme voisine, montrée à côté). Le raisonnement est affiché sous chaque exemple ; les pièges viennent du raisonnement et de l’aide « Explique mon erreur ».',
         '', 'Tous les textes arabes sont originaux et faits de mots du relevé. **Relecture par un arabophone nécessaire** (voir `validation_linguistique.md`).', '']
    for sid in V4:
        s = charger(sid)
        L += [f'## {sid} · {s["titre_fr"]}', '']
        for n in s.get('exemples_corriges', []):
            L += [f'### {n["notion"]}', '', f'Compétence : `{n["comp"]}` ({s["competences"].get(n["comp"], "")})', '']
            for x in n['items']:
                L.append(f'- **{x["sorte"]}** ({x["id"]}) · {x["consigne"]}')
                L.append(f'  - Modèle : {x["ar"]} · {x["fr"]}')
                L.append('  - Raisonnement : ' + ' → '.join(x['raisonnement']))
                if x.get('contraste'): L.append(f'  - Comparé à : {x["contraste"]["ar"]} · {x["contraste"]["fr"]}')
            pieges = [r for x in n['items'] for r in x['raisonnement'] if r.lower().startswith(('piège', 'attention'))]
            pieges += [a['erreur'] for a in s.get('aides', []) if a.get('notion') and (a['notion'] in n['notion'] or n['notion'] in a['notion'])]
            if pieges: L += ['', 'Pièges : ' + ' · '.join(dict.fromkeys(pieges))]
            L.append('')
        t = s.get('a_toi')
        if t:
            L += ['**À vous de jouer** (production autonome, P06)', '',
                  f'- {t["consigne"]} → {t.get("modele") or t.get("rep")} (indice : {t["indice"]} ; rappel : {t["rappel"]})',
                  f'- Phrase inédite (transfert, P14) : {t["inedite"]["consigne"]} → {t["inedite"].get("modele") or t["inedite"].get("rep")}', '']
    return L


def items_de(s):
    """(volet, forme, item) pour tout ce qui porte une compétence."""
    for q in s.get('rappel', []): yield 'Rappel', q['forme'], q
    for b in s.get('contenu', []):
        if b.get('t') == 'verif': yield 'Leçon (vérification)', b['forme'], b
    for n in s.get('exemples_corriges', []):
        for x in n['items']: yield 'Exemples corrigés (non noté)', 'exemple', {**x, 'comp': n['comp']}
    for g in s.get('exercices', []):
        for it in g['items']: yield 'Exercices', it.get('forme', g['forme']), it
    t = s.get('a_toi')
    if t:
        yield 'Exercices (À vous de jouer)', t['forme'], t
        yield 'Exercices (phrase inédite)', t['inedite']['forme'], t['inedite']
    for q in s.get('quiz', []): yield 'Quiz', q['forme'], q


def matrice():
    L = ['# Matrice des compétences (séances au format V4)', '',
         'Généré par `python3 -I work/v4/livrables.py`. Pour chaque compétence : où elle est travaillée, sous quelle modalité, et ce qui prouve la maîtrise.', '',
         '**Modalités** (V4, principe « Production ») : *reconnaissance* (choisir, trier, repérer) ; *reconstruction* (remettre en ordre, écrire avec des lettres à toucher) ; *guidage* (indice ou rappel de la règle consulté : la réussite est notée « avec aide ») ; *autonomie* (réponse écrite sans liste). L’oral et la lecture chronométrée sont **autoévalués** et ne comptent jamais dans le score (P18).', '',
         '**Preuve de maîtrise** : la *première* réponse, donnée sans aide, au quiz (P04 : lire une correction n’apporte rien au score). Une séance est validée à 80 % **et** compétence centrale réussie au quiz. La reprise différée (Rappel suivant, cartes, Mes erreurs) vérifie la mémorisation (P20). Chaque compétence garde ses difficultés séparément (P11).', '']
    for sid in V4:
        s = charger(sid)
        L += [f'## {sid} · {s["titre_fr"]}', '', f'Compétence centrale : `{s["competence"]}` ; secondaires : {", ".join(f"`{c}`" for c in s.get("secondaires", [])) or "aucune"}.', '',
              '| Compétence | Volets où elle est travaillée | Modalités | Questions au quiz (dont autoévaluées) | Preuve |', '|---|---|---|---|---|']
        par = {}
        for volet, forme, it in items_de(s):
            c = it.get('comp') or s['competence']
            d = par.setdefault(c, {'volets': {}, 'mod': set(), 'quiz': 0, 'auto': 0})
            d['volets'][volet] = d['volets'].get(volet, 0) + 1
            if forme != 'exemple': d['mod'].add(MODALITE.get(forme, forme))
            if it.get('indice') or it.get('_indice') or it.get('rappel'): d['mod'].add('guidage')
            if volet == 'Quiz': d['quiz'] += 1; d['auto'] += forme in AUTO
        for c, lib in s['competences'].items():
            d = par.get(c, {'volets': {}, 'mod': set(), 'quiz': 0, 'auto': 0})
            centrale = c == s['competence']
            preuve = ('quiz sans aide ≥ 80 % sur cette compétence (centrale : condition de validation)' if centrale else
                      'quiz sans aide' if d['quiz'] > d['auto'] else 'aucune preuve au quiz : travaillée seulement' if d['quiz'] == 0 else 'autoévaluation seulement')
            L.append(f'| `{c}` · {lib} | {", ".join(f"{v} ({n})" for v, n in d["volets"].items()) or "—"} | {", ".join(sorted(d["mod"])) or "—"} | {d["quiz"]} ({d["auto"]}) | {preuve} |')
        L.append('')
    return L


def couverture():
    L = ['# Couverture réelle par leçon et prérequis', '',
         f'Généré par `python3 -I work/v4/livrables.py`. Le programme compte {TOTAL_PROGRAMME} séances ; le tableau liste celles qui existent dans `app/content/fr/seances/`. Les cinq pilotes et les séances généralisées (alphabet A-003 à A-015, tome 1 B-002 à B-005 ; arbitrage du 12 décembre 2026) ont la structure V4 complète ; les révisions sont composées à l’ouverture.', '',
         '| Séance | Type | Format V4 | Volets | Exemples corrigés | À vous de jouer | Aides « Je n’ai pas compris » | Album (schéma) | Compétences (centrale) | Prérequis déclarés |', '|---|---|---|---|---|---|---|---|---|---|']
    n = 0
    for s in seances():
        n += 1
        if s.get('type') == 'revision':
            src = s.get('source', {})
            L.append(f'| {s["id"]} | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules {", ".join(src.get("modules", []))} |'); continue
        volets = ['Rappel', 'Leçon'] + (['Exemples'] if s.get('exemples_corriges') else []) + (['Exercices'] if s.get('exercices') or s.get('a_toi') else []) + (['Synthèse'] if s.get('retenir') else []) + ['Quiz']
        ex = sum(len(x['items']) for x in s.get('exemples_corriges', []))
        alb = s.get('album') or {}
        prer = sorted({a['prerequis']['seance'] for a in s.get('aides', []) if a['prerequis'].get('seance')})
        rap = 'rappel de la séance d’avant' if s.get('rappel') else ''
        L.append(f'| {s["id"]} | {s.get("type")} | {"pilote" if s["id"] in PILOTES else "généralisée" if s["id"] in V4 else "non"} | {len(volets)} | {ex or "—"} | {"oui (+ phrase inédite)" if s.get("a_toi") else "—"} | {len(s.get("aides", [])) or "—"} | {"oui" if alb else "—"}{" (oui)" if alb.get("schema") else ""} | {len(s.get("competences", {}))} (`{s.get("competence", "")}`) | {", ".join(prer) or "—"}{(" ; " if prer and rap else "") + rap} |')
    L += ['', f'{n} séances construites sur {TOTAL_PROGRAMME} ; {TOTAL_PROGRAMME - n} restent à écrire (hors périmètre : B-007 et la suite viendront à une étape ultérieure).', '',
          '**Contrôles de prérequis** : P03 (les exemples, « À vous de jouer » et les aides d’un pilote du module B n’emploient que des mots déjà montrés) est vérifié automatiquement par `build_contenu.py` pour toutes les séances V4 du module B ; pour le module A, les mots servent de formes à observer et ne sont pas notés (règle « montré, pas évalué »).']
    return L


GUIDES = {'qcm', 'vf', 'ecoute', 'tri', 'erreur', 'relier', 'completer', 'ordre', 'ecrire', 'trace'}


def tableau():
    """Tableau par séance demandé avant la livraison (arbitrage du 12 décembre 2026)."""
    index = json.load(open('app/content/fr/index.json', encoding='utf-8'))['seances']
    duree = {x['id']: x.get('duree', {}).get('Séance') for x in index}
    L = ['# Tableau par séance', '',
         'Généré par `python3 -I work/v4/livrables.py` depuis les fichiers des séances et `index.json` : rien n’est recopié à la main.', '',
         '**Lecture des colonnes**', '',
         '- *Notions* : celles des exemples corrigés (sinon les parties de la leçon). *Prérequis* : séances citées par les aides « Je n’ai pas compris », et le rappel de la séance d’avant.',
         '- *Exemples* : exemples corrigés (direct, variation, contraste par notion).',
         '- *Exercices* : **guidés** = choix, tri, lettres ou mots à toucher ; **autonomes** = réponse écrite sans liste, « À vous de jouer » et sa phrase inédite compris ; **oraux** = lecture à voix haute, jeu de rôle, lecture chronométrée (autoévalués, hors score). Exercices et quiz confondus.',
         '- *Écoutes* : questions dont la réponse dépend du son (dictées, écoutes) ; elles passent par la voix de l’appareil, et sans voix arabe elles sont « à vérifier », hors score. *Pistes à enregistrer* : mots, exemples et phrases d’album de la séance dans `referentiel_audio.md` ; **aucune n’est validée** par une écoute humaine (enregistrement d’un arabophone nécessaire).',
         '- *Durée estimée* : calcul de `build_contenu.py` (lecture, nombre de questions). La durée **mesurée** est enregistrée sur l’appareil de l’élève, volet par volet, et affichée séparément dans l’appli ; aucune mesure réelle n’existe encore ici.', '',
         '| Séance | Type | Notions | Prérequis | Exemples | Guidés | Autonomes | Oraux | Écoutes | Pistes à enregistrer | Album | Synthèse | Durée estimée | Exceptions |',
         '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
    for s in seances():
        sid = s['id']
        if s.get('type') == 'revision':
            src, test = s.get('source', {}), s.get('source', {}).get('test')
            vide = next((x.get('vide') for x in index if x['id'] == sid), False)
            portee = f'séances reprises ({", ".join(src.get("modules", []))}{" : " + ", ".join(src["types"]) if src.get("types") else ""}{", leçons %d à %d" % tuple(src["lecons"]) if src.get("lecons") else ""})'
            if test: cols = ['séances sources', '— (sans aide)', '—', '—', '—', 'celles des sources', 'celles des sources', '—', '« L’essentiel » de chaque source', 'selon les sources', '30 questions vérifiables, réparties par type de cours ; 80 % = château bâti']
            else: cols = ['séances sources', 'pièges des sources (repliés)', '12 tirés des sources', 'jusqu’à 1 écrit (hors score)', 'jusqu’à 1 (hors score)', 'celles des sources', 'celles des sources', '—', '« L’essentiel » de chaque source', 'selon les sources', 'vide : aucune séance source construite (sautée à l’Accueil)' if vide else 'composée à l’ouverture']
            L.append(f'| {sid} | {"test" if test else "révision"} | {portee} | ' + ' | '.join(cols) + ' |')
            continue
        notions = [n['notion'] for n in s.get('exemples_corriges', [])] or [b['fr'] if isinstance(b.get('fr'), str) else '' for b in s.get('contenu', []) if b.get('t') == 'titre']
        prer = sorted({a['prerequis']['seance'] for a in s.get('aides', []) if a['prerequis'].get('seance')})
        if s.get('rappel'): prer.append('rappel')
        items = [(it.get('forme', g['forme']), it) for g in s.get('exercices', []) for it in g['items']] + [(q['forme'], q) for q in s.get('quiz', [])]
        t = s.get('a_toi')
        guides = sum(f in GUIDES for f, _ in items)
        autonomes = sum(f in ('libre', 'redaction') for f, _ in items) + (2 if t and t.get('inedite') else 1 if t else 0)
        oraux = sum(f in ('oral', 'rapide') for f, _ in items)
        ecoutes = sum(bool(it.get('audio')) or f == 'ecoute' for f, it in items)
        alb = s.get('album') or {}
        pistes = len(s.get('mots', [])) + sum(len(n['items']) for n in s.get('exemples_corriges', [])) + (len([l for l in alb.get('ar', '').split('\n') if l]) if alb else 0)
        exc = [txt.split('.')[0] for (k, _), (_, txt) in EXCEPTIONS.items() if k == sid]
        if s.get('jours') == 2: exc.append('en deux jours, coupure après les exemples corrigés (décision du 13 décembre 2026, MAD-002)')
        elif (duree.get(sid) or 0) > 40: exc.append('durée au-delà de 40 min : deux jours avec les points d’arrêt, ou contenu à alléger (à trancher)')
        if sid not in V4: exc.append('pas au format V4')
        L.append(f'| {sid} | {s.get("type")} | {len(notions)} : {" ; ".join(notions)} | {", ".join(prer) or "—"} | {sum(len(n["items"]) for n in s.get("exemples_corriges", [])) or "—"} | {guides} | {autonomes} | {oraux} | {ecoutes} | {pistes} (aucune validée) | {"oui : schéma, " + str(len(alb.get("questions", []))) + " questions" if alb else "—"} | {str(len(s.get("retenir") or [])) + " points" if s.get("retenir") else "—"} | {duree.get(sid) or "—"} min | {" ; ".join(exc) or "—"} |')
    return L

if __name__ == '__main__':
    for nom, f in (('referentiel_exemples_corriges.md', referentiel), ('matrice_competences.md', matrice), ('couverture_lecons.md', couverture), ('tableau_seances.md', tableau)):
        lignes = f()
        open(os.path.join('docs/v4', nom), 'w', encoding='utf-8').write('\n'.join(lignes) + '\n')
        print(nom, len(lignes), 'lignes')
