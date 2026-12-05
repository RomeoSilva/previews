(function(){
var EN=false, WA='34699147192';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(es,en){return EN?en:es};

/* video by viewport */
var v=$('#hv'); if(v){var s=v.querySelector('source'); var m=innerWidth<700; s.src=m?s.dataset.m:s.dataset.d; v.poster=m?'v/m.jpg':'v/d.jpg'; v.load(); var p=v.play(); if(p&&p.catch)p.catch(function(){});}

/* nav */
var nav=$('#nav'); function ns(){nav.classList.toggle('sc',scrollY>30)} addEventListener('scroll',ns,{passive:true}); ns();

/* language */
$$('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
$$('[data-ph-en]').forEach(function(e){e.dataset.phEs=e.placeholder});
$('#lang').addEventListener('click',function(){
  EN=!EN; this.textContent=EN?'ES':'EN'; document.documentElement.lang=EN?'en':'es';
  $$('[data-en]').forEach(function(e){e.innerHTML=EN?e.dataset.en:e.dataset.es});
  $$('[data-ph-en]').forEach(function(e){e.placeholder=EN?e.dataset.phEn:e.dataset.phEs});
  renderZone(cur,false); renderChips(); renderList(); renderDays(); renderSlots(); chatRun(step,true);
});

/* FACE MAP */
var Z={
 frente:{es:'Frente',en:'Forehead',d:['Líneas horizontales que se marcan al levantar las cejas.','Horizontal lines that show when you raise your brows.'],t:[['Toxina botulínica','Botulinum toxin'],['Peeling','Peel'],['Radiofrecuencia','Radiofrequency']]},
 entrecejo:{es:'Entrecejo',en:'Frown lines',d:['El gesto de «enfadada» aunque no lo estés.','The «angry» look even when you are not.'],t:[['Toxina botulínica','Botulinum toxin'],['Mesoterapia','Mesotherapy']]},
 ojeras:{es:'Ojeras',en:'Under-eyes',d:['Cansancio, sombra o hundimiento bajo el ojo.','Tiredness, shadows or hollowness under the eye.'],t:[['Ácido hialurónico','Hyaluronic acid'],['Bioestimuladores','Biostimulators'],['Facial hidratante','Hydrating facial']]},
 pomulos:{es:'Pómulos',en:'Cheekbones',d:['Pérdida de volumen y de luz en el tercio medio.','Loss of volume and glow in the mid-face.'],t:[['Ácido hialurónico','Hyaluronic acid'],['Bioestimuladores','Biostimulators'],['HIFU','HIFU']]},
 labios:{es:'Labios',en:'Lips',d:['Hidratación, contorno o código de barras, sin exagerar.','Hydration, contour or smoker\'s lines, never overdone.'],t:[['Hidratación de labios','Lip hydration'],['Perfilado','Contouring']]},
 ovalo:{es:'Óvalo facial',en:'Jawline',d:['Flacidez y pérdida de definición de la mandíbula.','Sagging and loss of jawline definition.'],t:[['HIFU','HIFU'],['Radiofrecuencia','Radiofrequency'],['Hilos tensores','Thread lift']]},
 manchas:{es:'Manchas',en:'Pigmentation',d:['Manchas de sol, melasma y tono irregular.','Sun spots, melasma and uneven tone.'],t:[['Láser','Laser'],['Peeling químico','Chemical peel'],['Rutina despigmentante','Brightening routine']]},
 cuello:{es:'Cuello y escote',en:'Neck & décolleté',d:['Arrugas y flacidez que delatan más que la cara.','Lines and laxity that give away more than the face.'],t:[['Radiofrecuencia','Radiofrequency'],['Mesoterapia','Mesotherapy'],['Bioestimuladores','Biostimulators']]}
};
var keys=Object.keys(Z), cur='frente', added=[];
function renderZone(k,anim){
  cur=k; var z=Z[k], c=$('#zcard');
  $('#zt').textContent=EN?z.en:z.es; $('#zd').textContent=T(z.d[0],z.d[1]);
  $('#ztr').innerHTML=z.t.map(function(t){return '<span>'+T(t[0],t[1])+'</span>'}).join('');
  var on=added.indexOf(k)>-1; $('#zadd').textContent=on?T('Quitar de mi valoración','Remove from my assessment'):T('Añadir a mi valoración','Add to my assessment');
  $$('.z').forEach(function(g){g.classList.toggle('cur',g.dataset.z===k);g.classList.toggle('added',added.indexOf(g.dataset.z)>-1)});
  if(anim){c.classList.remove('fade');void c.offsetWidth;c.classList.add('fade')}
  renderChips();
}
function renderChips(){
  $('#zchips').innerHTML=keys.map(function(k){return '<button type="button" data-k="'+k+'" class="'+(k===cur?'cur ':'')+(added.indexOf(k)>-1?'added':'')+'">'+(EN?Z[k].en:Z[k].es)+'</button>'}).join('');
}
function renderList(){
  var l=$('#mvl'); $('#mvc').textContent=added.length;
  if(!added.length){l.innerHTML='<li class="empty">'+T('Añade una o varias zonas.','Add one or more zones.')+'</li>'}
  else l.innerHTML=added.map(function(k){return '<li>'+(EN?Z[k].en:Z[k].es)+'<button type="button" aria-label="Quitar" data-rm="'+k+'"><svg viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" stroke="#fff" stroke-width="1.6"/></svg></button></li>'}).join('');
  var a=$('#mvsend'); a.classList.toggle('disabled',!added.length);
  var txt=T('Hola Dra. Amira, me gustaría pedir una valoración. Me preocupa: ','Hello Dr. Amira, I would like to book an assessment. I am concerned about: ')+added.map(function(k){return EN?Z[k].en:Z[k].es}).join(', ')+'.';
  a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
  a.textContent=added.length?T('Enviar a la Dra. Amira ('+added.length+')','Send to Dr. Amira ('+added.length+')'):T('Enviar a la Dra. Amira','Send to Dr. Amira');
}
function toggle(k){var i=added.indexOf(k); if(i>-1)added.splice(i,1); else added.push(k); renderZone(k,false); renderList()}
$$('.z').forEach(function(g){
  g.addEventListener('click',function(){renderZone(g.dataset.z,true)});
  g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();renderZone(g.dataset.z,true)}});
});
$('#zchips').addEventListener('click',function(e){var b=e.target.closest('button'); if(b)renderZone(b.dataset.k,true)});
$('#zadd').addEventListener('click',function(){toggle(cur)});
$('#mvl').addEventListener('click',function(e){var b=e.target.closest('[data-rm]'); if(b)toggle(b.dataset.rm)});
renderZone('frente',false); renderList();

/* AUTOMATION CHAT */
var C=[
 [['me',['Día 0 · 19:30','Day 0 · 19:30'],['Hola Laura 💗 Gracias por venir hoy. Recuerda: nada de sol directo ni maquillaje en 24 h y mucha hidratación. Cualquier duda, escríbenos aquí.','Hi Laura 💗 Thanks for coming today. Remember: no direct sun or make-up for 24 h and plenty of hydration. Any questions, write to us here.']]],
 [['me',['Día 2 · 11:00','Day 2 · 11:00'],['¿Qué tal te notas, Laura? Un poco de rojez es normal estos días.','How are you feeling, Laura? A little redness is normal these days.'],[['Todo bien','All good'],['Tengo una duda','I have a question']]],['you',['11:04','11:04'],['¡Genial! Ya casi ni se nota 😊','Great! Barely noticeable now 😊']]],
 [['me',['Día 15 · 10:00','Day 15 · 10:00'],['La Dra. Amira quiere ver cómo evoluciona. ¿Nos mandas una foto con luz natural?','Dr. Amira wants to see how it is going. Could you send a photo in natural light?']],['you',['10:12','10:12'],['📷 Foto enviada','📷 Photo sent']],['me',['10:40','10:40'],['La doctora dice que está perfecto ✨','The doctor says it looks perfect ✨']]],
 [['me',['Semana 6 · 12:00','Week 6 · 12:00'],['Toca tu siguiente sesión de láser para mantener el resultado. ¿Te reservo?','Time for your next laser session to keep the result. Shall I book you in?'],[['Mar 10:30','Tue 10:30'],['Jue 17:00','Thu 17:00']]],['you',['12:03','12:03'],['Jueves 17:00 👍','Thursday 17:00 👍']]]
];
var step=0, timer=null, chat=$('#chat'), seen=false;
function bubble(m){var d=document.createElement('div'); d.className='msg'+(m[0]==='you'?' me':'');
  d.innerHTML=T(m[2][0],m[2][1])+(m[3]?'<div class="opts">'+m[3].map(function(o){return '<i>'+T(o[0],o[1])+'</i>'}).join('')+'</div>':'')+'<time>'+T(m[1][0],m[1][1])+'</time>'; return d}
function chatRun(i,instant){
  clearTimeout(timer); step=i; chat.innerHTML='';
  $$('#steps li').forEach(function(li){li.classList.toggle('on',+li.dataset.i===i)});
  var msgs=C[i], n=0;
  (function next(){
    if(n>=msgs.length){ if(!instant) timer=setTimeout(function(){chatRun((step+1)%C.length)},3200); return }
    if(instant){chat.appendChild(bubble(msgs[n++]));next();return}
    var t=document.createElement('div'); t.className='msg typing'+(msgs[n][0]==='you'?' me':''); t.innerHTML='<i></i><i></i><i></i>'; chat.appendChild(t);
    timer=setTimeout(function(){t.remove(); chat.appendChild(bubble(msgs[n++])); timer=setTimeout(next,900)},800);
  })();
}
$('#steps').addEventListener('click',function(e){var li=e.target.closest('li'); if(li)chatRun(+li.dataset.i)});
var ao=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!seen){seen=true;chatRun(0)}})},{threshold:.35});
ao.observe($('#seguimiento')); chatRun(0,true);

/* BOOKING */
var DW=[['Dom','Sun'],['Lun','Mon'],['Mar','Tue'],['Mié','Wed'],['Jue','Thu'],['Vie','Fri'],['Sáb','Sat']], days=[], dSel=0, sSel=null;
(function(){var d=new Date(); d.setDate(d.getDate()+1); while(days.length<8){ if(d.getDay()!==0) days.push(new Date(d)); d.setDate(d.getDate()+1)}})();
var SL=['10:00','10:45','11:30','12:15','13:00','16:30','17:15','18:00','18:45'];
function renderDays(){$('#days').innerHTML=days.map(function(d,i){return '<button type="button" data-i="'+i+'" class="'+(i===dSel?'on':'')+'"><small>'+T(DW[d.getDay()][0],DW[d.getDay()][1])+'</small><b>'+d.getDate()+'</b></button>'}).join('')}
function renderSlots(){var d=days[dSel], sat=d.getDay()===6;
  $('#slots').innerHTML=SL.filter(function(s){return !sat||s<'14'}).map(function(s,i){var off=((d.getDate()+i)%4===0); return '<button type="button" class="'+(off?'off ':'')+(s===sSel?'on':'')+'" data-s="'+s+'">'+s+'</button>'}).join('')}
$('#days').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; dSel=+b.dataset.i; sSel=null; renderDays(); renderSlots()});
$('#slots').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; sSel=b.dataset.s; renderSlots()});
$('#bsvc').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; $$('#bsvc button').forEach(function(x){x.classList.toggle('on',x===b)})});
$('#bk').addEventListener('submit',function(e){e.preventDefault(); var o=$('#ok'); o.hidden=false; o.scrollIntoView({behavior:'smooth',block:'nearest'})});
renderDays(); renderSlots();

/* REVEAL */
var rv=$$('.fm-head,.face,.fm-panel,.t-head,.tc,.a-grid>div,.c-img,.clin .c-grid>div,.bk,.map,.prop .wrap');
rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
rv.forEach(function(e){io.observe(e)});
})();
