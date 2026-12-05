(function(){
var EN=false, WA='34682389730';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(es,en){return EN?en:es};
var nav=$('#nav'); function ns(){nav.classList.toggle('sc',scrollY>30)} addEventListener('scroll',ns,{passive:true}); ns();

$$('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
$('#lang').addEventListener('click',function(){
  EN=!EN; this.textContent=EN?'ES':'EN'; document.documentElement.lang=EN?'en':'es';
  $$('[data-en]').forEach(function(e){e.innerHTML=EN?e.dataset.en:e.dataset.es});
  drawQ(); renderCD(); book();
});

/* LEVEL QUIZ: [level, question, options, correct index] (questions in English on purpose) */
var Q=[
 ['A1','She ___ from Málaga.',['are','is','be'],1],
 ['A2','We ___ to the beach last weekend.',['go','have gone','went'],2],
 ['B1','If it ___ tomorrow, we\'ll stay at home.',['rains','will rain','rained'],0],
 ['B1','I\'ve been living here ___ 2019.',['for','since','from'],1],
 ['B2','I wish I ___ more time to practise speaking.',['have','would have','had'],2],
 ['C1','Hardly ___ the exam when the fire alarm went off.',['we had started','had we started','we started'],1]
];
var i=0, score=0, done=false;
function lvl(){return ['A1','A1','A2','B1','B1','B2','C1'][score]}
function drawQ(){
  var b=$('#qbody');
  if(done){
    var L=lvl(), next={A1:'A2',A2:'B1',B1:'B2',B2:'C1',C1:'C1'}[L];
    var course={A1:T('Grupo de base y luego Aptis A2','Foundation group, then Aptis A2'),A2:T('Preparación de Aptis o Trinity B1','Aptis or Trinity B1 preparation'),B1:T('Preparación de B2: el salto que más piden las oposiciones','B2 preparation: the jump most job applications ask for'),B2:T('Preparación de C1 con simulacros','C1 preparation with mock exams'),C1:T('One-to-one para pulir speaking y writing','One-to-one to polish speaking and writing')}[L];
    var msg=T('Hola, he hecho el test de nivel de la web y me sale '+L+'. Me interesa: '+course+'. ¿Qué horarios tenéis?','Hello, I did the level test on the website and got '+L+'. I am interested in: '+course+'. What timetables do you have?');
    b.innerHTML='<div class="res"><small>'+T('Tu nivel aproximado','Your approximate level')+'</small><span class="big">'+L+'</span><h3>'+T('Siguiente meta: ','Next goal: ')+next+'</h3><p>'+course+'.</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">'+T('Enviar mi resultado','Send my result')+'</a></div><button type="button" class="again" id="again">'+T('Repetir el test','Take it again')+'</button></div>';
    $('#qn').textContent='6 / 6'; $('#qbar').style.width='100%'; $('#qlv').textContent=L;
    $('#again').addEventListener('click',function(){i=0;score=0;done=false;drawQ()});
    return;
  }
  var q=Q[i];
  $('#qn').textContent=(i+1)+' / 6'; $('#qbar').style.width=(i/6*100)+'%'; $('#qlv').textContent=q[0];
  b.innerHTML='<p class="qq">'+q[1].replace('___','<u>&nbsp;?&nbsp;</u>')+'</p><div class="opts">'+q[2].map(function(o,k){return '<button type="button" data-k="'+k+'"><span>'+'ABC'[k]+'</span>'+o+'</button>'}).join('')+'</div>';
}
$('#qbody').addEventListener('click',function(e){
  var bt=e.target.closest('.opts button'); if(!bt||bt.disabled)return;
  var k=+bt.dataset.k, ok=k===Q[i][3];
  $$('.opts button').forEach(function(x){x.disabled=true; if(+x.dataset.k===Q[i][3])x.classList.add('ok')});
  if(!ok)bt.classList.add('ko'); else score++;
  setTimeout(function(){i++; if(i>=Q.length)done=true; drawQ()},700);
});
drawQ();

/* COUNTDOWN */
var opts=[21,42,70], sel=42;
function renderCD(){
  $('#exd').innerHTML=opts.map(function(d){var dt=new Date(); dt.setDate(dt.getDate()+d); return '<button type="button" data-d="'+d+'" class="'+(d===sel?'on':'')+'">'+dt.toLocaleDateString(EN?'en-GB':'es-ES',{day:'numeric',month:'short'})+'</button>'}).join('');
  $('#cdd').textContent=sel;
  var weeks=Math.ceil(sel/7), items=[];
  var tips=[T('Simulacro de Reading','Reading mock'),T('Speaking: describe una foto en 45 s','Speaking: describe a photo in 45 s'),T('Simulacro de Listening','Listening mock'),T('Writing: email informal de 50 palabras','Writing: 50-word informal email'),T('Simulacro completo con nota','Full mock with score')];
  for(var w=1; w<=Math.min(weeks,5); w++){ var t=tips[(w-1)%5]; items.push('<li class="'+(w===1?'next':'')+'"><small>'+T('Sem. ','Wk ')+w+'</small><span>'+t+'</span></li>'); }
  items.push('<li><small>'+T('Día −1','Day −1')+'</small><span>'+T('«Mañana es el día. Duerme bien y llega 15 min antes» 💪','«Tomorrow is the day. Sleep well and arrive 15 min early» 💪')+'</span></li>');
  $('#cdl').innerHTML=items.join('');
}
$('#exd').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; sel=+b.dataset.d; renderCD()});
renderCD();

/* BOOK */
function book(){
  var c=$('#bc').selectedOptions[0].textContent, t=$('#bt').selectedOptions[0].textContent;
  $('#bsend').href='https://wa.me/'+WA+'?text='+encodeURIComponent(T('Hola, me gustaría reservar plaza: ','Hello, I would like to book a place: ')+c+' · '+t+'. '+T('¿Qué horarios tenéis?','What timetables do you have?'));
}
$('#bc').addEventListener('change',book); $('#bt').addEventListener('change',book); book();

var rv=$$('.q-intro,.q-card,.sec-h,.cc,.a-grid>div,.tm,.b-card,.map,.prop .wrap');
rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
rv.forEach(function(e){io.observe(e)});
})();
