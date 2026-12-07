(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='523312205133',EN=false,T=function(a,b){return EN?b:a};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* bitácora */
  var log=$('#log'),arts=$$('#log article');
  function lpos(){var i=Math.round(log.scrollLeft/(arts[0].offsetWidth+14));$('#lpi').style.width=Math.min(100,(i+1)/arts.length*100)+'%';return i}
  log.addEventListener('scroll',lpos,{passive:true});
  function go(d){var i=Math.max(0,Math.min(arts.length-1,lpos()+d));log.scrollTo({left:arts[i].offsetLeft-log.offsetLeft,behavior:'smooth'})}
  $('#lprev').addEventListener('click',function(){go(-1)});$('#lnext').addEventListener('click',function(){go(1)});lpos();

  /* auto */
  var Z={
    motor:['Motor','Engine',[['Pierde fuerza','Loses power'],['Se calienta','Overheats'],['Humo por el escape','Smoke from exhaust'],['Ruido o golpeteo','Knocking noise']]],
    iny:['Inyección','Fuel injection',[['Jalonea al acelerar','Jerks when accelerating'],['Gasta mucha gasolina','Uses too much fuel'],['Testigo «check engine»','Check engine light'],['Marcha inestable','Rough idle']]],
    clutch:['Clutch / caja','Clutch / gearbox',[['Patina el clutch','Clutch slips'],['Cuesta meter velocidades','Hard to shift'],['Pedal duro o bajo','Pedal hard or low'],['Olor a quemado','Burning smell']]],
    frenos:['Frenos','Brakes',[['Rechinan','They squeak'],['Vibra al frenar','Vibrates when braking'],['Se va de lado','Pulls to one side'],['Pedal esponjoso','Spongy pedal']]],
    susp:['Suspensión','Suspension',[['Golpea en topes','Knocks on speed bumps'],['Rebota mucho','Bounces a lot'],['Volante chueco','Steering off-center'],['Llantas se gastan disparejo','Uneven tire wear']]],
    elec:['Eléctrico / A/C','Electrical / A/C',[['No arranca','Won\'t start'],['Batería se descarga','Battery drains'],['El aire no enfría','A/C not cooling'],['Falla una luz o testigo','A light or warning fails']]]
  },cur=null,picked=[];
  function renderZ(){
    $$('.z,.legend li').forEach(function(e){e.classList.toggle('on',e.dataset.z===cur)});
    if(!cur){$('#sym').innerHTML='<p class="hint">'+T('↑ Toca un número o una zona del auto','↑ Tap a number or an area of the car')+'</p>';return}
    var z=Z[cur],h='<h3>'+(EN?z[1]:z[0])+'</h3><div class="ops">';
    z[2].forEach(function(o,i){h+='<button type="button" data-i="'+i+'" class="'+(picked.indexOf(i)>-1?'on':'')+'">'+(EN?o[1]:o[0])+'</button>'});
    h+='</div>';
    var list=picked.map(function(i){return z[2][i][EN?1:0]}).join(', ');
    var t=EN?('Hi Marpa! My car has an issue in: '+z[1]+(list?' ('+list+')':'')+'. Can you check it and send me photos of the diagnosis?')
           :('¡Hola Marpa! Mi auto falla en: '+z[0]+(list?' ('+list+')':'')+'. ¿Me lo pueden revisar y mandarme fotos del diagnóstico?');
    h+='<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/'+NUM+'?text='+encodeURIComponent(t)+'"><svg width="18" height="18"><use href="#wa"/></svg>'+T('Pedir revisión','Ask for a check')+'</a>';
    $('#sym').innerHTML=h;
  }
  function pick(z){if(cur!==z){cur=z;picked=[]}renderZ()}
  $$('.z,.legend li').forEach(function(e){e.addEventListener('click',function(){pick(e.dataset.z)})});
  $('#sym').addEventListener('click',function(e){var b=e.target.closest('.ops button');if(!b)return;var i=+b.dataset.i,k=picked.indexOf(i);if(k>-1)picked.splice(k,1);else picked.push(i);renderZ()});
  renderZ();

  /* servicio */
  var S=[['Cambio de aceite y filtro','Oil and filter change',5000],['Revisión de frenos','Brake check',10000],['Filtro de aire','Air filter',15000],['Afinación','Tune-up',20000],['Líquido de frenos','Brake fluid',40000]];
  function km(){
    var v=+$('#kmr').value;$('#km').textContent=v.toLocaleString('en-US');
    $('#due').innerHTML=S.map(function(s){var r=v/s[2],c=r>=1?'now':r>=.7?'soon':'ok',l=r>=1?T('Ya toca','Due now'):r>=.7?T('Pronto','Soon'):T('Al día','OK');return '<li class="'+c+'"><span>'+(EN?s[1]:s[0])+'</span><em>'+l+'</em></li>'}).join('');
    var due=S.filter(function(s){return v>=s[2]}).map(function(s){return EN?s[1]:s[0]});
    var t=EN?('Hi Marpa! My car has '+v.toLocaleString('en-US')+' km since its last service.'+(due.length?' Due: '+due.join(', ')+'.':'')+' When can I bring it?')
           :('¡Hola Marpa! Mi auto lleva '+v.toLocaleString('en-US')+' km desde su último servicio.'+(due.length?' Ya toca: '+due.join(', ')+'.':'')+' ¿Cuándo lo puedo llevar?');
    $('#kmgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
  }
  $('#kmr').addEventListener('input',km);km();

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});renderZ();km()});

  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.3}).observe($('#auto'));
})();
