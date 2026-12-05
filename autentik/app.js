(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg';let EN=false;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
function setLang(en){EN=en;$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);$('#lang').textContent=en?'ES':'EN';document.documentElement.lang=en?'en':'es';drawSim();renderDays()}
$('#lang').onclick=()=>setLang(!EN);
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>30),{passive:true});

/* quadratic helper */
const q=(p0,p1,p2,t)=>[(1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0],(1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]];
const qd=(p0,p1,p2,t)=>[2*(1-t)*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),2*(1-t)*(p1[1]-p0[1])+2*t*(p2[1]-p1[1])];
function lashes(g,P,n,lenF,w,tilt){g.innerHTML='';for(let i=0;i<n;i++){const t=.06+.88*i/(n-1);const [x,y]=q(...P,t);const [dx,dy]=qd(...P,t);const L=Math.hypot(dx,dy);let nx=dy/L,ny=-dx/L;if(ny>0){nx=-nx;ny=-ny}
  const len=lenF(t,i);const ang=Math.atan2(ny,nx)+(t-.5)*tilt;const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;
  const l=document.createElementNS(NS,'path');const cx=x+Math.cos(ang)*len*.55+(t-.5)*6,cy=y+Math.sin(ang)*len*.55;l.setAttribute('d',`M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);l.setAttribute('stroke-width',w);l.setAttribute('fill','none');g.appendChild(l)}}

/* hero eye */
const HP=[[20,90],[150,-10],[280,90]];
lashes($('#hlashes'),HP,22,(t)=>14+10*Math.sin(Math.PI*t)+8*t,2.2,.9);
const iris=$('#iris'),pupil=$('#pupil'),glint=$('#glint');let tx=0,ty=0,cx=0,cy=0,auto=true,at=0;
addEventListener('pointermove',e=>{const r=$('#heye').getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.56);const d=Math.hypot(dx,dy)||1;tx=dx/d*Math.min(34,d/8);ty=dy/d*Math.min(12,d/14);auto=false;clearTimeout(window.__a);window.__a=setTimeout(()=>auto=true,2500)},{passive:true});
(function look(){if(auto){at+=.012;tx=Math.sin(at)*28;ty=Math.sin(at*1.7)*7}cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
  iris.setAttribute('cx',150+cx);iris.setAttribute('cy',90+cy);pupil.setAttribute('cx',150+cx);pupil.setAttribute('cy',90+cy);glint.setAttribute('cx',162+cx);glint.setAttribute('cy',78+cy);requestAnimationFrame(look)})();
const blink=$('#blink');
function doBlink(){let k=0;const s=()=>{k++;const h=k<=5?k*32:Math.max(0,(10-k)*32);blink.setAttribute('height',h);if(k<10)requestAnimationFrame(s)};s();setTimeout(doBlink,3200+Math.random()*2500)}
setTimeout(doBlink,2000);

/* simulator */
const SP=[[30,140],[200,0],[370,140]];let eff='natural',bro='soft';
const ED={natural:['Natural','Natural','Clásicas pelo a pelo: más densidad sin que se note.','Classic one-by-one: more density without looking done.'],
volume:['Volumen','Volume','Abanicos ligeros para una mirada más intensa.','Light fans for a more intense look.'],
wispy:['Wispy','Wispy','Picos más largos entre pestañas: efecto rímel.','Longer spikes between lashes: mascara effect.'],
cat:['Cat eye','Cat eye','Más largo hacia fuera: alarga y eleva el ojo.','Longer at the outer corner: lifts and elongates.']};
function drawSim(){const mm=+$('#slen').value,L=mm*5.2;$('#slenv').textContent=mm+' mm';const g=$('#slashes');
  if(eff==='natural')lashes(g,SP,34,t=>L*(.75+.35*Math.sin(Math.PI*t)),2.2,.7);
  if(eff==='volume'){lashes(g,SP,70,(t,i)=>L*(.85+.3*Math.sin(Math.PI*t))*(i%2?.92:1),1.7,1.1)}
  if(eff==='wispy')lashes(g,SP,48,(t,i)=>L*(i%5===0?1.35:.78)*(.8+.3*Math.sin(Math.PI*t)),1.9,.8);
  if(eff==='cat')lashes(g,SP,44,t=>L*(.5+.85*t),2,.55);
  const br=$('#brow');
  if(bro==='soft'){br.setAttribute('d','M40 40 Q200 -20 360 50');br.setAttribute('stroke-width',8);br.setAttribute('opacity',.55)}
  if(bro==='lam'){br.setAttribute('d','M40 42 Q190 -34 360 46');br.setAttribute('stroke-width',14);br.setAttribute('opacity',.8)}
  if(bro==='design'){br.setAttribute('d','M44 46 Q250 -30 356 52');br.setAttribute('stroke-width',11);br.setAttribute('opacity',.95)}
  const d=ED[eff];$('#sname').textContent=d[EN?1:0];$('#sdesc').textContent=d[EN?3:2];
  const bn=EN?{soft:'brows as they are',lam:'brow lamination',design:'brow design + tint'}[bro]:{soft:'cejas como están',lam:'laminado de cejas',design:'diseño + tinte de cejas'}[bro];
  const msg=EN?`Hi Kathe! I designed my look on the website: ${d[1]} lashes, ${mm} mm, ${bn}. When do you have a slot?`:`¡Hola Kathe! He diseñado mi mirada en la web: pestañas ${d[0]}, ${mm} mm, ${bn}. ¿Cuándo tienes hueco?`;
  $('#sbook').href='https://wa.me/34631824296?text='+encodeURIComponent(msg)}
$('#effect').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;eff=b.dataset.e;$$('#effect button').forEach(x=>x.classList.toggle('on',x===b));drawSim()});
$('#brows').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;bro=b.dataset.b;$$('#brows button').forEach(x=>x.classList.toggle('on',x===b));drawSim()});
$('#slen').addEventListener('input',drawSim);

/* services floating image */
const fl=$('#svfloat'),fi=fl.querySelector('img');
$$('#svlist article').forEach(a=>{a.addEventListener('mouseenter',()=>{fi.src=a.dataset.img;fl.classList.add('on')});a.addEventListener('mouseleave',()=>fl.classList.remove('on'))});
addEventListener('mousemove',e=>{fl.style.left=e.clientX+'px';fl.style.top=e.clientY+'px'},{passive:true});

/* booking */
let dSel=0,tSel=null;
function renderDays(){const d0=new Date(),L=[];for(let k=1;L.length<8;k++){const d=new Date(d0);d.setDate(d0.getDate()+k);if(d.getDay()!==0)L.push(d)}
  $('#days').innerHTML=L.map((d,i)=>`<button type="button" data-i="${i}" class="${i===dSel?'on':''}"><small>${d.toLocaleDateString(EN?'en-GB':'es-ES',{weekday:'short'}).replace('.','')}</small><b>${d.getDate()}</b></button>`).join('');
  const T=['10:00','11:30','13:00','16:30','18:00','19:30'];$('#slots').innerHTML=T.map((t,i)=>`<button type="button" ${(i+dSel)%3===2?'disabled':''} class="${tSel===t?'on':''}">${t}</button>`).join('')}
$('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dSel=+b.dataset.i;tSel=null;renderDays()});
$('#slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;tSel=b.textContent;renderDays()});
$('#bsvc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#bsvc button').forEach(x=>x.classList.toggle('on',x===b))});
$('#bk').addEventListener('submit',e=>{e.preventDefault();$('#ok').hidden=false});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
io.observe($('.track'));$$('.k-revs blockquote,.k-img').forEach(e=>{e.classList.add('rv');io.observe(e)});

drawSim();renderDays();
if(/^en/i.test(navigator.language))setLang(true);
})();
