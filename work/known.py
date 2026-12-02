import json, glob, re
def strip(s):
    return re.sub(r'[ً-ْٰـ]', '', s).replace('أ','ا').replace('إ','ا').replace('آ','ا').strip()
def known_set(exclude=()):
    k=set()
    for p in glob.glob('/home/claude/inventaire/*.json'):
        if any(p.endswith(e) for e in exclude): continue
        for f in json.load(open(p)).get('fiches',[]):
            for v in f['vocabulaire']:
                k.add(strip(v['ar']))
    return k
