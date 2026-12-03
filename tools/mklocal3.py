#!/usr/bin/env python3
"""Build a Spanish local-business preview from local3/template.html.
usage: mklocal.py <config.json>"""
import sys, json, os, subprocess, html, urllib.parse
from PIL import Image, ImageDraw, ImageFont
C = json.load(open(sys.argv[1])); R = '/home/claude/previews/'; out = R + C['slug'] + '/'; a = out + 'a/'
os.makedirs(a, exist_ok=True)
run = lambda *x: subprocess.run(list(x), check=True)
t0, t1 = C.get('trim', [0, None]); tr = ['-ss', str(t0)] + (['-to', str(t1)] if t1 else [])
run('ffmpeg', '-v', 'error', '-y', '-i', C['clip'], *tr, '-an', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', '26', '-g', '4', '-bf', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', a + 'walk.mp4')
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a + 'walk.mp4']))
run('ffmpeg', '-v', 'error', '-y', '-i', a + 'walk.mp4', '-vf', f'fps=48/{dur},scale=640:360,tile=12x4', '-frames:v', '1', '-q:v', '72', a + 'seq.webp')
import shutil
for pk in C['picks']: shutil.copy('/home/claude/work/cut/'+pk['src']+'.webp', a+pk['src']+'.webp')
e = html.escape; url = f"https://romeosilva.github.io/previews/{C['slug']}/"
T = open(R + 'local3/template.html').read()
facts = ''.join(f'<div><b>{e(f[0])}</b><span>{e(f[1])}</span></div>' for f in C['facts'])
rep = {'{{NAME}}': e(C['name']), '{{URL}}': url, '{{OGDESC}}': e(C['ogdesc']), '{{BG}}': C['bg'], '{{ACC}}': C['acc'], '{{PAPER}}': C['paper'],
       '{{H1}}': C['h1'], '{{INTRO}}': e(C['intro']), '{{RATING}}': e(C['rating']), '{{REVIEWS}}': e(C['reviews']), '{{PROOFTEXT}}': e(C['prooftext']),
       '{{FACTS}}': facts, '{{WA}}': C['wa'], '{{PICKLBL}}': e(C['picklbl']), '{{PICKH2}}': e(C['pickh2']),
       '{{PICKS}}': json.dumps([dict(p, img='a/'+p['src']+'.webp') for p in C['picks']], ensure_ascii=False),
       '{{WATEXT}}': urllib.parse.quote(f"Hola Romeo, he visto la propuesta de web para {C['name']}"),
       '__SCENES__': json.dumps(C['scenes'], ensure_ascii=False), '__DUR__': f'{dur:.2f}'}
for k, v in rep.items():
    assert k in T, k; T = T.replace(k, v)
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
run('ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', a + '_bg.png', '-i', a + 'walk.mp4', '-filter_complex',
    f'[1:v]scale={W}:{VH}:flags=lanczos,setsar=1[v];[0:v][v]overlay=0:{VY}:shortest=1,format=yuv420p[o]',
    '-map', '[o]', '-an', '-r', '24', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', a + 'share.mp4')
os.remove(a + '_bg.png')
run('ffmpeg', '-v', 'error', '-y', '-ss', str(C.get('cardt', 0.4)), '-i', a + 'walk.mp4', '-frames:v', '1', '-vf', 'scale=1200:675:flags=lanczos,crop=1200:630', a + '_f.png')
c = Image.open(a + '_f.png').convert('RGB'); os.remove(a + '_f.png')
g = Image.new('L', (1, 630)); [g.putpixel((0, y), int(max(0, (y - 220) / 410) ** 1.3 * 235)) for y in range(630)]
c.paste(Image.new('RGB', (1200, 630), BG), (0, 0), g.resize((1200, 630))); d = ImageDraw.Draw(c)
ft = fit(d, C['name'], 1080, 84)
spaced(d, (56, 630 - ft.size - 140), 'PROPUESTA DE WEB', I(20), ACC, 4)
d.text((56, 630 - ft.size - 104), C['name'], font=ft, fill=INK); d.text((56, 630 - 84), C['sharesub'], font=SI(34), fill=(235, 230, 222))
c.save(a + 'share.jpg', quality=86)
print(C['slug'], round(dur, 2), {f: os.path.getsize(a + f) for f in sorted(os.listdir(a))})
