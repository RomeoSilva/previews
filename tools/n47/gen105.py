import sys, os, json, re, unicodedata, math
sys.path.insert(0,'/home/claude/n47')
os.environ['CSTART']=json.dumps({'rest':13,'dental':16,'prop':14})
from PIL import Image, ImageStat
import gen
L=[l.strip().split('|') for l in open('/home/claude/n105/cand2.txt') if l.strip()]
F={r[0]:r for r in json.load(open('/home/claude/n105/fetch.json'))}
def slugify(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower();return re.sub(r'[^a-z0-9]+','-',s).strip('-')
def ent(im):
    h=im.convert('L').histogram();n=sum(h);return -sum(c/n*math.log2(c/n) for c in h if c)
# imágenes: filtrar logos/planos y quedarnos con las 3 más «foto»
import glob
for f in glob.glob('/home/claude/n105/ph2/*'): os.remove(f)
for i in range(len(L)):
    c=[]
    for f in glob.glob(f'/home/claude/n105/ph/{i}_*.img'):
        try:
            im=Image.open(f);im.load();im=im.convert('RGB');w,h=im.size
            if w<600 or h<300 or w/h>3.2 or h/w>1.6: continue
            e=ent(im);st=ImageStat.Stat(im.convert('L')).stddev[0]
            if e<6.2 or st<30: continue
            c.append((e+min(w,1600)/1600,im))
        except Exception: pass
    c.sort(key=lambda x:-x[0])
    for j,(_,im) in enumerate(c[:3]): im.save(f'/home/claude/n105/ph2/x{i}_{j}.jpg',quality=90)
gen.PHDIR='/home/claude/n105/ph2'
TY={'dental':'dental','fisio':'fisio','vet':'vet','academia':'academia','inmobiliaria':'inmo'}
existing=set(os.listdir('/home/claude/previews'))
C={};RAW={};used=set()
for i,(city,sec,name,rt,rv,ph,web) in enumerate(L):
    s=slugify(name)
    if s in existing or s in used: s=slugify(name+' '+city)
    if s in existing or s in used: s=s+f'-{i}'
    used.add(s)
    wa=F[i][3] if F[i][3] else ''
    if wa.startswith('34'): wa=wa[2:]
    if not wa and ph[:1] in '67': wa=ph
    C[f'x{i}']=(s,name.strip(),TY[sec],web,wa,{'city':city})
    RAW[f'x{i}']={'rating':rt,'reviews':int(rv),'phone':'+34 '+ph,'rv':[],'addr':city,'hours':'','img':[]}
gen.C=C;gen.RAW=RAW
res=[gen.build(k) for k in C]
json.dump(res,open('/home/claude/n105/built.json','w'),ensure_ascii=False,indent=1)
print(len(res),'construidas;',sum(1 for k in C if glob.glob(f'/home/claude/n105/ph2/{k}_*')),'con foto')
