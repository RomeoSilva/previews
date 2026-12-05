#!/usr/bin/env python3
"""Genera bocetos de automatización (Nokoko) en <slug>/index.html.
Uso: python3 tools/mkauto.py [slug ...]
"""
import json, os, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL = open(os.path.join(ROOT, 'tools/auto/template.html'), encoding='utf-8').read()

def E(es, en): return {'es': es, 'en': en}

CFG = {}

# ---------------------------------------------------------------- NM Climatización
CFG['nm-climatizacion'] = dict(
  name='NM Climatización', initial='NM', brand='#0071b9', accent='#5ec8f2',
  desc='Boceto de Nokoko: presupuestos de aerotermia por WhatsApp en 5 minutos para NM Climatización.',
  title=E('Presupuestos de aerotermia en 5 minutos, por WhatsApp.', 'Heat-pump quotes in 5 minutes, on WhatsApp.'),
  sub=E('El cliente escribe, el asistente de NM le pide solo los datos que hacen falta, calcula el equipo Daikin Altherma y le manda el presupuesto orientativo. Vuestro técnico solo revisa y va a la visita.',
        'The customer writes in, NM\'s assistant asks only for the data it needs, sizes the Daikin Altherma unit and sends a ballpark quote. Your technician just checks it and goes to the visit.'),
  stats=[dict(v=E('≈70 h/mes','≈70 h/mo'), l=E('de oficina técnica liberadas','of estimating time freed')),
         dict(v=E('≈1.500 €/mes','≈€1,500/mo'), l=E('en tiempo de presupuestos','in quoting time')),
         dict(v=E('24/7','24/7'), l=E('respuesta en minutos, también de noche','replies in minutes, even at night'))],
  panel=E('Panel de presupuestos · NM Climatización','Quotes dashboard · NM Climatización'),
  doct=E('Presupuesto generado','Generated quote'),
  kpis=[dict(v=7, l=E('Presupuestos enviados hoy','Quotes sent today')),
        dict(v=E('4 min','4 min'), l=E('Respuesta media','Avg. response')),
        dict(v=3, l=E('Visitas agendadas hoy','Visits booked today'))],
  docs={'q': dict(h=E('Presupuesto orientativo NM-2412','Ballpark quote NM-2412'), h2=E('Aerotermia','Heat pump'), rows=[
      dict(a=E('Daikin Altherma 3 H HT 11 kW (alta temp.)','Daikin Altherma 3 H HT 11 kW (high temp.)'), b='9.850 €'),
      dict(a=E('Depósito ACS 180 L','180 L hot-water tank'), b=E('incluido','included')),
      dict(a=E('Instalación y puesta en marcha','Installation & commissioning'), b='2.400 €'),
      dict(a=E('Retirada caldera de gasoil','Oil boiler removal'), b='350 €'),
      dict(a=E('Total aprox. (+ IVA)','Approx. total (+ VAT)'), b='12.600 €', t=1),
      dict(a=E('Ahorro estimado vs. gasoil','Estimated saving vs. oil'), b=E('≈1.300 €/año','≈€1,300/yr'))],
      n=E('Precios de ejemplo. Se calcularía con vuestra tarifa real y lo valida un técnico en la visita.','Sample prices. It would use your real price list and a technician validates it on site.'))},
  chat=[
    dict(f='c', tm='21:14', t=E('Hola, quiero cambiar mi caldera de gasoil por aerotermia. ¿Cuánto costaría más o menos?','Hi, I want to replace my oil boiler with a heat pump. Roughly how much would it cost?'), feed=dict(i='✉', t=E('Nuevo contacto · aerotermia','New lead · heat pump'), s=E('21:14 · fuera de horario','21:14 · after hours'))),
    dict(f='b', tm='21:14', t=E('¡Hola! Soy el asistente de NM Climatización 👋 Te preparo un presupuesto orientativo ahora mismo. ¿Es casa o piso, y cuántos m² tiene?','Hi! I\'m NM Climatización\'s assistant 👋 I\'ll put together a ballpark quote right now. Is it a house or a flat, and how many m²?')),
    dict(f='c', tm='21:15', t=E('Casa en Alhaurín, unos 140 m², dos plantas','House in Alhaurín, about 140 m², two floors')),
    dict(f='b', tm='21:15', t=E('¿La calefacción es con radiadores o suelo radiante? ¿Y cuántas personas vivís (para el agua caliente)?','Is the heating radiators or underfloor? And how many people live there (for hot water)?')),
    dict(f='c', tm='21:16', t=E('Radiadores. Somos 4','Radiators. There are 4 of us'), feed=dict(i='✓', t=E('Datos completos','Data complete'), s=E('140 m² · radiadores · 4 personas','140 m² · radiators · 4 people'))),
    dict(f='b', tm='21:16', t=E('Perfecto. Si tienes a mano una foto de la caldera o de la última factura de gasoil, afino más el cálculo.','Great. If you have a photo of the boiler or your last oil bill, I can fine-tune the numbers.')),
    dict(f='c', tm='21:17', photo='foto_caldera.jpg', t=''),
    dict(f='b', tm='21:17', t=E('Hecho ✅ Te encaja una Daikin Altherma de alta temperatura, que funciona con tus mismos radiadores:','Done ✅ A high-temperature Daikin Altherma fits, and it works with your existing radiators:'), card='q', feed=dict(i='€', t=E('Presupuesto NM-2412 enviado','Quote NM-2412 sent'), s=E('12.600 € + IVA · 3 min desde el primer mensaje','€12,600 + VAT · 3 min after first message')), k=[[0,1]]),
    dict(f='b', tm='21:18', t=E('Para cerrarlo, un técnico de NM tiene que verlo en casa (gratis). ¿Te viene bien el jueves a las 10:00 o el viernes a las 17:00?','To finalise it, an NM technician needs to see the house (free). Does Thursday at 10:00 or Friday at 17:00 suit you?')),
    dict(f='c', tm='21:18', t=E('El jueves a las 10','Thursday at 10')),
    dict(f='b', tm='21:18', t=E('Agendado ✅ Jueves a las 10:00 te visita Javier. Te llega un recordatorio el día antes.','Booked ✅ Javier will visit on Thursday at 10:00. You\'ll get a reminder the day before.'), feed=dict(i='📅', t=E('Visita agendada · jue 10:00','Visit booked · Thu 10:00'), s=E('Técnico: Javier · Alhaurín de la Torre','Technician: Javier · Alhaurín de la Torre')), k=[[2,1]]),
    dict(f='sep', w=900, t=E('Seguimiento automático','Automatic follow-up'), feed=dict(i='↻', t=E('Seguimiento programado','Follow-up scheduled'), s=E('Si no cierra: recordatorio a los 3 y 7 días','If not closed: reminder at day 3 and 7'))),
  ],
  steps=[dict(h=E('El cliente escribe cuando quiere','Customers write whenever they want'), p=E('Por WhatsApp o desde la web. El asistente contesta al momento, también fines de semana, y solo pregunta lo necesario: m², tipo de calefacción, personas, una foto.','On WhatsApp or the website. The assistant replies instantly, weekends too, and only asks what matters: m², heating type, people, one photo.')),
         dict(h=E('Calcula con vuestra tarifa','It prices with your rates'), p=E('Elige el equipo Daikin según vuestros criterios, aplica vuestros precios y manda el presupuesto con vuestro logo. Lo que no encaje se lo pasa a la oficina técnica.','It picks the Daikin unit using your criteria, applies your prices and sends the quote with your logo. Anything unusual goes to your technical office.')),
         dict(h=E('Agenda la visita y hace el seguimiento','Books the visit and follows up'), p=E('Reserva la visita en el calendario del técnico, recuerda la cita y vuelve a escribir si el cliente no responde. Todo queda en el panel.','Books the visit in the technician\'s calendar, sends reminders and writes again if the customer goes quiet. Everything lands on the dashboard.'))],
  savebig=E('≈70 h/mes','≈70 h/mo'),
  savetxt=E('Calculado con ~60 solicitudes de presupuesto al mes y ~1,5 h de oficina por cada una, automatizando 8 de cada 10.','Based on ~60 quote requests a month and ~1.5 office hours each, automating 8 out of 10.'),
  save=[dict(l=E('Horas de presupuestos que deja de hacer la oficina','Quoting hours your office stops doing'), v=E('≈70 h/mes','≈70 h/mo')),
        dict(l=E('Coste de ese tiempo (≈22 €/h)','Cost of that time (≈€22/h)'), v=E('≈1.500 €/mes','≈€1,500/mo')),
        dict(l=E('Tiempo de respuesta al cliente','Response time'), v=E('de días a minutos','from days to minutes')),
        dict(l=E('Clientes que escriben fuera de horario','After-hours enquiries'), v=E('atendidos, no perdidos','answered, not lost'))],
  wa=E('Hola Romeo, he visto el boceto de presupuestos de aerotermia para NM Climatización. Me gustaría verlo con nuestros datos.','Hi Romeo, I saw the heat-pump quote mock-up for NM Climatización. I\'d like to see it with our data.'),
)

# ---------------------------------------------------------------- Hierros Manzano
CFG['hierros-manzano'] = dict(
  name='Hierros Manzano', initial='HM', brand='#1d2d63', accent='#d6332f',
  desc='Boceto de Nokoko: presupuestos y pedidos por WhatsApp para Hierros Manzano.',
  title=E('Presupuestos y pedidos por WhatsApp, sin coger el teléfono.','Quotes and orders on WhatsApp, without picking up the phone.'),
  sub=E('El cliente pide por WhatsApp; el asistente saca el precio de vuestra tarifa, manda el presupuesto y, si lo acepta, deja preparado el pedido, el porte con grúa y la factura. En Alhaurín y en Vélez.',
        'Customers order on WhatsApp; the assistant prices it from your list, sends the quote and, if accepted, prepares the order, the crane delivery and the invoice. In Alhaurín and in Vélez.'),
  stats=[dict(v=E('≈80 h/mes','≈80 h/mo'), l=E('de teléfono, WhatsApp y presupuestos','of phone, WhatsApp and quoting')),
         dict(v=E('≈1.600 €/mes','≈€1,600/mo'), l=E('lo que cuesta media jornada de oficina','about a half-time office role')),
         dict(v=E('2 sedes','2 sites'), l=E('un mismo asistente para Alhaurín y Vélez','one assistant for Alhaurín and Vélez'))],
  panel=E('Panel de pedidos · Hierros Manzano','Orders dashboard · Hierros Manzano'),
  doct=E('Último documento','Latest document'),
  kpis=[dict(v=14, l=E('Presupuestos hoy','Quotes today')),
        dict(v=6, l=E('Pedidos cerrados','Orders closed')),
        dict(v=3, l=E('Portes con grúa mañana','Crane deliveries tomorrow'))],
  docs={'q': dict(h=E('Presupuesto HM-0917','Quote HM-0917'), h2=E('Vallado','Fencing'), rows=[
      dict(a=E('Malla simple torsión 1,5 m · 4 rollos de 25 m','Chain-link mesh 1.5 m · 4 rolls of 25 m'), b='152,00 €'),
      dict(a=E('Postes intermedios 48 mm × 1,5 m · 29 ud','Line posts 48 mm × 1.5 m · 29 pcs'), b='275,50 €'),
      dict(a=E('Postes de esquina con tornapuntas · 4 ud','Corner posts with braces · 4 pcs'), b='88,00 €'),
      dict(a=E('Alambre tensor, tensores y grapas','Tension wire, tensioners and clips'), b='24,00 €'),
      dict(a=E('Porte a Cártama con camión grúa','Crane-truck delivery to Cártama'), b='45,00 €'),
      dict(a=E('Total (+ IVA)','Total (+ VAT)'), b='584,50 €', t=1)],
      n=E('Precios de ejemplo. Saldrían de vuestra tarifa y stock reales.','Sample prices. They would come from your real price list and stock.')),
    'f': dict(h=E('Factura FA-2291','Invoice FA-2291'), h2=E('Enviada','Sent'), rows=[
      dict(a=E('Cliente','Customer'), b='Construcciones Ruiz S.L.'),
      dict(a=E('Pedido','Order'), b='HM-0917'),
      dict(a=E('Entrega','Delivery'), b=E('mañana 9–13 h · Cártama','tomorrow 9am–1pm · Cártama')),
      dict(a=E('Total con IVA','Total incl. VAT'), b='707,25 €', t=1)],
      n=E('Pasada automáticamente a contabilidad.','Passed to accounting automatically.'))},
  chat=[
    dict(f='c', tm='7:52', t=E('Buenas, necesito malla de simple torsión para cerrar una parcela. Unos 85 metros, 1,5 de alto. ¿Precio?','Hi, I need chain-link mesh to fence a plot. About 85 metres, 1.5 high. Price?'), feed=dict(i='✉', t=E('Consulta nueva · vallado','New enquiry · fencing'), s=E('7:52 · antes de abrir','7:52 · before opening'))),
    dict(f='b', tm='7:52', t=E('¡Buenas! Soy el asistente de Hierros Manzano. Para 85 m a 1,5 m: ¿cuántas esquinas tiene la parcela? ¿Lo recoges o te lo llevamos?','Morning! I\'m Hierros Manzano\'s assistant. For 85 m at 1.5 m: how many corners does the plot have? Collecting or shall we deliver?')),
    dict(f='c', tm='7:53', t=E('4 esquinas. Llevadlo a Cártama','4 corners. Deliver to Cártama')),
    dict(f='b', tm='7:53', t=E('Aquí lo tienes, con todo lo necesario para montarlo:','Here you go, with everything you need to put it up:'), card='q', feed=dict(i='€', t=E('Presupuesto HM-0917 enviado','Quote HM-0917 sent'), s=E('584,50 € + IVA · en 1 minuto','€584.50 + VAT · in 1 minute')), k=[[0,1]]),
    dict(f='b', tm='7:53', t=E('Entrega en 24–48 h con camión grúa. ¿Te lo confirmo?','Delivery in 24–48 h by crane truck. Shall I confirm it?')),
    dict(f='c', tm='7:58', t=E('Sí, venga. Factura a nombre de Construcciones Ruiz','Yes, go ahead. Invoice to Construcciones Ruiz'), feed=dict(i='✓', t=E('Pedido aceptado → almacén Alhaurín','Order accepted → Alhaurín warehouse'), s=E('Preparación asignada','Picking assigned')), k=[[1,1]]),
    dict(f='b', tm='7:58', t=E('Pedido confirmado ✅ Te llega mañana entre 9 y 13 h. ¿Me pasas el CIF para la factura?','Order confirmed ✅ It arrives tomorrow between 9am and 1pm. Can you send me the tax ID for the invoice?'), feed=dict(i='🚚', t=E('Porte con grúa · mañana 9–13 h','Crane delivery · tomorrow 9am–1pm'), s='Cártama'), k=[[2,1]]),
    dict(f='c', tm='7:59', t='B12345678'),
    dict(f='b', tm='7:59', t=E('Listo. Te he enviado la factura FA-2291 a tu correo 📄 ¡Gracias!','Done. Invoice FA-2291 is in your inbox 📄 Thanks!'), doc='f', feed=dict(i='📄', t=E('Factura FA-2291 → contabilidad','Invoice FA-2291 → accounting'), s=E('707,25 € con IVA','€707.25 incl. VAT'))),
  ],
  steps=[dict(h=E('Pide como siempre, por WhatsApp','They ask as usual, on WhatsApp'), p=E('El mismo número de Alhaurín o de Vélez. El asistente entiende medidas, fotos y notas de voz, y pregunta lo que falte (altura, esquinas, porte).','Same Alhaurín or Vélez number. The assistant understands measurements, photos and voice notes, and asks for what\'s missing (height, corners, delivery).')),
         dict(h=E('Precio de vuestra tarifa, al momento','Your price list, instantly'), p=E('Calcula rollos, postes y accesorios, aplica vuestros precios y descuentos de cliente y manda el presupuesto en PDF. Lo raro o grande os lo pasa a vosotros.','It works out rolls, posts and fittings, applies your prices and customer discounts and sends a PDF quote. Anything odd or large is passed to you.')),
         dict(h=E('Pedido, porte y factura solos','Order, delivery and invoice handled'), p=E('Si lo acepta, crea el pedido para el almacén, reserva el porte con grúa, emite la factura y la pasa a contabilidad.','If accepted, it creates the warehouse order, books the crane delivery, issues the invoice and passes it to accounting.'))],
  savebig=E('≈80 h/mes','≈80 h/mo'),
  savetxt=E('Calculado con ~20 consultas al día entre las dos sedes y ~10 minutos de media por consulta (atender, calcular, mandar y facturar).','Based on ~20 enquiries a day across both sites and ~10 minutes each (answer, price, send and invoice).'),
  save=[dict(l=E('Horas de teléfono, WhatsApp y presupuestos','Phone, WhatsApp and quoting hours'), v=E('≈80 h/mes','≈80 h/mo')),
        dict(l=E('Equivale a','Equivalent to'), v=E('media jornada de oficina','a half-time office role')),
        dict(l=E('Coste de ese tiempo (≈20 €/h)','Cost of that time (≈€20/h)'), v=E('≈1.600 €/mes','≈€1,600/mo')),
        dict(l=E('Presupuestos que antes se quedaban sin contestar','Quotes that used to go unanswered'), v=E('respondidos en 1 min','answered in 1 min'))],
  wa=E('Hola Romeo, he visto el boceto de presupuestos y pedidos por WhatsApp para Hierros Manzano. Me interesa verlo con nuestra tarifa.','Hi Romeo, I saw the WhatsApp quotes & orders mock-up for Hierros Manzano. I\'d like to see it with our price list.'),
)

# ---------------------------------------------------------------- PURÄ
CFG['pura-medicina-estetica'] = dict(
  name='PURÄ Medicina Estética', initial='P', brand='#7a2340', accent='#b59a78',
  desc='Boceto de Nokoko: recepción por WhatsApp 24/7 para PURÄ Medicina Estética.',
  title=E('Una recepción por WhatsApp que no duerme: informa, reserva y recuerda.','A WhatsApp front desk that never sleeps: informs, books and reminds.'),
  sub=E('Responde al momento en español e inglés, explica cada tratamiento con vuestra información, reserva la primera consulta gratuita en la agenda y envía recordatorios y revisiones. Las dudas médicas, siempre a la doctora.',
        'It replies instantly in Spanish and English, explains each treatment with your own information, books the free first consultation and sends reminders and check-ups. Medical questions always go to the doctor.'),
  stats=[dict(v=E('≈60 h/mes','≈60 h/mo'), l=E('de WhatsApp y teléfono en recepción','of front-desk WhatsApp and calls')),
         dict(v=E('≈1.000 €/mes','≈€1,000/mo'), l=E('en tiempo de recepción','in front-desk time')),
         dict(v=E('Fuera de horario','After hours'), l=E('las consultas de la noche ya salen con cita','night-time enquiries end up booked'))],
  panel=E('Agenda y conversaciones · PURÄ','Calendar & conversations · PURÄ'),
  doct=E('Cita creada','Booking created'),
  kpis=[dict(v=38, l=E('Conversaciones hoy','Conversations today')),
        dict(v=9, l=E('Citas reservadas','Bookings made')),
        dict(v=12, l=E('Atendidas fuera de horario','Handled after hours'))],
  docs={'c': dict(h=E('Cita confirmada','Booking confirmed'), h2=E('Jue 18:00','Thu 18:00'), rows=[
      dict(a=E('Paciente','Patient'), b='Laura Martín'),
      dict(a=E('Motivo','Reason'), b=E('Consulta gratuita · labios','Free consultation · lips')),
      dict(a=E('Primera vez','First time'), b=E('Sí','Yes')),
      dict(a=E('Recordatorio','Reminder'), b=E('miércoles 10:00','Wednesday 10:00')),
      dict(a=E('Estado','Status'), b=E('Confirmada ✅','Confirmed ✅'), t=1)],
      n=E('Datos de ejemplo. Se conectaría con vuestra agenda actual.','Sample data. It would connect to your current calendar.'))},
  chat=[
    dict(f='c', tm='23:47', t=E('¡Hola! Me interesa el relleno de labios. ¿Cuánto cuesta y tenéis hueco esta semana?','Hi! I\'m interested in lip filler. How much is it and do you have anything this week?'), feed=dict(i='✉', t=E('Nuevo mensaje · relleno de labios','New message · lip filler'), s=E('23:47 · fuera de horario','23:47 · after hours')), k=[[0,1],[2,1]]),
    dict(f='b', tm='23:47', t=E('¡Hola! Soy el asistente de PURÄ ✨ El relleno de labios con ácido hialurónico se hace en una sesión de unos 30 minutos y buscamos siempre un resultado natural. El precio depende de lo que necesites, por eso la primera consulta con la doctora es gratuita y sales con el presupuesto exacto.','Hi! I\'m PURÄ\'s assistant ✨ Hyaluronic lip filler takes one session of about 30 minutes and we always aim for a natural result. The price depends on what you need, so the first consultation with the doctor is free and you leave with the exact quote.'), feed=dict(i='i', t=E('Información enviada','Information sent'), s=E('Con vuestros textos de tratamiento','Using your treatment texts'))),
    dict(f='c', tm='23:48', t=E('Vale, ¿cuándo podría ir?','OK, when could I come?')),
    dict(f='b', tm='23:48', t=E('Tengo estos huecos para la consulta gratuita:\n· Jueves 11:30\n· Jueves 18:00\n· Viernes 12:15\n¿Cuál te va mejor?','These slots are free for the consultation:\n· Thursday 11:30\n· Thursday 18:00\n· Friday 12:15\nWhich suits you best?')),
    dict(f='c', tm='23:49', t=E('Jueves a las 18','Thursday at 18')),
    dict(f='b', tm='23:49', t=E('¿Me dices tu nombre completo y si te has hecho antes algún relleno?','Could you tell me your full name and whether you\'ve had filler before?')),
    dict(f='c', tm='23:50', t=E('Laura Martín. No, sería la primera vez','Laura Martín. No, it would be my first time')),
    dict(f='b', tm='23:50', t=E('Reservado ✅ Jueves a las 18:00 en Av. de Andalucía 13, 1ºH. Te escribo el miércoles para recordártelo. ¡Te esperamos, Laura!','Booked ✅ Thursday at 18:00 at Av. de Andalucía 13, 1ºH. I\'ll message you on Wednesday as a reminder. See you then, Laura!'), card='c', feed=dict(i='📅', t=E('Cita reservada · jue 18:00','Booking made · Thu 18:00'), s=E('Ficha nueva: Laura Martín · 1ª vez','New file: Laura Martín · 1st time')), k=[[1,1]]),
    dict(f='sep', w=1000, t=E('Miércoles','Wednesday')),
    dict(f='b', tm='10:00', t=E('Hola Laura 😊 Te recuerdo tu consulta mañana a las 18:00 en PURÄ. Responde 1 para confirmar o 2 si necesitas cambiarla.','Hi Laura 😊 A reminder of your consultation tomorrow at 18:00 at PURÄ. Reply 1 to confirm or 2 if you need to change it.')),
    dict(f='c', tm='10:12', t='1', feed=dict(i='✓', t=E('Recordatorio · confirmada','Reminder · confirmed'), s=E('Un hueco menos que se pierde','One less no-show'))),
  ],
  steps=[dict(h=E('Contesta al momento, en su idioma','Replies instantly, in their language'), p=E('Con vuestros textos de cada tratamiento. Español, inglés y los idiomas que queráis. Lo médico o delicado lo pasa a la doctora o a recepción.','Using your own treatment texts. Spanish, English and any language you want. Anything medical or sensitive goes to the doctor or front desk.')),
         dict(h=E('Reserva en vuestra agenda','Books into your calendar'), p=E('Ofrece solo huecos reales, crea la ficha del paciente y marca si es primera vez, para que la doctora llegue preparada.','It offers only real slots, creates the patient file and flags first visits so the doctor arrives prepared.')),
         dict(h=E('Recuerda, revisa y fideliza','Reminds, follows up, retains'), p=E('Recordatorio antes de la cita, mensaje de cuidados después y aviso cuando toca la revisión o repetir el tratamiento.','Reminder before the visit, aftercare message afterwards and a nudge when the check-up or next session is due.'))],
  savebig=E('≈60 h/mes','≈60 h/mo'),
  savetxt=E('Calculado con ~30 conversaciones al día y ~5 minutos por conversación, más las llamadas de confirmación de cita.','Based on ~30 conversations a day at ~5 minutes each, plus appointment-confirmation calls.'),
  save=[dict(l=E('Horas de WhatsApp y teléfono en recepción','Front-desk WhatsApp and phone hours'), v=E('≈60 h/mes','≈60 h/mo')),
        dict(l=E('Coste de ese tiempo','Cost of that time'), v=E('≈1.000 €/mes','≈€1,000/mo')),
        dict(l=E('Mensajes de noche y fin de semana','Night and weekend messages'), v=E('con cita, no en visto','booked, not left on read')),
        dict(l=E('Citas que no se presentan','No-shows'), v=E('menos, con recordatorio','fewer, with reminders'))],
  wa=E('Hola Romeo, he visto el boceto de recepción por WhatsApp para PURÄ. Me gustaría verlo con nuestra agenda.','Hi Romeo, I saw the WhatsApp front-desk mock-up for PURÄ. I\'d like to see it with our calendar.'),
)

# ---------------------------------------------------------------- Lumon
CFG['lumon-espana'] = dict(
  name='Lumon España', initial='L', brand='#0b2a6f', accent='#3a7bd5',
  desc='Boceto de Nokoko: estado del pedido e incidencias por WhatsApp para Lumon España.',
  title=E('«¿Cuándo vienen a montarme la terraza?», respondido solo, 24 h y sin llamadas.','"When are you coming to fit my terrace?", answered automatically, 24/7, no calls.'),
  sub=E('Cada cliente consulta el estado de su pedido y abre incidencias con fotos por WhatsApp. El asistente las clasifica, reserva el montaje o la visita del técnico y avisa al cliente en cada paso.',
        'Every customer checks their order status and opens issues with photos on WhatsApp. The assistant triages them, books the installation or the technician visit and updates the customer at every step.'),
  stats=[dict(v=E('≈100 h/mes','≈100 h/mo'), l=E('de llamadas de «¿cómo va lo mío?»','of "how is my order going?" calls')),
         dict(v=E('≈2.000 €/mes','≈€2,000/mo'), l=E('en tiempo de call center','in call-centre time')),
         dict(v=E('Menos reclamaciones','Fewer complaints'), l=E('el cliente sabe siempre en qué punto está','customers always know where they stand'))],
  panel=E('Pedidos e incidencias · Lumon España','Orders & issues · Lumon Spain'),
  doct=E('Ficha generada','Generated record'),
  kpis=[dict(v=214, l=E('Consultas resueltas sin llamada','Queries solved without a call')),
        dict(v=9, l=E('Incidencias abiertas hoy','Issues opened today')),
        dict(v=E('40 s','40 s'), l=E('Respuesta media','Avg. response'))],
  docs={'p': dict(h=E('Pedido LM-48213','Order LM-48213'), h2='Carmen R.', rows=[
      dict(a=E('Producto','Product'), b=E('Cortinas de cristal · terraza 6,2 m','Glass curtains · 6.2 m terrace')),
      dict(a=E('Medición','Survey'), b=E('✔ 28/10','✔ 28/10')),
      dict(a=E('Fabricación','Manufacturing'), b=E('✔ terminada 2/12','✔ finished 2/12')),
      dict(a=E('Montaje','Installation'), b=E('pendiente de fecha','date pending'), t=1)],
      n=E('Datos de ejemplo. Se leería de vuestro sistema de pedidos.','Sample data. It would read from your order system.')),
    'i': dict(h=E('Incidencia INC-7731','Issue INC-7731'), h2=E('Con foto','With photo'), rows=[
      dict(a=E('Tipo','Type'), b=E('Ajuste de hoja (no rotura)','Panel adjustment (not breakage)')),
      dict(a=E('Prioridad','Priority'), b=E('Media','Medium')),
      dict(a=E('Asignada a','Assigned to'), b=E('Equipo Málaga · mar 15','Málaga team · Tue 15')),
      dict(a=E('Visitas extra ahorradas','Extra visits saved'), b='1', t=1)])},
  chat=[
    dict(f='c', tm='20:31', t=E('Hola, firmé el cerramiento hace 5 semanas y nadie me dice cuándo viene el montaje.','Hi, I signed for the glazing 5 weeks ago and nobody tells me when the installation is.'), feed=dict(i='✉', t=E('Consulta de estado de pedido','Order status query'), s=E('20:31 · fuera de horario','20:31 · after hours'))),
    dict(f='b', tm='20:31', t=E('Hola, soy el asistente de Lumon. Lo miro ahora mismo. ¿Firmaste con este mismo número de teléfono?','Hi, I\'m Lumon\'s assistant. I\'ll check right now. Did you sign up with this same phone number?')),
    dict(f='c', tm='20:32', t=E('Sí, este mismo','Yes, this one')),
    dict(f='b', tm='20:32', t=E('Te encuentro, Carmen ✅ Así va tu pedido:','Found you, Carmen ✅ Here\'s your order:'), card='p', feed=dict(i='🔎', t=E('Pedido LM-48213 localizado','Order LM-48213 found'), s=E('Fabricado · montaje sin fecha','Manufactured · no install date')), k=[[0,1]]),
    dict(f='b', tm='20:32', t=E('Tu cerramiento ya está fabricado. Tengo hueco de montaje el martes 15 por la mañana o el jueves 17 por la tarde. ¿Cuál prefieres?','Your glazing is already made. I have installation slots on Tuesday 15th morning or Thursday 17th afternoon. Which do you prefer?')),
    dict(f='c', tm='20:33', t=E('Martes por la mañana','Tuesday morning')),
    dict(f='b', tm='20:33', t=E('Montaje reservado ✅ Martes 15, de 8:00 a 14:00, equipo de Málaga. Te aviso cuando salgan hacia tu casa.','Installation booked ✅ Tuesday 15th, 8:00–14:00, Málaga team. I\'ll let you know when they set off.'), feed=dict(i='📅', t=E('Montaje agendado · mar 15, 8–14 h','Installation booked · Tue 15, 8am–2pm'), s=E('Equipo Málaga · aviso de salida programado','Málaga team · departure alert scheduled'))),
    dict(f='c', tm='20:35', photo='hoja_terraza.jpg', t=E('Otra cosa: en la otra terraza una hoja no cierra bien 😕','One more thing: on the other terrace one panel doesn\'t close properly 😕')),
    dict(f='b', tm='20:35', t=E('Gracias por la foto. Lo abro como incidencia de ajuste y se lo paso al mismo equipo para el martes, así no tienes que esperar otra visita.','Thanks for the photo. I\'ve logged it as an adjustment issue and passed it to the same team for Tuesday, so you don\'t need another visit.'), card='i', feed=dict(i='⚠', t=E('Incidencia INC-7731 con foto','Issue INC-7731 with photo'), s=E('Clasificada: ajuste · misma visita','Triaged: adjustment · same visit')), k=[[1,1]]),
    dict(f='c', tm='20:36', t=E('Genial, muchas gracias 🙏','Great, thank you so much 🙏'), k=[[0,1]]),
  ],
  steps=[dict(h=E('El cliente pregunta por WhatsApp','Customers ask on WhatsApp'), p=E('A cualquier hora. El asistente le reconoce por su teléfono y le cuenta en qué punto está su pedido: medición, fabricación, montaje.','Any time. The assistant recognises them by phone number and tells them where their order is: survey, manufacturing, installation.')),
         dict(h=E('Agenda montajes e incidencias','Books installs and issues'), p=E('Ofrece huecos reales del equipo de su zona, recoge fotos de incidencias, las clasifica (ajuste, rotura, garantía) y las asigna.','Offers real slots for the local team, collects photos of issues, triages them (adjustment, breakage, warranty) and assigns them.')),
         dict(h=E('Avisa en cada paso','Updates at every step'), p=E('«Ya está fabricado», «salimos hacia tu casa», «montaje terminado». Lo delicado pasa a una persona de atención al cliente con todo el historial.','"It\'s made", "we\'re on our way", "installation done". Anything sensitive goes to a customer-service person with the full history.'))],
  savebig=E('≈100 h/mes','≈100 h/mo'),
  savetxt=E('Calculado con ~1.500 consultas de estado e incidencias al mes y ~4 minutos por llamada, resolviendo solas 7 de cada 10.','Based on ~1,500 status and issue queries a month at ~4 minutes per call, with 7 out of 10 solved automatically.'),
  save=[dict(l=E('Horas de llamadas de estado e incidencias','Status and issue call hours'), v=E('≈100 h/mes','≈100 h/mo')),
        dict(l=E('Coste de ese tiempo','Cost of that time'), v=E('≈2.000 €/mes','≈€2,000/mo')),
        dict(l=E('Visitas extra por incidencias','Extra visits for issues'), v=E('agrupadas con el montaje','bundled with installs')),
        dict(l=E('Clientes que se quedan sin respuesta','Customers left without an answer'), v=E('cero','zero'))],
  wa=E('Hola Romeo, he visto el boceto de estado de pedidos e incidencias por WhatsApp para Lumon. Me gustaría hablarlo.','Hi Romeo, I saw the WhatsApp order-status & issues mock-up for Lumon. I\'d like to talk about it.'),
)

# ---------------------------------------------------------------- BURÁN
CFG['buran-clinica'] = dict(
  name='BURĀN Clínica', initial='B', brand='#4a5443', accent='#c9b99a',
  desc='Boceto de Nokoko: seguimiento post-injerto automático por WhatsApp para BURĀN Clínica.',
  title=E('Seguimiento post-injerto automático: cada paciente acompañado, sin llamar uno a uno.','Automatic post-transplant follow-up: every patient looked after, without calling one by one.'),
  sub=E('Tras el injerto, el asistente de BURĀN escribe a cada paciente en los días clave, le recuerda las pautas, recoge sus fotos para el equipo médico y avisa en cuanto algo no va bien.',
        'After the transplant, BURĀN\'s assistant messages every patient on the key days, reminds them of the aftercare steps, collects photos for the medical team and alerts you as soon as something looks off.'),
  stats=[dict(v=E('≈45 h/mes','≈45 h/mo'), l=E('de llamadas y mensajes de seguimiento','of follow-up calls and messages')),
         dict(v=E('≈900 €/mes','≈€900/mo'), l=E('en tiempo de atención al paciente','in patient-care time')),
         dict(v=E('100 %','100%'), l=E('de pacientes con su seguimiento a tiempo','of patients followed up on time'))],
  panel=E('Seguimiento de pacientes · BURĀN','Patient follow-up · BURĀN'),
  doct=E('Ficha del paciente','Patient record'),
  kpis=[dict(v=64, l=E('Pacientes en seguimiento','Patients in follow-up')),
        dict(v=41, l=E('Fotos recibidas esta semana','Photos received this week')),
        dict(v=2, l=E('Avisos al médico','Alerts to doctor'))],
  docs={'d3': dict(h=E('Pautas · día 3','Aftercare · day 3'), h2=E('Lavado','Washing'), rows=[
      dict(a=E('1. Espuma del kit, sin frotar','1. Kit foam, no rubbing'), b='✓'),
      dict(a=E('2. Agua templada a baja presión','2. Lukewarm water, low pressure'), b='✓'),
      dict(a=E('3. Secar al aire, sin toalla','3. Air-dry, no towel'), b='✓'),
      dict(a=E('4. Dormir semiincorporado 2 noches más','4. Sleep semi-upright 2 more nights'), b='✓')],
      n=E('Pautas de ejemplo. Se usarían las vuestras, revisadas por el equipo médico.','Sample instructions. Yours would be used, reviewed by the medical team.')),
    'r': dict(h='Javier R. · FUE 2.800 UF', h2=E('Día 10','Day 10'), rows=[
      dict(a=E('Fecha de injerto','Transplant date'), b='1/12'),
      dict(a=E('Mensajes día 1 · 3 · 7','Messages day 1 · 3 · 7'), b='✓ ✓ ✓'),
      dict(a=E('Foto día 10','Day-10 photo'), b=E('recibida','received')),
      dict(a=E('Revisión médica','Medical review'), b=E('evolución normal','normal progress')),
      dict(a=E('Revisión 1 mes','1-month check-up'), b=E('lun 11 ene · 10:00','Mon 11 Jan · 10:00'), t=1)])},
  chat=[
    dict(f='sep', w=300, t=E('Día 3 tras el injerto','Day 3 after transplant')),
    dict(f='b', tm='9:00', t=E('Hola Javier, ¿qué tal vas? Hoy toca el primer lavado suave. Te dejo los pasos:','Hi Javier, how are you doing? Today is your first gentle wash. Here are the steps:'), card='d3', feed=dict(i='✉', t=E('Mensaje día 3 enviado','Day-3 message sent'), s=E('Javier R. · FUE 2.800 UF','Javier R. · FUE 2,800 grafts'))),
    dict(f='c', tm='9:41', t=E('¡Gracias! ¿Es normal que me pique un poco?','Thanks! Is it normal that it itches a bit?')),
    dict(f='b', tm='9:41', t=E('Sí, un picor leve es normal estos días. Puedes usar el spray de suero del kit, y no te rasques. Si notas dolor fuerte, calor o supuración, dímelo y lo ve la doctora hoy mismo.','Yes, mild itching is normal these days. You can use the saline spray from the kit, and don\'t scratch. If you notice strong pain, heat or discharge, tell me and the doctor will see it today.'), feed=dict(i='?', t=E('Duda resuelta con vuestras pautas','Question answered with your guidelines'), s=E('Picor leve · sin señales de alarma','Mild itch · no red flags'))),
    dict(f='sep', w=1000, t=E('Día 10','Day 10')),
    dict(f='b', tm='10:00', t=E('Hola Javier 👋 ¿Me mandas una foto de la zona receptora con buena luz? La revisa el equipo médico.','Hi Javier 👋 Could you send a photo of the recipient area in good light? The medical team will review it.')),
    dict(f='c', tm='10:23', photo='foto_dia10.jpg', t='', feed=dict(i='📷', t=E('Foto día 10 recibida → ficha','Day-10 photo received → record'), s=E('Pendiente de revisión médica','Awaiting medical review')), k=[[1,1]]),
    dict(f='b', tm='12:05', t=E('El equipo la ha revisado: todo evoluciona bien 👍 Las costras ya pueden caerse solas. Tu revisión del mes es el lunes 11 de enero a las 10:00. ¿Te va bien?','The team has reviewed it: everything is progressing well 👍 The scabs can now fall off on their own. Your one-month check-up is Monday 11 January at 10:00. Does that work?'), card='r', feed=dict(i='✓', t=E('Revisada por el equipo · evolución normal','Reviewed by the team · normal progress'), s=E('Revisión 1 mes propuesta','1-month check-up proposed'))),
    dict(f='c', tm='12:07', t=E('Perfecto, allí estaré','Perfect, I\'ll be there')),
    dict(f='b', tm='12:07', t=E('Confirmada ✅ Te lo recuerdo la víspera.','Confirmed ✅ I\'ll remind you the day before.'), feed=dict(i='📅', t=E('Revisión confirmada · lun 11 ene 10:00','Check-up confirmed · Mon 11 Jan 10:00'), s=E('Recordatorio programado','Reminder scheduled'))),
  ],
  steps=[dict(h=E('Escribe en los días clave','Messages on the key days'), p=E('Día 1, 3, 7, 10, 1 mes, 3 y 6 meses… con vuestras pautas exactas para cada momento. Sin que nadie tenga que acordarse.','Day 1, 3, 7, 10, 1 month, 3 and 6 months… with your exact instructions for each stage. Nobody has to remember.')),
         dict(h=E('Recoge fotos y dudas','Collects photos and questions'), p=E('Guarda cada foto en la ficha del paciente para el equipo médico. Las dudas de cuidados las responde con vuestras pautas; lo médico siempre lo decide un médico.','Every photo goes into the patient record for the medical team. Aftercare questions are answered with your guidelines; anything medical is always decided by a doctor.')),
         dict(h=E('Avisa si algo no va bien','Alerts if something is off'), p=E('Palabras como dolor, fiebre o supuración disparan un aviso al médico al momento. Y agenda las revisiones sin llamadas.','Words like pain, fever or discharge trigger an instant alert to the doctor. And it books check-ups without phone calls.'))],
  savebig=E('≈45 h/mes','≈45 h/mo'),
  savetxt=E('Calculado con ~25 injertos al mes, ~8 contactos de seguimiento por paciente de ~10 minutos y las llamadas para cerrar revisiones.','Based on ~25 transplants a month, ~8 follow-up contacts per patient at ~10 minutes each, plus calls to book check-ups.'),
  save=[dict(l=E('Horas de seguimiento y revisiones','Follow-up and check-up hours'), v=E('≈45 h/mes','≈45 h/mo')),
        dict(l=E('Coste de ese tiempo','Cost of that time'), v=E('≈900 €/mes','≈€900/mo')),
        dict(l=E('Pacientes que se quedan sin mensaje','Patients who miss a message'), v=E('ninguno','none')),
        dict(l=E('Más fotos de evolución','More progress photos'), v=E('para casos y reseñas','for cases and reviews'))],
  wa=E('Hola Romeo, he visto el boceto de seguimiento post-injerto para BURĀN. Me gustaría verlo con nuestras pautas.','Hi Romeo, I saw the post-transplant follow-up mock-up for BURĀN. I\'d like to see it with our guidelines.'),
)


def build(slug):
    c = CFG[slug]
    keys = ['title','sub','panel','doct','stats','steps','save','savebig','savetxt','kpis','docs','chat','wa']
    js = json.dumps({k: c[k] for k in keys}, ensure_ascii=False).replace(' €', '\u00a0€').replace('</', '<\\/')
    out = (TPL.replace('__CONFIG__', js)
              .replace('__TITLE__', html.escape(c['name'] + ' · ' + c['title']['es'].rstrip('.')))
              .replace('__DESC__', html.escape(c['desc']))
              .replace('__BRAND__', c['brand']).replace('__ACCENT__', c['accent'])
              .replace('__INITIAL__', html.escape(c['initial'])).replace('__NAME__', html.escape(c['name'])))
    d = os.path.join(ROOT, slug); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(out)
    print('ok', slug, len(out))

if __name__ == '__main__':
    for s in (sys.argv[1:] or CFG.keys()):
        build(s)
