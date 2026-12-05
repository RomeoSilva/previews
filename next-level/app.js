(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let EN=false;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
function setLang(en){EN=en;$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);$('#lang').textContent=en?'ES':'EN';document.documentElement.lang=en?'en':'es';fade();queue();renderDays();lvlLabel()}
$('#lang').onclick=()=>setLang(!EN);
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>30),{passive:true});

/* level loader */
let lv=0;const lvb=$('#lvb'),lvn=$('#lvn');
function lvlLabel(){$('#lvl').textContent=lv<100?(EN?'LOADING CUT…':'CARGANDO CORTE…'):(EN?'CUT READY ✓':'CORTE LISTO ✓')}
const lt=setInterval(()=>{lv=Math.min(100,lv+Math.ceil(Math.random()*4));lvb.style.width=lv+'%';lvn.textContent=lv;lvlLabel();if(lv>=100)clearInterval(lt)},45);

/* spotlight */
const hi=$('#himg');let ax=0;
hi.parentElement.addEventListener('pointermove',e=>{const r=hi.getBoundingClientRect();hi.style.setProperty('--x',((e.clientX-r.left)/r.width*100)+'%');hi.style.setProperty('--y',((e.clientY-r.top)/r.height*100)+'%')});
if(matchMedia('(hover:none)').matches){(function o(){ax+=.01;hi.style.setProperty('--x',(50+30*Math.sin(ax))+'%');hi.style.setProperty('--y',(40+15*Math.cos(ax*1.3))+'%');requestAnimationFrame(o)})()}

/* fade builder */
let H='mid',T='crop';const X=new Set();
const HS={low:[.06,.2],mid:[.18,.42],high:[.32,.62],skin:[.3,.55]};
const TP={crop:'M80 120 Q90 50 160 46 Q232 50 240 120 Q206 86 160 86 Q114 86 80 120Z',quiff:'M80 122 Q78 30 170 14 Q248 22 240 122 Q206 80 160 82 Q114 84 80 122Z',buzz:'M78 128 Q88 64 160 60 Q232 64 242 128 Q206 100 160 100 Q114 100 78 128Z'};
function fade(){const [a,b]=HS[H];$('#fs1').setAttribute('offset',a);$('#fs2').setAttribute('offset',b);$('#fs1').setAttribute('stop-opacity',H==='skin'?0:.25);
  $('#top').setAttribute('d',TP[T]);$('#top').setAttribute('opacity',T==='buzz'?.75:1);
  $('#beard').setAttribute('opacity',X.has('beard')?.95:0);$('#lineup').setAttribute('opacity',X.has('line')?1:0);$('#steam').setAttribute('opacity',X.has('towel')?.8:0);
  const hn={low:'Low',mid:'Mid',high:'High',skin:'Skin'}[H];$('#htag').textContent=hn.toUpperCase();
  const ex=[...X].map(x=>EN?{beard:'beard',line:'line-up',towel:'hot towel'}[x]:{beard:'barba',line:'perfilado',towel:'toalla caliente'}[x]);
  const name=`${hn} fade + ${T}${ex.length?' + '+ex.join(' + '):''}`;$('#fname').textContent=name;
  const min=30+(H==='skin'?10:0)+(X.has('beard')?15:0)+(X.has('line')?5:0)+(X.has('towel')?10:0);$('#ftime').textContent=min+' min';
  $('#fbook').href='https://wa.me/34656275335?text='+encodeURIComponent(EN?`Hi! I'd like to book: ${name} (${min} min). When is there a free chair?`:`¡Hola! Quiero reservar: ${name} (${min} min). ¿Cuándo hay silla libre?`)}
$('#fh').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;H=b.dataset.h;$$('#fh button').forEach(x=>x.classList.toggle('on',x===b));fade()});
$('#ft').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;T=b.dataset.t;$$('#ft button').forEach(x=>x.classList.toggle('on',x===b));fade()});
$('#fx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.x;X.has(k)?X.delete(k):X.add(k);b.classList.toggle('on');fade()});

/* live queue sim */
let c1=12,c2=5,ql=2,joined=false;
function queue(){$('#ch1t').textContent=c1+' min';$('#ch2t').textContent=c2+' min';$('#ch1p').style.width=Math.max(5,100-c1/40*100)+'%';$('#ch2p').style.width=Math.max(5,100-c2/30*100)+'%';
  const w=Math.max(3,Math.min(c1,c2)+(ql-1)*14);$('#wait').textContent=w+' min';$('#qlen').textContent=EN?`${ql} ${ql===1?'person':'people'} in the queue`:`${ql} ${ql===1?'persona':'personas'} en cola`;
  const d=new Date();$('#clock').textContent=d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}
setInterval(()=>{c1--;c2--;if(c1<=0){c1=35;$('#ch1s').textContent=EN?'Skin fade':'Skin fade';if(ql>1)ql--}if(c2<=0){c2=30;$('#ch2s').textContent=EN?'Cut + beard':'Corte + barba';if(ql>1)ql--}queue()},2500);
$('#join').onclick=()=>{if(joined)return;joined=true;ql++;$('#wa').hidden=false;$('#join').textContent=EN?'You are in the queue ✓':'Estás en la cola ✓';queue()};

/* loyalty stamps */
function stamps(){$('#stamps').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i===9?'free':''}">${i===9?(EN?'FREE':'GRATIS'):i+1}</i>`).join('')}
stamps();
const so=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;so.disconnect();$$('#stamps i').slice(0,7).forEach((s,i)=>setTimeout(()=>s.classList.add('on'),300+i*220))},{threshold:.5});
so.observe($('#card'));

/* booking */
let dSel=0,tSel=null;
function renderDays(){const d0=new Date(),L=[];for(let k=1;L.length<8;k++){const d=new Date(d0);d.setDate(d0.getDate()+k);if(d.getDay()!==0)L.push(d)}
  $('#days').innerHTML=L.map((d,i)=>`<button type="button" data-i="${i}" class="${i===dSel?'on':''}"><small>${d.toLocaleDateString(EN?'en-GB':'es-ES',{weekday:'short'}).replace('.','')}</small><b>${d.getDate()}</b></button>`).join('');
  const T2=['10:00','10:30','11:30','12:30','17:00','18:00','19:00','20:00'];$('#slots').innerHTML=T2.map((t,i)=>`<button type="button" ${(i+dSel)%3===1?'disabled':''} class="${tSel===t?'on':''}">${t}</button>`).join('')}
$('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dSel=+b.dataset.i;tSel=null;renderDays()});
$('#slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;tSel=b.textContent;renderDays()});
$('#bb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#bb button').forEach(x=>x.classList.toggle('on',x===b))});
$('#bk').addEventListener('submit',e=>{e.preventDefault();$('#ok').hidden=false});

fade();queue();renderDays();
if(/^en/i.test(navigator.language))setLang(true);
})();
