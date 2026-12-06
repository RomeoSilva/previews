(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var EN=false,WA='351917443879';
function t(a,b){return EN?b:a}
function eur(n){return n+' €'}
function wa(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)}

var nav=$('#nav'),fab=$('.fab');
function onS(){var y=scrollY;nav.classList.toggle('solid',y>40);fab.classList.toggle('show',y>innerHeight*.8&&y<document.body.scrollHeight-innerHeight*1.6)}
addEventListener('scroll',onS,{passive:true});onS();
(function(){var r=document.createElement('div');r.className='rings';r.innerHTML='<i></i><i></i>';$('.hero').insertBefore(r,$('.h-in'))})();

/* real menu (buk.pt/isabelmariasoares) */
var W={
 corpo:{img:'rosto',cap:['Estética avançada','Advanced aesthetics'],cats:[
  ['Rosto','Face',[['Limpeza de pele avançada e profunda','Deep advanced facial cleansing',50],['Tratamento de rosto','Facial treatment',60,'Rugas, flacidez, manchas, acne, poros','Wrinkles, laxity, spots, acne, pores'],['Radiofrequência rosto','Facial radiofrequency',60],['Microagulhamento rosto','Facial microneedling',90],['Limpeza + tratamento personalizado','Cleansing + tailored treatment',95],['4 sessões radiofrequência','4 radiofrequency sessions',120,'1 vez por semana','Once a week']]],
  ['Laser','Laser',[['Mulher · pernas inteiras + virilha + axilas','Women · full legs + bikini + underarms',95],['Mulher · meia perna + virilha + axila','Women · half leg + bikini + underarm',85],['Homem · peito + abdómen','Men · chest + abdomen',50],['Homem · costas completas','Men · full back',55],['Outra zona (desde)','Other area (from)',20]]],
  ['Corpo','Body',[['Aparatologia · 1 sessão','Body devices · 1 session',60,'Gordura, flacidez, retenção','Fat, laxity, fluid retention'],['Esfoliação com massagem e envolvimento','Scrub with massage and wrap',60],['Massagem de relaxamento','Relaxing massage',50],['Massagem geotermal pedras quentes','Geothermal hot stone massage',80],['Campanha 10 sessões corpo completo','10-session full body campaign',350]]],
  ['Mãos e pés','Hands & feet',[['Tratamento de pés','Foot treatment',40,'Micoses, unhas encravadas, calos, fissuras','Fungus, ingrown nails, calluses, cracks'],['Manicure completa verniz normal','Full manicure, regular polish',12],['Verniz fibra gel + manicure','Fibre gel polish + manicure',20],['Tratamento rejuvenescedor de mãos','Hand rejuvenating treatment',35],['Pedicure fibra gel','Fibre gel pedicure',30]]],
  ['Threading','Threading',[['Design de sobrancelhas','Brow design',15],['Sobrancelhas + buço','Brows + upper lip',20],['Rosto completo','Full face',30]]],
  ['Packs','Packs',[['Pack especial para ela','Special pack for her',99,'Rosto, pedicure, manicure, sobrancelhas','Facial, pedicure, manicure, brows'],['Pack especial para ele','Special pack for him',99,'Rosto, pedicure, manicure, sobrancelhas','Facial, pedicure, manicure, brows'],['Campanha de rosto','Face campaign',55]]]]},
 alma:{img:'terapia',cap:['Terapias holísticas · presencial ou online','Holistic therapies · in person or online'],cats:[
  ['Consultas','Sessions',[['Mentoria de acolhimento e escuta (1.ª)','Welcome & listening mentoring (1st)',50],['Terapeuta holística','Holistic therapist',50,'EFT, subconsciente, cura energética','EFT, subconscious, energy healing'],['Hipnose ou regressão','Hypnosis or regression',60],['Constelação familiar sistémica','Systemic family constellation',50]]],
  ['Energia','Energy',[['Mesa radiônica','Radionic table',50],['Leitura e alinhamento dos chakras','Chakra reading and alignment',40],['Um novo olhar para o teu nome','A new look at your name',50]]],
  ['Packs','Packs',[['3 sessões','3 sessions',150,'50 € cada','€50 each'],['5 sessões','5 sessions',225,'45 € cada','€45 each'],['10 sessões','10 sessions',400,'40 € cada','€40 each']]]]}
};
var world='corpo',ci=0;
function rW(){var w=W[world],sec=$('#mundos');sec.dataset.w=world;$$('.sw button').forEach(function(b){b.classList.toggle('on',b.dataset.w===world)});
 var im=$('#m-img');if(im.getAttribute('src')!=='img/'+w.img+'.webp'){im.style.opacity=0;setTimeout(function(){im.src='img/'+w.img+'.webp';im.style.opacity=1},250)}
 $('#m-cap').textContent=t(w.cap[0],w.cap[1]);
 var c=$('#m-cat');c.innerHTML='';w.cats.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.className=i===ci?'on':'';b.textContent=t(k[0],k[1]);b.onclick=function(){ci=i;rW()};c.appendChild(b)});
 var m=$('#m-menu');m.innerHTML='';w.cats[ci][2].forEach(function(r,i){var li=document.createElement('li');li.style.animationDelay=i*35+'ms';li.innerHTML='<span class="mn">'+t(r[0],r[1])+'</span><span class="mp">'+eur(r[2])+'</span>'+(r[3]?'<span class="md">'+t(r[3],r[4])+'</span>':'')+'<a target="_blank" rel="noopener" href="'+wa(t('Olá Isabel! Gostava de marcar: '+r[0]+' ('+r[2]+' €). Que horários tem?','Hi Isabel! I\'d like to book: '+r[1]+' (€'+r[2]+'). What times do you have?'))+'">'+t('Marcar →','Book →')+'</a>';m.appendChild(li)})}
$$('.sw button').forEach(function(b){b.onclick=function(){world=b.dataset.w;ci=0;rW()}});

/* feet */
var PP=[['mic','Micoses / fungos','Fungus'],['enc','Unha encravada','Ingrown nail'],['cal','Calos e calosidades','Corns & calluses'],['gre','Gretas e fissuras','Cracked heels'],['ver','Verruga','Wart'],['bel','Só quero pés bonitos','I just want pretty feet']],ps={};
function rP(){var o=$('#pp');o.innerHTML='';PP.forEach(function(p){var b=document.createElement('button');b.type='button';b.className=ps[p[0]]?'on':'';b.textContent=t(p[1],p[2]);b.onclick=function(){if(ps[p[0]])delete ps[p[0]];else ps[p[0]]=1;rP()};o.appendChild(b)});
 var k=Object.keys(ps),r=$('#pr'),x;if(!k.length){r.innerHTML='<p>'+t('Toque no que sente. Pode escolher mais do que um.','Tap what you feel. You can pick more than one.')+'</p>';return}
 if(ps.ver)x=[t('Tratamento de pés + verruga','Foot treatment + wart'),65,t('São dois tratamentos numa só visita.','Two treatments in one visit.')];
 else if(k.length===1&&ps.bel)x=[t('Pedicure personalizada fibra gel','Tailored fibre gel pedicure'),30,t('Embelezamento com verniz de longa duração.','Beautifying with long-lasting polish.')];
 else x=[t('Tratamento de pés (pedicura terapêutica)','Foot treatment (therapeutic pedicure)'),40,t('Micoses, unhas encravadas, calosidades, calos, fungos, gretas e fissuras.','Fungus, ingrown nails, calluses, corns, cracks and fissures.')];
 var names=PP.filter(function(p){return ps[p[0]]}).map(function(p){return p[1]}).join(', ');
 r.innerHTML='<span class="k">'+t('Indicado para si','Right for you')+'</span><h3>'+x[0]+'</h3><p>'+x[2]+'</p><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><span class="pz">'+x[1]+' €</span><a class="btn wa" target="_blank" rel="noopener" href="'+wa('Olá Isabel! Tenho nos pés: '+names+'. Gostava de marcar o '+x[0]+' ('+x[1]+' €).')+'"><svg width="18" height="18"><use href="#wa"/></svg>'+t('Marcar','Book')+'</a></div>'}

/* packs */
var r=$('#pk-r');
function per(n){return n>=10?40:n>=5?45:50}
function rK(){var n=+r.value,e=per(n),tot=n*e,full=n*50;$('#pk-n').textContent=n;$('#pk-each').textContent=e+' €';$('#pk-tot').textContent=tot+' €';var d=$('#pk-dots');d.innerHTML='';for(var i=0;i<10;i++){var s=document.createElement('i');if(i<n)s.className='on';d.appendChild(s)}
 var nx=n<5?5-n:(n<10?10-n:0);$('#pk-save').innerHTML=full-tot>0?t('Poupa <strong>'+(full-tot)+' €</strong> face a sessões soltas.','You save <strong>€'+(full-tot)+'</strong> versus single sessions.')+(nx?t(' Com mais '+nx+' sessões, cada uma fica a '+per(n+nx)+' €.',' With '+nx+' more, each one is €'+per(n+nx)+'.'):''):t('Sessão solta: 50 €. A partir de 5 sessões, cada uma fica a 45 €.','Single session: €50. From 5 sessions, each one is €45.');
 $('#pk-go').href=wa('Olá Isabel! Tenho interesse num pack de '+n+' sessões de terapia ('+tot+' €). Pode explicar-me como funciona?')}
r.oninput=rK;
$('#tt').innerHTML=['EFT','Hipnose','Constelação familiar','Chakras','Mesa radiônica','Reiki'].map(function(x){return '<span>'+x+'</span>'}).join('');

/* free 15 min */
var DP=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MP=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],ME=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var today=new Date();today.setHours(0,0,0,0);var ad=null,ah=null;
function rA(){var o=$('#a-days');o.innerHTML='';var n=0,d=new Date(today);while(n<8){d.setDate(d.getDate()+1);var w=d.getDay();if(w===0||w===1)continue;(function(dd){var b=document.createElement('button');b.type='button';b.className='day'+(ad&&+ad===+dd?' sel':'');b.innerHTML=(EN?DE:DP)[dd.getDay()]+'<b>'+dd.getDate()+'</b>'+(EN?ME:MP)[dd.getMonth()];b.onclick=function(){ad=dd;ah=null;rA()};o.appendChild(b)})(new Date(d));n++}
 var h=$('#a-hours');h.innerHTML='';['9:30','10:45','12:15','13:00','14:30','16:00','17:15','18:30'].forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className='hr'+(ah===x?' sel':'');b.disabled=!ad||((ad.getDate()+i)%4===0);b.textContent=x;b.onclick=function(){ah=x;rA()};h.appendChild(b)});
 var g=$('#a-go');g.setAttribute('aria-disabled',ad&&ah?'false':'true');if(ad&&ah)g.href=wa('Olá Isabel! Gostava de marcar os 15 minutos de conversa de acolhimento online, grátis: '+DP[ad.getDay()]+' '+ad.getDate()+' '+MP[ad.getMonth()]+' às '+ah+'.')}

/* gift */
var V=[['30 €','€30'],['50 €','€50'],['80 €','€80'],[t('Pack para ela · 99 €','Pack for her · €99'),'Pack for her · €99']],vi=1;
function rV(){V=[['30 €','€30'],['50 €','€50'],['80 €','€80'],['Pack para ela · 99 €','Pack for her · €99']];var o=$('#vals');o.innerHTML='';V.forEach(function(v,i){var b=document.createElement('button');b.type='button';b.className=i===vi?'on':'';b.textContent=t(v[0],v[1]);b.onclick=function(){vi=i;rV()};o.appendChild(b)});$('#c-v').textContent=t(V[vi][0],V[vi][1]);up()}
function up(){var to=$('#g-to').value.trim()||'Rita';$('#c-to').textContent=to;$('#g-go').href=wa('Olá Isabel! Queria um cheque presente de '+V[vi][0]+' para '+to+'. Como faço o pagamento?')}
$('#g-to').oninput=up;
new IntersectionObserver(function(e){if(e[0].isIntersecting)$('#env').classList.add('open')},{threshold:.5}).observe($('#env'));

/* reveal */
$$('.sec-h,.m-grid,.p-img,.pr,.pk,.slots,.q-row blockquote,.on-img').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06});
$$('.rv').forEach(function(el){io.observe(el)});
new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting)},{threshold:.1}).observe($('#mundos'));

/* lang */
$$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});rAll()};
function rAll(){rW();rP();rK();rA();rV()}
rAll();
})();
