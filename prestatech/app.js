(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var EN=false,t=function(fr,en){return EN?en:fr};
var NUM='33610854669';
/* lang */
$$('[data-en]').forEach(function(el){el.dataset.fr=el.innerHTML});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv').forEach(function(el){io.observe(el)});
/* wizard */
var W={sym:'',lieu:'',urg:''},step=0;
function showStep(n){step=n;$$('.step').forEach(function(s){s.classList.toggle('on',+s.dataset.s===n)});$('#wbar').style.width=((n+1)/4*100)+'%';if(n===3)buildMsg()}
function buildMsg(){
  var m=EN?('Hello Prestatech! I have a problem: '+(W.sym_en||W.sym)+' ('+(W.lieu_en||W.lieu)+'), '+(W.urg_en||W.urg)+'. Can you tell me when you could come? Thank you.')
          :('Bonjour Prestatech ! J\'ai un souci : '+W.sym+' ('+W.lieu+'), '+W.urg+'. Pouvez-vous me dire quand vous pourriez passer ? Merci.');
  $('#wmsg').textContent=m;$('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(m);
}
$$('.opts button').forEach(function(b){b.addEventListener('click',function(){
  var k=b.dataset.k;W[k]=b.dataset.v;W[k+'_en']=b.dataset.en?b.dataset.en.toLowerCase().replace(/^./,function(c){return c}):'';
  $$('button[data-k="'+k+'"]').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');
  setTimeout(function(){showStep(step+1)},180)})});
$('#redo').onclick=function(){W={sym:'',lieu:'',urg:''};$$('.opts button').forEach(function(x){x.classList.remove('sel')});showStep(0)};
/* panel */
var DATA=[
 {tag:'30 mA',fr:['Différentiel général','Il coupe tout le logement s\'il détecte une fuite de courant : c\'est lui qui protège les personnes.','S\'il saute en boucle : un appareil défectueux ou une fuite sur un circuit. Ne le forcez pas, appelez.'],en:['Main differential','It cuts the whole home if it detects a current leak: it protects people.','If it keeps tripping: a faulty appliance or a leak on one circuit. Don\'t force it, call.']},
 {tag:'10 A',fr:['Éclairage','Les lumières du logement.','Si ça saute à chaque allumage : une ampoule ou un luminaire en court-circuit.'],en:['Lighting','The lights in the home.','If it trips every time you switch on: a bulb or fitting short-circuited.']},
 {tag:'16 A',fr:['Prises du salon et des chambres','Les prises « de tous les jours ».','Trop de multiprises branchées ? Débranchez tout et réenclenchez.'],en:['Living-room and bedroom sockets','The everyday sockets.','Too many power strips? Unplug everything and switch back on.']},
 {tag:'20 A',fr:['Prises de cuisine','Four, bouilloire, grille-pain, robot : tout ce qui chauffe en même temps.','Plusieurs gros appareils à la fois peuvent la faire sauter. Si c\'est fréquent, la ligne est sous-dimensionnée.'],en:['Kitchen sockets','Oven, kettle, toaster, mixer: everything that heats at once.','Several big appliances together can trip it. If it\'s frequent, the line is undersized.']},
 {tag:'32 A',fr:['Plaques de cuisson','Une ligne dédiée, plus épaisse, pour les plaques.','Si elle saute : à faire vérifier, ce n\'est pas normal.'],en:['Hob','A dedicated, thicker line for the hob.','If it trips: have it checked, that isn\'t normal.']},
 {tag:'20 A',fr:['Lave-linge / lave-vaisselle','Les appareils qui touchent l\'eau ont leur propre circuit.','Un saut au démarrage du cycle : joint ou résistance en fuite.'],en:['Washing machine / dishwasher','Appliances that touch water get their own circuit.','Trips at the start of a cycle: a leaking seal or heating element.']},
 {tag:'16 A',fr:['Prises extérieures et garage','Terrasse, jardin, garage.','Après la pluie ? De l\'humidité dans une prise extérieure.'],en:['Outdoor and garage sockets','Terrace, garden, garage.','After rain? Moisture in an outdoor socket.']},
 {tag:'32 A',fr:['Borne de recharge','Une voiture électrique tire plusieurs heures à pleine puissance : elle doit avoir sa ligne.','Jamais sur une prise ordinaire. À faire installer sur une ligne dédiée.'],en:['EV charging point','An electric car draws full power for hours: it needs its own line.','Never on an ordinary socket. Have it installed on a dedicated line.']},
 {tag:'2 A',fr:['Chauffe-eau','Le ballon d\'eau chaude, souvent sur un contacteur heures creuses.','Plus d\'eau chaude et rien ne saute ? Le contacteur est peut-être en cause.'],en:['Water heater','The hot-water tank, often on an off-peak contactor.','No hot water and nothing tripped? The contactor may be the culprit.']}
];
var cur=-1;
function show(i){cur=i;var d=DATA[i],L=EN?d.en:d.fr;$('#itag').textContent=d.tag;$('#ititle').textContent=L[0];$('#itext').textContent=L[1];$('#iwarn').textContent=L[2];$$('.br').forEach(function(b){b.classList.toggle('sel',+b.dataset.i===i)})}
$$('.br').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('off');show(+b.dataset.i)})});
/* chat */
var CH=[['bot','Bonjour ! Votre demande est bien reçue.','Hello! Your request has been received.'],['me','Merci, c\'est urgent : plus de courant.','Thanks, it\'s urgent: no power.'],['bot','Notre électricien est prévenu. Arrivée estimée : 40 min.','Our electrician has been notified. Estimated arrival: 40 min.'],['bot','Il est en route. Vous pouvez le suivre ici.','He is on his way. You can follow him here.'],['bot','Intervention terminée. Voici le compte rendu et la facture.','Job done. Here are the report and the invoice.'],['me','Parfait, merci beaucoup !','Perfect, thank you so much!']];
var timers=[];
function play(){timers.forEach(clearTimeout);timers=[];var c=$('#chat');c.innerHTML='';CH.forEach(function(m,i){timers.push(setTimeout(function(){var d=document.createElement('div');d.className='m '+m[0];d.innerHTML=(EN?m[2]:m[1])+'<small>'+(['09:12','09:12','09:13','09:36','10:41','10:42'][i])+'</small>';c.appendChild(d)},i*1100))})}
var started=false;new IntersectionObserver(function(es){if(es[0].isIntersecting&&!started){started=true;play()}},{threshold:.35}).observe($('#chat'));
$('#play').onclick=play;
/* language */
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'fr';this.textContent=EN?'FR':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.fr});if(step===3)buildMsg();if(cur>-1)show(cur);if(started)play()};
/* fab */
var fab=$('#fab'),dg=$('#diag');function f(){var r=dg.getBoundingClientRect();fab.classList.toggle('hide',r.top<innerHeight*.8&&r.bottom>innerHeight*.2)}
addEventListener('scroll',f,{passive:true});f();
})();
