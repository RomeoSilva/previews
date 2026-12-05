(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let EN=false;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
function setLang(en){EN=en;$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$('#lang').textContent=en?'ES':'EN';document.documentElement.lang=en?'en':'es';muscles();renderQ();renderDays();renderSlots();gym()}
$('#lang').onclick=()=>setLang(!EN);
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>40),{passive:true});

/* spring line breathing */
const sp=$('#spring');let t=0;
(function wave(){t+=.02;let d='M0 60';for(let x=0;x<=1440;x+=40){const y=60+Math.sin(x/60+t)*18*Math.sin(t*.5+x/400);d+=` L${x} ${y.toFixed(1)}`}sp.setAttribute('d',d);requestAnimationFrame(wave)})();

/* muscle map */
const M={reformer:{core:95,back:85,glutes:70,legs:65,shoulders:60,arms:55,calves:35},barre:{glutes:95,legs:92,calves:85,core:80,arms:55,shoulders:45,back:50}};
const NM={core:['Abdomen','Core'],back:['Espalda','Back'],glutes:['Glúteos','Glutes'],legs:['Piernas','Legs'],shoulders:['Hombros','Shoulders'],arms:['Brazos','Arms'],calves:['Gemelos','Calves']};
let cls='reformer';
function muscles(){const m=M[cls];
  $$('#zones>*').forEach(z=>{const v=m[z.dataset.z]||0;z.style.opacity=(v/100)*.9+.05;z.style.filter=v>80?'drop-shadow(0 0 8px #F3D6D0)':'none'});
  $('#mlist').innerHTML=Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<li><span>${NM[k][EN?1:0]}</span><span class="bar"><i style="width:0" data-w="${v}"></i></span><b>${v}</b></li>`).join('');
  requestAnimationFrame(()=>$$('#mlist i').forEach(i=>i.style.width=i.dataset.w+'%'))}
$$('#mtabs button').forEach(b=>b.onclick=()=>{$$('#mtabs button').forEach(x=>x.classList.toggle('on',x===b));cls=b.dataset.c;muscles()});

/* test */
const Q=[[['¿Qué buscas sobre todo?','What are you after most?'],[['Fuerza y postura','Strength & posture','r'],['Tonificar piernas y glúteos','Tone legs & glutes','b'],['Un poco de todo','A bit of everything','x']]],
[['¿Cómo te gusta entrenar?','How do you like to train?'],[['Con calma y control','Calm & controlled','r'],['Con música y energía','With music & energy','b'],['Me da igual, quiero sudar','Don\'t mind, I want to sweat','x']]],
[['¿Has hecho pilates antes?','Done Pilates before?'],[['Nunca','Never','r'],['Algo de suelo','Some mat','x'],['Sí, bastante','Yes, plenty','b']]]];
let qi=0,sc={r:0,b:0,x:0};
function renderQ(){if(qi>=Q.length)return result();const [t,o]=Q[qi];$('#res').hidden=true;
  $('#q').innerHTML=`<p class="step">${qi+1} / ${Q.length}</p><h3>${t[EN?1:0]}</h3><div class="opts">${o.map(x=>`<button type="button" data-v="${x[2]}">${x[EN?1:0]}</button>`).join('')}</div>`}
$('#q').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sc[b.dataset.v]++;qi++;renderQ()});
function result(){const r=sc.r>=sc.b?(sc.x>sc.r?'mix':'r'):'b';
  const R={r:['Pilates máquinas','Reformer Pilates','Empieza por máquinas: los muelles te guían y ganarás fuerza y postura desde la primera semana.','Start with Reformer: the springs guide you and you build strength and posture from week one.','img/reformer.webp','reformer'],
  b:['Barre','Barre','Lo tuyo es Barre: música, energía y piernas y glúteos que arden (en el buen sentido).','Barre is your thing: music, energy and legs and glutes that burn (the good way).','img/barre.webp','barre'],
  mix:['Combina las dos','Mix both','Lo ideal para ti: una de máquinas y una de Barre a la semana. Cuerpo completo.','Ideal for you: one Reformer and one Barre a week. Full body.','img/group.webp','all']}[r];
  $('#q').innerHTML='';const el=$('#res');el.hidden=false;
  el.innerHTML=`<img src="${R[4]}" alt=""><div><p class="kick">${EN?'Your class':'Tu clase'}</p><h3>${R[EN?1:0]}</h3><p>${R[EN?3:2]}</p><a class="btn" href="#horario" data-f="${R[5]}">${EN?'See timetable':'Ver horario'}</a><button class="again" type="button">${EN?'Repeat':'Repetir'}</button></div>`;
  el.querySelector('.btn').onclick=()=>{flt=R[5];$$('#filt button').forEach(x=>x.classList.toggle('on',x.dataset.f===flt));renderSlots()};
  el.querySelector('.again').onclick=()=>{qi=0;sc={r:0,b:0,x:0};renderQ()}}

/* gym calc */
function gym(){const f=+$('#gf').value,v=+$('#gv').value;$('#gfv').textContent=f+(EN?' €/month':' €/mes');$('#gvv').textContent=v;
  const c=v?f/v:Infinity,s=12.5;$('#gcost').textContent=v?c.toFixed(2).replace('.',',')+' €':(EN?'∞ (you never go)':'∞ (no vas)');$('#scost').textContent='12,50 €';
  $('#verdict').textContent=c>s?(EN?'Each gym visit costs you more than a guided class.':'Cada visita al gimnasio te sale más cara que una clase guiada.'):(EN?'If you really go that much, congrats! Come and try a class anyway.':'Si de verdad vas tanto, ¡enhorabuena! Ven a probar una clase igualmente.')}
['#gf','#gv'].forEach(s=>$(s).addEventListener('input',gym));

/* timetable */
const BASE=[['09:30','reformer','Marina'],['11:00','barre','Mireia'],['17:30','reformer','Mireia'],['18:30','barre','Marina'],['19:30','reformer','Marina'],['20:30','barre','Mireia']];
let dSel=0,flt='all';const booked=new Set();
function renderDays(){const d0=new Date();const L=[];for(let k=1;L.length<6;k++){const d=new Date(d0);d.setDate(d0.getDate()+k);if(d.getDay()!==0)L.push(d)}$('#days').innerHTML=L.map((d,i)=>{return `<button type="button" data-i="${i}" class="${i===dSel?'on':''}"><small>${d.toLocaleDateString(EN?'en-GB':'es-ES',{weekday:'short'}).replace('.','')}</small><b>${d.getDate()}</b></button>`}).join('')}
function renderSlots(){$('#slots').innerHTML=BASE.filter(s=>flt==='all'||s[1]===flt).map((s,i)=>{const key=dSel+'-'+s[0];const cap=8,taken=(i*3+dSel*5)%9;const full=taken>=cap;const b=booked.has(key);
  const name=s[1]==='reformer'?(EN?'Reformer':'Máquinas'):'Barre';
  return `<div class="sl"><time>${s[0]}</time><h4>${name}<small>${EN?'with':'con'} ${s[2]} · 50 min</small></h4><span class="dots">${Array.from({length:cap},(_,k)=>`<i class="${k<Math.min(taken,cap)?'f':''}"></i>`).join('')}</span><button type="button" class="btn bk ${b?'ok':full?'w':''}" data-k="${key}">${b?(EN?'Booked ✓':'Reservada ✓'):full?(EN?'Join waitlist':'Lista de espera'):(EN?`Book · ${cap-taken} left`:`Reservar · quedan ${cap-taken}`)}</button></div>`}).join('')}
$('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dSel=+b.dataset.i;renderDays();renderSlots()});
$('#filt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;flt=b.dataset.f;$$('#filt button').forEach(x=>x.classList.toggle('on',x===b));renderSlots()});
$('#slots').addEventListener('click',e=>{const b=e.target.closest('.bk');if(!b)return;booked.has(b.dataset.k)?booked.delete(b.dataset.k):booked.add(b.dataset.k);renderSlots()});

/* quotes */
const qs=$$('#quotes blockquote');let qn=0;setInterval(()=>{qs[qn].classList.remove('on');qn=(qn+1)%qs.length;qs[qn].classList.add('on')},4500);

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.calc,.tm-img,.v-info').forEach(e=>{e.classList.add('rv');io.observe(e)});io.observe($('.app'));
const mo=new IntersectionObserver(es=>{if(es[0].isIntersecting){muscles();mo.disconnect()}},{threshold:.3});mo.observe($('#musculos'));

muscles();renderQ();renderDays();renderSlots();gym();
if(/^en/i.test(navigator.language))setLang(true);
})();
