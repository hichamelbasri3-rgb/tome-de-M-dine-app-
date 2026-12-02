import json,sys
def note(path,fid,sub,prefix='NOTE (texte non repris dans l\'application ; sans effet sur les entrees) : '):
    d=json.load(open(path)); n=0
    for f in d['fiches']:
        if f['id']!=fid: continue
        out=[]
        for a in f['a_verifier']:
            if sub in a and not a.startswith(('VERIFIE','NOTE')):
                a=prefix+a; n+=1
            out.append(a)
        f['a_verifier']=out
    json.dump(d,open(path,'w'),ensure_ascii=False,indent=1)
    print(path.split('/')[-1],fid,'notes:',n)
    return n
