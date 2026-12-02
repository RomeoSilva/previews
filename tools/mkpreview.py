#!/usr/bin/env python3
"""Build a client preview folder from the orvessa-preview template.
usage: mkpreview.py <config.json>"""
import sys,json,os,subprocess,shutil,html
from PIL import Image
C=json.load(open(sys.argv[1]));R='/home/claude/previews/';out=R+C['slug']+'/';a=out+'a/'
os.makedirs(a,exist_ok=True)
clip=C['clip'];t0,t1=C.get('trim',[0,None])
tr=['-ss',str(t0)]+(['-to',str(t1)] if t1 else [])
run=lambda *x:subprocess.run(list(x),check=True)
run('ffmpeg','-v','error','-y','-i',clip,*tr,'-an','-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-preset','slow','-crf','27','-g','4','-bf','0','-pix_fmt','yuv420p','-movflags','+faststart',a+'walk.mp4')
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',a+'walk.mp4']))
run('ffmpeg','-v','error','-y','-i',a+'walk.mp4','-vf',f'fps=48/{dur},scale=384:216,tile=12x4','-frames:v','1','-q:v','70',a+'seq.webp')
run('ffmpeg','-v','error','-y','-ss',str(C.get('still',0.2)),'-i',a+'walk.mp4','-frames:v','1','-q:v','82',a+'living.webp')
p=Image.open(C['plan']).convert('RGB');p.thumbnail((1400,1400));p.save(a+'plan.webp',quality=86)
run('python3',R+'tools/share.py',a+'walk.mp4',C['plan'],a,C['title'],C['sub'])
T=open(R+'orvessa-preview/index.html').read()
e=html.escape
def rep(old,new):
    global T
    assert old in T,old[:60];T=T.replace(old,new)
url=f"https://romeosilva.github.io/previews/{C['slug']}/"
rep('<title>Orvessa Residences · 2 Bedroom Type A — preview by Unbuilt</title>',f"<title>{e(C['title'])} · {e(C['type'])} — preview by Unbuilt</title>")
rep('https://romeosilva.github.io/previews/orvessa-preview/a/share.jpg',url+'a/share.jpg')
rep('https://romeosilva.github.io/previews/orvessa-preview/',url)
rep('content="Orvessa Residences · walkthrough built from your floor plan"',f'content="{e(C["title"])} · walkthrough built from your floor plan"')
rep('content="2 Bedroom Type A, 126 m². An unofficial preview by Unbuilt: scroll to walk through it."',f'content="{e(C["ogdesc"])} An unofficial preview by Unbuilt: scroll to walk through it."')
rep('<h1>Orvessa<br>Residences</h1><p>2 Bedroom · Type A · 126 m². Scroll to walk from the dining table to the wave terrace.</p>',f"<h1>{C['h1']}</h1><p>{e(C['intro'])}</p>")
rep('Left: the Type A plan you publish today. Right: the same living room, as a buyer would enter it.',e(C['cmptext']))
rep('alt="Orvessa Residences 2 Bedroom Type A floor plan"',f'alt="{e(C["title"])} {e(C["type"])} floor plan"')
i=T.index('<div class="facts rv">')+len('<div class="facts rv">');j=T.index('</div></div></section>',i)
T=T[:i]+''.join(f"\n  <div><b>{f[0]}</b><span>{e(f[1])}</span></div>" for f in C['facts'])+'\n'+T[j:]
rep('subject=Orvessa%20Residences%20walkthrough','subject='+C['title'].replace(' ','%20')+'%20walkthrough')
rep('not affiliated with BNW Developments','not affiliated with '+e(C['dev']))
rep("Entrance, kitchen, both bedrooms, bathrooms and the full terrace",e(C.get('full','Entrance, kitchen, every bedroom, bathrooms and the terrace')))
rooms=json.dumps(C['rooms'],ensure_ascii=False)
i=T.index('const ROOMS=');j=T.index(';',i);T=T[:i]+'const ROOMS='+rooms+T[j:]
rep('const DUR=7.9,',f'const DUR={dur:.2f},')
if C.get('drop_terrace_tag'):pass
open(out+'index.html','w').write(T);print(C['slug'],round(dur,2),{f:os.path.getsize(a+f) for f in os.listdir(a)})
