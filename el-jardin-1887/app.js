(function(){
const B=document.body,R=B.dataset.root||'',PG=B.dataset.page||'',STAY=PG==='alojamientos';
const WA='34625494511',WAT=encodeURIComponent('Hola Romeo, he visto la propuesta de web para El Jardín 1887');
const L=[['index.html','Restaurante','inicio'],['index.html#carta','Carta','carta'],['salones.html','Salones privados','salones'],['flamenco.html','Flamenco','flamenco'],['heladeria.html','Heladería','heladeria'],['alojamientos/','Alojamientos','alojamientos']];
const cta=STAY?['#reservar','Reservar estancia']:PG==='salones'?['#solicitud','Solicitar salón']:PG==='flamenco'?['#entradas','Comprar entradas']:[R+'index.html#reservar','Reservar mesa'];
const nav=document.createElement('header');nav.className='nav';
nav.innerHTML=`<div class="wrap in"><a class="brand" href="${R}index.html">El Jardín<small>${STAY?'Alojamientos · Málaga centro':'Málaga · desde 1887'}</small></a><nav class="links">${L.map(l=>`<a href="${R+l[0]}" class="${l[2]===PG?'on':''}">${l[1]}</a>`).join('')}</nav><a class="btn" href="${cta[0]}">${cta[1]}</a><button class="burger" aria-label="Menú"><span></span><span></span></button></div>`;
B.prepend(nav);
const mob=document.createElement('div');mob.className='mob';
mob.innerHTML=L.map(l=>`<a href="${R+l[0]}">${l[1]}</a>`).join('')+`<a href="${cta[0]}" style="border:0;margin-top:18px"><span class="btn light">${cta[1]}</span></a>`;
B.prepend(mob);
nav.querySelector('.burger').onclick=()=>{mob.classList.toggle('open');nav.classList.toggle('solid',false);nav.style.color=mob.classList.contains('open')?'#fff':''};
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mob.classList.remove('open')));
const onS=()=>nav.classList.toggle('solid',scrollY>60&&!mob.classList.contains('open'));addEventListener('scroll',onS,{passive:true});onS();

const f=document.createElement('div');
f.innerHTML=`<section class="prop pad"><div class="wrap"><div class="lbl" style="justify-content:center">Propuesta de web</div><h2>Esto es un <em>boceto</em>. La web final es vuestra.</h2><p>Lo he preparado sin vuestras fotos ni vuestros textos definitivos: las imágenes son ilustrativas y los datos marcados como «ejemplo» están por confirmar. Con vuestro material real, reservas conectadas a WhatsApp y a vuestro correo, y la carta siempre actualizada, queda mucho mejor.</p><a class="btn light" href="https://wa.me/${WA}?text=${WAT}" target="_blank" rel="noopener">Hablar con Romeo por WhatsApp</a></div></section>
<footer><div class="wrap"><div class="g"><div><div class="brand">El Jardín</div><p>Restaurante, salones privados, flamenco, heladería y alojamientos en un edificio de 1887, frente a los jardines de la Catedral de Málaga.</p></div><div><h4>Visítanos</h4><p>Calle Cañón, 1<br>29015 Málaga</p><a href="tel:+34952220419">952 22 04 19</a><a href="mailto:info@eljardinmalaga.com">info@eljardinmalaga.com</a></div><div><h4>El Jardín</h4>${L.map(l=>`<a href="${R+l[0]}">${l[1]}</a>`).join('')}</div><div><h4>Horario</h4><p>Abierto todos los días,<br>excepto martes y domingo por la tarde.</p><p style="margin-top:10px">Flamenco: viernes y sábados<br>19:00 y 21:00</p></div></div><div class="bot"><span>© El Jardín 1887 · Boceto de propuesta, no es la web oficial</span><span>Diseño: Romeo Silva</span></div></div></footer>
<div class="pill"><span>Boceto de propuesta<i> · web para El Jardín</i></span><a href="https://wa.me/${WA}?text=${WAT}" target="_blank" rel="noopener">Me interesa</a></div>
<div class="modal" id="modal"><div class="box"><div class="ok">✓</div><h3 id="mt">Solicitud recibida</h3><div class="sum" id="ms"></div><p>Esto es una demostración. En la web final, esta solicitud llega al instante a vuestro WhatsApp y a vuestro correo, y el cliente recibe su confirmación.</p><button class="btn" id="mc">Entendido</button></div></div>`;
while(f.firstChild)B.appendChild(f.firstChild);
const modal=document.getElementById('modal');document.getElementById('mc').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};

document.querySelectorAll('.chips').forEach(c=>c.addEventListener('click',e=>{const t=e.target.closest('.chip');if(!t)return;if(!c.dataset.multi)c.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));t.classList.toggle('on',c.dataset.multi?undefined:true)}));
document.querySelectorAll('input[type=date]').forEach((d,i)=>{const t=new Date(Date.now()+864e5*(2+i*3));d.value=t.toISOString().slice(0,10);d.min=new Date().toISOString().slice(0,10)});
document.querySelectorAll('form[data-demo]').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();const rows=[];fm.querySelectorAll('[data-k]').forEach(el=>{let v=el.classList.contains('chips')?[...el.querySelectorAll('.chip.on')].map(x=>x.textContent.trim()).join(', '):el.value;if(v)rows.push(`<b>${el.dataset.k}:</b> ${String(v).replace(/</g,'&lt;')}`)});document.getElementById('mt').textContent=fm.dataset.demo;document.getElementById('ms').innerHTML=rows.join('<br>');modal.classList.add('open')}));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const hs=[...document.querySelectorAll('.hero .bg img')];if(hs.length>1){let i=0;setInterval(()=>{hs[i].classList.remove('on');i=(i+1)%hs.length;hs[i].classList.add('on')},6500)}

const M=window.MENU,box=document.getElementById('menu'),tabs=document.getElementById('tabs');
if(M&&box){const draw=k=>{box.innerHTML=M[k].map(x=>`<div class="mi"><div class="n">${x[0]}${x[2]?`<small>${x[2]}</small>`:''}</div><div class="d"></div><div class="p">${x[1]}</div></div>`).join('');tabs.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.k===k))};
tabs.innerHTML=Object.keys(M).map(k=>`<button class="tab" data-k="${k}">${k}</button>`).join('');tabs.onclick=e=>{const t=e.target.closest('.tab');if(t)draw(t.dataset.k)};draw(Object.keys(M)[0])}

if(window.Lenis&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const l=new Lenis({lerp:.1});const raf=t=>{l.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
document.querySelectorAll('a[href*="#"]').forEach(a=>a.addEventListener('click',e=>{const u=new URL(a.href);if(u.pathname===location.pathname&&u.hash){const t=document.querySelector(u.hash);if(t){e.preventDefault();l.scrollTo(t,{offset:-70})}}}))}
})();
