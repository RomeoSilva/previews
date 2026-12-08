# Textos de cada boceto (ES/EN) y mensajes A/B/C a partir de datos reales de Maps
import json,sys
sys.path.insert(0,'/home/claude/ret')
CFG=json.load(open('/home/claude/ret/a132/cfg.json'))
DN={'es':['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],'en':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']}
def f(x): hh=int(x);mm=int(round((x-hh)*60));return f'{hh}:{mm:02d}'
def halfup(x): return (int(x*2+0.999))/2
NOUN={'dental':('pacientes','patients'),'estetica':('clientas','clients'),'fisio':('pacientes','patients'),'vet':('clientes','clients'),'inmobiliaria':('compradores','buyers')}
BUSY={'dental':('con todo el equipo en gabinete','with the whole team in the surgery'),'estetica':('con el equipo en cabina','with the team in the treatment room'),
      'fisio':('con las manos en un paciente','with your hands on a patient'),'vet':('entre consulta y quirófano','between consultations and surgery'),
      'inmobiliaria':('enseñando un piso','while showing a property')}
SUBL={'dental':('Clínica dental','Dental clinic'),'estetica':('Medicina estética','Aesthetic medicine'),'fisio':('Fisioterapia','Physiotherapy'),
      'vet':('Clínica veterinaria','Veterinary clinic'),'inmobiliaria':('Inmobiliaria','Real estate')}
JOB={'dental':'contesta llamadas y WhatsApp, agenda primeras visitas y confirma cada cita, también fuera de horario',
     'estetica':'contesta las consultas de WhatsApp e Instagram al momento, reserva valoraciones y confirma cada sesión',
     'fisio':'contesta mientras tratáis, mueve sesiones sin llamadas y rellena cada hueco libre',
     'vet':'atiende mientras estáis en consulta, separa lo urgente y recuerda vacunas y revisiones',
     'inmobiliaria':'responde en segundos a los leads de los portales, filtra y agenda visitas'}

def facts(h):
    sat=not h[5];sun=not h[6]
    wk=[d for d in h[:5] if d]
    lunch=None
    for d in h[:5]:
        if len(d)>=2: lunch=(d[0][1],d[1][0]);break
    fri=h[4][-1][1] if h[4] else None
    close=max((d[-1][1] for d in wk),default=20)
    mon_close=h[0][-1][1] if h[0] else close
    openh=sum(b-a for d in h for a,b in d)
    longday=max((sum(b-a for a,b in d) for d in wk),default=0)
    return dict(sat=sat,sun=sun,lunch=lunch,fri=fri,close=close,mon_close=mon_close,off=round(168-openh),longday=longday)

def moment(h):
    # momento fuera de horario + siguiente hueco real
    if not h[5]: md=5;mt='11:20'
    elif not h[6]: md=6;mt='20:40'
    else: md=2;mt='22:50'
    nd=(md+1)%7
    for _ in range(7):
        if h[nd]: break
        nd=(nd+1)%7
    st=h[nd][0][0]
    t1=halfup(st+0.5);t2=halfup(st+2)
    if h[nd][0][1]<t2: t2=halfup(h[nd][-1][0]+0.5) if len(h[nd])>1 else t1+0.5
    tom=(nd==(md+1)%7)
    dl={'es':'mañana' if tom else f'el {DN["es"][nd]}','en':'tomorrow' if tom else f'on {DN["en"][nd]}'}
    return dict(md=md,mt=mt,nd=nd,t1=f(t1),t2=f(t2),dl=dl,mdn={'es':DN['es'][md],'en':DN['en'][md]})

def h1lead(c,F,k):
    S=c['short'];sec=c['sector'];n=NOUN[sec];b=BUSY[sec];city=c['city'];VU='vuestras' if sec=='estetica' else 'vuestros'
    opts=[]
    if F['sat'] and F['sun']: opts.append((f'El fin de semana cerráis. <em>Las dudas de {VU} {n[0]}, no.</em>',f'You close at weekends. <em>Your {n[1]}’ questions don’t.</em>'))
    if F['fri'] and F['fri']<=15.5: opts.append((f'Los viernes cerráis a las {f(F["fri"])}. <em>{city} sigue escribiendo hasta el lunes.</em>',f'On Fridays you close at {f(F["fri"])}. <em>{city} keeps writing until Monday.</em>'))
    if F['lunch'] and F['lunch'][1]-F['lunch'][0]>=1.5: opts.append((f'De {f(F["lunch"][0])} a {f(F["lunch"][1])} no hay nadie al teléfono. <em>Justo cuando más gente escribe.</em>',f'From {f(F["lunch"][0])} to {f(F["lunch"][1])} nobody picks up. <em>Right when most people write.</em>'))
    if F['longday']>=11: opts.append((f'Abrís {round(F["longday"])} horas al día. <em>¿Quién coge el teléfono {b[0]}?</em>',f'You’re open {round(F["longday"])} hours a day. <em>Who picks up the phone {b[1]}?</em>'))
    opts.append((f'Cerráis a las {f(F["close"])}. <em>Las preguntas de {VU} {n[0]}, no.</em>',f'You close at {f(F["close"])}. <em>Your {n[1]}’ questions don’t.</em>'))
    if sec=='inmobiliaria': opts=[('El comprador escribe a cinco agencias. <em>Se queda con la que contesta primero.</em>','Buyers message five agencies. <em>They go with the first one that replies.</em>')]+opts
    if c['domi']: opts=[('Tratáis en casa de cada paciente. <em>¿Quién contesta mientras tanto?</em>','You treat patients in their homes. <em>Who answers in the meantime?</em>')]+opts
    h=opts[k%len(opts)] if not (sec=='inmobiliaria' or c['domi']) else opts[0]
    rv=f'{c["reviews"]} reseñas con un {c["rating"]} en Google'
    rven=f'{c["reviews"]} Google reviews at {c["rating"].replace(",",".")}'
    pn=(f', y reseñas que nombran a {c["P"]}',f', with reviews naming {c["P"]}') if c['P'] else ('','')
    why={'dental':('Con el equipo en gabinete, el teléfono suena y nadie puede cogerlo; por la noche y el fin de semana, nadie contesta el WhatsApp.','With the team in the surgery the phone rings and nobody can pick up; at night and at weekends nobody answers WhatsApp.'),
         'estetica':('Las consultas llegan de noche por WhatsApp e Instagram, cuando la cabina ya está cerrada, y quien no recibe respuesta reserva en otro sitio.','Enquiries arrive at night on WhatsApp and Instagram when the clinic is closed, and anyone left without a reply books elsewhere.'),
         'fisio':('Con las manos en un paciente nadie puede contestar, y cada sesión que se cae sin avisar es un hueco perdido.','With your hands on a patient nobody can answer, and every session dropped without notice is a lost slot.'),
         'vet':('Entre consulta y quirófano, las llamadas se acumulan y las vacunas se recuerdan a mano.','Between consultations and surgery calls pile up and vaccines are reminded by hand.'),
         'inmobiliaria':('En los portales, el comprador escribe a varias agencias y suele quedarse con la primera que responde.','On property portals buyers message several agencies and usually go with the first to reply.')}[sec]
    if c['domi']: why=('Trabajáis en casa de cada paciente: mientras tratáis, nadie coge el teléfono ni el WhatsApp.','You work in patients’ homes: while you treat, nobody answers the phone or WhatsApp.')
    lead_es=f'{rv}{pn[0]}. {why[0]} Este boceto enseña un asistente de WhatsApp que contesta, reserva y confirma a cualquier hora, y cuánto dinero puede devolveros con vuestros propios números.'
    lead_en=f'{rven}{pn[1]}. {why[1]} This draft shows a WhatsApp assistant that answers, books and confirms at any hour, and how much money it could return using your own numbers.'
    where=c['city'] if not c['domi'] else c['city']
    return dict(es=dict(eb=f'Propuesta para {S} · {where}',h1=h[0],lead=lead_es),en=dict(eb=f'Proposal for {S} · {where}',h1=h[1],lead=lead_en))

def scene(c,M,k):
    S=c['short'];sec=c['sector'];A=c['addr'];P=c['P']
    d1,dl,t1,t2,mt=M['mdn'],M['dl'],M['t1'],M['t2'],M['mt']
    cl={'es':f'Hoy {d1["es"]} {S} está cerrado' if M['md']>=5 else f'A esta hora {S} está cerrado','en':f'{S} is closed today ({d1["en"]})' if M['md']>=5 else f'{S} is closed at this hour'}
    who_es=f'con {P} ' if P else ''; who_en=f'with {P} ' if P else ''
    V={'dental':[
      ('Paciente nueva fuera de horario','Pregunta por implantes cuando la clínica está cerrada.','Hola, ¿hacéis primera visita para valorar un implante?',f'¡Hola! Soy el asistente de {S}. Sí: en la primera visita se valora tu caso y te explican opciones y presupuesto, sin compromiso. ¿Te va mejor por la mañana o por la tarde?','Por la mañana',
       'New patient after hours','Asks about implants while the clinic is closed.','Hi, do you do a first visit to assess an implant?',f'Hi! I’m {S}’s assistant. Yes: at the first visit they assess your case and explain options and the quote, no commitment. Mornings or afternoons?','Mornings'),
      ('Ortodoncia invisible a medianoche','Una pareja compara clínicas de noche.','Hola! ¿Cuánto cuesta la ortodoncia invisible?','¡Hola! Depende de cada caso: en una primera visita con escáner te dicen tratamiento, duración y precio exacto. ¿Te busco hueco?','Sí, cuando antes',
       'Clear aligners at midnight','A couple compares clinics late at night.','Hi! How much are clear aligners?','Hi! It depends on each case: at a first visit with a scan they tell you the treatment, length and exact price. Shall I find a slot?','Yes, as soon as possible'),
      ('Diente roto fuera de horario','Clasifica la urgencia y da el primer hueco.','Se me ha roto un trozo de muela y me molesta, ¿me podéis ver?','Siento lo de la muela. Si hay dolor fuerte, hinchazón o fiebre, acude a urgencias. Si es solo molestia, te guardo el primer hueco de urgencia. ¿Te lo reservo?','Sí por favor',
       'Broken tooth after hours','Triages the emergency and offers the first slot.','A piece of my molar broke and it hurts, can you see me?','Sorry about the tooth. If there’s severe pain, swelling or fever, go to A&E. If it’s just discomfort, I’ll hold the first emergency slot. Shall I book it?','Yes please')],
     'estetica':[
      ('Primera valoración de labios','Llega por WhatsApp con la clínica cerrada.','Hola! Quería info de ácido hialurónico en labios','¡Hola! Soy el asistente de '+S+'. Antes de cualquier tratamiento hacemos una valoración médica para ver qué te encaja, sin compromiso. ¿Te va mejor por la mañana o por la tarde?','Por la tarde',
       'First lip assessment','Arrives on WhatsApp while the clinic is closed.','Hi! I’d like info about lip filler','Hi! I’m '+S+'’s assistant. Before any treatment there’s a medical assessment to see what suits you, no commitment. Mornings or afternoons?','Afternoons'),
      ('Láser: ¿cuánto cuesta?','La pregunta más repetida, contestada al momento.','Hola, ¿precio de láser piernas completas?','¡Hola! El precio depende de la zona y del bono, y te lo confirman en una primera sesión de valoración gratuita con prueba de piel. ¿Te la reservo?','Vale, sí',
       'Laser: how much?','The most repeated question, answered instantly.','Hi, price for full-leg laser?','Hi! The price depends on the area and the package; they confirm it at a free first session with a skin test. Shall I book it?','OK, yes'),
      ('Facial antes de una boda','Una clienta con fecha límite escribe de noche.','Me caso en 3 semanas, ¿qué tratamiento facial me recomendáis?','¡Enhorabuena! Lo ideal es una valoración ya, para planificar las sesiones antes de la boda. ¿Te viene bien?','Perfecto',
       'Facial before a wedding','A client with a deadline writes at night.','I’m getting married in 3 weeks, which facial do you recommend?','Congratulations! Ideally an assessment now, to plan the sessions before the wedding. Does that work?','Perfect')],
     'fisio':[
      ('Dolor lumbar el fin de semana','Escribe con dolor cuando el centro está cerrado.','Hola, tengo la espalda bloqueada desde ayer, ¿tenéis hueco?',f'Hola, siento el dolor. Soy el asistente de {S}. Te puedo dar la primera visita {who_es}para valorarlo. Si el dolor baja a la pierna con hormigueo o pérdida de fuerza, acude a urgencias. ¿Te reservo?','Sí',
       'Lower back pain at the weekend','Writes in pain while the centre is closed.','Hi, my back has been locked since yesterday, any slots?',f'Hi, sorry about the pain. I’m {S}’s assistant. I can book your first visit {who_en}to assess it. If the pain runs down your leg with tingling or weakness, go to A&E. Shall I book?','Yes'),
      ('Esguince de un deportista','Quiere volver a entrenar cuanto antes.','Me torcí el tobillo jugando al pádel, ¿cuándo me podéis ver?',f'¡Ánimo! Cuanto antes se trate, mejor. Te doy la primera visita {who_es}para valorar el esguince. ¿Te viene bien?','Sí, perfecto',
       'An athlete’s sprain','Wants to get back to training asap.','I twisted my ankle playing padel, when can you see me?',f'Hang in there! The sooner it’s treated the better. I can book your first visit {who_en}to assess the sprain. Does that work?','Yes, perfect'),
      ('Cervicales de teletrabajo','Llega de noche tras un día de ordenador.','Llevo semanas con el cuello fatal de trabajar con el portátil',f'Entiendo, es muy habitual. En la primera sesión {who_es}valoran la postura y te dan pautas para casa. ¿Te reservo?','Vale',
       'Work-from-home neck','Arrives at night after a day at the laptop.','My neck has been awful for weeks from working on my laptop',f'I understand, it’s very common. At the first session {who_en}they assess your posture and give you exercises for home. Shall I book?','OK')],
     'vet':[
      ('Perro que vomita','Separa lo urgente y avisa al veterinario.','Mi perro ha vomitado dos veces esta tarde, ¿lo podéis ver?','Siento el susto. Si está decaído, vomita sangre o tiene la tripa hinchada, ve a urgencias ya. Si come y está animado, te guardo el primer hueco. ¿Te lo reservo?','Sí, está animado',
       'Dog vomiting','Flags what’s urgent and alerts the vet.','My dog has vomited twice this afternoon, can you see him?','Sorry for the scare. If he’s listless, vomits blood or has a swollen belly, go to the emergency vet now. If he’s eating and lively, I’ll hold the first slot. Shall I book it?','Yes, he’s lively')],
     'inmobiliaria':[
      ('Lead de portal a las 23:00','Contesta antes que las otras agencias.','Hola, me interesa el piso que tenéis publicado, ¿sigue disponible?',f'¡Hola! Sí, sigue disponible. Soy el asistente de {S}. Para enseñártelo, ¿lo buscas para vivir o para invertir, y tienes la hipoteca preaprobada?','Para vivir, sí',
       'Portal lead at 23:00','Replies before the other agencies.','Hi, I’m interested in the flat you listed, is it still available?',f'Hi! Yes, it’s available. I’m {S}’s assistant. To show it to you: is it to live in or to invest, and is your mortgage pre-approved?','To live in, yes')]}
    if c['domi']:
        V['fisio']=[('¿Venís a casa?','Un hijo pide fisio a domicilio para su padre.','Hola, mi padre sale del hospital tras una operación de cadera, ¿venís a casa?',f'Hola, lo siento por tu padre. Sí, el fisio va a domicilio en {c["city"]}. Para la primera visita necesito la dirección y el informe del hospital. ¿Te va bien?','Sí, perfecto',
          'Do you come to the house?','A son asks for home physio for his father.','Hi, my father is leaving hospital after a hip operation, do you come to the house?',f'Hi, sorry about your father. Yes, the physio comes to homes in {c["city"]}. For the first visit I need the address and the hospital report. Does that work?','Yes, perfect')]
    v=V[sec][k%len(V[sec])]
    te,de,u1,b1,u2,tn,dn,u1n,b1n,u2n=v
    loc_es='' if c['domi'] else f' en {A}'; loc_en='' if c['domi'] else f' at {A}'
    es=[['u',mt,u1],['b',mt,b1],['s',cl['es']],['u',mt,u2],['b',mt,f'Tengo {dl["es"]} a las {t1} o a las {t2}{loc_es}. ¿Cuál te reservo?'],['u',mt,t1],['b',mt,f'Hecho: {dl["es"]} a las {t1}. Te mando un recordatorio el día antes.'],['s','Cita en agenda · aviso al equipo al abrir']]
    en=[['u',mt,u1n],['b',mt,b1n],['s',cl['en']],['u',mt,u2n],['b',mt,f'I have {dl["en"]} at {t1} or {t2}{loc_en}. Which one?'],['u',mt,t1],['b',mt,f'Done: {dl["en"]} at {t1}. I’ll send a reminder the day before.'],['s','Booked · team notified at opening']]
    if sec=='inmobiliaria':
        es[4]=['b',mt,f'Perfecto. Puedo enseñártelo {dl["es"]} a las {t1} o a las {t2}. ¿Cuál te viene?'];en[4]=['b',mt,f'Great. I can show it to you {dl["en"]} at {t1} or {t2}. Which suits you?']
        es[-1]=['s','Visita en la agenda del agente · lead filtrado'];en[-1]=['s','Viewing in the agent’s diary · lead qualified']
    return {'es':dict(t=te,d=de,m=es),'en':dict(t=tn,d=dn,m=en)}

def msgs(c,F,M):
    S=c['short'];sec=c['sector'];n=NOUN[sec][0]
    fact=' y el fin de semana cerrado' if F['sat'] and F['sun'] else (f' y los viernes cerráis a las {f(F["fri"])}' if F['fri'] and F['fri']<=15.5 else '')
    A=f'Hola 👋 {c["reviews"]} reseñas en {S}{fact}. ¿{"Cuántas" if sec=="estetica" else "Cuántos"} {n} os escriben fuera de horario y no reciben respuesta hasta el día siguiente?'
    if sec=='inmobiliaria': A=f'Hola 👋 Un comprador de idealista escribe a cinco agencias a las 23:00. ¿Cuántas veces contesta antes otra que {S}?'
    B={'dental':'Hola 👋 Pregunta incómoda: ¿cuántas horas al mes pasa vuestro equipo al teléfono confirmando citas? Os he hecho la cuenta con vuestros números.',
       'estetica':'Hola 👋 Pregunta incómoda: ¿cuántas consultas de WhatsApp e Instagram se quedan sin contestar cada semana? Os he hecho la cuenta con vuestros números.',
       'fisio':'Hola 👋 Pregunta incómoda: ¿cuánto dinero se va cada mes en sesiones que se caen sin avisar? Os he hecho la cuenta con vuestros números.',
       'vet':'Hola 👋 Pregunta incómoda: ¿cuántas horas al mes pasáis al teléfono recordando vacunas? Os he hecho la cuenta con vuestros números.',
       'inmobiliaria':'Hola 👋 Pregunta incómoda: ¿cuántos leads de portales se enfrían porque nadie contesta a tiempo? Os he hecho la cuenta con vuestros números.'}[sec]
    when={5:'un sábado por la mañana',6:'un domingo por la noche',2:'a las 22:50'}[M['md']]
    what={'dental':'una primera visita','estetica':'una valoración','fisio':'una sesión','vet':'cita para su perro','inmobiliaria':'ver un piso'}[sec]
    C=f'Hola 👋 Si alguien os escribe {when} pidiendo {what}, ¿quién le contesta? Os enseño qué vería en {S}.'
    if c['domi']: C=f'Hola 👋 Si una familia os escribe {when} pidiendo fisio a domicilio para su padre, ¿quién le contesta? Os enseño qué vería.'
    return A,B,C,JOB[sec]

def calcv(c):
    n=c['nrev'];sec=c['sector']
    cl=lambda v,a,b:int(max(a,min(b,round(v/10)*10)))
    if sec=='inmobiliaria': return dict(leads=cl(n/2,80,400),appts=cl(n/8,30,120))
    return dict(leads=cl(n/6,40,260),appts=cl(n*0.7,160,1100))

def client(c,k):
    F=facts(c['hours']);M=moment(c['hours'])
    cp=h1lead(c,F,k);s1=scene(c,M,k)
    rev=[[n,{'es':s,'en':s}] for n,_,t in c['revs'] for s in [__import__('auto').snip(t)]] if c['revs'] else []
    d=dict(slug=c['slug'],name=c['name'],short=c['short'],sector=c['sector'],rating=c['rating'],reviews=c['reviews'],
      sub={'es':f'{SUBL[c["sector"]][0]} · {c["city"]}','en':f'{SUBL[c["sector"]][1]} · {c["city"]}'},addr=c['addr'],fulladdr=c['fulladdr'],
      hours=c['hours'],layout=c['layout'],photos=c['photos'],pal=c['pal'],fonts=c['fonts'],rad=tuple(c['rad']),mono=c['mono'],copy=cp,s1=s1,rev=rev,
      calc=calcv(c),subr=('Vuestro punto fuerte es el trato. El asistente no lo sustituye: le quita a vuestro equipo el teléfono y el papeleo para que tenga más tiempo para eso.',
                         'Your strength is how you treat people. The assistant doesn’t replace that: it takes the phone and admin off your team so they have more time for it. (Reviews quoted in the original Spanish.)'))
    if c['P']: d['P']=c['P']
    if c['nohrs']: d['subw']=(f'Horario supuesto (Google no muestra el de {c["short"]}): lunes a viernes 9:00–20:00. Fuera de esas horas, quien escribe o llama no recibe respuesta hasta el día siguiente.',
                              f'Assumed hours (Google doesn’t show {c["short"]}’s): Monday to Friday 9:00–20:00. Outside those hours, anyone who writes or calls gets no answer until the next day.')
    if c['sector']=='inmobiliaria':
        from sectors import SECT
        S=SECT['inmobiliaria']
        own={'es':dict(t='Propietario que quiere vender',d='Capta la valoración aunque estéis enseñando pisos.',m=[['u','21:05','Hola, quiero vender mi piso, ¿cuánto me cobráis y cuánto vale?'],['b','21:05',f'¡Hola! Soy el asistente de {c["short"]}. Para darte una valoración real, un agente lo ve en persona, sin compromiso. ¿Me dices zona y metros aproximados?'],['u','21:07','Zona centro, 85 m², 3 dormitorios'],['b','21:07','Perfecto. ¿Te va bien que el agente pase mañana a las 18:00?'],['u','21:08','Sí'],['s','Captación · visita de valoración en agenda']]),
             'en':dict(t='Owner who wants to sell',d='Captures the valuation even while you show properties.',m=[['u','21:05','Hi, I want to sell my flat, what do you charge and what is it worth?'],['b','21:05',f'Hi! I’m {c["short"]}’s assistant. For a real valuation an agent sees it in person, no commitment. Could you tell me the area and rough size?'],['u','21:07','City centre, 85 m², 3 bedrooms'],['b','21:07','Great. Could the agent come round tomorrow at 18:00?'],['u','21:08','Yes'],['s','Listing lead · valuation visit booked']])}
        d['scs']=[s1,S['s2'],own]
        d['scs']=[s1,{l:dict(t=S['s2'][l]['t'],d=S['s2'][l]['d'],m=[[*m[:-1],m[-1].replace('{S}',c['short']).replace('{P}','el agente' if l=='es' else 'the agent')] if len(m)>2 else [m[0],m[1].replace('{S}',c['short'])] for m in S['s2'][l]['m']]) for l in ('es','en')},own]
        d['jobs']={'es':[['chat','Responde primero a los portales','Contesta en segundos a quien escribe desde idealista o Fotocasa, filtra (presupuesto, zona, hipoteca) y propone visita.'],['cal','Agenda de visitas','Cuadra visitas con la agenda de cada agente, confirma el mismo día y recoloca las que se caen.'],['star','Captación de propietarios','Recoge zona, metros y contacto de quien quiere vender y agenda la valoración.']],
                   'en':[['chat','First to reply on portals','Replies in seconds to anyone writing from idealista or Fotocasa, qualifies them (budget, area, mortgage) and offers a viewing.'],['cal','Viewing diary','Fits viewings into each agent’s diary, confirms on the day and rebooks dropped ones.'],['star','Owner listings','Collects area, size and contact from owners who want to sell and books the valuation.']]}
        d['pan']={'es':[['09:12','Lead idealista · 3 dorm.','Filtrado: hipoteca preaprobada','nw','Nuevo'],['13:00','Visita · Sergio','Movida a mañana 19:00','mv','Reprogramada'],['17:00','Visita · Lucía','Confirmada esta mañana','ok','Confirmada'],['18:00','Valoración · propietario','Captado anoche a las 21:05','rc','Captación']],
                  'en':[['09:12','idealista lead · 3-bed','Qualified: mortgage pre-approved','nw','New'],['13:00','Viewing · Sergio','Moved to tomorrow 19:00','mv','Rescheduled'],['17:00','Viewing · Lucía','Confirmed this morning','ok','Confirmed'],['18:00','Valuation · owner','Captured last night at 21:05','rc','Listing']]}
        d['kpi']={'es':[['41 s','tiempo medio de respuesta a portales'],['12','visitas agendadas esta semana'],['2','propietarios captados']],'en':[['41 s','average reply time to portals'],['12','viewings booked this week'],['2','owners captured']]}
    return d,msgs(c,F,M),F
