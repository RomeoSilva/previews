(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let EN=false;
const T=(es,en)=>EN?en:es;

/* ---------- i18n ---------- */
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
function setLang(en){EN=en;document.documentElement.lang=en?'en':'es';
 $$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);
 $$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);
 $('#lang').textContent=en?'ES':'EN';buildChips();buildDays();renderSlots();splitWords();carLabel();
 if(lastScan)showResult(lastScan,false);}
$('#lang').onclick=()=>setLang(!EN);
if(/^en/i.test(navigator.language||'')&&!/es/i.test(navigator.language))setTimeout(()=>setLang(true),0);

/* ---------- nav ---------- */
const nav=$('#nav');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});
$('#burger').onclick=()=>document.body.classList.toggle('menu');
$$('#drawer a').forEach(a=>a.onclick=()=>document.body.classList.remove('menu'));

/* ---------- hero slider ---------- */
const S=$$('.slide'),H=$$('.ht'),D=$$('#dashes i');let si=0,st;
function go(n){S[si].classList.remove('on');H[si].classList.remove('on');D.forEach((d,i)=>{d.classList.remove('on');d.classList.toggle('done',i<n)});
 si=(n+S.length)%S.length;S[si].classList.add('on');H[si].classList.add('on');
 const d=D[si];d.classList.remove('done');void d.offsetWidth;d.classList.add('on');
 $('#sn').textContent=String(si+1).padStart(2,'0');clearTimeout(st);st=setTimeout(()=>go(si+1),7000);}
D.forEach((d,i)=>d.onclick=()=>go(i));go(0);

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.sec-head,.case,.row-head,.svc li,.facts div,.pro li,.bform,.faq details,.split>div:first-child').forEach(e=>{e.classList.add('rv');io.observe(e)});

/* ---------- statement words ---------- */
let W=[];
function splitWords(){const h=$('#words');h.innerHTML=h.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');W=$$('#words .w');}
splitWords();

/* ---------- counters ---------- */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.to,dec=+(el.dataset.dec||0),t0=performance.now();
 const f=t=>{const p=Math.min(1,(t-t0)/1400),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);cio.unobserve(el)}),{threshold:.6});
$$('.num').forEach(n=>cio.observe(n));

/* ---------- diagnosis console ---------- */
const IC={eng:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10h3l2-3h6v3h3v6h-3v2H9l-2-3H4z"/></svg>',
brk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/></svg>',
tmp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v11"/><circle cx="12" cy="17" r="3"/><path d="M15 7h3M15 10h3"/></svg>',
bat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="18" height="12" rx="1"/><path d="M7 4v3M17 4v3M7 13h3M15.5 11.5v3M14 13h3"/></svg>',
snd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',
ac:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9"/></svg>',
vib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12h3l2-5 4 10 3-8 2 3h4"/></svg>',
smk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 18c-2 0-3-1.5-3-3s1.2-2.6 2.6-2.9C7 9.5 9 8 11.5 8c2.2 0 4 1.3 4.6 3.2C18 11.3 20 12.7 20 15s-1.5 3-3 3z"/></svg>'};
const SY=[
 {k:'eng',es:'Testigo de motor encendido',en:'Engine warning light',c:[['Sensor (sonda lambda / caudalímetro)','Sensor (lambda / MAF)',62],['Válvula EGR o FAP obstruido','Clogged EGR or DPF',48],['Bobina o bujía de encendido','Ignition coil or spark plug',31]],u:'mid',t:['30–60 min','30–60 min'],p:'45–90 €'},
 {k:'brk',es:'Ruido o vibración al frenar',en:'Noise or judder when braking',c:[['Pastillas de freno gastadas','Worn brake pads',71],['Discos alabeados','Warped discs',52],['Pinza agarrotada','Seized caliper',22]],u:'hi',t:['20–30 min','20–30 min'],p:'90–260 €'},
 {k:'tmp',es:'Se calienta o pierde agua',en:'Overheating or losing coolant',c:[['Fuga en manguito o radiador','Hose or radiator leak',58],['Termostato defectuoso','Faulty thermostat',44],['Bomba de agua','Water pump',33]],u:'hi',t:['45–90 min','45–90 min'],p:'60–380 €'},
 {k:'bat',es:'No arranca o arranca mal',en:'Will not start or starts badly',c:[['Batería descargada o al final de su vida','Flat or ageing battery',64],['Motor de arranque','Starter motor',36],['Alternador que no carga','Alternator not charging',29]],u:'mid',t:['20–40 min','20–40 min'],p:'40–320 €'},
 {k:'snd',es:'Ruido raro al circular',en:'Strange noise while driving',c:[['Rodamiento de rueda','Wheel bearing',47],['Silentblocks o rótulas','Bushings or ball joints',41],['Escape suelto','Loose exhaust',26]],u:'mid',t:['30–45 min','30–45 min'],p:'60–240 €'},
 {k:'ac',es:'El aire no enfría',en:'A/C not cooling',c:[['Falta de gas refrigerante','Low refrigerant',66],['Fuga en el circuito','Leak in the circuit',39],['Compresor o embrague','Compressor or clutch',21]],u:'lo',t:['30 min','30 min'],p:'50–180 €'},
 {k:'vib',es:'Tirones o pierde potencia',en:'Jerking or loss of power',c:[['Turbo o manguito de admisión','Turbo or intake hose',49],['Inyectores sucios','Dirty injectors',42],['Filtro de combustible','Fuel filter',30]],u:'mid',t:['45–90 min','45–90 min'],p:'60–450 €'},
 {k:'smk',es:'Humo por el escape',en:'Smoke from the exhaust',c:[['Consumo de aceite (segmentos/retenes)','Oil burning (rings/seals)',38],['Junta de culata','Head gasket',27],['Inyección o turbo','Injection or turbo',35]],u:'hi',t:['60–90 min','60–90 min'],p:'80–600 €'}];
const sel=new Set();
function buildChips(){$('#chips').innerHTML=SY.map((s,i)=>`<button type="button" class="chip${sel.has(i)?' on':''}" data-i="${i}">${IC[s.k]}${EN?s.en:s.es}</button>`).join('');
 $$('#chips .chip').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);c.classList.toggle('on');$('#scan').disabled=!sel.size;});}
buildChips();
const car={brand:'',model:'',year:'',fuel:''};
function carLabel(){const l=$('#car-label');if(car.brand){l.textContent=[car.brand,car.model,car.year,car.fuel].filter(Boolean).join(' · ');$('#c-car').classList.add('ready')}else l.textContent=T('Tu coche (opcional: rellénalo arriba)','Your car (optional: fill it in above)');}
carLabel();
$('#find').onsubmit=e=>{e.preventDefault();car.brand=$('#f-brand').value;car.model=$('#f-model').value.trim();car.year=$('#f-year').value.trim();car.fuel=$('#f-fuel').selectedOptions[0].textContent;carLabel();
 $('#diagnosis').scrollIntoView({behavior:'smooth'});const l=$('#log');l.innerHTML=`<span class="dim">&gt; ${T('Vehículo registrado','Vehicle registered')}: ${car.brand} ${car.model} ${car.year}</span>\n<span class="dim">&gt; ${T('Marca los síntomas para continuar…','Select symptoms to continue…')}</span>`;};
const clk=()=>{const d=new Date();$('#clock').textContent=d.toTimeString().slice(0,8)};setInterval(clk,1000);clk();
let lastScan=null,busy=false;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
$('#scan').onclick=async()=>{if(busy||!sel.size)return;busy=true;$('#result').hidden=true;const L=$('#log');L.innerHTML='';
 const add=async(t,c='',ms=420)=>{L.innerHTML+=`<span class="${c}">${t}</span>\n`;await wait(ms)};
 await add('> '+T('Conectando con la centralita (OBD-II)…','Connecting to ECU (OBD-II)…'),'dim',600);
 await add('> '+T('Protocolo ISO 15765-4 CAN · 500 kbps','Protocol ISO 15765-4 CAN · 500 kbps'),'dim');
 await add('> '+T('Leyendo códigos de avería…','Reading fault codes…'));
 const codes={eng:'P0171',brk:'C1145',tmp:'P0217',bat:'P0562',snd:'—',ac:'B1260',vib:'P0299',smk:'P0401'};
 for(const i of sel){const s=SY[i];await add(`  ${codes[s.k]}  ${EN?s.en:s.es}`,s.u==='hi'?'err':'warn',380)}
 await add('> '+T('Cruzando síntomas con 1.200+ reparaciones…','Cross-checking symptoms with 1,200+ repairs…'),'',700);
 await add('> '+T('Análisis completado ✓','Analysis complete ✓'),'',300);
 lastScan=[...sel];showResult(lastScan,true);busy=false;};
function showResult(ids,anim){const items=ids.map(i=>SY[i]);const all={};items.forEach(s=>s.c.forEach(c=>{const k=EN?c[1]:c[0];all[k]=Math.max(all[k]||0,c[2])}));
 const top=Object.entries(all).sort((a,b)=>b[1]-a[1]).slice(0,4);
 const urg=items.some(s=>s.u==='hi')?'hi':items.some(s=>s.u==='mid')?'mid':'lo';
 const UL={hi:T('Urgencia alta · no lo dejes','High urgency · do not wait'),mid:T('Urgencia media','Medium urgency'),lo:T('Urgencia baja','Low urgency')};
 const b=$('#r-urg');b.className='badge '+urg;b.textContent=UL[urg];
 $('#r-causes').innerHTML=top.map(([k,v])=>`<li><span>${k}</span><em>${v}%</em><i><b data-w="${v}"></b></i></li>`).join('');
 $('#r-time').textContent=items.length>1?T('60–90 min','60–90 min'):(EN?items[0].t[1]:items[0].t[0]);
 const lo=Math.min(...items.map(s=>+s.p.split('–')[0])),hi=Math.max(...items.map(s=>+s.p.split('–')[1].replace(/\D/g,'')));
 $('#r-price').textContent=`${lo}–${hi} €`;
 $('#result').hidden=false;requestAnimationFrame(()=>$$('#r-causes b').forEach(x=>x.style.width=x.dataset.w+'%'));
 const txt=items.map(s=>EN?s.en:s.es).join(', ');$('#b-msg').value=(car.brand?`${car.brand} ${car.model} ${car.year} — `:'')+txt;if(car.brand)$('#b-car').value=`${car.brand} ${car.model}`.trim();}

/* ---------- cases arrows ---------- */
const tr=$('#ctrack');$('#cnext').onclick=()=>tr.scrollBy({left:tr.clientWidth*.7});$('#cprev').onclick=()=>tr.scrollBy({left:-tr.clientWidth*.7});

/* ---------- services hover image ---------- */
const fl=$('#svcf'),fi=fl.querySelector('img');let mx=0,my=0,fx=0,fy=0;
$$('#svc li').forEach(li=>{li.onmouseenter=()=>{fi.src=li.dataset.img;fl.classList.add('on')};li.onmouseleave=()=>fl.classList.remove('on')});
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY},{passive:true});

/* ---------- chat demo ---------- */
const CH=()=>[
 {t:T('Hola 👋 Hemos recibido tu Seat León. Te avisamos en cada paso.','Hi 👋 We have received your Seat León. We will update you at every step.'),h:'09:02'},
 {t:T('🔍 Diagnosis en curso. Fran está revisándolo.','🔍 Diagnosis in progress. Fran is checking it.'),h:'09:40'},
 {t:T('📋 Presupuesto: sustituir sonda lambda + mano de obra.<br><b>148 €</b> IVA incl. (ejemplo)','📋 Quote: replace lambda sensor + labour.<br><b>€148</b> VAT incl. (example)'),h:'10:15',acts:[T('✅ Aprobar','✅ Approve'),T('📞 Llamar','📞 Call')]},
 {t:T('Aprobado 👍','Approved 👍'),h:'10:17',me:1},
 {t:T('🔧 En reparación','🔧 Repair in progress'),h:'11:30',bar:1},
 {t:T('✅ ¡Listo para recoger! Hasta las 19:30.','✅ Ready to collect! Until 19:30.'),h:'13:05',doc:T('Factura_AVS_2041.pdf','Invoice_AVS_2041.pdf')}];
const chat=$('#chat'),stp=$$('#tsteps li');let chatRun=false;
async function runChat(){if(chatRun)return;chatRun=true;
 while(true){chat.innerHTML='';stp.forEach(s=>s.classList.remove('on'));const M=CH();let si2=0;
  for(const m of M){if(!m.me){const ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';chat.appendChild(ty);await wait(900);ty.remove();}
   const d=document.createElement('div');d.className='msg'+(m.me?' me':'');d.innerHTML=m.t+(m.acts?`<div class="acts">${m.acts.map(a=>`<span>${a}</span>`).join('')}</div>`:'')+(m.bar?'<div class="bar"><i></i></div>':'')+(m.doc?`<div class="doc">📄 ${m.doc}</div>`:'')+`<small>${m.h}</small>`;
   chat.appendChild(d);if(!m.me){stp[Math.min(si2,stp.length-1)].classList.add('on');si2++;}
   while(chat.scrollHeight>chat.clientHeight&&chat.children.length>1)chat.removeChild(chat.firstChild);await wait(1500);}
  await wait(3500);}}
new IntersectionObserver(es=>{if(es[0].isIntersecting)runChat()},{threshold:.3}).observe($('.phone'));

/* ---------- quotes ---------- */
const Q=$$('#quotes q');let qi=0;setInterval(()=>{Q[qi].classList.remove('on');qi=(qi+1)%Q.length;Q[qi].classList.add('on')},4800);

/* ---------- booking ---------- */
let dSel=0,sSel=null;
function buildDays(){const out=[];let d=new Date();d.setDate(d.getDate()+1);
 while(out.length<5){if(d.getDay()%6)out.push(new Date(d));d.setDate(d.getDate()+1);}
 const dn=EN?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
 $('#days').innerHTML=out.map((x,i)=>`<button type="button" class="day${i===dSel?' on':''}" data-i="${i}" data-d="${x.toISOString().slice(0,10)}"><small>${dn[x.getDay()]}</small><b>${x.getDate()}</b></button>`).join('');
 $$('#days .day').forEach(b=>b.onclick=()=>{dSel=+b.dataset.i;sSel=null;$$('#days .day').forEach(x=>x.classList.toggle('on',x===b));renderSlots()});}
function renderSlots(){const base=['08:30','09:30','10:30','11:30','12:30','16:00','17:00','18:00'];const busyS=[(dSel*3+1)%8,(dSel*5+4)%8];
 $('#slots').innerHTML=base.map((h,i)=>`<button type="button" class="slot${busyS.includes(i)?' off':''}${sSel===h?' on':''}">${h}</button>`).join('');
 $$('#slots .slot').forEach(b=>b.onclick=()=>{sSel=b.textContent;$$('#slots .slot').forEach(x=>x.classList.toggle('on',x===b))});}
buildDays();renderSlots();
$('#bform').onsubmit=e=>{e.preventDefault();const d=$('#days .day.on');const ok=$('#okmsg');
 if(!sSel){ok.hidden=false;ok.innerHTML=T('Elige una hora 👆','Pick a time 👆');return;}
 ok.hidden=false;ok.innerHTML=`<b>${T('Cita solicitada','Appointment requested')} ✓</b><br>${d.querySelector('small').textContent} ${d.querySelector('b').textContent} · ${sSel} · ${$('#b-car').value}<br>${T('En la web final te llega la confirmación por WhatsApp al momento y un recordatorio el día antes.','On the final website you get an instant WhatsApp confirmation and a reminder the day before.')}`;};

/* ---------- scroll-driven ---------- */
const strip=$('#strip'),det=$('.detail'),pl=$('#pfill'),proc=$('.process'),PL=$$('.pro li'),shopI=$('[data-par]'),stm=$('.statement');
function tick(){const vh=innerHeight;
 if(W.length){const r=stm.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height*.75)));const n=Math.round(p*W.length);W.forEach((w,i)=>w.classList.toggle('on',i<n));}
 if(innerWidth>620){const r=det.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh-r.top)/(r.height+vh)));const max=strip.scrollWidth-innerWidth+innerWidth*.08;strip.style.transform=`translate3d(${-p*max}px,0,0)`;
  strip.querySelectorAll('img').forEach((im,i)=>im.style.transform=`scale(1.15) translate3d(${(p-.5)*-40}px,0,0)`);}
 {const r=proc.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh*.8-r.top)/(r.height*.6)));pl.style.width=(p*100)+'%';PL.forEach((li,i)=>li.classList.toggle('on',p>=i/(PL.length-1)-.02));}
 if(shopI){const r=shopI.parentElement.getBoundingClientRect();shopI.style.transform=`translate3d(0,${(r.top+r.height/2-vh/2)*-.12}px,0)`;}
 fx+=(mx-fx)*.15;fy+=(my-fy)*.15;fl.style.left=fx+'px';fl.style.top=fy+'px';
 requestAnimationFrame(tick);}
requestAnimationFrame(tick);
})();
