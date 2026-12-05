(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let EN=false;const T=(a,b)=>EN?b:a;
$$('[data-en]').forEach(e=>e.dataset.es=e.innerHTML);$$('[data-ph-en]').forEach(e=>e.dataset.phEs=e.placeholder);
function setLang(en){EN=en;document.documentElement.lang=en?'en':'es';$$('[data-en]').forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.es);$$('[data-ph-en]').forEach(e=>e.placeholder=en?e.dataset.phEn:e.dataset.phEs);$('#lang').textContent=en?'ES':'EN';renderQ();renderSw();renderCarta();renderChosen();buildDays();}
$('#lang').onclick=()=>setLang(!EN);
if(/^en/i.test(navigator.language||''))setTimeout(()=>setLang(true),0);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.l-txt,.qbox,.tcard,.bk,.vg>div,.prop h2').forEach(e=>{e.classList.add('rv');io.observe(e)});

/* booking state */
const chosen=[];
function addSvc(es,en){if(!chosen.some(c=>c[0]===es))chosen.push([es,en]);renderChosen();renderCarta();}
function renderChosen(){const c=$('#chosen');if(!chosen.length){c.innerHTML=`<span class="empty">${T('Elige en la carta o en el test ↑','Choose from the menu or the test ↑')}</span>`;return}
 c.innerHTML=chosen.map((x,i)=>`<span class="t">${EN?x[1]:x[0]}<i data-i="${i}">×</i></span>`).join('');$$('#chosen i').forEach(i=>i.onclick=()=>{chosen.splice(+i.dataset.i,1);renderChosen();renderCarta()})}

/* QUIZ */
const QS=[
 {q:['¿Cómo es tu pelo?','What is your hair like?'],o:[['Fino','Fine','Poco volumen','Little volume'],['Medio','Medium','Equilibrado','Balanced'],['Grueso','Thick','Mucha densidad','Lots of density'],['Rizado','Curly','Con movimiento','With movement']]},
 {q:['¿Qué buscas?','What are you after?'],o:[['Más luz','More light','Iluminar sin cambiar','Brighten without changing'],['Más largo','More length','Ganar centímetros','Gain length'],['Más volumen','More volume','Cuerpo y densidad','Body and density'],['Un cambio','A change','Algo nuevo','Something new']]},
 {q:['Tu color ahora','Your colour now'],o:[['Castaño','Brown','Natural u oscuro','Natural or dark'],['Rubio','Blonde','Natural o teñido','Natural or dyed'],['Negro','Black','Muy oscuro','Very dark'],['Con canas','Grey hairs','Quiero cubrirlas','I want to cover them']]},
 {q:['¿Cuánto mantenimiento?','How much maintenance?'],o:[['Mínimo','Minimal','Cada 4–6 meses','Every 4–6 months'],['Normal','Normal','Cada 2–3 meses','Every 2–3 months'],['Me encanta cuidarlo','I love caring for it','Cada mes','Every month']]}];
let qi=0;const ans=[];
function result(){const g=ans[1],c=ans[2],m=ans[3];let s,se,d,mt,tm;
 if(g===1||g===2){s='Extensiones de queratina';se='Keratin extensions';d=g===1?['Largo natural a tu tono','Natural length in your tone']:['Volumen sin dañar tu pelo','Volume without damage'];tm='3–4 h';mt=T('Revisión cada 2–3 meses','Check every 2–3 months')}
 else if(g===0){s=c===3?'Balayage + cobertura de canas':(c===2?'Babylights caramelo':'Balayage miel');se=c===3?'Balayage + grey coverage':(c===2?'Caramel babylights':'Honey balayage');d=['Luz natural que crece bonita','Natural light that grows out beautifully'];tm='2–3 h';mt=m===0?T('Retoque cada 4–6 meses','Touch-up every 4–6 months'):T('Matiz cada 6–8 semanas','Toner every 6–8 weeks')}
 else{s=c===1?'Rubio dorado + corte':'Cambio de look completo';se=c===1?'Golden blonde + cut':'Complete makeover';d=['Valoramos juntas el cambio perfecto','We plan the perfect change together'];tm='3 h';mt=T('Según el cambio','Depends on the change')}
 return {s,se,d,tm,mt}}
function renderQ(){const st=$('#qstage');$('#qbar').style.width=(Math.min(qi,4)/4*100)+'%';
 if(qi<QS.length){const Q=QS[qi];st.innerHTML=`<div class="qs"><small>${T('Pregunta','Question')} ${qi+1} / 4</small><h3>${EN?Q.q[1]:Q.q[0]}</h3><div class="qopts">${Q.o.map((o,i)=>`<button data-i="${i}"><b>${EN?o[1]:o[0]}</b><span>${EN?o[3]:o[2]}</span></button>`).join('')}</div>${qi?`<button class="qback">← ${T('Atrás','Back')}</button>`:''}</div>`;
  $$('.qopts button').forEach(b=>b.onclick=()=>{ans[qi]=+b.dataset.i;qi++;renderQ()});const bk=$('.qback');if(bk)bk.onclick=()=>{qi--;renderQ()};}
 else{const r=result();st.innerHTML=`<div class="qs qres"><small>${T('Tu recomendación','Your recommendation')}</small><h3><em>${EN?r.se:r.s}</em></h3><p>${EN?r.d[1]:r.d[0]}</p><div class="rg"><div><small>${T('Duración','Duration')}</small><b>${r.tm}</b></div><div><small>${T('Mantenimiento','Maintenance')}</small><b>${r.mt}</b></div><div><small>${T('Valoración','Consultation')}</small><b>${T('Incluida','Included')}</b></div></div><div class="acts"><a class="btn dark" href="#cita" id="qbook">${T('Reservar esto','Book this')}</a><button class="btn" id="qre">${T('Repetir test','Retake test')}</button></div></div>`;
  $('#qbook').onclick=()=>addSvc(r.s,r.se);$('#qre').onclick=()=>{qi=0;ans.length=0;renderQ()};}}
renderQ();

/* TONES */
const TN=[['Chocolate','Chocolate','linear-gradient(160deg,#3b2417,#5a3826 60%,#2a170e)','Castaño profundo con brillo; elegante y fácil de mantener.','Deep brown with shine; elegant and easy to maintain.'],
['Caramelo','Caramel','linear-gradient(160deg,#6b4226,#a8703f 55%,#5a361f)','El balayage más pedido: luz cálida sobre castaño.','Our most requested balayage: warm light over brown.'],
['Miel','Honey','linear-gradient(160deg,#9a6a35,#d29d5c 55%,#8a5a2b)','Dorado suave que ilumina la cara sin cambiar tu esencia.','Soft gold that lights up the face without changing you.'],
['Rubio dorado','Golden blonde','linear-gradient(160deg,#c39a5c,#e7c78f 55%,#b4884c)','Rubio luminoso sin tonos amarillos.','Luminous blonde without brassiness.'],
['Champagne','Champagne','linear-gradient(160deg,#d8c3a0,#efe0c4 55%,#c9b08a)','Rubio frío y sofisticado, muy de Marbella.','Cool, sophisticated blonde, very Marbella.'],
['Cobrizo','Copper','linear-gradient(160deg,#7a3418,#b85a2c 55%,#6a2b12)','Cobre intenso para un cambio con personalidad.','Intense copper for a bold change.'],
['Negro azabache','Jet black','linear-gradient(160deg,#0e0c0b,#2a2420 55%,#0a0908)','Negro con reflejo, brillo espejo.','Black with mirror shine.'],
['Ceniza','Ash','linear-gradient(160deg,#8d8379,#bdb3a7 55%,#7a7168)','Neutro y moderno, ideal para integrar canas.','Neutral and modern, ideal to blend greys.']];
let ti=1;
function renderSw(){$('#sw').innerHTML=TN.map((t,i)=>`<button class="${i===ti?'on':''}" data-i="${i}" style="background:${t[2]}"><span>${EN?t[1]:t[0]}</span></button>`).join('');
 $$('#sw button').forEach(b=>b.onclick=()=>{ti=+b.dataset.i;renderSw()});const t=TN[ti];$('#tchip').style.background=t[2];$('#tname').textContent=EN?t[1]:t[0];$('#tdesc').textContent=EN?t[4]:t[3];
 $('#tbook').onclick=()=>addSvc('Color · '+t[0],'Colour · '+t[1]);}
renderSw();

/* CARTA */
const CA=[['Color','Colour',[['Balayage','Balayage','Incluye matiz y brushing','Includes toner and blow-dry','desde 120 €'],['Mechas babylights','Babylights','Luz muy fina y natural','Very fine natural light','desde 95 €'],['Tinte raíz','Root colour','Cobertura de canas','Grey coverage','desde 45 €'],['Matiz y brillo','Toner & gloss','Refresca tu rubio','Refresh your blonde','desde 35 €']]],
['Extensiones','Extensions',[['Extensiones de queratina','Keratin extensions','Cabello natural a tu tono','Natural hair in your tone','consultar'],['Extensiones adhesivas','Tape-in extensions','Rápidas y cómodas','Quick and comfortable','consultar'],['Mantenimiento','Maintenance','Recolocación y revisión','Repositioning and check','desde 60 €']]],
['Corte y peinado','Cut & styling',[['Corte y brushing','Cut & blow-dry','Diseño según tu cara','Designed for your face','desde 38 €'],['Brushing de autor','Signature blow-dry','Movimiento que dura','Long-lasting movement','desde 22 €'],['Recogido','Updo','Eventos y fiestas','Events and parties','desde 45 €']]],
['Tratamientos','Treatments',[['Keratina','Keratin','Pelo liso y sin encrespado','Smooth, frizz-free hair','desde 90 €'],['Reconstrucción','Repair treatment','Para pelo dañado','For damaged hair','desde 40 €']]],
['Novias','Bridal',[['Prueba + peinado de novia','Trial + bridal hair','Con prueba previa','With a prior trial','desde 150 €'],['Invitadas','Guests','Peinados para invitadas','Guest styling','desde 45 €']]]];
let cti=0;
function renderCarta(){$('#ctabs').innerHTML=CA.map((c,i)=>`<button class="${i===cti?'on':''}" data-i="${i}">${EN?c[1]:c[0]}</button>`).join('');
 $$('#ctabs button').forEach(b=>b.onclick=()=>{cti=+b.dataset.i;renderCarta()});
 $('#clist').innerHTML=CA[cti][2].map((s,i)=>`<li class="${chosen.some(c=>c[0]===s[0])?'in':''}" data-i="${i}"><div><b>${EN?s[1]:s[0]}</b><small>${EN?s[3]:s[2]}</small></div><span class="dots"></span><em>${EN?s[4].replace('desde','from').replace('consultar','ask'):s[4]}</em><span class="add">${chosen.some(c=>c[0]===s[0])?'✓':'+'}</span></li>`).join('');
 $$('#clist li').forEach(li=>li.onclick=()=>{const s=CA[cti][2][+li.dataset.i];const k=chosen.findIndex(c=>c[0]===s[0]);if(k>=0)chosen.splice(k,1);else chosen.push([s[0],s[1]]);renderChosen();renderCarta()});}
renderCarta();renderChosen();

/* quotes */
const Q=$$('#qq blockquote');let qq=0;setInterval(()=>{Q[qq].classList.remove('on');qq=(qq+1)%Q.length;Q[qq].classList.add('on')},5000);

/* days */
let dS=0,tS=null;
function buildDays(){const out=[];const d=new Date();d.setDate(d.getDate()+1);while(out.length<8){if(d.getDay())out.push(new Date(d));d.setDate(d.getDate()+1)}
 const dn=EN?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
 $('#dstrip').innerHTML=out.map((x,i)=>`<button type="button" class="${i===dS?'on':''}" data-i="${i}"><small>${dn[x.getDay()]}</small><b>${x.getDate()}</b></button>`).join('');
 $$('#dstrip button').forEach(b=>b.onclick=()=>{dS=+b.dataset.i;tS=null;buildDays()});
 const hrs=['10:00','11:30','13:00','16:30','18:00','19:30'];const off=[(dS*2+1)%6,(dS+4)%6];
 $('#tstrip').innerHTML=hrs.map((h,i)=>`<button type="button" ${off.includes(i)?'disabled style="opacity:.3;text-decoration:line-through"':''} class="${tS===h?'on':''}">${h}</button>`).join('');
 $$('#tstrip button').forEach(b=>b.onclick=()=>{tS=b.textContent;$$('#tstrip button').forEach(x=>x.classList.toggle('on',x===b))});}
buildDays();
$('#bk').onsubmit=e=>{e.preventDefault();const o=$('#okm');o.hidden=false;
 if(!chosen.length){o.textContent=T('Elige al menos un servicio en la carta o en el test.','Choose at least one service from the menu or the test.');return}
 if(!tS){o.textContent=T('Elige una hora.','Pick a time.');return}
 o.innerHTML=`<b>${T('Cita solicitada','Appointment requested')} ✓</b> · ${chosen.map(c=>EN?c[1]:c[0]).join(', ')} · ${$('#dstrip .on small').textContent} ${$('#dstrip .on b').textContent} · ${tS}<br>${T('En la web final, confirmación por WhatsApp al momento y recordatorio del mantenimiento cuando toque.','On the final website, instant WhatsApp confirmation and a maintenance reminder when it is due.')}`;};

/* scroll fx */
const look=$('.look'),tr=$('#ltrack'),par=$$('[data-par]'),cimg=$('#cimg');
function size(){if(innerWidth>1000){look.style.height=(tr.scrollWidth+innerHeight*.6)+'px'}else look.style.height='auto'}
addEventListener('resize',size);addEventListener('load',size);size();
function tick(){const vh=innerHeight;
 if(innerWidth>1000){const r=look.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(r.height-vh)));tr.style.transform=`translate3d(${-p*(tr.scrollWidth-innerWidth*.6)}px,0,0)`;}
 par.forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.transform=`translate3d(0,${(r.top+r.height/2-vh/2)*-.08-r.height*.08}px,0)`});
 requestAnimationFrame(tick)}
requestAnimationFrame(tick);
})();
