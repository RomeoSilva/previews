document.body.insertAdjacentHTML('afterbegin','<div class="grid" aria-hidden="true"></div>\n<nav>\n  <span id="dev"></span>\n  <span class="links"><a href="#project">PROJECT</a><a href="#sheets">SHEETS</a><a href="#location">LOCATION</a><a class="cta" href="#enquire">ENQUIRE</a></span>\n</nav>\n<main>\n<section class="scene" id="project">\n  <div class="stage">\n    <div class="copy">\n      <div class="step" data-at="0">\n        <div class="lab acc" id="sheet0"></div>\n        <h1 class="serif" id="name"></h1>\n        <p class="lede serif" id="lede"></p>\n        <div class="lab" style="color:var(--mute)">Scroll to build it ↓</div>\n      </div>\n      <div class="step" data-at="1">\n        <div class="lab acc">Sheet 02 · The structure</div>\n        <h2 class="serif" id="h2a"></h2>\n        <div class="stats" id="stats"></div>\n      </div>\n      <div class="step" data-at="2">\n        <div class="lab acc">Sheet 03 · Inside</div>\n        <h2 class="serif">Every floor has a reason.</h2>\n        <ul class="am" id="am"></ul>\n      </div>\n      <div class="step" data-at="3">\n        <div class="lab acc">Sheet 04 · Topped out</div>\n        <h2 class="serif" id="h2c"></h2>\n        <a class="btn" href="#enquire">REGISTER YOUR INTEREST</a>\n      </div>\n    </div>\n    <div class="draw" aria-hidden="true">\n      <div class="rig" id="rig">\n        <div class="tower a"><span class="tag">BUILDING A</span></div>\n        <div class="tower b"><span class="tag">BUILDING B</span></div>\n        <div class="pod"></div><div class="ground"></div>\n      </div>\n    </div>\n    <div class="counter"><b id="cnt">00</b><span id="cntl"></span></div>\n    <div class="prog" id="prog"></div>\n  </div>\n</section>\n<section class="sheets" id="sheets">\n  <article class="sheet">\n    <div class="lab"><span>Plan sheet A</span><span>Residences</span></div>\n    <h3 class="serif" id="typH"></h3>\n    <p id="resP"></p>\n    <div class="cols" id="types"></div>\n  </article>\n  <article class="sheet" id="location">\n    <div class="lab"><span>Plan sheet B</span><span>Location</span></div>\n    <h3 class="serif" id="locH"></h3>\n    <div class="bars" id="bars"></div>\n  </article>\n  <article class="sheet">\n    <div class="lab"><span>Plan sheet C</span><span>Payment plan</span></div>\n    <h3 class="serif" id="payH"></h3>\n    <div class="split"><div class="c" id="payC"></div><div class="h" id="payHn"></div></div>\n    <div class="cols" id="pay"></div>\n  </article>\n</section>\n<section class="end" id="enquire">\n  <div class="lab acc">Final sheet</div>\n  <h2 class="serif" id="endH"></h2>\n  <button class="btn" id="enq" type="button">REGISTER YOUR INTEREST</button>\n  <p class="note" id="enqNote">This is a concept preview. In the finished site this button opens your enquiry form and WhatsApp line.</p>\n</section>\n</main>\n<div class="band" id="band"></div>\n');
const D=window.PREVIEW;
document.title=D.project+' \u00b7 Concept preview for '+D.developerName;
const $=id=>document.getElementById(id), el=(t,h)=>{const e=document.createElement(t);e.innerHTML=h;return e};
$('dev').textContent=D.developer; $('name').textContent=D.project; $('lede').textContent=D.lede;
$('sheet0').textContent='Sheet 01 · '+D.place; $('h2a').textContent=D.structureTitle; $('h2c').textContent=D.toppedTitle;
$('cntl').textContent='/ '+D.floors+' FLOORS'; $('resP').textContent=D.resText; $('locH').textContent=D.locTitle;
$('payH').textContent=D.payTitle;$('typH').textContent=D.typesTitle||'Ways to live here.';if(D.towers===1){document.querySelector('.tower.b').remove();document.querySelector('.pod').remove();const t=document.querySelector('.tower.a');t.style.left='28%';t.style.width='44%';t.querySelector('.tag').textContent=D.towerLabel||'THE BUILDING'}if(!D.pay||!D.pay.length){document.getElementById('payH').closest('.sheet').remove()} $('payC').textContent=D.payC; $('payHn').textContent=D.payH; $('endH').textContent=D.endTitle;
$('band').textContent='Concept preview prepared for '+D.developerName+' by Unbuilt';
D.stats.forEach(s=>$('stats').appendChild(el('div','<span>'+s[0].toUpperCase()+'</span><b>'+s[1]+'</b>')));
D.amenities.forEach(a=>$('am').appendChild(el('li',a)));
D.types.forEach(t=>$('types').appendChild(el('div','<b>'+t[0]+'</b>'+t[1])));
(D.pay||[]).forEach(t=>$('pay').appendChild(el('div','<b>'+t[0]+'</b>'+t[1])));
const maxT=Math.max(...D.times.map(t=>t[1]));
D.times.forEach(t=>{const b=el('div','<span>'+t[0]+'<i style="width:'+Math.round(t[1]/maxT*100)+'%"></i></span><em>'+t[1]+' min</em>');b.className='bar';$('bars').appendChild(b)});
const floors=[];document.querySelectorAll('.tower').forEach(tw=>{const a=[];for(let i=0;i<D.floors;i++){const f=document.createElement('div');f.className='fl';tw.appendChild(f);a.push(f)}floors.push(a)});
$('enq').addEventListener('click',()=>{$('enqNote').style.color='#F2EFE8'});

/* ---- Scroll engine: one rAF loop, lerped progress ---- */
const scene=document.querySelector('.scene'),steps=[...document.querySelectorAll('.step')],sheets=[...document.querySelectorAll('.sheet')],rig=$('rig'),prog=$('prog'),cnt=$('cnt');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=0,lastLit=-1;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function target(){const r=scene.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight),0,1)}
function frame(){
  const t=target();cur=reduce?t:cur+(t-cur)*0.09;if(Math.abs(t-cur)<0.0004)cur=t;
  prog.style.transform='scaleX('+cur+')';
  const built=clamp((cur-0.08)/0.72,0,1),lit=Math.round(built*D.floors);
  if(lit!==lastLit){floors.forEach(a=>a.forEach((f,i)=>{f.classList.toggle('lit',i<lit);f.classList.toggle('cur',i===lit-1&&lit<D.floors)}));cnt.textContent=String(lit).padStart(2,'0');lastLit=lit}
  rig.style.transform='rotateY('+(-22+cur*30)+'deg) rotateX('+(6-cur*4)+'deg)';
  const seg=cur<0.12?0:cur<0.45?1:cur<0.8?2:3;
  steps.forEach((s,i)=>{const on=i===seg;const o=parseFloat(s.dataset.o||0),n=reduce?(on?1:0):o+((on?1:0)-o)*(on?0.1:0.3);s.dataset.o=n;s.style.opacity=n;s.style.transform='translateY('+((1-n)*24)+'px)';s.classList.toggle('on',on)});
  sheets.forEach((s,i)=>{const r=s.getBoundingClientRect(),p=clamp((innerHeight-r.top)/(innerHeight*0.75),0,1),dir=i%2?-1:1;const c=parseFloat(s.dataset.p||0),n=reduce?1:c+(p-c)*0.1;s.dataset.p=n;s.style.transform='rotateY('+(dir*(1-n)*24)+'deg) translateY('+((1-n)*60)+'px)';s.style.opacity=0.25+n*0.75});
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
