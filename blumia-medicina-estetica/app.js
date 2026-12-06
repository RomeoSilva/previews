(function(){
var EN=false,$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
function t(es,en){return EN?en:es}

/* nav */
var nav=$('#nav');function sc(){nav.classList.toggle('sc',scrollY>40)}addEventListener('scroll',sc,{passive:true});sc();

/* treatments */
var T={
 med:{img:'img/lips.webp',items:[
  ['Labios','Lips','Hidratación y definición con ácido hialurónico, respetando la forma de tus labios. Sin exagerar: el resultado que tus pacientes repiten en las reseñas.','Hydration and definition with hyaluronic acid, respecting the shape of your lips. Never overdone: the result your patients mention in their reviews.',['Ácido hialurónico','Hyaluronic acid'],['Se ve al momento','Visible right away']],
  ['Neuromodulador','Neuromodulator','Suaviza las arrugas de expresión de frente, entrecejo y patas de gallo, manteniendo el gesto. Primera vez explicada paso a paso.','Softens expression lines on the forehead, frown and crow\'s feet while keeping your expression. First time explained step by step.',['Arrugas de expresión','Expression lines'],['Efecto en días','Effect in days']],
  ['Armonización facial','Facial harmonisation','Un plan global para equilibrar pómulos, mentón, mandíbula y labios. Pequeños detalles que cambian el conjunto.','A global plan to balance cheekbones, chin, jawline and lips. Small details that change the whole.',['Plan personalizado','Personal plan'],['Varias zonas','Several areas']],
  ['Polinucleótidos','Polynucleotides','Bioestimulación para mejorar la calidad de la piel, ojeras y zonas finas, desde dentro.','Biostimulation to improve skin quality, dark circles and thin areas from within.',['Bioestimulación','Biostimulation'],['Calidad de piel','Skin quality']],
  ['Cuello','Neck','Tratamientos para la piel y las líneas del cuello, la zona que más delata y menos se cuida.','Treatments for the skin and lines of the neck, the area that shows age most and gets the least care.',['Líneas y flacidez','Lines and laxity'],['Combinable','Can be combined']]
 ]},
 piel:{img:'img/facial.webp',items:[
  ['Observ piel','Skin analysis','Diagnóstico de la piel con luz especial para ver manchas, poros e hidratación que no se ven a simple vista. El punto de partida de cada plan.','Skin diagnosis with special light to see spots, pores and hydration you can\'t see with the naked eye. The starting point of every plan.',['Diagnóstico','Diagnosis'],['Primera visita','First visit']],
  ['Aquapure Imperial','Aquapure Imperial','Limpieza profunda e hidratación en una sola sesión. Piel luminosa desde el primer día.','Deep cleansing and hydration in a single session. Radiant skin from day one.',['Hidratación','Hydration'],['Sin tiempo de baja','No downtime']],
  ['IPL luz pulsada','IPL pulsed light','Luz pulsada para manchas, rojeces y unificar el tono de la piel.','Pulsed light for spots, redness and evening out skin tone.',['Manchas y rojeces','Spots and redness'],['Por sesiones','In sessions']],
  ['Inducción de colágeno','Collagen induction','Estimula tu propio colágeno para mejorar textura, poros y marcas.','Stimulates your own collagen to improve texture, pores and marks.',['Textura y marcas','Texture and marks'],['Por sesiones','In sessions']],
  ['Manchas','Pigmentation','Protocolo combinado según el tipo de mancha que veamos en el diagnóstico.','Combined protocol depending on the type of spot we see in the diagnosis.',['Protocolo combinado','Combined protocol'],['Tras diagnóstico','After diagnosis']],
  ['Dermocosmética','Dermocosmetics','La rutina para casa que acompaña al tratamiento, recomendada por la doctora.','The home routine that goes with your treatment, recommended by the doctor.',['Rutina en casa','Home routine'],['Mantenimiento','Maintenance']]
 ]}
};
var unit='med',open=0;
function renderT(){
 var d=T[unit],img=$('#timg');img.style.opacity=0;setTimeout(function(){img.src=d.img;img.style.opacity=1},200);
 $('#tlist').innerHTML=d.items.map(function(it,i){return '<li class="'+(i===open?'open':'')+'"><button type="button" class="t-head" aria-expanded="'+(i===open)+'"><b>'+t(it[0],it[1])+'</b><i></i></button><div class="t-body"><div><p>'+t(it[2],it[3])+'</p><div class="t-meta"><span>'+t(it[4][0],it[4][1])+'</span><span>'+t(it[5][0],it[5][1])+'</span><a href="#valoracion" data-t="'+i+'">'+t('Pedir valoración','Request assessment')+'</a></div></div></div></li>'}).join('');
 $$('.t-head').forEach(function(b,i){b.onclick=function(){open=open===i?-1:i;$$('#tlist li').forEach(function(li,k){li.classList.toggle('open',k===open);li.firstChild.setAttribute('aria-expanded',k===open)})}});
 $$('#tlist a[data-t]').forEach(function(a){a.onclick=function(){var it=T[unit].items[+a.dataset.t];ans=[unit==='med'?0:1,null,it,null];step=1;renderW()}});
}
$$('#unit button').forEach(function(b){b.onclick=function(){$$('#unit button').forEach(function(x){x.classList.toggle('on',x===b)});unit=b.dataset.u;open=0;renderT()}});

/* wizard */
var ic={med:'<svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 3-6 6-10Z"/></svg>',piel:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 10h.01M15 10h.01"/></svg>',am:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>',pm:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',any:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'};
var step=0,ans=[null,null,null,null];
function renderW(){
 var b=$('#wbody'),q;$('#wstep').textContent=Math.min(step+1,4)+' / 4';$('#wbar').style.width=(Math.min(step+1,4)*25)+'%';$('#wback').hidden=step===0||step>3;
 b.style.animation='none';b.offsetHeight;b.style.animation='';
 if(step===0){q='<p class="w-q">'+t('¿Qué te interesa?','What are you interested in?')+'</p><div class="w-opts"><button data-v="0">'+ic.med+t('Medicina estética','Aesthetic medicine')+'</button><button data-v="1">'+ic.piel+t('Unidad de cuidado de la piel','Skin care unit')+'</button><button data-v="2">'+ic.any+t('No lo sé, quiero que me aconsejéis','Not sure, I want advice')+'</button></div>'}
 else if(step===1){q='<p class="w-q">'+t('¿Ya eres paciente de BLUMIA?','Are you already a BLUMIA patient?')+'</p><div class="w-opts two"><button data-v="1">'+t('Sí','Yes')+'</button><button data-v="0">'+t('Primera vez','First time')+'</button></div>'}
 else if(step===2){var list=ans[0]===1?T.piel.items:ans[0]===0?T.med.items:T.med.items.slice(0,3).concat(T.piel.items.slice(0,2));q='<p class="w-q">'+t('¿Qué zona o tratamiento?','Which area or treatment?')+'</p><div class="w-opts">'+list.map(function(it,i){return '<button data-v="'+i+'">'+t(it[0],it[1])+'</button>'}).join('')+'</div>';b.dataset.list=JSON.stringify(list)}
 else if(step===3){q='<p class="w-q">'+t('¿Qué horario te viene mejor?','Which time suits you best?')+'</p><div class="w-opts"><button data-v="0">'+ic.am+t('Mañanas','Mornings')+'</button><button data-v="1">'+ic.pm+t('Tardes','Afternoons')+'</button><button data-v="2">'+ic.any+t('Me da igual','Any time')+'</button></div>'}
 else{
  var it=ans[2],u=[t('Medicina estética','Aesthetic medicine'),t('Unidad de la piel','Skin care unit'),t('Asesoramiento','Advice')][ans[0]],p=ans[1]?t('Sí','Yes'):t('Primera vez','First time'),h=[t('Mañanas','Mornings'),t('Tardes','Afternoons'),t('Cualquiera','Any')][ans[3]],tr=it?t(it[0],it[1]):'—';
  var msg='Hola BLUMIA 👋 Quiero pedir valoración.\n· Interés: '+u+'\n· ¿Ya soy paciente?: '+p+'\n· Tratamiento: '+tr+'\n· Horario: '+h+'\nMi nombre es: ';
  q='<div class="w-done"><p class="w-q">'+t('Lista para enviar','Ready to send')+'</p><div class="w-sum"><div><span>'+t('Interés','Interest')+'</span><b>'+u+'</b></div><div><span>'+t('Paciente','Patient')+'</span><b>'+p+'</b></div><div><span>'+t('Tratamiento','Treatment')+'</span><b>'+tr+'</b></div><div><span>'+t('Horario','Time')+'</span><b>'+h+'</b></div></div><div class="w-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7"/></svg><span>'+t('Lorena y Selene la reciben ya ordenada y te confirman el hueco. Sin formularios que rellenar a mano.','Lorena and Selene receive it already sorted and confirm your slot. No forms to fill in by hand.')+'</span></div><a class="btn" target="_blank" rel="noopener" href="https://wa.me/34680549271?text='+encodeURIComponent(msg)+'">'+t('Enviar por WhatsApp','Send via WhatsApp')+'</a><button type="button" class="w-again">'+t('Empezar de nuevo','Start again')+'</button></div>';
 }
 b.innerHTML=q;
 $$('.w-opts button',b).forEach(function(x){x.onclick=function(){var v=+x.dataset.v;if(step===2){ans[2]=JSON.parse(b.dataset.list)[v]}else ans[step]=v;x.classList.add('on');setTimeout(function(){step++;renderW()},180)}});
 var ag=$('.w-again',b);if(ag)ag.onclick=function(){step=0;ans=[null,null,null,null];renderW()};
}
$('#wback').onclick=function(){if(step>0){step--;renderW()}};

/* follow-up chat */
var F={
 labios:[['es','Hoy · 18:10','Hola Lucía 💛 Para tus labios de hoy: frío suave si hay inflamación, nada de maquillaje en la zona hoy y evita deporte intenso 24 h.','Hi Lucía 💛 For today\'s lips: gentle cold if swollen, no make-up on the area today and avoid intense exercise for 24 h.'],['me','','¡Genial, gracias!','Great, thanks!'],['es','15 días después','¿Qué tal están? Te hemos reservado la revisión con la Dra. Mar el jueves a las 11:00. ¿Te viene bien?','How are they? We\'ve booked your review with Dr. Mar on Thursday at 11:00. Does that work?'],['me','','Perfecto 👌','Perfect 👌']],
 neuro:[['es','Hoy · 13:30','Hola Marta. Hoy: no te tumbes en las próximas 4 h y no masajees la zona. El efecto empieza a notarse en unos días.','Hi Marta. Today: don\'t lie down for the next 4 h and don\'t massage the area. You\'ll start noticing the effect in a few days.'],['es','14 días después','¿Cómo lo notas? Si quieres, pásate a la revisión para un retoque fino. Tienes hueco el martes.','How does it feel? Come in for a review for a fine touch-up if you like. You have a slot on Tuesday.'],['es','4 meses después','Ya toca el mantenimiento. ¿Te reservo con la Dra. Alba?','Maintenance is due. Shall I book you with Dr. Alba?'],['me','','Sí, por favor','Yes, please']],
 aqua:[['es','Hoy · 17:45','¡Qué piel llevas hoy, Ana! ✨ Esta noche solo hidratante y mañana protector solar sí o sí.','What skin today, Ana! ✨ Tonight just moisturiser and tomorrow sunscreen, no matter what.'],['me','','Me la noto súper suave','It feels super soft'],['es','1 mes después','Para mantener ese brillo, lo ideal es repetir Aquapure cada mes. ¿Te guardo el mismo día y hora?','To keep that glow, the ideal is to repeat Aquapure monthly. Shall I keep the same day and time?'],['me','','Sí 🙌','Yes 🙌']]
};
var cur='labios',timers=[];
function play(){timers.forEach(clearTimeout);timers=[];var c=$('#chat');c.innerHTML='';F[cur].forEach(function(m,i){timers.push(setTimeout(function(){var d=document.createElement('div');d.className='msg'+(m[0]==='me'?' me':'');d.innerHTML=(m[1]?'<small>'+(EN?m[1].replace('Hoy','Today').replace('días después','days later').replace('mes después','month later').replace('meses después','months later'):m[1])+'</small>':'')+(EN?m[3]:m[2]);c.appendChild(d)},300+i*1100))})}
$$('#ftabs button').forEach(function(b){b.onclick=function(){$$('#ftabs button').forEach(function(x){x.classList.toggle('on',x===b)});cur=b.dataset.f;play()}});
var chatSeen=false,io2=new IntersectionObserver(function(e){if(e[0].isIntersecting&&!chatSeen){chatSeen=true;play()}},{threshold:.3});io2.observe($('#chat'));

/* reveal */
$$('.sec-h,.t-grid,.v-intro,.wiz,.phone,.tm,.vi-card,.map,.prop .wrap>*,.m-txt').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
$$('.rv').forEach(function(el){io.observe(el)});

/* language */
$$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});renderT();renderW();if(chatSeen)play()};

renderT();renderW();
})();
