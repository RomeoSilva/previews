(function(){
var EN=false, WA='34655482762';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(es,en){return EN?en:es};

var nav=$('#nav'); function ns(){nav.classList.toggle('sc',scrollY>30)} addEventListener('scroll',ns,{passive:true}); ns();

$$('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
$('#lang').addEventListener('click',function(){
  EN=!EN; this.textContent=EN?'ES':'EN'; document.documentElement.lang=EN?'en':'es';
  $$('[data-en]').forEach(function(e){e.innerHTML=EN?e.dataset.en:e.dataset.es});
  renderPlan(); renderFood();
});

/* ICONS */
var IC={
 syr:'<path d="M14 4l6 6M17 7l-9 9-3 1 1-3 9-9M11 10l3 3M4 20l3-3"/>',
 chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
 bug:'<ellipse cx="12" cy="13" rx="5" ry="6"/><path d="M12 7V4M8 8 5 5M16 8l3-3M7 13H3M21 13h-4M8 18l-3 3M16 18l3 3"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="M9 12l2 2 4-4"/>',
 steth:'<path d="M6 3v6a5 5 0 0 0 10 0V3M11 14v2a4 4 0 0 0 8 0v-3"/><circle cx="19" cy="11" r="2"/>',
 tooth:'<path d="M7 4c-3 0-4 3-3 6 1 2 1 4 2 7 1 3 3 3 3 0l1-3h4l1 3c0 3 2 3 3 0 1-3 1-5 2-7 1-3 0-6-3-6-2 0-3 1-5 1S9 4 7 4Z"/>',
 drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z"/>',
 joint:'<path d="M6 4l5 7M18 20l-5-7"/><circle cx="12" cy="12" r="3"/>',
 scis:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5 20 18M8.5 15.5 20 6"/>'
};
/* PLAN DATA: [icon, es, en, detailEs, detailEn, whenEs, whenEn] */
var P={
 dog:{
  pup:[['syr','Vacunas de cachorro','Puppy vaccines','Varias dosis desde las 6–8 semanas','Several doses from 6–8 weeks','Ahora','Now'],
       ['chip','Microchip','Microchip','Obligatorio, en la primera visita','Mandatory, at the first visit','Ahora','Now'],
       ['shield','Vacuna de la rabia','Rabies vaccine','Obligatoria en Andalucía desde los 3 meses','Mandatory in Andalusia from 3 months','A los 3 meses','At 3 months'],
       ['bug','Desparasitación interna','Internal deworming','Frecuente hasta los 6 meses','Frequent until 6 months','Cada mes','Monthly'],
       ['scis','Primer baño en peluquería','First grooming bath','Para que se acostumbre sin miedo','So they get used to it without fear','Cuando quieras','Anytime']],
  adult:[['syr','Vacuna anual','Yearly vaccine','Recuerdo de la polivalente','Combined booster','Cada año','Yearly'],
       ['shield','Rabia','Rabies','Recuerdo obligatorio en Andalucía','Mandatory booster in Andalusia','Cada año','Yearly'],
       ['bug','Desparasitación interna y externa','Internal & external deworming','Pipeta o collar según la época','Spot-on or collar depending on season','Cada 3 meses','Every 3 months'],
       ['drop','Prevención de leishmania','Leishmania prevention','Muy presente en la Costa del Sol','Very common on the Costa del Sol','Cada año','Yearly'],
       ['steth','Revisión general','General check-up','Peso, piel, oídos y boca','Weight, skin, ears and mouth','Cada año','Yearly']],
  senior:[['steth','Revisión con analítica','Check-up with bloods','Riñón, hígado y tiroides a tiempo','Kidneys, liver and thyroid in time','Cada 6 meses','Every 6 months'],
       ['joint','Control de articulaciones','Joint care','Para que siga paseando a gusto','So walks stay comfortable','Cada 6 meses','Every 6 months'],
       ['tooth','Boca y dientes','Mouth & teeth','Limpieza dental si hace falta','Dental cleaning if needed','Cada año','Yearly'],
       ['syr','Vacunas y rabia','Vaccines & rabies','Recuerdos anuales','Yearly boosters','Cada año','Yearly'],
       ['bug','Desparasitación','Deworming','Interna y externa','Internal and external','Cada 3 meses','Every 3 months']]},
 cat:{
  pup:[['syr','Vacunas de gatito','Kitten vaccines','Trivalente en varias dosis desde las 8 semanas','Core vaccine in several doses from 8 weeks','Ahora','Now'],
       ['drop','Test de leucemia e inmunodeficiencia','FeLV / FIV test','Antes de vacunar de leucemia','Before the FeLV vaccine','Ahora','Now'],
       ['chip','Microchip','Microchip','Obligatorio, en la primera visita','Mandatory, at the first visit','Ahora','Now'],
       ['shield','Vacuna de la rabia','Rabies vaccine','Obligatoria en Andalucía desde los 3 meses','Mandatory in Andalusia from 3 months','A los 3 meses','At 3 months'],
       ['bug','Desparasitación interna','Internal deworming','Frecuente hasta los 6 meses','Frequent until 6 months','Cada mes','Monthly']],
  adult:[['syr','Vacuna anual','Yearly vaccine','Recuerdo de la trivalente','Core booster','Cada año','Yearly'],
       ['shield','Rabia','Rabies','Recuerdo obligatorio en Andalucía','Mandatory booster in Andalusia','Cada año','Yearly'],
       ['bug','Desparasitación','Deworming','También si no sale de casa','Even if they never go out','Cada 3 meses','Every 3 months'],
       ['steth','Revisión general','General check-up','Peso, boca y hábitos','Weight, mouth and habits','Cada año','Yearly'],
       ['tooth','Boca y dientes','Mouth & teeth','El sarro en gatos pasa desapercibido','Tartar in cats goes unnoticed','Cada año','Yearly']],
  senior:[['steth','Revisión con analítica','Check-up with bloods','Riñón y tiroides, lo más habitual','Kidneys and thyroid, the most common','Cada 6 meses','Every 6 months'],
       ['drop','Tensión arterial','Blood pressure','Rápido y sin estrés','Quick and stress-free','Cada 6 meses','Every 6 months'],
       ['tooth','Boca y dientes','Mouth & teeth','Revisión y limpieza si hace falta','Check and cleaning if needed','Cada año','Yearly'],
       ['syr','Vacunas y rabia','Vaccines & rabies','Recuerdos anuales','Yearly boosters','Cada año','Yearly'],
       ['joint','Movilidad','Mobility','Si salta menos, se lo miramos','If they jump less, we check it','Cada 6 meses','Every 6 months']]}
};
var sp='dog', age=3;
function pname(){return ($('#pname').value.trim())||(sp==='dog'?'Luna':'Misi')}
function stage(){ if(age<1) return 'pup'; if(sp==='dog'&&age>=8) return 'senior'; if(sp==='cat'&&age>=10) return 'senior'; return 'adult'}
function ageTxt(){ if(age===0) return T('menos de 1 año','under 1 year'); return age+(age===1?T(' año',' year'):T(' años',' years'))}
function renderPlan(){
  var st=stage(), list=P[sp][st], n=pname(), r=$('#age');
  r.style.setProperty('--p',(age/15*100)+'%');
  $('#agev').textContent=ageTxt();
  $('#stage').textContent={pup:T(sp==='dog'?'Cachorro':'Gatito',sp==='dog'?'Puppy':'Kitten'),adult:T('Adulto','Adult'),senior:'Senior'}[st];
  $('#ptitle').textContent=T('Plan de ','')+n+T('',"'s plan");
  $('#pname').placeholder=sp==='dog'?'Luna':'Misi';
  $('#items').innerHTML=list.map(function(x,i){return '<li style="animation-delay:'+(i*60)+'ms"><span class="ic"><svg viewBox="0 0 24 24">'+IC[x[0]]+'</svg></span><div><b>'+T(x[1],x[2])+'</b><small>'+T(x[3],x[4])+'</small></div><span class="when">'+T(x[5],x[6])+'</span></li>'}).join('');
  var txt=T('Hola, quiero activar los recordatorios de ','Hello, I would like to activate the reminders for ')+n+' ('+T(sp==='dog'?'perro':'gato',sp==='dog'?'dog':'cat')+', '+ageTxt()+'): '+list.map(function(x){return T(x[1],x[2])}).join(', ')+'.';
  $('#plansend').href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
}
$('#species').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; sp=b.dataset.s; $$('#species button').forEach(function(x){x.classList.toggle('on',x===b)}); renderPlan(); renderFood()});
$('#age').addEventListener('input',function(){age=+this.value; renderPlan()});
$('#pname').addEventListener('input',function(){renderPlan(); renderFood()});
renderPlan();

/* FOOD */
var kg=12, g=250;
var MES=[['ene','jan'],['feb','feb'],['mar','mar'],['abr','apr'],['may','may'],['jun','jun'],['jul','jul'],['ago','aug'],['sep','sep'],['oct','oct'],['nov','nov'],['dic','dec']];
function renderFood(){
  var gr=$('#grams'); gr.style.setProperty('--p',((g-40)/560*100)+'%');
  var d=Math.round(kg*1000/g); $('#gv').textContent=g+' g';
  $('#days').textContent=d+T(' días',' days');
  var dt=new Date(); dt.setDate(dt.getDate()+Math.max(d-3,0));
  $('#remind').textContent=dt.getDate()+' '+T(MES[dt.getMonth()][0],MES[dt.getMonth()][1]);
  var kgs=(''+kg).replace('.',EN?'.':',');
  $('#m1').textContent=T('Hola 👋 Al saco de '+pname()+' le quedan unos 3 días. ¿Te dejamos preparado otro de '+kgs+' kg para recoger?','Hi 👋 '+pname()+"'s bag has about 3 days left. Shall we have another "+kgs+' kg one ready for you to collect?');
}
$('#bag').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; kg=+b.dataset.k; $$('#bag button').forEach(function(x){x.classList.toggle('on',x===b)}); renderFood()});
$('#grams').addEventListener('input',function(){g=+this.value; renderFood()});
renderFood();

/* CHAT reveal */
var msgs=$$('#chat .msg'), played=false;
var co=new IntersectionObserver(function(en){en.forEach(function(x){ if(x.isIntersecting&&!played){played=true; msgs.forEach(function(m,i){setTimeout(function(){m.classList.add('show')},400+i*1100)})}})},{threshold:.3});
co.observe($('#chat'));

/* REVEAL */
var rv=$$('.sec-h,.p-box,.card,.f-grid>div,.a-img,.about .a-grid>div,.v-card,.map,.prop .wrap');
rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
rv.forEach(function(e){io.observe(e)});
})();
