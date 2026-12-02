import json,glob,re,sys
pat=sys.argv[1]
P="NOTE (lecture generale a 100 dpi ; texte non repris mot a mot ; les points precis ont ete verifies a part) : "
tot=0
for p in glob.glob('/home/claude/inventaire/'+pat):
    if 'banque' in p: continue
    d=json.load(open(p)); ch=0
    for f in d.get('fiches',[]):
        out=[]
        for a in f['a_verifier']:
            if not a.startswith(('VERIFIE','NOTE')) and ('100 dpi' in a or 'sans zoom' in a) and not re.search(r'[؀-ۿ«]',a):
                a=P+a; ch+=1
            out.append(a)
        f['a_verifier']=out
    if ch: json.dump(d,open(p,'w'),ensure_ascii=False,indent=1); tot+=ch
print('converties',tot)
