import json, sys
def resolve(path, fid, sub, new, vocab_fix=None):
    """Remplace l'item a_verifier contenant sub par 'VERIFIE AU ZOOM : new'. vocab_fix: dict old_ar->(new_ar or None to delete) ou fonction."""
    d = json.load(open(path))
    hit = 0
    for f in d['fiches']:
        if f['id'] != fid: continue
        for i, a in enumerate(f.get('a_verifier', [])):
            if sub in a:
                f['a_verifier'][i] = 'VERIFIE AU ZOOM : ' + new; hit += 1
        for v in f['vocabulaire']:
            if sub in v.get('note', '') and ('zoom' in v.get('note','') or 'confirmer' in v.get('note','')):
                v['note'] = v['note'].split(' ; ')[0] + ' ; verifie au zoom : ' + new if v['note'] else 'verifie au zoom : ' + new; hit += 1
        if vocab_fix:
            for old, nw in vocab_fix.items():
                for v in list(f['vocabulaire']):
                    if v['ar'] == old:
                        if nw is None: f['vocabulaire'].remove(v)
                        elif isinstance(nw, dict): v.update(nw)
                        else: v['ar'] = nw
                        hit += 1
    json.dump(d, open(path, 'w'), ensure_ascii=False, indent=2)
    print(path, fid, 'modifs:', hit)
