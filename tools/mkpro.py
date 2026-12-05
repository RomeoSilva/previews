#!/usr/bin/env python3
"""Premium proposal builder. Usage: from mkpro import Site; build in a per-site script."""
import json, os, shutil, subprocess, html
from PIL import Image

ROOT = '/home/claude/previews'
COMMON_EN = {
 'Propuesta de web':'Website proposal','Esto es un':'This is a','boceto':'draft','. La web final es vuestra.':'. The final website is yours.',
 'Hablar con Romeo por WhatsApp':'Talk to Romeo on WhatsApp','Contacto':'Contact','Horario':'Opening hours','Boceto de propuesta':'Draft proposal',
 '· por Nokoko':'· by Nokoko','Me interesa':"I'm interested",'Solicitud recibida':'Request received',
 'Esto es una demostración. En la web final, esta solicitud llega al instante a vuestro WhatsApp y a vuestro correo, y el cliente recibe su confirmación.':
 'This is a demo. On the final website, this request reaches your WhatsApp and email instantly, and the client receives a confirmation.',
 'Entendido':'Got it','Propuesta de Nokoko · nokoko.es':'Proposal by Nokoko · nokoko.es','Desliza':'Scroll',
}
COMMON_EN_PATTERN = ('Lo he preparado sin vuestras fotos ni vuestros textos definitivos: las imágenes son ilustrativas y los datos marcados como «ejemplo» están por confirmar. ',
                     'I made this without your photos or final texts: images are illustrative and anything marked «example» is to be confirmed. ')

class Site:
    def __init__(s, slug, name):
        s.slug, s.name = slug, name
        s.dir = f'{ROOT}/{slug}'
        os.makedirs(s.dir + '/img', exist_ok=True); os.makedirs(s.dir + '/i18n', exist_ok=True)
        s.en = dict(COMMON_EN); s.parts = []

    def t(s, es, en):
        """register translation and return the Spanish text (escaped)"""
        if en: s.en[es.strip()] = en.strip()
        return es

    def img(s, src, name, small=True):
        im = Image.open(src).convert('RGB')
        im.save(f'{s.dir}/img/{name}.webp', quality=80, method=6)
        if small: im.resize((800, int(800 * im.height / im.width)), Image.LANCZOS).save(f'{s.dir}/img/{name}-s.webp', quality=76, method=6)
        return f'img/{name}.webp'

    def frames(s, video, n=110, t0=0, t1=None, q=60):
        out = s.dir + '/f'
        if os.path.exists(out): shutil.rmtree(out)
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).decode())
        t1 = t1 or dur - .05
        span = t1 - t0
        for sub, vf in (('d', 'scale=1280:720:flags=lanczos'), ('m', 'crop=ih*9/16:ih,scale=540:960:flags=lanczos')):
            os.makedirs(f'{out}/{sub}')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0), '-t', str(span), '-i', video, '-vf', f'fps={n}/{span},{vf}', '-frames:v', str(n),
                            '-c:v', 'libwebp', '-quality', str(q), '-compression_level', '4', '-start_number', '0', f'{out}/{sub}/%03d.webp'], check=True)
        real = len(os.listdir(out + '/d'))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0 + .05), '-i', video, '-frames:v', '1', '-vf', 'scale=1200:675,crop=1200:630', s.dir + '/img/share.jpg'], check=True)
        return real

    def write(s, *, title, desc, css_vars, site, body, langs=('es', 'en')):
        site = dict(site, name=s.name, langs=list(langs))
        page = f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="https://propuestas.nokoko.es/{s.slug}/img/share.jpg"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../pro/pro.css"><style>:root{{{css_vars}}}</style></head>
<body id="top">
{body}
<script>window.SITE={json.dumps(site, ensure_ascii=False)}</script>
<script src="../local5/lenis.min.js"></script><script src="../pro/pro.js"></script></body></html>'''
        open(s.dir + '/index.html', 'w').write(page)
        en = dict(s.en)
        en[title] = s.en.get(title, title)
        for k in ('propx', 'fabout', 'hours', 'sub'):
            pass
        json.dump({'en': en}, open(s.dir + '/i18n/t.json', 'w'), ensure_ascii=False, separators=(',', ':'))
