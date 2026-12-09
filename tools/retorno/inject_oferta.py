#!/usr/bin/env python3
"""Inserta en cada boceto el bloque «Más que un asistente»: 9 módulos (con los 3-4 recomendados para su sector)
y los 3 paquetes Esencial / Pro / Total, SIN precios (se concretan por mensaje). ES/EN, usa las variables CSS de cada página.
Uso: python3 tools/retorno/inject_oferta.py [carpeta ...]   (sin argumentos: todas las páginas generadas con plantilla)
Se coloca justo antes de <!-- nokoko:privacidad --> y se reemplaza si ya existe."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
MARK = '<!-- nokoko:privacidad -->'

# (id, es título, en título, es descripción, en descripción)
MODS = [
 ('as', 'Asistente 24 h por WhatsApp y llamadas', '24/7 WhatsApp and call assistant', 'Contesta al momento, resuelve las dudas habituales y deja la cita hecha. Pasa a una persona solo lo que lo necesita.', 'Replies instantly, handles the usual questions and books the slot. Hands over to a person only what needs one.'),
 ('rm', 'Recordatorios que evitan huecos vacíos', 'Reminders that stop empty slots', 'Confirma el día antes y, si alguien no puede venir, ofrece ese hueco a otra persona.', 'Confirms the day before and, if someone cannot come, offers that slot to someone else.'),
 ('re', '{re_t}', '{re_t_en}', '{re_d}', '{re_d_en}'),
 ('pr', 'Seguimiento de presupuestos sin respuesta', 'Follow-up on unanswered quotes', 'Escribe a quien dijo «me lo pienso» en el momento justo, con su propio presupuesto delante.', 'Messages those who said “I’ll think about it” at the right time, with their own quote in front.'),
 ('rv', 'Reseñas de Google en piloto automático', 'Google reviews on autopilot', 'Pide la opinión tras cada visita a quien salió contento y avisa al equipo si alguien no lo estuvo.', 'Asks for a review after each visit from those who left happy and alerts the team if someone did not.'),
 ('ap', '{ap_t}', '{ap_t_en}', '{ap_d}', '{ap_d_en}'),
 ('pc', 'Portal del cliente', 'Customer portal', 'Cada cliente ve sus citas y documentos y escribe con texto, voz o foto; todo queda guardado en su ficha.', 'Each customer sees their appointments and documents and writes by text, voice or photo; everything is saved in their file.'),
 ('vz', 'Recepcionista de voz con IA', 'AI voice receptionist', 'Atiende las llamadas cuando el equipo está ocupado o ha cerrado. Se valora según el volumen de llamadas.', 'Answers calls when the team is busy or closed. Scoped by call volume.'),
 ('in', 'Informe mensual de retorno', 'Monthly return report', 'Un panel con lo que se ha recuperado cada mes, para ver si se paga solo con vuestros propios datos.', 'A dashboard with what was recovered each month, so you can see whether it pays for itself with your own data.'),
]

SEC = {
 'dental': dict(n=('pacientes', 'patients'),
   re=('Reactivación de pacientes dormidos', 'Reactivating lapsed patients', 'Escribe a quien lleva más de seis meses sin revisión o con un tratamiento a medias y le ofrece un hueco.', 'Messages those six months overdue for a check-up or with a treatment left half-way and offers a slot.'),
   ap=('App del equipo clínico', 'Clinical team app', 'Agenda del día por gabinete, avisos y notas de cada paciente en el móvil de cada profesional.', 'Day plan by surgery, alerts and patient notes on each professional’s phone.'), hi=['rm', 're', 'pr']),
 'estetica': dict(n=('clientas', 'clients'),
   re=('Reactivación de clientas y bonos', 'Reactivating clients and packs', 'Avisa a quien deja un bono a medias o lleva meses sin volver, con el tratamiento que le toca.', 'Alerts those leaving a pack half used or away for months, with the treatment that is due.'),
   ap=('App del equipo de cabina', 'Treatment-room team app', 'Fichas, consentimientos y agenda de cada cabina en el móvil, con avisos de cada cita.', 'Records, consent forms and the schedule of each room on the phone, with alerts for each booking.'), hi=['re', 'rv', 'rm']),
 'fisio': dict(n=('pacientes', 'patients'),
   re=('Altas y seguimiento de pacientes', 'Discharge and follow-up', 'Escribe a quien dejó el tratamiento a medias y hace seguimiento tras el alta.', 'Messages those who left treatment half-way and follows up after discharge.'),
   ap=('App con pautas y ejercicios', 'Exercise plan app', 'El paciente recibe su pauta y sus ejercicios en el móvil y el fisio ve si los cumple.', 'The patient gets their plan and exercises on the phone and the physio sees if they are followed.'), hi=['rm', 're', 'ap']),
 'vet': dict(n=('tutores', 'owners'),
   re=('Vacunas y revisiones a tiempo', 'Vaccines and check-ups on time', 'Recuerda a cada tutor la vacuna, la desparasitación y la revisión de su mascota.', 'Reminds each owner about their pet’s vaccine, deworming and check-up.'),
   ap=('App del equipo veterinario', 'Vet team app', 'Agenda, urgencias y notas de cada paciente en el móvil de cada profesional.', 'Schedule, emergencies and each patient’s notes on every professional’s phone.'), hi=['re', 'rm', 'pc']),
 'gimnasio': dict(n=('socios', 'members'),
   re=('Retención y recuperación de bajas', 'Retention and win-back', 'Detecta a quien deja de venir y le escribe antes de que se dé de baja; recupera a quien ya se fue.', 'Spots who stop coming and messages them before they cancel; wins back those who already left.'),
   ap=('App de entrenadores', 'Trainer app', 'Clases, asistencia y rutinas de cada socio en el móvil del entrenador.', 'Classes, attendance and each member’s routine on the trainer’s phone.'), hi=['re', 'pc', 'rm']),
 'inmobiliaria': dict(n=('clientes', 'clients'),
   re=('Reactivación de contactos y propietarios', 'Reactivating leads and owners', 'Retoma a quien preguntó hace meses y avisa a compradores cuando entra algo de su perfil.', 'Picks up those who asked months ago and alerts buyers when something fits their profile.'),
   ap=('App de agentes y visitas', 'Agent and viewings app', 'Visitas, captaciones y avisos de cada agente en el móvil.', 'Each agent’s viewings, listings and alerts on the phone.'), hi=['as', 'pr', 'ap']),
 'academia': dict(n=('alumnos', 'students'),
   re=('Reactivación y renovaciones', 'Reactivation and renewals', 'Escribe a las familias antes de que termine el curso y a quien dejó una matrícula a medias.', 'Messages families before the course ends and those who left a sign-up half-way.'),
   ap=('App de profesores', 'Teacher app', 'Asistencia, grupos y avisos a las familias desde el móvil del profesor.', 'Attendance, groups and family alerts from the teacher’s phone.'), hi=['pc', 're', 'rm']),
 'gen': dict(n=('clientes', 'customers'),
   re=('Reactivación de clientes dormidos', 'Reactivating lapsed customers', 'Escribe a quien lleva meses sin volver, con el motivo adecuado para cada uno.', 'Messages those who have not been back for months, with the right reason for each.'),
   ap=('App del equipo', 'Team app', 'Agenda, tareas y avisos de cada persona del equipo en su móvil.', 'Each team member’s schedule, tasks and alerts on their phone.'), hi=['as', 'rm', 're']),
}

PK = [  # (id, es, en, es desc, en desc, módulos)
 ('e', 'Esencial', 'Essential', 'Para empezar a recuperar lo que hoy se pierde.', 'To start recovering what is lost today.', ['as', 'rm', 'rv', 'in']),
 ('p', 'Pro', 'Pro', 'El sistema completo con una app a vuestra medida y la web como escaparate.', 'The complete system with an app tailored to you and the web as a showcase.', ['as', 'rm', 're', 'pr', 'rv', 'ap', 'in']),
 ('t', 'Total', 'Total', 'Todo lo anterior más portal del cliente, voz y software a medida de vuestro mayor dolor.', 'Everything above plus customer portal, voice and software built around your biggest pain.', ['as', 'rm', 're', 'pr', 'rv', 'ap', 'pc', 'vz', 'in']),
]

TPL = r'''<!-- nokoko:oferta -->
<section id="oferta" class="nko" aria-label="Oferta">
<style>
.nko{background:var(--bg,#fff);color:var(--ink,#111);font-family:var(--ft,system-ui),system-ui,sans-serif;padding:64px 0 56px;line-height:1.5}
.nko *{box-sizing:border-box}.nko p,.nko h2,.nko h3,.nko span,.nko b,.nko small,.nko div,.nko button{text-transform:none;background-image:none}
.nko .w{max-width:1120px;margin:0 auto;padding:0 20px}
.nko .eb{font:500 12px/1.3 var(--fm,ui-monospace),monospace;text-transform:uppercase;letter-spacing:.12em;color:var(--acc,#06c);margin-bottom:12px}
.nko h2{font:var(--dw,700) clamp(26px,6vw,42px)/1.1 var(--fd,var(--ft,system-ui)),system-ui;letter-spacing:-.015em;margin:0 0 14px;max-width:24ch;color:var(--ink,#111)}
.nko .sub{font-size:16.5px;opacity:.82;max-width:64ch;margin:0 0 26px}
.nko .grid{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
@media(min-width:640px){.nko .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:980px){.nko .grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.nko .c{background:var(--card,#fff);border:1px solid var(--line,rgba(0,0,0,.12));border-radius:var(--r2,16px);padding:16px 16px 18px;position:relative}
.nko .c b{display:block;font:600 16px/1.25 var(--ft,system-ui),system-ui;margin:0 0 6px;padding-right:0}
.nko .c span{font-size:14px;opacity:.78;display:block}
.nko .c.hi{border-color:var(--acc,#06c);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc,#06c) 18%,transparent)}
.nko .tag{display:inline-block;font:500 10.5px/1 var(--fm,ui-monospace),monospace;text-transform:uppercase!important;letter-spacing:.06em;background:var(--acc,#06c);color:var(--onacc,#fff);border-radius:99px;padding:5px 9px;margin-bottom:10px}
.nko .pk{margin-top:34px}
.nko .pk h3{font:600 20px/1.2 var(--ft,system-ui),system-ui;margin:0 0 12px}
.nko .tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.nko .tabs button{flex:1 1 0;min-width:96px;min-height:46px;border:1.5px solid var(--line,rgba(0,0,0,.16));background:var(--card,#fff);color:var(--ink,#111);border-radius:99px;font:600 15px var(--ft,system-ui),system-ui;cursor:pointer;padding:0 14px}
.nko .tabs button.on{background:var(--ink,#111);color:var(--bg,#fff);border-color:var(--ink,#111)}
.nko .box{background:var(--card,#fff);border:1px solid var(--line,rgba(0,0,0,.12));border-radius:var(--r,18px);padding:18px 18px 8px}
.nko .box p{margin:0 0 12px;font-size:15px;opacity:.85}
.nko .box ul{list-style:none;margin:0;padding:0;display:grid;gap:0}
.nko .box li{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px dashed var(--line,rgba(0,0,0,.16));font-size:14.5px}
.nko .box li i{flex:none;width:20px;height:20px;border-radius:50%;background:var(--acc,#06c);color:var(--onacc,#fff);display:grid;place-items:center;font:700 12px/1 system-ui;font-style:normal;margin-top:1px}
.nko .box li.off{opacity:.38}.nko .box li.off i{background:transparent;color:inherit;border:1px solid currentColor}
.nko .note{font-size:13px;opacity:.7;margin:16px 0 0;max-width:80ch}
</style>
<div class="w">
<div class="eb" data-o="eb"></div>
<h2 data-o="h2"></h2>
<p class="sub" data-o="sub"></p>
<div class="grid" id="nkoG"></div>
<div class="pk"><h3 data-o="pkh"></h3><div class="tabs" id="nkoT"></div><div class="box" id="nkoB"></div></div>
<p class="note" data-o="note"></p>
</div>
<script>
(()=>{const D=__DATA__;const S=document.getElementById('oferta');let L='es',cur='p';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(){L=(document.documentElement.lang||'es').slice(0,2)==='en'?'en':'es';const i=L==='es'?0:1;
S.querySelectorAll('[data-o]').forEach(e=>e.textContent=D.t[e.dataset.o][i]);
document.getElementById('nkoG').innerHTML=D.m.map(m=>`<div class="c${D.hi.includes(m.id)?' hi':''}">${D.hi.includes(m.id)?`<span class="tag">${D.rec[i]}</span>`:''}<b>${esc(m.t[i])}</b><span>${esc(m.d[i])}</span></div>`).join('');
document.getElementById('nkoT').innerHTML=D.p.map(p=>`<button type="button" data-p="${p.id}" class="${p.id===cur?'on':''}">${esc(p.t[i])}</button>`).join('');
const P=D.p.find(p=>p.id===cur);
document.getElementById('nkoB').innerHTML=`<p>${esc(P.d[i])}</p><ul>${D.m.map(m=>`<li class="${P.m.includes(m.id)?'':'off'}"><i>${P.m.includes(m.id)?'✓':''}</i><span>${esc(m.t[i])}</span></li>`).join('')}</ul>`;
S.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{cur=b.dataset.p;draw()})}
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});draw()})();
</script>
</section>
<!-- /nokoko:oferta -->
'''

KW = {'dental': r'dental|dentist|odont|implant|ortodon', 'fisio': r'fisio|osteo|terapia|rehabilit|postural|podolog', 'vet': r'veterin|mascota',
      'gimnasio': r'gimnas|entrenamiento personal|pilates|crossfit', 'inmobiliaria': r'inmobil|vivienda|propiedad',
      'academia': r'academ|alumn|matr[ií]cula|profesor', 'estetica': r'est[eé]tic|esthetic|l[aá]ser|depil|cirug[ií]a pl|belleza|botox'}

def classify(html, slug):
    text = re.sub(r'<!-- nokoko:oferta -->.*?<!-- /nokoko:oferta -->', ' ', html, flags=re.S).lower()
    cnt = {k: len(re.findall(v, text + ' ' + slug.lower())) for k, v in KW.items()}
    k, n = max(cnt.items(), key=lambda kv: kv[1])
    return k if n >= 4 else 'gen'

def short_of(html, slug):
    m = re.search(r'<title>(.*?)</title>', html, re.S)
    s = (m.group(1) if m else slug)
    return re.split(r'\s[·|—–-]\s', s)[0].strip()[:40]

def build(folder):
    p = ROOT / folder / 'index.html'; s = p.read_text(encoding='utf8')
    key = classify(s, folder); sc = SEC[key]; sh = short_of(s, folder)
    mods = []
    for (i, te, tn, de, dn) in MODS:
        if i == 're': te, tn, de, dn = sc['re'][0], sc['re'][1], sc['re'][2], sc['re'][3]
        if i == 'ap': te, tn, de, dn = sc['ap'][0], sc['ap'][1], sc['ap'][2], sc['ap'][3]
        mods.append(dict(id=i, t=[te, tn], d=[de, dn]))
    nes, nen = sc['n']
    data = dict(
        t=dict(eb=['Más que un asistente', 'More than an assistant'],
               h2=[f'Un sistema completo para {sh}, no un chatbot', f'A complete system for {sh}, not a chatbot'],
               sub=[f'Cada módulo recupera dinero o libera tiempo con vuestros {nes}. Los marcados son los que más encajan con vuestro caso; se activan solo los que os sirvan.',
                    f'Every module recovers money or frees time with your {nen}. The highlighted ones fit your case best; you only switch on what is useful.'],
               pkh=['Tres formas de empezar', 'Three ways to start'],
               note=['El alcance y el precio se ajustan a lo que necesitéis y se concretan por mensaje, sin compromiso. Las apps funcionan desde el navegador y se añaden a la pantalla de inicio del móvil, sin pasar por las tiendas de aplicaciones.',
                     'Scope and price adapt to what you need and are agreed by message, no commitment. The apps run in the browser and are added to the phone’s home screen, with no app-store step.']),
        rec=['Recomendado', 'Recommended'], hi=sc['hi'], m=mods,
        p=[dict(id=i, t=[te, tn], d=[de, dn], m=ms) for (i, te, tn, de, dn, ms) in PK])
    html = TPL.replace('__DATA__', json.dumps(data, ensure_ascii=False))
    s = re.sub(r'<!-- nokoko:oferta -->.*?<!-- /nokoko:oferta -->\n?', '', s, flags=re.S)
    assert MARK in s, folder
    s = s.replace(MARK, html + MARK, 1)
    p.write_text(s, encoding='utf8')
    return folder, key

def targets():
    out = []
    for d in sorted(ROOT.iterdir()):
        f = d / 'index.html'
        if f.is_file() and MARK in f.read_text(encoding='utf8') and 'id="jobs"' in f.read_text(encoding='utf8'):
            out.append(d.name)
    return out

if __name__ == '__main__':
    for f in (sys.argv[1:] or targets()):
        print('ok', *build(f))
