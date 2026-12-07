(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='523313125871',EN=false,T=function(a,b){return EN?b:a};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* triage */
  var step=1,A={},AE={};
  var TIPS={
    'Dolor fuerte de muela':[['Enjuaga con agua tibia y quita restos de comida con hilo dental.','Rinse with warm water and remove food with floss.'],['Frío por fuera de la mejilla, 15 minutos.','Cold on the outside of the cheek, 15 minutes.'],['No pongas aspirina ni remedios directamente sobre la encía.','Don\'t put aspirin or remedies directly on the gum.']],
    'Se me rompió un diente':[['Guarda el trozo en un recipiente limpio y tráelo.','Keep the piece in a clean container and bring it.'],['Enjuaga con agua tibia.','Rinse with warm water.'],['Evita masticar de ese lado.','Avoid chewing on that side.']],
    'Inflamación en la cara o encía':[['Frío por fuera, nunca calor.','Cold on the outside, never heat.'],['Duerme con la cabeza un poco elevada.','Sleep with your head slightly raised.'],['No revientes ni presiones la zona.','Don\'t press or pop the area.']],
    'Se cayó una corona o resina':[['Guarda la corona y tráela.','Keep the crown and bring it.'],['No la pegues con pegamento de casa.','Don\'t glue it with household glue.'],['Evita alimentos muy fríos, calientes o duros.','Avoid very cold, hot or hard food.']],
    'Sangrado después de una extracción':[['Muerde una gasa limpia con presión 20–30 minutos.','Bite on clean gauze with pressure for 20–30 minutes.'],['No escupas ni enjuagues fuerte.','Don\'t spit or rinse hard.'],['Nada de popote ni cigarro.','No straws, no smoking.']],
    'Golpe en la boca':[['Si se salió un diente, tómalo por la corona, sin tocar la raíz.','If a tooth came out, hold it by the crown, don\'t touch the root.'],['Guárdalo en leche y ven de inmediato.','Keep it in milk and come right away.'],['Frío por fuera para bajar la inflamación.','Cold on the outside to reduce swelling.']]
  };
  function pl(v){return v<=3?T('Molestia','Discomfort'):v<=6?T('Duele','It hurts'):v<=8?T('Dolor fuerte','Strong pain'):T('Insoportable','Unbearable')}
  function paintPain(){var v=+$('#pain').value;$('#pv').textContent=v;$('#pl').textContent=pl(v)}
  $('#pain').addEventListener('input',paintPain);paintPain();
  function show(n){step=n;$$('.ts').forEach(function(t){t.classList.toggle('on',+t.dataset.s===n)});$('#bar').style.width=n*25+'%';$('#back').classList.toggle('on',n>1&&n<4);if(n===4)res()}
  function res(){
    var tp=TIPS[A.que]||TIPS['Dolor fuerte de muela'],a=EN?AE:A,v=$('#pain').value,teeth=selTxt();
    $('#tips').innerHTML=tp.map(function(x){return '<li>'+(EN?x[1]:x[0])+'</li>'}).join('');
    var t=EN?('Hi Dental AD, I have an emergency.\n• What: '+a.que+'\n• Pain: '+v+'/10\n• I can come: '+a.cuando+(teeth?'\n• Tooth: '+teeth:'')+'\nCan you see me?')
           :('Hola Dental AD, tengo una urgencia.\n• Qué pasa: '+a.que+'\n• Dolor: '+v+'/10\n• Puedo ir: '+a.cuando+(teeth?'\n• Diente: '+teeth:'')+'\n¿Me pueden atender?');
    $('#msg').textContent=t;$('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
  }
  $$('.op').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;A[g.dataset.k]=b.dataset.v;AE[g.dataset.k]=b.dataset.ven;show(step+1)})});
  $('#pnext').addEventListener('click',function(){show(3)});
  $('#back').addEventListener('click',function(){if(step>1)show(step-1)});
  $('#again').addEventListener('click',function(){A={};AE={};show(1)});

  /* jaw */
  var svg=$('#jsvg'),NS='http://www.w3.org/2000/svg',sel=[];
  var upper=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],lower=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38];
  function size(n){var u=n%10;return u>=6?[28,24]:u>=4?[21,21]:u===3?[19,22]:[17,20]}
  function draw(list,top){
    var cx=170,cy=150,rx=146,ry=top?122:116;
    var ws=list.map(function(n){return size(n)[0]}),tot=ws.reduce(function(a,b){return a+b},0),acc=0;
    list.forEach(function(n,i){
      var a0=top?Math.PI*1.03:Math.PI*.97,a1=top?Math.PI*1.97:Math.PI*.03;
      var t=(acc+ws[i]/2)/tot;acc+=ws[i];var ang=a0+(a1-a0)*t;
      var x=cx+rx*Math.cos(ang),y=cy+ry*Math.sin(ang)*(top?1:1)+(top?-8:8);
      var s=size(n),w=s[0],h=s[1],rot=ang*180/Math.PI+90;
      var g=document.createElementNS(NS,'g');g.setAttribute('class','th');g.setAttribute('data-n',n);g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label','Diente '+n);
      g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+rot.toFixed(1)+')');
      var p=document.createElementNS(NS,'path');var r=Math.min(w,h)*.42;
      p.setAttribute('d','M'+(-w/2+r)+' '+(-h/2)+'h'+(w-2*r)+'q'+r+' 0 '+r+' '+r+'v'+(h-2*r)+'q0 '+r+' '+(-r)+' '+r+'h'+(-(w-2*r))+'q'+(-r)+' 0 '+(-r)+' '+(-r)+'v'+(-(h-2*r))+'q0 '+(-r)+' '+r+' '+(-r)+'z');
      var tx=document.createElementNS(NS,'text');tx.setAttribute('text-anchor','middle');tx.setAttribute('dy','3');tx.setAttribute('transform','rotate('+(-rot).toFixed(1)+')');tx.textContent=n;
      g.appendChild(p);g.appendChild(tx);svg.appendChild(g);
    });
  }
  draw(upper,true);draw(lower,false);
  function name(n){var q=Math.floor(n/10),u=n%10;
    var k=u>=6?T('Muela','Molar'):u>=4?T('Premolar','Premolar'):u===3?T('Colmillo','Canine'):T('Incisivo','Incisor');
    var pos=q===1?T('arriba derecha','upper right'):q===2?T('arriba izquierda','upper left'):q===3?T('abajo izquierda','lower left'):T('abajo derecha','lower right');
    return k+' '+pos+' ('+n+')'}
  function selTxt(){return sel.map(name).join(', ')}
  function paintSel(){
    var box=$('#sel');
    if(!sel.length){box.innerHTML='<span>'+T('Aún no has elegido ningún diente','Nothing selected yet')+'</span>'}
    else box.innerHTML=sel.map(function(n){return '<span class="chip">'+name(n)+'</span>'}).join('');
    var t=T('Hola Dental AD, me duele: ','Hi Dental AD, it hurts here: ')+(sel.length?selTxt():T('(no sé cuál)','(not sure which)'))+T('. ¿Me pueden revisar?','. Can you check it?');
    $('#mapgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
    if(step===4)res();
  }
  function tog(g){var n=+g.dataset.n,i=sel.indexOf(n);if(i>-1)sel.splice(i,1);else sel.push(n);g.classList.toggle('on',i<0);paintSel()}
  svg.addEventListener('click',function(e){var g=e.target.closest('.th');if(g)tog(g)});
  svg.addEventListener('keydown',function(e){var g=e.target.closest('.th');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tog(g)}});
  paintSel();

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.es=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'es';this.textContent=EN?'ES':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.es});paintPain();paintSel();if(step===4)res()});

  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.25}).observe($('#urgencia'));
})();
