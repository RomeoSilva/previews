(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='33624873740',EN=false,T=function(a,b){return EN?b:a};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});

  /* devis */
  var step=1,A={},AE={};
  function show(n){step=n;$$('.pn').forEach(function(p){p.classList.toggle('on',+p.dataset.s===n)});$$('.st li').forEach(function(l,i){l.classList.toggle('on',i<n)});$('#back').classList.toggle('on',n>1&&n<4);if(n===4)build()}
  function build(){var a=EN?AE:A,mm=$('#mm').value.trim();
    var t=EN?('Hello Garage de l\'Ille, I found you on your website.\n• Need: '+a.besoin+'\n• Car: '+a.auto+(mm?' ('+mm+')':'')+'\n• When: '+a.quand+'\nCould you send me a quote?')
           :('Bonjour Garage de l\'Ille, je vous ai trouvés sur votre site.\n• Besoin : '+a.besoin+'\n• Voiture : '+a.auto+(mm?' ('+mm+')':'')+'\n• Quand : '+a.quand+'\nPourriez-vous m\'envoyer un devis ?');
    $('#msg').textContent=t;$('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t)}
  $$('.ch').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;A[g.dataset.k]=b.dataset.v;AE[g.dataset.k]=b.dataset.ven;if(g.dataset.k==='auto'){[].forEach.call(g.children,function(c){c.style.borderColor=c===b?'var(--or)':''});return}show(step+1)})});
  $('#n2').addEventListener('click',function(){if(!A.auto){A.auto='Non précisé';AE.auto='Not specified'}show(3)});
  $('#back').addEventListener('click',function(){if(step>1)show(step-1)});
  $('#again').addEventListener('click',function(){A={};AE={};$('#mm').value='';show(1)});

  /* pneus */
  var P=[['Largeur','Width','La largeur du pneu en millimètres.','Tyre width in millimetres.'],['Hauteur','Profile','La hauteur du flanc, en % de la largeur. Plus le chiffre est bas, plus le pneu est « sportif ».','Sidewall height as a % of the width. The lower, the sportier.'],['Structure','Construction','R = radiale. C\'est le cas de presque tous les pneus de voiture.','R = radial. Almost every car tyre is.'],['Diamètre','Rim size','Le diamètre de la jante, en pouces.','Rim diameter, in inches.'],['Indice de charge','Load index','Le poids que chaque pneu peut porter (91 = 615 kg).','The weight each tyre can carry (91 = 615 kg).'],['Indice de vitesse','Speed rating','La vitesse maximale autorisée (V = 240 km/h).','Maximum allowed speed (V = 240 km/h).']],pi=0,qty=4;
  function part(i){pi=i;$$('#side button').forEach(function(b){b.classList.toggle('on',+b.dataset.p===i)});var p=P[i];$('#et').textContent=EN?p[1]:p[0];$('#ed').textContent=EN?p[3]:p[2]}
  $$('#side button').forEach(function(b){b.addEventListener('click',function(){part(+b.dataset.p)})});
  function tlink(){var s=$('#w').value+'/'+$('#h').value+' R'+$('#d').value;var sb=$$('#side button');sb[0].textContent=$('#w').value||'—';sb[1].textContent=$('#h').value||'—';sb[3].textContent=$('#d').value||'—';
    var t=EN?('Hello, I\'d like a price for '+qty+' tyres '+s+', fitted. Thanks!'):('Bonjour, je voudrais un prix pour '+qty+' pneus '+s+', montage compris. Merci !');
    $('#tgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t)}
  ['#w','#h','#d'].forEach(function(id){$(id).addEventListener('input',function(){this.value=this.value.replace(/\D/g,'');tlink()})});
  $$('.qty button').forEach(function(b){b.addEventListener('click',function(){qty=+b.dataset.q;$$('.qty button').forEach(function(x){x.classList.toggle('on',x===b)});tlink()})});
  part(0);tlink();
  var auto=setInterval(function(){part((pi+1)%6)},2600);
  $('#side').addEventListener('click',function(){clearInterval(auto)});

  /* comparateur */
  $('#cr').addEventListener('input',function(){var v=this.value;$('#ti').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#hd').style.left=v+'%'});

  /* lang */
  $$('[data-en]').forEach(function(el){el.dataset.fr=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'fr';this.textContent=EN?'FR':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.fr});part(pi);tlink();if(step===4)build()});

  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.3}).observe($('#devis'));
})();
