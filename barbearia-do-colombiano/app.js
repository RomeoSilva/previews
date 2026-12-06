(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var EN=false,WA='351924013128';
function t(pt,en){return EN?en:pt}
function eur(n){return n.toFixed(2).replace('.',',')+'<span class="eu"> €</span>'}

/* ---- real data (agenda.strivaapp.com/barbearia-do-colombiano) ---- */
var SVC=[
 {id:'cp',c:'cab',pt:'Corte Premium com Alejandro',en:'Premium cut with Alejandro',p:20,m:45,prem:1,dpt:'Ouve, sugere ajustes ao teu rosto e mostra-te como recriar o penteado em casa.',den:'Listens, suggests tweaks for your face and shows you how to recreate the style at home.'},
 {id:'c',c:'cab',pt:'Corte',en:'Haircut',p:18,m:30,dpt:'Adaptado ao teu tipo de cabelo e à forma como gostas de pentear.',den:'Adapted to your hair type and how you like to style it.'},
 {id:'cr',c:'cab',pt:'Corte Rapado',en:'Buzz cut',p:15,m:30,dpt:'À máquina com um só pente, o mesmo comprimento em toda a cabeça.',den:'Clipper with a single guard, same length all over.'},
 {id:'col',c:'cui',pt:'Coloração de Cabelo',en:'Hair colouring',p:25,m:30},
 {id:'bp',c:'bar',pt:'Barba Premium com Alejandro',en:'Premium beard with Alejandro',p:17,m:45,prem:1,dpt:'Comprimento, volume e contornos pensados para o teu rosto.',den:'Length, volume and lines designed for your face.'},
 {id:'b',c:'bar',pt:'Barba · barboterapia',en:'Beard · barber therapy',p:15,m:30,dpt:'Higienização, esfoliação, massagem e toalhas quentes.',den:'Cleansing, exfoliation, massage and hot towels.'},
 {id:'bg',c:'bar',pt:'Bigode',en:'Moustache',p:7,m:5},
 {id:'lu',c:'bar',pt:'Contornos',en:'Line-up',p:5,m:10},
 {id:'cb',c:'com',pt:'Corte + Barba',en:'Haircut + Beard',p:30,m:60},
 {id:'cbs',c:'com',pt:'Corte + Barba + Sobrancelhas',en:'Haircut + Beard + Eyebrows',p:35,m:60},
 {id:'cbp',c:'com',pt:'Corte & Barba Premium com Alejandro',en:'Premium cut & beard with Alejandro',p:35,m:90,prem:1,dpt:'Cabelo e barba pensados em conjunto para criar harmonia.',den:'Hair and beard designed together, in harmony.'},
 {id:'bt',c:'cui',pt:'Botox Capilar',en:'Hair botox',p:30,m:60,dpt:'Nutrição e reparação intensiva, menos volume e sem frizz.',den:'Intensive nutrition and repair, less volume, no frizz.'},
 {id:'lp',c:'cui',pt:'Limpeza de Pele',en:'Skin cleansing',p:25,m:30},
 {id:'hc',c:'cui',pt:'Hidratação Capilar',en:'Hair hydration',p:12,m:15},
 {id:'dp',c:'cui',pt:'Depilação nariz + orelhas',en:'Nose & ear waxing',p:15,m:15},
 {id:'sb',c:'cui',pt:'Sobrancelhas',en:'Eyebrows',p:5,m:5},
 {id:'lv',c:'cui',pt:'Lavagem do Cabelo',en:'Hair wash',p:5,m:5}
];
var CAT=[['all','Tudo','All'],['cab','Cabelo','Hair'],['bar','Barba','Beard'],['com','Combos','Combos'],['cui','Cuidados','Care']];
var BAR=[['ar','Alejandro Rendón','Fundador','Founder'],['mm','Matheus Moreira','Barbeiro','Barber'],['jm','Johny Melo','Barbeiro','Barber'],['sl','Samuel Leandro','Barbeiro','Barber'],['any','Qualquer barbeiro','O primeiro livre','First available']];
var QUICK=['cp','c','b','cb','cbp','cr'];
var DPT=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DEN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var MPT=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],MEN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/* ---- nav / fab ---- */
var nav=$('#nav'),fab=$('.fab');
function onS(){var y=window.scrollY;nav.classList.toggle('solid',y>40);if(fab)fab.classList.toggle('show',y>window.innerHeight*.8&&y<document.body.scrollHeight-window.innerHeight*1.6)}
window.addEventListener('scroll',onS,{passive:true});onS();

/* ---- wizard ---- */
var st={s:null,b:null,d:null,h:null},step=1;
function svc(id){return SVC.filter(function(x){return x.id===id})[0]}
function go(n){step=n;$$('.pane').forEach(function(p){p.classList.toggle('on',+p.dataset.p===n)});$$('.steps li').forEach(function(l){var k=+l.dataset.s;l.classList.toggle('on',k===n);l.classList.toggle('done',k<n)})}
$$('.steps li').forEach(function(l){l.onclick=function(){var k=+l.dataset.s;if(k===1||(k===2&&st.s)||(k===3&&st.s&&st.b))go(k)}});
function rSvc(){var o=$('#o-svc');o.innerHTML='';QUICK.forEach(function(id){var x=svc(id);var b=document.createElement('button');b.type='button';b.className='opt'+(st.s===id?' sel':'');b.innerHTML='<span>'+t(x.pt,x.en).replace(/ com Alejandro| with Alejandro/,'')+(x.prem?'<span class="tag">Alejandro</span>':'')+'<small>'+x.m+' min</small></span><span class="pr">'+eur(x.p)+'</span>';b.onclick=function(){st.s=id;if(x.prem)st.b='ar';else if(st.b==='ar'&&false)st.b=null;rSvc();rBar();sum();setTimeout(function(){go(2)},180)};o.appendChild(b)})}
function rBar(){var o=$('#o-bar'),x=st.s&&svc(st.s);o.innerHTML='';BAR.forEach(function(r){var b=document.createElement('button');b.type='button';var lock=x&&x.prem&&r[0]!=='ar';b.disabled=!!lock;b.className='opt'+(st.b===r[0]?' sel':'');b.innerHTML='<span class="av">'+(r[0]==='any'?'✦':r[1].split(' ').map(function(w){return w[0]}).join(''))+'</span><span class="bt">'+(r[0]==='any'?t(r[1],'Any barber'):r[1])+'<small>'+t(r[2],r[3])+'</small></span>';b.onclick=function(){st.b=r[0];rBar();sum();setTimeout(function(){go(3)},180)};o.appendChild(b)});$('#bar-note').textContent=x&&x.prem?t('Os serviços premium são só com o Alejandro, o fundador.','Premium services are only with Alejandro, the founder.'):''}
var today=new Date();today.setHours(0,0,0,0);
function slots(dow){if(dow===6)return [];var end=dow===0?18:19,a=[];for(var h=10;h<=end;h++){a.push(h+':00');if(h<end)a.push(h+':30')}return a}
function taken(d,i){return ((d*7+i*13+st.b.length*3)%9)<3}
function rDay(){var o=$('#o-day');o.innerHTML='';for(var i=0;i<10;i++){var d=new Date(today);d.setDate(d.getDate()+i);var w=d.getDay();var b=document.createElement('button');b.type='button';b.className='day'+(st.d&&+st.d===+d?' sel':'');b.disabled=w===6;b.innerHTML=(i===0?t('Hoje','Today'):(EN?DEN:DPT)[w])+'<b>'+d.getDate()+'</b>'+(EN?MEN:MPT)[d.getMonth()];(function(dd){b.onclick=function(){st.d=dd;st.h=null;rDay();rHr();sum()}})(d);o.appendChild(b)}rHr()}
function rHr(){var o=$('#o-hr');o.innerHTML='';if(!st.d){o.innerHTML='<p class="note" style="grid-column:1/-1">'+t('Escolhe o dia. Sábado: horário por confirmar.','Pick a day. Saturday: hours to be confirmed.')+'</p>';return}var now=new Date(),isT=+st.d===+today;slots(st.d.getDay()).forEach(function(h,i){var b=document.createElement('button');b.type='button';b.className='hr'+(st.h===h?' sel':'');var hh=+h.split(':')[0],mm=+h.split(':')[1];var past=isT&&(hh*60+mm)<=(now.getHours()*60+now.getMinutes()+30);b.disabled=past||taken(st.d.getDate(),i);b.textContent=h;b.onclick=function(){st.h=h;rHr();sum()};o.appendChild(b)})}
function sum(){var x=st.s&&svc(st.s),bb=st.b&&BAR.filter(function(r){return r[0]===st.b})[0];$('#sum-t').textContent=x?t(x.pt,x.en):t('Escolhe um serviço','Pick a service');var bits=[];if(bb)bits.push(bb[0]==='any'?t('Qualquer barbeiro','Any barber'):bb[1]);if(st.d)bits.push((EN?DEN:DPT)[st.d.getDay()]+' '+st.d.getDate()+' '+(EN?MEN:MPT)[st.d.getMonth()]+(st.h?' · '+st.h:''));$('#sum-d').textContent=bits.join(' · ');$('#sum-p').innerHTML=x?eur(x.p):'—';var ok=x&&bb&&st.d&&st.h,g=$('#go');g.setAttribute('aria-disabled',ok?'false':'true');if(ok){var msg='Olá Barbearia do Colombiano! Queria marcar:\n· '+x.pt+' ('+x.p+' €)\n· Barbeiro: '+(bb[0]==='any'?'qualquer um':bb[1])+'\n· '+DPT[st.d.getDay()]+' '+st.d.getDate()+' '+MPT[st.d.getMonth()]+' às '+st.h+'\nObrigado!';g.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg)}else g.href='#'}

/* ---- carta ---- */
var cat='all';
function rTabs(){var o=$('#tabs');o.innerHTML='';CAT.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='tab'+(cat===c[0]?' on':'');b.setAttribute('role','tab');b.textContent=t(c[1],c[2]);b.onclick=function(){cat=c[0];rTabs();rMenu()};o.appendChild(b)})}
function rMenu(){var o=$('#menu');o.innerHTML='';SVC.filter(function(x){return cat==='all'||x.c===cat}).forEach(function(x,i){var li=document.createElement('li');li.style.animationDelay=(i*30)+'ms';li.innerHTML='<span class="mn">'+t(x.pt,x.en).replace(/ com Alejandro| with Alejandro/,'')+(x.prem?'<i>Alejandro</i>':'')+'</span><span class="mp">'+eur(x.p)+'</span>'+(x.dpt?'<span class="md">'+t(x.dpt,x.den)+' · '+x.m+' min</span>':'<span class="md">'+x.m+' min</span>');o.appendChild(li)})}

/* ---- plano ---- */
var cuts=$('#cuts');
function rCalc(){var n=+cuts.value,no=n*18,sv=no-29.9;$('#cuts-v').textContent=n;$('#c-no').innerHTML=eur(no);$('#c-msg').innerHTML=sv>0?t('Poupas <strong>'+eur(sv)+'</strong> por mês, <strong>'+eur(sv*12)+'</strong> por ano.','You save <strong>'+eur(sv)+'</strong> a month, <strong>'+eur(sv*12)+'</strong> a year.'):t('Com 1 corte por mês, compensa pagar o corte. O plano <strong>compensa a partir do 2.º corte.</strong>','With 1 cut a month, pay per cut. The plan <strong>pays off from the 2nd cut.</strong>');$('#c-go').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Quero aderir ao plano de cortes de 29,90 €/mês. Costumo cortar '+n+'x por mês.')}
cuts.oninput=rCalc;

/* ---- lembrete ---- */
var KIND=[['fade','Degradê',' Fade',3,'o teu degradê','your fade'],['cl','Corte clássico','Classic cut',4,'o teu corte','your cut'],['bd','Barba','Beard',2,'a tua barba','your beard']],kind=0,timers=[];
function rPick(){var o=$('#v-pick');o.innerHTML='';KIND.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.className=i===kind?'on':'';b.textContent=t(k[1],k[2].trim())+' · '+k[3]+t(' sem.',' wk');b.onclick=function(){kind=i;rPick();play()};o.appendChild(b)})}
function play(){timers.forEach(clearTimeout);timers=[];var c=$('#chat'),k=KIND[kind];c.innerHTML='';var M=[
 [0,t('Olá Rui 👋 Já passaram '+k[3]+' semanas desde '+k[4]+' com o Johny.','Hi Rui 👋 It\'s been '+k[3]+' weeks since '+k[5]+' with Johny.')],
 [0,t('Queres o horário de sempre: <b>quinta às 18:30</b>?','Want your usual slot: <b>Thursday at 18:30</b>?'),[t('Sim, marca','Yes, book it'),t('Outro dia','Another day')]],
 [1,t('Sim, marca 👍','Yes, book it 👍')],
 [0,t('Feito ✅ Quinta, 18:30 com o Johny. Até já!','Done ✅ Thursday, 18:30 with Johny. See you!')]];
M.forEach(function(m,i){timers.push(setTimeout(function(){var d=document.createElement('div');d.className='bub'+(m[0]?' me':'');d.innerHTML=m[1]+(m[2]?'<div class="qr">'+m[2].map(function(q){return '<span>'+q+'</span>'}).join('')+'</div>':'')+'<time>'+(i>=2?'09:42':'09:41')+'</time>';c.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('in')})})},400+i*1300))})}
var seen=false;
new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=true;play()}},{threshold:.3}).observe($('#phone'));

new IntersectionObserver(function(e){fab&&fab.classList.toggle('hide',e[0].isIntersecting)},{threshold:.05}).observe($('#marcar'));
/* ---- reveal ---- */
$$('.sec-h,.r-card,.wiz,.p-copy,.calc,.v-copy,.phone,.t-card,.q-row blockquote,.o-info,.o-img').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
$$('.rv').forEach(function(el){io.observe(el)});

/* ---- lang ---- */
$$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});rAll();if(seen)play()};
function rAll(){rSvc();rBar();rDay();sum();rTabs();rMenu();rCalc();rPick()}
rAll();
})();
