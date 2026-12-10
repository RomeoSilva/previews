import json, re
import sys
SRC=sys.argv[1] if len(sys.argv)>1 else '/home/claude/n47/built.json'
DST=sys.argv[2] if len(sys.argv)>2 else '/home/claude/n47/mensajes-43-malaga-10-dic.md'
TITLE=sys.argv[3] if len(sys.argv)>3 else '43 prospectos de Málaga'
B = json.load(open(SRC))
def f(n): return f'{int(round(n)):,}'.replace(',', '.')
def r1000(n): return f'{int(round(n/1000.0))*1000:,}'.replace(',', '.')
M1 = {
 'rest': 'Hola, una pregunta rápida: un viernes a las 21:00, ¿cuántos pedidos por teléfono se os escapan porque nadie puede cogerlo?',
 'dental': 'Hola, una pregunta rápida: ¿cuántas citas se os quedan vacías cada semana porque el paciente no viene y nadie rellena el hueco?',
 'promo': 'Hola, una pregunta rápida: ¿cuántas horas a la semana se os van contestando a compradores que preguntan cómo va su vivienda?',
 'inmo': 'Hola, una pregunta rápida: cuando un interesado escribe por un piso a las 22:15, ¿cuánto tarda en recibir respuesta?',
 'reforma': 'Hola, una pregunta rápida: ¿cuántos presupuestos enviáis al mes que nadie vuelve a llamar para cerrarlos?',
}
QUE = {
 'rest': 'un asistente que coge todas las llamadas a la vez, toma el pedido y lo manda a cocina; lo mismo por WhatsApp, y una lista de espera que avisa sola al cliente',
 'dental': 'un asistente que da citas por WhatsApp y teléfono las 24 h, recuerda cada cita el día antes y rellena los huecos que se cancelan',
 'promo': 'un portal «Cómo va tu casa» donde cada comprador ve fase, fotos e hitos, y un asistente que atiende a compradores e interesados a cualquier hora',
 'inmo': 'un asistente que contesta al momento a los leads de los portales, los filtra y agenda la visita, y un portal para que el propietario vea cómo va su venta',
 'reforma': 'una app de obra para el equipo (fichajes, fotos y partes), un portal donde el cliente ve cómo va su reforma y seguimiento automático de presupuestos',
}
AU = {
 'rest': 'Os he preparado un asistente que coge todas las llamadas a la vez, toma el pedido y lo manda directamente a cocina, también por WhatsApp.',
 'dental': 'Os he preparado un asistente que da citas por WhatsApp y teléfono a cualquier hora y rellena solo los huecos que se cancelan.',
 'promo': 'Os he preparado un portal donde cada comprador ve cómo va su casa, con fotos por fase, y un asistente que contesta por vosotros.',
 'inmo': 'Os he preparado un asistente que contesta al momento a los interesados de los portales y les agenda la visita solo.',
 'reforma': 'Os he preparado una app de obra para el equipo y un sistema que hace solo el seguimiento de cada presupuesto.',
}
L = {
 'rest': ('pedidos/semana sin coger en hora punta', 'h/año al teléfono que se liberan'),
 'dental': ('citas/año que fallan sin avisar', 'h/año de recepción al teléfono'),
 'promo': ('consultas/año de compradores que contestaría el asistente', 'h/año de oficina que se liberan'),
 'inmo': ('leads/año que llegan fuera de horario', 'h/año de llamadas con propietarios'),
 'reforma': ('presupuestos/año sin seguimiento', 'h/año en partes y llamadas'),
}
DOLOR = {
 'rest': ('Llamadas sin coger en hora punta y pedidos mezclados con sala', 'Persona al teléfono tomando pedidos + gestión de lista de espera'),
 'dental': ('Citas que fallan, WhatsApps fuera de horario y presupuestos sin seguimiento', 'Parte del trabajo de recepción: dar, confirmar y recolocar citas'),
 'promo': ('Compradores que llaman para saber cómo va la obra; leads del fin de semana sin respuesta', 'Atención al comprador y avisos de hitos hechos a mano'),
 'inmo': ('Leads de portales que entran fuera de horario y se enfrían; propietarios que llaman para saber cómo va su venta', 'Primera respuesta, filtrado y agenda de visitas'),
 'reforma': ('Partes por WhatsApp/papel, clientes que llaman por la obra, presupuestos sin seguimiento', 'Administración de partes y seguimiento comercial de presupuestos'),
}
TIPO = {'rest':'Restaurante','dental':'Clínica dental','promo':'Promotora','inmo':'Inmobiliaria','reforma':'Constructora / reformas'}

M1.update({'fisio':'Hola, una pregunta rápida: ¿cuántas sesiones se os quedan vacías cada semana porque el paciente no viene y nadie rellena el hueco?',
 'vet':'Hola, una pregunta rápida: ¿cuántas vacunas y revisiones se os quedan sin hacer porque el dueño simplemente se olvida?',
 'academia':'Hola, una pregunta rápida: cuando una familia pregunta por un curso a las 22:00, ¿cuánto tarda en recibir respuesta?'})
QUE.update({'fisio':'un asistente que da citas por WhatsApp y teléfono las 24 h, recuerda cada sesión el día antes, rellena los huecos y escribe a quien deja el tratamiento a medias',
 'vet':'un asistente que da citas por WhatsApp y teléfono las 24 h y recuerda solo vacunas, desparasitaciones y revisiones a cada dueño',
 'academia':'un asistente que contesta al momento sobre cursos y horarios, agenda la clase de prueba y se encarga de recordar cuotas y avisar a las familias'})
AU.update({'fisio':'Os he preparado un asistente que da citas a cualquier hora, rellena los huecos que se cancelan y recupera a quien deja el tratamiento.',
 'vet':'Os he preparado un asistente que da citas a cualquier hora y recuerda solo las vacunas y revisiones de cada mascota.',
 'academia':'Os he preparado un asistente que contesta al momento a las familias, agenda la clase de prueba y recuerda las cuotas.'})
L.update({'fisio':('sesiones/año que fallan sin avisar','h/año de recepción al teléfono'),'vet':('citas/año que fallan sin avisar','h/año de recepción al teléfono'),'academia':('consultas/año que llegan fuera de horario','h/año de secretaría en WhatsApp y cobros')})
DOLOR.update({'fisio':('Sesiones que fallan, fisio que deja la camilla para contestar, tratamientos abandonados','Parte del trabajo de recepción: citas, recordatorios y seguimiento'),
 'vet':('Recepción saturada, vacunas y revisiones que dependen de la memoria del dueño','Recordatorios de vacunas y parte del trabajo de recepción'),
 'academia':('Consultas de familias fuera de horario, cuotas y avisos a mano','Primera respuesta, clase de prueba, cobros y avisos de secretaría')})
TIPO.update({'fisio':'Fisioterapia','vet':'Veterinaria','academia':'Academia'})
out = [f'# Propuestas y mensajes · {TITLE} · 10-dic-2026', '',
 'Todas las propuestas son nuevas (diseño visual pensado para móvil: reporte con cifras grandes arriba, comparación hoy/con asistente, demo que se toca, calculadora con supuestos marcados, 3 niveles SIN precios, reseñas reales, CTA a WhatsApp de Romeo, aviso de privacidad, ES/EN). Al compartir el enlace en WhatsApp sale una imagen con la foto del negocio y la cifra estimada.',
 'Envío: SOLO con OK de Romeo, por WhatsApp desde los distintos teléfonos, ≤15 chats nuevos por teléfono y día, 4–8 min entre chats. Mandar Mensaje 1, esperar 1–2 min y mandar Mensaje 2 (lleva el enlace). El audio es opcional.',
 'WhatsApp: «probable» = número móvil; «verificar» = fijo (abrir el chat antes: si no tiene WhatsApp, pasar al siguiente).',
 ('Excluidos por estar ya enviados el 9-dic: Gross, ByB Dental, Grupo Dental Clinics.' if '43' in TITLE else 'WhatsApp «en su web» = número sacado de su propia web.'), '']
for i,r in enumerate(B,1):
    ty=r['ty']; link=f"https://propuestas.nokoko.es/{r['slug']}/"
    ph = re.sub(r'\D','',r['phone'])
    if not ph.startswith('34'): ph='34'+ph
    wa_num = r['wa'] and ('34'+r['wa']) or ph
    mob = wa_num[2:3] in '67'
    estado = 'WhatsApp en su web' if (r['k'] in ('durban','arq') or r.get('waweb')) else ('probable (móvil)' if mob else 'verificar (fijo)')
    m1 = M1[ty]
    if r['k']=='mitos': m1='Hola, una pregunta rápida: un viernes a las 21:00, con Mitos lleno, ¿cuántas llamadas de pedidos se quedan sin coger?'
    a,b,tot=r['a'],r['b'],r['tot']
    m2 = (f"Sé que es raro escribiros así. Normalmente otras empresas os venderían una web; yo he preferido enseñaros cuánto tiempo y dinero podéis recuperar.\n\n"
          f"Os he preparado un boceto para {r['name']}: {QUE[ty]}.\n\n"
          f"📊 Reporte rápido (estimado con supuestos, se ajusta con vuestros datos):\n"
          f"• Hoy: ≈ {f(a)} {L[ty][0]}\n• ≈ {f(b)} {L[ty][1]}\n• Ahorro y ventas recuperables: ≈ {f(tot)} €/año\n\n"
          f"👉 {link}\n\n"
          f"Antes de decidir nada, os invito a mirarlo con detalle; creo que tenéis mucho potencial y por eso he invertido mi tiempo en este boceto. También hacemos automatizaciones a medida, webs y más servicios en nokoko.es, sin compromiso.\n\n"
          f"Si no os interesa, decídmelo y no vuelvo a escribir.")
    au = (f"Hola, soy Romeo, de Nokoko. Os escribo por {r['name']}. Normalmente otras empresas os venden una web; yo he preferido enseñaros cuánto tiempo y dinero podéis ahorrar. "
          f"{AU[ty]} En el enlace tenéis la demo funcionando y una calculadora: con supuestos prudentes sale un ahorro estimado de unos {r1000(tot)} euros al año, y podéis poner vuestros números reales. "
          f"Antes de decidir nada, os invito a mirarlo con detalle; creo que tenéis mucho potencial. Y en nokoko.es tenéis todo lo que hacemos, sin compromiso.")
    nw = len(au.split())
    sup = ', '.join(f'{k}={v}' for k,v in r['inputs'].items())
    out += [f"## {i}. {r['name']} · {TIPO[ty]}",
            (f"- Ciudad: {r['x'].get('city','Málaga')}" if r['x'].get('city') else '- Ciudad: Málaga'),
            f"- Maps: ★ {r['rating']} · {r['reviews']} reseñas · tel. {r['phone']} · web {r['web'] or '—'}",
            f"- WhatsApp: wa.me/{wa_num} · {estado}",
            f"- Propuesta: {link}",
            f"- Dolor: {DOLOR[ty][0]}. Sustituye: {DOLOR[ty][1]}.",
            f"- Retorno estimado: ≈ {f(tot)} €/año (supuestos de la calculadora: {sup})",
            '', '**Mensaje 1**', '', m1, '', '**Mensaje 2**', '', m2, '', f'**Audio ({nw} palabras)**', '', au, '', '---', '']
    assert len(m1.split())<=25, (r['k'], len(m1.split()))
open(DST,'w').write('\n'.join(out))
print('ok', len(B))
