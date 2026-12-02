import json,glob,sys
pat=sys.argv[1]
n=0
for p in sorted(glob.glob('/home/claude/inventaire/'+pat)):
    if 'banque' in p: continue
    d=json.load(open(p))
    for f in d.get('fiches',[]):
        for a in f['a_verifier']:
            if a.startswith(('VERIFIE','NOTE')) or 'retiree' in a: continue
            if any(k in a for k in ('zoom','confirmer','incertain','100 dpi','?')):
                n+=1; print(f['id'],'|',a[:200])
print('total',n)
