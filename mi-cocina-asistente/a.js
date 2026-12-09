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
 {k:'h',es:'Horas a la semana en avisos y llamadas repetidas',en:'Hours a week on repeated calls and notices',min:0,max:30,step:1,v:8,sup:1,u:'h'},
 {k:'e',es:'Coste de una hora de trabajo del equipo',en:'Cost of one hour of team work',min:8,max:30,step:1,v:13,sup:1,u:'€',note:1},
 {k:'m',es:'Mensajes a la semana que llegan fuera de horario',en:'Messages a week outside opening hours',min:0,max:40,step:1,v:6,sup:1,u:''},
 {k:'r',es:'De ellos, los que se pierden por no contestar a tiempo',en:'Of those, the ones lost by not answering in time',min:0,max:100,step:5,v:15,sup:1,u:'%'},
 {k:'c',es:'De los rescatados, los que acaban comprando',en:'Of the rescued ones, those who end up buying',min:0,max:50,step:1,v:10,sup:1,u:'%'},
 {k:'t',es:'Importe medio de una cocina',en:'Average amount of a kitchen',min:2000,max:15000,step:500,v:6000,sup:1,u:'€'},
 {k:'q',es:'Cuota mensual de ejemplo del asistente y la app',en:'Example monthly fee for the assistant and app',min:0,max:800,step:25,v:250,sup:1,u:'€',fee:1}
];
const V={};C.forEach(c=>V[c.k]=c.v);
function buildCtl(){
 $('#ctl').innerHTML=C.map(c=>'<div class="c"><p><span>'+L(c.es,c.en)+'<small>'+L(c.fee?'a acordar':'supuesto',c.fee?'to agree':'assumption')+'</small></span><b id="v_'+c.k+'"></b></p><input class="rng" type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+V[c.k]+'" data-k="'+c.k+'"></div>').join('');
 $$('#ctl input').forEach(i=>i.oninput=()=>{V[i.dataset.k]=+i.value;calc()});calc()}
function calc(){
 C.forEach(c=>{const e=$('#v_'+c.k);if(e)e.textContent=(c.u==='€'?fmt(V[c.k])+' €':V[c.k]+(c.u?' '+c.u:''))});
 const t=V.h*52*V.e,f=V.m*52*(V.r/100)*(V.c/100)*V.t,n=t-V.q*12;
 $('#rT').textContent=fmt(t)+' €';$('#rF').textContent=fmt(f)+' €';$('#rN').textContent=(n<0?'−':'')+fmt(Math.abs(n))+' €';
 $('#rNote').textContent=L('Cálculo: horas × 52 semanas × coste/hora. Facturación: mensajes × 52 × % perdidos × % que compra × importe. No son datos de Mi Cocina: son suposiciones que podéis cambiar. El resultado real depende de vuestros datos y no está garantizado.','Calculation: hours × 52 weeks × cost per hour. Turnover: messages × 52 × % lost × % who buy × amount. These are not Mi Cocina data: they are assumptions you can change. The real result depends on your data and is not guaranteed.')}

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
const TL=[['d','Medición confirmada','Measuring confirmed'],['d','Diseño 3D y presupuesto aprobados','3D design and quote approved'],['n','En fábrica · sale el jueves','In the workshop · leaves on Thursday'],['','Montaje: David y su equipo','Fitting: David and his team'],['','Reseña en Google','Google review']];
function buildTl(){$('#tl').innerHTML=TL.map((s,i)=>'<div class="'+s[0]+'"><i>'+(s[0]==='d'?'✓':i+1)+'</i><span>'+L(s[1],s[2])+'</span></div>').join('')}
const CK=[['Pilar o columna','Pillar or column'],['Techo desnivelado','Uneven ceiling'],['Toma de agua','Water point'],['Desagüe','Drain'],['Gas','Gas'],['Campana a exterior','Hood to outside']];const on=new Set(['Techo desnivelado','Toma de agua']);
function buildChk(){$('#chk').innerHTML=CK.map(c=>'<button class="'+(on.has(c[0])?'on':'')+'" data-k="'+c[0]+'">'+L(c[0],c[1])+'</button>').join('');$$('#chk button').forEach(b=>b.onclick=()=>{on.has(b.dataset.k)?on.delete(b.dataset.k):on.add(b.dataset.k);buildChk();plan()})}
function plan(){const A=+$('#mA').value||0,B=+$('#mB').value||0,H=+$('#mH').value||0,V=+$('#mV').value||0;
 const bad=(H<1800||H>4000)||(V>=H)||A<500||B<500||A>9000||B>9000;
 $('#mV').classList.toggle('bad',V>=H&&H>0);$('#mH').classList.toggle('bad',H<1800||H>4000);
 const mx=Math.max(A,B,1),s=170/mx,w=A*s,h=B*s,x=(300-w)/2,y=(200-h)/2+4;
 let sv='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#fff" stroke="#121212" stroke-width="2"/>';
 sv+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="14" fill="#8cc63f" opacity=".85"/><rect x="'+x+'" y="'+y+'" width="14" height="'+h+'" fill="#8cc63f" opacity=".85"/>';
 if(on.has('Pilar o columna'))sv+='<rect x="'+(x+w-24)+'" y="'+(y+h-24)+'" width="18" height="18" fill="#555"/>';
 if(on.has('Toma de agua'))sv+='<circle cx="'+(x+w*.5)+'" cy="'+(y+7)+'" r="5" fill="#3b82f6"/>';
 if(on.has('Desagüe'))sv+='<circle cx="'+(x+w*.5+16)+'" cy="'+(y+7)+'" r="4" fill="#64748b"/>';
 if(on.has('Gas'))sv+='<circle cx="'+(x+w*.8)+'" cy="'+(y+7)+'" r="4" fill="#f39200"/>';
 sv+='<text x="150" y="'+(y-3)+'" font-size="11" text-anchor="middle" fill="#121212" font-family="Inter">'+A+' mm</text>';
 sv+='<text x="'+(x-4)+'" y="'+(y+h/2)+'" font-size="11" text-anchor="end" fill="#121212" font-family="Inter" transform="rotate(-90 '+(x-4)+' '+(y+h/2)+')">'+B+' mm</text>';
 $('#mplan').innerHTML=sv;
 let msg='';if(V>=H&&H>0)msg=L('La ventana no puede estar más alta que el techo.','The window can’t be higher than the ceiling.');else if(H<1800||H>4000)msg=L('Altura de techo fuera de lo normal: revisa la cifra.','Ceiling height looks off: check the figure.');else if(A<500||B<500||A>9000||B>9000)msg=L('Pared fuera de lo normal: revisa la cifra.','Wall length looks off: check the figure.');
 let w2=$('#wn');if(!w2){w2=document.createElement('div');w2.id='wn';w2.className='warn';$('#chk').after(w2)}w2.textContent=msg;return !msg}
['#mA','#mB','#mH','#mV'].forEach(s=>$(s).oninput=plan);
$('#sv').onclick=()=>{if(!plan()){demo(L('Revisa una cifra','Check a figure'),L('Hay una medida que parece rara; corrígela antes de guardar.','One figure looks odd; fix it before saving.'));return}
 const A=$('#mA').value,B=$('#mB').value,H=$('#mH').value,V=$('#mV').value;
 demo(L('Medición guardada','Measurement saved'),L('Llega a diseño y a taller a la vez, y el cliente recibe este aviso:','It reaches design and the workshop at once, and the customer gets this notice:'),L('Hola Laura 👋 Medición hecha ✅\nPared A '+A+' mm · Pared B '+B+' mm · techo '+H+' mm · ventana a '+V+' mm.\nMaría te enseña el diseño 3D en cuanto lo tenga.','Hi Laura 👋 Measuring done ✅\nWall A '+A+' mm · Wall B '+B+' mm · ceiling '+H+' mm · window at '+V+' mm.\nMaría will show you the 3D design as soon as it is ready.'))};
function render(){buildCtl();buildMsgs();buildTl();buildChk();plan()}
applyLang();
})();
