(function(){
var EN=false, WA='34665027622';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var T=function(es,en){return EN?en:es};
var nav=$('#nav'); function ns(){nav.classList.toggle('sc',scrollY>40)} addEventListener('scroll',ns,{passive:true}); ns();

$$('[data-en]').forEach(function(e){e.dataset.es=e.innerHTML});
$('#lang').addEventListener('click',function(){
  EN=!EN; this.textContent=EN?'ES':'EN'; document.documentElement.lang=EN?'en':'es';
  $$('[data-en]').forEach(function(e){e.innerHTML=EN?e.dataset.en:e.dataset.es});
  render(); fillMax(); alertMsg();
});

/* Listings from hinerja.com (5-dic-2026). o: venta | larga | vac */
var L=[
 {r:'HIL0715',o:'larga',z:'Nerja',img:'living',es:'Apartamento 2 dormitorios a 400 m del Balcón de Europa',en:'2-bed flat 400 m from the Balcón de Europa',m:'70 m² · 2 hab · 1 baño',me:'70 m² · 2 bed · 1 bath',p:1000,u:'mes'},
 {r:'HIL1866',o:'larga',z:'Nerja',img:'terrace',es:'Adosado 3 dormitorios con piscina y barbacoa, Burriana alto',en:'3-bed townhouse with pool and barbecue, upper Burriana',m:'140 m² · 3 hab · 2 baños',me:'140 m² · 3 bed · 2 bath',p:1500,u:'mes'},
 {r:'HIL0668',o:'larga',z:'Torrox',img:'land',es:'Casa de campo 1 dormitorio con piscina, terrazas y huerto',en:'1-bed country house with pool, terraces and vegetable garden',m:'70 m² · 1 hab · 1 baño',me:'70 m² · 1 bed · 1 bath',p:1100,u:'mes'},
 {r:'HIL1868',o:'larga',z:'Frigiliana',img:'village',es:'Dúplex 2 dormitorios con garaje, a 5 min de la plaza',en:'2-bed duplex with garage, 5 min from the square',m:'90 m² · 2 hab · 1 baño',me:'90 m² · 2 bed · 1 bath',p:1300,u:'mes'},
 {r:'HIV0662',o:'vac',z:'Nerja',img:'terrace',es:'Apartamento 2 dormitorios con vistas al mar, playa Torrecilla',en:'2-bed sea-view flat, Torrecilla beach',m:'70 m² · 2 hab · wifi',me:'70 m² · 2 bed · wifi',p:174,u:'noche',from:1},
 {r:'HIV0115',o:'vac',z:'Nerja',img:'living',es:'Apartamento 1 dormitorio en 1.ª línea con piscina, Torrecilla',en:'1-bed beachfront flat with pool, Torrecilla',m:'1 hab · 1 baño · wifi',me:'1 bed · 1 bath · wifi',p:53,u:'noche',from:1},
 {r:'HIV0724',o:'vac',z:'Torrox Costa',img:'terrace',es:'Apartamento 1 dormitorio con terraza y piscina, Laguna Beach',en:'1-bed flat with terrace and pool, Laguna Beach',m:'52 m² · 1 hab · 1 baño',me:'52 m² · 1 bed · 1 bath',p:115,u:'noche',from:1},
 {r:'HI0203',o:'venta',z:'Torrox Costa',img:'land',es:'Villa 4 dormitorios con terreno y local, a 5 min de la playa',en:'4-bed villa with land and commercial unit, 5 min from the beach',m:'300 m² · 4 hab · 2,5 baños',me:'300 m² · 4 bed · 2.5 bath',p:954500},
 {r:'HI2387',o:'venta',z:'Torrox Costa',img:'keys',es:'Local comercial 150 m² con doble altura, a pasos de la playa',en:'150 m² double-height commercial unit, steps from the beach',m:'150 m²',me:'150 m²',p:348000},
 {r:'HI1961',o:'venta',z:'El Morche',img:'land',es:'Parcela de 1.527 m² para casa de aperos con terraza',en:'1,527 m² plot for a small country house with terrace',m:'1.527 m² · a 1,5 km',me:'1,527 m² · 1.5 km away',p:60000},
 {r:'',o:'venta',z:'Torrox',img:'land',es:'Terreno de regadío de 2.480 m² con licencia de apero',en:'2,480 m² irrigated land with tool-house licence',m:'2.480 m² · acción de agua',me:'2,480 m² · water share',p:69500},
 {r:'HI1107',o:'venta',z:'Nerja',img:'keys',es:'Nueve plazas de parking en La Noria (también por unidad)',en:'Nine parking spaces in La Noria (also sold singly)',m:'9 plazas · 5.000 € unidad',me:'9 spaces · €5,000 each',p:35000},
 {r:'HI2374',o:'venta',z:'Nerja',img:'village',es:'Terreno rústico de 10.600 m² con vistas, Río de la Miel',en:'10,600 m² rustic land with views, Río de la Miel',m:'10.600 m²',me:'10,600 m²',p:35000},
 {r:'HI1830',o:'venta',z:'Torrox Costa',img:'keys',es:'Garaje en primera línea junto al faro de Torrox Costa',en:'Beachfront garage by the Torrox Costa lighthouse',m:'25 m² · luz propia',me:'25 m² · own power',p:34000},
 {r:'HI1978',o:'venta',z:'Torrox',img:'land',es:'Parcela rústica de 3.500 m² con buen acceso',en:'3,500 m² rustic plot with good access',m:'3.500 m² · 15 min',me:'3,500 m² · 15 min',p:38000},
 {r:'HI1821',o:'venta',z:'Nerja',img:'village',es:'Parcela en Castillo Alto',en:'Plot in Castillo Alto',m:'150 m²',me:'150 m²',p:238700},
 {r:'HI2088',o:'venta',z:'Alcaucín',img:'land',es:'Terreno urbanizable de 1.400 m² para vivienda u hotel',en:'1,400 m² building land for a home or hotel',m:'1.400 m² · Puente Don Manuel',me:'1,400 m² · Puente Don Manuel',p:191000}
];
var op='venta', zone=null, showAll=false, ZONES=['Nerja','Torrox Costa','El Morche','Torrox','Frigiliana','Alcaucín'];
function eur(n){return EN?'€'+n.toLocaleString('en-GB'):n.toLocaleString('es-ES').replace(/,/g,'.')+' €'}
function priceTxt(x){var s=eur(x.p); if(x.u==='mes') s+=T('/mes','/month'); if(x.u==='noche') s=T('desde ','from ')+s+T('/noche','/night'); return s}
function tagTxt(o){return {venta:T('Venta','For sale'),larga:T('Larga temporada','Long rent'),vac:T('Vacacional','Holiday')}[o]}
function render(){
  var all=L.filter(function(x){return x.o===op&&(!zone||x.z===zone)}), list=showAll?all:all.slice(0,6);
  var mb=$('#more'); mb.hidden=all.length<=6||showAll; mb.textContent=T('Ver las '+all.length,'See all '+all.length);
  $('#lcount').textContent=all.length;
  $('#ltxt').textContent=(all.length===1?T('propiedad','property'):T('propiedades','properties'))+' · '+tagTxt(op)+(zone?' · '+zone:'');
  $('#clr').hidden=!zone;
  $('#litems').innerHTML=list.length?list.map(function(x,i){
    var cls={venta:'v',larga:'l',vac:'h'}[x.o], ref=x.ref||x.r;
    var q=encodeURIComponent(T('Hola, me interesa ','Hello, I am interested in ')+(ref?T('la referencia ','reference ')+ref+' (':'')+(EN?x.en:x.es)+(ref?')':'')+'.');
    return '<article class="pc" style="animation-delay:'+(i*50)+'ms"><figure><img src="img/'+x.img+'-s.webp" alt="" loading="lazy"><span class="tg '+cls+'">'+tagTxt(x.o)+'</span></figure><div><h3>'+(EN?x.en:x.es)+'</h3><span class="meta">'+x.z+' · '+(EN?x.me:x.m)+(ref?' · Ref. '+ref:'')+'</span><div class="pr"><b>'+priceTxt(x)+'</b><a target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+q+'">'+T('Preguntar','Ask')+' →</a></div></div></article>'}).join('')
    :'<div class="empty">'+T('Ahora mismo no hay nada así en '+zone+'. Crea una alerta y te avisamos en cuanto entre.','Nothing like this in '+zone+' right now. Create an alert and we\'ll tell you as soon as it comes in.')+' <a href="#alertas" style="color:var(--coral);font-weight:700">'+T('Crear alerta','Create alert')+' →</a></div>';
  $$('.pin').forEach(function(p){p.classList.toggle('on',p.dataset.z===zone);p.classList.toggle('dim',!!zone&&p.dataset.z!==zone)});
  $('#zchips').innerHTML='<button type="button" data-z="" class="'+(zone?'':'on')+'">'+T('Todas','All')+'</button>'+ZONES.map(function(z){return '<button type="button" data-z="'+z+'" class="'+(z===zone?'on':'')+'">'+z+'</button>'}).join('');
  $$('#op button').forEach(function(b){b.classList.toggle('on',b.dataset.o===op)});
}
$('#op').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; op=b.dataset.o; showAll=false; render(); $('#aop').value=op; fillMax(); alertMsg()});
$$('.pin').forEach(function(p){p.addEventListener('click',function(){zone=(zone===p.dataset.z)?null:p.dataset.z; showAll=false; render()})});
$('#zchips').addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; zone=b.dataset.z||null; showAll=false; render()});
$('#more').addEventListener('click',function(){showAll=true; render()});
$('#clr').addEventListener('click',function(){zone=null; showAll=false; render()});
render();

/* ALERTS */
var MAX={venta:[50000,100000,200000,350000,600000,1000000],larga:[800,1000,1200,1500,2000],vac:[60,100,150,200]};
function fillMax(){var o=$('#aop').value, s=$('#amax'), cur=s.value;
  s.innerHTML=MAX[o].map(function(v,i){var t=eur(v)+(o==='larga'?T('/mes','/month'):o==='vac'?T('/noche','/night'):''); return '<option value="'+v+'"'+(i===Math.min(2,MAX[o].length-1)?' selected':'')+'>'+t+'</option>'}).join('');
  if(cur&&MAX[o].indexOf(+cur)>-1) s.value=cur;}
function alertMsg(){
  var o=$('#aop').value, z=$('#azone').value, mx=+$('#amax').value;
  var match=L.filter(function(x){return x.o===o&&x.z===z&&x.p<=mx})[0]||L.filter(function(x){return x.o===o})[0];
  $('#amsg1').textContent=T('Hola 👋 Acaba de entrar algo que encaja con tu búsqueda en '+z+'. Te lo enseñamos antes de publicarlo:','Hi 👋 Something matching your search in '+z+' has just come in. You see it before it goes online:');
  $('#acard').textContent=(EN?match.en:match.es);
  $('#aprice').textContent=priceTxt(match);
  var txt=T('Hola, quiero una alerta: busco ','Hello, I would like an alert: I am looking to ')+$('#aop').selectedOptions[0].textContent+T(' en ',' in ')+z+T(' hasta ',' up to ')+$('#amax').selectedOptions[0].textContent+'.';
  $('#asend').href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
}
['#aop','#azone','#amax'].forEach(function(s){$(s).addEventListener('change',function(){if(s==='#aop')fillMax(); alertMsg()})});
$('#aop').value=op; fillMax(); alertMsg();

var msgs=$$('.ph-body .msg'), played=false;
new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!played){played=true;msgs.forEach(function(m,i){setTimeout(function(){m.classList.add('show')},300+i*1000)})}})},{threshold:.3}).observe($('.ph-body'));

var rv=$$('.sec-h,.mapbox,.list,.a-grid>div:first-child,.s-img,.s-grid>div,.c-card,.map,.prop .wrap');
rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
rv.forEach(function(e){io.observe(e)});
})();
