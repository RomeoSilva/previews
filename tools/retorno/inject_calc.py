#!/usr/bin/env python3
"""Inserta una calculadora de retorno (ES/EN, dato/supuesto) en bocetos ya publicados.
Uso: python3 tools/retorno/inject_calc.py [carpeta ...]   (sin argumentos: todas las de CFG)
El bloque va justo antes de <!-- nokoko:privacidad --> y se reemplaza si ya existe."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
HC = 15  # €/h de recepción en España con Seguridad Social (≈1.450 € brutos × 1,32 ÷ 128 h)

def R(k, es, en, hes, hen, g, mn, mx, st, v, u=''):
    return dict(k=k, es=[es, hes], en=[en, hen], g=g, mn=mn, mx=mx, st=st, v=v, u=u)

def base(c, tu=False):
    """Filas comunes. c = dict con valores y etiquetas propias."""
    vos = (lambda a, b: b if tu else a)
    return [
        R('leads', c['leads_es'], c['leads_en'], c.get('leads_hes', vos('Mensajes, llamadas y consultas de gente nueva al mes.', 'Mensajes, llamadas y consultas de gente nueva al mes.')), c.get('leads_hen', 'New-customer messages, calls and enquiries per month.'), 's', 10, c.get('leads_mx', 400), 5, c['leads']),
        R('lost', '% que hoy se queda sin respuesta a tiempo', '% left without a timely reply today', 'Llega en consulta, a mediodía, de noche o en fin de semana.', 'Arrives during work, at lunchtime, at night or at weekends.', 's', 0, 60, 1, c['lost'], '%'),
        R('rec', '% de esos que el asistente recupera', '% of those the assistant recovers', 'Contesta al momento y deja la cita hecha.', 'Replies instantly and books the appointment.', 's', 0, 80, 1, 40, '%'),
        R('conv', c.get('conv_es', '% que acaba siendo cliente'), c.get('conv_en', '% who become customers'), c.get('conv_hes', 'De los que reservan, cuántos se quedan.'), c.get('conv_hen', 'Of those who book, how many stay.'), 's', 5, 100, 1, c['conv'], '%'),
        R('val', c['val_es'], c['val_en'], c['val_hes'], c['val_hen'], 's', 10, c.get('val_mx', 1500), c.get('val_st', 5), c['val'], '€'),
        R('appts', c['appts_es'], c['appts_en'], c['appts_hes'], c['appts_hen'], 's', 10, c.get('appts_mx', 1500), 10, c['appts']),
        R('ns', c['ns_es'], c['ns_en'], c['ns_hes'], c['ns_hen'], 's', 0, c.get('ns_mx', 40), 1, c['ns'], '%'),
        R('nsr', c.get('nsr_es', '% que el recordatorio recupera'), c.get('nsr_en', '% the reminder recovers'), c.get('nsr_hes', 'Confirma el día antes y ofrece el hueco a otra persona.'), c.get('nsr_hen', 'Confirms the day before and offers the slot to someone else.'), 's', 0, c.get('nsr_mx', 80), 1, c.get('nsr', 35), '%'),
        R('aval', c['aval_es'], c['aval_en'], c['aval_hes'], c['aval_hen'], 's', 5, c.get('aval_mx', 400), c.get('aval_st', 5), c['aval'], '€'),
        R('hrs', c.get('hrs_es', 'Horas al mes contestando y confirmando'), c.get('hrs_en', 'Hours a month answering and confirming'), c.get('hrs_hes', 'Tiempo del equipo al teléfono y en WhatsApp que el asistente asume.'), c.get('hrs_hen', 'Team time on the phone and WhatsApp the assistant takes over.'), 's', 0, 160, 1, c['hrs'], 'h'),
        R('hcost', 'Coste de una hora de recepción', 'Cost of one front-desk hour', '≈ 1.450 € brutos/mes × 1,32 de Seguridad Social ÷ 128 h efectivas.', '≈ €1,450 gross/month × 1.32 social security ÷ 128 effective hours.', 'd', 10, 30, 1, HC, '€'),
        R('cuota', 'Cuota mensual del asistente', 'Monthly assistant fee', 'Precio orientativo para este cálculo; se ajusta a lo que necesitéis.' if not tu else 'Precio orientativo para este cálculo; se ajusta a lo que necesites.', 'Indicative price for this estimate; adjusted to what you need.', 's', 50, 600, 10, c['cuota'], '€'),
    ]

CFG = {
 'precio-unico': dict(theme=dict(bg='#FBF6EE', ink='#1B1A2E', acc='#FF5A3C', card='#FFFFFF', soft='#FFD9CC', fd="'Unbounded',sans-serif", fb="'Instrument Sans',system-ui,sans-serif", fm="'Space Mono',monospace", dw=800),
   facts=('4,9 en Google con 474 opiniones · abierto también en domingo · precio único sin extras', '4.9 on Google with 474 reviews · open on Sundays too · one price, no extras'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta el «¿cuánto cuesta mi color?», monta el ticket, reserva y recuerda la cita. Mover cualquier valor recalcula al momento.', 'The assistant answers “how much is my colour?”, builds the ticket, books and reminds. Move any value and it recalculates.'),
   c=dict(leads=140, leads_es='Consultas de precio y cita al mes', leads_en='Price and booking enquiries per month', lost=20, conv=40,
          val=90, val_es='Ticket medio de una clienta nueva', val_en='Average ticket of a new client', val_hes='Color, mechas o balayage con corte (supuesto).', val_hen='Colour, highlights or balayage with cut (assumption).', val_mx=400,
          appts=480, appts_es='Citas al mes', appts_en='Appointments per month', appts_hes='Entre todo el equipo (supuesto).', appts_hen='Across the whole team (assumption).',
          ns=6, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Peluquerías con cita: 5–10 %.', ns_hen='Appointment salons: 5–10%.',
          aval=70, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto: ajustadlo a vuestra caja.', aval_hen='Assumption: adjust to your till.',
          hrs=30, cuota=190)),
 'studio53': dict(theme=dict(bg='#FBF8F4', ink='#3B1F2B', acc='#C46B5A', card='#FFFFFF', soft='#F3D6D0', fd="'Fraunces',Georgia,serif", fb="'Outfit',system-ui,sans-serif", fm="ui-monospace,Menlo,monospace", dw=500),
   facts=('5,0 en Google con 81 opiniones · Pilates máquinas y Barre en grupos reducidos · Marina y Mireia', '5.0 on Google with 81 reviews · reformer Pilates and Barre in small groups · Marina and Mireia'),
   h2=('Plazas que no se quedan vacías: ¿cuánto vale eso al año?', 'Spots that never sit empty: what is that worth a year?'),
   sub=('El asistente contesta a quien pregunta, reserva la clase de prueba, avisa a la lista de espera cuando alguien cancela y recuerda los bonos. Mover cualquier valor recalcula al momento.', 'The assistant answers enquiries, books the trial class, alerts the waiting list when someone cancels and reminds about packs. Move any value and it recalculates.'),
   c=dict(leads=60, leads_es='Personas que preguntan por clases al mes', leads_en='People asking about classes per month', lost=25, conv=35, conv_es='% que se apunta después de la prueba', conv_en='% who sign up after the trial',
          val=540, val_es='Valor de una alumna nueva', val_en='Value of a new member', val_hes='Supuesto: 6 meses × 90 € de bono.', val_hen='Assumption: 6 months × €90 pack.', val_mx=2000, val_st=10,
          appts=640, appts_es='Plazas reservadas al mes', appts_en='Spots booked per month', appts_hes='Clases de máquinas y Barre (supuesto).', appts_hen='Reformer and Barre classes (assumption).',
          ns=7, ns_es='% de cancelaciones de última hora', ns_en='% late cancellations', ns_hes='La plaza se queda vacía si nadie avisa a la lista.', ns_hen='The spot sits empty if nobody alerts the list.',
          nsr=50, nsr_es='% que se rellena desde la lista de espera', nsr_en='% refilled from the waiting list', nsr_hes='Aviso automático a quien está esperando.', nsr_hen='Automatic alert to whoever is waiting.',
          aval=12.5, aval_es='Precio de una clase con bono', aval_en='Price of one class with a pack', aval_hes='El mismo ejemplo de la página (supuesto).', aval_hen='Same example as on the page (assumption).', aval_mx=40, aval_st=0.5,
          hrs=20, cuota=150)),
 'autentik': dict(tu=True, theme=dict(bg='#F2EFEA', ink='#121420', acc='#6B4A3A', card='#FFFFFF', soft='#E6CBB8', fd="'Italiana',serif", fb="'Figtree',system-ui,sans-serif", fm="ui-monospace,Menlo,monospace", dw=400),
   facts=('4,9 en Google con 116 opiniones · pestañas, cejas y uñas en Fuengirola · Kathe', '4.9 on Google with 116 reviews · lashes, brows and nails in Fuengirola · Kathe'),
   h2=('Facturando lo mismo, ¿cuánto te devuelve el asistente?', 'Same turnover: how much does the assistant give you back?'),
   sub=('El asistente contesta mientras trabajas, avisa a cada clienta el día 18 para el relleno y le ofrece tus huecos. Mueve cualquier valor y se recalcula al momento.', 'The assistant replies while you work, messages each client on day 18 for the refill and offers your free slots. Move any value and it recalculates.'),
   c=dict(leads=50, leads_es='Consultas de clientas nuevas al mes', leads_en='New-client enquiries per month', leads_hes='Mensajes, llamadas e Instagram.', leads_hen='Messages, calls and Instagram.', lost=25, conv=40,
          val=280, val_es='Valor de una clienta nueva', val_en='Value of a new client', val_hes='Supuesto: 6 visitas × ≈ 45 €.', val_hen='Assumption: 6 visits × ≈ €45.',
          appts=120, appts_es='Clientas activas con pestañas', appts_en='Active lash clients', appts_hes='Supuesto: ajústalo a tu agenda.', appts_hen='Assumption: adjust to your diary.', appts_mx=600,
          ns=20, ns_es='% que no vuelve a rellenar a tiempo', ns_en='% who miss their refill', ns_hes='Nadie le avisa y acaba quitándoselas o yéndose a otro sitio.', ns_hen='Nobody reminds them and they remove them or go elsewhere.',
          nsr=40, nsr_es='% que vuelve con el aviso del día 18', nsr_en='% who return with the day-18 reminder', nsr_hes='Mensaje automático con dos huecos libres.', nsr_hen='Automatic message with two free slots.',
          aval=45, aval_es='Precio de un relleno', aval_en='Price of a refill', aval_hes='Supuesto: pon el tuyo.', aval_hen='Assumption: enter yours.', aval_mx=150,
          hrs=15, hrs_es='Horas al mes contestando y persiguiendo rellenos', hrs_en='Hours a month replying and chasing refills', cuota=150)),
 'next-level': dict(theme=dict(bg='#0E1311', ink='#ECECE4', acc='#C6FF3D', card='#151b18', soft='#1d2521', fd="'Archivo',sans-serif", fb="'Archivo',sans-serif", fm="'IBM Plex Mono',monospace", dw=800, dark=True),
   facts=('5,0 en Google con 244 reseñas · Andrés y Juanes · reservas por Booksy', '5.0 on Google with 244 reviews · Andrés and Juanes · bookings via Booksy'),
   h2=('Con la máquina en la mano, ¿cuánto se os escapa al año?', 'Clippers in hand: how much slips away each year?'),
   sub=('El asistente contesta los WhatsApp mientras cortáis, lleva la cola y avisa antes del turno; las citas siguen entrando en vuestro Booksy. Mover cualquier valor recalcula al momento.', 'The assistant answers WhatsApp while you cut, runs the queue and alerts before each turn; bookings still go into your Booksy. Move any value and it recalculates.'),
   c=dict(leads=120, leads_es='Mensajes y llamadas pidiendo cita al mes', leads_en='Messages and calls asking for a slot per month', lost=20, conv=60, conv_es='% que se queda como cliente habitual', conv_en='% who become regulars',
          val=180, val_es='Valor de un cliente nuevo al año', val_en='Yearly value of a new client', val_hes='Supuesto: 12 cortes × 15 €.', val_hen='Assumption: 12 cuts × €15.', val_mx=600,
          appts=650, appts_es='Cortes al mes entre los dos', appts_en='Cuts per month between the two', appts_hes='Supuesto: ajustadlo con Booksy.', appts_hen='Assumption: check it in Booksy.',
          ns=6, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Barberías con cita: 5–10 %.', ns_hen='Appointment barbers: 5–10%.',
          aval=15, aval_es='Precio medio de un servicio', aval_en='Average service price', aval_hes='Supuesto.', aval_hen='Assumption.', aval_mx=60, aval_st=1,
          hrs=25, hrs_es='Horas al mes contestando WhatsApp entre cortes', hrs_en='Hours a month answering WhatsApp between cuts', cuota=150)),
 'prisma-clinic': dict(theme=dict(bg='#EFE7DA', ink='#17140F', acc='#5C3F2C', card='#FFFFFF', soft='#E4D8C5', fd="'Tenor Sans',sans-serif", fb="'Plus Jakarta Sans',system-ui,sans-serif", fm="'Azeret Mono',monospace", dw=400),
   facts=('152 opiniones en Google · medicina estética en Marbella · pacientes internacionales', '152 Google reviews · aesthetic medicine in Marbella · international patients'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente atiende 24 h en el idioma de cada paciente, reserva la valoración y recuerda las revisiones. Mover cualquier valor recalcula al momento.', 'The assistant answers 24/7 in each patient’s language, books the assessment and reminds about check-ups. Move any value and it recalculates.'),
   c=dict(leads=110, leads_es='Consultas nuevas al mes', leads_en='New enquiries per month', lost=25, conv=30,
          val=420, val_es='Valor de una paciente nueva', val_en='Value of a new patient', val_hes='Primer tratamiento + revisiones (supuesto).', val_hen='First treatment + check-ups (assumption).',
          appts=260, appts_es='Citas al mes', appts_en='Appointments per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=10, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Estética: 8–15 %.', ns_hen='Aesthetics: 8–15%.',
          aval=120, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto.', aval_hen='Assumption.', hrs=35, cuota=290)),
 'one-clinic': dict(theme=dict(bg='#FAFAF7', ink='#1F2523', acc='#2F5D50', card='#FFFFFF', soft='#E3ECE7', fd="'Urbanist',sans-serif", fb="'Work Sans',system-ui,sans-serif", fm="ui-monospace,Menlo,monospace", dw=700),
   facts=('305 opiniones en Google · clínica en Marbella', '305 Google reviews · clinic in Marbella'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta por WhatsApp a cualquier hora, reserva la primera visita, confirma y sigue los presupuestos. Mover cualquier valor recalcula al momento.', 'The assistant answers on WhatsApp at any hour, books the first visit, confirms and follows up quotes. Move any value and it recalculates.'),
   c=dict(leads=100, leads_es='Consultas nuevas al mes', leads_en='New enquiries per month', lost=28, conv=33,
          val=450, val_es='Valor de un paciente nuevo', val_en='Value of a new patient', val_hes='Primer tratamiento (supuesto).', val_hen='First treatment (assumption).',
          appts=400, appts_es='Citas al mes', appts_en='Appointments per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=12, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Dental: 10–20 %.', ns_hen='Dental: 10–20%.',
          aval=65, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto.', aval_hen='Assumption.', hrs=40, cuota=290)),
 'rh-dental': dict(theme=dict(bg='#F4F7F8', ink='#0E1113', acc='#2FBF8F', card='#FFFFFF', soft='#DDF5EC', fd="'Geist',system-ui,sans-serif", fb="'Geist',system-ui,sans-serif", fm="'Geist Mono',monospace", dw=600),
   facts=('455 opiniones en Google · 7 sillones en Marbella', '455 Google reviews · 7 chairs in Marbella'),
   h2=('Siete sillones: ¿cuánto vale tenerlos llenos?', 'Seven chairs: what is keeping them full worth?'),
   sub=('El asistente contesta llamadas y WhatsApp, confirma el día antes y ofrece cada hueco que se cae a la lista de espera. Mover cualquier valor recalcula al momento.', 'The assistant answers calls and WhatsApp, confirms the day before and offers every dropped slot to the waiting list. Move any value and it recalculates.'),
   c=dict(leads=150, leads_es='Consultas nuevas al mes', leads_en='New enquiries per month', lost=30, conv=33,
          val=450, val_es='Valor de un paciente nuevo', val_en='Value of a new patient', val_hes='Primer tratamiento (supuesto).', val_hen='First treatment (assumption).',
          appts=900, appts_es='Citas al mes en los 7 sillones', appts_en='Appointments per month across 7 chairs', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=12, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Dental: 10–20 %.', ns_hen='Dental: 10–20%.',
          aval=65, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto.', aval_hen='Assumption.', hrs=50, cuota=290)),
 'rivatech-dental': dict(theme=dict(bg='#FAF9F5', ink='#0A1626', acc='#0B2340', card='#FFFFFF', soft='#CFE3F1', fd="'Gloock',Georgia,serif", fb="'Albert Sans',system-ui,sans-serif", fm="'JetBrains Mono',monospace", dw=400),
   facts=('Clínica dental en Fuengirola · estética dental y carillas', 'Dental clinic in Fuengirola · cosmetic dentistry and veneers'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta a quien prueba su sonrisa a las 23:00, reserva la valoración, confirma y sigue los presupuestos de carillas. Mover cualquier valor recalcula al momento.', 'The assistant answers whoever tries their smile at 23:00, books the assessment, confirms and follows up veneer quotes. Move any value and it recalculates.'),
   c=dict(leads=90, leads_es='Consultas nuevas al mes', leads_en='New enquiries per month', lost=30, conv=30,
          val=600, val_es='Valor de un paciente nuevo', val_en='Value of a new patient', val_hes='Estética dental (supuesto).', val_hen='Cosmetic dentistry (assumption).', val_mx=3000, val_st=10,
          appts=350, appts_es='Citas al mes', appts_en='Appointments per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=12, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Dental: 10–20 %.', ns_hen='Dental: 10–20%.',
          aval=65, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto.', aval_hen='Assumption.', hrs=35, cuota=290)),
 'pura-medicina-estetica': dict(theme=dict(bg='#F4EFE8', ink='#2B1A1F', acc='#6E1F35', card='#FFFFFF', soft='#EBE3D8', fd="'Cormorant Garamond',Georgia,serif", fb="'Manrope',system-ui,sans-serif", fm="ui-monospace,Menlo,monospace", dw=500),
   facts=('398 reseñas en Google · medicina estética en Málaga', '398 Google reviews · aesthetic medicine in Málaga'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta al momento, reserva la valoración, recuerda las indicaciones previas y las revisiones. Mover cualquier valor recalcula al momento.', 'The assistant replies instantly, books the assessment, sends prep instructions and reminds about check-ups. Move any value and it recalculates.'),
   c=dict(leads=110, leads_es='Consultas nuevas al mes', leads_en='New enquiries per month', lost=25, conv=30,
          val=420, val_es='Valor de una paciente nueva', val_en='Value of a new patient', val_hes='Primer tratamiento + revisiones (supuesto).', val_hen='First treatment + check-ups (assumption).',
          appts=280, appts_es='Citas al mes', appts_en='Appointments per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=10, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='Estética: 8–15 %.', ns_hen='Aesthetics: 8–15%.',
          aval=120, aval_es='Valor medio de una cita', aval_en='Average appointment value', aval_hes='Supuesto.', aval_hen='Assumption.', hrs=35, cuota=290)),
 'gestoria-marin': dict(theme=dict(bg='#F6F3EC', ink='#1A1F2B', acc='#1D3A6B', card='#FFFFFF', soft='#ECE6D9', fd="'Newsreader',serif", fb="'Mulish',system-ui,sans-serif", fm="'Spline Sans Mono',monospace", dw=600),
   facts=('206 opiniones en Google · gestoría en Málaga', '206 Google reviews · accounting firm in Málaga'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta el «¿cómo va lo mío?», pide y recuerda la documentación y capta a quien pregunta por primera vez. Mover cualquier valor recalcula al momento.', 'The assistant answers “how is my case going?”, requests and chases documents and captures first-time enquiries. Move any value and it recalculates.'),
   c=dict(leads=40, leads_es='Consultas de clientes nuevos al mes', leads_en='New-client enquiries per month', lost=25, conv=40,
          val=600, val_es='Valor de un cliente nuevo al año', val_en='Yearly value of a new client', val_hes='Cuota de gestión anual (supuesto).', val_hen='Yearly management fee (assumption).', val_mx=3000, val_st=10,
          appts=300, appts_es='Llamadas de «¿cómo va lo mío?» al mes', appts_en='“How is my case going?” calls per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=60, ns_mx=100, nsr_mx=100, ns_es='% que el asistente resuelve solo', ns_en='% the assistant resolves alone', ns_hes='Consulta el estado del expediente y lo contesta.', ns_hen='Looks up the case status and replies.',
          nsr=80, nsr_es='% que hoy coge una persona', nsr_en='% a person picks up today', nsr_hes='El resto ya se pierde o espera.', nsr_hen='The rest is already lost or waits.',
          aval=4, aval_es='Coste de cada llamada', aval_en='Cost of each call', aval_hes='≈ 15 min de una persona a 15 €/h.', aval_hen='≈ 15 min of a person at €15/h.', aval_mx=20, aval_st=0.5,
          hrs=15, hrs_es='Horas al mes reclamando documentación', hrs_en='Hours a month chasing documents', cuota=240)),
 'el-garaje': dict(theme=dict(bg='#F3F1EC', ink='#14171B', acc='#E0241B', card='#FFFFFF', soft='#E6E2D9', fd="'Big Shoulders Display',sans-serif", fb="'Onest',system-ui,sans-serif", fm="'JetBrains Mono',monospace", dw=800),
   facts=('180 opiniones en Google · taller en Málaga · clientes en 6 idiomas', '180 Google reviews · garage in Málaga · customers in 6 languages'),
   h2=('Facturando lo mismo, ¿cuánto os devuelve el asistente?', 'Same turnover: how much does the assistant give back?'),
   sub=('El asistente contesta en el idioma de cada cliente con las manos en el coche, pide fotos, pasa el presupuesto y agenda. Mover cualquier valor recalcula al momento.', 'The assistant replies in each customer’s language while your hands are on the car, asks for photos, sends the quote and books. Move any value and it recalculates.'),
   c=dict(leads=80, leads_es='Peticiones de presupuesto al mes', leads_en='Quote requests per month', lost=30, conv=40, conv_es='% de presupuestos que se aceptan', conv_en='% of quotes accepted',
          val=380, val_es='Valor medio de una reparación', val_en='Average repair value', val_hes='Supuesto.', val_hen='Assumption.', val_mx=2000, val_st=10,
          appts=160, appts_es='Citas de taller al mes', appts_en='Workshop bookings per month', appts_hes='Supuesto.', appts_hen='Assumption.',
          ns=8, ns_es='% de citas que no vienen', ns_en='% of no-shows', ns_hes='El hueco del elevador se queda vacío.', ns_hen='The lift slot sits empty.',
          aval=250, aval_es='Valor medio de una cita', aval_en='Average booking value', aval_hes='Supuesto.', aval_hen='Assumption.', aval_mx=1000,
          hrs=30, cuota=240)),
}

TPL = r'''<!-- nokoko:retorno -->
<section id="retorno" class="nkr" aria-label="Retorno">
<style>
.nkr{--rb:__BG__;--ri:__INK__;--ra:__ACC__;--rc:__CARD__;--rs:__SOFT__;--fd:__FD__;--fb:__FB__;--fm:__FM__;background:var(--rb);color:var(--ri);font-family:var(--fb);padding:64px 0 56px;line-height:1.5}
.nkr *{box-sizing:border-box}.nkr p,.nkr h2,.nkr h3,.nkr label,.nkr span,.nkr b,.nkr small,.nkr div{text-transform:none;background-image:none}.nkr .nkr-eb,.nkr .nkr-tg,.nkr .nkr-out h3{text-transform:uppercase}
.nkr .nkr-w{max-width:1120px;margin:0 auto;padding:0 20px}
.nkr .nkr-eb{font:500 12px/1 var(--fm);text-transform:uppercase;letter-spacing:.12em;color:var(--ra);margin-bottom:14px}
.nkr h2{font:__DW__ clamp(28px,6.4vw,46px)/1.08 var(--fd);letter-spacing:-.015em;margin:0 0 14px;max-width:22ch;color:var(--ri)}
.nkr .nkr-sub{font-size:16.5px;opacity:.82;max-width:62ch;margin:0 0 10px}
.nkr .nkr-facts{font:400 12.5px/1.5 var(--fm);opacity:.7;margin:0 0 24px}
.nkr .nkr-cal{display:grid;gap:18px}
@media(min-width:920px){.nkr .nkr-cal{grid-template-columns:1.15fr .85fr;gap:24px;align-items:start}}
.nkr .nkr-rows{background:var(--rc);border:1px solid color-mix(in srgb,var(--ri) 12%,transparent);border-radius:20px;padding:8px 18px}
.nkr .nkr-row{display:grid;gap:6px;padding:14px 0;border-bottom:1px dashed color-mix(in srgb,var(--ri) 16%,transparent)}
.nkr .nkr-row:last-child{border:0}
.nkr .nkr-row label{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;font-weight:600;font-size:15px}
.nkr .nkr-tg{flex:none;font:500 10.5px/1 var(--fm);border-radius:99px;padding:4px 8px;text-transform:uppercase;letter-spacing:.05em}
.nkr .nkr-tg.d{background:#dcf5e6;color:#11643a}.nkr .nkr-tg.s{background:#fff1d6;color:#8a5300}
.nkr .nkr-ctl{display:flex;align-items:center;gap:12px}
.nkr input[type=range]{flex:1;min-width:0;accent-color:var(--ra);height:32px;margin:0}
.nkr .nkr-val{font:500 15px var(--fm);min-width:78px;text-align:right;white-space:nowrap}
.nkr .nkr-hp{font-size:12.5px;opacity:.7}
.nkr .nkr-out{background:var(--ri);color:var(--rb);border-radius:20px;padding:24px 20px}
@media(min-width:920px){.nkr .nkr-out{position:sticky;top:84px;padding:28px}}
.nkr .nkr-out h3{font:500 12px/1.3 var(--fm);text-transform:uppercase;letter-spacing:.1em;opacity:.75;margin:0 0 10px;color:inherit}
.nkr .nkr-big{font:__DW__ clamp(42px,11vw,60px)/1 var(--fd);letter-spacing:-.02em;color:inherit}
.nkr .nkr-big small{font-size:.36em;opacity:.8}
.nkr .nkr-ln{margin:18px 0 14px;display:grid;gap:9px;font-size:14.5px}
.nkr .nkr-ln div{display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid color-mix(in srgb,var(--rb) 20%,transparent)}
.nkr .nkr-ln b{font:500 14px var(--fm);white-space:nowrap}
.nkr .nkr-pay{background:color-mix(in srgb,var(--rb) 10%,transparent);border-radius:12px;padding:12px 14px;font-size:14.5px}
.nkr .nkr-pay strong{color:var(--rs)}
.nkr .nkr-wn{font-size:12.5px;opacity:.72;margin:12px 0 0}
.nkr .nkr-src{font-size:12.5px;opacity:.68;margin:16px 0 0;max-width:92ch}
</style>
<div class="nkr-w">
<div class="nkr-eb" data-k="eb"></div>
<h2 data-k="h2"></h2>
<p class="nkr-sub" data-k="sub"></p>
<p class="nkr-facts" data-k="facts"></p>
<div class="nkr-cal"><div class="nkr-rows" id="nkrRows"></div>
<div class="nkr-out"><h3 data-k="o1"></h3><div class="nkr-big"><span id="nkrY">0</span> <small data-k="eury"></small></div>
<div class="nkr-ln"><div><span data-k="l1"></span><b id="nkrL1"></b></div><div><span data-k="l2"></span><b id="nkrL2"></b></div><div><span data-k="l3"></span><b id="nkrL3"></b></div><div><span data-k="l4"></span><b id="nkrL4"></b></div></div>
<div class="nkr-pay" id="nkrPay"></div><p class="nkr-wn" data-k="wn"></p></div></div>
<p class="nkr-src" data-k="src"></p>
</div>
<script>
(()=>{const D=__DATA__;
const T={es:{eb:'Retorno estimado · con vuestros números',o1:'Lo que os queda al año, ya restada la cuota',eury:'€/año',l1:'Clientes nuevos recuperados al mes',l2:'Citas que no se pierden al mes',l3:'Horas que deja de hacer el equipo',l4:'Cuota del asistente',
pay:'Facturando lo mismo, el asistente aporta ≈ <strong>{m} € al mes</strong>; quitada la cuota, os quedan ≈ <strong>{n} € netos al mes</strong>.',noPay:'Con estos valores el asistente no se paga solo: subid o bajad los números para ver dónde empieza a compensar.',
wn:'Estimación orientativa, no es una promesa: cambiad cualquier valor por vuestros datos reales y el resultado se recalcula.',
src:'«Supuesto» = estimación para que la corrijáis. «Dato» = cifra pública. Fuentes: en negocios con cita, el 20–35 % de mensajes y llamadas fuera de horario no recibe respuesta a tiempo; las inasistencias van del 5 al 20 % según el sector y los recordatorios con confirmación recuperan el 30–50 %; coste de recepción ≈ 15 €/h con Seguridad Social (ofertas públicas de Málaga).',d:'dato',s:'supuesto',mo:' /mes'},
en:{eb:'Estimated return · with your numbers',o1:'What you keep per year, after the fee',eury:'€/yr',l1:'New customers recovered per month',l2:'Appointments not lost per month',l3:'Hours the team no longer does',l4:'Assistant fee',
pay:'With the same turnover, the assistant brings ≈ <strong>€{m} a month</strong>; after the fee, you keep ≈ <strong>€{n} net a month</strong>.',noPay:'With these values the assistant doesn’t pay for itself: move the numbers to see where it starts to pay off.',
wn:'Indicative estimate, not a promise: replace any value with your real data and it recalculates.',
src:'«Assumption» = an estimate for you to correct. «Data» = a public figure. Sources: at appointment-based businesses, 20–35% of after-hours messages and calls get no timely reply; no-shows run 5–20% by sector and reminders with confirmation recover 30–50%; front-desk cost ≈ €15/h with social security (Málaga public job ads).',d:'data',s:'assumption',mo:' /mo'}};
if(D.tu){Object.assign(T.es,{eb:'Retorno estimado · con tus números',o1:'Lo que te queda al año, ya restada la cuota',l3:'Horas que dejas de hacer tú',pay:'Facturando lo mismo, el asistente aporta ≈ <strong>{m} € al mes</strong>; quitada la cuota, te quedan ≈ <strong>{n} € netos al mes</strong>.',noPay:'Con estos valores el asistente no se paga solo: mueve los números para ver dónde empieza a compensar.',wn:'Estimación orientativa, no es una promesa: cambia cualquier valor por tus datos reales y el resultado se recalcula.',src:T.es.src.replace('para que la corrijáis','para que la corrijas')})}
if(D.l2es){T.es.l2=D.l2es;T.en.l2=D.l2en}
const S=document.getElementById('retorno');let L='es',keep={};
const fmt=n=>{const r=String(Math.abs(Math.round(n)));return (n<0?'−':'')+r.replace(/\B(?=(\d{3})+(?!\d))/g,L==='es'?'.':',')};
const dec=n=>{const v=n.toFixed(1);return L==='es'?v.replace('.',','):v};const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const g=k=>{const e=document.getElementById('nkr_'+k);return e?+e.value:0};
function rows(){const R=document.getElementById('nkrRows');R.querySelectorAll('input').forEach(x=>keep[x.id]=x.value);R.innerHTML='';
D.rows.forEach(r=>{const v=keep['nkr_'+r.k]??r.v;const d=document.createElement('div');d.className='nkr-row';
d.innerHTML=`<label for="nkr_${r.k}"><span>${esc(r[L][0])}</span><span class="nkr-tg ${r.g}">${T[L][r.g]}</span></label><div class="nkr-ctl"><input type="range" id="nkr_${r.k}" min="${r.mn}" max="${r.mx}" step="${r.st}" value="${v}"><span class="nkr-val" id="nkrv_${r.k}"></span></div><div class="nkr-hp">${esc(r[L][1])}</div>`;R.appendChild(d)});
R.querySelectorAll('input').forEach(x=>x.addEventListener('input',calc));calc()}
function calc(){D.rows.forEach(r=>{const el=document.getElementById('nkrv_'+r.k),v=g(r.k);if(el)el.textContent=r.u==='€'?(v%1?v.toFixed(2).replace('.',L==='es'?',':'.'):fmt(v))+' €':r.u==='%'?v+' %':r.u==='h'?v+' h':fmt(v)});
const A=g('leads')*g('lost')/100*g('rec')/100*g('conv')/100,a=A*g('val');
const B=g('appts')*g('ns')/100*g('nsr')/100,b=B*g('aval');
const c=g('hrs')*g('hcost'),q=g('cuota'),m=a+b+c,y=(m-q)*12;
document.getElementById('nkrY').textContent=fmt(Math.max(y,0));
document.getElementById('nkrL1').textContent=dec(A)+T[L].mo;document.getElementById('nkrL2').textContent=dec(B)+T[L].mo;
document.getElementById('nkrL3').textContent=g('hrs')+' h · '+fmt(c)+' €';document.getElementById('nkrL4').textContent='−'+fmt(q)+' €';
document.getElementById('nkrPay').innerHTML=m<=q?T[L].noPay:T[L].pay.replace('{m}',fmt(m)).replace('{n}',fmt(m-q))}
function apply(){L=(document.documentElement.lang||'es').slice(0,2)==='en'?'en':'es';
S.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k;const v=D[k]?D[k][L==='es'?0:1]:T[L][k];if(v!=null)e.textContent=v});rows()}
new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});apply()})();
</script>
</section>
<!-- /nokoko:retorno -->
'''

def build(folder):
    cfg = CFG[folder]; th = cfg['theme']; c = cfg['c']; tu = cfg.get('tu', False)
    data = dict(tu=tu, h2=cfg['h2'], sub=cfg['sub'], facts=cfg['facts'], rows=base(c, tu))
    if c.get('ns_es') and 'cancel' in c['ns_es']: pass
    if folder == 'autentik': data.update(l2es='Rellenos recuperados al mes', l2en='Refills recovered per month')
    if folder == 'gestoria-marin': data.update(l2es='Llamadas que ya no atiende una persona', l2en='Calls no longer handled by a person')
    if folder == 'studio53': data.update(l2es='Plazas rellenadas al mes', l2en='Spots refilled per month')
    html = (TPL.replace('__BG__', th['bg']).replace('__INK__', th['ink']).replace('__ACC__', th['acc']).replace('__CARD__', th['card'])
            .replace('__SOFT__', th['soft']).replace('__FD__', th['fd']).replace('__FB__', th['fb']).replace('__FM__', th['fm'])
            .replace('__DW__', str(th['dw'])).replace('__HB__', '1' if th.get('dark') else '1.6')
            .replace('__DATA__', json.dumps(data, ensure_ascii=False)))
    if th.get('dark'):  # fondo oscuro: tarjetas de filas oscuras y salida clara
        html = html.replace('.nkr .nkr-out{background:var(--ri);color:var(--rb)', '.nkr .nkr-out{background:var(--ra);color:#0b0d0c')
        html = html.replace('.nkr .nkr-pay strong{color:var(--rs)}', '.nkr .nkr-pay strong{color:#0b0d0c;text-decoration:underline}')
    p = ROOT / folder / 'index.html'; s = p.read_text(encoding='utf8')
    s = re.sub(r'<!-- nokoko:retorno -->.*?<!-- /nokoko:retorno -->\n?', '', s, flags=re.S)
    mark = '<!-- nokoko:privacidad -->'
    assert mark in s, folder
    s = s.replace(mark, html + mark, 1)
    p.write_text(s, encoding='utf8')
    return folder

if __name__ == '__main__':
    for f in (sys.argv[1:] or CFG):
        print('ok', build(f))
