(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='33675650791',EN=false,T=function(a,b){return EN?b:a};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* planner */
  var R={salon:['Salon','Living room'],cuisine:['Cuisine','Kitchen'],chambre:['Chambre','Bedroom'],sdb:['Salle de bain','Bathroom'],escalier:['Entrée / escalier','Hall / stairs'],ext:['Extérieur','Outdoor']};
  var N={
    salon:[['Prises en plus','More sockets'],['Éclairage d\'ambiance','Mood lighting'],['Suspension / lustre','Pendant / chandelier'],['Prise TV / RJ45','TV / network socket'],['Chauffage','Heating'],['Volets roulants','Roller shutters']],
    cuisine:[['Prises plan de travail','Worktop sockets'],['Circuits électroménager','Appliance circuits'],['Éclairage sous meubles','Under-cabinet lights'],['Hotte','Cooker hood'],['Spots au plafond','Ceiling spots'],['Plaque de cuisson','Hob']],
    chambre:[['Prises tête de lit','Bedside sockets'],['Éclairage doux','Soft lighting'],['Ventilateur de plafond','Ceiling fan'],['Chauffage','Heating'],['Prise TV / RJ45','TV / network socket'],['Va-et-vient','Two-way switch']],
    sdb:[['Mise aux normes (volumes)','Bring up to code (zones)'],['Sèche-serviettes','Towel radiator'],['Miroir éclairé','Lit mirror'],['VMC','Ventilation'],['Plancher chauffant','Underfloor heating'],['Spots étanches','Waterproof spots']],
    escalier:[['Appliques murales','Wall lights'],['Éclairage de marches','Step lighting'],['Détecteur de présence','Motion sensor'],['Interphone / visiophone','Intercom'],['Va-et-vient','Two-way switch'],['Niche éclairée','Lit niche']],
    ext:[['Éclairage de façade','Façade lighting'],['Éclairage de jardin','Garden lighting'],['Prise extérieure','Outdoor socket'],['Borne de recharge','EV charger'],['Détecteur','Sensor'],['Portail motorisé','Electric gate']]
  };
  var cur=null,sel={};
  function renderNeeds(){
    $$('#rooms button').forEach(function(b){var r=b.dataset.r;b.classList.toggle('cur',r===cur);b.classList.toggle('has',!!(sel[r]&&sel[r].length))});
    if(!cur){$('#needs').innerHTML='<p class="empty">'+T('Touchez une pièce pour commencer ↑','Tap a room to start ↑')+'</p>';return}
    var s=sel[cur]||[],h='<h3>'+R[cur][EN?1:0]+'</h3><div class="nd">';
    N[cur].forEach(function(n,i){h+='<label><input type="checkbox" data-i="'+i+'"'+(s.indexOf(i)>-1?' checked':'')+'><span>'+n[EN?1:0]+'</span></label>'});
    $('#needs').innerHTML=h+'</div>';
  }
  function renderList(){
    var items=[];Object.keys(R).forEach(function(r){(sel[r]||[]).forEach(function(i){items.push(R[r][EN?1:0]+' · '+N[r][i][EN?1:0])})});
    $('#cnt').textContent=items.length;
    $('#list').innerHTML=items.length?items.map(function(x){return '<li>'+x+'</li>'}).join(''):'<li class="nil">'+T('Rien pour l\'instant','Nothing yet')+'</li>';
    var m2=$('#m2').value;$('#m2o').textContent=m2+' m²';
    var t=EN?('Hello Antoine, I\'m preparing an electrical renovation (~'+m2+' m²).\n'+(items.length?items.map(function(x){return '• '+x}).join('\n'):'• To be defined')+'\nCould we arrange a visit?')
           :('Bonjour Antoine, je prépare une rénovation électrique (~'+m2+' m²).\n'+(items.length?items.map(function(x){return '• '+x}).join('\n'):'• À définir')+'\nPourrait-on prévoir une visite ?');
    $('#pgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
  }
  $('#rooms').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.r;renderNeeds()});
  $('#needs').addEventListener('change',function(e){var c=e.target;if(!c.dataset.i)return;var s=sel[cur]=sel[cur]||[],i=+c.dataset.i,k=s.indexOf(i);if(c.checked&&k<0)s.push(i);if(!c.checked&&k>-1)s.splice(k,1);renderNeeds();renderList()});
  $('#m2').addEventListener('input',renderList);
  renderNeeds();renderList();

  /* lumière */
  function dim(){var v=$('#dim').value/100;$('#shade').style.opacity=(.88*(1-v)).toFixed(2);$('#glow').style.opacity=v.toFixed(2)}
  $('#dim').addEventListener('input',dim);dim();
  var played=false;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!played){played=true;var v=15,t=setInterval(function(){v+=3;$('#dim').value=v;dim();if(v>=85)clearInterval(t)},40)}})},{threshold:.5}).observe($('#scene'));

  /* filtres */
  $('#filt').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('#filt button').forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;$$('#grid figure').forEach(function(g){g.classList.toggle('off',f!=='all'&&g.dataset.c!==f)})});

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.fr=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'fr';this.textContent=EN?'FR':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.fr});renderNeeds();renderList()});

  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.2}).observe($('#projet'));
})();
