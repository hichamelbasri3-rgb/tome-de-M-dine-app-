import json,glob,sys,re
pat=sys.argv[1]; mode=sys.argv[2] if len(sys.argv)>2 else 'spec'
def generic(a):
    return ('100 dpi' in a or 'sans zoom' in a) and not re.search(r"['«]|[؀-ۿ]",a)
for p in sorted(glob.glob('/home/claude/inventaire/'+pat)):
    if 'banque' in p: continue
    d=json.load(open(p))
    for f in d.get('fiches',[]):
        for a in f['a_verifier']:
            if a.startswith(('VERIFIE','NOTE')) or 'retiree' in a: continue
            if not any(k in a for k in ('zoom','confirmer','incertain','100 dpi','?')): continue
            g=generic(a)
            if (mode=='spec' and not g) or (mode=='gen' and g):
                print(p.split('/')[-1],'|',f['id'],'|',f['pages_pdf'],'|',a[:230])
