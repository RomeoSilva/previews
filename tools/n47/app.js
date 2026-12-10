(function(){
var C=window.CFG,L='es',$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function nf(n){return Math.round(n).toLocaleString('es-ES')}
/* idioma */
function setLang(l){L=l;document.documentElement.lang=l;
 $$('.t').forEach(function(e){if(e.dataset.es===undefined)e.dataset.es=e.innerHTML;e.innerHTML=l==='en'?e.dataset.en:e.dataset.es});
 $$('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
 var w=$('#wa');if(w)w.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent(C.watxt[l]);
 calc();if(started)play(cur)}
$$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
/* cálculo */
function vals(){var g={};$$('.ins input').forEach(function(i){g[i.dataset.id]=parseFloat(i.value)});return g}
function f(g){var ty=C.ck||C.ty,P=[],a,b;
 if(ty==='rest'){a=g.p*g.m/100*g.d;b=g.p*2.5*g.d*52/60;P=[['Ventas recuperadas','Recovered sales',a*52*g.t],['Horas de teléfono liberadas','Phone hours freed',b*12]]}
 else if(ty==='dental'){a=g.n*48;b=g.c*0.6*3/60*5*48;P=[['Huecos recuperados (50 % de los fallos)','Recovered slots (50% of no-shows)',g.n*0.5*g.v*48],['Tiempo de recepción liberado','Front-desk time freed',b*15],[(C.pl3||['Presupuestos reactivados (10 %)'])[0],(C.pl3||[0,'Treatment plans reactivated (10%)'])[1],g.pr*12*0.1*g.pv]]}
 else if(ty==='promo'){a=g.b*g.k*12*0.7;var h1=a*g.mi/60,h2=g.i*12*25/60;b=h1+h2;P=[['Consultas de compradores','Buyer questions',h1*g.h],['Postventa ordenada','Organised after-sales',h2*g.h],['Interesados atendidos fuera de horario','After-hours leads handled',g.l*12*0.3*0.15*g.cv/100*g.mv]]}
 else if(ty==='academia'){a=g.c*12*g.f/100;b=g.hs*0.6*40;P=[['Matrículas que no se pierden','Enrolments not lost',a*g.r/100*g.cv/100*g.q*g.mm],['Horas de secretaría liberadas','Admin hours freed',b*20]]}
 else if(ty==='inmo'){a=g.l*12*g.f/100;b=g.o*4*8/60*12*0.6;P=[['Operaciones que no se enfrían','Deals that don\'t go cold',a*g.r/100*g.cv/100*g.co],['Llamadas con propietarios','Owner calls',b*20]]}
 else {a=g.pz*12*g.s/100;b=g.ha*0.6*48;P=[['Margen de presupuestos recuperados','Margin from recovered quotes',a*g.rr/100*g.tk*g.mg/100],['Horas de oficina en partes','Office hours on reports',b*20]]}
 var tot=P.reduce(function(s,p){return s+p[2]},0);return {a:a,b:b,tot:tot,P:P}}
function calc(){var g=vals();$$('.ins input').forEach(function(i){var u=(C.inputs.filter(function(q){return q.id===i.dataset.id})[0]||{}).u||'';i.nextElementSibling.textContent=(u==='€'?nf(i.value)+' €':i.value+u)});
 var r=f(g);$('#tot').textContent=nf(r.tot)+' €';
 $('#parts').innerHTML=r.P.map(function(p){return '<li><span>'+(L==='en'?p[1]:p[0])+'</span><b>'+nf(p[2])+' €</b></li>'}).join('')}
$$('.ins input').forEach(function(i){i.addEventListener('input',calc)});
/* reporte: contadores con los valores por defecto */
var R0=f((function(){var g={};C.inputs.forEach(function(q){g[q.id]=q.val});return g})());
function count(el,to,suf){var s=performance.now();(function st(n){var p=Math.min(1,(n-s)/1300),e=1-Math.pow(1-p,3);el.textContent=nf(to*e)+(suf||'');if(p<1)requestAnimationFrame(st)})(s)}
/* demos */
var cur=$('.tabs button.on')?$('.tabs button.on').dataset.d:null,timers=[];
function clear(){timers.forEach(clearTimeout);timers=[]}
function play(key,force){if(!key)return;clear();var pane=$('.pane[data-d="'+key+'"]');if(!pane)return;
 var box=$('.msgs',pane);
 if(box){box.innerHTML='';var S=C.demos[key]||[],t=300;
  S.forEach(function(s){var who=s[0],tx=L==='en'?s[2]:s[1];
   if(who==='bot'){timers.push(setTimeout(function(){var d=document.createElement('div');d.className='m bot typing';d.innerHTML='<i></i><i></i><i></i>';box.appendChild(d)},t));t+=850;
     timers.push(setTimeout(function(){var d=$('.typing',box);if(d)d.remove();var m=document.createElement('div');m.className='m bot';m.textContent=tx;box.appendChild(m)},t));t+=900+Math.min(1600,tx.length*14)}
   else if(who==='ticket'){timers.push(setTimeout(function(){var p=tx.split('|'),m=document.createElement('div');m.className='ticket';m.innerHTML='<b></b><span></span>';m.firstChild.textContent='✓ '+p[0];m.lastChild.textContent=p[1]||'';box.appendChild(m)},t));t+=600}
   else {timers.push(setTimeout(function(){var m=document.createElement('div');m.className='m '+who;m.textContent=tx;box.appendChild(m)},t));t+=who==='sys'?700:1100}
  })}
 var ring=$('.ring',pane);if(ring){var c=$('.rf',ring),b=$('b',ring),p=+ring.dataset.p;c.style.strokeDasharray='0 100';b.textContent='0%';timers.push(setTimeout(function(){c.style.strokeDasharray=p+' 100';count(b,p,'%')},250))}
 $$('.phases li,.tl li',pane).forEach(function(li,i){li.classList.remove('lit');timers.push(setTimeout(function(){li.classList.add('lit')},450+i*420))})}
$$('.tabs button').forEach(function(b){b.addEventListener('click',function(){$$('.tabs button').forEach(function(x){x.classList.toggle('on',x===b)});$$('.pane').forEach(function(p){p.classList.toggle('on',p.dataset.d===b.dataset.d)});cur=b.dataset.d;play(cur)})});
$('.replay').addEventListener('click',function(){play(cur)});
/* aparición al hacer scroll */
var started=false,counted=false;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');
 if(e.target.id==='reporte'&&!counted){counted=true;var cs=$$('.cnt');count(cs[0],R0.a);count(cs[1],R0.b);count(cs[2],R0.tot,' €')}
 if(e.target.id==='demo'&&!started){started=true;play(cur)}})},{threshold:.18});
$$('.reveal').forEach(function(s){io.observe(s)});
var nl=(navigator.language||'es').slice(0,2);setLang(nl==='es'||nl==='ca'||nl==='gl'||nl==='eu'?'es':'en');
})();
