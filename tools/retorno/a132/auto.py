# Genera la configuración de los 132 bocetos nuevos a partir de los datos de Maps (data-132.json)
import json,re,os,sys,unicodedata,colorsys,random,statistics
sys.path.insert(0,'/home/claude/ret');sys.path.insert(0,'/home/claude/ret/a132')
from shorts132 import SHORT,SEDE2,DOMI,INDIV
from PIL import Image,ImageDraw,ImageFilter,ImageFont

RAW=[x.split('|') for x in json.load(open('/home/claude/previews/tools/retorno/data-132.json'))]
IMGS=json.load(open('/home/claude/ret/a132/imgs.json'))
ADDR={int(l.split('|')[0]):l.split('|',1)[1].strip() for l in open('/home/claude/ret/a132/ad1.txt') if l.strip()}
SECMAP={'dental':'dental','estética':'estetica','fisio':'fisio','vet':'vet','inmo':'inmobiliaria'}
DAYN=['lunes','martes','miércoles','jueves','viernes','sábado','domingo']

def slugify(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-');return s
def tf(t): h,m=t.split(':');return int(h)+int(m)/60
def hours(h):
    d={}
    for p in h.replace('','').split(';'):
        p=p.strip()
        m=re.match(r'([a-záéíóúñ]+)(.*)',p)
        if not m: continue
        day,rest=m.group(1),m.group(2)
        if day not in DAYN: continue
        if '24 horas' in rest: d[day]=[[0,24]];continue
        rs=[[tf(a),tf(b)] for a,b in re.findall(r'(\d{1,2}:\d{2})–(\d{1,2}:\d{2})',rest)]
        rs=[[a,b if b>a else 24] for a,b in rs]
        d[day]=('FEST' if 'festivo' in rest and not rs else rs)
    if not d: return None,True
    out=[]
    for i,n in enumerate(DAYN):
        v=d.get(n,[])
        if v=='FEST':   # hoy (8-dic) es festivo: usar el horario del día siguiente laborable
            v=d.get(DAYN[(i+1)%7],[]);v=[] if v=='FEST' else v
        out.append(v)
    return out,False
def fmt(x): hh=int(x);mm=int(round((x-hh)*60));return f'{hh}:{mm:02d}'

NAMES=set('''Ana Andrea Ángela Antonio Alba Alberto Alejandro Alicia Álvaro Amparo Belén Bea Beatriz Blanca Brígida Brigida Carla Carlos Carmen Carolina Celia Cristina Clara Claudia Daniel Dani David Diego Elena Eva Esther Fernando Francisco Fran Gema Gloria Guillermo Helena Inés Irene Isabel Javier Jesús Jorge José Juan Julia Laura Lidia Lola Lorena Lucía Luis Manuel Manu Marta María Mar Mario Marina Marcos Mercedes Miguel Mónica Natalia Nerea Noelia Nuria Pablo Paula Pedro Pilar Rafa Rafael Raquel Rocío Rosa Rubén Sandra Sara Sergio Silvia Sofía Susana Teresa Toni Vanesa Verónica Víctor Virginia Yolanda Paco Ricardo Alejandra Patricia Iván Óscar Adrián Hugo Lourdes Marisa Miriam Macarena Inma Encarni Eli Ainhoa Ariadna Jordi Marc Pau Núria Montse Laia Albert Xavi Marta Jaume Enric Roser Vicente Vicent Amparo Desirée Estefanía Gladys Krystel Ximena Yamel'''.split())
def staff(revs,short):
    c={}
    for n,s,t in revs:
        for w in re.findall(r'\b([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)\b',t):
            if w in NAMES and w not in n and w not in short: c[w]=c.get(w,0)+1
    return max(c,key=c.get) if c else None
def snip(t,n=118):
    t=t.strip().strip('"«»')
    m=re.split(r'(?<=[.!?…])\s',t)
    s=m[0]
    if len(s)>n or len(s)<25:
        s=t[:n]; s=s[:s.rfind(' ')] if ' ' in s else s
        s=s.rstrip(',;:.- ')+'…'
    return s.rstrip('.')

# ───── diseño: tipografías y paletas sin repetir ─────
DISP=[('Playfair Display','400;700',700,'serif','italic'),('Cormorant Garamond','500;700',700,'serif','italic'),('DM Serif Display','400',400,'serif','normal'),
 ('Fraunces','400;700',700,'serif','italic'),('Bodoni Moda','400;700',700,'serif','italic'),('Gloock','400',400,'serif','normal'),('Marcellus','400',400,'serif','normal'),
 ('Cinzel','400;700',700,'serif','normal'),('Italiana','400',400,'serif','normal'),('Prata','400',400,'serif','normal'),('Young Serif','400',400,'serif','normal'),
 ('Instrument Serif','400',400,'serif','italic'),('Bricolage Grotesque','400;700',700,'sans-serif','normal'),('Syne','500;700',700,'sans-serif','normal'),
 ('Space Grotesk','500;700',700,'sans-serif','normal'),('Outfit','500;700',700,'sans-serif','normal'),('Manrope','500;800',800,'sans-serif','normal'),
 ('Sora','500;700',700,'sans-serif','normal'),('Urbanist','500;800',800,'sans-serif','normal'),('Archivo','500;800',800,'sans-serif','normal'),
 ('Hanken Grotesk','500;800',800,'sans-serif','normal'),('Red Hat Display','500;800',800,'sans-serif','normal'),('Plus Jakarta Sans','500;800',800,'sans-serif','normal'),
 ('Gabarito','500;800',800,'sans-serif','normal'),('Schibsted Grotesk','500;800',800,'sans-serif','normal'),('Newsreader','400;600',600,'serif','italic'),
 ('Literata','400;700',700,'serif','italic'),('Spectral','400;700',700,'serif','italic'),('Lora','400;700',700,'serif','italic'),('EB Garamond','400;700',700,'serif','italic'),
 ('Crimson Pro','400;700',700,'serif','italic'),('Yeseva One','400',400,'serif','normal'),('Josefin Sans','400;700',700,'sans-serif','normal'),
 ('Comfortaa','400;700',700,'sans-serif','normal'),('Baloo 2','500;800',800,'sans-serif','normal'),('Abril Fatface','400',400,'serif','normal'),
 ('Libre Bodoni','400;700',700,'serif','italic'),('Source Serif 4','400;700',700,'serif','italic'),('Figtree','500;800',800,'sans-serif','normal'),('Onest','500;800',800,'sans-serif','normal')]
TEXT=['Inter','DM Sans','Work Sans','Karla','Rubik','Mulish','Nunito Sans','Source Sans 3','IBM Plex Sans','Public Sans','Barlow','Jost','Albert Sans',
 'Be Vietnam Pro','Golos Text','Instrument Sans','Heebo','Raleway','Poppins','Cabin','Open Sans','Noto Sans']
MONO=[('JetBrains Mono','400;500'),('IBM Plex Mono','400;500'),('DM Mono','400;500'),('Fira Code','400;500'),('Source Code Pro','400;500'),('Red Hat Mono','400;500'),
 ('Martian Mono','400;500'),('Azeret Mono','400;500'),('Overpass Mono','400;500'),('Spline Sans Mono','400;500'),('Inconsolata','400;500'),('Sometype Mono','400;500'),
 ('Space Mono','400;700'),('Courier Prime','400;700')]
LAYOUTS=['bleed','split','arch','stack','frame']
SHAPES=['circle','square','sharp','diamond','arch','ring','tile','leaf','hex']
# tono de partida por sector (grados) y rango
SECHUE={'dental':(190,70),'estetica':(330,80),'fisio':(140,90),'vet':(30,60),'inmobiliaria':(220,60)}
def hx(h,s,l):
    r,g,b=colorsys.hls_to_rgb((h%360)/360,l,s);return '#%02X%02X%02X'%(round(r*255),round(g*255),round(b*255))
def lum(c):
    c=c.lstrip('#');rgb=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    rgb=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in rgb];return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
def contrast(a,b): la,lb=sorted([lum(a),lum(b)],reverse=True);return (la+.05)/(lb+.05)
def palette(k,sector,rng):
    base,span=SECHUE[sector]
    h=base+((k*137.508)%span)-span/2+rng.choice([0,0,0,180])*(0)
    mood=k%4
    sat=[.55,.42,.62,.35][mood]
    acc=hx(h,sat,.36)
    # asegurar contraste con blanco (botones)
    l=.36
    while contrast(acc,'#FFFFFF')<4.6 and l>.15: l-=.02;acc=hx(h,sat,l)
    h2=h+[150,40,-60,180][mood]
    acc2=hx(h2,[.55,.5,.6,.45][mood],.62)
    bg=hx(h+[0,20,-20,40][mood],[.30,.18,.35,.12][mood],[.965,.955,.97,.95][mood])
    ink=hx(h,[.35,.25,.4,.2][mood],[.12,.10,.14,.09][mood])
    soft=hx(h,.30,.915);line=hx(h,.22,.84);hl=hx(h2,.65,.78);card='#FFFFFF' if mood!=1 else hx(h,.4,.985)
    return dict(bg=bg,ink=ink,acc=acc,acc2=acc2,soft=soft,line=line,card=card,hl=hl,wa=ink if mood%2 else acc)

def pick_photos(i):
    ks=IMGS.get(str(i),[]);sc=[]
    for k in ks:
        im=Image.open(f'/home/claude/ret/a132/img/{i}/{k:02d}.jpg');a=im.width/im.height
        g=im.convert('L').resize((64,64));sd=statistics.pstdev(list(g.getdata()))
        s=(3 if 1.2<=a<=1.95 else 1 if .9<=a<1.2 else -6 if a>2.1 else 0)+(-3 if sd<30 else 0)+min(im.width,1600)/1600
        sc.append((s,k,a))
    sc.sort(reverse=True)
    good=[k for s,k,a in sc if a<=2.1]
    return good
def gen_hero(slug,pal,short,font_path=None):
    d=f'/home/claude/ret/img/{slug}';os.makedirs(d,exist_ok=True)
    W,H=1600,1000;im=Image.new('RGB',(W,H),pal['ink']);dr=ImageDraw.Draw(im)
    for r in range(12):
        dr.ellipse([W*0.55-r*90,-300-r*40,W*1.3+r*20,700+r*60],outline=pal['acc2'],width=3)
    dr.ellipse([W*.62,H*.18,W*.62+520,H*.18+520],fill=pal['acc'])
    im=im.filter(ImageFilter.GaussianBlur(1.2));im.save(f'{d}/00.jpg',quality=90);return [0]

def build_cfg(x,k,used):
    i=int(x[0]);name=x[1];r=x[3];c=x[4];phone=x[6];web=x[7];city=x[9];sec=SECMAP[x[10]]
    short=SHORT[i];slug=slugify(short)
    if slug in used: slug=slug+'-'+slugify(city)
    used.add(slug)
    rng=random.Random(i)
    hrs,nohrs=hours(x[8])
    if nohrs: hrs=[[[9,20]]]*5+[[],[]]
    revs=[v.split('~') for v in x[12].split('^') if v.count('~')==2]
    revs=[(n.strip(),s,t) for n,s,t in revs if len(t)>25][:3]
    P=staff(revs,short)
    domi=i in DOMI
    addr=ADDR.get(i,city)
    if domi: addr=f'A domicilio en {city}';full=f'Servicio a domicilio en {city}'
    else:
        full=f'{addr}, {city}'
        if city not in addr and 'Mijas' not in addr and 'Tomares' not in addr: addr=f'{addr}, {city}'
        else: full=addr if ('Mijas' in addr or 'Tomares' in addr) else full
    # diseño único
    D=DISP[(k*7)%len(DISP)];T=TEXT[(k*5+k//len(DISP))%len(TEXT)]
    if T==D[0]: T=TEXT[(k*5+1)%len(TEXT)]
    M=MONO[(k*3)%len(MONO)]
    pal=palette(k,sec,rng)
    serif=D[3]=='serif'
    rad=(6,4,4) if (serif and k%3==0) else (14,10,99) if serif else (24,18,99) if k%2 else (18,12,12)
    letters=''.join(w[0] for w in re.findall(r'[A-Za-zÁÉÍÓÚÑ][\wÁÉÍÓÚÑáéíóúñ]*',short) if w.lower() not in ('de','la','el','y','dra','dr','clínica','clinica','fisioterapia','centro','dental','estética','clinic'))[:2].upper() or short[0]
    mono=dict(l=letters,shape=SHAPES[k%len(SHAPES)],bg=pal['acc'] if k%2 else pal['ink'],fg='#FFFFFF' if k%2 else pal['acc2'],fs=21 if len(letters)==1 else 15,ty=21)
    photos=pick_photos(i)
    if not photos: photos=gen_hero(slug,pal,short);heroless=True
    else:
        heroless=False
        d=f'/home/claude/ret/img/{slug}';os.makedirs(d,exist_ok=True)
        for n,kk in enumerate(photos[:3]):
            os.system(f'cp /home/claude/ret/a132/img/{i}/{kk:02d}.jpg {d}/{n:02d}.jpg')
        photos=list(range(min(3,len(photos))))
    return dict(i=i,slug=slug,name=name,short=short,sector=sec,rating=r,reviews=f'{int(c):,}'.replace(',','.'),nrev=int(c),phone=phone,web=web,city=city,
                addr=addr,fulladdr=full,hours=hrs,nohrs=nohrs,P=P,revs=revs,domi=domi,indiv=i in INDIV,
                pal=pal,fonts=dict(d=D[0],dwl=D[1],dw=D[2],dfb=D[3],em=D[4],t=T,m=M[0],mwl=M[1],ls='-0.02em' if not serif else '-0.01em'),
                rad=rad,mono=mono,layout=LAYOUTS[k%5],photos=photos,heroless=heroless)

if __name__=='__main__':
    used=set();out=[]
    for k,x in enumerate(RAW): out.append(build_cfg(x,k,used))
    json.dump(out,open('/home/claude/ret/a132/cfg.json','w'),ensure_ascii=False,indent=0)
    import collections
    print(len(out),collections.Counter(o['layout'] for o in out))
    print('fontpairs unique',len(set((o['fonts']['d'],o['fonts']['t']) for o in out)))
    print('P found',sum(1 for o in out if o['P']),'nohrs',[o['i'] for o in out if o['nohrs']],'heroless',[o['i'] for o in out if o['heroless']])
    for o in out[:3]: print(o['slug'],o['P'],o['addr'],o['hours'],o['pal'],o['mono'])
