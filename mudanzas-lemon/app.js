(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let EN=false;
/* i18n */
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);
$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
function setLang(en){EN=en;$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);$('#lang').textContent=en?'ES':'EN';document.documentElement.lang=en?'en':'es';renderItems();renderChecklist();calc()}
$('#lang').onclick=()=>setLang(!EN);

/* nav */
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>30),{passive:true});

/* inventory */
const ITEMS=[
 ['sofa','sofa','Sofá','Sofa',2.2,1],['bed','bed','Cama','Bed',1.8,1],['ward','ward','Armario','Wardrobe',2,1],['table','table','Mesa + sillas','Table + chairs',1.5,1],
 ['fridge','fridge','Nevera','Fridge',1,1],['wash','wash','Lavadora','Washer',.7,1],['tv','tv','TV / mueble','TV unit',.8,1],['box','box','Cajas','Boxes',.08,15]];
const qty={};ITEMS.forEach(i=>qty[i[0]]=i[5]);
const SIZE=[{sofa:1,bed:1,ward:1,table:0,fridge:1,wash:0,tv:1,box:8},{sofa:1,bed:1,ward:1,table:1,fridge:1,wash:1,tv:1,box:15},{sofa:1,bed:3,ward:3,table:1,fridge:1,wash:1,tv:2,box:30},{sofa:2,bed:4,ward:4,table:2,fridge:1,wash:1,tv:2,box:45}];
function renderItems(){
  $('#items').innerHTML=ITEMS.map(([k,e,es,en])=>`<div class="it ${qty[k]?'on':''}" data-k="${k}"><svg class="e" width="52" height="52" fill="none" stroke="#12372A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><use href="#i-${e}"/></svg><p>${EN?en:es}</p><div class="c"><button type="button" data-d="-1" aria-label="-">−</button><b>${qty[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div></div>`).join('');
}
$('#items').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const it=b.closest('.it'),k=it.dataset.k;const step=k==='box'?5:1;qty[k]=Math.max(0,Math.min(k==='box'?120:9,qty[k]+step*+b.dataset.d));it.querySelector('b').textContent=qty[k];it.classList.toggle('on',qty[k]>0);it.classList.add('bump');setTimeout(()=>it.classList.remove('bump'),250);calc()});
const fl={o:2,d:1};
$$('.stp button').forEach(b=>b.onclick=()=>{fl[b.dataset.f]=Math.max(0,Math.min(12,fl[b.dataset.f]+ +b.dataset.d));$('#f'+b.dataset.f).textContent=fl[b.dataset.f];calc()});
['#lo','#ld','#km'].forEach(s=>$(s).addEventListener('input',calc));
$$('#ex button').forEach(b=>b.onclick=()=>{b.classList.toggle('on');calc()});
function calc(){
  let vol=0;ITEMS.forEach(i=>vol+=qty[i[0]]*i[4]);
  const km=+$('#km').value;$('#kmv').textContent=km+' km';
  const x=k=>$(`#ex [data-x="${k}"]`).classList.contains('on');
  const trucks=[[12,EN?'12 m³ van':'Furgoneta 12 m³'],[20,EN?'20 m³ truck':'Camión 20 m³'],[35,EN?'35 m³ truck':'Camión 35 m³'],[60,EN?'2 trucks':'2 camiones']];
  const t=trucks.find(t=>vol<=t[0])||trucks[3];
  const team=vol<6?2:vol<16?3:4;
  const stairs=(fl.o*($('#lo').checked?0:1)+fl.d*($('#ld').checked?0:1));
  let h=1.5+vol*.32+stairs*.35+(x('mont')?Math.min(3,vol*.12):0)+(x('pack')?vol*.18:0);
  let p=90+vol*16+team*h*14+km*(km>60?1.05:2)+stairs*18+(x('pack')?vol*9:0)+(x('store')?120:0);
  if(x('flex'))p*=.9;
  const lo=Math.round(p/10)*10,hi=Math.round(p*1.18/10)*10;
  $('#vol').textContent=vol.toFixed(1).replace('.',',')+' m³';
  $('#team').textContent=team+(EN?' movers':' operarios');
  $('#hrs').textContent=km>120?(EN?'1–2 days':'1–2 días'):Math.ceil(h)+' h';
  $('#tname').textContent=t[1];
  $('#fillr').setAttribute('width',Math.min(118,118*vol/Math.min(t[0],35)));
  $('#price').textContent=vol?`${lo}–${hi} €`:'—';
  const from=$('#q-from').value||'Málaga',to=$('#q-to').value||'…';
  const inv=ITEMS.filter(i=>qty[i[0]]).map(i=>`${qty[i[0]]}× ${EN?i[3]:i[2]}`).join(', ');
  const msg=EN?`Hi Lemón! I'd like a quote: ${from} → ${to}, ${km} km. Items: ${inv}. Floors ${fl.o}→${fl.d}. Estimate seen on the website: ${lo}–${hi} €.`:`¡Hola Lemón! Quiero presupuesto: ${from} → ${to}, ${km} km. Muebles: ${inv}. Plantas ${fl.o}→${fl.d}. Estimación vista en la web: ${lo}–${hi} €.`;
  $('#book').href='https://wa.me/34632535535?text='+encodeURIComponent(msg);
}
$('#quick').addEventListener('submit',e=>{e.preventDefault();const s=SIZE[+$('#q-size').value];Object.assign(qty,s);renderItems();calc();$('#calcula').scrollIntoView({behavior:'smooth'})});

/* road truck */
const road=$('#road'),rp=$('#rpf'),tr=$('#rtruck');let L=0;
function roadStep(){
  if(!rp||getComputedStyle(tr).display==='none')return;
  L=L||rp.getTotalLength();const r=road.getBoundingClientRect();
  const p=Math.max(0,Math.min(1,(innerHeight*.55-r.top)/r.height));
  rp.style.strokeDasharray=L;rp.style.strokeDashoffset=L*(1-p);
  const pt=rp.getPointAtLength(L*p),pt2=rp.getPointAtLength(Math.min(L,L*p+4));
  const sx=r.width/1000,sy=r.height/1400;
  tr.style.left=pt.x*sx+'px';tr.style.top=pt.y*sy+'px';
  tr.style.transform=`translate(-50%,-50%) scaleX(${pt2.x<pt.x?-1:1})`;
}
addEventListener('scroll',roadStep,{passive:true});addEventListener('resize',()=>{L=0;roadStep()});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.st,.rv').forEach(e=>io.observe(e));

/* reviews stack */
const rc=$$('.rc');let ri=0;
function stack(){rc.forEach((c,i)=>{const k=(i-ri+rc.length)%rc.length;c.style.transform=`translate(${k*7}%,${k*46}px) rotate(${[-2,2.5,-1][k]}deg) scale(${1-k*.05})`;c.style.zIndex=10-k;c.style.opacity=k>2?0:1-k*.18})}
stack();setInterval(()=>{ri=(ri+1)%rc.length;stack()},3800);

/* checklist */
const CL=[
 ['4 semanas antes','4 weeks before',['Pedir presupuesto','Get a quote'],['Reservar fecha','Book the date'],['Vender o donar lo que sobra','Sell or donate extras']],
 ['2 semanas antes','2 weeks before',['Cambiar domicilio en el banco','Update bank address'],['Avisar luz, agua e internet','Notify utilities'],['Empezar a embalar trasteros','Start packing storage']],
 ['La semana','Moving week',['Vaciar y descongelar nevera','Empty and defrost fridge'],['Caja de primera noche','First-night box'],['Fotos del estado del piso','Photos of the flat']],
 ['El día D','Moving day',['Contar muebles y cajas','Count items and boxes'],['Revisar armarios vacíos','Check empty cupboards'],['Leer contadores','Read the meters']]];
const done=new Set();
function renderChecklist(){
  $('#cols').innerHTML=CL.map(([es,en,...it],ci)=>`<div class="col"><h4>${EN?en:es}</h4>${it.map(([a,b],j)=>`<label><input type="checkbox" data-id="${ci}-${j}" ${done.has(ci+'-'+j)?'checked':''}><span>${EN?b:a}</span></label>`).join('')}</div>`).join('');prog();
}
function prog(){const p=Math.round(done.size/12*100);$('#cprog').style.width=p+'%';$('#cpt').textContent=p+' %'}
$('#cols').addEventListener('change',e=>{const id=e.target.dataset.id;e.target.checked?done.add(id):done.delete(id);prog()});

renderItems();renderChecklist();calc();roadStep();
if(/^en/i.test(navigator.language))setLang(true);
})();
