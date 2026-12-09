(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const lg=()=>document.documentElement.lang==='en'?'en':'es';
const L=(a,b)=>lg()==='en'?b:a;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nf=n=>Math.round(n).toLocaleString(lg()==='en'?'en-GB':'es-ES');
const KEY='mc_med_v2';
const mkInst=()=>({agua:{on:1,w:'A',d:1400,mv:0},cal:{on:1,w:'A',d:1500,mv:0},des:{on:1,w:'A',d:1300,mv:0},gas:{on:0,w:'A',d:2600,mv:0},hum:{on:0,w:'A',d:2000,mv:0},cua:{on:0,w:'B',d:300,mv:0},enc:{on:1,w:'A',d:900,mv:0},lvj:{on:0,w:'A',d:2200,mv:0},lvd:{on:0,w:'D',d:900,mv:0},rad:{on:0,w:'C',d:800,mv:0},aa:{on:0,w:'C',d:1500,mv:0}});
const mkAp=()=>({fri:{on:1,v:'combi'},hor:{on:1,v:'col'},mic:{on:0,v:'int'},pla:{on:1,v:'ind'},cam:{on:1,v:'tel'},lva:{on:1,v:'60'},lad:{on:0,v:'col'},sec:{on:0,v:'col'},fre:{on:1,v:'1e'},vin:{on:0,v:'baj'},caf:{on:0,v:'col'}});
const DEF=()=>({layout:'L',kind:'ref',planta:'1',asc:1,retirar:1,obra:0,A:3600,B:2400,H:2540,diag:'',iL:1800,iA:900,pas:1100,pen:1400,
 huecos:[{t:'ven',w:'B',d:600,a:1200,h:1100,v:1050},{t:'pue',w:'C',d:300,a:820,h:2030,v:0}],
 inst:mkInst(),ap:mkAp(),enc:{mat:'sil',th:'20',sal:'cop',barra:0},mu:{altos:1,col:1,esq:'gir',caj:'caj',tir:'gola',aca:'mat',color:0},notas:[],step:0});
let S=DEF();
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.v===2){S=Object.assign(DEF(),j.s)}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({v:2,s:S}))}catch(e){}};
window.MCMED={get:()=>S};

/* ---------- datos ---------- */
const LAY=[['lineal','Lineal','Straight'],['L','En L','L-shaped'],['U','En U','U-shaped'],['par','Paralela','Galley'],['isla','Con isla','Island'],['pen','Península','Peninsula'],['abi','Abierta al salón','Open plan']];
const KIND=[['ref','Reforma completa','Full refit'],['obra','Obra nueva','New build'],['mue','Solo muebles','Furniture only']];
const WALL=[['A','A · frente','A · front'],['B','B · izquierda','B · left'],['C','C · derecha','C · right'],['D','D · fondo','D · back']];
const HUE=[['ven','Ventana','Window','#3b82f6'],['pue','Puerta','Door','#f39200'],['pas','Paso / arco','Opening','#a855f7'],['col','Columna / pilar','Pillar','#555'],['rad','Radiador','Radiator','#ef4444'],['per','Caja de persiana','Shutter box','#64748b'],['cua','Cuadro eléctrico','Fuse box','#eab308'],['bal','Balcón / terraza','Balcony door','#14b8a6']];
const INS=[['agua','Agua fría','Cold water','#3b82f6'],['cal','Agua caliente','Hot water','#ef4444'],['des','Desagüe','Drain','#64748b'],['gas','Gas','Gas','#f39200'],['hum','Salida de humos / campana','Hood outlet','#94a3b8'],['cua','Cuadro eléctrico','Fuse box','#eab308'],['enc','Enchufes existentes','Existing sockets','#22c55e'],['lvj','Toma lavavajillas','Dishwasher point','#0ea5e9'],['lvd','Toma lavadora','Washer point','#06b6d4'],['rad','Radiador / calefacción','Heating','#dc2626'],['aa','Aire acondicionado','Air conditioning','#7c3aed']];
const APL=[['fri','Frigorífico','Fridge',[['1p','Una puerta','Single door'],['combi','Combi','Combi'],['amer','Americano','American'],['int','Integrado','Integrated']]],
 ['hor','Horno','Oven',[['baj','Bajo encimera','Under-counter'],['col','En columna','Tall unit'],['vap','Con vapor','Steam']]],
 ['mic','Microondas','Microwave',[['int','Integrado','Built-in'],['enc','Sobre encimera','Countertop']]],
 ['pla','Placa','Hob',[['ind','Inducción','Induction'],['vit','Vitrocerámica','Ceramic'],['gas','Gas','Gas']]],
 ['cam','Campana','Hood',[['isla','De isla','Island'],['pared','De pared','Wall'],['tel','Telescópica','Pull-out'],['ext','Extractora en placa','Downdraft'],['tec','De techo','Ceiling']]],
 ['lva','Lavavajillas','Dishwasher',[['60','60 cm','60 cm'],['45','45 cm','45 cm'],['int','Integrado','Integrated']]],
 ['lad','Lavadora','Washer',[['col','En columna','Tall'],['baj','Bajo encimera','Under-counter'],['ext','En lavadero','Utility room']]],
 ['sec','Secadora','Dryer',[['col','En columna','Tall'],['ext','En lavadero','Utility room']]],
 ['fre','Fregadero','Sink',[['1','1 seno','1 bowl'],['1e','1 seno + escurridor','1 bowl + drainer'],['2','2 senos','2 bowls'],['baj','Bajo encimera','Undermount']]],
 ['vin','Vinoteca','Wine cooler',[['baj','Bajo encimera','Under-counter'],['col','En columna','Tall']]],
 ['caf','Cafetera integrada','Built-in coffee',[['col','En columna','Tall']]]];
const MAT=[['sil','Cuarzo (Silestone)','Quartz'],['dek','Porcelánico (Dekton)','Porcelain'],['lam','Laminado','Laminate'],['gra','Granito','Granite'],['mad','Madera maciza','Solid wood'],['com','Compacto','Compact']];
const SAL=[['sin','Sin salpicadero','None'],['cop','Copete 5 cm','5 cm upstand'],['sal','Salpicadero completo','Full splashback']];
const COL=[['#f2efe9','Blanco roto','Off-white'],['#2f3a33','Verde bosque','Forest green'],['#1b1b1c','Negro mate','Matt black'],['#b08968','Roble','Oak'],['#8d8f93','Gris humo','Smoke grey'],['#c9a98a','Arena','Sand']];
const STEPS=[['Cocina','Kitchen'],['Medidas','Sizes'],['Huecos','Openings'],['Instalac.','Services'],['Equipos','Fittings'],['Notas y voz','Notes & voice'],['Resumen','Summary']];
const nm=(arr,k,i)=>{const r=arr.find(x=>x[0]===k);return r?L(r[1],r[2]):k};

/* ---------- plano ---------- */
function geom(){const s=Math.min(236/Math.max(S.A,500),146/Math.max(S.B,500)),w=S.A*s,h=S.B*s;return{s,w,h,x:(300-w)/2,y:(200-h)/2+2}}
function cabs(k,g){const c=600*g.s,{x,y,w,h}=g,r=[];const top=[x,y,w,c],left=[x,y,c,h],right=[x+w-c,y,c,h],bot=[x,y+h-c,w,c];
 if(k==='lineal')r.push(top);if(k==='L'||k==='abi')r.push(top,left);if(k==='U')r.push(top,left,right);if(k==='par')r.push(top,bot);
 if(k==='isla'){r.push(top);const il=Math.min(S.iL*g.s,w-8),ia=S.iA*g.s;r.push([x+(w-il)/2,y+c+S.pas*g.s,il,ia,1])}
 if(k==='pen'){r.push(top);r.push([x+w-c,y+c,c,Math.max(0,Math.min(S.pen*g.s,h-c)),1])}
 return r}
function wp(g,w,d){const{s,x,y,w:W,h:H}=g;return w==='A'?[x+d*s,y,1]:w==='B'?[x,y+d*s,0]:w==='C'?[x+W,y+d*s,0]:[x+d*s,y+H,1]}
const wlen=w=>(w==='A'||w==='D')?S.A:S.B;
function plan(mini){const g=geom();let o='<rect x="'+g.x+'" y="'+g.y+'" width="'+g.w+'" height="'+g.h+'" fill="#fff" stroke="#121212" stroke-width="2"/>';
 cabs(S.layout,g).forEach(c=>{o+='<rect x="'+c[0]+'" y="'+c[1]+'" width="'+c[2]+'" height="'+c[3]+'" fill="'+(c[4]?'#e5007e':'#8cc63f')+'" opacity="'+(c[4]?'.55':'.8')+'" stroke="#121212" stroke-width=".6"/>'});
 if(S.layout==='abi')o+='<line x1="'+(g.x+g.w)+'" y1="'+g.y+'" x2="'+(g.x+g.w)+'" y2="'+(g.y+g.h)+'" stroke="#fff" stroke-width="3"/><line x1="'+(g.x+g.w)+'" y1="'+g.y+'" x2="'+(g.x+g.w)+'" y2="'+(g.y+g.h)+'" stroke="#121212" stroke-width="1.5" stroke-dasharray="5 4"/>';
 if(mini)return o;
 S.huecos.forEach(h=>{const t=HUE.find(x=>x[0]===h.t),col=t?t[3]:'#999',p=wp(g,h.w,h.d),q=wp(g,h.w,h.d+h.a);
  if(h.t==='col'||h.t==='cua'||h.t==='rad'&&h.a<300){o+='<rect x="'+(p[0]-4)+'" y="'+(p[1]-4)+'" width="8" height="8" fill="'+col+'"/>'}
  else o+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/>'});
 Object.keys(S.inst).forEach(k=>{const v=S.inst[k];if(!v.on)return;const t=INS.find(x=>x[0]===k),p=wp(g,v.w,v.d),dx=p[2]?0:(v.w==='B'?9:-9),dy=p[2]?(v.w==='A'?9:-9):0;
  o+='<circle cx="'+(p[0]+dx)+'" cy="'+(p[1]+dy)+'" r="4" fill="'+t[3]+'" stroke="#fff" stroke-width="1"/>'});
 o+='<text x="150" y="'+(g.y-4)+'" font-size="10" text-anchor="middle" fill="#121212" font-family="Inter" font-weight="700">'+nf(S.A)+' mm</text>';
 o+='<text x="'+(g.x-5)+'" y="'+(g.y+g.h/2)+'" font-size="10" text-anchor="middle" fill="#121212" font-family="Inter" font-weight="700" transform="rotate(-90 '+(g.x-5)+' '+(g.y+g.h/2)+')">'+nf(S.B)+' mm</text>';
 o+='<text x="'+(g.x+g.w+14)+'" y="'+(g.y+g.h/2)+'" font-size="9" fill="#8b8b8b" font-family="Inter" text-anchor="middle" transform="rotate(90 '+(g.x+g.w+14)+' '+(g.y+g.h/2)+')">C</text>';
 o+='<text x="150" y="'+(g.y+g.h+13)+'" font-size="9" fill="#8b8b8b" font-family="Inter" text-anchor="middle">D</text>';
 return o}
function warns(){const w=[];const{A,B,H}=S;
 if(H<1800||H>4000)w.push(L('Altura de techo fuera de lo normal: revisa la cifra.','Ceiling height looks off: check the figure.'));
 if(A<800||A>9000||B<800||B>9000)w.push(L('Una pared parece demasiado corta o larga: revisa la cifra.','A wall looks too short or too long: check the figure.'));
 if(S.diag){const e=Math.sqrt(A*A+B*B),d=Math.abs(e-(+S.diag||0));if(d>15)w.push(L('La estancia no está a escuadra: la diagonal debería ser ~'+nf(e)+' mm (diferencia '+nf(d)+' mm). Hay que dejar holgura en los muebles.','The room is not square: the diagonal should be ~'+nf(e)+' mm (off by '+nf(d)+' mm). Leave some play in the units.'))}
 S.huecos.forEach(h=>{const n=nm(HUE,h.t);
  if(h.v+h.h>H&&h.t!=='pue'&&h.t!=='pas'&&h.t!=='bal')w.push(L(n+': desde el suelo + alto supera el techo.',n+': height from floor + height is above the ceiling.'));
  if(h.t==='pue'&&h.h>H)w.push(L('La puerta es más alta que el techo.','The door is taller than the ceiling.'));
  if(h.d+h.a>wlen(h.w))w.push(L(n+' no cabe en la pared '+h.w+' ('+nf(wlen(h.w))+' mm).',n+' does not fit on wall '+h.w+' ('+nf(wlen(h.w))+' mm).'))});
 if(S.layout==='isla'){if(S.pas+S.iA+600>B)w.push(L('La isla no cabe con ese pasillo.','The island does not fit with that gap.'));if(S.pas<900)w.push(L('Pasillo de la isla menor de 900 mm: se pasa justo.','Island gap under 900 mm: tight to walk through.'));if(S.iL>A-200)w.push(L('La isla es casi tan larga como la pared.','The island is almost as long as the wall.'))}
 if(S.layout==='par'&&B<1200)w.push(L('Distancia entre frentes menor de 1.200 mm: no se abren bien los cajones.','Gap between runs under 1,200 mm: drawers will not open well.'));
 if(S.layout==='pen'&&S.pen>B-700)w.push(L('La península es demasiado larga para la estancia.','The peninsula is too long for the room.'));
 return w}
function done(i){switch(i){case 0:return true;case 1:return S.A>=800&&S.B>=800&&S.H>=1800;case 2:return S.huecos.length>0;case 3:return Object.values(S.inst).some(v=>v.on);case 4:return Object.values(S.ap).filter(v=>v.on).length>=2;case 5:return S.notas.length>0;default:return [0,1,2,3,4,5].every(done)}}

/* ---------- voz ---------- */
let activeRec=null;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const DEMO_TXT=()=>L('La ventana está a sesenta centímetros de la esquina y detrás del frigorífico hay un enchufe que habrá que cambiar de sitio. El cliente quiere una isla si cabe.','The window is sixty centimetres from the corner and there is a socket behind the fridge that will need moving. The customer wants an island if it fits.');
function voiceBox(host,o){
 host.classList.add('vb');
 host.innerHTML='<textarea rows="'+(o.rows||3)+'" placeholder="'+esc(o.ph)+'"></textarea><div class="vrow"><button type="button" class="mic"><i></i><span>'+L('Hablar','Speak')+'</span></button>'+(o.photo?'<label class="ph"><input type="file" accept="image/*" capture="environment" multiple hidden><span>'+L('Foto','Photo')+'</span></label>':'')+'<button type="button" class="btn sm go">'+o.btn+'</button></div><div class="vst" aria-live="polite"></div><div class="thumbs"></div>';
 const ta=$('textarea',host),mic=$('.mic',host),st=$('.vst',host),go=$('.go',host),th=$('.thumbs',host);let used=false,photos=[],tm=null,rec=null;
 const stop=()=>{if(rec){try{rec.stop()}catch(e){}}rec=null;if(tm){clearInterval(tm);tm=null}mic.classList.remove('on');$('span',mic).textContent=L('Hablar','Speak');if(activeRec===stop)activeRec=null};
 mic.onclick=()=>{if(mic.classList.contains('on')){stop();st.textContent=L('Transcrito. Revisa el texto y guárdalo.','Transcribed. Check the text and save it.');return}
  if(activeRec)activeRec();activeRec=stop;used=true;mic.classList.add('on');$('span',mic).textContent=L('Parar','Stop');const base=ta.value?ta.value.trim()+' ':'';
  if(SR){st.textContent=L('Escuchando… habla con normalidad.','Listening… speak normally.');rec=new SR();rec.lang=lg()==='en'?'en-GB':'es-ES';rec.continuous=true;rec.interimResults=true;
   rec.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;ta.value=base+t};
   rec.onerror=e=>{stop();st.textContent=(e.error==='not-allowed'||e.error==='service-not-allowed')?L('Permite el micrófono para dictar.','Allow the microphone to dictate.'):L('No se ha podido dictar. Puedes escribir la nota.','Dictation failed. You can type the note.')};
   rec.onend=()=>{if(rec){stop()}};try{rec.start()}catch(e){stop()}}
  else{st.textContent=L('Demo: así se transcribe en directo. En la versión real se guarda también el audio original.','Demo: this is how it is transcribed live. The real version also keeps the original audio.');const w=DEMO_TXT().split(' ');let i=0;tm=setInterval(()=>{i++;ta.value=base+w.slice(0,i).join(' ');if(i>=w.length){stop();st.textContent=L('Transcrito. Revisa el texto y guárdalo.','Transcribed. Check the text and save it.')}},140)}};
 const fi=$('input[type=file]',host);if(fi)fi.onchange=()=>{[...fi.files].forEach(f=>photos.push(URL.createObjectURL(f)));th.innerHTML=photos.map(u=>'<img alt="" src="'+u+'">').join('');fi.value=''};
 go.onclick=()=>{const t=ta.value.trim();if(!t&&!photos.length){st.textContent=L('Escribe, dicta o añade una foto.','Type, dictate or add a photo.');return}stop();o.save(t,used,photos.slice());ta.value='';photos=[];th.innerHTML='';used=false;st.textContent=''};
 return {ta,stop}}

/* ---------- app del equipo ---------- */
let eh=null;
function chips(arr,cur,attr){return arr.map(a=>'<button type="button" class="ch'+(a[0]===cur?' on':'')+'" '+attr+'="'+a[0]+'">'+L(a[1],a[2])+'</button>').join('')}
function numF(id,es,en,v,hint){return '<label class="nf"><span>'+L(es,en)+'</span><input id="'+id+'" type="number" inputmode="numeric" value="'+v+'"></label>'}
function stepEl(i){
 if(i===0)return '<h4>'+L('Tipo de cocina','Kitchen layout')+'</h4><div class="lays">'+LAY.map(l=>'<button type="button" class="lay'+(S.layout===l[0]?' on':'')+'" data-lay="'+l[0]+'"><svg viewBox="0 0 300 200" data-k="'+l[0]+'"></svg><span>'+L(l[1],l[2])+'</span></button>').join('')+'</div>'
  +'<h4>'+L('Trabajo','Job')+'</h4><div class="chs">'+chips(KIND,S.kind,'data-kind')+'</div>'
  +'<h4>'+L('Acceso y obra','Access and building work')+'</h4><div class="two2"><label class="nf"><span>'+L('Planta','Floor')+'</span><select id="plt">'+['0','1','2','3','4'].map(p=>'<option value="'+p+'"'+(S.planta===p?' selected':'')+'>'+(p==='0'?L('Bajo','Ground'):p==='4'?'4+':p)+'</option>').join('')+'</select></label>'
  +'<div class="nf"><span>'+L('Ascensor','Lift')+'</span><div class="chs">'+[[1,'Sí','Yes'],[0,'No','No']].map(a=>'<button type="button" class="ch'+(S.asc===a[0]?' on':'')+'" data-asc="'+a[0]+'">'+L(a[1],a[2])+'</button>').join('')+'</div></div></div>'
  +'<div class="sw"><label><input type="checkbox" id="ret"'+(S.retirar?' checked':'')+'> <span>'+L('Hay que retirar la cocina antigua','Old kitchen has to be removed')+'</span></label><label><input type="checkbox" id="obr"'+(S.obra?' checked':'')+'> <span>'+L('Hace falta albañilería (quitar o abrir paredes, suelo, azulejo)','Building work needed (walls, floor, tiling)')+'</span></label></div>';
 if(i===1){let f=numF('mA','Pared A · frente (mm)','Wall A · front (mm)',S.A)+numF('mB',S.layout==='par'?'Distancia entre frentes (mm)':'Pared B · lateral (mm)',S.layout==='par'?'Gap between runs (mm)':'Wall B · side (mm)',S.B)+numF('mH','Altura de techo (mm)','Ceiling height (mm)',S.H)+numF('mD','Diagonal medida (mm)','Measured diagonal (mm)',S.diag);
  if(S.layout==='isla')f+=numF('mIL','Largo de la isla (mm)','Island length (mm)',S.iL)+numF('mIA','Ancho de la isla (mm)','Island width (mm)',S.iA)+numF('mPS','Pasillo hasta la isla (mm)','Gap to island (mm)',S.pas);
  if(S.layout==='pen')f+=numF('mPN','Largo de la península (mm)','Peninsula length (mm)',S.pen);
  return '<h4>'+L('Medidas de la estancia','Room measurements')+'</h4><div class="nfs">'+f+'</div><p class="hint">'+L('Mide la diagonal: si no coincide con la teórica, la estancia no está a escuadra y se avisa.','Measure the diagonal: if it does not match, the room is not square and you get a warning.')+'</p>'}
 if(i===2)return '<h4>'+L('Añadir hueco','Add an opening')+'</h4><div class="add"><label class="nf"><span>'+L('Tipo','Type')+'</span><select id="hT">'+HUE.map(h=>'<option value="'+h[0]+'">'+L(h[1],h[2])+'</option>').join('')+'</select></label><label class="nf"><span>'+L('Pared','Wall')+'</span><select id="hW">'+WALL.map(h=>'<option value="'+h[0]+'">'+L(h[1],h[2])+'</option>').join('')+'</select></label>'
  +numF('hD','Desde la esquina (mm)','From the corner (mm)',600)+numF('hA','Ancho (mm)','Width (mm)',1000)+numF('hH','Alto (mm)','Height (mm)',1100)+numF('hV','Desde el suelo (mm)','From the floor (mm)',1000)+'</div><button type="button" class="btn sm full" id="hAdd">+ '+L('Añadir hueco','Add opening')+'</button>'
  +'<h4>'+L('Huecos anotados','Recorded openings')+' ('+S.huecos.length+')</h4><div class="lst">'+(S.huecos.length?S.huecos.map((h,k)=>'<div class="it"><i style="background:'+(HUE.find(x=>x[0]===h.t)||[0,0,0,'#999'])[3]+'"></i><span><b>'+nm(HUE,h.t)+'</b> · '+L('pared','wall')+' '+h.w+' · '+nf(h.a)+'×'+nf(h.h)+' · '+nf(h.d)+' mm · '+L('suelo','floor')+' '+nf(h.v)+'</span><button type="button" data-del="'+k+'" aria-label="'+L('Borrar','Delete')+'">×</button></div>').join(''):'<p class="hint">'+L('Aún no hay huecos.','No openings yet.')+'</p>')+'</div>';
 if(i===3)return '<h4>'+L('Instalaciones que hay','Existing services')+'</h4><p class="hint">'+L('Activa lo que hay y dónde está. Marca «mover» si hay que cambiarlo de sitio (suma obra).','Switch on what is there and where. Tick «move» if it has to be relocated (adds work).')+'</p><div class="ins">'+INS.map(t=>{const v=S.inst[t[0]];return '<div class="in'+(v.on?' on':'')+'"><label class="tg"><input type="checkbox" data-ion="'+t[0]+'"'+(v.on?' checked':'')+'><i style="background:'+t[3]+'"></i><span>'+L(t[1],t[2])+'</span></label>'+(v.on?'<div class="irow"><select data-iw="'+t[0]+'">'+WALL.map(w=>'<option value="'+w[0]+'"'+(v.w===w[0]?' selected':'')+'>'+w[0]+'</option>').join('')+'</select><input type="number" inputmode="numeric" data-id="'+t[0]+'" value="'+v.d+'"><em>mm</em><label class="mvt"><input type="checkbox" data-imv="'+t[0]+'"'+(v.mv?' checked':'')+'> '+L('mover','move')+'</label></div>':'')+'</div>'}).join('')+'</div>';
 if(i===4)return '<details open><summary>'+L('Electrodomésticos','Appliances')+'</summary><div class="aps">'+APL.map(a=>{const v=S.ap[a[0]];return '<div class="ap'+(v.on?' on':'')+'"><label class="tg"><input type="checkbox" data-aon="'+a[0]+'"'+(v.on?' checked':'')+'><span>'+L(a[1],a[2])+'</span></label>'+(v.on?'<select data-av="'+a[0]+'">'+a[3].map(o=>'<option value="'+o[0]+'"'+(v.v===o[0]?' selected':'')+'>'+L(o[1],o[2])+'</option>').join('')+'</select>':'')+'</div>'}).join('')+'</div></details>'
  +'<details><summary>'+L('Encimera','Worktop')+'</summary><label class="nf"><span>'+L('Material','Material')+'</span><select id="eM">'+MAT.map(m=>'<option value="'+m[0]+'"'+(S.enc.mat===m[0]?' selected':'')+'>'+L(m[1],m[2])+'</option>').join('')+'</select></label><div class="nf"><span>'+L('Grosor','Thickness')+'</span><div class="chs">'+['12','20','30','40'].map(t=>'<button type="button" class="ch'+(S.enc.th===t?' on':'')+'" data-eth="'+t+'">'+t+' mm</button>').join('')+'</div></div><div class="nf"><span>'+L('Frontal','Splashback')+'</span><div class="chs">'+chips(SAL,S.enc.sal,'data-esal')+'</div></div><div class="sw"><label><input type="checkbox" id="eB"'+(S.enc.barra?' checked':'')+'> <span>'+L('Barra o voladizo para taburetes','Breakfast bar / overhang')+'</span></label></div></details>'
  +'<details><summary>'+L('Muebles y acabados','Units and finishes')+'</summary><div class="sw"><label><input type="checkbox" id="mAl"'+(S.mu.altos?' checked':'')+'> <span>'+L('Muebles altos','Wall units')+'</span></label><label><input type="checkbox" id="mCo"'+(S.mu.col?' checked':'')+'> <span>'+L('Columna despensero','Tall pantry unit')+'</span></label></div>'
  +'<div class="nf"><span>'+L('Esquinas','Corners')+'</span><div class="chs">'+chips([['gir','Giratorio','Carousel'],['ext','Extraíble','Pull-out'],['nin','Ninguno','None']],S.mu.esq,'data-mesq')+'</div></div><div class="nf"><span>'+L('Frentes','Fronts')+'</span><div class="chs">'+chips([['caj','Cajones','Drawers'],['pue','Puertas','Doors'],['mix','Mixto','Mixed']],S.mu.caj,'data-mcaj')+'</div></div>'
  +'<div class="nf"><span>'+L('Tiradores','Handles')+'</span><div class="chs">'+chips([['gola','Gola','Channel'],['sin','Sin tirador','Push-open'],['tir','Tirador visto','Visible']],S.mu.tir,'data-mtir')+'</div></div><div class="nf"><span>'+L('Acabado','Finish')+'</span><div class="chs">'+chips([['mat','Lacado mate','Matt lacquer'],['mad','Madera','Wood'],['lam','Laminado','Laminate'],['fen','Fenix','Fenix']],S.mu.aca,'data-maca')+'</div></div>'
  +'<div class="nf"><span>'+L('Color','Colour')+'</span><div class="sws">'+COL.map((c,k)=>'<button type="button" class="swc'+(S.mu.color===k?' on':'')+'" data-mcol="'+k+'" style="background:'+c[0]+'" aria-label="'+L(c[1],c[2])+'"></button>').join('')+'</div></div></details>';
 if(i===5)return '<h4>'+L('Nota de la visita','Visit note')+'</h4><div id="vbox"></div><div class="qn">'+[['Pared con humedad','Damp on the wall'],['Falta toma para lavavajillas','No dishwasher point'],['Acceso difícil: escalera sin ascensor','Hard access: stairs, no lift'],['Cliente quiere cambiar la ventana','Customer wants to change the window'],['Hay que avisar al portero','Tell the concierge'],['Vecinos: obras solo hasta las 18:00','Neighbours: work only until 18:00']].map(q=>'<button type="button" data-q="'+esc(L(q[0],q[1]))+'">+ '+L(q[0],q[1])+'</button>').join('')+'</div>'
  +'<h4>'+L('Notas guardadas','Saved notes')+' ('+S.notas.length+')</h4><div class="lst">'+(S.notas.length?S.notas.map((n,k)=>'<div class="it nt"><i class="'+(n.v?'vi':'ti')+'">'+(n.v?'🎙':'✎')+'</i><span>'+(n.x?esc(n.x):'')+(n.p?'<small class="ph">'+n.p+' '+L('foto(s)','photo(s)')+'</small>':'')+'<small>'+esc(n.h)+(n.v?' · '+L('voz transcrita','voice, transcribed'):'')+'</small></span><button type="button" data-ndel="'+k+'" aria-label="'+L('Borrar','Delete')+'">×</button></div>').join(''):'<p class="hint">'+L('Aún no hay notas.','No notes yet.')+'</p>')+'</div>';
 return summary()}
function ap(){return Object.keys(S.ap).filter(k=>S.ap[k].on).map(k=>{const a=APL.find(x=>x[0]===k);return L(a[1],a[2])+' ('+L(a[3].find(o=>o[0]===S.ap[k].v)[1],a[3].find(o=>o[0]===S.ap[k].v)[2])+')'})}
function summaryText(){const w=warns();return [L('Medición · Laura G. · C. Larios','Measurement · Laura G. · C. Larios'),
 nm(LAY,S.layout)+' · '+nm(KIND,S.kind)+' · '+nf(S.A)+' × '+nf(S.B)+' mm · '+L('techo','ceiling')+' '+nf(S.H)+' mm',
 L('Huecos','Openings')+': '+(S.huecos.map(h=>nm(HUE,h.t)+' '+h.w+' '+nf(h.a)+'×'+nf(h.h)).join('; ')||'—'),
 L('Instalaciones','Services')+': '+(Object.keys(S.inst).filter(k=>S.inst[k].on).map(k=>nm(INS,k)+(S.inst[k].mv?' ('+L('mover','move')+')':'')).join(', ')||'—'),
 L('Equipos','Fittings')+': '+(ap().join(', ')||'—'),
 L('Encimera','Worktop')+': '+nm(MAT,S.enc.mat)+' '+S.enc.th+' mm · '+nm(SAL,S.enc.sal),
 L('Notas','Notes')+': '+(S.notas.map(n=>n.x).filter(Boolean).join(' | ')||'—'),
 w.length?L('Avisos','Warnings')+': '+w.join(' '):L('Sin avisos','No warnings')].join('\n')}
function summary(){const w=warns(),n=[0,1,2,3,4,5].filter(done).length;
 return '<h4>'+L('Resumen de la medición','Measurement summary')+'</h4><div class="prg"><div class="pb"><i style="width:'+Math.round(n/6*100)+'%"></i></div><small>'+n+' '+L('de 6 apartados completos','of 6 sections complete')+'</small></div>'
 +'<dl class="sm"><dt>'+L('Cocina','Kitchen')+'</dt><dd>'+nm(LAY,S.layout)+' · '+nm(KIND,S.kind)+' · '+L('planta','floor')+' '+S.planta+(S.asc?' · '+L('con ascensor','lift'):' · '+L('sin ascensor','no lift'))+'</dd><dt>'+L('Medidas','Sizes')+'</dt><dd>'+nf(S.A)+' × '+nf(S.B)+' mm · '+L('techo','ceiling')+' '+nf(S.H)+' mm</dd><dt>'+L('Huecos','Openings')+'</dt><dd>'+(S.huecos.length||'—')+'</dd><dt>'+L('Instalaciones','Services')+'</dt><dd>'+Object.values(S.inst).filter(v=>v.on).length+(Object.values(S.inst).some(v=>v.on&&v.mv)?' · '+L('con cambios de sitio','some to move'):'')+'</dd><dt>'+L('Equipos','Fittings')+'</dt><dd>'+ap().length+'</dd><dt>'+L('Encimera','Worktop')+'</dt><dd>'+nm(MAT,S.enc.mat)+' · '+S.enc.th+' mm</dd><dt>'+L('Notas','Notes')+'</dt><dd>'+S.notas.length+(S.notas.some(x=>x.v)?' · '+L('con voz','with voice'):'')+'</dd></dl>'
 +(w.length?'<div class="wn">⚠ '+w.map(esc).join('<br>⚠ ')+'</div>':'<div class="okb">✓ '+L('Sin avisos: las cifras cuadran.','No warnings: the figures add up.')+'</div>')
 +'<button type="button" class="btn sm full" id="svM">'+L('Guardar y avisar al cliente','Save and notify the customer')+'</button><button type="button" class="btn sm full ghost" id="cpM">'+L('Copiar resumen','Copy summary')+'</button>'}

function renderE(){const h=$('#appE');if(!h)return;if(activeRec)activeRec();
 h.innerHTML='<div class="ah"><div><small>'+L('Nueva medición','New measurement')+'</small><b>Laura G. · C. Larios</b></div><i class="av">MA</i></div>'
 +'<div class="stp" id="stp">'+STEPS.map((s,i)=>'<button type="button" class="'+(S.step===i?'on':'')+(done(i)&&i<6?' dn':'')+'" data-s="'+i+'"><b>'+(done(i)&&i<6?'✓':i+1)+'</b>'+L(s[0],s[1])+'</button>').join('')+'</div>'
 +(S.step<4?'<div class="mpl"><svg id="mplan" viewBox="0 0 300 200"></svg></div><div class="wn" id="wn"></div>':'')
 +'<div class="body" id="eb">'+stepEl(S.step)+'</div>'
 +'<div class="nav2"><button type="button" class="btn sm ghost" id="pv"'+(S.step===0?' disabled':'')+'>← '+L('Atrás','Back')+'</button><button type="button" class="btn sm" id="nx"'+(S.step===6?' disabled':'')+'>'+L('Siguiente','Next')+' →</button></div>';
 bindE()}
function refreshPlan(){const p=$('#mplan');if(p)p.innerHTML=plan();const w=$('#wn');if(w){const a=warns();w.innerHTML=a.length?'⚠ '+a.map(esc).join('<br>⚠ '):'';w.style.display=a.length?'':'none'}$$('.lay svg').forEach(s=>{const k=s.dataset.k,o=S.layout;S.layout=k;s.innerHTML='<rect x="30" y="30" width="240" height="140" fill="#fff" stroke="#121212" stroke-width="5"/>'+cabs(k,{s:240/3600,w:240,h:140,x:30,y:30}).map(c=>'<rect x="'+c[0]+'" y="'+c[1]+'" width="'+c[2]+'" height="'+c[3]+'" fill="'+(c[4]?'#e5007e':'#8cc63f')+'" opacity=".85"/>').join('');S.layout=o})}
function bindE(){
 refreshPlan();
 $$('#stp button').forEach(b=>b.onclick=()=>{S.step=+b.dataset.s;save();renderE();const e=$('#stp .on');if(e&&e.scrollIntoView)try{e.parentNode.scrollLeft=e.offsetLeft-20}catch(x){}});
 $('#pv').onclick=()=>{S.step=Math.max(0,S.step-1);save();renderE();$('#appE').scrollTop=0};$('#nx').onclick=()=>{S.step=Math.min(6,S.step+1);save();renderE();$('#appE').scrollTop=0};
 const on=(sel,fn)=>$$(sel).forEach(fn);
 on('[data-lay]',b=>b.onclick=()=>{S.layout=b.dataset.lay;save();renderE()});on('[data-kind]',b=>b.onclick=()=>{S.kind=b.dataset.kind;save();renderE()});on('[data-asc]',b=>b.onclick=()=>{S.asc=+b.dataset.asc;save();renderE()});
 const pl=$('#plt');if(pl)pl.onchange=()=>{S.planta=pl.value;save()};const rt=$('#ret');if(rt)rt.onchange=()=>{S.retirar=rt.checked?1:0;save()};const ob=$('#obr');if(ob)ob.onchange=()=>{S.obra=ob.checked?1:0;save()};
 [['mA','A'],['mB','B'],['mH','H'],['mD','diag'],['mIL','iL'],['mIA','iA'],['mPS','pas'],['mPN','pen']].forEach(p=>{const e=$('#'+p[0]);if(e)e.oninput=()=>{S[p[1]]=e.value===''?(p[1]==='diag'?'':0):+e.value;save();refreshPlan()}});
 const add=$('#hAdd');if(add)add.onclick=()=>{const g=id=>+$('#'+id).value||0;S.huecos.push({t:$('#hT').value,w:$('#hW').value,d:g('hD'),a:g('hA'),h:g('hH'),v:g('hV')});save();renderE()};
 on('[data-del]',b=>b.onclick=()=>{S.huecos.splice(+b.dataset.del,1);save();renderE()});
 on('[data-ion]',c=>c.onchange=()=>{S.inst[c.dataset.ion].on=c.checked?1:0;save();renderE()});on('[data-iw]',c=>c.onchange=()=>{S.inst[c.dataset.iw].w=c.value;save();refreshPlan()});on('[data-id]',c=>c.oninput=()=>{S.inst[c.dataset.id].d=+c.value||0;save();refreshPlan()});on('[data-imv]',c=>c.onchange=()=>{S.inst[c.dataset.imv].mv=c.checked?1:0;save()});
 on('[data-aon]',c=>c.onchange=()=>{S.ap[c.dataset.aon].on=c.checked?1:0;save();const d=c.closest('details');renderE();});on('[data-av]',c=>c.onchange=()=>{S.ap[c.dataset.av].v=c.value;save()});
 const eM=$('#eM');if(eM)eM.onchange=()=>{S.enc.mat=eM.value;save()};on('[data-eth]',b=>b.onclick=()=>{S.enc.th=b.dataset.eth;save();$$('[data-eth]').forEach(x=>x.classList.toggle('on',x===b))});on('[data-esal]',b=>b.onclick=()=>{S.enc.sal=b.dataset.esal;save();$$('[data-esal]').forEach(x=>x.classList.toggle('on',x===b))});
 const eB=$('#eB');if(eB)eB.onchange=()=>{S.enc.barra=eB.checked?1:0;save()};
 [['mAl','altos'],['mCo','col']].forEach(p=>{const e=$('#'+p[0]);if(e)e.onchange=()=>{S.mu[p[1]]=e.checked?1:0;save()}});
 [['mesq','esq'],['mcaj','caj'],['mtir','tir'],['maca','aca']].forEach(p=>on('[data-'+p[0]+']',b=>b.onclick=()=>{S.mu[p[1]]=b.dataset[p[0]];save();$$('[data-'+p[0]+']').forEach(x=>x.classList.toggle('on',x===b))}));
 on('[data-mcol]',b=>b.onclick=()=>{S.mu.color=+b.dataset.mcol;save();$$('[data-mcol]').forEach(x=>x.classList.toggle('on',x===b))});
 const vb=$('#vbox');if(vb)eh=voiceBox(vb,{ph:L('Escribe aquí lo que veas en la casa o pulsa Hablar y dicta: se transcribe solo.','Write what you see on site, or press Speak and dictate: it transcribes itself.'),btn:L('Guardar nota','Save note'),photo:1,rows:4,save:(t,v,p)=>{const d=new Date();S.notas.unshift({x:t,v:v?1:0,p:p.length,h:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')});save();renderE()}});
 on('[data-q]',b=>b.onclick=()=>{const ta=$('#vbox textarea');ta.value=(ta.value?ta.value.trim()+'. ':'')+b.dataset.q;ta.focus()});
 on('[data-ndel]',b=>b.onclick=()=>{S.notas.splice(+b.dataset.ndel,1);save();renderE()});
 const sv=$('#svM');if(sv)sv.onclick=()=>{const w=warns();if(w.length){MCDemo(L('Revisa los avisos','Check the warnings'),L('Hay cifras que parecen raras; corrígelas antes de guardar.','Some figures look odd; fix them before saving.'),w.join('\n'));return}
  MCDemo(L('Medición guardada','Measurement saved'),L('Llega a diseño y a taller a la vez, con las notas y las fotos, y el cliente recibe este aviso:','It reaches design and the workshop at once, with notes and photos, and the customer gets this notice:'),L('Hola Laura 👋 Medición hecha ✅\n'+nm(LAY,S.layout)+' · '+nf(S.A)+' × '+nf(S.B)+' mm · techo '+nf(S.H)+' mm.\nHemos anotado '+S.huecos.length+' huecos y '+Object.values(S.inst).filter(v=>v.on).length+' instalaciones'+(S.notas.length?' y '+S.notas.length+' notas':'')+'.\nMaría te enseña el diseño 3D en cuanto lo tenga.','Hi Laura 👋 Measuring done ✅\n'+nm(LAY,S.layout)+' · '+nf(S.A)+' × '+nf(S.B)+' mm · ceiling '+nf(S.H)+' mm.\nWe recorded '+S.huecos.length+' openings and '+Object.values(S.inst).filter(v=>v.on).length+' services'+(S.notas.length?' and '+S.notas.length+' notes':'')+'.\nMaría will show you the 3D design as soon as it is ready.'))};
 const cp=$('#cpM');if(cp)cp.onclick=()=>{const t=summaryText();const ok=()=>{cp.textContent=L('Copiado ✓','Copied ✓');setTimeout(()=>cp.textContent=L('Copiar resumen','Copy summary'),1800)};try{navigator.clipboard.writeText(t).then(ok,ok)}catch(e){ok()}}}
function MCDemo(a,b,c){const m=$('#modal');$('#mt1').textContent=a;$('#mt2').textContent=b;const p=$('#mpre');if(c){p.hidden=false;p.textContent=c}else p.hidden=true;m.classList.add('open')}

/* ---------- app del cliente ---------- */
const C={tab:0,todo:[1,0,0],tir:1,enc:0,msgs:null,inc:null,conf:0,sent:0};
const TIR=[['Gola','Channel','#d9d4c7'],['Negro mate','Matt black','#1b1b1c'],['Latón','Brass','#b8954f'],['Acero','Steel','#9aa0a6']];
function msgs0(){return [['bot','Hola Laura 👋 Soy el asistente de Mi Cocina. Aquí tienes todo lo de tu cocina y puedes escribirnos cuando quieras.','Hi Laura 👋 I’m the Mi Cocina assistant. Everything about your kitchen is here, and you can write to us any time.','10:02'],['bot','Manuel Antonio ya midió tu cocina. María te enseña el diseño 3D esta semana.','Manuel Antonio has measured your kitchen. María will show you the 3D design this week.','10:03']]}
function renderC(){const h=$('#appC');if(!h)return;if(activeRec)activeRec();if(!C.msgs)C.msgs=msgs0().map(m=>({c:m[0],es:m[1],en:m[2],t:m[3]}));
 const TL=[['d','Medición hecha','Measuring done','10 dic'],['d','Diseño 3D aprobado','3D design approved','12 dic'],['d','Presupuesto y contrato firmados','Quote and contract signed','13 dic'],['n','En fábrica · sale el jueves','In the workshop · leaves Thursday','8 días','8 days'],['','Transporte a tu casa','Delivery to your home','14 dic'],['','Montaje: David y su equipo · 9:00','Fitting: David and his team · 9:00','15 dic'],['','Revisión final y reseña','Final check and review','20 dic']];
 let body='';
 if(C.tab===0)body='<div class="hero"><i></i><div><small>'+L('Tu cocina','Your kitchen')+'</small><b>'+L('Paso 4 de 7 · En fábrica','Step 4 of 7 · In the workshop')+'</b></div></div><div class="prog"><div class="pb"><i style="width:57%"></i></div><small>'+L('Montaje el 15 de diciembre, 9:00','Fitting on 15 December, 9:00')+'</small></div>'
  +'<div class="tl2">'+TL.map((s,i)=>'<div class="'+s[0]+'"><i>'+(s[0]==='d'?'✓':i+1)+'</i><span>'+L(s[1],s[2])+'</span><em>'+(lg()==='en'&&s[4]?s[4]:s[3])+'</em></div>').join('')+'</div>'
  +'<div class="todo"><b>'+L('Lo que tienes que hacer','What you have to do')+'</b>'+[['Elegir los tiradores','Choose the handles'],['Dejar libre el acceso al edificio el día 15','Keep access to the building clear on the 15th'],['Confirmar la hora del montaje','Confirm the fitting time']].map((t,i)=>'<label><input type="checkbox" data-td="'+i+'"'+(C.todo[i]?' checked':'')+'> <span>'+L(t[0],t[1])+'</span></label>').join('')+'</div>'
  +'<div class="crew"><i>D</i><div><b>David · '+L('montador','fitter')+'</b><small>'+L('Llega el 15 a las 9:00 con su equipo','Arrives on the 15th at 9:00 with his team')+'</small></div><a href="tel:+34636982179" aria-label="'+L('Llamar','Call')+'">☎</a></div>';
 if(C.tab===1){const m=S,ni=Object.values(m.inst).filter(v=>v.on).length;
  body='<h5>'+L('Tu medición','Your measurement')+'</h5><div class="mcard"><svg viewBox="0 0 300 200">'+plan(1)+'</svg><div><b>'+nm(LAY,m.layout)+' · '+nf(m.A)+' × '+nf(m.B)+' mm</b><small>'+L('Techo','Ceiling')+' '+nf(m.H)+' mm · '+m.huecos.length+' '+L('huecos','openings')+' · '+ni+' '+L('instalaciones','services')+(m.notas.length?' · '+m.notas.length+' '+L('notas','notes'):'')+'</small><small class="tp">'+L('Lo que anota el equipo en su app aparece aquí.','What the team records in their app shows up here.')+'</small></div></div>'
  +'<h5>'+L('Elige tus tiradores','Choose your handles')+'</h5><div class="sws2">'+TIR.map((t,k)=>'<button type="button" class="'+(C.tir===k?'on':'')+'" data-tir="'+k+'"><i style="background:'+t[2]+'"></i>'+L(t[0],t[1])+'</button>').join('')+'</div>'
  +'<h5>'+L('Color de los muebles','Unit colour')+'</h5><div class="sws">'+COL.map((c,k)=>'<button type="button" class="swc'+(C.enc===k?' on':'')+'" data-cc="'+k+'" style="background:'+c[0]+'" aria-label="'+L(c[1],c[2])+'"></button>').join('')+'</div>'
  +'<h5>'+L('Documentos','Documents')+'</h5><div class="docs"><div><i>3D</i><span>'+L('Diseño 3D','3D design')+'</span></div><div><i>PDF</i><span>'+L('Presupuesto firmado','Signed quote')+'</span></div><div><i>PDF</i><span>'+L('Contrato y garantía','Contract and warranty')+'</span></div></div>'}
 if(C.tab===2)body='<div class="chat" id="chat">'+C.msgs.map(m=>'<div class="msg '+m.c+'">'+(m.es?L(m.es,m.en):esc(m.x))+'<small>'+m.t+'</small></div>').join('')+'</div><div id="cbox"></div>';
 if(C.tab===3)body='<h5>'+L('¿Algo no va bien?','Something wrong?')+'</h5><p class="hint">'+L('Cuéntanoslo con foto o con voz. Postventa te contesta en menos de 24 h laborables.','Tell us with a photo or by voice. After-sales replies within 24 working hours.')+'</p><div class="chs">'+[['Puerta o cajón','Door or drawer'],['Electrodoméstico','Appliance'],['Encimera','Worktop'],['Fuga de agua','Water leak'],['Otro','Other']].map((t,k)=>'<button type="button" class="ch'+(C.inc===k?' on':'')+'" data-inc="'+k+'">'+L(t[0],t[1])+'</button>').join('')+'</div><div id="ibox"></div>'+(C.sent?'<div class="okb">✓ '+L('Aviso enviado. Te contestamos pronto.','Report sent. We will reply soon.')+'</div>':'');
 h.innerHTML='<div class="ah"><div><small>'+L('Hola','Hello')+'</small><b>Laura G.</b></div><i class="av">LG</i></div><div class="body c">'+body+'</div><div class="dock2">'+[['Inicio','Home'],['Mi cocina','My kitchen'],['Mensajes','Messages'],['Postventa','After-sales']].map((t,i)=>'<button type="button" class="'+(C.tab===i?'on':'')+'" data-ct="'+i+'">'+L(t[0],t[1])+'</button>').join('')+'</div>';
 $$('[data-ct]',h).forEach(b=>b.onclick=()=>{C.tab=+b.dataset.ct;renderC()});$$('[data-td]',h).forEach(c=>c.onchange=()=>{C.todo[+c.dataset.td]=c.checked?1:0});
 $$('[data-tir]',h).forEach(b=>b.onclick=()=>{C.tir=+b.dataset.tir;renderC()});$$('[data-cc]',h).forEach(b=>b.onclick=()=>{C.enc=+b.dataset.cc;renderC()});$$('[data-inc]',h).forEach(b=>b.onclick=()=>{C.inc=+b.dataset.inc;C.sent=0;renderC()});
 const cb=$('#cbox');if(cb){voiceBox(cb,{ph:L('Escribe un mensaje o pulsa Hablar…','Write a message or press Speak…'),btn:L('Enviar','Send'),photo:1,rows:2,save:(t,v,p)=>{const d=new Date(),tm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');C.msgs.push({c:'me',x:(v?'🎙 ':'')+(t||'')+(p.length?' 📷×'+p.length:''),t:tm+' ✓✓'});renderC();setTimeout(()=>{C.msgs.push({c:'bot',es:'Recibido ✅ En la versión real te contesta María o el asistente. Todo queda guardado en tu ficha.',en:'Received ✅ In the real version María or the assistant replies. Everything is saved in your file.',t:tm});renderC()},700)}});const ch=$('#chat');if(ch)ch.scrollTop=ch.scrollHeight}
 const ib=$('#ibox');if(ib){voiceBox(ib,{ph:L('Describe qué ha pasado y dónde…','Describe what happened and where…'),btn:L('Enviar aviso','Send report'),photo:1,rows:3,save:()=>{C.sent=1;renderC()}})}}
function render(){renderE();renderC()}
window.APPS={render};
})();
