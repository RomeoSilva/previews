(function(){
const S=window.SITE,B=document.body,R='',PG='';
const WA='34625494511',WAT=encodeURIComponent('Hola Romeo, he visto la propuesta de web para '+S.name);
const L=S.links.map(l=>[l[0],l[1],'']);const cta=S.cta;
const nav=document.createElement('header');nav.className='nav';
nav.innerHTML=`<div class="wrap in"><a class="brand" href="#top">${S.brand}<small>${S.sub}</small></a><nav class="links">${L.map(l=>`<a href="${R+l[0]}" class="${l[2]===PG?'on':''}">${l[1]}</a>`).join('')}</nav><div class="tools"><div class="lang"><button type="button" aria-label="Idioma / Language"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg><span id="lcur">ES</span></button><ul></ul></div><a class="btn" href="${cta[0]}">${cta[1]}</a><button class="burger" aria-label="Menú"><span></span><span></span></button></div></div>`;
B.prepend(nav);

const ALL={es:'Español',en:'English',fr:'Français',de:'Deutsch',it:'Italiano',nl:'Nederlands'};const LANGS=(S.langs||['es','en']).map(k=>[k,ALL[k]]);
const lw=nav.querySelector('.lang'),lul=lw.querySelector('ul');
lul.innerHTML=LANGS.map(l=>`<li data-l="${l[0]}">${l[1]}<small>${l[0].slice(0,2).toUpperCase()}</small></li>`).join('');
lw.querySelector('button').onclick=e=>{e.stopPropagation();lw.classList.toggle('open')};document.addEventListener('click',()=>lw.classList.remove('open'));
let DICT=null,CUR='es';const ORIG=new WeakMap(),OATTR=new WeakMap();
const walk=fn=>{const w=document.createTreeWalker(B,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(p&&!['SCRIPT','STYLE'].includes(p.tagName))fn(n)}};
const apply=l=>{const d=l==='es'?null:DICT[l];
 walk(n=>{if(!ORIG.has(n))ORIG.set(n,n.nodeValue);const o=ORIG.get(n),t=o.trim();if(!t)return;const v=d&&d[t];n.nodeValue=v?o.replace(t,v):o});
 document.querySelectorAll('[placeholder],[alt]').forEach(e=>{if(!OATTR.has(e))OATTR.set(e,{p:e.getAttribute('placeholder'),a:e.getAttribute('alt')});const o=OATTR.get(e);['p','a'].forEach(k=>{const at=k==='p'?'placeholder':'alt';if(o[k]!=null)e.setAttribute(at,d&&d[o[k].trim()]||o[k])})});
 if(!document.__t0)document.__t0=document.title;document.title=d&&d[document.__t0]||document.__t0;
 document.documentElement.lang=l;CUR=l;document.getElementById('lcur').textContent=l.slice(0,2).toUpperCase();lul.querySelectorAll('li').forEach(x=>x.classList.toggle('on',x.dataset.l===l));try{localStorage.setItem('pl_lang',l)}catch(e){}};
const setLang=async l=>{if(l!=='es'&&!DICT){try{DICT=await (await fetch('i18n/t.json')).json()}catch(e){return}}apply(l);if(l!=='es')window.__menuRedraw&&window.__menuRedraw()};
lul.onclick=e=>{const li=e.target.closest('li');if(li){lw.classList.remove('open');setLang(li.dataset.l)}};
window.__relang=()=>{if(CUR!=='es')apply(CUR)};
const mob=document.createElement('div');mob.className='mob';
mob.innerHTML=L.map(l=>`<a href="${R+l[0]}">${l[1]}</a>`).join('')+`<a href="${cta[0]}" style="border:0;margin-top:18px"><span class="btn light">${cta[1]}</span></a>`;
B.prepend(mob);
nav.querySelector('.burger').onclick=()=>{mob.classList.toggle('open');nav.classList.toggle('solid',false);nav.style.color=mob.classList.contains('open')?'#fff':''};
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mob.classList.remove('open')));
const onS=()=>nav.classList.toggle('solid',scrollY>60&&!mob.classList.contains('open'));addEventListener('scroll',onS,{passive:true});onS();

const f=document.createElement('div');
f.innerHTML=`<section class="prop pad"><div class="wrap"><div class="lbl" style="justify-content:center">Propuesta de web</div><h2>Esto es un <em>boceto</em>. La web final es vuestra.</h2><p>Lo he preparado sin vuestras fotos ni vuestros textos definitivos: las imágenes son ilustrativas y los datos marcados como «ejemplo» están por confirmar. ${S.propx}</p><a class="btn light" href="https://wa.me/${WA}?text=${WAT}" target="_blank" rel="noopener">Hablar con Romeo por WhatsApp</a></div></section>
<footer><div class="wrap"><div class="g"><div><div class="brand">${S.brand}</div><p>${S.fabout}</p></div><div><h4>Contacto</h4><p>${S.addr}</p><a href="tel:${S.tel}">${S.telh}</a></div><div><h4>${S.brand}</h4>${L.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}</div><div><h4>Horario</h4><p>${S.hours}</p></div></div><div class="bot"><span>© ${S.name} · Boceto de propuesta, no es la web oficial</span><span>Propuesta de Nokoko · nokoko.es</span></div></div></footer>
<div class="pill"><span>Boceto de propuesta<i> · por Nokoko</i></span><a href="https://wa.me/${WA}?text=${WAT}" target="_blank" rel="noopener">Me interesa</a></div>
<div class="modal" id="modal"><div class="box"><div class="ok">✓</div><h3 id="mt">Solicitud recibida</h3><div class="sum" id="ms"></div><p>Esto es una demostración. En la web final, esta solicitud llega al instante a vuestro WhatsApp y a vuestro correo, y el cliente recibe su confirmación.</p><button class="btn" id="mc">Entendido</button></div></div>`;
while(f.firstChild)B.appendChild(f.firstChild);
const modal=document.getElementById('modal');document.getElementById('mc').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};

document.querySelectorAll('.chips').forEach(c=>c.addEventListener('click',e=>{const t=e.target.closest('.chip');if(!t)return;if(!c.dataset.multi)c.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));t.classList.toggle('on',c.dataset.multi?undefined:true)}));
document.querySelectorAll('input[type=date]').forEach((d,i)=>{const t=new Date(Date.now()+864e5*(2+i*3));d.value=t.toISOString().slice(0,10);d.min=new Date().toISOString().slice(0,10)});
document.querySelectorAll('form[data-demo]').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();const rows=[];fm.querySelectorAll('[data-k]').forEach(el=>{let v=el.classList.contains('chips')?[...el.querySelectorAll('.chip.on')].map(x=>x.textContent.trim()).join(', '):el.value;if(v)rows.push(`<b>${el.dataset.k}</b>: ${String(v).replace(/</g,'&lt;')}`)});document.getElementById('mt').textContent=fm.dataset.demo;document.getElementById('ms').innerHTML=rows.join('<br>');modal.classList.add('open');window.__relang()}));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* video hero driven by scroll */
document.querySelectorAll('.vhero[data-mode=video]').forEach(h=>{const v=h.querySelector('video'),mob=innerWidth<760,bar=h.querySelector('.bar'),beats=[...h.querySelectorAll('.beat')],cap=h.querySelector('.cap');v.poster=mob?h.dataset.pm:h.dataset.pd;v.src=mob?h.dataset.m:h.dataset.d;v.muted=true;v.play().catch(()=>{});
 const tick=()=>{const r=h.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));v.style.transform=`scale(${1+p*.16}) translateY(${p*-3}%)`;bar.style.width=(p*100)+'%';cap.style.opacity=p<.12?1:Math.max(0,1-(p-.12)*8);beats.forEach(b=>{const a=+b.dataset.a,z=+b.dataset.b;b.classList.toggle('on',p>=a&&p<z)});requestAnimationFrame(tick)};requestAnimationFrame(tick)});
/* cinematic story */
document.querySelectorAll('.story').forEach(z=>{const F=[...z.querySelectorAll('figure')],I=[...z.querySelectorAll('.it')],R=[...z.querySelectorAll('.rail b')],ci=z.querySelector('.ci'),n=F.length;z.style.height=(n*95+30)+'vh';let last=-1;
 const t=()=>{const r=z.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),q=p*n;
  F.forEach((f,i)=>{const e=q-i,rv=i?Math.min(1,Math.max(0,e/.45)):1;f.style.clipPath=`inset(${(1-rv)*100}% 0 0 0)`;f.firstChild.style.transform=`scale(${1.22-.22*Math.min(1,Math.max(0,(e+.1)/1.1))})`});
  const idx=Math.min(n-1,Math.floor(q));if(idx!==last){I.forEach((x,i)=>x.classList.toggle('on',i===idx));if(ci)ci.textContent=String(idx+1).padStart(2,'0');last=idx}
  R.forEach((b,i)=>b.style.height=Math.min(1,Math.max(0,q-i))*100+'%');requestAnimationFrame(t)};requestAnimationFrame(t)});
/* parallax gallery + generic */
const PGC=[...document.querySelectorAll('.pgal .col')],PX=[...document.querySelectorAll('[data-par]')];
document.querySelectorAll('.pgal figure').forEach(f=>io.observe(f));
const ptick=()=>{const vh=innerHeight;PGC.forEach((c,i)=>{const r=c.parentElement.getBoundingClientRect(),o=(r.top+r.height/2-vh/2);c.style.transform=`translateY(${o*[-.1,.06,-.16][i%3]}px)`});PX.forEach(e=>{const r=e.getBoundingClientRect(),o=(r.top+r.height/2-vh/2);e.style.transform=`translateY(${o*(+e.dataset.par)}px) scale(1.12)`});requestAnimationFrame(ptick)};if(PGC.length||PX.length)requestAnimationFrame(ptick);
document.querySelectorAll('.vhero:not([data-mode=video])').forEach(h=>{const cv=h.querySelector('canvas'),cx=cv.getContext('2d'),mob=innerWidth<760,N=+h.dataset.n,dir=mob?'m':'d',imgs=new Array(N),bar=h.querySelector('.bar'),beats=[...h.querySelectorAll('.beat')],cap=h.querySelector('.cap');let cur=-1,need=0;
 const load=i=>{if(imgs[i])return imgs[i];const im=new Image();im.decoding='async';im.src=`${h.dataset.src}/${dir}/${String(i).padStart(3,'0')}.webp`;im.onload=()=>{if(Math.abs(i-need)<2)draw(need,true)};imgs[i]=im;return im};
 for(let i=0;i<N;i+=8)load(i);setTimeout(()=>{for(let i=0;i<N;i++)load(i)},400);
 const fit=()=>{const r=devicePixelRatio>1?1.5:1;cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;draw(need,true)};
 const draw=(i,force)=>{if(i===cur&&!force)return;let im=imgs[i];if(!im||!im.complete||!im.naturalWidth){for(let k=1;k<N;k++){const a=imgs[i-k]||imgs[i+k];if(a&&a.complete&&a.naturalWidth){im=a;break}}}if(!im||!im.naturalWidth)return;cur=i;const W=cv.width,H=cv.height,s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,hh=im.naturalHeight*s;cx.drawImage(im,(W-w)/2,(H-hh)/2,w,hh)};
 const tick=()=>{const r=h.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));need=Math.min(N-1,Math.round(p*(N-1)));draw(need);bar.style.width=(p*100)+'%';cap.style.opacity=p<.12?1:Math.max(0,1-(p-.12)*8);beats.forEach(b=>{const a=+b.dataset.a,z=+b.dataset.b;b.classList.toggle('on',p>=a&&p<z)});requestAnimationFrame(tick)};
 addEventListener('resize',fit);fit();load(0).onload=()=>draw(0,true);requestAnimationFrame(tick)});
/* horizontal pinned scroll */
document.querySelectorAll('.hz').forEach(z=>{const tr=z.querySelector('.track'),pg=z.querySelector('.prog i');const size=()=>{z.style.height=(tr.scrollWidth-innerWidth+innerHeight+200)+'px'};size();addEventListener('resize',size);
 const t=()=>{const r=z.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));tr.style.transform=`translateX(${-p*(tr.scrollWidth-innerWidth)}px)`;if(pg)pg.style.width=p*100+'%';requestAnimationFrame(t)};requestAnimationFrame(t)});
document.querySelectorAll('.build,.strips').forEach(el=>io.observe(el));
const hs=[...document.querySelectorAll('.hero .bg img')];if(hs.length>1){let i=0;setInterval(()=>{hs[i].classList.remove('on');i=(i+1)%hs.length;hs[i].classList.add('on')},6500)}

const M=window.MENU,box=document.getElementById('menu'),tabs=document.getElementById('tabs');
if(M&&box){const draw=k=>{window.__menuK=k;box.innerHTML=M[k].map(x=>`<div class="mi"><div class="n">${x[0]}${x[2]?`<small>${x[2]}</small>`:''}</div><div class="d"></div><div class="p">${x[1]}</div></div>`).join('');tabs.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.k===k));window.__relang&&window.__relang()};
window.__menuRedraw=()=>draw(window.__menuK||Object.keys(M)[0]);tabs.innerHTML=Object.keys(M).map(k=>`<button class="tab" data-k="${k}">${k}</button>`).join('');tabs.onclick=e=>{const t=e.target.closest('.tab');if(t)draw(t.dataset.k)};draw(Object.keys(M)[0])}

if(window.Lenis&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const l=new Lenis({lerp:.1});const raf=t=>{l.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
document.querySelectorAll('a[href*="#"]').forEach(a=>a.addEventListener('click',e=>{const u=new URL(a.href);if(u.pathname===location.pathname&&u.hash){const t=document.querySelector(u.hash);if(t){e.preventDefault();l.scrollTo(t,{offset:-70})}}}))}
let pref=null;try{pref=localStorage.getItem('pl_lang')}catch(e){}
if(!pref){const nl=(navigator.language||'es').toLowerCase();const m=LANGS.find(l=>nl.startsWith(l[0]));pref=m?m[0]:(LANGS[1]?LANGS[1][0]:'es')}
if(pref&&pref!=='es')setLang(pref);
})();
