(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='529995071873',EN=false,T=function(a,b){return EN?b:a};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* quiz */
  var step=1,A={},AE={};
  var R={
    'Manchas':['Luz pareja, sin prisas','Even tone, no rush','Las manchas se trabajan por etapas y con protección diaria: en Mérida el sol cuenta tanto como el tratamiento.','Spots are treated in stages with daily protection: in Mérida the sun matters as much as the treatment.',['Valoración de tu piel','Plan por sesiones','Rutina de protección para casa'],['Skin assessment','Plan by sessions','Home protection routine']],
    'Acné o marcas':['Calmar primero, renovar después','Calm first, renew later','Antes de quitar marcas hay que calmar la piel. La doctora revisa qué la activa y arma el plan contigo.','Before removing marks, the skin has to calm down. The doctor checks what triggers it and builds the plan with you.',['Valoración y limpieza profunda','Seguimiento entre sesiones','Productos según tu piel'],['Assessment and deep cleansing','Follow-up between sessions','Products for your skin']],
    'Poros y textura':['Piel lisa, poro afinado','Smooth skin, refined pores','La textura mejora con constancia: sesiones espaciadas y una rutina fácil de mantener en casa.','Texture improves with consistency: spaced sessions and an easy routine to keep at home.',['Valoración','Sesiones espaciadas','Rutina sencilla en casa'],['Assessment','Spaced sessions','Simple home routine']],
    'Firmeza y líneas':['Firmeza, con resultados naturales','Firmness, natural results','Se busca que se note descanso, no cambio. Primero se valora tu piel y después se propone el plan.','The goal is to look rested, not different. Your skin is assessed first, then a plan is proposed.',['Valoración personalizada','Plan con tiempos claros','Cuidados entre visitas'],['Personal assessment','Plan with clear timing','Care between visits']],
    'Hidratación y luz':['Hidratación que se ve','Hydration you can see','Ideal para empezar o para un evento: la piel sale con luz desde la primera sesión.','Ideal to start or before an event: skin glows from the very first session.',['Facial de hidratación','Recomendación de protector','Recordatorio para repetir'],['Hydrating facial','Sunscreen recommendation','Reminder to repeat']],
    'Tratamiento corporal':['Cuerpo, también con plan','Body, with a plan too','Relucere es face & body: el plan corporal se arma igual, con valoración y seguimiento.','Relucere is face & body: the body plan is built the same way, with assessment and follow-up.',['Valoración corporal','Plan de sesiones','Seguimiento por WhatsApp'],['Body assessment','Session plan','WhatsApp follow-up']]
  };
  function show(n){step=n;$$('.qs').forEach(function(q){q.classList.toggle('on',+q.dataset.s===n)});$$('.dots i').forEach(function(d,i){d.classList.toggle('on',i<n)});$('#back').classList.toggle('on',n>1&&n<5);if(n===5)res()}
  function res(){
    var r=R[A.meta]||R['Hidratación y luz'],a=EN?AE:A;
    $('#rtit').textContent=EN?r[1]:r[0];$('#rtxt').textContent=EN?r[3]:r[2];
    var ex=A.cuando==='Tengo un evento pronto'?T('Con evento cerca: mejor tratamientos suaves, sin días de recuperación.','With an event close: better gentle treatments, with no downtime.'):A.cuando==='Vengo de fuera de Mérida'?T('Si vienes de fuera, se agenda todo en una sola visita.','If you come from out of town, everything is booked in a single visit.'):T('Para empezar rutina: primera sesión y fecha de la siguiente desde el día uno.','To start a routine: first session and the date of the next one from day one.');
    $('#rlist').innerHTML=(EN?r[5]:r[4]).concat([ex]).map(function(x){return '<li>'+x+'</li>'}).join('');
    var t=EN?('Hi Relucere! I did the skin quiz on your website.\n• My skin: '+a.tipo+'\n• I want to improve: '+a.meta+'\n• Facials before: '+a.exp+'\n• Timing: '+a.cuando+'\nCould I book an assessment?')
             :('¡Hola Relucere! Hice el test de piel en su página.\n• Mi piel: '+a.tipo+'\n• Quiero mejorar: '+a.meta+'\n• Faciales antes: '+a.exp+'\n• Fecha: '+a.cuando+'\n¿Me dan cita para una valoración?');
    $('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
  }
  $$('.ch').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;A[g.dataset.k]=b.dataset.v;AE[g.dataset.k]=b.dataset.ven;show(step+1)})});
  $('#back').addEventListener('click',function(){if(step>1)show(step-1)});
  $('#again').addEventListener('click',function(){A={};AE={};show(1)});

  /* sesión */
  var S=[
    ['img/recepcion.webp','10 min','Valoración','Assessment','Se mira tu piel con calma y se explica qué se va a hacer y por qué, antes de empezar.','Your skin is checked calmly and what will be done, and why, is explained before starting.','calma y preguntas','calm and questions'],
    ['img/sala.webp','15 min','Limpieza','Cleansing','Limpieza profunda adaptada a tu tipo de piel, para que el tratamiento funcione.','Deep cleansing adapted to your skin type, so the treatment works.','frescura','freshness'],
    ['img/cabina.webp','20–30 min','Tratamiento','Treatment','El paso principal según tu objetivo. Te van diciendo qué aplican en cada momento.','The main step for your goal. They tell you what is applied at every moment.','cosquilleo o calor suave, según el tratamiento','tingling or gentle warmth, depending on the treatment'],
    ['img/salita.webp','10 min','Calma y protección','Calm & protect','Se calma la piel y se protege del sol antes de salir.','The skin is calmed and protected from the sun before leaving.','piel descansada','rested skin'],
    ['img/espera.webp','—','En casa','At home','Te vas con tu rutina por escrito y los recordatorios llegan solos a tu WhatsApp.','You leave with your routine in writing, and reminders arrive on their own on WhatsApp.','tranquilidad: no tienes que acordarte de nada','peace of mind: nothing to remember']
  ],si=0;
  function sess(i){si=i;var s=S[i];$$('#tl li').forEach(function(li){li.classList.toggle('on',+li.dataset.i===i)});var im=$('#simg');im.style.opacity=0;setTimeout(function(){im.src=s[0];im.style.opacity=1},180);$('#sk').textContent=s[1];$('#st').textContent=EN?s[3]:s[2];$('#sd').textContent=EN?s[5]:s[4];$('#sf').textContent=EN?s[7]:s[6]}
  $$('#tl li').forEach(function(li){li.addEventListener('click',function(){sess(+li.dataset.i)})});
  sess(0);

  /* entre visitas */
  var seen=false,D=[
    [['Gracias por venir hoy ✨ Recuerda: nada de exfoliar ni sol directo en 48 h.','Thanks for coming today ✨ Remember: no scrubs and no direct sun for 48 h.'],['¡Gracias! Me encantó','Thanks! I loved it',1]],
    [['¿Cómo amaneció tu piel? Si notas algo, mándanos una foto por aquí.','How did your skin wake up? If you notice anything, send us a photo here.'],['Súper bien, más suave','Super good, softer',1]],
    [['Día 7: protector cada 3 horas, en Mérida el sol no perdona ☀️','Day 7: sunscreen every 3 hours, in Mérida the sun doesn\'t forgive ☀️']],
    [['Día 21: tu piel ya está lista para la siguiente sesión.','Day 21: your skin is ready for the next session.'],['__chip']]
  ],timer;
  function day(d){clearTimeout(timer);$$('#days button').forEach(function(b){b.classList.toggle('on',+b.dataset.d===d)});var c=$('#chat');c.innerHTML='';var list=D[d],i=0;
    (function nx(){if(i>=list.length)return;var it=list[i],m=document.createElement('div');
      if(it[0]==='__chip'){m.className='m';m.innerHTML=T('¿Te apartamos un lugar?','Shall we save you a spot?')+'<br><span class="chip">'+T('Sí, mismo horario','Yes, same time')+'</span> <span class="chip">'+T('Elegir otro día','Pick another day')+'</span><small>10:02</small>'}
      else{m.className='m'+(it[2]?' me':'');m.innerHTML=(EN?it[1]:it[0])+'<small>'+(it[2]?'10:15':'10:00')+'</small>'}
      c.appendChild(m);i++;timer=setTimeout(nx,900)})();
  }
  $$('#days button').forEach(function(b){b.addEventListener('click',function(){seen=true;day(+b.dataset.d)})});
  new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=true;day(0)}})},{threshold:.3}).observe($('.phone'));

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});
    sess(si);if(step===5)res();if(seen){var on=$('#days button.on');day(on?+on.dataset.d:0)}});

  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.25}).observe($('#piel'));
})();
