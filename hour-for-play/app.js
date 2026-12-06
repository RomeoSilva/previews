(function(){
var EN=false,$=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
function t(a,b){return EN?b:a}
var nav=$('#nav');function sc(){nav.classList.toggle('sc',scrollY>40)}addEventListener('scroll',sc,{passive:true});sc();

/* countdown */
var cd=Math.max(0,Math.ceil((new Date('2027-04-01T00:00:00')-new Date())/864e5));$('#cd').textContent=cd;

/* fleet */
var IC={boat:'<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M14 40h150l22-12H60l-10-12H30z"/><path d="M14 40c8 14 22 18 40 18h96c14 0 24-6 36-30"/><path d="M78 28V16h34l14 12"/><path d="M8 64c10-5 20-5 30 0s20 5 30 0 20-5 30 0 20 5 30 0 20-5 30 0 20 5 30 0"/></svg>',jet:'<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M30 46h120c18 0 30-6 36-16H112L96 20H70L56 32H38z"/><path d="M30 46c-4 6 0 10 10 10h120"/><path d="M96 20l6-10h14"/><path d="M8 64c10-5 20-5 30 0s20 5 30 0 20-5 30 0 20 5 30 0 20-5 30 0 20 5 30 0"/></svg>'};
var F={boat:[['Saxdor 200 Sport',200,['Wakeboard incluido','Wakeboard included']],['Air Nautique G23',300,null],['Lancha de carreras','Speedboat',200],['Arena 500',100,null],['Azzara',150,null],['Optima 490',100,null]],
jet:[['Yamaha WaveRunner FX Cruiser SVHO',300,null],['Spark Trixx',200,null],['Sea-Doo GTX',120,null]]};
function norm(r){return r.length===3&&typeof r[1]==='string'?{n:r[0],ne:r[1],p:r[2],tag:null}:{n:r[0],ne:r[0],p:r[1],tag:r[2]}}
var fk='boat';
function renderF(){
 $('#frow').innerHTML=F[fk].map(function(r){var d=norm(r);return '<article class="fc"><span class="ty">'+(fk==='boat'?t('Barco','Boat'):t('Moto de agua','Jet ski'))+'</span><h3>'+t(d.n,d.ne)+'</h3>'+IC[fk]+(d.tag?'<span class="tag">'+t(d.tag[0],d.tag[1])+'</span>':'')+'<div class="pr"><small>'+t('desde','from')+'</small><b>'+d.p+' €</b></div><a href="#plan" data-pick="'+fk+'">'+t('Planear con este','Plan with this one')+'</a></article>'}).join('');
 $$('#frow a[data-pick]').forEach(function(a){a.onclick=function(){st=0;ans={};ans.act=a.dataset.pick==='boat'?0:1;renderW()}});
}
$$('#fseg button').forEach(function(b){b.onclick=function(){$$('#fseg button').forEach(function(x){x.classList.toggle('on',x===b)});fk=b.dataset.k;renderF()}});

/* planner */
var st=0,ans={};
var GI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.5c2.6 0 4.4 1.6 5 4.5"/></svg>';
var ACT=[[t,'Barco','Boat','Saxdor, Air Nautique, Arena…','Saxdor, Air Nautique, Arena…'],[t,'Moto de agua','Jet ski','WaveRunner, Spark, Sea-Doo','WaveRunner, Spark, Sea-Doo'],[t,'Hinchable o wakeboard','Inflatable or wakeboard','Hasta 5 personas','Up to 5 people']];
var GR=[['1–2','1–2'],['3–5','3–5'],['6 o más','6 or more']];
var DUR=[['1 h','1 h'],['2 h','2 h'],['Medio día','Half day']];
var DAYS=[['Jue','Thu',8],['Vie','Fri',9],['Sáb','Sat',10],['Dom','Sun',11]];
var HRS=['10:00','11:00','12:00','13:00','15:00','16:00','17:00','18:00','19:00'];
var FULL={2:['12:00','16:00','17:00'],3:['11:00','12:00']};
function steps(){$$('.w-steps span').forEach(function(s,i){s.className=i<st?'ok':i===st?'on':''})}
function renderW(){
 var b=$('#wbody'),h='';steps();
 if(st===0){h='<p class="w-q">'+t('¿Cuántos sois?','How many of you?')+'</p><div class="opts">'+GR.map(function(g,i){return '<button data-g="'+i+'">'+GI+'<span><b>'+t(g[0],g[1])+'</b><small>'+t('personas','people')+'</small></span></button>'}).join('')+'</div>'}
 else if(st===1){h='<p class="w-q">'+t('¿Qué os apetece?','What do you fancy?')+'</p><div class="opts">'+ACT.map(function(a,i){return '<button data-a="'+i+'"><span><b>'+t(a[1],a[2])+'</b><small>'+t(a[3],a[4])+'</small></span></button>'}).join('')+'</div>'}
 else if(st===2){var d=ans.day==null?2:ans.day,full=FULL[d]||[];
  h='<p class="w-q">'+t('Día y hora','Day and time')+'</p><p class="lbl">'+t('Julio 2027 · ejemplo','July 2027 · example')+'</p><div class="days">'+DAYS.map(function(x,i){return '<button data-d="'+i+'" class="'+(i===d?'on':'')+'">'+t(x[0],x[1])+'<b>'+x[2]+'</b></button>'}).join('')+'</div><p class="lbl">'+t('Duración','Duration')+'</p><div class="hrs dur">'+DUR.map(function(x,i){return '<button data-u="'+i+'" class="'+((ans.dur||0)===i?'on':'')+'">'+t(x[0],x[1])+'</button>'}).join('')+'</div><p class="lbl">'+t('Hora de salida','Departure time')+'</p><div class="hrs hh">'+HRS.map(function(x){return '<button data-h="'+x+'" class="'+(full.indexOf(x)>-1?'full':'')+'">'+x+'</button>'}).join('')+'</div>';ans.day=d;ans.dur=ans.dur||0}
 else{var A=ACT[ans.act],G=GR[ans.g],D=DAYS[ans.day];
  var txt='Hola Hour For Play 👋 Quiero reservar:\n· '+A[1]+'\n· Grupo: '+G[0]+' personas\n· Día: '+D[0]+' '+D[2]+' de julio\n· Salida: '+ans.h+' ('+DUR[ans.dur][0]+')\n¿Me pasáis el enlace de la señal?';
  h='<p class="w-q">'+t('Tu hora está lista','Your hour is ready')+'</p><div class="w-sum"><div><span>'+t('Plan','Plan')+'</span><b>'+t(A[1],A[2])+'</b></div><div><span>'+t('Grupo','Crew')+'</span><b>'+t(G[0],G[1])+' '+t('personas','people')+'</b></div><div><span>'+t('Día','Day')+'</span><b>'+t(D[0],D[1])+' '+D[2]+t(' de julio',' July')+'</b></div><div><span>'+t('Salida','Departure')+'</span><b>'+ans.h+' · '+t(DUR[ans.dur][0],DUR[ans.dur][1])+'</b></div></div><p class="w-ok">'+t('Os llega por WhatsApp ya completa. El cliente paga la señal con un enlace y recibe un aviso el día antes.','It reaches you on WhatsApp already complete. The client pays the deposit with a link and gets a reminder the day before.')+'</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/34637102897?text='+encodeURIComponent(txt)+'">'+t('Enviar por WhatsApp','Send via WhatsApp')+'</a>'}
 if(st>0)h+='<button class="w-back" type="button">'+t('Atrás','Back')+'</button>';
 b.innerHTML=h;
 $$('[data-g]',b).forEach(function(x){x.onclick=function(){ans.g=+x.dataset.g;st=ans.act!=null?2:1;renderW()}});
 $$('[data-a]',b).forEach(function(x){x.onclick=function(){ans.act=+x.dataset.a;st=2;renderW()}});
 $$('[data-d]',b).forEach(function(x){x.onclick=function(){ans.day=+x.dataset.d;renderW()}});
 $$('[data-u]',b).forEach(function(x){x.onclick=function(){ans.dur=+x.dataset.u;renderW()}});
 $$('[data-h]',b).forEach(function(x){x.onclick=function(){ans.h=x.dataset.h;st=3;renderW()}});
 var bk=$('.w-back',b);if(bk)bk.onclick=function(){st=st===2&&ans.g==null?0:st-1;if(st===1&&ans.act!=null&&ans.g!=null){}renderW()};
 if(st===0&&ans.act!=null){}
}

/* day slots */
var SL=[['10:00',['g','g','g']],['12:00',['y','g','r']],['14:00',['g','y','g']],['16:00',['r','y','y']],['18:00',['y','r','g']],['20:00',['g','g','y']]];
function renderS(){var L=[t('Barcos','Boats'),t('Motos','Jet skis'),t('Hinchable','Inflatable')],W={g:t('libre','free'),y:t('últimas','last'),r:t('completo','full')};
 $('#slots').innerHTML=SL.map(function(s){return '<div class="sl"><b>'+s[0]+'</b><ul>'+s[1].map(function(c,i){return '<li><i class="'+c+'"></i>'+L[i]+'</li>'}).join('')+'</ul></div>'}).join('')}

/* chat */
var CH=[['','Mañana · 19:00','Tomorrow · 19:00','Hola Laura 👋 Mañana a las 12:00 tenéis el Saxdor, pantalán 6. Traed toalla y crema.','Hi Laura 👋 Tomorrow at 12:00 you have the Saxdor, pontoon 6. Bring a towel and sun cream.'],['','Mañana · 08:30','Tomorrow · 08:30','Ojo: hay previsión de levante fuerte a mediodía. ¿Os pasamos a las 10:00, que está en calma?','Heads up: strong levante wind forecast at midday. Shall we move you to 10:00, when it\'s calm?'],['me','','','¡Sí, a las 10 perfecto!','Yes, 10 is perfect!'],['','','','Hecho ✅ Os esperamos a las 9:45.','Done ✅ See you at 9:45.']];
var tm=[],seen=false;
function play(){tm.forEach(clearTimeout);var c=$('#chat');c.innerHTML='';CH.forEach(function(m,i){tm.push(setTimeout(function(){var d=document.createElement('div');d.className='msg'+(m[0]?' me':'');d.innerHTML=(m[1]?'<small>'+t(m[1],m[2])+'</small>':'')+t(m[3],m[4]);c.appendChild(d)},300+i*1200))})}
new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=true;play()}},{threshold:.3}).observe($('#chat'));

/* reveal */
$$('.sec-h,.f-row,.p-intro,.wiz,.slots,.e-grid figure,.phone,.r-row blockquote,.w-grid>*,.prop .wrap>*').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
$$('.rv').forEach(function(el){io.observe(el)});

/* lang */
$$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});renderF();renderW();renderS();if(seen)play()};
renderF();renderW();renderS();
})();
