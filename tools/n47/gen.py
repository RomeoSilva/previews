import json, re, os, html, shutil, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from cfg import C
from content import T

RAW = json.load(open('/home/claude/n47/raw.json'))
OUT = '/home/claude/previews'
WA_ROMEO = '34625494511'

def esc(s): return html.escape(s, quote=True)
def t(es, en, tag='span', cls=''):
    c = ('t ' + cls).strip()
    return f'<{tag} class="{c}" data-en="{esc(en)}">{es}</{tag}>'

# ---------- diseño: paletas y tipografías sin repetir ----------
PAL = {
 'rest': [('#120d0a','#1f1712','#f6efe6','#ffb627','#e4572e'),('#0f0f10','#1c1c1f','#f2f2f2','#ff3b30','#ffd60a'),('#101418','#1b222a','#eef3f7','#38bdf8','#f97316'),
          ('#14100c','#261c13','#f7ecdd','#e9a23b','#7bd389'),('#0d0d0d','#1a1a1a','#f5f5f0','#c6ff00','#ff4d6d'),('#16120f','#251d17','#f3e9dc','#ff6b4a','#f2c14e'),
          ('#0b0f14','#161e28','#e8eef4','#ff8a00','#5ee6eb'),('#120f17','#1f1928','#f1ecf7','#b388ff','#ffcf56'),('#0e1210','#19221c','#eef5ef','#2ee59d','#ff6b35'),
          ('#170e0e','#271717','#f7eaea','#ff5a5f','#ffe66d'),('#0f1115','#1b1e26','#f0f0f0','#ffd23f','#ee4266'),('#100f0d','#1d1b18','#f4f1ea','#ff6f3c','#9ee493'),
          ('#0c0c14','#181827','#ececf6','#6d95ff','#ffb703')],
 'dental': [('#f6fbfb','#ffffff','#0f2a2e','#0e8f8a','#7dd3c0'),('#f7f8fc','#ffffff','#16213e','#3a5bd9','#9fb4ff'),('#fbf8f4','#ffffff','#2b2420','#9c6a50','#e6c9b5'),
            ('#f4f9f6','#ffffff','#14342b','#2f855a','#a7d7c5'),('#f9f7fc','#ffffff','#251a3a','#7c5cc4','#d4c6f2'),('#f5f9fc','#ffffff','#102a43','#0b6fb0','#8ecae6'),
            ('#fcf8f8','#ffffff','#3a1f24','#b8455d','#f2c4ce'),('#f6f8f2','#ffffff','#232d16','#5c7d24','#cfe3a6'),('#f4f7f9','#ffffff','#1b2733','#00796b','#ffb74d'),
            ('#faf9f6','#ffffff','#1f1f1f','#1f1f1f','#c9a96e'),('#f3f8fb','#ffffff','#0d2b3e','#1a6b7b','#bfdbf7'),('#fbf7f2','#ffffff','#2a211b','#b8641a','#f3d2a8'),
            ('#f6f6fb','#ffffff','#1c1c3a','#4f46e5','#c7d2fe'),('#f4faf8','#ffffff','#123b32','#0f7461','#9be1cf'),('#fdf8f6','#ffffff','#2e1d18','#a04e34','#efc3b1'),
            ('#f5f8fb','#ffffff','#0e2235','#2160bd','#a5c8f0')],
 'prop': [('#f5f1ea','#ffffff','#1d1b18','#8a6a3e','#d8c3a0'),('#eef1ee','#ffffff','#1a2420','#2f5d50','#b5cbbf'),('#f3f2ef','#ffffff','#14161c','#1f3a5f','#c9a227'),
          ('#f7f3ef','#ffffff','#2b2622','#a8522f','#e9c9b4'),('#f1f3f5','#ffffff','#111827','#374151','#f59e0b'),('#f4efe9','#ffffff','#26211c','#6b4f3a','#cdb59a'),
          ('#eef2f5','#ffffff','#0f1d2b','#2563eb','#93c5fd'),('#f6f4ee','#ffffff','#1f2316','#56662a','#d9df9f'),('#f2eff5','#ffffff','#1e1a26','#5b4b8a','#cbbfe6'),
          ('#f5f2ec','#ffffff','#1c1c1c','#b03a2e','#f2d0a4'),('#eef3f3','#ffffff','#132a2a','#0f766e','#99d6cf'),('#f7f5f0','#ffffff','#202020','#c2661a','#f6c28b'),
          ('#f1f1ee','#ffffff','#1a1a1a','#7d6232','#e3d5b8'),('#eff2f7','#ffffff','#0b1f3a','#a16207','#fde68a')],
}
FONT = {
 'rest': [('Anton','400',400),('Bebas Neue','400',400),('Archivo Black','400',400),('Oswald','600;700',700),('Big Shoulders Display','800;900',900),('Alfa Slab One','400',400),
          ('Bowlby One','400',400),('Dela Gothic One','400',400),('Bungee','400',400),('Rubik','800;900',900),('Titan One','400',400),('Passion One','700',700),('Lilita One','400',400)],
 'dental': [('Fraunces','600;700',600),('DM Serif Display','400',400),('Outfit','600;700',700),('Plus Jakarta Sans','700;800',800),('Lora','600;700',600),('Sora','600;700',700),
            ('Manrope','700;800',800),('Libre Caslon Text','700',700),('Urbanist','700;800',800),('Playfair Display','600;700',700),('Lexend','600;700',600),('Red Hat Display','700;900',900),
            ('Cormorant Garamond','600;700',700),('Figtree','700;800',800),('Epilogue','700;800',800),('Young Serif','400',400)],
 'prop': [('Cormorant Garamond','500;600',600),('Playfair Display','500;600',600),('Italiana','400',400),('Syne','700;800',700),('Space Grotesk','600;700',700),('Marcellus','400',400),
          ('Cinzel','600;700',600),('Bodoni Moda','500;600',600),('Gloock','400',400),('Instrument Serif','400',400),('Prata','400',400),('Tenor Sans','400',400),('Unbounded','600;700',600),('Libre Baskerville','700',700)],
}
BODY = {'rest':['Inter','DM Sans','Manrope','Work Sans','Barlow'],'dental':['Inter','DM Sans','Nunito Sans','Figtree'],'prop':['Inter','Manrope','Jost','DM Sans']}
fam = lambda ty: 'rest' if ty=='rest' else ('dental' if ty in ('dental','fisio','vet') else 'prop')
CK = lambda ty: 'dental' if ty in ('dental','fisio','vet') else ty
PHDIR='/home/claude/n47/ph'
counter = {'rest':0,'dental':0,'prop':0}
if os.environ.get('CSTART'): counter.update(json.loads(os.environ['CSTART']))

def clamp(x,a,b): return max(a,min(b,x))

# ---------- imágenes ----------
def prep_images(k, slug):
    d = f'{OUT}/{slug}/img'
    if os.path.isdir(d): shutil.rmtree(d)
    os.makedirs(d)
    fs = sorted([f for f in os.listdir(PHDIR) if f.startswith(k+'_')])
    ims = []
    for f in fs:
        im = Image.open(PHDIR+'/'+f).convert('RGB'); ims.append(im)
    # héroe: la más apaisada y grande
    def score(im):
        w,h = im.size; return (w>=h*1.1)*2 + (w>=700) + min(w,1400)/1400
    order = sorted(range(len(ims)), key=lambda i: -score(ims[i]))
    names = []
    for j,i in enumerate(order):
        im = ims[i]
        a = im.copy(); a.thumbnail((1600,1100)); a.save(f'{d}/p{j}.webp', quality=78)
        b = im.copy(); b.thumbnail((820,820)); b.save(f'{d}/p{j}m.webp', quality=74)
        names.append(f'p{j}')
    return ims[order[0]] if ims else None, names

def share_image(hero, slug, name, big, line_es, acc, bg):
    W,H = 1200,630
    if hero is not None:
        im = hero.copy(); r = max(W/im.width, H/im.height)
        im = im.resize((int(im.width*r)+1, int(im.height*r)+1)); l=(im.width-W)//2; tp=(im.height-H)//2
        im = im.crop((l,tp,l+W,tp+H)).filter(ImageFilter.GaussianBlur(1.2))
    else:
        im = Image.new('RGB',(W,H),bg)
    ov = Image.new('RGBA',(W,H)); dr = ImageDraw.Draw(ov)
    for x in range(W):
        a = int(235 - 150*(x/W)); dr.line([(x,0),(x,H)], fill=(8,8,10,max(70,a)))
    im = Image.alpha_composite(im.convert('RGBA'), ov)
    dr = ImageDraw.Draw(im)
    G='/usr/share/fonts/truetype/google-fonts/ofl/'
    fA = ImageFont.truetype(G+'anton/Anton-Regular.ttf', 118)
    fM = ImageFont.truetype(G+'montserrat/Montserrat[wght].ttf', 34); fM.set_variation_by_axes([700])
    fS = ImageFont.truetype(G+'montserrat/Montserrat[wght].ttf', 26); fS.set_variation_by_axes([500])
    dr.text((64,62), name.upper(), font=fM, fill=(255,255,255))
    dr.text((64,112), 'Reporte de ahorro · propuesta privada', font=fS, fill=(230,230,230))
    dr.text((60,200), big, font=fA, fill=acc)
    y=350
    words = line_es.split(); line=''
    for w_ in words:
        if dr.textlength(line+' '+w_, font=fM) > 900: dr.text((64,y), line.strip(), font=fM, fill=(255,255,255)); y+=46; line=w_
        else: line += ' '+w_
    dr.text((64,y), line.strip(), font=fM, fill=(255,255,255))
    dr.text((64,H-70), 'Estimación con supuestos marcados · nokoko.es', font=fS, fill=(210,210,210))
    im.convert('RGB').save(f'{OUT}/{slug}/img/share.jpg', quality=84)

def hexrgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))

# ---------- calculadoras (supuestos) ----------
def calc_inputs(ty, v, x):
    R = v['reviews']
    if ty=='rest':
        p = int(clamp(round(R/140), 8, 30)); days = x.get('days',7)
        if x.get('locales')==2: p = int(clamp(p*1.3, 8, 34))
        if x.get('pmanual'): p = x['pmanual']
        return [dict(id='p',es='Pedidos por teléfono al día',en='Phone orders per day',min=3,max=80,step=1,val=p,u=''),
                dict(id='m',es='% de llamadas sin coger en hora punta',en='% of calls missed at peak time',min=0,max=50,step=1,val=15,u='%'),
                dict(id='t',es='Ticket medio del pedido',en='Average order value',min=8,max=60,step=1,val=22,u='€'),
                dict(id='d',es='Días abiertos a la semana',en='Days open per week',min=1,max=7,step=1,val=days,u='')]
    if ty=='academia':
        c = int(clamp(round(R/3), 25, 120))
        return [dict(id='c',es='Consultas de información al mes',en='Information enquiries per month',min=5,max=400,step=5,val=c,u=''),
                dict(id='f',es='% que llega fuera de horario',en='% arriving after hours',min=0,max=80,step=1,val=40,u='%'),
                dict(id='r',es='% que se pierde por no contestar rápido',en='% lost without a fast reply',min=0,max=60,step=1,val=20,u='%'),
                dict(id='cv',es='% de consultas que se matriculan',en='% of enquiries that enrol',min=1,max=60,step=1,val=25,u='%'),
                dict(id='q',es='Cuota mensual media',en='Average monthly fee',min=20,max=400,step=5,val=70,u='€'),
                dict(id='mm',es='Meses que dura el curso',en='Months per course',min=1,max=12,step=1,val=9,u=''),
                dict(id='hs',es='Horas a la semana de secretaría en WhatsApp y cobros',en='Admin hours a week on WhatsApp and fees',min=0,max=40,step=1,val=8,u='h')]
    if CK(ty)=='dental':
        vv = {'dental':70,'fisio':45,'vet':55}[ty]; pv={'dental':900,'fisio':250,'vet':120}[ty]
        c = int(clamp(round(R/22), 18, 70)); n = int(clamp(round(c/6), 3, 12))
        if x.get('red') or x.get('locales')==2: c=int(clamp(c*1.3,18,90)); n=int(clamp(n*1.3,3,15))
        return [dict(id='c',es='Llamadas y WhatsApps al día',en='Calls and WhatsApps per day',min=5,max=150,step=1,val=c,u=''),
                dict(id='n',es='Citas que fallan a la semana',en='Missed appointments per week',min=0,max=40,step=1,val=n,u=''),
                dict(id='v',es='Valor medio de una cita' if ty!='fisio' else 'Valor medio de una sesión',en='Average appointment value',min=20,max=300,step=5,val=vv,u='€'),
                dict(id='pr',es={'dental':'Presupuestos sin aceptar al mes','fisio':'Tratamientos o bonos sin terminar al mes','vet':'Vacunas y revisiones sin recordar al mes'}[ty],en={'dental':'Unaccepted treatment plans per month','fisio':'Unfinished treatments or packs per month','vet':'Vaccines and check-ups not reminded per month'}[ty],min=0,max=80,step=1,val=int(clamp(round(R/80),4,20)) if ty!='vet' else int(clamp(round(R/20),10,50)),u=''),
                dict(id='pv',es={'dental':'Valor medio de un presupuesto','fisio':'Valor medio de un bono o tratamiento','vet':'Valor medio de una vacuna o revisión'}[ty],en={'dental':'Average treatment plan value','fisio':'Average pack or treatment value','vet':'Average vaccine or check-up value'}[ty],min=20,max=6000,step=10,val=pv,u='€')]
    if ty=='promo':
        b = 30 if x.get('lujo') else 60
        return [dict(id='b',es='Compradores con vivienda en obra',en='Buyers with a home under construction',min=5,max=400,step=5,val=b,u=''),
                dict(id='k',es='Consultas por comprador al mes',en='Questions per buyer per month',min=0,max=10,step=1,val=3,u=''),
                dict(id='mi',es='Minutos por consulta',en='Minutes per question',min=2,max=30,step=1,val=10,u='min'),
                dict(id='i',es='Incidencias de postventa al mes',en='After-sales tickets per month',min=0,max=100,step=1,val=12,u=''),
                dict(id='h',es='Coste por hora de oficina',en='Office cost per hour',min=10,max=60,step=1,val=20,u='€'),
                dict(id='l',es='Interesados nuevos al mes',en='New leads per month',min=0,max=300,step=5,val=30,u=''),
                dict(id='cv',es='% de leads que acaban comprando',en='% of leads that buy',min=0.5,max=5,step=0.5,val=1,u='%'),
                dict(id='mv',es='Margen por vivienda vendida',en='Margin per home sold',min=5000,max=150000,step=5000,val=30000,u='€')]
    if ty=='inmo':
        l = int(clamp(round(R/2.5), 25, 90))
        return [dict(id='l',es='Leads al mes (portales, web, redes)',en='Leads per month (portals, web, social)',min=5,max=400,step=5,val=l,u=''),
                dict(id='f',es='% que llega fuera de horario',en='% arriving after hours',min=0,max=80,step=1,val=35,u='%'),
                dict(id='r',es='% que se enfría por no contestar rápido',en='% that goes cold without a fast reply',min=0,max=60,step=1,val=20,u='%'),
                dict(id='cv',es='% de leads que acaban en operación',en='% of leads that close',min=0.5,max=10,step=0.5,val=2.5,u='%'),
                dict(id='co',es='Comisión media por operación',en='Average commission per deal',min=1000,max=30000,step=500,val=6000,u='€'),
                dict(id='o',es='Propietarios con inmueble en venta',en='Owners with a listing',min=0,max=200,step=1,val=int(clamp(round(R/4),15,60)),u='')]
    if ty=='reforma':
        pz = int(clamp(round(R/6), 6, 18))
        return [dict(id='pz',es='Presupuestos enviados al mes',en='Quotes sent per month',min=1,max=80,step=1,val=pz,u=''),
                dict(id='s',es='% sin seguimiento',en='% with no follow-up',min=0,max=90,step=5,val=40,u='%'),
                dict(id='rr',es='% que se recupera con seguimiento',en='% recovered with follow-up',min=0,max=30,step=1,val=8,u='%'),
                dict(id='tk',es='Importe medio de una obra',en='Average job value',min=1000,max=150000,step=1000,val=15000 if x.get('promo') else 12000,u='€'),
                dict(id='mg',es='Margen medio',en='Average margin',min=5,max=40,step=1,val=15,u='%'),
                dict(id='ha',es='Horas a la semana en partes y llamadas',en='Hours a week on reports and calls',min=0,max=40,step=1,val=6,u='h')]

def fmt(n): return f'{int(round(n)):,}'.replace(',', '.')

def calc_js_eval(ty, I):
    g = {i['id']: i['val'] for i in I}
    if ty=='rest':
        miss = g['p']*g['m']/100*g['d']; h = g['p']*2.5*g['d']*52/60
        return miss, h, miss*52*g['t'] + h*12
    if ty=='academia':
        q = g['c']*12*g['f']/100; h = g['hs']*0.6*40
        return q, h, q*g['r']/100*g['cv']/100*g['q']*g['mm'] + h*20
    if CK(ty)=='dental':
        nn = g['n']*48; h = g['c']*0.6*3/60*5*48
        return nn, h, g['n']*0.5*g['v']*48 + h*15 + g['pr']*12*0.1*g['pv']
    if ty=='promo':
        q = g['b']*g['k']*12*0.7; h = q*g['mi']/60 + g['i']*12*25/60
        return q, h, h*g['h'] + g['l']*12*0.3*0.15*g['cv']/100*g['mv']
    if ty=='inmo':
        lf = g['l']*12*g['f']/100; h = g['o']*4*8/60*12*0.6
        return lf, h, lf*g['r']/100*g['cv']/100*g['co'] + h*20
    if ty=='reforma':
        q = g['pz']*12*g['s']/100; h = g['ha']*0.6*48
        return q, h, q*g['rr']/100*g['tk']*g['mg']/100 + h*20

DAYS = {'mitos':5,'coopers':6,'blacklabel':6}

def pick_reviews(k, v):
    out=[]
    for r in v['rv']:
        rl = r.lower()
        if any(s in rl for s in ['no citar','señal','reseña negativa','dudo','fatal','estafa','no utilice','decepcionado','(otra','edito mi']) or r.startswith('('): continue
        if k=='mitos' and any(s in r for s in ['Fran Padilla','László','Ana Ayllon']): continue
        r = re.sub(r'^[⭐️\s]+','',r).strip().rstrip('…').rstrip('.')
        if len(r)<40: continue
        if len(r)>150: r = r[:150].rsplit(' ',1)[0]
        out.append(r+'…' if not r.endswith(('!','?')) else r)
        if len(out)==2: break
    return out

# ---------- demos ----------
def demo_html(ty, k, name, x, imgs):
    nm = esc(name)
    if ty=='rest':
        item_es = '2 camperos de pollo y unas patatas' if x.get('camperos') else '2 hamburguesas dobles y unas patatas'
        item_en = '2 chicken camperos and fries' if x.get('camperos') else '2 double burgers and fries'
        S = {
         'call':[('sys','Llamada entrante · viernes 20:47','Incoming call · Friday 8:47 pm'),
                 ('bot',f'¡Hola! {nm}, te atiende el asistente. ¿Es para recoger o para tomar aquí?',f'Hi! {nm}, you\'re speaking with the assistant. Pick-up or eat in?'),
                 ('usr',f'Para recoger. {item_es}.',f'Pick-up. {item_en}.'),
                 ('bot','Perfecto. ¿A nombre de quién lo pongo?','Perfect. What name should I put it under?'),
                 ('usr','Laura.','Laura.'),
                 ('bot','Listo, Laura: estará a las 21:10. Te mando la confirmación por WhatsApp.','Done, Laura: ready at 9:10 pm. I\'m sending the confirmation on WhatsApp.'),
                 ('ticket',f'Pedido #128 · Laura · recoger 21:10|{item_es}',f'Order #128 · Laura · pick-up 9:10 pm|{item_en}')],
         'wa':[('usr','Hola, ¿se puede pedir para llevar?','Hi, can I order for pick-up?'),
               ('bot','¡Claro! Te paso la carta 👇 Dime qué te apetece y a qué hora lo recoges.','Of course! Here\'s the menu 👇 Tell me what you\'d like and when you\'ll pick it up.'),
               ('usr',f'{item_es} a las 21:30',f'{item_en} at 9:30 pm'),
               ('bot','Anotado ✅ Total y hora confirmados. Te aviso cuando esté listo.','Noted ✅ Total and time confirmed. I\'ll ping you when it\'s ready.'),
               ('ticket',f'Pedido #129 · WhatsApp · recoger 21:30|{item_es}',f'Order #129 · WhatsApp · pick-up 9:30 pm|{item_en}')],
         'wait':[('sys','Mesa para 4 · el cliente escanea el QR de la puerta','Table for 4 · guest scans the QR at the door'),
                 ('bot','Estás en la lista ✅ Vas el 6.º · espera aproximada 25 min. Te escribo cuando tu mesa esté lista; puedes dar una vuelta.','You\'re on the list ✅ You\'re 6th · about 25 min. I\'ll text you when your table is ready; feel free to walk around.'),
                 ('sys','20 minutos después…','20 minutes later…'),
                 ('bot','¡Vuestra mesa está lista! Tenéis 5 minutos para llegar 🍔','Your table is ready! You have 5 minutes to get here 🍔'),
                 ('usr','¡Vamos!','On our way!')],
        }
        return S, ['call','wa','wait']
    if ty=='fisio':
        S = {
         'wa':[('sys','WhatsApp · miércoles 21:40 (centro cerrado)','WhatsApp · Wednesday 9:40 pm (clinic closed)'),
               ('usr','Hola, tengo una contractura en la espalda, ¿tenéis hueco esta semana?','Hi, I have a back contracture, any slots this week?'),
               ('bot',f'¡Hola! Soy el asistente de {nm}. Mañana tengo hueco a las 10:30, 11:30 o 12:30. ¿Cuál te viene mejor?',f'Hi! I\'m {nm}\'s assistant. Tomorrow I have 10:30, 11:30 or 12:30. Which suits you?'),
               ('usr','11:30','11:30'),
               ('bot','Reservado ✅ Jueves 11:30, primera valoración. Trae ropa cómoda; te lo recuerdo mañana.','Booked ✅ Thursday 11:30, first assessment. Wear comfy clothes; I\'ll remind you tomorrow.'),
               ('ticket','Nueva sesión · jueves 11:30|Reservada a las 21:41 sin que el fisio dejara la camilla','New session · Thursday 11:30|Booked at 9:41 pm without the physio leaving the table')],
         'rem':[('bot','Hola Marta 👋 Mañana a las 17:00 tienes tu sesión. ¿La confirmas?','Hi Marta 👋 Your session is tomorrow at 5 pm. Can you confirm?'),
                ('usr','No puedo, me ha surgido algo','I can\'t, something came up'),
                ('bot','Sin problema. ¿Lunes 10:00 o martes 18:00?','No problem. Monday 10:00 or Tuesday 18:00?'),
                ('usr','El lunes','Monday'),
                ('bot','Cambiado ✅ Y tu hueco de mañana se lo ofrezco ya a la lista de espera.','Moved ✅ And I\'m offering tomorrow\'s slot to the waitlist right now.'),
                ('ticket','Hueco recuperado · jueves 17:00|Lo coge otro paciente en 4 minutos','Slot recovered · Thursday 5 pm|Taken by another patient in 4 minutes')],
         'pres':[('sys','Paciente con 3 sesiones pendientes del bono, sin venir desde hace 3 semanas','Patient with 3 sessions left on the pack, no visit in 3 weeks'),
                 ('bot','Hola Javier, ¿qué tal la rodilla? Te quedan 3 sesiones del bono; ¿te reservo el jueves a las 18:00 para seguir?','Hi Javier, how\'s the knee? You have 3 sessions left on your pack; shall I book Thursday at 6 pm?'),
                 ('usr','Sí, perfecto','Yes, perfect'),
                 ('bot','Reservado ✅ Nos vemos el jueves.','Booked ✅ See you Thursday.'),
                 ('ticket','Tratamiento recuperado|Paciente que iba a abandonar vuelve el jueves','Treatment recovered|Patient about to drop out comes back Thursday')],
        }
        return S, ['wa','rem','pres']
    if ty=='vet':
        S = {
         'wa':[('sys','WhatsApp · miércoles 21:40 (clínica cerrada)','WhatsApp · Wednesday 9:40 pm (clinic closed)'),
               ('usr','Hola, quería cita para vacunar a mi perra Luna','Hi, I\'d like to book a vaccine for my dog Luna'),
               ('bot',f'¡Hola! Soy el asistente de {nm}. Mañana tengo hueco a las 10:30, 11:30 o 12:30. ¿Cuál te viene mejor?',f'Hi! I\'m {nm}\'s assistant. Tomorrow I have 10:30, 11:30 or 12:30. Which suits you?'),
               ('usr','12:30','12:30'),
               ('bot','Reservado ✅ Jueves 12:30, vacuna de Luna. Trae la cartilla; te lo recuerdo mañana.','Booked ✅ Thursday 12:30, Luna\'s vaccine. Bring her health card; I\'ll remind you tomorrow.'),
               ('ticket','Nueva cita · jueves 12:30|Vacuna · reservada sin que recepción tocara el teléfono','New appointment · Thursday 12:30|Vaccine · booked without the front desk')],
         'rem':[('bot','Hola Marta 👋 Mañana a las 17:00 tenéis la revisión de Simba. ¿La confirmas?','Hi Marta 👋 Simba\'s check-up is tomorrow at 5 pm. Can you confirm?'),
                ('usr','No puedo, ¿se puede cambiar?','I can\'t, can we move it?'),
                ('bot','Claro. ¿Lunes 10:00 o martes 18:00?','Sure. Monday 10:00 or Tuesday 18:00?'),
                ('usr','Martes','Tuesday'),
                ('bot','Cambiado ✅ Y el hueco de mañana se lo ofrezco a la lista de espera.','Moved ✅ And tomorrow\'s slot goes to the waitlist.'),
                ('ticket','Hueco recuperado · jueves 17:00|Lo coge otro cliente en 6 minutos','Slot recovered · Thursday 5 pm|Taken by another client in 6 minutes')],
         'pres':[('sys','Recordatorio automático · vacuna anual','Automatic reminder · annual vaccine'),
                 ('bot','Hola Javier, a Toby le toca la vacuna anual este mes 🐶 ¿Te va bien el sábado a las 11:00?','Hi Javier, Toby\'s annual vaccine is due this month 🐶 Does Saturday at 11:00 work?'),
                 ('usr','Sí, perfecto','Yes, perfect'),
                 ('bot','Reservado ✅ Te recuerdo la cita el viernes.','Booked ✅ I\'ll remind you on Friday.'),
                 ('ticket','Vacuna recordada y reservada|Visita que sin aviso se habría olvidado','Vaccine reminded and booked|A visit that would have been forgotten')],
        }
        return S, ['wa','rem','pres']
    if ty=='academia':
        S = {
         'info':[('sys','WhatsApp · martes 22:05','WhatsApp · Tuesday 10:05 pm'),
                 ('usr','Hola, ¿tenéis clases para mi hijo de 12 años? Tarde, a ser posible','Hi, do you have classes for my 12-year-old? Afternoons if possible'),
                 ('bot',f'¡Hola! Soy el asistente de {nm}. Para su edad hay grupos lunes y miércoles a las 17:30 o martes y jueves a las 18:30. ¿Le reservo una clase de prueba gratis?',f'Hi! I\'m {nm}\'s assistant. For his age there are groups Mon & Wed at 17:30 or Tue & Thu at 18:30. Shall I book a free trial class?'),
                 ('usr','Sí, el martes','Yes, Tuesday'),
                 ('bot','Reservada ✅ Martes 18:30, clase de prueba. Os lo recuerdo el mismo día por la mañana.','Booked ✅ Tuesday 18:30, trial class. I\'ll remind you that morning.'),
                 ('ticket','Clase de prueba agendada|Consulta de las 22:05 atendida al momento','Trial class booked|10:05 pm enquiry answered instantly')],
         'cuota':[('bot','Hola Laura 👋 Te recordamos que la cuota de diciembre vence el día 5. Puedes pagarla aquí en un clic.','Hi Laura 👋 A reminder that December\'s fee is due on the 5th. You can pay here in one click.'),
                  ('usr','Pagado, gracias','Paid, thanks'),
                  ('bot','¡Recibido! ✅ Recibo enviado a tu correo.','Received! ✅ Receipt sent to your email.'),
                  ('ticket','Cuota cobrada sin llamadas|Secretaría no ha tenido que perseguir el pago','Fee collected with no calls|Admin didn\'t have to chase the payment')],
         'aviso':[('sys','Aviso masivo a las familias del grupo B1','Group notice to B1 families'),
                  ('bot','Hola familias 👋 Mañana la clase de las 18:30 pasa al aula 3. Hay examen de prueba el viernes; los resultados llegarán por aquí.','Hi families 👋 Tomorrow\'s 18:30 class moves to room 3. Mock exam on Friday; results will arrive here.'),
                  ('usr','¡Gracias!','Thanks!'),
                  ('ticket','24 familias avisadas en 1 segundo|Sin listas de difusión ni mensajes uno a uno','24 families notified in 1 second|No broadcast lists or one-by-one messages')],
        }
        return S, ['info','cuota','aviso']
    if ty=='dental':
        S = {
         'wa':[('sys','WhatsApp · miércoles 21:40 (clínica cerrada)','WhatsApp · Wednesday 9:40 pm (clinic closed)'),
               ('usr','Hola, quería pedir cita para una limpieza','Hi, I\'d like to book a cleaning'),
               ('bot',f'¡Hola! Soy el asistente de {nm}. Mañana tengo hueco a las 10:30, 11:30 o 12:30. ¿Cuál te viene mejor?',f'Hi! I\'m {nm}\'s assistant. Tomorrow I have 10:30, 11:30 or 12:30. Which suits you?'),
               ('usr','11:30 perfecto','11:30 works'),
               ('bot','Reservado ✅ Jueves 11:30, limpieza. Te recuerdo la cita mañana por la mañana.','Booked ✅ Thursday 11:30, cleaning. I\'ll remind you tomorrow morning.'),
               ('ticket','Nueva cita · jueves 11:30|Limpieza · reservada a las 21:41, sin que nadie de recepción tocara el teléfono','New appointment · Thursday 11:30|Cleaning · booked at 9:41 pm without anyone at the desk')],
         'rem':[('bot','Hola Marta 👋 Te recordamos tu cita mañana a las 17:00. ¿La confirmas?','Hi Marta 👋 Reminder: your appointment is tomorrow at 5 pm. Can you confirm?'),
                ('usr','Uy, no puedo, me ha surgido algo','Oh, I can\'t make it, something came up'),
                ('bot','Sin problema. ¿Te va bien el lunes a las 10:00 o el martes a las 18:00?','No problem. Does Monday at 10:00 or Tuesday at 18:00 work?'),
                ('usr','El lunes','Monday'),
                ('bot','Cambiado ✅ Y tu hueco de mañana se lo ofrezco ya a la lista de espera.','Moved ✅ And I\'m offering tomorrow\'s slot to the waitlist right now.'),
                ('ticket','Hueco recuperado · jueves 17:00|Lo coge otro paciente de la lista de espera en 4 minutos','Slot recovered · Thursday 5 pm|Taken by a waitlisted patient in 4 minutes')],
         'pres':[('sys','Presupuesto enviado hace 15 días, sin respuesta','Treatment plan sent 15 days ago, no reply'),
                 ('bot','Hola Javier, ¿pudiste ver el presupuesto del implante? Si tienes dudas sobre la financiación te lo explico en un momento.','Hi Javier, did you get a chance to look at the implant plan? If you have questions about financing I can explain in a minute.'),
                 ('usr','Sí, me interesa pagarlo en plazos','Yes, I\'d like to pay in instalments'),
                 ('bot','Perfecto. Te dejo cita con la doctora el martes 16:30 para verlo juntos. ¿Te va bien?','Great. I\'ll book you with the doctor on Tuesday at 4:30 pm to go over it. Does that work?'),
                 ('usr','Sí','Yes'),
                 ('ticket','Presupuesto reactivado|Cita de aceptación el martes 16:30','Treatment plan reactivated|Acceptance visit Tuesday 4:30 pm')],
        }
        return S, ['wa','rem','pres']
    if ty in ('promo','reforma'):
        portal = 'portal'
        S = {}
        if ty=='promo':
            S['asis']=[('sys','WhatsApp · sábado 11:20','WhatsApp · Saturday 11:20'),
                       ('usr','Hola, me interesa la promoción. ¿Quedan áticos?','Hi, I\'m interested in the development. Any penthouses left?'),
                       ('bot',f'¡Hola! Soy el asistente de {nm}. Te paso planos y precios disponibles. ¿Quieres verla el lunes a las 10:00 o a las 17:00?',f'Hi! I\'m {nm}\'s assistant. I\'ll send you plans and available prices. Want to visit on Monday at 10:00 or 17:00?'),
                       ('usr','A las 17:00','At 17:00'),
                       ('bot','Visita reservada ✅ Te escribo el lunes por la mañana para recordártela.','Visit booked ✅ I\'ll remind you on Monday morning.'),
                       ('ticket','Visita agendada sola · lunes 17:00|Lead del sábado atendido en 20 segundos','Visit booked on its own · Monday 17:00|Saturday lead answered in 20 seconds')]
            S['post']=[('usr','Hola, en mi cocina gotea el grifo desde la entrega','Hi, my kitchen tap has been dripping since handover'),
                       ('bot','Lo siento. ¿Me mandas una foto? Así abrimos la incidencia con todos los datos.','Sorry about that. Can you send a photo? That way we open the ticket with all the details.'),
                       ('usr','📷 foto enviada','📷 photo sent'),
                       ('bot','Incidencia #42 abierta ✅ El técnico puede ir el jueves de 9 a 11. ¿Te va bien?','Ticket #42 opened ✅ The technician can come Thursday 9–11. Does that work?'),
                       ('ticket','Incidencia #42 · cocina · foto adjunta|Asignada al técnico, jueves 9–11','Ticket #42 · kitchen · photo attached|Assigned to technician, Thursday 9–11')]
            return S, ['portal','asis','post']
        else:
            S['pres']=[('sys','Presupuesto de reforma de baño enviado hace 7 días','Bathroom renovation quote sent 7 days ago'),
                       ('bot','Hola Ana, ¿pudiste ver el presupuesto del baño? Si quieres ajustamos materiales para cuadrarlo.','Hi Ana, did you see the bathroom quote? We can adjust materials to fit your budget.'),
                       ('usr','Sí, pero me sale un poco alto','Yes, but it\'s a bit high'),
                       ('bot','Te preparo una opción con otro plato de ducha y azulejo, unos 900 € menos. ¿Te la mando?','I\'ll prepare an option with a different shower tray and tiles, about €900 less. Shall I send it?'),
                       ('usr','Sí, mándamela','Yes, send it'),
                       ('ticket','Presupuesto en negociación|Alternativa enviada · aviso a la oficina','Quote in negotiation|Alternative sent · office notified')]
            return S, ['obra','portal','pres']
    if ty=='inmo':
        S = {'lead':[('sys','Lead de Idealista · martes 22:15','Idealista lead · Tuesday 10:15 pm'),
                     ('usr','Hola, ¿sigue disponible el piso de 3 dormitorios?','Hi, is the 3-bedroom flat still available?'),
                     ('bot',f'¡Hola! Soy el asistente de {nm}. Sí, sigue disponible. ¿Lo buscas para vivir o para invertir? ¿Tienes la financiación vista?',f'Hi! I\'m {nm}\'s assistant. Yes, it\'s available. Is it to live in or invest? Is financing sorted?'),
                     ('usr','Para vivir, con hipoteca preaprobada','To live in, mortgage pre-approved'),
                     ('bot','¡Genial! Puedes verlo mañana a las 18:00 o el jueves a las 12:00. ¿Cuál prefieres?','Great! You can see it tomorrow at 18:00 or Thursday at 12:00. Which do you prefer?'),
                     ('usr','Mañana a las 18:00','Tomorrow at 18:00'),
                     ('ticket','Visita agendada · miércoles 18:00|Lead cualificado: vivienda habitual, hipoteca preaprobada','Visit booked · Wednesday 18:00|Qualified lead: main home, mortgage pre-approved')],
             'agenda':[('sys','Mañana del agente · resumen automático 8:00','Agent\'s morning · automatic summary 8:00'),
                       ('bot','Buenos días. Hoy tienes 4 visitas: 10:00, 12:30, 17:00 y 18:00. Los 4 interesados han confirmado ✅','Good morning. You have 4 visits today: 10:00, 12:30, 17:00 and 18:00. All 4 have confirmed ✅'),
                       ('bot','Anoche entraron 3 leads: 2 cualificados y agendados, 1 sin financiación (le he mandado el simulador).','3 leads came in last night: 2 qualified and booked, 1 without financing (I sent them the calculator).'),
                       ('ticket','Panel del día|4 visitas confirmadas · 3 leads atendidos fuera de horario','Today\'s dashboard|4 confirmed visits · 3 after-hours leads handled')]}
        return S, ['lead','owner','agenda']

def mock_portal(ty, name, imgs, slug):
    nm = esc(name)
    ph = imgs[1] if len(imgs)>1 else (imgs[0] if imgs else None)
    img = f'<div class="pimg" style="background-image:url(img/{ph}m.webp)"><span>{t("Foto de ejemplo","Sample photo")}</span></div>' if ph else ''
    if ty=='promo':
        phases=[('Cimentación','Foundations',1),('Estructura','Structure',1),('Cerramientos','Enclosure',2),('Instalaciones','Installations',0),('Acabados','Finishes',0),('Entrega de llaves','Key handover',0)]
        head=(f'Residencial (ejemplo) · Vivienda 2.ºB','Residential (sample) · Home 2B'); pct=46
        extra=[('Próximo hito','Next milestone','Cubierta terminada · febrero','Roof finished · February'),('Próximo pago','Next payment','Plazo 4 · 15 de marzo','Instalment 4 · 15 March')]
    else:
        phases=[('Demolición','Demolition',1),('Fontanería y electricidad','Plumbing & electrics',1),('Alicatado','Tiling',2),('Carpintería','Carpentry',0),('Pintura','Painting',0),('Limpieza y entrega','Clean & handover',0)]
        head=('Reforma integral (ejemplo) · Calle Ejemplo, 5','Full renovation (sample) · Sample St, 5'); pct=52
        extra=[('Hoy en la obra','On site today','Alicatado de baño · 2 operarios','Bathroom tiling · 2 workers'),('Siguiente paso','Next step','Elegir tirador de cocina antes del viernes','Pick kitchen handles before Friday')]
    li=''.join(f'<li class="ph{s}"><i></i>{t(a,b)}</li>' for a,b,s in phases)
    ex=''.join(f'<div class="pex"><small>{t(a,b)}</small><b>{t(c,d)}</b></div>' for a,b,c,d in extra)
    return f'''<div class="app portal"><div class="apph"><span class="dot"></span>{t("Cómo va tu casa" if ty=="promo" else "Tu reforma","How's my home" if ty=="promo" else "Your renovation")} · {nm}</div>
<div class="pbody"><div class="ptop"><div class="ring" data-p="{pct}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" class="rb"/><circle cx="18" cy="18" r="15.9" class="rf"/></svg><b>0%</b></div>
<div><small>{t(*head)}</small><strong>{t("Obra en curso","Work in progress")}</strong></div></div>
{img}<ul class="phases">{li}</ul>{ex}<p class="fict">{t("Datos de ejemplo: se rellenan con vuestras promociones reales.","Sample data: filled with your real projects.")}</p></div></div>'''

def mock_obra(name):
    nm = esc(name)
    rows=[('08:02','Fichaje · Juan y Pedro en la obra','Clock-in · Juan and Pedro on site'),('10:15','3 fotos del alicatado subidas','3 tiling photos uploaded'),('12:40','Falta material: 20 sacos de cemento cola → pedido a proveedor','Missing: 20 bags of tile adhesive → ordered from supplier'),('17:30','Parte del día enviado a oficina y al cliente','Daily report sent to office and client')]
    li=''.join(f'<li><time>{a}</time>{t(b,c)}</li>' for a,b,c in rows)
    return f'''<div class="app obra"><div class="apph"><span class="dot"></span>{t("App de obra","Site app")} · {nm}</div>
<div class="pbody"><div class="obtn"><button type="button" class="fake">{t("Fichar llegada","Clock in")}</button><button type="button" class="fake">{t("Subir foto","Add photo")}</button><button type="button" class="fake">{t("Pedir material","Order material")}</button></div>
<ul class="tl">{li}</ul><div class="pex"><small>{t("Horas de oficina ahorradas hoy","Office hours saved today")}</small><b>≈ 1 h 10 min</b></div><p class="fict">{t("Ejemplo: así quedaría un día cualquiera de una obra vuestra.","Example: an ordinary day on one of your jobs.")}</p></div></div>'''

def mock_owner(name):
    nm=esc(name)
    st=[('Visitas','Visits','12'),('Interesados','Interested','3'),('Ofertas','Offers','1')]
    s=''.join(f'<div class="st"><b>{c}</b><small>{t(a,b)}</small></div>' for a,b,c in st)
    fb=[('«Muy luminoso, le gustó la terraza»','“Very bright, loved the terrace”'),('«Ve el precio algo alto para la zona»','“Feels the price is a bit high for the area”')]
    f=''.join(f'<li>{t(a,b)}</li>' for a,b in fb)
    return f'''<div class="app owner"><div class="apph"><span class="dot"></span>{t("Cómo va mi venta","How's my sale")} · {nm}</div>
<div class="pbody"><small>{t("Piso en venta (ejemplo) · 3 dorm.","Flat for sale (sample) · 3 bed")}</small><div class="stats">{s}</div>
<div class="pex"><small>{t("Lo que dicen las visitas","What visitors say")}</small><ul class="fb">{f}</ul></div>
<div class="pex"><small>{t("Siguiente paso","Next step")}</small><b>{t("Contraoferta pendiente de tu respuesta","Counter-offer awaiting your reply")}</b></div>
<p class="fict">{t("El propietario lo ve en su móvil y deja de llamar para preguntar.","Owners see it on their phone and stop calling to ask.")}</p></div></div>'''

CSS = open('/home/claude/n47/style.css').read()
JS = open('/home/claude/n47/app.js').read()
PRIV = open('/home/claude/previews/tools/retorno/template.html').read().split('<!-- nokoko:privacidad -->')[1].split('<!-- /nokoko:privacidad -->')[0]

def build(k):
    slug, name, ty, web, wa, x = C[k]
    v = RAW[k]
    f = fam(ty); i = counter[f]; counter[f]+=1
    bg,sf,ink,acc,acc2 = PAL[f][i % len(PAL[f])]
    dfont = FONT[f][(i + i//len(PAL[f])) % len(FONT[f])]; bfont = BODY[f][(i + i//len(PAL[f])) % len(BODY[f])]
    if k in DAYS: x = dict(x, days=DAYS[k])
    os.makedirs(f'{OUT}/{slug}', exist_ok=True)
    hero, imgs = prep_images(k, slug)
    I = calc_inputs(ty, v, x)
    a,b,tot = calc_js_eval(ty, I)
    TT = T[ty]
    dark = f=='rest'
    initials = ''.join(w[0] for w in re.sub(r'[^\w\s]','',name).split()[:2]).upper()
    revs = pick_reviews(k, v)
    S, order = demo_html(ty, k, name, x, imgs)
    # tabs/panes
    tabs=''; panes=''
    for j,key in enumerate(order):
        es,en = TT['tabs'][j]
        tabs += f'<button type="button" role="tab" data-d="{key}" class="{"on" if j==0 else ""}">{t(es,en)}</button>'
        if key=='portal': inner = mock_portal(ty, name, imgs, slug)
        elif key=='obra': inner = mock_obra(name)
        elif key=='owner': inner = mock_owner(name)
        else: inner = f'<div class="app chat {"call" if key=="call" else ""}"><div class="apph"><span class="dot"></span>{t("Asistente de voz" if key=="call" else "WhatsApp","Voice assistant" if key=="call" else "WhatsApp")} · {esc(name)}{(" <em class=lines>"+t("3 llamadas a la vez","3 calls at once")+"</em>") if key=="call" else ""}</div><div class="msgs" aria-live="polite"></div></div>'
        panes += f'<div class="pane{" on" if j==0 else ""}" data-d="{key}">{inner}</div>'
    hoy = ''.join(f'<li>{t(a_,b_)}</li>' for a_,b_ in TT['hoy'])
    con = ''.join(f'<li>{t(a_,b_)}</li>' for a_,b_ in TT['con'])
    plan = ''
    for j,(es,en,items) in enumerate(TT['plan']):
        li=''.join(f'<li>{t(a_,b_)}</li>' for a_,b_ in items)
        plan += f'<div class="lvl l{j}"><span class="lv">{j+1}</span><h3>{t(es,en)}</h3><ul>{li}</ul></div>'
    tiles = ''.join(f'<div class="tile"><b class="cnt" data-k="{j}">0</b><small>{t(a_,b_)}</small><em>{t("estimado","estimate")}</em></div>' for j,(a_,b_) in enumerate(TT['tiles']))
    calc = ''.join(f'''<label class="inp"><span>{t(q["es"],q["en"])} <em class="sup">{t("supuesto","assumption")}</em></span><div class="rr"><input type="range" min="{q["min"]}" max="{q["max"]}" step="{q["step"]}" value="{q["val"]}" data-id="{q["id"]}"><output>{q["val"]}{q["u"]}</output></div></label>''' for q in I)
    rv = ''.join(f'<blockquote>«{esc(r)}»<cite>{t("Reseña en Google","Google review")}</cite></blockquote>' for r in revs)
    rvsec = f'<section class="rv reveal"><h2>{t("Lo que ya dicen de vosotros","What people already say about you")}</h2><p class="rate">★ {v["rating"]} · {fmt(v["reviews"])} {t("reseñas en Google","Google reviews")}</p>{rv}<p class="note">{t("Con tanto cliente contento, cada llamada o mensaje sin contestar pesa más.","With this many happy customers, every unanswered call or message matters more.")}</p></section>'
    watxt_es = f'Hola Romeo, he visto la propuesta para {name} y me gustaría verlo en una llamada.'
    watxt_en = f'Hi Romeo, I saw the proposal for {name} and would like to go through it on a call.'
    PL3={'dental':['Presupuestos reactivados (10 %)','Treatment plans reactivated (10%)'],'fisio':['Tratamientos y bonos recuperados (10 %)','Treatments and packs recovered (10%)'],'vet':['Vacunas y revisiones recordadas (10 %)','Vaccines and check-ups reminded (10%)']}.get(ty)
    cfg = dict(ty=ty, ck=CK(ty), pl3=PL3, name=name, demos={kk: S[kk] for kk in S}, inputs=I, wa=WA_ROMEO, watxt={'es':watxt_es,'en':watxt_en})
    gfonts = f'https://fonts.googleapis.com/css2?family={dfont[0].replace(" ","+")}:wght@{dfont[1]}&family={bfont.replace(" ","+")}:wght@400;500;600;700&display=swap'
    hero_bg = f'img/{imgs[0]}' if imgs else ''
    herohtml = f'<picture><source media="(max-width:700px)" srcset="{hero_bg}m.webp"><img src="{hero_bg}.webp" alt="" fetchpriority="high"></picture>' if imgs else f'<div class="grad"><span>{esc(initials)}</span></div>'
    preload = f'<link rel="preload" as="image" href="{hero_bg}m.webp" media="(max-width:700px)">' if imgs else ''
    big = f'≈ {fmt(tot)} €/año'
    share_line = {'fisio':'en sesiones, huecos y tiempo de recepción','vet':'en citas, vacunas y tiempo de recepción','academia':'en matrículas y tiempo de secretaría','rest':'en pedidos que hoy se escapan por teléfono','dental':'en citas, huecos y tiempo de recepción','promo':'en tiempo de oficina e interesados atendidos','inmo':'en leads y tiempo recuperados','reforma':'en presupuestos y partes de obra'}[ty]
    ogdesc = f'{big} {share_line} (estimado). Demo y calculadora con vuestros datos.'
    page = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive"><title>{esc(name)} · Propuesta privada · Nokoko</title>
<meta property="og:title" content="{esc(name)} · Reporte de ahorro"><meta property="og:description" content="{esc(ogdesc)}">
<meta property="og:image" content="https://propuestas.nokoko.es/{slug}/img/share.jpg"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{bg}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="{gfonts}" rel="stylesheet">
{preload}
<style>:root{{--bg:{bg};--sf:{sf};--ink:{ink};--acc:{acc};--acc2:{acc2};--df:'{dfont[0]}',system-ui,sans-serif;--dw:{dfont[2]};--bf:'{bfont}',system-ui,sans-serif;--line:{"rgba(255,255,255,.12)" if dark else "rgba(0,0,0,.09)"};--mut:{"rgba(255,255,255,.66)" if dark else "rgba(0,0,0,.6)"};--onacc:{"#111" if dark else "#fff"}}}
{CSS}</style></head>
<body class="{ty} {"dark" if dark else "light"}">
<header class="top"><div class="brand"><span class="mono">{esc(initials)}</span><span class="bn">{esc(name)}</span></div><div class="lang"><button type="button" data-l="es" class="on">ES</button><button type="button" data-l="en">EN</button></div></header>
<section class="hero"><div class="hbg">{herohtml}</div>
<div class="hin"><p class="eye">{t(TT["eyebrow"][0].format(n=esc(name)), TT["eyebrow"][1].format(n=esc(name)))}</p><h1>{t(*x.get('h1',TT["h1"]))}</h1><p class="sub">{t(*TT["sub"])}</p>
<a class="btn" href="#demo">{t("Ver la demo","See the demo")} ↓</a></div></section>
<section class="report reveal" id="reporte"><div class="rh"><h2>{t("Reporte rápido","Quick report")}</h2><span class="chip">{t("con supuestos marcados","with marked assumptions")}</span></div>
<div class="tiles">{tiles}</div><p class="rnote">{t("Calculado con supuestos prudentes para vuestro tipo de negocio. Abajo podéis poner vuestros números reales.","Calculated with conservative assumptions for your type of business. You can enter your real numbers below.")}</p></section>
<section class="vs reveal"><div class="col hoy"><h3>{t("Hoy","Today")}</h3><ul>{hoy}</ul></div><div class="arrow" aria-hidden="true">→</div><div class="col con"><h3>{t("Con el asistente","With the assistant")}</h3><ul>{con}</ul></div></section>
<section class="demo reveal" id="demo"><h2>{t(*TT["demo_t"])}</h2><div class="tabs" role="tablist">{tabs}</div><div class="stage">{panes}</div><button type="button" class="replay">↻ {t("Repetir","Replay")}</button></section>
<section class="calc reveal" id="calc"><h2>{t(*TT["calc_t"])}</h2><div class="cgrid"><div class="ins">{calc}</div><div class="res"><small>{t("Ahorro y ventas recuperables al año","Savings and recoverable revenue per year")}</small><b id="tot">0 €</b><ul id="parts"></ul><p class="disc">{t("Estimación orientativa, no garantizada. Se ajusta con vuestros datos reales en una llamada.","Indicative estimate, not guaranteed. Adjusted with your real data on a call.")}</p></div></div></section>
<section class="plan reveal"><h2>{t("Lo que os montamos","What we'd set up")}</h2><p class="lead">{t("Tres niveles, de menos a más. Empezáis por el que más retorno os dé y crecéis cuando queráis.","Three levels. You start with the one that pays back most and grow when you want.")}</p><div class="lvls">{plan}</div><p class="disc">{t("El alcance y las condiciones se concretan en una llamada de 10 minutos.","Scope and terms are set on a 10-minute call.")}</p></section>
{rvsec}
<section class="cta reveal"><h2>{t("¿Lo vemos 10 minutos con vuestros números?","Shall we go through it for 10 minutes with your numbers?")}</h2><a class="btn big" id="wa" href="https://wa.me/{WA_ROMEO}" target="_blank" rel="noopener">{t("Escribir por WhatsApp","Message on WhatsApp")}</a><p class="small">{t("También hacemos automatizaciones a medida, webs y más en","We also build custom automations, websites and more at")} <a href="https://nokoko.es" target="_blank" rel="noopener">nokoko.es</a></p></section>
<!-- nokoko:privacidad -->{PRIV}<!-- /nokoko:privacidad -->
<footer class="foot">{t("Boceto preparado por Nokoko para","Draft prepared by Nokoko for")} {esc(name)} · {t("Las cifras son estimaciones con supuestos marcados.","Figures are estimates with marked assumptions.")}</footer>
<script>window.CFG={json.dumps(cfg, ensure_ascii=False)};</script><script>{JS}</script>
</body></html>'''
    open(f'{OUT}/{slug}/index.html','w').write(page)
    share_image(hero, slug, name, big, share_line, hexrgb(acc) if dark else hexrgb(acc2 if f=='rest' else '#ffd36b'), bg)
    return dict(k=k, slug=slug, name=name, ty=ty, wa=wa, web=web, phone=v['phone'], a=a, b=b, tot=tot, inputs={q['id']:q['val'] for q in I}, rating=v['rating'], reviews=v['reviews'], x=x)

if __name__=='__main__':
    keys = sys.argv[1:] or list(C)
    res = [build(k) for k in (list(C) if not sys.argv[1:] else keys)]
    json.dump(res, open('/home/claude/n47/built.json','w'), ensure_ascii=False, indent=1)
    for r in res: print(r['slug'], r['ty'], fmt(r['a']), fmt(r['b']), fmt(r['tot']))
