import json,os,sys,copy,urllib.parse
from PIL import Image
sys.path.insert(0,'/home/claude/ret')
from sectors import SECT,HC
from clients import CLIENTS

REPO='/home/claude/previews'
DAYS={'es':['L','M','X','J','V','S','D'],'en':['Mo','Tu','We','Th','Fr','Sa','Su']}

def mono(c):
    m=c['mono'];L=m['l'];s=m.get('shape','circle');a=c['pal']['acc'];i=c['pal']['ink'];b=c['pal']['bg']
    fg=m.get('fg',b);bgc=m.get('bg',i);ff=c['fonts']['d'];fw=c['fonts'].get('dw',700)
    fs=m.get('fs',20 if len(L)<=1 else 15)
    shapes={
     'circle':f'<circle cx="20" cy="20" r="19" fill="{bgc}"/>',
     'square':f'<rect x="1" y="1" width="38" height="38" rx="9" fill="{bgc}"/>',
     'sharp':f'<rect x="1" y="1" width="38" height="38" fill="{bgc}"/>',
     'diamond':f'<rect x="7" y="7" width="26" height="26" rx="3" fill="{bgc}" transform="rotate(45 20 20)"/>',
     'arch':f'<path d="M3 39V19a17 17 0 0 1 34 0v20z" fill="{bgc}"/>',
     'ring':f'<circle cx="20" cy="20" r="18" fill="none" stroke="{bgc}" stroke-width="2.4"/><circle cx="20" cy="20" r="13.5" fill="{bgc}"/>',
     'tile':f'<rect x="2" y="2" width="36" height="36" rx="4" fill="{bgc}"/><rect x="2" y="32" width="36" height="6" rx="2" fill="{a}" opacity=".9"/>',
     'leaf':f'<path d="M20 1C30 8 38 14 38 24a18 15 0 0 1-36 0C2 14 10 8 20 1z" fill="{bgc}"/>',
     'hex':f'<path d="M20 1l17 9.5v19L20 39 3 29.5v-19z" fill="{bgc}"/>',
    }
    dot=f'<circle cx="{m.get("dx",31)}" cy="{m.get("dy",10)}" r="3" fill="{a}"/>' if m.get('dot') else ''
    ty=m.get('ty',21)
    return (f'<svg viewBox="0 0 40 40" aria-hidden="true">{shapes[s]}<text x="20" y="{ty}" text-anchor="middle" dominant-baseline="central" '
            f'font-family="{ff}" font-weight="{fw}" font-size="{fs}" fill="{fg}" letter-spacing="{m.get("lsp",0)}">{L}</text>{dot}</svg>')

def fonturl(f):
    fam=[]
    for k,w in (('d',f.get('dwl','400;700')),('t',f.get('twl','400;500;600;700')),('m',f.get('mwl','400;500'))):
        n=f[k]
        if n in [x[0] for x in fam]: continue
        fam.append((n,w))
    q='&'.join('family='+urllib.parse.quote(n).replace('%20','+')+':wght@'+w for n,w in fam)
    return 'https://fonts.googleapis.com/css2?'+q+'&display=swap'

def img(c):
    d=f"{REPO}/{c['slug']}/img";os.makedirs(d,exist_ok=True)
    src=f"/home/claude/ret/img/{c['slug']}"
    out=[]
    for n,ix in enumerate(c['photos']):
        im=Image.open(f'{src}/{ix:02d}.jpg').convert('RGB')
        w=1600 if n==0 else 900
        if im.width>w: im=im.resize((w,int(im.height*w/im.width)),Image.LANCZOS)
        p=f'{d}/f{n}.webp';im.save(p,'WEBP',quality=72);out.append(f'img/f{n}.webp')
    return out

def hours_txt(h,lang):
    dn={'es':['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],'en':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']}[lang]
    def f(x): hh=int(x);mm=int(round((x-hh)*60));return f'{hh}:{mm:02d}'
    parts=[];i=0
    while i<7:
        j=i
        while j+1<7 and h[j+1]==h[i]: j+=1
        seg=h[i]
        rng=dn[i] if i==j else f'{dn[i]} a {dn[j]}' if lang=='es' else f'{dn[i]} to {dn[j]}'
        val=(' y '.join(f'{f(a)}–{f(b)}' for a,b in seg) if lang=='es' else ' and '.join(f'{f(a)}–{f(b)}' for a,b in seg)) if seg else ('cerrado' if lang=='es' else 'closed')
        parts.append(f'{rng}: {val}');i=j+1
    return '; '.join(parts)

def build(c):
    S=SECT[c['sector']];slug=c['slug'];short=c['short']
    sub=lambda s:s.replace('{S}',short).replace('{A}',c['addr']).replace('{P}',c.get('P','el equipo'))
    def subm(sc,lang):
        sc=copy.deepcopy(sc)
        sc['t']=sub(sc['t']);sc['d']=sub(sc['d'])
        for m in sc['m']:
            for k in range(1,len(m)): m[k]=sub(m[k]) if lang=='es' else sub(m[k]).replace('el equipo','the team')
        return sc
    photos=img(c)
    noun_es,noun_en=S['noun'];appt_es,appt_en=S['appt']
    open_h=sum(b-a for d in c['hours'] for a,b in d);off=round(168-open_h)
    ht={l:hours_txt(c['hours'],l) for l in ('es','en')}
    T={'es':{},'en':{}}
    for i,l in enumerate(('es','en')):
        for k in ('subw','subr','h2w','offlab','h2c','h2p','subp','h2d','h2j','h2r'):
            if isinstance(c.get(k),tuple): c['copy'][l][k]=c[k][i]
        cp=c['copy'][l];es=l=='es'
        T[l].update({
          'logo2':c['sub'][l],'eb':cp['eb'],'h1':cp['h1'],'lead':cp['lead'],
          'e1':'La semana real' if es else 'The real week',
          'h2w':cp.get('h2w',('Así está cubierta hoy vuestra atención' if es else 'This is how your front desk is covered today')),
          'subw':cp.get('subw',(f'Horario público de {short} en Google ({ht["es"]}). Fuera de esas horas, quien escribe o llama no recibe respuesta hasta el día siguiente.' if es else f'{short}’s public hours on Google ({ht["en"]}). Outside those hours, anyone who writes or calls gets no answer until the next day.')),
          'offlab':cp.get('offlab',('horas a la semana sin nadie al teléfono ni al WhatsApp' if es else 'hours a week with nobody on the phone or WhatsApp')),
          'wkh':'Lunes a domingo, 0–24 h' if es else 'Monday to Sunday, 0–24 h',
          'wks':'En oscuro, vuestro horario; en color, lo que cubriría el asistente.' if es else 'Dark: your hours. Colour: what the assistant would cover.',
          'k1':'Equipo atendiendo' if es else 'Team answering','k2':'Asistente 24 h' if es else '24 h assistant',
          'e2':'El asistente funcionando' if es else 'The assistant at work',
          'h2d':cp.get('h2d',('Tres situaciones reales, contestadas al momento' if es else 'Three real situations, answered instantly')),
          'subd':(f'Elegid una y mirad cómo responde. Debajo podéis preguntarle vosotros. Es una simulación con datos públicos de {short}; no hay nada conectado a vuestro WhatsApp.' if es else f'Pick one and watch it reply. Below you can ask it yourselves. It’s a simulation with {short}’s public data; nothing is connected to your WhatsApp.'),
          'swipe':'Desliza para ver más →' if es else 'Swipe for more →',
          'online':'Asistente · responde en segundos' if es else 'Assistant · replies in seconds',
          'simnote':'Simulación · no es un chat real' if es else 'Simulation · not a real chat','replay':'Repetir' if es else 'Replay',
          'asklab':'Pregúntale vosotros:' if es else 'Ask it yourselves:',
          'e3':'Lo que ve vuestro equipo' if es else 'What your team sees',
          'h2p':cp.get('h2p',('Un panel con todo lo que ha hecho el asistente' if es else 'One dashboard with everything the assistant did')),
          'subp':cp.get('subp',('Cada mañana, recepción abre el panel y ve qué se ha contestado, qué está confirmado y qué hueco se ha recuperado. Solo interviene en lo que necesita una persona.' if es else 'Every morning the front desk opens the dashboard and sees what was answered, what’s confirmed and which slot was recovered. They only step in where a person is needed.')),
          'pnh':('Hoy en '+short) if es else ('Today at '+short),'pnd':'Ejemplo ilustrativo' if es else 'Illustrative example',
          'e4':'Calculadora de retorno' if es else 'Return calculator',
          'h2c':cp.get('h2c',('¿Cuánto dinero se queda hoy por el camino?' if es else 'How much money is left on the table today?')),
          'subc':('Moved los controles con vuestros números reales. «Dato» viene de fuentes públicas; «supuesto» es una estimación mía que debéis corregir.' if es else 'Move the controls to your real numbers. «Data» comes from public sources; «assumption» is my estimate for you to correct.'),
          'o1':'Retorno estimado al año' if es else 'Estimated return per year','eury':'€ / año' if es else '€ / year',
          'l1':(f'{noun_es.capitalize()}s nuevos recuperados' if es else f'New {noun_en}s recovered'),
          'l2':(f'{appt_es.capitalize()}s que dejan de perderse' if es else f'{appt_en.capitalize()}s no longer lost'),
          'l3':('Trabajo del puesto que asume' if c.get('hire') else 'Horas de recepción liberadas') if es else ('Share of the role it covers' if c.get('hire') else 'Front-desk hours freed'),
          'l4':'Cuota del asistente' if es else 'Assistant fee',
          'pay':('Con estos números recuperáis ≈ <strong>{m} € al mes</strong>; después de la cuota quedan <strong>{n} €</strong>.' if es else 'With these numbers you recover ≈ <strong>€{m} per month</strong>; after the fee, <strong>€{n}</strong> remain.'),
          'noPay':('Con estos números el asistente <strong>no se paga</strong>. Ajustad los supuestos.' if es else 'With these numbers the assistant <strong>doesn’t pay for itself</strong>. Adjust the assumptions.'),
          'warn':('Es una estimación con vuestros supuestos, no una promesa de resultado. Lo real se mide con vuestros datos durante el primer mes.' if es else 'This is an estimate based on your assumptions, not a promise of results. The real figure is measured with your data during the first month.'),
          'srcs':S['srcs'][0 if es else 1]+(' '+c['hire']['src'][l] if c.get('hire') else ''),
          'e5':'Qué trabajo hace por vosotros' if es else 'What work it does for you',
          'h2j':cp.get('h2j',('El trabajo que deja de comerse el día' if es else 'The work that stops eating the day')),
          'e6':'Lo que ya dicen de vosotros' if es else 'What people already say about you',
          'h2r':cp.get('h2r',(f'{c["rating"]} estrellas y {c["reviews"]} reseñas' if es else f'{c["rating"].replace(",",".")} stars and {c["reviews"]} reviews')),
          'subr':cp.get('subr',('Vuestro punto fuerte es el trato. El asistente no lo sustituye: le quita a vuestro equipo el teléfono y el papeleo para que tenga más tiempo para eso.' if es else 'Your strength is how you treat people. The assistant doesn’t replace that: it takes the phone and admin off your team so they have more time for it.')),
          'h2x':('¿Lo veis con vuestros propios números?' if es else 'Want to see it with your own numbers?'),
          'ctap':(f'Normalmente otras empresas os venden una web; yo he preferido enseñaros cuánto tiempo y dinero podéis ahorrar. Antes de decidir nada, os invito a mirarlo con calma y a decirme qué supuestos no encajan con {short}: creo que tenéis mucho potencial y por eso he invertido mi tiempo en este boceto. También hacemos automatizaciones a medida, páginas web y más servicios en nokoko.es, sin compromiso.' if es else f'Other companies usually sell you a website; I preferred to show you how much time and money you could save. Before deciding anything, take a calm look and tell me which assumptions don’t fit {short}: I think you have great potential, which is why I invested my time in this draft. We also build custom automations, websites and more at nokoko.es, no commitment.'),
          'ctab':'Hablemos por WhatsApp' if es else 'Let’s talk on WhatsApp',
          'foot':(f'Boceto de propuesta preparado por Nokoko. No es la web oficial de {c["name"]} ni tiene relación con el negocio. Datos públicos de Google Maps y de su web.' if es else f'Proposal draft prepared by Nokoko. This is not {c["name"]}’s official website and is not affiliated with the business. Public data from Google Maps and their website.'),
          'badge':'Boceto de propuesta · por Nokoko' if es else 'Proposal draft · by Nokoko','int':'Me interesa' if es else 'I’m interested',
          'watxt':(f'Hola Romeo, he visto el boceto de {short} y me interesa verlo con nuestros números.' if es else f'Hi Romeo, I saw the {short} draft and I’d like to see it with our numbers.'),
        })
        if c.get('hire'):
            T[l].update({'hireh':c['hire']['h'][l],'hirep':c['hire']['p'][l],'hirea':c['hire']['a'][l],'hireb':c['hire']['b'][l],'hirebs':c['hire']['bs'][l],'hireas':c['hire']['as'][l]})
    if c.get('scs'): sc={l:[x[l] for x in c['scs']] for l in ('es','en')}
    else: sc={l:[c['s1'][l]]+[subm(S['s2'][l],l),subm(S['s3'][l],l)] for l in ('es','en')}
    if c.get('s2x'): sc={l:[c['s1'][l],c['s2x'][l],subm(S['s2'][l],l)] for l in ('es','en')}
    if c.get('scs'): sc={l:[x[l] for x in c['scs']] for l in ('es','en')}
    # faq
    pr=S['price']
    faq={'es':[['¿Qué horario tenéis?',f'Abrimos {ht["es"]}. Por aquí te respondo a cualquier hora y te dejo la cita reservada.'],
               ['¿Dónde estáis?',f'Estamos en {c["fulladdr"]}. ¿Te mando la ubicación en el mapa?'],
               [c.get('pq',('¿Cuánto cuesta?','How much is it?'))[0],c.get('pa',pr)[0]],
               ['Quiero reservar',c.get('book',('¡Genial! ¿Qué día te viene mejor, mañana o pasado? Te enseño los huecos libres.','Great! Which day suits you better, tomorrow or the day after? I’ll show you the free slots.'))[0]]],
         'en':[['What are your hours?',f'We’re open {ht["en"]}. Here I can reply at any time and book you in.'],
               ['Where are you?',f'We’re at {c["fulladdr"]}. Shall I send you the map location?'],
               [c.get('pq',('¿Cuánto cuesta?','How much is it?'))[1],c.get('pa',pr)[1]],
               ['I want to book',c.get('book',('¡Genial! ¿Qué día te viene mejor, mañana o pasado? Te enseño los huecos libres.','Great! Which day suits you better, tomorrow or the day after? I’ll show you the free slots.'))[1]]]}
    # calc
    cv=dict(S['calc']);cv.update(c.get('calc',{}))
    ne,nn=noun_es,noun_en;ae,an=appt_es,appt_en
    lostg='d' if S.get('lostdata') else 's'
    LL=c.get('leadlab',('Consultas nuevas al mes (llamadas, WhatsApp, redes)','New enquiries per month (calls, WhatsApp, social)'))
    VL=c.get('vallab',(f'Valor de un {ne} nuevo (primer año)',f'Value of a new {nn} (first year)'))
    VH=c.get('valhelp',('Lo que deja de media el primer año.','What they spend on average in the first year.'))
    R=[
     dict(k='leads',g='s',mn=10,mx=max(1500,cv['leads']*3),st=10,v=cv['leads'],u='',es=[LL[0],'Cambiadlo por vuestra cifra real.'],en=[LL[1],'Replace with your real figure.']),
     dict(k='lost',g=lostg,mn=0,mx=60,st=1,v=cv['lost'],u='%',es=['% que hoy se queda sin respuesta a tiempo','Llamadas en consulta, mensajes de noche o en fin de semana.'],en=['% left without a timely answer today','Calls during treatments, messages at night or at weekends.']),
     dict(k='rec',g='s',mn=10,mx=80,st=5,v=cv['rec'],u='%',es=['% que el asistente recupera','De los que hoy se pierden.'],en=['% the assistant recovers','Of those lost today.']),
     dict(k='conv',g='s',mn=1,mx=80,st=1,v=cv['conv'],u='%',es=[c.get('convlab',('% que acaba reservando','% who end up booking'))[0],'Cambiadlo por vuestra tasa real.'],en=[c.get('convlab',('% que acaba reservando','% who end up booking'))[1],'Replace with your real rate.']),
     dict(k='val',g='s',mn=20,mx=max(2000,cv['val']*3),st=10,v=cv['val'],u='€',es=[VL[0],VH[0]],en=[VL[1],VH[1]]),
     dict(k='appts',g='s',mn=10,mx=max(1500,cv['appts']*3),st=10,v=cv['appts'],u='',es=[f'{ae.capitalize()}s al mes','Cambiadlo por vuestra cifra real.'],en=[f'{an.capitalize()}s per month','Replace with your real figure.']),
     dict(k='ns',g='d',mn=0,mx=30,st=1,v=cv['ns'],u='%',es=[f'% de {ae}s que no se presentan','Media del sector (ver fuentes).'],en=[f'% of {an}s that don’t show','Industry average (see sources).']),
     dict(k='nsr',g='d',mn=10,mx=60,st=5,v=cv['nsr'],u='%',es=['% que los recordatorios recuperan','Recordatorios con confirmación: 30–50 %.'],en=['% that reminders recover','Reminders with confirmation: 30–50%.']),
     dict(k='aval',g='s',mn=10,mx=max(500,cv['aval']*3),st=5,v=cv['aval'],u='€',es=[f'Valor medio de una {ae}' if ae!='sesión' else 'Valor medio de una sesión','Cambiadlo por vuestra cifra real.'],en=[f'Average value of a {an}','Replace with your real figure.']),
    ]
    if c.get('hire'):
        hh=c['hire']
        R+= [dict(k='puesto',g=hh.get('g','d'),mn=300,mx=4000,st=10,v=hh['cost'],u='€',es=[hh['lab'][0],hh['help'][0]],en=[hh['lab'][1],hh['help'][1]]),
             dict(k='pct',g='s',mn=0,mx=100,st=5,v=hh.get('pct',50),u='%',es=['% de ese trabajo que asume el asistente','La persona puede dedicarse a atender en persona y vender.'],en=['% of that work the assistant takes on','The person can focus on in-person service and sales.'])]
    else:
        R+= [dict(k='hrs',g='s',mn=0,mx=160,st=5,v=cv['hrs'],u='h',es=['Horas al mes de teléfono, WhatsApp y confirmaciones','Tiempo de vuestro equipo en esto.'],en=['Hours per month on phone, WhatsApp and confirmations','Your team’s time spent on this.']),
             dict(k='hcost',g='d',mn=10,mx=30,st=1,v=HC,u='€',es=['Coste por hora de recepción','≈ 1.450 € brutos/mes con Seguridad Social.'],en=['Front-desk cost per hour','≈ €1,450 gross/month with social security.'])]
    R.append(dict(k='cuota',g='s',mn=90,mx=900,st=10,v=cv['cuota'],u='€',es=['Cuota mensual del asistente','Borrador: el precio se acuerda con vosotros.'],en=['Assistant monthly fee','Draft: the price is agreed with you.']))
    D=dict(t=T,days=DAYS,hours=c['hours'],sc=sc,faq=faq,jobs=c.get('jobs',S['jobs']),pan=c.get('pan',S['pan']),kpi=c.get('kpi',S['kpi']),rev=c['rev'],calc=R,hire=bool(c.get('hire')))
    p=c['pal'];f=c['fonts'];rr=c.get('rad',(22,16,99))
    vars_=(f"--bg:{p['bg']};--ink:{p['ink']};--acc:{p['acc']};--acc2:{p.get('acc2',p['acc'])};--soft:{p['soft']};--line:{p['line']};--card:{p.get('card','#fff')};"
           f"--hl:{p.get('hl',p['acc2'] if 'acc2' in p else p['acc'])};--onacc:{p.get('onacc','#fff')};--wa:{p.get('wa','#075e54')};--chatbg:{p.get('chat','#efeae2')};"
           f"--shade:{p.get('shade','rgba(0,0,0,.78)')};--shadow:{p.get('shadow','rgba(0,0,0,.35)')};"
           f"--fd:'{f['d']}',{f.get('dfb','serif')};--ft:'{f['t']}',system-ui,sans-serif;--fm:'{f['m']}',ui-monospace,monospace;--dw:{f.get('dw',700)};--ls:{f.get('ls','-0.02em')};--emst:{f.get('em','normal')};"
           f"--r:{rr[0]}px;--r2:{rr[1]}px;--rp:{rr[2]}px")
    MONO=mono(c)
    star='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'
    pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>'
    clk='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
    chips=(f'<div class="chips"><span class="chip">{star}{c["rating"]} · <span data-t="nrev"></span></span><span class="chip">{pin}{c["addr"]}</span>'
           f'<span class="chip">{clk}<span data-t="offchip"></span></span></div>')
    for l in ('es','en'):
        T[l]['nrev']=(f'{c["reviews"]} reseñas' if l=='es' else f'{c["reviews"]} reviews')
        T[l]['offchip']=(f'{off} h/semana sin atender' if l=='es' else f'{off} h/week unanswered')
    alt=c['name']
    txt=f'<div class="htx"><div class="eb" data-t="eb"></div><h1 data-h="h1"></h1><p class="lead" data-t="lead"></p>{chips}</div>'
    ph=f'<div class="ph"><img src="{photos[0]}" alt="{alt}" fetchpriority="high"></div>'
    lay=c['layout']
    if lay=='bleed': hero=f'<div class="hero">{ph}<div class="wrap">{txt}</div></div>'
    elif lay=='frame': hero=f'<div class="hero"><div class="wrap">{txt}<div class="fr">{ph}<div class="stk">{star.replace("<svg","<svg width=16 height=16")} {c["rating"]} · Google</div></div></div></div>'
    elif lay=='stack': hero=f'<div class="hero"><div class="wrap">{txt}{ph}</div></div>'
    else: hero=f'<div class="hero"><div class="wrap">{txt}{ph}</div></div>'
    phs=''.join(f'<div class="ph"><img src="{x}" alt="{alt}" loading="lazy"></div>' for x in (photos[1:3] if len(photos)>=3 else photos))
    hire=''
    if c.get('hire'):
        hire=('<div class="hire"><b data-t="hireh"></b><p data-t="hirep" style="font-size:14.5px;opacity:.85"></p><div class="vs">'
              '<div class="bx"><small data-t="hirea"></small><strong>'+c['hire']['ashow']+'</strong><small data-t="hireas"></small></div>'
              '<div class="bx"><small data-t="hireb"></small><strong>'+c['hire']['bshow']+'</strong><small data-t="hirebs"></small></div></div></div>')
    og=c['copy']['es']
    html=open('/home/claude/ret/template.html').read()
    rep={'__TITLE__':f"{c['name']} · Asistente 24 h y calculadora de retorno (boceto)",'__OGTITLE__':f"{short} · lo que se pierde fuera de horario",
         '__OGDESC__':c.get('ogdesc','Boceto privado: asistente de WhatsApp 24 h y cuánto dinero recupera, con vuestros datos.'),'__SLUG__':slug,
         '__FONTURL__':fonturl(f),'__VARS__':vars_,'__LAYOUT__':lay,'__MONO__':MONO,'__SHORT__':short,'__HERO__':hero,'__PHOTOS__':phs,'__HIRE__':hire,
         '__EXTRACSS__':c.get('css',''),'__DATA__':json.dumps(D,ensure_ascii=False)}
    for k,v in rep.items(): html=html.replace(k,v)
    os.makedirs(f'{REPO}/{slug}',exist_ok=True)
    open(f'{REPO}/{slug}/index.html','w').write(html)
    return slug

if __name__=='__main__':
    want=sys.argv[1:]
    for c in CLIENTS:
        if not want or c['slug'] in want: print(build(c))
