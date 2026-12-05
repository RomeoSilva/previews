(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let EN=false;const T=(a,b)=>EN?b:a;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
function setLang(en){EN=en;document.documentElement.lang=en?'en':'es';$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$('#lang').textContent=en?'ES':'EN';renderCare();calc();zoneLbl();}
$('#lang').onclick=()=>setLang(!EN);
if(/^en/i.test(navigator.language||''))setTimeout(()=>setLang(true),0);

/* nav */
addEventListener('scroll',()=>$('#nav').classList.toggle('solid',scrollY>60),{passive:true});

/* cursor */
const cur=$('#cur'),cd=$('#curd');let mx=innerWidth*.7,my=innerHeight*.45,cx=mx,cy=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cd.style.left=mx+'px';cd.style.top=my+'px'},{passive:true});
$$('a,button,figure,.z,label').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});

/* hero ink spotlight */
const hero=$('.hero'),ink=$('#hink');let hx=.7,hy=.45,tx=.7,ty=.45,auto=true,t0=performance.now();
hero.addEventListener('touchmove',e=>{const t=e.touches[0],r=hero.getBoundingClientRect();tx=(t.clientX-r.left)/r.width;ty=(t.clientY-r.top)/r.height;auto=false;clearTimeout(hero._t);hero._t=setTimeout(()=>auto=true,2500)},{passive:true});
hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;auto=false;clearTimeout(hero._t);hero._t=setTimeout(()=>auto=true,2500)});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.head,.masonry figure,.controls,.ba,.stats div,.intro .big,.faq details,.visit .g2>div,.rhead').forEach(e=>{e.classList.add('rv');io.observe(e)});
$$('.ba').forEach(e=>io.observe(e));

/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.to,dec=+(el.dataset.dec||0),s=performance.now();const f=t=>{const p=Math.min(1,(t-s)/1500),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);cio.unobserve(el)}),{threshold:.6});
$$('.cnt').forEach(n=>cio.observe(n));

/* portfolio filter + lightbox */
$$('#filters button').forEach(b=>b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
 $$('#grid figure').forEach(fg=>{const ok=f==='all'||fg.dataset.c.split(' ').includes(f);fg.classList.toggle('hide',!ok)})});
const lb=$('#lb');$$('#grid figure').forEach(f=>f.onclick=()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');

/* idea builder */
let zone=null,zoneEn=null;const ZB={cuello:1.2,pecho:1,costillas:1.3,brazo:.95,antebrazo:.9,mano:1.25,espalda:1,muslo:.95,gemelo:1};
function zoneLbl(){$('#zone').textContent=zone?(EN?zoneEn:zone.charAt(0).toUpperCase()+zone.slice(1)):'—';}
$$('.z').forEach(z=>z.onclick=()=>{$$('.z').forEach(x=>x.classList.toggle('on',x.dataset.z===z.dataset.z));zone=z.dataset.z;zoneEn=z.dataset.en;zoneLbl();calc()});
const pick=id=>$$(`#${id} button`).forEach(b=>b.onclick=()=>{$$(`#${id} button`).forEach(x=>x.classList.toggle('on',x===b));calc()});
pick('style');pick('col');
$('#size').oninput=calc;
$('#ref').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=$('#refimg');im.src=URL.createObjectURL(f);im.hidden=false;$('#upl').textContent=f.name};
function calc(){const cm=+$('#size').value;$('#sizev').textContent=cm+' cm';
 const px=Math.min(56,Math.max(8,cm*37.8/10*.9));const d=$('#dot');d.style.width=d.style.height=px+'px';
 const st=$('#style .on'),m=+st.dataset.m,c=+$('#col .on').dataset.c,zb=zone?ZB[zone]:1;
 const hours=Math.max(1,cm*cm*.012*m*c*zb+cm*.06);const ses=Math.max(1,Math.ceil(hours/5));
 const lo=Math.round((60+hours*55)/10)*10,hi=Math.round((90+hours*80)/10)*10;
 $('#ses').textContent=ses;$('#hrs').textContent=hours<1.5?'1–2 h':`${Math.floor(hours)}–${Math.ceil(hours*1.3)} h`;$('#eur').textContent=`${lo}–${hi} €`;
 const msg=T(`Hola Black Art 👋 Tengo una idea de tatuaje:\n• Zona: ${zone||'por decidir'}\n• Tamaño: ${cm} cm\n• Estilo: ${st.textContent}\n• ${$('#col .on').textContent}\n(Estimación web: ${lo}–${hi} €). Os mando la referencia por aquí.`,
 `Hi Black Art 👋 I have a tattoo idea:\n• Zone: ${zoneEn||'not decided'}\n• Size: ${cm} cm\n• Style: ${st.textContent}\n• ${$('#col .on').textContent}\n(Website estimate: €${lo}–${hi}). I will send the reference here.`);
 $('#send').href='https://wa.me/34662331201?text='+encodeURIComponent(msg);}
calc();zoneLbl();

/* process sticky image */
const pimg=$('#pimg');const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('.ps').forEach(p=>p.classList.toggle('on',p===e.target));const src=e.target.dataset.img;if(!pimg.src.endsWith(src)){pimg.classList.add('sw');setTimeout(()=>{pimg.src=src;pimg.onload=()=>pimg.classList.remove('sw')},250)}}}),{rootMargin:'-45% 0px -45% 0px'});
$$('.ps').forEach(p=>pio.observe(p));

/* aftercare */
const CARE=[[['Lava con jabón neutro','Wash with neutral soap','2–3 veces al día, con la mano limpia y sin frotar.','2–3 times a day, clean hands, no rubbing.'],['Crema fina','Thin layer of cream','Una capa fina; la piel tiene que respirar.','A thin layer; the skin needs to breathe.'],['Nada de sol ni piscina','No sun or pool','Ni playa, ni piscina, ni sauna.','No beach, pool or sauna.']],
[['No rasques','Do not scratch','Picará y se pelará: es normal. Da palmaditas suaves.','It will itch and peel: normal. Pat it gently.'],['Ropa holgada','Loose clothing','Que no roce ni apriete la zona.','Nothing rubbing or tight on the area.'],['WhatsApp día 7','WhatsApp day 7','Te escribimos para ver cómo va. Mándanos una foto.','We message you to check. Send us a photo.']],
[['Ya casi está','Almost there','La piel se asienta y el color se estabiliza.','The skin settles and the ink stabilises.'],['Retoque gratis','Free touch-up','Si algo no ha cogido bien, lo revisamos (ejemplo).','If anything did not take well, we check it (example).'],['Foto final','Final photo','Nos encanta ver cómo ha curado.','We love seeing how it healed.']],
[['Protector solar','Sunscreen','SPF 50 siempre que le dé el sol.','SPF 50 whenever it sees the sun.'],['Hidratación','Moisturise','Piel hidratada = tatuaje nítido muchos años.','Hydrated skin = sharp tattoo for years.'],['Te esperamos','See you again','Para el siguiente, ya sabes dónde estamos.','For the next one, you know where we are.']]];
let ci=0;function renderCare(){$('#cbox').innerHTML=CARE[ci].map(c=>`<div><b>${EN?c[1]:c[0]}</b><p>${EN?c[3]:c[2]}</p></div>`).join('')}
$$('#cdays button').forEach(b=>b.onclick=()=>{ci=+b.dataset.i;$$('#cdays button').forEach(x=>x.classList.toggle('on',x===b));renderCare()});renderCare();

/* reviews */
const Q=$$('#rq blockquote');let qi=0;setInterval(()=>{Q[qi].classList.remove('on');qi=(qi+1)%Q.length;Q[qi].classList.add('on')},5200);

/* loop */
function tick(t){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.left=cx+'px';cur.style.top=cy+'px';
 if(auto){const a=(t-t0)/3200;tx=.62+Math.cos(a)*.18;ty=.46+Math.sin(a*1.3)*.16;}
 hx+=(tx-hx)*.08;hy+=(ty-hy)*.08;ink.style.setProperty('--x',(hx*100)+'%');ink.style.setProperty('--y',(hy*100)+'%');
 requestAnimationFrame(tick)}
requestAnimationFrame(tick);
})();
