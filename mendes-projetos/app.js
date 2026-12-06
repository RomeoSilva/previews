(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var EN=false,WA='351915098446';
function t(a,b){return EN?b:a}
var nav=$('#nav'),fab=$('.fab');
function onS(){var y=scrollY;nav.classList.toggle('solid',y>40);fab.classList.toggle('show',y>innerHeight*.8&&y<document.body.scrollHeight-innerHeight*1.6)}
addEventListener('scroll',onS,{passive:true});onS();
new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting)},{threshold:.1}).observe($('#orcamento'));

/* before/after */
var ba=$('#ba'),r=$('#ba-r');r.oninput=function(){ba.style.setProperty('--x',r.value+'%')};
var J=[['sala','Sala','Living room'],['cozinha','Cozinha','Kitchen'],['wc','Casa de banho','Bathroom'],['fachada','Fachada','Façade']],ji=0;
function rJ(){var o=$('#jobs');o.innerHTML='';J.forEach(function(j,i){var b=document.createElement('button');b.type='button';b.className=i===ji?'on':'';b.innerHTML='<img src="img/'+j[0]+'.webp" alt="" loading="lazy"><span>'+t(j[1],j[2])+'</span>';b.onclick=function(){ji=i;$('.b-b').src='img/'+j[0]+'.webp';rJ()};o.appendChild(b)})}
var demo=true;new IntersectionObserver(function(e){if(e[0].isIntersecting&&demo){demo=false;var v=50,d=-1,n=0,iv=setInterval(function(){v+=d*2;if(v<18)d=1;if(v>82)d=-1;r.value=v;ba.style.setProperty('--x',v+'%');if(++n>64){clearInterval(iv);r.value=50;ba.style.setProperty('--x','50%')}},16)}},{threshold:.5}).observe(ba);

/* house quote */
var Z={tel:['Telhado','Roof',[['imp','Impermeabilização','Waterproofing'],['tel','Telhas partidas','Broken tiles'],['lim','Limpeza','Cleaning'],['inf','Infiltrações','Leaks']],[160,82]],
 sal:['Sala','Living room',[['pin','Pintura','Painting'],['chao','Chão','Flooring'],['tet','Tetos','Ceilings'],['ele','Eletricidade','Electrics']],[104,166]],
 coz:['Cozinha','Kitchen',[['com','Cozinha completa','Full kitchen'],['mov','Móveis','Units'],['azu','Azulejo','Tiles'],['can','Canalização','Plumbing']],[233,166]],
 wc:['Casa de banho','Bathroom',[['com','Remodelação completa','Full remodel'],['dup','Banheira → duche','Tub → shower'],['azu','Azulejo','Tiles'],['can','Canalização','Plumbing']],[79,248]],
 qua:['Quartos','Bedrooms',[['pin','Pintura','Painting'],['chao','Chão','Flooring'],['arm','Roupeiros','Wardrobes'],['jan','Janelas','Windows']],[208,248]],
 fac:['Fachada','Façade',[['pin','Pintura','Painting'],['rep','Reparação de fissuras','Crack repair'],['cap','Capoto / isolamento','Insulation'],['var','Varandas','Balconies']],[160,296]]};
var sel={},jobs={},sz=null,wh=null,nph=0;
var SZ=[['T0/T1','T0/T1'],['T2','T2'],['T3','T3'],['T4+ / moradia','T4+ / house']],WH=[['Já','ASAP'],['1–3 meses','1–3 months'],['Só a ver preços','Just browsing']];
function rH(){var g=$('#house .lbl');g.innerHTML='';Object.keys(Z).forEach(function(k){var z=Z[k];var tx=document.createElementNS('http://www.w3.org/2000/svg','text');tx.setAttribute('x',z[3][0]);tx.setAttribute('y',k==='fac'?z[3][1]-1:z[3][1]);if(sel[k]&&k!=='fac')tx.setAttribute('class','on');tx.textContent=t(z[0],z[1]);if(k==='fac'){tx.setAttribute('y',292);tx.style.fontSize='10px';tx.style.fill=sel.fac?'#fff':''}g.appendChild(tx)});
 $$('#house .z').forEach(function(p){p.classList.toggle('on',!!sel[p.dataset.z])});
 var jp=$('#jp');jp.innerHTML='';var ks=Object.keys(sel);if(!ks.length){jp.innerHTML='<p class="hint">'+t('👆 Toque nas divisões que quer mudar.','👆 Tap the rooms you want to change.')+'</p>'}
 ks.forEach(function(k){var d=document.createElement('div');d.className='jp';d.innerHTML='<b>'+t(Z[k][0],Z[k][1])+'</b><div></div>';Z[k][2].forEach(function(j){var b=document.createElement('button');b.type='button';var key=k+'.'+j[0];b.className=jobs[key]?'on':'';b.textContent=t(j[1],j[2]);b.onclick=function(){if(jobs[key])delete jobs[key];else jobs[key]=1;rH()};d.lastChild.appendChild(b)});jp.appendChild(d)});
 rF()}
$$('#house .z').forEach(function(p){p.addEventListener('click',function(){var k=p.dataset.z;if(sel[k]){delete sel[k];Object.keys(jobs).forEach(function(j){if(j.indexOf(k+'.')===0)delete jobs[j]})}else sel[k]=1;rH()})});
function seg(el,arr,get,set){el.innerHTML='';arr.forEach(function(a,i){var b=document.createElement('button');b.type='button';b.className=get()===i?'on':'';b.textContent=t(a[0],a[1]);b.onclick=function(){set(i);rF()};el.appendChild(b)})}
function rF(){seg($('#tsz'),SZ,function(){return sz},function(i){sz=i});seg($('#twh'),WH,function(){return wh},function(i){wh=i});
 var ks=Object.keys(sel),lines=[],linesP=[];ks.forEach(function(k){var js=Z[k][2].filter(function(j){return jobs[k+'.'+j[0]]});lines.push('· '+t(Z[k][0],Z[k][1])+(js.length?': '+js.map(function(j){return t(j[1],j[2])}).join(', '):''));linesP.push('· '+Z[k][0]+(js.length?': '+js.map(function(j){return j[1]}).join(', '):''))});
 $('#sum').textContent=ks.length?lines.join('\n')+(sz!==null?'\n· '+t('Casa','Home')+': '+t(SZ[sz][0],SZ[sz][1]):'')+(wh!==null?'\n· '+t('Para','When')+': '+t(WH[wh][0],WH[wh][1]):'')+(nph?'\n· 📷 '+nph+' '+t('fotos','photos'):''):t('O seu pedido aparece aqui.','Your request appears here.');
 var ok=ks.length&&sz!==null&&wh!==null,g=$('#go');g.setAttribute('aria-disabled',ok?'false':'true');
 if(ok)g.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Olá Lucas! Gostava de um orçamento:\n'+linesP.join('\n')+'\n· Casa: '+SZ[sz][0]+'\n· Para: '+WH[wh][0]+(nph?'\nVou enviar '+nph+' fotos a seguir.':''));}
$('#ph').onchange=function(e){nph=e.target.files.length;$('#ph-t').textContent=nph+' '+t('fotos prontas para anexar','photos ready to attach');rF()};

/* distance chat */
var M=[['obra',t('Semana 1 · demolição concluída. Entulho já retirado.','Week 1 · demolition done. Rubble already removed.'),'20%'],['wc',t('Semana 3 · casa de banho com azulejo aplicado. Segue a canalização.','Week 3 · bathroom tiled. Plumbing next.'),'55%'],['cozinha',t('Semana 5 · cozinha montada. Falta a pintura final.','Week 5 · kitchen fitted. Final painting left.'),'85%']],seen=false,tm=[];
function play(){tm.forEach(clearTimeout);tm=[];var c=$('#chat');c.innerHTML='';$('#pr-i').style.width='0';$('#pr-t').textContent='0%';
 var MM=[['obra',t('Semana 1 · demolição concluída. Entulho já retirado.','Week 1 · demolition done. Rubble removed.'),20],['wc',t('Semana 3 · casa de banho com azulejo aplicado.','Week 3 · bathroom tiled.'),55],['me',t('Que bom! Daqui de Paris parece que estou aí 😄','Great! From Paris it feels like I\'m there 😄')],['cozinha',t('Semana 5 · cozinha montada. Falta a pintura final.','Week 5 · kitchen fitted. Final painting left.'),85]];
 MM.forEach(function(m,i){tm.push(setTimeout(function(){var d=document.createElement('div');if(m[0]==='me'){d.className='bub me';d.textContent=m[1]}else{d.className='bub';d.innerHTML='<img src="img/'+m[0]+'.webp" alt=""><p>'+m[1]+'</p><span class="tg">'+t('Obra','Progress')+' '+m[2]+'%</span>';$('#pr-i').style.width=m[2]+'%';$('#pr-t').textContent=m[2]+'%'}c.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('in')})})},400+i*1500))})}
new IntersectionObserver(function(e){if(e[0].isIntersecting&&!seen){seen=true;play()}},{threshold:.3}).observe($('.phone'));

/* reveal */
$$('.sec-h,.ba,.house-w,.o-form,.phone,.steps li,.qs blockquote,.on-img').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06});
$$('.rv').forEach(function(el){io.observe(el)});

/* lang */
$$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});rJ();rH();if(seen)play()};
rJ();rH();
})();
