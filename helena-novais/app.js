(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var EN=false,WA='351923120248';
function t(a,b){return EN?b:a}
function eur(n){return (n%1?n.toFixed(2).replace('.',','):n)+' €'}

var nav=$('#nav'),fab=$('.fab');
function onS(){var y=scrollY;nav.classList.toggle('solid',y>40);fab.classList.toggle('show',y>innerHeight*.8&&y<document.body.scrollHeight-innerHeight*1.6)}
addEventListener('scroll',onS,{passive:true});onS();
new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting)},{threshold:.1}).observe($('#diag'));
(function(){var b=document.createElement('div');b.className='breath';$('.hero').insertBefore(b,$('.h-in'))})();

/* real menu (zappysoftware booking page) */
var M={
 mas:['Massagem','Massage',[['Massagem terapêutica','Therapeutic massage',50,60],['Massagem terapêutica 90 min','Therapeutic massage 90 min',70,90],['Terapêutica com massagem facial','Therapeutic + facial massage',70,80],['Terapêutica com reflexologia podal','Therapeutic + foot reflexology',70,90],['Pedras quentes','Hot stones',50,60],['Holística / relaxamento, com Reiki','Holistic / relaxing, with Reiki',40,50],['Massagem desportiva','Sports massage',40,50],['Drenagem linfática manual','Manual lymphatic drainage',40,50],['Localizada · facial e cervical','Localised · face and neck',30,30],['Localizada com Tecarterapia','Localised with Tecar therapy',35,40]]],
 fac:['Facial','Facial',[['Consulta de diagnóstico facial','Facial diagnosis consultation',30,50],['Protocolo Assinatura Helena Novais','Helena Novais Signature Protocol',84,75],['Limpeza de pele avançada','Advanced facial cleansing',65,75],['Hidra Gloss · hidratação labial','Hydra Gloss · lip hydration',35,30],['Pigmento e flacidez peri-ocular','Under-eye pigment and laxity',40,30],['Tratamento capilar antiqueda','Anti hair-loss treatment',45,45]]],
 cer:['Cera','Waxing',[['Axila','Underarm',7,15],['Meia perna','Half leg',9,20],['Virilha total','Full bikini',15,20],['Perna completa','Full leg',18,30],['Combinado','Combo',24.5,45],['Combinado completo','Full combo',32.5,60]]],
 est:['Olhar','Brows & lashes',[['Sobrancelhas com linha','Brow threading',12,30],['Sobrancelhas + coloração','Brows + tint',20,40],['Reconstrução de sobrancelhas','Brow reconstruction',20,30],['Linha no rosto','Face threading',32.5,50],['Brow lamination','Brow lamination',40,60],['Lifting de pestanas','Lash lift',40,90]]],
 ter:['Terapias','Therapies',[['Reflexologia','Reflexology',30,20],['Reiki','Reiki',30,30],['Reiki e alinhamento','Reiki and alignment',35,50],['Barras de Access','Access Bars',40,60]]],
 cor:['Corpo','Body',[['Tecarterapia corporal · 1 zona','Body Tecar therapy · 1 area',45,75],['Tecarterapia corporal · 2 zonas','Body Tecar therapy · 2 areas',55,75]]],
 unh:['Unhas','Nails',[['Manicure simples','Basic manicure',12,30],['Manicure clássica OPI','Classic OPI manicure',18,45],['Manicure Gel Colour OPI','OPI Gel Colour manicure',25,75],['Remoção de verniz gel','Gel polish removal',12,45]]]
};
var cat='mas';
function rTabs(){var o=$('#tabs');o.innerHTML='';Object.keys(M).forEach(function(k){var b=document.createElement('button');b.type='button';b.className='tab'+(k===cat?' on':'');b.textContent=t(M[k][0],M[k][1]);b.onclick=function(){cat=k;rTabs();rMenu()};o.appendChild(b)})}
function rMenu(){var o=$('#menu');o.innerHTML='';M[cat][2].forEach(function(r,i){var li=document.createElement('li');li.style.animationDelay=i*35+'ms';li.innerHTML='<span class="mn">'+t(r[0],r[1])+'</span><span class="mp">'+eur(r[2])+'</span><span class="md">'+r[3]+' min</span>';o.appendChild(li)})}

/* diagnosis */
function F(k,i){return M[k][2][i]}
var D=[
 ['🌿','A pele','My skin','facial',[['Poros e pontos negros','Pores and blackheads',F('fac',2)],['Quero o tratamento completo da Helena','I want Helena\'s full treatment',F('fac',1)],['Lábios secos','Dry lips',F('fac',3)],['Ainda não sei','I\'m not sure yet',F('fac',0)]]],
 ['🤲','Corpo e tensão','Body & tension','massagem',[['Costas e contraturas','Back and knots',F('mas',0)],['Stress, quero desligar','Stress, I want to switch off',F('mas',5)],['Pernas pesadas','Heavy legs',F('mas',7)],['Faço desporto','I do sport',F('mas',6)],['Uma dor localizada','A specific pain',F('cor',0)]]],
 ['✨','Pelos','Hair removal','laser',[['Para já, cera','Wax for now',F('cer',4)],['Quero acabar de vez','I want it gone for good','laser']]],
 ['👁','O olhar','Brows & lashes','sobrancelhas',[['Sobrancelhas com cor','Brows with tint',F('est',1)],['Sobrancelhas com falhas','Patchy brows',F('est',2)],['Pestanas','Lashes',F('est',5)],['Olheiras e flacidez','Dark circles and laxity',F('fac',4)]]],
 ['☯','Equilíbrio','Balance','hero',[['Reiki','Reiki',F('ter',1)],['Reflexologia','Reflexology',F('ter',0)],['Barras de Access','Access Bars',F('ter',3)]]]
];
var d0=null;
function show(n){$$('.dq-p').forEach(function(p){p.classList.toggle('on',+p.dataset.p===n)})}
function rD0(){var o=$('#d0');o.innerHTML='';D.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.innerHTML='<i>'+d[0]+'</i>'+t(d[1],d[2]);b.onclick=function(){d0=i;rD1();show(1)};o.appendChild(b)})}
function rD1(){if(d0===null)return;var o=$('#d1');o.innerHTML='';D[d0][4].forEach(function(r){var b=document.createElement('button');b.type='button';b.textContent=t(r[0],r[1]);b.onclick=function(){if(r[2]==='laser'){document.getElementById('laser').scrollIntoView({behavior:'smooth'});return}rRes(r[2]);show(2)};o.appendChild(b)})}
function rRes(x){var d=D[d0],msg=t('Olá Helena! Gostava de marcar: '+x[0]+' ('+eur(x[2])+', '+x[3]+' min). Que horários tem disponíveis?','Hi Helena! I\'d like to book: '+x[1]+' ('+eur(x[2])+', '+x[3]+' min). What times do you have available?');$('#res').innerHTML='<figure><img src="img/'+d[3]+'.webp" alt=""></figure><span class="rk">'+t('O nosso conselho','Our suggestion')+'</span><h3>'+t(x[0],x[1])+'</h3><div class="rm"><span><b>'+eur(x[2])+'</b></span><span><b>'+x[3]+'</b> min</span></div><div class="ra"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'"><svg width="18" height="18"><use href="#wa"/></svg>'+t('Marcar por WhatsApp','Book on WhatsApp')+'</a><button class="link" type="button" id="again">'+t('Recomeçar','Start again')+'</button></div>';$('#again').onclick=function(){d0=null;show(0)}}
$('#dback').onclick=function(){show(0)};

/* laser plan */
var Z=[['ax','Axilas','Underarms'],['vi','Virilha','Bikini'],['bu','Buço','Upper lip'],['mp','Meia perna','Half leg'],['pc','Perna completa','Full leg'],['ro','Rosto','Face']],sel={ax:1,mp:1};
var MP=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],ME=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function rZ(){var o=$('#zones');o.innerHTML='';Z.forEach(function(z){var b=document.createElement('button');b.type='button';b.className=sel[z[0]]?'on':'';b.textContent=t(z[1],z[2]);b.onclick=function(){if(sel[z[0]])delete sel[z[0]];else sel[z[0]]=1;rZ();rTL()};o.appendChild(b)})}
function rTL(){var o=$('#tl'),keys=Object.keys(sel),g=$('#l-go');o.innerHTML='';if(!keys.length){o.innerHTML='<li class="tl-empty in">'+t('Escolha pelo menos uma zona.','Pick at least one area.')+'</li>';g.setAttribute('aria-disabled','true');return}
 var s=new Date();s.setHours(0,0,0,0);s.setDate(s.getDate()+7);while(s.getDay()===0)s.setDate(s.getDate()+1);var names=keys.map(function(k){var z=Z.filter(function(x){return x[0]===k})[0];return t(z[1],z[2])}).join(' + ');
 for(var i=0;i<6;i++){var d=new Date(s);d.setDate(d.getDate()+i*42);var li=document.createElement('li');if(i===5)li.className='end';li.innerHTML='<span class="dt">'+(i+1)+'</span><span class="lb">'+(i===0?t('1.ª sessão','1st session'):(i===5?t('Última sessão','Last session'):t((i+1)+'.ª sessão',(i+1)+(['','nd','rd','th','th'][i]||'th')+' session')))+'<small>'+names+'</small></span><span class="dd">'+d.getDate()+' '+(EN?ME:MP)[d.getMonth()]+(i===5?' ✓':'')+'</span>';o.appendChild(li);(function(el,k){setTimeout(function(){el.classList.add('in')},90*k)})(li,i)}
 g.setAttribute('aria-disabled','false');g.href='https://wa.me/'+WA+'?text='+encodeURIComponent(t('Olá Helena! Quero começar a depilação definitiva ('+names+') para ficar sem pelo em 2027. Quando posso fazer a primeira sessão?','Hi Helena! I\'d like to start laser hair removal ('+names+') to be hair-free in 2027. When can I do the first session?'))}

/* gift card */
var G=[[F('mas',0),'massagem'],[F('fac',2),'facial'],[F('fac',1),'facial'],[F('mas',4),'massagem']],gi=0;
function rG(){var o=$('#pg');o.innerHTML='';G.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.className=i===gi?'on':'';b.innerHTML=t(g[0][0],g[0][1])+'<small>'+eur(g[0][2])+'</small>';b.onclick=function(){gi=i;rG()};o.appendChild(b)});var x=G[gi][0];$('#c-t').textContent=t(x[0],x[1]);$('#c-v').textContent=eur(x[2]);upd()}
function upd(){var to=$('#g-to').value.trim()||'Ana',m=$('#g-msg').value.trim()||t('Para cuidares de ti 🌿','To take care of yourself 🌿'),x=G[gi][0];$('#c-to').textContent=to;$('#c-m').textContent=m;$('#g-go').href='https://wa.me/'+WA+'?text='+encodeURIComponent(t('Olá Helena! Queria um cartão presente: '+x[0]+' ('+eur(x[2])+'), para '+to+'. Mensagem: «'+m+'».','Hi Helena! I\'d like a gift card: '+x[1]+' ('+eur(x[2])+'), for '+to+'. Message: «'+m+'».'))}
$('#g-to').oninput=upd;$('#g-msg').oninput=upd;

/* reveal */
$$('.sec-h,.d-copy,.dq,.l-copy,.tl,.p-copy,.card3d,.q-row blockquote').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
$$('.rv').forEach(function(el){io.observe(el)});
var tlSeen=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!tlSeen){tlSeen=true;rTL()}},{threshold:.2}).observe($('.tl'));

/* lang */
$$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});$('#g-msg').placeholder=t('Para cuidares de ti 🌿','To take care of yourself 🌿');rAll()};
function rAll(){rTabs();rMenu();rD0();rD1();rZ();rTL();rG()}
rAll();
})();
