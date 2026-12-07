(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var NUM='523334043206',EN=false;
  var T=function(es,en){return EN?en:es};

  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* video demo chat */
  var chat=$('#chat'),timer=null,played=false;
  function script(){return [
    {me:1,h:T('Hola, mi Jeep hace un ruido al frenar. ¿Lo pueden revisar hoy?','Hi, my Jeep makes a noise when braking. Can you check it today?')},
    {h:T('¡Claro! Tráelo, a las 10 le metemos mano.','Sure! Bring it in, we\'ll look at it at 10.')},
    {h:'<div class="vid"><img src="img/motor.webp" alt=""><div class="pl"><i>▶</i></div><span class="dur">0:48</span></div>'+T('Aquí está: balatas delanteras al 10 % y el disco rayado. Las traseras aguantan, eso puede esperar.','Here it is: front pads at 10% and the disc is scored. The rear ones are fine, that can wait.')},
    {h:'<div class="quote"><div><span>'+T('Ejemplo de cotización','Sample quote')+'</span></div><div><span>'+T('Balatas delanteras','Front pads')+'</span><span>✓</span></div><div><span>'+T('Rectificar discos','Resurface discs')+'</span><span>✓</span></div><div><span>'+T('Traseras (puede esperar)','Rear (can wait)')+'</span><span>—</span></div><div class="t"><span>'+T('Listo hoy','Ready today')+'</span><span>18:00</span></div></div><div class="okb"><span>'+T('Autorizar','Approve')+'</span><span class="n">'+T('Tengo una duda','I have a question')+'</span></div>'},
    {me:1,h:T('Autorizado 👍 Gracias por el video.','Approved 👍 Thanks for the video.')},
    {h:T('Listo. Te avisamos cuando quede. Puedes seguirlo en tu enlace de estado: orden #2440-118','Done. We\'ll let you know when it\'s ready. Track it on your status link: order #2440-118')}
  ]}
  function now(i){var m=9*60+40+i*7;return Math.floor(m/60)+':'+('0'+m%60).slice(-2)}
  function play(){
    clearTimeout(timer);chat.innerHTML='';var s=script(),i=0;played=true;
    (function next(){if(i>=s.length)return;var d=document.createElement('div');d.className='m'+(s[i].me?' me':'');d.innerHTML=s[i].h+'<small>'+now(i)+'</small>';chat.appendChild(d);
      while(chat.scrollHeight>chat.clientHeight+2&&chat.children.length>1)chat.removeChild(chat.firstChild);
      i++;timer=setTimeout(next,1300)})();
  }
  $('#play').addEventListener('click',play);
  new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!played)play()})},{threshold:.4}).observe($('.phone'));

  /* wizard */
  var step=1,ans={},ansEn={};
  function show(n){step=n;$$('.stp').forEach(function(s){s.classList.toggle('on',+s.dataset.s===n)});$('#bar').style.width=(n*25)+'%';$('#back').classList.toggle('on',n>1&&n<4);if(n===4)build()}
  function build(){
    var a=EN?ansEn:ans;
    var txt=EN?('Hi Ruggero! I found you on your website.\n• Issue: '+a.sin+'\n• Vehicle: '+a.tipo+'\n• When: '+a.cuando+'\nCould you send me a diagnosis/quote?')
              :('¡Hola Ruggero! Los encontré en su sitio.\n• Falla: '+a.sin+'\n• Vehículo: '+a.tipo+'\n• Cuándo: '+a.cuando+'\n¿Me pueden dar diagnóstico/cotización?');
    $('#msg').textContent=txt;$('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(txt);
  }
  $$('.opts').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;ans[g.dataset.k]=b.dataset.v;ansEn[g.dataset.k]=b.dataset.ven;show(step+1)})});
  $('#back').addEventListener('click',function(){if(step>1)show(step-1)});
  $('#again').addEventListener('click',function(){ans={};ansEn={};show(1)});

  /* tracker */
  var lv=0,lis=$$('#tk li');
  function paint(){lis.forEach(function(li,i){var last=lis.length-1;li.classList.toggle('done',i<lv||lv===last);li.classList.toggle('now',i===lv&&lv!==last)});$('#pct').textContent=Math.round(lv/(lis.length-1)*100)+'%';$('#adv').textContent=lv>=lis.length-1?T('Reiniciar demo ↺','Restart demo ↺'):T('Simular siguiente paso →','Simulate next step →')}
  $('#adv').addEventListener('click',function(){lv=lv>=lis.length-1?0:lv+1;paint()});
  paint();

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
  $('#lang').addEventListener('click',function(){
    EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});
    paint();if(step===4)build();if(played)play();
  });

  /* fab */
  var fab=$('#fab');
  new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.25}).observe($('#cotiza'));
})();
