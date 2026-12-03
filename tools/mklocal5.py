#!/usr/bin/env python3
"""Build a Spanish local-business preview from local5/template.html.
usage: mklocal.py <config.json>"""
import sys, json, os, subprocess, html, urllib.parse
from PIL import Image, ImageDraw, ImageFont
C = json.load(open(sys.argv[1])); R = '/home/claude/previews/'; out = R + C['slug'] + '/'; a = out + 'a/'
os.makedirs(a, exist_ok=True)
run = lambda *x: subprocess.run(list(x), check=True)
t0, t1 = C.get('trim', [0, None]); tr = ['-ss', str(t0)] + (['-to', str(t1)] if t1 else [])
import shutil, glob
for x in ('seq.webp','walk.mp4'):
    if os.path.exists(a+x): os.remove(a+x)
tmp = '/tmp/mk_'+C['slug']+'/'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
run('ffmpeg', '-v', 'error', '-y', '-i', C['clip'], *tr, '-an', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp + 'walk.mp4')
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tmp + 'walk.mp4']))
NF = C.get('nf', 96); DW, DH, MW, MH = 1440, 810, 608, 1080
for sub, vf, q in (('d', f'scale={DW}:{DH}:flags=lanczos', C.get('dq',72)), ('m', f'crop=ih*9/16:ih:(iw-ih*9/16)*{C.get("mx",0.5)}:0,scale={MW}:{MH}:flags=lanczos', 74)):
    shutil.rmtree(a+sub, ignore_errors=True); os.makedirs(a+sub)
    run('ffmpeg', '-v', 'error', '-y', '-i', tmp+'walk.mp4', '-vf', f'fps={NF}/{dur},{C.get("pre","")}{vf},unsharp=5:5:0.45', '-frames:v', str(NF),
        '-c:v', 'libwebp', '-quality', str(q), '-compression_level', '4', '-start_number', '0', a+sub+'/%03d.webp')
    assert len(os.listdir(a+sub)) == NF, (sub, len(os.listdir(a+sub)))
import shutil
for pk in C['picks']: shutil.copy('/home/claude/work/cut/'+pk['src']+'.webp', a+pk['src']+'.webp')
e = html.escape; url = f"https://romeosilva.github.io/previews/{C['slug']}/"
T = open(R + 'local5/template.html').read()
# gallery stills (HD, straight from the source clip)
gt = C.get('galt') or [min(dur-0.4, x[0]+1.2) for x in C['scenes']][:3]
while len(gt) < 3: gt.append(dur-0.5)
gt[-1] = max(gt[-1], dur-0.5) if len(C['scenes'])<3 else gt[-1]
caps = [x[1] for x in C['scenes']] + ['']*3
gal = ''
for k, t in enumerate(gt[:3]):
    run('ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', tmp+'walk.mp4', '-frames:v', '1', '-vf', 'scale=1600:900:flags=lanczos,unsharp=5:5:0.4', '-c:v', 'libwebp', '-quality', '84', a+f'g{k}.webp')
    gal += f'<figure class="g{k} rv{" d1" if k else ""}"><img src="a/g{k}.webp" alt="{e(caps[k])}" loading="lazy" decoding="async"><figcaption>{e(caps[k])}</figcaption></figure>'
q = urllib.parse.quote(C['mapq'])
star = '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>'
stats = ''.join(f'<div class="rv{" d"+str(min(k,2)) if k else ""}"><b>{e(s[0])}</b><span>{e(s[1])}</span></div>' for k, s in enumerate(C['stats']))
dl = ''.join(f'<div><dt>{e(h[0])}</dt><dd>{e(h[1])}</dd></div>' for h in C['hours']) + f'<div><dt>Dirección</dt><dd>{e(C["address"])}</dd></div>'
rep = {'{{NAME}}': e(C['name']), '{{URL}}': url, '{{OGDESC}}': e(C['ogdesc']), '{{ACC}}': C['acc'], '{{PAPER}}': C['paper'], '{{INK}}': C['ink'], '{{BG}}': C['dark'],
       '{{H1}}': C['h1'], '{{TAG}}': e(C['tag']), '{{NAVA}}': e(C['navA']), '{{CTA}}': e(C['cta']), '{{CTAS}}': e(C.get('ctas') or {'Reservar mesa':'Reservar','Hacer un encargo':'Encargar'}.get(C['cta'], C['cta'].split()[-1].capitalize())),
       '{{ABOUTLBL}}': e(C['aboutlbl']), '{{ABOUT}}': C['about'], '{{STATS}}': stats,
       '{{NPICK}}': str(max(1, len(C['picks']))), '{{PICKLBL}}': e(C['picklbl']), '{{PICKH2}}': e(C['pickh2']),
       '{{GALH2}}': C['galh2'], '{{GALP}}': e(C['galp']), '{{GALLERY}}': gal,
       '{{RATING}}': e(C['rating']), '{{STARS}}': star*5, '{{REVIEWS}}': e(C['reviews']),
       '{{MAPS}}': 'https://www.google.com/maps/search/?api=1&query=' + q, '{{MAPEMBED}}': 'https://www.google.com/maps?q=' + q + '&z=16&output=embed',
       '{{VISITH2}}': C['visith2'], '{{VISITDL}}': dl, '{{ADDRSHORT}}': e(C['addrshort']),
       '{{TELBTN}}': f'<a class="btn ghost" href="tel:{C["tel"]}">Llamar · {e(C["telh"])}</a>',
       '{{WA}}': C['wa'], '{{WATEXT}}': urllib.parse.quote(f"Hola Romeo, he visto la propuesta de web para {C['name']}"),
       '__PICKS__': json.dumps([dict(p, img='a/'+p['src']+'.webp') for p in C['picks']], ensure_ascii=False),
       '__SCENES__': json.dumps(C['scenes'], ensure_ascii=False), '__DUR__': f'{dur:.2f}', '__NF__': str(NF), '__DW__': str(DW), '__DH__': str(DH), '__MW__': str(MW), '__MH__': str(MH)}
if C.get('ba'):
    B=C['ba']
    for kk in ('before','after'): shutil.copy(B[kk], a+'ba_'+kk+'.webp')
    rep['{{BAHTML}}']=f'<div class="wrap"><div class="top"><div><div class="lbl rv">{e(B["lbl"])}</div><h2 class="rv d1">{B["h2"]}</h2></div><p class="rv d2">{e(B["p"])}</p></div><div class="cmp rv"><img src="a/ba_before.webp" alt="Antes"><img class="af" src="a/ba_after.webp" alt="Después"><span class="tag l">Antes</span><span class="tag r">Después</span><div class="hd"><b></b></div></div></div>'
else:
    T=T.replace('<section id="ba" class="pad" style="padding-top:4vh">{{BAHTML}}</section>\n','')
for k, v in rep.items():
    assert k in T, k; T = T.replace(k, v)
import re
left = re.findall(r'\{\{[A-Z]+\}\}|__[A-Z]+__', T); assert not left, left
open(out + 'index.html', 'w').write(T)
# ---- share kit: 4:5 chat video + 1200x630 link card ----
F = '/home/claude/work/fonts/'
S = lambda s: ImageFont.truetype(F + 'Fraunces400.ttf', s); SI = lambda s: ImageFont.truetype(F + 'Fraunces400i.ttf', s); I = lambda s: ImageFont.truetype(F + 'Inter500.ttf', s)
hexrgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
BG = hexrgb(C['bg']); ACC = hexrgb(C['acc']); INK = (247, 241, 232); MUTE = (190, 182, 170)
def spaced(d, xy, t, font, fill, sp):
    x, y = xy
    for ch in t: d.text((x, y), ch, font=font, fill=fill); x += d.textlength(ch, font=font) + sp
def fit(d, t, maxw, s, f=S):
    while d.textlength(t, font=f(s)) > maxw: s -= 2
    return f(s)
W, H = 1080, 1350; bg = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(bg)
spaced(d, (60, 70), 'ASÍ PODRÍA SER VUESTRA WEB', I(22), ACC, 4)
ft = fit(d, C['name'], W - 120, 92); d.text((60, 108), C['name'], font=ft, fill=INK)
VY = 300; VH = 608
d.text((60, VY + VH + 50), C['sharesub'], font=SI(44), fill=INK)
d.text((60, VY + VH + 120), C['sharesub2'], font=I(28), fill=MUTE)
spaced(d, (60, H - 80), 'DESLIZA EN LA WEB PARA VERLA EN MOVIMIENTO', I(19), MUTE, 3)
bg.save(a + '_bg.png')
run('ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', a + '_bg.png', '-i', tmp + 'walk.mp4', '-filter_complex',
    f'[1:v]scale={W}:{VH}:flags=lanczos,setsar=1[v];[0:v][v]overlay=0:{VY}:shortest=1,format=yuv420p[o]',
    '-map', '[o]', '-an', '-r', '24', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', a + 'share.mp4')
os.remove(a + '_bg.png')
run('ffmpeg', '-v', 'error', '-y', '-ss', str(C.get('cardt', 0.4)), '-i', tmp + 'walk.mp4', '-frames:v', '1', '-vf', 'scale=1200:675:flags=lanczos,crop=1200:630', a + '_f.png')
c = Image.open(a + '_f.png').convert('RGB'); os.remove(a + '_f.png')
g = Image.new('L', (1, 630)); [g.putpixel((0, y), int(max(0, (y - 220) / 410) ** 1.3 * 235)) for y in range(630)]
c.paste(Image.new('RGB', (1200, 630), BG), (0, 0), g.resize((1200, 630))); d = ImageDraw.Draw(c)
ft = fit(d, C['name'], 1080, 84)
spaced(d, (56, 630 - ft.size - 140), 'PROPUESTA DE WEB', I(20), ACC, 4)
d.text((56, 630 - ft.size - 104), C['name'], font=ft, fill=INK); d.text((56, 630 - 84), C['sharesub'], font=SI(34), fill=(235, 230, 222))
c.save(a + 'share.jpg', quality=86)
shutil.rmtree(tmp)
sz=lambda d: sum(os.path.getsize(os.path.join(d,f)) for f in os.listdir(d))
print(C['slug'], round(dur,2), 'd=%.1fMB m=%.1fMB'%(sz(a+'d')/1e6, sz(a+'m')/1e6), sorted(os.listdir(a)))
