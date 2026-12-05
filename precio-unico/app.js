(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let EN=false;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
$$('[data-svg-en]').forEach(e=>e.dataset.svgEs=e.textContent);
function setLang(en){EN=en;
  $$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);
  $$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);
  $$('[data-svg-en]').forEach(e=>e.textContent=en?e.dataset.svgEn:e.dataset.svgEs);
  $('#lang').textContent=en?'ES':'EN';document.documentElement.lang=en?'en':'es';
  renderSvc();print(false);renderDays();renderCal();}
$('#lang').onclick=()=>setLang(!EN);
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>20),{passive:true});

/* ---- swinging price tag (pendulum + drag) ---- */
const tag=$('#tag');let ang=18,vel=0,drag=false,lastX=0;
function swing(){if(!drag){vel+=-ang*0.012;vel*=0.985;ang+=vel;}tag.style.transform=`rotate(${ang}deg)`;requestAnimationFrame(swing)}
swing();
tag.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;tag.setPointerCapture(e.pointerId)});
tag.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;ang=Math.max(-55,Math.min(55,ang-dx*0.35));vel=-dx*0.12});
const rel=()=>{drag=false};tag.addEventListener('pointerup',rel);tag.addEventListener('pointercancel',rel);
setInterval(()=>{if(!drag&&Math.abs(ang)<2&&Math.abs(vel)<.2)vel+=(Math.random()>.5?1:-1)*1.4},3500);

/* ---- colour wheel ---- */
const wg=$('#wheelg'),cols=['#ff8a1f','#ffb21f','#ffd91f','#b7dd2b','#3cc86a','#2bc4b4','#2b9be0','#4b6be8','#7b61ff','#b14ee6','#e94aa6','#ff4f4f'];
cols.forEach((c,i)=>{const a0=(i*30-105)*Math.PI/180,a1=((i+1)*30-105)*Math.PI/180,R=96,r=50;
  const p=`M${100+r*Math.cos(a0)} ${100+r*Math.sin(a0)} L${100+R*Math.cos(a0)} ${100+R*Math.sin(a0)} A${R} ${R} 0 0 1 ${100+R*Math.cos(a1)} ${100+R*Math.sin(a1)} L${100+r*Math.cos(a1)} ${100+r*Math.sin(a1)} A${r} ${r} 0 0 0 ${100+r*Math.cos(a0)} ${100+r*Math.sin(a0)}Z`;
  const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',p);el.setAttribute('fill',c);el.setAttribute('stroke','#1B1A2E');el.setAttribute('stroke-width','1.5');wg.appendChild(el)});

/* ---- before / after ---- */
const bar=$('#bar'),bab=$('#bab'),bah=$('#bah');
function ba(v){bab.style.clipPath=`inset(0 ${100-v}% 0 0)`;bah.style.left=v+'%'}
bar.addEventListener('input',()=>ba(+bar.value));ba(50);
let baDone=false;
const baIO=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!baDone){baDone=true;let t=0;const run=()=>{t+=.02;const v=50+38*Math.sin(t*3)*Math.max(0,1-t/2.2);ba(v);bar.value=v;if(t<2.2)requestAnimationFrame(run);else{ba(50);bar.value=50}};run()}},{threshold:.5});
baIO.observe($('#ba'));

/* ---- ticket ---- */
const SV=[['corte','Corte y peinado','Cut & style','Lavado incluido','Wash included',[28,32,36]],
['brush','Brushing','Blow-dry','Ondas o liso','Waves or straight',[18,22,26]],
['mechas','Mechas','Highlights','Con matiz incluido','Toner included',[75,90,105]],
['bal','Balayage','Balayage','Degradado natural','Natural gradient',[95,115,135]],
['tinte','Tinte raíz','Root colour','Cobertura de canas','Grey coverage',[38,42,46]],
['matiz','Matiz antinaranja','Anti-orange toner','Neutraliza el cobre','Neutralises brass',[25,28,32]],
['spa','Head spa','Head spa','Ritual relajante','Relaxing ritual',[45,45,45]],
['trat','Tratamiento hidratante','Moisture treatment','Brillo y suavidad','Shine and softness',[20,24,28]]];
let L=1;const pick=new Set(['corte','matiz']);
function renderSvc(){$('#svc').innerHTML=SV.map(s=>`<button type="button" class="sv ${pick.has(s[0])?'on':''}" data-k="${s[0]}"><span class="ck">${pick.has(s[0])?'✓':''}</span><span style="flex:1"><b>${EN?s[2]:s[1]}</b><small>${EN?s[4]:s[3]}</small></span><span class="pr">${s[5][L]} €</span></button>`).join('')}
$('#svc').addEventListener('click',e=>{const b=e.target.closest('.sv');if(!b)return;const k=b.dataset.k;pick.has(k)?pick.delete(k):pick.add(k);renderSvc();print(true)});
$$('#len button').forEach(b=>b.onclick=()=>{$$('#len button').forEach(x=>x.classList.toggle('on',x===b));L=+b.dataset.l;renderSvc();print(true)});
function print(anim){const sel=SV.filter(s=>pick.has(s[0]));let tot=0;
  $('#plines').innerHTML=sel.length?sel.map(s=>{tot+=s[5][L];return `<p><span>${(EN?s[2]:s[1]).toUpperCase()}</span><span>${s[5][L]},00</span></p>`}).join(''):`<span class="em">${EN?'— choose a service —':'— elige un servicio —'}</span>`;
  $('#ptotal').textContent=tot+' €';
  const d=new Date();$('#pdate').textContent=d.toLocaleDateString(EN?'en-GB':'es-ES')+' · '+(EN?'ticket nº ':'ticket nº ')+String(1000+sel.length*137%997).padStart(4,'0');
  if(anim){const p=$('#paper');p.classList.remove('pr');void p.offsetWidth;p.classList.add('pr')}
  const len=EN?['short','medium','long'][L]:['corto','medio','largo'][L];
  const msg=EN?`Hi! I'd like to book: ${sel.map(s=>s[2]).join(', ')} (${len} hair). Ticket seen on the website: ${tot} €.`:`¡Hola! Quiero reservar: ${sel.map(s=>s[1]).join(', ')} (pelo ${len}). Ticket visto en la web: ${tot} €.`;
  $('#tbook').href='https://wa.me/34646135046?text='+encodeURIComponent(msg);}

/* ---- head spa ritual ---- */
const rit=$$('#ritual li');
function ritual(){const r=$('#ritual').getBoundingClientRect();const p=(innerHeight*.75-r.top)/(r.height+innerHeight*.3);rit.forEach((li,i)=>li.classList.toggle('on',p>i/rit.length))}
addEventListener('scroll',ritual,{passive:true});

/* ---- colour wheel rotation on scroll ---- */
const wh=$('#wheel');
addEventListener('scroll',()=>{const r=wh.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(innerHeight-r.top)/(innerHeight+r.height);wh.style.transform=`rotate(${(p-.5)*40}deg)`},{passive:true});

/* ---- calendar ---- */
function renderCal(){const g=$('#calg');let h='';const N=EN?['M','T','W','T','F','S','S']:['L','M','X','J','V','S','D'];N.forEach(n=>h+=`<i style="background:none;font-weight:700">${n}</i>`);for(let i=1;i<=42;i++)h+=`<i data-d="${i}">${i<=31?i:''}</i>`;g.innerHTML=h}
let calRun=false;
const calIO=new IntersectionObserver(async es=>{if(!es[0].isIntersecting||calRun)return;calRun=true;
  const w=ms=>new Promise(r=>setTimeout(r,ms));
  const cells=$$('#calg i[data-d]');cells[1].classList.add('c');await w(500);
  for(let i=2;i<=29;i+=1){cells[i].classList.add('pass');await w(35)}
  cells[30].classList.add('r');await w(300);$('#bubble').classList.add('on');},{threshold:.4});
calIO.observe($('#cal'));

/* ---- booking ---- */
let dSel=0,tSel=null;
function renderDays(){const d0=new Date();$('#days').innerHTML=Array.from({length:10},(_,i)=>{const d=new Date(d0);d.setDate(d0.getDate()+i+1);const sun=d.getDay()===0;return `<button type="button" class="${i===dSel?'on':''} ${sun?'sunday':''}" data-i="${i}"><small>${d.toLocaleDateString(EN?'en-GB':'es-ES',{weekday:'short'}).replace('.','')}</small>${d.getDate()}</button>`}).join('');
  const T=['10:00','11:00','12:30','13:30','16:00','17:00','18:30','19:30'];$('#slots').innerHTML=T.map((t,i)=>`<button type="button" ${((i+dSel)%4===1)?'disabled':''} class="${tSel===t?'on':''}">${t}</button>`).join('')}
$('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dSel=+b.dataset.i;tSel=null;renderDays()});
$('#slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;tSel=b.textContent;renderDays()});
$('#bk').addEventListener('submit',e=>{e.preventDefault();$('#ok').hidden=false});

/* ---- reveal ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.m-txt,.c-txt,.a-grid>div:first-child').forEach(e=>{e.classList.add('rv');io.observe(e)});

renderSvc();print(false);renderDays();renderCal();ritual();
if(/^en/i.test(navigator.language))setLang(true);
})();
