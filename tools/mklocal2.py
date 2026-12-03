#!/usr/bin/env python3
"""Product-style local preview (big type + cut-out products). usage: mklocal2.py cfg.json"""
import sys,json,os,shutil,subprocess,html,urllib.parse,math
from PIL import Image,ImageDraw,ImageFont
C=json.load(open(sys.argv[1]));R='/home/claude/previews/';out=R+C['slug']+'/';a=out+'a/'
if os.path.isdir(out):shutil.rmtree(out)
os.makedirs(a)
CUT='/home/claude/work/cut/'
names=sorted({x['src'] for x in C['chapters']+C['picks']})
for n in names: shutil.copy(CUT+n+'.webp',a+n+'.webp')
fix=lambda L:[dict(x,img='a/'+x['src']+'.webp') for x in L]
e=html.escape;url=f"https://romeosilva.github.io/previews/{C['slug']}/"
T=open(R+'local2/template.html').read()
facts=''.join(f'<div><b>{e(f[0])}</b><span>{e(f[1])}</span></div>' for f in C['facts'])
rv=f"--acc:{C['acc']};--cbg:{C['cbg']};--cink:{C['cink']};--bg:{C['chapters'][0]['bg']};--ink:{C['chapters'][0]['ink']}"
rep={'{{NAME}}':e(C['name']),'{{URL}}':url,'{{OGDESC}}':e(C['ogdesc']),'{{PICKLBL}}':e(C['picklbl']),'{{PICKH2}}':e(C['pickh2']),
 '{{RATING}}':e(C['rating']),'{{REVIEWS}}':e(C['reviews']),'{{PROOFTEXT}}':e(C['prooftext']),'{{FACTS}}':facts,'{{WA}}':C['wa'],
 '{{WATEXT}}':urllib.parse.quote(f"Hola Romeo, he visto la propuesta de web para {C['name']}"),'{{ROOTVARS}}':rv,
 '{{CHAPTERS}}':json.dumps(fix(C['chapters']),ensure_ascii=False),'{{PICKS}}':json.dumps(fix(C['picks']),ensure_ascii=False)}
for k,v in rep.items():
    assert k in T,k;T=T.replace(k,v)
open(out+'index.html','w').write(T)
# ---- share assets ----
F='/home/claude/work/fonts/';BIG=lambda s:ImageFont.truetype(F+'ArchivoBlack.ttf',s);I=lambda s:ImageFont.truetype(F+'Inter500.ttf',s)
hx=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
def scene(W,H,ch,prog,name,show_cta=True):
    bg=Image.new('RGB',(W,H),hx(ch['bg']));d=ImageDraw.Draw(bg)
    word=ch['word'].lower();s=int(W*0.34)
    while d.textlength(word,font=BIG(s))>W*1.25:s-=8
    f=BIG(s);tw=d.textlength(word,font=f);x=(W-tw)/2+W*0.06-W*0.12*prog
    d.text((x,H*0.46-s*0.62),word,font=f,fill=hx(ch['wc']))
    im=Image.open(a+ch['src']+'.webp').convert('RGBA');ph=int(min(W*0.86,H*0.6));im.thumbnail((ph,ph),Image.LANCZOS)
    im=im.rotate(-5+10*prog,resample=Image.BICUBIC,expand=True)
    sh=Image.new('RGBA',im.size,(0,0,0,0));sh.putalpha(im.getchannel('A').point(lambda v:int(v*0.22)))
    from PIL import ImageFilter;sh=sh.filter(ImageFilter.GaussianBlur(28))
    cx,cy=(W-im.width)//2,int(H*0.47-im.height/2+math.sin(prog*math.pi*2)*8)
    bg.paste(Image.new('RGB',im.size,(0,0,0)),(cx,cy+30),sh);bg.paste(im,(cx,cy),im)
    ink=hx(ch['ink']);d=ImageDraw.Draw(bg)
    d.text((48,40),name.lower(),font=BIG(int(W*0.04)),fill=ink)
    if show_cta:
        d.text((48,H-120),ch['title'].lower(),font=BIG(int(W*0.05)),fill=ink)
        d.text((48,H-62),'Así podría ser vuestra web · desliza para verla',font=I(int(W*0.024)),fill=ink)
    return bg
# link card
scene(1200,630,C['chapters'][0],0.5,C['name'],False).save(a+'share.jpg',quality=88)
# chat video 4:5, ~1.6s per chapter, crossfade
W,H=1080,1350;fr=os.path.join(a,'_f');os.makedirs(fr)
seq=C['chapters'][1:]+[C['chapters'][0]];k=0;per=40
for j,ch in enumerate(seq):
    for t in range(per):
        img=scene(W,H,ch,t/per,C['name'])
        if t<8 and j>0:
            prev=scene(W,H,seq[j-1],1.0,C['name']);img=Image.blend(prev,img,t/8)
        img.save(f'{fr}/{k:04d}.jpg',quality=90);k+=1
subprocess.run(['ffmpeg','-v','error','-y','-framerate','25','-i',fr+'/%04d.jpg','-c:v','libx264','-preset','slow','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',a+'share.mp4'],check=True)
shutil.rmtree(fr)
print(C['slug'],{f:os.path.getsize(a+f) for f in sorted(os.listdir(a))})
