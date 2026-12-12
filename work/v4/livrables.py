"""Livrables du lot 6 (V4) produits à partir des séances : rien n'est recopié à la main.

python3 -I work/v4/livrables.py → docs/v4/referentiel_exemples_corriges.md, matrice_competences.md, couverture_lecons.md
"""
import glob, json, os

SEANCES = 'app/content/fr/seances'
PILOTES = ['A-001', 'A-002', 'A-004', 'B-001', 'B-006']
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
    L = ['# Référentiel des exemples corrigés (cinq pilotes)', '',
         'Généré par `python3 -I work/v4/livrables.py` depuis les fichiers des séances. Chaque notion principale a trois exemples : **application directe**, **variation** (un seul élément change), **contraste** (la forme voisine, montrée à côté). Le raisonnement est affiché sous chaque exemple ; les pièges viennent du raisonnement et de l’aide « Explique mon erreur ».',
         '', 'Tous les textes arabes sont originaux et faits de mots du relevé. **Relecture par un arabophone nécessaire** (voir `validation_linguistique.md`).', '']
    for sid in PILOTES:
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
    L = ['# Matrice des compétences (cinq pilotes)', '',
         'Généré par `python3 -I work/v4/livrables.py`. Pour chaque compétence : où elle est travaillée, sous quelle modalité, et ce qui prouve la maîtrise.', '',
         '**Modalités** (V4, principe « Production ») : *reconnaissance* (choisir, trier, repérer) ; *reconstruction* (remettre en ordre, écrire avec des lettres à toucher) ; *guidage* (indice ou rappel de la règle consulté : la réussite est notée « avec aide ») ; *autonomie* (réponse écrite sans liste). L’oral et la lecture chronométrée sont **autoévalués** et ne comptent jamais dans le score (P18).', '',
         '**Preuve de maîtrise** : la *première* réponse, donnée sans aide, au quiz (P04 : lire une correction n’apporte rien au score). Une séance est validée à 80 % **et** compétence centrale réussie au quiz. La reprise différée (Rappel suivant, cartes, Mes erreurs) vérifie la mémorisation (P20). Chaque compétence garde ses difficultés séparément (P11).', '']
    for sid in PILOTES:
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
         f'Généré par `python3 -I work/v4/livrables.py`. Le programme compte {TOTAL_PROGRAMME} séances ; le tableau liste celles qui existent dans `app/content/fr/seances/`. Les cinq pilotes ont la structure V4 complète ; les autres gardent la structure V2 jusqu’à la validation (aucune généralisation sans accord).', '',
         '| Séance | Type | Pilote V4 | Volets | Exemples corrigés | À vous de jouer | Aides « Je n’ai pas compris » | Album (schéma) | Compétences (centrale) | Prérequis déclarés |', '|---|---|---|---|---|---|---|---|---|---|']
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
        L.append(f'| {s["id"]} | {s.get("type")} | {"oui" if s["id"] in PILOTES else "non"} | {len(volets)} | {ex or "—"} | {"oui (+ phrase inédite)" if s.get("a_toi") else "—"} | {len(s.get("aides", [])) or "—"} | {"oui" if alb else "—"}{" (oui)" if alb.get("schema") else ""} | {len(s.get("competences", {}))} (`{s.get("competence", "")}`) | {", ".join(prer) or "—"}{(" ; " if prer and rap else "") + rap} |')
    L += ['', f'{n} séances construites sur {TOTAL_PROGRAMME} ; {TOTAL_PROGRAMME - n} restent à écrire (hors périmètre V4 : B-007 et la suite attendent la validation des pilotes).', '',
          '**Contrôles de prérequis** : P03 (les exemples, « À vous de jouer » et les aides d’un pilote du module B n’emploient que des mots déjà montrés) est vérifié automatiquement par `build_contenu.py` ; pour le module A, les mots servent de formes à observer et ne sont pas notés (règle « montré, pas évalué »).']
    return L


if __name__ == '__main__':
    for nom, f in (('referentiel_exemples_corriges.md', referentiel), ('matrice_competences.md', matrice), ('couverture_lecons.md', couverture)):
        lignes = f()
        open(os.path.join('docs/v4', nom), 'w', encoding='utf-8').write('\n'.join(lignes) + '\n')
        print(nom, len(lignes), 'lignes')
