(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NUM='351913701616',EN=false;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});
  var step=1,A={},AE={};
  function show(n){step=n;$$('.pn').forEach(function(p){p.classList.toggle('on',+p.dataset.s===n)});$$('.steps i').forEach(function(s,i){s.classList.toggle('on',i<n)});$('#back').classList.toggle('on',n>1&&n<4);if(n===4)build()}
  function build(){var a=EN?AE:A,car=$('#car').value.trim(),fr=$('#from').value.trim();
    var t=EN?('Hello CarPoito, I found you on your website.\n• Problem: '+a.sint+'\n• Other garages: '+a.ant+(car?'\n• Car: '+car:'')+(fr?'\n• Coming from: '+fr:'')+'\nCan you take a look?')
           :('Olá CarPoito, encontrei-vos no vosso site.\n• Problema: '+a.sint+'\n• Outras oficinas: '+a.ant+(car?'\n• Carro: '+car:'')+(fr?'\n• Venho de: '+fr:'')+'\nConseguem ver o carro?');
    $('#msg').textContent=t;$('#wgo').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(t)}
  $$('.ch').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;A[g.dataset.k]=b.dataset.v;AE[g.dataset.k]=b.dataset.ven;show(step+1)})});
  $('#n3').addEventListener('click',function(){show(4)});
  $('#back').addEventListener('click',function(){if(step>1)show(step-1)});
  $('#again').addEventListener('click',function(){A={};AE={};$('#car').value='';$('#from').value='';show(1)});
  function cmp(v){$('#ov').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#hd').style.left=v+'%'}
  $('#cr').addEventListener('input',function(){cmp(this.value)});
  var done=false;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!done){done=true;var v=85,t=setInterval(function(){v-=2;cmp(v);$('#cr').value=v;if(v<=40)clearInterval(t)},30)}})},{threshold:.5}).observe($('#cmp'));
  $$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
  $('#lang').addEventListener('click',function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';
    $$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});if(step===4)build()});
  var fab=$('#fab');new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('hide',e.isIntersecting)})},{threshold:.3}).observe($('#avaria'));
})();
