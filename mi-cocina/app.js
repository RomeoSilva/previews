(()=>{
const K=[{"id":"009","c":"blanca","l":"isla","w":"clara","r":1.332},{"id":"011","c":"oscura","l":"isla","w":"madera","r":0.563},{"id":"012","c":"blanca","l":"l","w":"clara","r":1.333},{"id":"013","c":"oscura","l":"isla","w":"clara","r":0.8},{"id":"021","c":"gris","l":"lineal","w":"oscura","r":0.666},{"id":"023","c":"blanca","l":"l","w":"clara","r":0.75},{"id":"026","c":"madera","l":"l","w":"clara","r":0.75},{"id":"028","c":"blanca","l":"peninsula","w":"clara","r":1.333},{"id":"030","c":"blanca","l":"isla","w":"clara","r":0.665},{"id":"044","c":"oscura","l":"isla","w":"clara","r":1.006},{"id":"049","c":"gris","l":"l","w":"clara","r":0.958},{"id":"056","c":"blanca","l":"isla","w":"oscura","r":1.333},{"id":"063","c":"blanca","l":"isla","w":"clara","r":0.666},{"id":"077","c":"gris","l":"l","w":"oscura","r":0.796},{"id":"081","c":"blanca","l":"isla","w":"clara","r":1.0},{"id":"093","c":"blanca","l":"peninsula","w":"oscura","r":1.333},{"id":"094","c":"madera","l":"lineal","w":"madera","r":0.75},{"id":"098","c":"madera","l":"isla","w":"clara","r":0.666},{"id":"108","c":"blanca","l":"isla","w":"oscura","r":1.333},{"id":"117","c":"blanca","l":"isla","w":"clara","r":0.75},{"id":"119","c":"oscura","l":"u","w":"clara","r":1.333},{"id":"123","c":"blanca","l":"u","w":"clara","r":1.251},{"id":"128","c":"oscura","l":"isla","w":"oscura","r":1.158},{"id":"131","c":"gris","l":"l","w":"clara","r":1.333},{"id":"141","c":"blanca","l":"lineal","w":"oscura","r":0.75},{"id":"143","c":"madera","l":"l","w":"oscura","r":1.153},{"id":"146","c":"blanca","l":"peninsula","w":"oscura","r":0.908},{"id":"151","c":"gris","l":"lineal","w":"clara","r":1.284},{"id":"159","c":"oscura","l":"lineal","w":"madera","r":1.0},{"id":"163","c":"madera","l":"l","w":"clara","r":1.333},{"id":"173","c":"color","l":"lineal","w":"madera","r":1.333},{"id":"174","c":"blanca","l":"isla","w":"oscura","r":0.802},{"id":"178","c":"color","l":"isla","w":"clara","r":1.475},{"id":"180","c":"madera","l":"lineal","w":"clara","r":0.808},{"id":"184","c":"blanca","l":"peninsula","w":"clara","r":1.333},{"id":"196","c":"oscura","l":"lineal","w":"madera","r":0.668},{"id":"209","c":"blanca","l":"l","w":"oscura","r":0.75},{"id":"219","c":"madera","l":"lineal","w":"oscura","r":0.75},{"id":"224","c":"gris","l":"u","w":"oscura","r":0.965}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let LANG=(()=>{try{const s=localStorage.getItem('mc_lang');if(s)return s}catch(e){}return (navigator.language||'es').slice(0,2)==='es'?'es':'en'})();
const L=(es,en)=>LANG==='en'?en:es;
function applyLang(){
  document.documentElement.lang=LANG;
  $$('[data-en]').forEach(el=>{if(el.dataset.es==null)el.dataset.es=el.innerHTML;el.innerHTML=LANG==='en'?el.dataset.en:el.dataset.es});
  $$('[data-en-ph]').forEach(el=>{if(el.dataset.esPh==null)el.dataset.esPh=el.placeholder;el.placeholder=LANG==='en'?el.dataset.enPh:el.dataset.esPh});
  $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===LANG));
  renderAll();
}
$$('.lang button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;try{localStorage.setItem('mc_lang',LANG)}catch(e){}applyLang()});

/* ---------- smooth scroll ---------- */
let lenis=null;
if(window.Lenis&&!matchMedia('(prefers-reduced-motion: reduce)').matches){lenis=new Lenis({lerp:.1});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:id==='#top'?0:-60}):t.scrollIntoView({behavior:'smooth'})}));

/* ---------- reveals ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* ---------- modal ---------- */
const modal=$('#modal');
function demo(t1,t2,pre){$('#mt1').textContent=t1;$('#mt2').textContent=t2;const p=$('#mpre');if(pre){p.hidden=false;p.textContent=pre}else p.hidden=true;modal.classList.add('open')}
$('#mok').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};

/* ---------- configurator ---------- */
const LAYS=[['lineal','Lineal','Straight'],['l','En L','L-shape'],['u','En U','U-shape'],['isla','Con isla','Island'],['peninsula','Península','Peninsula']];
const FR=[['blanca','Blanco mate','Matt white','#f3f3f1'],['oscura','Antracita','Anthracite','#3a3c40'],['madera','Roble','Oak','#b98a5b'],['color','Verde salvia','Sage green','#8fa38c']];
const TP=[['clara','Blanca tipo Silestone','White quartz','#ececea'],['oscura','Negra','Black','#1d1d1f'],['madera','Madera','Wood','#9c6b40']];
const S={l:'isla',f:'blanca',w:'oscura',m:3.6};
const icons={lineal:'<rect x="3" y="3" width="28" height="6" rx="1"/>',l:'<rect x="3" y="3" width="28" height="6" rx="1"/><rect x="3" y="3" width="6" height="20" rx="1"/>',u:'<rect x="3" y="3" width="28" height="6" rx="1"/><rect x="3" y="3" width="6" height="20" rx="1"/><rect x="25" y="3" width="6" height="20" rx="1"/>',isla:'<rect x="3" y="3" width="28" height="6" rx="1"/><rect x="9" y="15" width="16" height="7" rx="1"/>',peninsula:'<rect x="3" y="3" width="28" height="6" rx="1"/><rect x="25" y="3" width="6" height="20" rx="1"/>'};
function buildCtl(){
  $('#lays').innerHTML=LAYS.map(x=>'<button data-v="'+x[0]+'" class="'+(S.l===x[0]?'on':'')+'"><svg viewBox="0 0 34 26" fill="currentColor">'+icons[x[0]]+'</svg>'+L(x[1],x[2])+'</button>').join('');
  $('#fronts').innerHTML=FR.map(x=>'<button data-v="'+x[0]+'" title="'+L(x[1],x[2])+'" class="'+(S.f===x[0]?'on':'')+'" style="background:'+x[3]+'"></button>').join('');
  $('#tops').innerHTML=TP.map(x=>'<button data-v="'+x[0]+'" title="'+L(x[1],x[2])+'" class="'+(S.w===x[0]?'on':'')+'" style="background:'+(x[0]==='clara'?'linear-gradient(135deg,#f6f6f4 40%,#cfcfcb 46%,#f6f6f4 52%)':x[3])+'"></button>').join('');
  $$('#lays button').forEach(b=>b.onclick=()=>{S.l=b.dataset.v;buildCtl();draw()});
  $$('#fronts button').forEach(b=>b.onclick=()=>{S.f=b.dataset.v;buildCtl();draw()});
  $$('#tops button').forEach(b=>b.onclick=()=>{S.w=b.dataset.v;buildCtl();draw()});
}
$('#meters').oninput=e=>{S.m=+e.target.value;draw()};
const get=(A,v)=>A.find(x=>x[0]===v);
function draw(){
  const f=get(FR,S.f),w=get(TP,S.w),lay=get(LAYS,S.l);
  $('#vL').textContent=L(lay[1],lay[2]);$('#vF').textContent=L(f[1],f[2]);$('#vW').textContent=L(w[1],w[2]);$('#vM').textContent=S.m.toFixed(1).replace('.',LANG==='en'?'.':',')+' m';
  const fc=f[3],wc=w[3],D=46,X0=40,Y0=40,W=320*Math.min(1,.62+S.m/6*.38),X1=X0+W;
  let p='<defs><pattern id="tl" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e1dfda" stroke-width="1"/></pattern><linearGradient id="vein" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="'+wc+'"/><stop offset=".5" stop-color="'+(S.w==='clara'?'#d4d4cf':S.w==='oscura'?'#2e2e31':'#8a5c35')+'"/><stop offset="1" stop-color="'+wc+'"/></linearGradient></defs>';
  p+='<rect x="20" y="20" width="360" height="262" fill="url(#tl)"/><rect x="20" y="20" width="360" height="262" fill="none" stroke="#121212" stroke-width="4"/>';
  const run=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="url(#vein)" stroke="#121212" stroke-width="1.4"/>';
  const front=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fc+'" stroke="#121212" stroke-width="1"/>';
  // tall unit
  p+='<rect x="'+X0+'" y="'+Y0+'" width="40" height="'+D+'" fill="'+fc+'" stroke="#121212" stroke-width="1.4"/><text x="'+(X0+20)+'" y="'+(Y0+27)+'" font-size="9" text-anchor="middle" fill="'+(S.f==='oscura'?'#fff':'#121212')+'" font-family="Inter">'+L('Frigo','Fridge')+'</text>';
  p+=run(X0+40,Y0,W-40,D)+front(X0+40,Y0+D-5,W-40,5);
  const sink=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="34" height="22" rx="5" fill="#d7d9db" stroke="#121212" stroke-width="1"/><circle cx="'+(x+17)+'" cy="'+(y+4)+'" r="2" fill="#121212"/>';
  const hob=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="40" height="30" rx="3" fill="#111" opacity=".9"/>'+[[10,9],[30,9],[10,22],[30,22]].map(c=>'<circle cx="'+(x+c[0])+'" cy="'+(y+c[1])+'" r="5.5" fill="none" stroke="#777" stroke-width="1.3"/>').join('');
  p+=sink(X0+70,Y0+10)+hob(X1-70,Y0+7);
  if(S.l==='l'||S.l==='u'){p+=run(X0,Y0+D,D,150)+front(X0+D-5,Y0+D,5,150)}
  if(S.l==='u'){p+=run(X1-D,Y0+D,D,150)+front(X1-D,Y0+D,5,150)}
  if(S.l==='peninsula'){p+=run(X1-D,Y0+D,D,120)+'<rect x="'+(X1-D-22)+'" y="'+(Y0+D+30)+'" width="16" height="16" rx="8" fill="#fff" stroke="#121212"/><rect x="'+(X1-D-22)+'" y="'+(Y0+D+70)+'" width="16" height="16" rx="8" fill="#fff" stroke="#121212"/>'}
  if(S.l==='isla'){const ix=X0+(W-170)/2+20;p+=run(ix,Y0+D+70,170,62)+front(ix,Y0+D+70,170,5)+[0,1,2].map(i=>'<rect x="'+(ix+28+i*50)+'" y="'+(Y0+D+140)+'" width="16" height="16" rx="8" fill="#fff" stroke="#121212"/>').join('')}
  p+='<line x1="'+X0+'" y1="30" x2="'+X1+'" y2="30" stroke="#e5007e" stroke-width="1.2"/><line x1="'+X0+'" y1="25" x2="'+X0+'" y2="35" stroke="#e5007e"/><line x1="'+X1+'" y1="25" x2="'+X1+'" y2="35" stroke="#e5007e"/><rect x="'+((X0+X1)/2-24)+'" y="22" width="48" height="15" rx="7" fill="#e5007e"/><text x="'+((X0+X1)/2)+'" y="33" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Inter">'+S.m.toFixed(1)+' m</text>';
  $('#plan').innerHTML=p;
  // elevation
  const n=Math.max(4,Math.round(S.m/0.6)),uw=300/n,hd=S.f==='oscura'?'#bbb':'#555';
  let e='<rect x="0" y="0" width="400" height="300" fill="#f7f6f3"/><rect x="0" y="262" width="400" height="38" fill="#e4e1db"/>';
  e+='<rect x="50" y="110" width="300" height="38" fill="'+(S.w==='clara'?'#f1f0ec':S.w==='oscura'?'#2a2a2c':'#c9a27a')+'" opacity=".55"/>';
  for(let i=0;i<n;i++){const x=50+i*uw;e+='<rect x="'+(x+1)+'" y="40" width="'+(uw-2)+'" height="68" fill="'+fc+'" stroke="rgba(0,0,0,.25)"/><rect x="'+(x+1)+'" y="166" width="'+(uw-2)+'" height="94" fill="'+fc+'" stroke="rgba(0,0,0,.25)"/><rect x="'+(x+uw*.25)+'" y="170" width="'+(uw*.5)+'" height="2.5" rx="1" fill="'+hd+'"/>'}
  e+='<rect x="44" y="150" width="312" height="14" fill="url(#vein2)"/><defs><linearGradient id="vein2"><stop offset="0" stop-color="'+wc+'"/><stop offset=".55" stop-color="'+(S.w==='clara'?'#d6d6d1':S.w==='oscura'?'#3a3a3d':'#8a5c35')+'"/><stop offset="1" stop-color="'+wc+'"/></linearGradient></defs>';
  e+='<rect x="'+(50+uw*1.2)+'" y="142" width="40" height="8" rx="2" fill="#bfc3c6"/><path d="M'+(50+uw*1.2+20)+' 142v-14h10" fill="none" stroke="#8a8f93" stroke-width="3" stroke-linecap="round"/>';
  e+='<rect x="'+(350-uw*1.6)+'" y="148" width="44" height="3" fill="#111"/><rect x="'+(350-uw*1.7)+'" y="40" width="'+(uw*1.2)+'" height="18" fill="#2b2b2d" opacity=".85"/>';
  e+='<rect x="8" y="40" width="40" height="220" fill="'+fc+'" stroke="rgba(0,0,0,.3)"/><rect x="42" y="130" width="2.5" height="40" fill="'+hd+'"/>';
  $('#elev').innerHTML=e;
  // matches
  const cmap={blanca:['blanca'],oscura:['oscura','gris'],madera:['madera'],color:['color']};
  const sc=K.map(k=>({k,s:(k.l===S.l?3:0)+(cmap[S.f].includes(k.c)?2:0)+(k.w===S.w?1:0)})).sort((a,b)=>b.s-a.s||a.k.id.localeCompare(b.k.id));
  const top=sc.slice(0,3);
  $('#mt').innerHTML=top.map(t=>'<button data-id="'+t.k.id+'"><img src="img/k'+t.k.id+'-s.webp" alt="" loading="lazy"><i>'+Math.round(t.s/6*100)+'% '+L('parecida','match')+'</i></button>').join('');
  $$('#mt button').forEach(b=>b.onclick=()=>openLb(b.dataset.id));
  $('#mN').textContent='';
}
$('#sendIdea').onclick=()=>{
  const f=get(FR,S.f),w=get(TP,S.w),lay=get(LAYS,S.l);
  const msg=L('Hola María y Manuel Antonio 👋\nHe diseñado mi idea en vuestra web:\n• Forma: '+lay[1]+'\n• Frentes: '+f[1]+'\n• Encimera: '+w[1]+'\n• Pared principal: unos '+S.m.toFixed(1).replace('.',',')+' m\n¿Cuándo puedo pasar por la tienda?','Hi María and Manuel Antonio 👋\nI designed my idea on your website:\n• Layout: '+lay[2]+'\n• Fronts: '+f[2]+'\n• Worktop: '+w[2]+'\n• Main wall: about '+S.m.toFixed(1)+' m\nWhen can I come to the shop?');
  demo(L('Así os llega la idea','This is how the idea reaches you'),L('Demostración: en la web final este mensaje os llega al WhatsApp con la planta y el alzado adjuntos.','Demo: on the final website this message reaches your WhatsApp with the plan and front view attached.'),msg);
};

/* ---------- portfolio ---------- */
const SHOW=['013','184','056','173','094','119','009','026'];
const FIL=[['all','Todas','All'],['blanca','Blancas','White'],['oscura','Oscuras','Dark'],['madera','Madera','Wood'],['isla','Con isla','Island'],['l','En L','L-shape'],['u','En U','U-shape']];
let curF='all',order=K.map(k=>k.id);
const CN={blanca:['blanca','white'],oscura:['oscura','dark'],gris:['gris','grey'],madera:['madera','wood'],color:['color','colour'],isla:['isla','island'],l:['en L','L-shape'],u:['en U','U-shape'],lineal:['lineal','straight'],peninsula:['península','peninsula']};
function buildPort(){
  if($('#pf'))$('#pf').innerHTML=FIL.map(x=>'<button class="chip'+(curF===x[0]?' on':'')+'" data-v="'+x[0]+'">'+L(x[1],x[2])+'</button>').join('');
  if($('#pf'))$$('#pf .chip').forEach(b=>b.onclick=()=>{curF=b.dataset.v;buildPort();filt()});
  if(!$('#grid').children.length){$('#grid').innerHTML=SHOW.map(i=>K.find(x=>x.id===i)).map(k=>'<figure data-id="'+k.id+'" data-c="'+k.c+'" data-l="'+k.l+'"><img src="img/k'+k.id+'-s.webp" alt="Cocina Mi Cocina Málaga" loading="lazy" style="aspect-ratio:'+k.r+'"><figcaption><span></span><span></span></figcaption></figure>').join('');$$('#grid figure').forEach(f=>f.onclick=()=>openLb(f.dataset.id))}
  $$('#grid figure').forEach(f=>{const k=K.find(x=>x.id===f.dataset.id);const s=f.querySelectorAll('figcaption span');s[0].textContent=L(CN[k.c][0],CN[k.c][1]);s[1].textContent=L(CN[k.l][0],CN[k.l][1])});
}
function filt(){$$('#grid figure').forEach(f=>{const ok=curF==='all'||f.dataset.c===curF||f.dataset.l===curF||(curF==='oscura'&&f.dataset.c==='gris');f.classList.toggle('hide',!ok)})}
const lb=$('#lb');let li=0;
function openLb(id){const vis=$$('#grid figure').filter(f=>!f.classList.contains('hide')).map(f=>f.dataset.id);order=vis.includes(id)?vis:K.map(k=>k.id);li=order.indexOf(id);showLb();lb.classList.add('open');lenis&&lenis.stop()}
function showLb(){$('img',lb).src='img/k'+order[li]+'.webp'}
$('.x',lb).onclick=()=>{lb.classList.remove('open');lenis&&lenis.start()};
$('.p',lb).onclick=()=>{li=(li-1+order.length)%order.length;showLb()};$('.n',lb).onclick=()=>{li=(li+1)%order.length;showLb()};
lb.onclick=e=>{if(e.target===lb){lb.classList.remove('open');lenis&&lenis.start()}};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')$('.x',lb).click();if(e.key==='ArrowRight')$('.n',lb).click();if(e.key==='ArrowLeft')$('.p',lb).click()});

/* ---------- reviews ---------- */
const RV=[
 ['Si alguien se lleva la palma son los montadores, se nota la experiencia… el acabado de lujo.','The fitters take the prize, you can tell their experience… a luxury finish.','Francisco L.'],
 ['María del Valle entendió a la perfección y a la primera lo que buscábamos.','María del Valle understood perfectly, first time, what we were looking for.','Miriam L.'],
 ['A mí, que no me gusta la decoración, me tuvieron embobado mientras realizaban el diseño en su ordenador.','I don’t even like decorating, and I was spellbound while they designed it on their computer.','Pepe'],
 ['Nuestro espacio tenía desniveles en el techo y el suelo, y ellos pudieron solventarlo sin problema.','Our space had uneven ceiling and floor, and they solved it without any problem.','Fran Z.'],
 ['Es una empresa en la que te puedes fiar de su palabra. Comercios como vosotros ya apenas quedan en Málaga.','A company whose word you can trust. Shops like yours are hard to find in Málaga now.','Mar J.'],
 ['Una cocina práctica, bonita y luminosa, y además me la montaron antes de la fecha prevista.','A practical, beautiful, bright kitchen, and they even fitted it before the expected date.','Victoria P.'],
 ['Estamos tan contentos que hemos vuelto a contar con ellos para la cocina de una segunda vivienda.','We were so happy we came back to them for the kitchen of our second home.','Ramón L.'],
 ['Antonio te hace el diseño como si fuera para él.','Antonio designs your kitchen as if it were his own.','Rocío M.'],
 ['Comparamos con grandes superficies como IKEA y Mi Cocina ofrece una opción bastante razonable, además de ser una empresa local.','We compared with big stores like IKEA and Mi Cocina offers a very reasonable option, and it’s a local business.','Santiago S.'],
 ['Manuel Antonio nos aconsejó y guió en todo momento… y vino a medir el mismo día.','Manuel Antonio advised and guided us all the way… and came to measure the same day.','Tamara T.'],
 ['Tuvimos un percance con la obra, se tuvo que demorar la cocina un mes y guardaron todo por nosotros.','We had a setback with the building work, the kitchen was delayed a month and they kept everything for us.','José Antonio B.'],
 ['La cocina ha ganado en luminosidad, pero sobre todo ha multiplicado su practicidad y espacio de almacenamiento.','The kitchen gained light, but above all it multiplied its practicality and storage space.','Sonia'],
];
function buildRev(){const card=r=>'<div class="rc">«'+L(r[0],r[1])+'»<b>'+r[2]+'</b><small>★★★★★ · '+L('Reseña en Google','Google review')+'</small></div>';const a=RV.slice(0,6).map(card).join(''),b=RV.slice(6).map(card).join('');$('#mq1').innerHTML=a+a;$('#mq2').innerHTML=b+b}

/* ---------- WhatsApp phone ---------- */
const MS=[
 ['','Hola Laura 👋 Te confirmamos la <b>medición</b>: martes 14, a las 10:30. Irá Manuel Antonio.','Hi Laura 👋 Your <b>measuring</b> is confirmed: Tuesday 14 at 10:30. Manuel Antonio will come.','09:12'],
 ['me','¡Perfecto, gracias! 🙌','Perfect, thanks! 🙌','09:14'],
 ['','📐 Aquí tienes tu <b>diseño 3D</b> y el presupuesto en PDF. Cualquier cambio, dínoslo por aquí.','📐 Here is your <b>3D design</b> and the quote as a PDF. Any change, just tell us here.','17:40'],
 ['','🏭 ¡Tu cocina ya está <b>fabricada</b>! Llega a la tienda el jueves.','🏭 Your kitchen has been <b>made</b>! It arrives at the shop on Thursday.','11:05'],
 ['','🔧 Mañana a las 9:00 llega <b>David con el equipo de montaje</b>. Kike (fontanero) pasa a las 12:00.','🔧 Tomorrow at 9:00 <b>David and the fitting team</b> arrive. Kike (plumber) comes at 12:00.','18:30'],
 ['me','¡Ha quedado preciosa! 😍','It looks beautiful! 😍','14:22'],
 ['','¡Qué alegría! ¿Nos dejarías tu opinión en Google? ⭐ Nos ayuda muchísimo.','So happy! Would you leave us a Google review? ⭐ It helps us a lot.','14:25'],
];
function buildMsgs(){if(!$('#msgs'))return;$('#msgs').innerHTML=MS.map(m=>'<div class="msg '+m[0]+'">'+L(m[1],m[2])+'<small>'+m[3]+(m[0]?' ✓✓':'')+'</small></div>').join('');lastMs=-1;if(innerWidth<=900)$$('#msgs .msg').forEach(m=>m.classList.add('vis','on'))}
let lastMs=-1;

/* ---------- assistant ---------- */
const QA=[
 ['¿Cuánto tarda una cocina?','How long does a kitchen take?','Depende del modelo, pero cumplimos el plazo que te damos al firmar, y muchas veces lo adelantamos. Varios clientes cuentan que se la montamos antes de lo previsto. 🙂','It depends on the model, but we keep the date we give you when you sign, and often deliver earlier. Several customers say we fitted it ahead of schedule. 🙂'],
 ['¿Venís a medir a casa?','Do you come to measure?','Sí. Manuel Antonio va a tu casa a medir, a veces el mismo día que vienes a la tienda. Así el diseño encaja al milímetro.','Yes. Manuel Antonio comes to measure your home, sometimes the same day you visit the shop, so the design fits to the millimetre.'],
 ['¿Se puede financiar?','Can I pay in instalments?','Sí, podemos financiar una parte de la cocina. Te lo explicamos en la tienda sin compromiso.','Yes, we can finance part of the kitchen. We’ll explain it at the shop, no commitment.'],
 ['¿Incluís electrodomésticos?','Do you include appliances?','Sí: muebles, electrodomésticos de las principales marcas, encimera (por ejemplo Silestone), fregadero y grifo. Y coordinamos montadores, fontanero y marmolista.','Yes: furniture, appliances from the main brands, worktop (for example Silestone), sink and taps. And we coordinate fitters, plumber and stonemason.'],
 ['¿Qué horario tenéis?','What are your hours?','De lunes a viernes, de 10:00 a 14:00 y de 17:00 a 20:30. Estamos en C. Héroe de Sostoa, 82 (Carretera de Cádiz). ¿Te reservo una cita?','Monday to Friday, 10:00–14:00 and 17:00–20:30. We are at C. Héroe de Sostoa, 82 (Carretera de Cádiz). Shall I book you a visit?'],
];
function buildChat(){if(!$('#cl'))return;$('#cl').innerHTML='<div>'+L('¡Hola! Soy el asistente de Mi Cocina. Pregúntame lo que quieras sobre tu cocina nueva. 👋','Hi! I’m the Mi Cocina assistant. Ask me anything about your new kitchen. 👋')+'</div>';$('#qs').innerHTML=QA.map((q,i)=>'<button data-i="'+i+'">'+L(q[0],q[1])+'</button>').join('');$$('#qs button').forEach(b=>b.onclick=()=>{const q=QA[+b.dataset.i];ask(L(q[0],q[1]),L(q[2],q[3]))})}
function ask(q,a){const cl=$('#cl');cl.insertAdjacentHTML('beforeend','<div class="u"></div>');cl.lastChild.textContent=q;cl.insertAdjacentHTML('beforeend','<div class="t">…</div>');cl.scrollTop=cl.scrollHeight;setTimeout(()=>{cl.lastChild.remove();cl.insertAdjacentHTML('beforeend','<div></div>');cl.lastChild.textContent=a;cl.scrollTop=cl.scrollHeight},700)}
if($('#ci'))$('#ci').onsubmit=e=>{e.preventDefault();const v=$('#cin').value.trim();if(!v)return;$('#cin').value='';ask(v,L('En la web final te respondo con toda la información real de Mi Cocina. Si quieres, te paso con María o Manuel Antonio por WhatsApp.','On the final website I answer with all of Mi Cocina’s real information. If you like, I’ll put you through to María or Manuel Antonio on WhatsApp.'))};

/* ---------- booking ---------- */
let bd=0,bs=null;
function nextDays(){const r=[];const d=new Date();d.setHours(12);while(r.length<5){d.setDate(d.getDate()+1);const w=d.getDay();if(w>0&&w<6)r.push(new Date(d))}return r}
const DAYS=nextDays();
function buildBook(){
  const loc=LANG==='en'?'en-GB':'es-ES';
  $('#days').innerHTML=DAYS.map((d,i)=>'<button type="button" data-i="'+i+'" class="'+(i===bd?'on':'')+'">'+d.toLocaleDateString(loc,{weekday:'short'})+'<b>'+d.getDate()+'</b>'+d.toLocaleDateString(loc,{month:'short'})+'</button>').join('');
  const am=['10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30'],pm=['17:00','17:30','18:00','18:30','19:00','19:30','20:00'];
  const busy=t=>((t.charCodeAt(0)+t.charCodeAt(3)+bd*7)%5)===0;
  const btn=t=>'<button type="button" '+(busy(t)?'disabled':'')+' class="'+(bs===t?'on':'')+'">'+t+'</button>';
  $('#slots').innerHTML='<p>'+L('Mañana','Morning')+'</p>'+am.map(btn).join('')+'<p>'+L('Tarde','Afternoon')+'</p>'+pm.map(btn).join('');
  $$('#days button').forEach(b=>b.onclick=()=>{bd=+b.dataset.i;bs=null;buildBook()});
  $$('#slots button').forEach(b=>b.onclick=()=>{bs=b.textContent;buildBook()});
}
$('#bk').onsubmit=e=>{e.preventDefault();const d=DAYS[bd].toLocaleDateString(LANG==='en'?'en-GB':'es-ES',{weekday:'long',day:'numeric',month:'long'});const t=bs||'10:00';const n=$('#bn').value||'';
 demo(L('Cita reservada','Visit booked'),L('Demostración: en la web final la cita entra en vuestra agenda y el cliente recibe este WhatsApp al momento (y un recordatorio el día antes).','Demo: on the final website the visit goes into your calendar and the customer gets this WhatsApp instantly (plus a reminder the day before).'),L('✅ ¡Hola '+n+'! Te esperamos el '+d+' a las '+t+' en Mi Cocina (C. Héroe de Sostoa, 82). Trae fotos o medidas si las tienes. — María y Manuel Antonio','✅ Hi '+n+'! We’ll see you on '+d+' at '+t+' at Mi Cocina (C. Héroe de Sostoa, 82). Bring photos or measurements if you have them. — María and Manuel Antonio'))};

function renderAll(){buildCtl();draw();buildPort();filt();buildRev();buildMsgs();buildChat();buildBook()}

/* ---------- scroll scenes ---------- */
const nav=$('#nav'),hero=$('#hero'),hsk=$('#hsk'),hre=$('#hre'),pen=$('#hpen'),cap=$('#hcap'),hend=$('#hend'),hint=$('#hhint'),hbar=$('#hbar'),veil=$('#hveil'),beats=$$('#hero .beat');
const proc=$('#proceso'),track=$('#ptrack'),pbar=$('#pbar'),pn=$('#pn'),tuc=$('#tucocina'),okl=$$('#okl div');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(el.offsetHeight-innerHeight))};
let hp=0;
function frame(){
  const p=prog(hero);hp+=(p-hp)*.14;const q=hp;
  const z=1.05-q*.05;hsk.style.transform=hre.style.transform='scale('+z.toFixed(4)+')';
  const rv=clamp((q-.36)/.46);const e=rv*rv*(3-2*rv);
  hre.style.clipPath='inset(0 0 0 '+(100-e*100).toFixed(2)+'%)';
  pen.style.left=(100-e*100)+'%';pen.style.opacity=(rv>0&&rv<1)?1:0;
  veil.style.opacity=clamp((q-.62)/.2);
  cap.style.opacity=1-clamp(q/.12);$('#hwash').style.opacity=1-clamp(q/.14);cap.style.transform='translateY('+(-q*200)+'px)';cap.style.pointerEvents=q>.1?'none':'auto';
  hint.style.opacity=1-clamp(q/.05);
  beats.forEach(b=>b.classList.toggle('on',q>=+b.dataset.a&&q<+b.dataset.b));
  hend.style.opacity=clamp((q-.86)/.08);hbar.style.width=(q*100)+'%';
  nav.classList.toggle('solid',hero.getBoundingClientRect().bottom<80||(q>.02&&q<.62));
  // process
  const pp=prog(proc);const max=track.scrollWidth-innerWidth+innerWidth*.04;track.style.transform='translate3d('+(-pp*max).toFixed(1)+'px,0,0)';pbar.style.width=(pp*100)+'%';pn.textContent='0'+Math.min(5,1+Math.floor(pp*4.999));
  // phone
  if(tuc&&innerWidth>900){const tp=prog(tuc);const k=Math.min(MS.length-1,Math.floor(tp*(MS.length+.6))-0);if(k!==lastMs){lastMs=k;$$('#msgs .msg').forEach((m,i)=>{m.classList.toggle('vis',i<=k);requestAnimationFrame(()=>m.classList.toggle('on',i<=k))});const st=[0,2,3,4,6];okl.forEach((o,i)=>o.classList.toggle('on',k>=st[i]))}}
  requestAnimationFrame(frame);
}
applyLang();
if(innerWidth<=900){$$('#msgs .msg').forEach(m=>m.classList.add('vis','on'));okl.forEach(o=>o.classList.add('on'))}
requestAnimationFrame(frame);
})();
