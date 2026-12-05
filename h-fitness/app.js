(function(){
var EN=false, WA='34619327974';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(es,en){return EN?en:es};
var nav=$('#nav'); function ns(){nav.classList.toggle('sc',scrollY>60)} addEventListener('scroll',ns,{passive:true}); ns();

$$('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
$('#lang').addEventListener('click',function(){
  EN=!EN; this.textContent=EN?'ES':'EN'; document.documentElement.lang=EN?'en':'es';
  $$('[data-en]').forEach(function(e){e.innerHTML=EN?e.dataset.en:e.dataset.es});
  renderGoal(); renderApp();
});

/* GOALS */
var G={
 salud:{img:'hero',t:['Sentirme mejor','Feel better'],d:['Para quien quiere ponerse en forma sin lesionarse y notar el cambio en el día a día: energía, postura y fuerza.','For anyone who wants to get fit without getting injured and feel the change day to day: energy, posture and strength.'],
  ph:[[['Valoración','Assessment'],['Movilidad, fuerza y hábitos','Mobility, strength and habits']],[['Base','Foundation'],['Técnica y fuerza general, sin prisas','Technique and general strength, unhurried']],[['Progresión','Progression'],['Cargas medidas cada semana','Loads measured every week']]]},
 lesion:{img:'rehab',t:['Vuelvo de una lesión','Coming back from an injury'],d:['Readaptación física supervisada para volver a moverte con confianza después de una lesión o una operación.','Supervised physical rehabilitation to move confidently again after an injury or surgery.'],
  ph:[[['Valoración','Assessment'],['Qué duele, qué limita, qué dice tu fisio','What hurts, what limits, what your physio says']],[['Control','Control'],['Estabilidad y equilibrio antes que carga','Stability and balance before load']],[['Vuelta','Return'],['Fuerza y gesto de tu deporte o tu día a día','Strength and the movements of your sport or daily life']]]},
 mayor:{img:'senior',t:['Fuerte después de los 65','Strong after 65'],d:['Salud, funcionalidad y prevención: movilidad, equilibrio y fuerza para mantener la autonomía y reducir el riesgo de caídas.','Health, function and prevention: mobility, balance and strength to stay independent and reduce the risk of falls.'],
  ph:[[['Valoración','Assessment'],['Equilibrio, marcha y fuerza de piernas','Balance, gait and leg strength']],[['Seguridad','Safety'],['Ejercicios adaptados, siempre acompañados','Adapted exercises, always accompanied']],[['Autonomía','Independence'],['Subir escaleras, cargar la compra, viajar','Climbing stairs, carrying shopping, travelling']]]},
 rend:{img:'sled',t:['Rendimiento','Performance'],d:['Preparación física para quien compite o quiere más: fuerza, potencia y resistencia con base científica.','Strength and conditioning for those who compete or want more: strength, power and endurance with a scientific basis.'],
  ph:[[['Test','Testing'],['Fuerza, salto y capacidad aeróbica','Strength, jump and aerobic capacity']],[['Bloques','Blocks'],['Periodización según tu calendario','Periodisation around your calendar']],[['Pico','Peak'],['Llegar fresco y fuerte a tu objetivo','Arrive fresh and strong for your goal']]]}
};
var gk='salud';
function renderGoal(){
  var g=G[gk], im=$('#gimg');
  im.style.opacity=0; setTimeout(function(){im.src='img/'+g.img+'-s.webp'; im.style.opacity=1},150);
  $('#gt').textContent=T(g.t[0],g.t[1]); $('#gd').textContent=T(g.d[0],g.d[1]);
  $('#gph').innerHTML=g.ph.map(function(p,i){return '<li style="animation-delay:'+(i*80)+'ms"><div><b>'+T(p[0][0],p[0][1])+'</b><small>'+T(p[1][0],p[1][1])+'</small></div></li>'}).join('');
  $('#gsend').href='https://wa.me/'+WA+'?text='+encodeURIComponent(T('Hola, me gustaría reservar una valoración. Mi objetivo: ','Hello, I would like to book an assessment. My goal: ')+T(g.t[0],g.t[1])+'.');
  $$('#gtabs button').forEach(function(b){b.classList.toggle('on',b.dataset.g===gk)});
}
$('#gtabs').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; gk=b.dataset.g; renderGoal()});
renderGoal();

/* PASS APP */
var left=5, total=8, slot=null, booked=false;
var DW=[['DOM','SUN'],['LUN','MON'],['MAR','TUE'],['MIÉ','WED'],['JUE','THU'],['VIE','FRI'],['SÁB','SAT']];
var nd=new Date(); nd.setDate(nd.getDate()+1); while(nd.getDay()===0||nd.getDay()===6) nd.setDate(nd.getDate()+1);
var S=['08:00','09:00','10:00','17:00','18:00','19:00'];
function renderApp(){
  $('#aday').textContent=T(DW[nd.getDay()][0],DW[nd.getDay()][1])+' '+nd.getDate();
  $('#left').textContent=left;
  $('#ring').style.strokeDashoffset=528*(1-left/total);
  $('#anext').textContent=booked?T('Reservado: mañana a las '+slot,'Booked: tomorrow at '+slot):T('Elige hora para mañana','Pick a time for tomorrow');
  $('#slots').innerHTML=S.map(function(s,i){return '<button type="button" class="'+(i===2?'off ':'')+(s===slot?'on':'')+'" data-s="'+s+'">'+s+'</button>'}).join('');
  var u=$('#use'); u.disabled=!slot||booked; u.style.opacity=(!slot||booked)?.5:1;
}
$('#slots').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b||booked)return; slot=b.dataset.s; renderApp()});
$('#use').addEventListener('click',function(){
  if(!slot||booked)return; booked=true; left=Math.max(0,left-1); renderApp();
  var t=$('#toast'); t.hidden=false;
  t.innerHTML='<b>WhatsApp · H Fitness</b>'+(left<=2?T('Reserva confirmada. Te quedan '+left+' sesiones: ¿te renovamos el bono?','Booking confirmed. You have '+left+' sessions left: shall we renew your pass?'):T('Reserva confirmada para mañana a las '+slot+'. Te lo recordamos 24 h antes 💪','Booking confirmed for tomorrow at '+slot+'. We\'ll remind you 24 h before 💪'));
  setTimeout(function(){booked=false; slot=null; t.hidden=true; if(left<=1) left=total; renderApp()},4200);
});
renderApp();

var rv=$$('.sec-h,.g-panel,.pl,.ps-grid>div,.r-grid blockquote,.c-card,.map,.prop .wrap');
rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
rv.forEach(function(e){io.observe(e)});
})();
