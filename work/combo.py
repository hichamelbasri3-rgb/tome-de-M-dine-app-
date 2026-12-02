import sys,subprocess
from PIL import Image
pdf,out=sys.argv[1],sys.argv[2]; pages=[int(x) for x in sys.argv[3:]]
ims=[]
for p in pages:
    subprocess.run(['pdftoppm','-r','200','-f',str(p),'-l',str(p),'-png','-singlefile',pdf,'/tmp/zz'],check=True)
    a=Image.open('/tmp/zz.png').convert('RGB'); w,h=a.size
    ims.append(a.crop((0,int(h*0.06),w,int(h*0.92))))
W=ims[0].size[0]; H=sum(i.size[1] for i in ims)
c=Image.new('RGB',(W,H),'white'); y=0
for i in ims: c.paste(i,(0,y)); y+=i.size[1]
s=0.6 if len(pages)<=2 else 0.5
c=c.resize((int(W*s),int(H*s))); c.save(out); print(out,c.size)
