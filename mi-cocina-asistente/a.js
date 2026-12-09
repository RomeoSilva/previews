(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let LANG=(()=>{try{const s=localStorage.getItem('mc_lang');if(s)return s}catch(e){}return (navigator.language||'es').slice(0,2)==='es'?'es':'en'})();
const L=(es,en)=>LANG==='en'?en:es;
const fmt=n=>Math.round(n).toLocaleString(LANG==='en'?'en-GB':'es-ES');
function applyLang(){document.documentElement.lang=LANG;
 $$('[data-en]').forEach(el=>{if(el.dataset.es==null)el.dataset.es=el.innerHTML;el.innerHTML=LANG==='en'?el.dataset.en:el.dataset.es});
 $$('[data-en-ph]').forEach(el=>{if(el.dataset.esPh==null)el.dataset.esPh=el.placeholder;el.placeholder=LANG==='en'?el.dataset.enPh:el.dataset.esPh});
 $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===LANG));render()}
$$('.lang button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;try{localStorage.setItem('mc_lang',LANG)}catch(e){}applyLang()});
const modal=$('#modal');function demo(t1,t2,pre){$('#mt1').textContent=t1;$('#mt2').textContent=t2;const p=$('#mpre');if(pre){p.hidden=false;p.textContent=pre}else p.hidden=true;modal.classList.add('open')}
$('#mok').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};

/* ---- calculadora ---- */
const C=[
 {k:'h',es:'Horas a la semana en avisos, llamadas repetidas y apuntar cosas',en:'Hours a week on notices, repeated calls and note-taking',min:0,max:40,step:1,v:15,u:'h'},
 {k:'e',es:'Coste de una hora de trabajo del equipo',en:'Cost of one hour of team work',min:8,max:30,step:1,v:14,u:'€'},
 {k:'m',es:'Consultas a la semana que hoy no se contestan a tiempo (fuera de horario o llamadas perdidas)',en:'Enquiries a week that are not answered in time today (outside hours or missed calls)',min:0,max:40,step:1,v:6,u:''},
 {k:'r',es:'De ellas, las que el asistente recupera',en:'Of those, the ones the assistant wins back',min:0,max:100,step:5,v:40,u:'%'},
 {k:'c',es:'De las recuperadas, las que acaban comprando',en:'Of the recovered ones, those who end up buying',min:0,max:50,step:1,v:10,u:'%'},
 {k:'p',es:'Presupuestos al mes que se quedan sin respuesta',en:'Quotes a month that get no reply',min:0,max:60,step:1,v:20,u:''},
 {k:'s',es:'De ellos, los que se cierran con seguimiento automático',en:'Of those, the ones closed with automatic follow-up',min:0,max:30,step:1,v:2,u:'%'},
 {k:'t',es:'Lo que deja cada cliente de cocina',en:'What each kitchen customer brings in',min:2000,max:15000,step:500,v:5500,u:'€'},
 {k:'q',es:'Cuota mensual de ejemplo del asistente y la app',en:'Example monthly fee for the assistant and app',min:0,max:800,step:10,v:260,u:'€',fee:1}
];
const V={};C.forEach(c=>V[c.k]=c.v);
function buildCtl(){
 $('#ctl').innerHTML=C.map(c=>'<div class="c"><p><span>'+L(c.es,c.en)+'<small>'+L(c.fee?'a acordar':'supuesto',c.fee?'to agree':'assumption')+'</small></span><b id="v_'+c.k+'"></b></p><input class="rng" type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+V[c.k]+'" data-k="'+c.k+'"></div>').join('');
 $$('#ctl input').forEach(i=>i.oninput=()=>{V[i.dataset.k]=+i.value;calc()});calc()}
function calc(){
 C.forEach(c=>{const e=$('#v_'+c.k);if(e)e.textContent=(c.u==='€'?fmt(V[c.k])+' €':V[c.k]+(c.u?' '+c.u:''))});
 const t=V.h*52*V.e,k1=V.m*52*(V.r/100)*(V.c/100),k2=V.p*12*(V.s/100),k=k1+k2,f=k*V.t,fee=V.q*12,tot=t+f;
 $('#rT').textContent=fmt(t)+' €';$('#rK').textContent=(Math.round(k*10)/10).toLocaleString(LANG==='en'?'en-GB':'es-ES');$('#rF').textContent=fmt(f)+' €';$('#rN').textContent=fmt(tot-fee)+' €';
 const need=V.t>0?fee/V.t:0;
 $('#rP').textContent=L(need<=1?'La cuota de ejemplo ('+fmt(fee)+' €/año) se paga con una sola cocina al año.':'La cuota de ejemplo ('+fmt(fee)+' €/año) se paga con '+(Math.round(need*10)/10)+' cocinas al año.',need<=1?'The example fee ('+fmt(fee)+' €/year) is paid back by a single kitchen a year.':'The example fee ('+fmt(fee)+' €/year) is paid back by '+(Math.round(need*10)/10)+' kitchens a year.');
 $('#rNote').textContent=L('Tiempo: horas × 52 × coste/hora. Clientes: consultas × 52 × % recuperado × % que compra, más presupuestos × 12 × % cerrado. Facturación: clientes × lo que deja cada uno. No son datos de Mi Cocina: son suposiciones que podéis cambiar con vuestras cifras reales; el resultado real depende de ellas y no está garantizado.','Time: hours × 52 × cost/hour. Customers: enquiries × 52 × % won back × % who buy, plus quotes × 12 × % closed. Turnover: customers × what each one brings in. These are not Mi Cocina data: they are assumptions you can change with your real figures; the real result depends on them and is not guaranteed.')}

/* ---- asistente ---- */
const MS=[
 ['','Hola 👋 Soy el asistente de Mi Cocina. La tienda abre mañana a las 10:00, pero puedo ayudarte ahora. ¿Qué cocina tienes en mente?','Hi 👋 I’m the Mi Cocina assistant. The shop opens tomorrow at 10:00, but I can help you now. What kind of kitchen do you have in mind?','23:40'],
 ['me','Hola, quiero reformar mi cocina en Huelin. ¿Podéis venir a medir?','Hi, I want to redo my kitchen in Huelin. Can you come and measure?','23:41'],
 ['','Sí, Manuel Antonio va a tu casa a medir, a veces el mismo día de la visita a la tienda. ¿Te va bien el martes a las 10:30 o prefieres la tarde?','Yes, Manuel Antonio comes to your home to measure, sometimes the same day as the shop visit. Does Tuesday at 10:30 suit you, or do you prefer the afternoon?','23:41'],
 ['me','Martes a las 10:30 perfecto','Tuesday at 10:30 is perfect','23:42'],
 ['','✅ Anotado: <b>martes, 10:30</b>. Les paso tu nombre, tu zona y lo que me has contado a María y a Manuel Antonio. Mañana a primera hora lo verán. 🙌','✅ Done: <b>Tuesday, 10:30</b>. I’m passing your name, your area and what you told me to María and Manuel Antonio. They’ll see it first thing tomorrow. 🙌','23:42']
];
const QA=[
 ['¿Cuánto tarda una cocina?','How long does a kitchen take?','Depende del modelo, pero cumplimos el plazo que te damos al firmar, y muchas veces lo adelantamos. 🙂','It depends on the model, but we keep the date we give you when you sign, and often deliver earlier. 🙂'],
 ['¿Se puede financiar?','Can I pay in instalments?','Sí, podemos financiar una parte de la cocina. Te lo explicamos en la tienda sin compromiso.','Yes, we can finance part of the kitchen. We’ll explain it at the shop, no commitment.'],
 ['¿Incluís electrodomésticos?','Do you include appliances?','Sí: muebles, electrodomésticos, encimera, fregadero y grifo, y coordinamos montadores, fontanero y marmolista.','Yes: furniture, appliances, worktop, sink and taps, and we coordinate fitters, plumber and stonemason.'],
 ['¿Qué horario tenéis?','What are your hours?','De lunes a viernes, de 10:00 a 14:00 y de 17:00 a 20:30, en C. Héroe de Sostoa, 82. ¿Te reservo una visita?','Monday to Friday, 10:00–14:00 and 17:00–20:30, at C. Héroe de Sostoa, 82. Shall I book you a visit?']
];
let ex=[];
function buildMsgs(){const el=$('#msgs');el.innerHTML=MS.map(m=>'<div class="msg '+(m[0]||'bot')+'">'+L(m[1],m[2])+'<small>'+m[3]+(m[0]?' ✓✓':'')+'</small></div>').join('')+ex.map(m=>'<div class="msg '+m.c+'"></div>').join('');
 $$('#msgs .msg').slice(MS.length).forEach((d,i)=>{d.textContent=ex[i].t;});
 $('#qs').innerHTML=QA.map((q,i)=>'<button data-i="'+i+'">'+L(q[0],q[1])+'</button>').join('');
 $$('#qs button').forEach(b=>b.onclick=()=>{const q=QA[+b.dataset.i];push('me',L(q[0],q[1]));setTimeout(()=>push('bot',L(q[2],q[3])),600)});if(ex.length)el.scrollTop=el.scrollHeight}
function push(c,t){ex.push({c,t});buildMsgs()}
$('#wi').onsubmit=e=>{e.preventDefault();const v=$('#win').value.trim();if(!v)return;$('#win').value='';push('me',v);setTimeout(()=>push('bot',L('En la versión real te contesto con la información de Mi Cocina. Si prefieres, te paso con María o Manuel Antonio.','In the real version I answer with Mi Cocina’s information. If you prefer, I’ll put you through to María or Manuel Antonio.')),600)};

/* ---- apps ---- */
$$('#tabs button').forEach(b=>b.onclick=()=>{$$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));$('#pc').classList.toggle('on',b.dataset.t==='c');$('#pe').classList.toggle('on',b.dataset.t==='e')});
function render(){buildCtl();buildMsgs();window.APPS&&APPS.render()}
applyLang();
})();
