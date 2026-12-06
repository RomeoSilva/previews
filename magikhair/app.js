(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var EN=false,WA='351910375085';
function t(a,b){return EN?b:a}

/* nav + fab */
var nav=$('#nav'),fab=$('.fab');
function onS(){var y=scrollY;nav.classList.toggle('solid',y>40);fab.classList.toggle('show',y>innerHeight*.8&&y<document.body.scrollHeight-innerHeight*1.6)}
addEventListener('scroll',onS,{passive:true});onS();
new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting)},{threshold:.05}).observe($('#orcamento'));

/* sparkles */
(function(){var h=$('.hero'),s=document.createElement('div');s.className='sparks';for(var i=0;i<14;i++){var p=document.createElement('i');p.className='sp';p.style.left=(8+Math.random()*84)+'%';p.style.top=(10+Math.random()*55)+'%';p.style.animationDelay=(Math.random()*3.6)+'s';var z=4+Math.random()*7;p.style.width=p.style.height=z+'px';s.appendChild(p)}h.insertBefore(s,$('.h-in'))})();

/* compare */
var cmp=$('#cmp'),cr=$('#cmp-r');cr.oninput=function(){cmp.style.setProperty('--x',cr.value+'%')};
var demo=true;new IntersectionObserver(function(e){if(e[0].isIntersecting&&demo){demo=false;var v=50,d=-1,n=0;var iv=setInterval(function(){v+=d*2;if(v<22)d=1;if(v>78)d=-1;cr.value=v;cmp.style.setProperty('--x',v+'%');if(++n>58){clearInterval(iv);cr.value=50;cmp.style.setProperty('--x','50%')}},16)}},{threshold:.5}).observe(cmp);

/* services */
var SV=[['loiro','✨','Madeixas e loiro','Highlights & blonde','Loiro iluminado, transição suave na raiz','Luminous blonde, soft root melt',1],['alis','〰️','Alisamento','Smoothing','Progressivo, com o Diogo','Progressive, with Diogo'],['cor','🎨','Coloração','Colour','Cor de base e retoque de raiz','Base colour and root touch-up'],['corte','✂️','Corte e escova','Cut & blow-dry','Também de última hora','Last-minute too'],['hid','💧','Hidratação','Hydration','Tratamento para o fio','Treatment for the hair'],['sob','🪶','Sobrancelhas e micropigmentação','Brows & micropigmentation','Com a Kelly Agrela','With Kelly Agrela'],['mani','💅','Manicure e pedicure','Manicure & pedicure','Gel e verniz','Gel and polish'],['pele','🌿','Limpeza de pele','Facial cleansing','Estética','Beauty']];
var HAIR=['loiro','alis','cor','corte','hid'];
function rS(){var g=$('#s-grid');g.innerHTML='';SV.forEach(function(s){var b=document.createElement('button');b.type='button';b.className='s-card'+(s[6]?' big':'');b.innerHTML=s[6]?'<img src="img/waves.webp" alt="" loading="lazy"><span class="in"><b>'+t(s[2],s[3])+'</b><small>'+t(s[4],s[5])+'</small></span>':'<span class="ic">'+s[1]+'</span><b>'+t(s[2],s[3])+'</b><small>'+t(s[4],s[5])+'</small><span class="go">→</span>';b.onclick=function(){A.s=s[0];step=0;next();rW();document.getElementById('orcamento').scrollIntoView({behavior:'smooth'})};g.appendChild(b)})}

/* wizard */
var A={s:null,l:null,b:null,c:null,photo:false},step=0;
var LEN=[['curto','Curto','Short',30],['medio','Médio','Medium',62],['longo','Longo','Long',100],['mlongo','Muito longo','Very long',140]];
var BASE=[['esc','Escuro','Dark','#2a1a14'],['cast','Castanho','Brown','#5a3a26'],['le','Loiro escuro','Dark blonde','#9a7448'],['lo','Loiro','Blonde','#d9b67a']];
var CHEM=[['nada','Nada, natural','Nothing, natural'],['cor','Coloração','Colour'],['mad','Madeixas','Highlights'],['alis','Alisamento','Smoothing']];
function sv(id){return SV.filter(function(s){return s[0]===id})[0]}
function opt(el,arr,key,lab,cls,html){el.innerHTML='';arr.forEach(function(r){var b=document.createElement('button');b.type='button';b.className=cls+(A[key]===r[0]?' sel':'');b.innerHTML=html?html(r):t(r[1],r[2]);b.onclick=function(){A[key]=r[0];rW();if(key!=='b')setTimeout(next,220);else if(A.c)setTimeout(next,220)};el.appendChild(b)})}
function pick0(id){A.s=id;if(HAIR.indexOf(id)<0){step=0}rW()}
function next(){var hair=A.s&&HAIR.indexOf(A.s)>=0;if(!hair){rW();return}if(step<3){step++;rW()}}
function rW(){
  var hair=A.s&&HAIR.indexOf(A.s)>=0;
  opt($('#q0'),SV,'s',0,'opt',function(r){return r[1]+' '+t(r[2],r[3])});
  opt($('#q1'),LEN,'l',0,'len',function(r){return '<svg viewBox="0 0 60 150" aria-hidden="true"><circle cx="30" cy="22" r="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 22c0-12 8-18 16-18s16 6 16 18v'+(r[3]-10)+'c0 4-4 6-8 6H22c-4 0-8-2-8-6z" fill="currentColor" opacity=".35"/></svg>'+t(r[1],r[2])});
  opt($('#q2'),BASE,'b',0,'swc',function(r){return '<i style="background:'+r[3]+'"></i>'+t(r[1],r[2])});
  opt($('#q2b'),CHEM,'c',0,'opt');
  $$('.pane').forEach(function(p){p.classList.toggle('on',+p.dataset.p===step)});
  $('#bar').style.width=(hair?((step+1)*25):(A.s?100:25))+'%';
  $('#back').hidden=step===0;
  var sum=[];if(A.s)sum.push(t(sv(A.s)[2],sv(A.s)[3]));if(hair&&A.l)sum.push(t(LEN.filter(function(x){return x[0]===A.l})[0][1],LEN.filter(function(x){return x[0]===A.l})[0][2]));if(hair&&A.b)sum.push(t(BASE.filter(function(x){return x[0]===A.b})[0][1],BASE.filter(function(x){return x[0]===A.b})[0][2]));if(hair&&A.c)sum.push(t(CHEM.filter(function(x){return x[0]===A.c})[0][1],CHEM.filter(function(x){return x[0]===A.c})[0][2]));if(A.photo)sum.push('📷 '+t('foto pronta','photo ready'));
  $('#wsum').innerHTML=sum.map(function(s){return '<span>'+s+'</span>'}).join('');
  var ok=A.s&&(!hair||(A.l&&A.b&&A.c&&step===3)),g=$('#send');g.setAttribute('aria-disabled',ok?'false':'true');
  if(ok){var s=sv(A.s),L=LEN.filter(function(x){return x[0]===A.l})[0],B=BASE.filter(function(x){return x[0]===A.b})[0],C=CHEM.filter(function(x){return x[0]===A.c})[0];var m=EN?('Hi Magikhair! I\'d like a quote:\n· Service: '+s[3]+(hair?'\n· Length: '+L[2]+'\n· Base: '+B[2]+'\n· Has had: '+C[2]+'\nI\'ll attach a photo of my hair from behind, in natural light.':'')):('Olá Magikhair! Gostava de um orçamento:\n· Serviço: '+s[2]+(hair?'\n· Comprimento: '+L[1]+'\n· Base: '+B[1]+'\n· Já levou: '+C[1]+'\nVou anexar a foto do cabelo de costas, com luz natural.':''));g.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m)}else g.href='#';
}
$('#back').onclick=function(){if(step>0){step--;rW()}};
$('#file').onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var u=URL.createObjectURL(f);$('#prev').src=u;$('#shot').classList.add('has');A.photo=true;rW()};

/* calendar (visitors) */
var today=new Date();today.setHours(0,0,0,0);var c0=null,c1=null,mOff=0;
var MP=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],ME=['January','February','March','April','May','June','July','August','September','October','November','December'];
function open(d){var w=d.getDay();return w>=2&&w<=6}
function rC(){var g=$('#cal-g');g.innerHTML='';var base=new Date(today.getFullYear(),today.getMonth()+mOff,1);$('#cal-m').textContent=(EN?ME:MP)[base.getMonth()]+' '+base.getFullYear();(EN?['M','T','W','T','F','S','S']:['S','T','Q','Q','S','S','D']).forEach(function(d){var s=document.createElement('span');s.className='dn';s.textContent=d;g.appendChild(s)});var pad=(base.getDay()+6)%7;for(var i=0;i<pad;i++)g.appendChild(document.createElement('span'));var days=new Date(base.getFullYear(),base.getMonth()+1,0).getDate();for(var d=1;d<=days;d++){(function(dt){var b=document.createElement('button');b.type='button';var cls='cd';if(dt<today)cls+=' past';if(!open(dt))cls+=' off';else cls+=' open';var a=c0,z=c1||c0;if(a&&dt>=a&&dt<=z)cls+=' in';if((c0&&+dt===+c0)||(c1&&+dt===+c1))cls+=' edge';b.className=cls;b.textContent=dt.getDate();b.onclick=function(){if(!c0||(c0&&c1)){c0=dt;c1=null}else if(dt<c0){c0=dt}else c1=dt;rC();rT()};g.appendChild(b)})(new Date(base.getFullYear(),base.getMonth(),d))}}
function rT(){var el=$('#cal-t'),g=$('#cal-go');if(!c0){el.innerHTML=t('Escolha o dia em que chega ao Porto.','Pick the day you arrive in Porto.');g.setAttribute('aria-disabled','true');return}var z=c1||c0,n=0,list=[];for(var d=new Date(c0);d<=z;d.setDate(d.getDate()+1)){if(open(d)){n++;if(list.length<6)list.push(d.getDate()+'/'+(d.getMonth()+1))}}el.innerHTML=n?t('Estamos abertos <b>'+n+' '+(n>1?'dias':'dia')+'</b> durante a sua estadia: '+list.join(', ')+(n>6?'…':''),'We\'re open <b>'+n+' '+(n>1?'days':'day')+'</b> during your stay: '+list.join(', ')+(n>6?'…':'')):t('Nesses dias o salão está fechado (domingo e segunda). Experimente alargar a estadia.','The salon is closed those days (Sunday and Monday). Try widening your stay.');g.setAttribute('aria-disabled',n?'false':'true');var f=function(d){return d.getDate()+'/'+(d.getMonth()+1)};g.href='https://wa.me/'+WA+'?text='+encodeURIComponent(EN?('Hi Magikhair! I\'m visiting Porto from '+f(c0)+' to '+f(z)+'. Could I book an appointment on one of those days?'):('Olá Magikhair! Vou estar no Porto de '+f(c0)+' a '+f(z)+'. Posso marcar num desses dias?'))}
var cal=$('.cal'),nv=document.createElement('div');nv.style.cssText='display:flex;gap:6px';nv.innerHTML='<button type="button" class="back" id="pm" aria-label="prev">‹</button><button type="button" class="back" id="nm" aria-label="next">›</button>';$('.cal-h').appendChild(nv);$('#pm').style.color=$('#nm').style.color='#2B1A2E';$('#pm').onclick=function(){if(mOff>0){mOff--;rC()}};$('#nm').onclick=function(){if(mOff<5){mOff++;rC()}};

/* reveal */
$$('.sec-h,.ad-copy,.cmp,.s-card,.wiz,.l-img,.l-copy,.v-copy,.cal,.e-grid article,.q-row blockquote').forEach(function(el){el.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
$$('.rv').forEach(function(el){io.observe(el)});

/* lang */
$$('[data-en]').forEach(function(el){el.dataset.pt=el.innerHTML});
$('#lang').onclick=function(){EN=!EN;document.documentElement.lang=EN?'en':'pt';this.textContent=EN?'PT':'EN';$$('[data-en]').forEach(function(el){el.innerHTML=EN?el.dataset.en:el.dataset.pt});rAll()};
function rAll(){rS();rW();rC();rT()}
rAll();
})();
