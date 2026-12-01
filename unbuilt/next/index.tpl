<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Unbuilt — Walk through it before it's built</title>
<meta name="description" content="Unbuilt turns floor plans into scroll-through websites and walkthrough films for off-plan developers.">
<link rel="preload" as="image" href="WALKDIR/seq.webp">
<style>
@font-face{font-family:Archivo;src:url(../assets/archivo-black.woff2) format('woff2');font-display:swap}
@font-face{font-family:Inter;src:url(../assets/inter-300.woff2) format('woff2');font-weight:300;font-display:swap}
@font-face{font-family:Inter;src:url(../assets/inter-400.woff2) format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:Inter;src:url(../assets/inter-500.woff2) format('woff2');font-weight:500;font-display:swap}
:root{--bg:#0a0c10;--bg2:#10141b;--ink:#f3f1ec;--mute:#9aa0aa;--line:rgba(255,255,255,.13);--acc:#d2a86a;--paper:#efe9dd;--pink:#16181a}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:Inter,system-ui,sans-serif;font-weight:300;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}img,video,canvas{display:block}
.wrap{max-width:1280px;margin:0 auto;padding:0 28px}
.lbl{font-size:11px;letter-spacing:.24em;text-transform:uppercase;font-weight:500}
.acc{color:var(--acc)}
h1,h2,h3{font-family:Archivo,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.94;letter-spacing:-.01em}
h2{font-size:clamp(36px,6vw,96px)}h3{font-size:clamp(20px,2.2vw,32px);line-height:1.02}
.btn{display:inline-flex;align-items:center;gap:10px;padding:15px 24px;border-radius:40px;background:var(--ink);color:var(--bg);font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;border:1px solid var(--ink);transition:transform .3s cubic-bezier(.2,.8,.2,1),background .3s,color .3s;will-change:transform}
.btn.ghost{background:transparent;color:var(--ink);border-color:rgba(255,255,255,.5)}
.btn:hover{background:var(--acc);border-color:var(--acc);color:#111}
/* logo */
.lg{display:inline-flex;align-items:center;gap:10px;font-family:Archivo;font-size:19px;letter-spacing:.06em}
.lg svg{height:22px}
nav{position:fixed;inset:0 0 auto 0;z-index:50;transition:background .4s,backdrop-filter .4s}
nav.solid{background:rgba(10,12,16,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:66px}
nav .links{display:flex;gap:28px;align-items:center}nav .links a.t{opacity:.75}nav .btn{padding:10px 16px}
@media(max-width:760px){nav .links a.t{display:none}}
/* ===== journey ===== */
#journey{height:720vh;position:relative}
#stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:#000}
#stage canvas,#stage video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#stage .shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.72) 0,rgba(0,0,0,0) 42%),linear-gradient(180deg,rgba(0,0,0,.45) 0,rgba(0,0,0,0) 20%)}
#intro{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 0 11vh;background:linear-gradient(0deg,rgba(10,12,16,.9),rgba(10,12,16,.25) 60%,rgba(10,12,16,.5))}
#intro h1{font-size:clamp(34px,7.2vw,116px);margin:16px 0 22px}
#intro h1 span{display:block;overflow:hidden}#intro h1 i{display:block;font-style:normal;transform:translateY(105%);animation:up 1.1s cubic-bezier(.2,.8,.2,1) forwards}
#intro h1 span:nth-child(2) i{animation-delay:.12s}
@keyframes up{to{transform:none}}
#intro p{max-width:540px;font-size:clamp(16px,1.4vw,20px);color:rgba(255,255,255,.82)}
#intro .hint{position:absolute;right:28px;bottom:11vh;display:flex;align-items:center;gap:12px}
#intro .hint b{width:1px;height:54px;background:rgba(255,255,255,.3);position:relative;overflow:hidden}
#intro .hint b:after{content:"";position:absolute;left:0;top:-40%;width:100%;height:40%;background:#fff;animation:drop 1.8s infinite}
@keyframes drop{to{top:110%}}
#room{position:absolute;left:0;right:0;bottom:9vh;opacity:0}
#room .in{transition:opacity .35s,transform .35s}#room.swap .in{opacity:0;transform:translateY(14px)}
#room .no{color:var(--acc)}#room h2{font-size:clamp(34px,6vw,92px);margin:10px 0 12px}#room p{max-width:440px;color:rgba(255,255,255,.85)}
#facts{position:absolute;right:28px;bottom:9vh;text-align:right;opacity:0}
#facts div{font-family:Archivo;font-size:clamp(18px,1.8vw,26px)}#facts span{display:block;margin-bottom:10px;color:rgba(255,255,255,.6)}
@media(max-width:760px){#facts{display:none}}
#rail{position:absolute;left:28px;right:28px;bottom:4.5vh;height:1px;background:rgba(255,255,255,.25);opacity:0}
#rail b{position:absolute;left:0;top:0;height:1px;background:#fff;width:0}
#rail i{position:absolute;top:-3px;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.4);margin-left:-3px;cursor:pointer}#rail i.on{background:#fff}
/* ===== statement ===== */
section{position:relative}
#say{padding:22vh 0 16vh}
#say p{font-family:Archivo;text-transform:uppercase;font-size:clamp(28px,4.6vw,74px);line-height:1.02;max-width:1150px}
#say p span{color:rgba(255,255,255,.16);transition:color .5s}#say p span.on{color:var(--ink)}#say p span.on.a{color:var(--acc)}
/* ===== plan to place ===== */
#p2p{padding:4vh 0 16vh}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:44px}
.head p{max-width:400px;color:var(--mute)}
.cmp{position:relative;aspect-ratio:16/8.4;border-radius:8px;overflow:hidden;cursor:ew-resize;user-select:none;touch-action:pan-y;background:#000}
.cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.cmp .plan{position:absolute;inset:0;background:var(--paper);clip-path:inset(0 calc(100% - var(--x,50%)) 0 0)}
.cmp .plan svg{position:absolute;inset:0;width:100%;height:100%}
.cmp .bar{position:absolute;top:0;bottom:0;left:var(--x,50%);width:1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.cmp .bar:after{content:"‹ ›";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;font-size:18px;letter-spacing:4px;font-weight:500}
.cmp .tag{position:absolute;bottom:18px;padding:8px 12px;border-radius:30px;background:rgba(0,0,0,.55);backdrop-filter:blur(6px)}
.cmp .tag.l{left:18px;background:rgba(22,24,26,.85)}.cmp .tag.r{right:18px}
@media(max-width:760px){.cmp{aspect-ratio:4/3.4}}
/* ===== numbers ===== */
#nums{padding:0 0 16vh}
.ng{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
.ng div{padding:34px 26px 38px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);position:relative;overflow:hidden}
.ng div:before{content:"";position:absolute;inset:auto 0 0 0;height:0;background:var(--acc);transition:height .5s cubic-bezier(.2,.8,.2,1);z-index:0}
.ng div:hover:before{height:100%}.ng div>*{position:relative;z-index:1;transition:color .4s}.ng div:hover>*{color:#111}
.ng b{font-family:Archivo;font-weight:400;font-size:clamp(46px,6.4vw,104px);line-height:.9;display:block}
.ng span{display:block;margin-top:16px;color:var(--mute);font-size:14px;max-width:230px}
@media(max-width:860px){.ng{grid-template-columns:repeat(2,1fr)}}
/* ===== method: slanted sheets travelling sideways ===== */
#method{height:420vh;background:var(--paper);color:var(--pink)}
#mstage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
#mhead{position:absolute;left:0;right:0;top:92px}
#mhead .wrap{display:flex;justify-content:space-between;align-items:baseline}
#track{display:flex;gap:0;will-change:transform;padding-left:28px;align-items:stretch}
.sheet{flex:0 0 min(78vw,860px);height:62vh;margin-right:-6vw;transform:skewX(-9deg);overflow:hidden;position:relative;background:#111;border-left:10px solid var(--paper)}
.sheet .inn{position:absolute;inset:0 -12%;transform:skewX(9deg)}
.sheet img{width:100%;height:100%;object-fit:cover;filter:saturate(.9)}
.sheet .inn:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.82),rgba(0,0,0,.05) 60%)}
.sheet .tx{position:absolute;left:19%;right:22%;bottom:34px;color:#fff;z-index:2;transform:skewX(9deg);transform-origin:bottom left}
.sheet .tx h3{font-size:clamp(26px,3.4vw,54px);margin:10px 0 12px}.sheet .tx p{max-width:430px;color:rgba(255,255,255,.85);font-size:15px}
.sheet.pl{background:var(--pink)}.sheet.pl .inn:after{display:none}.sheet.pl svg{position:absolute;inset:8% 16% 30%;width:68%;height:62%}
#mprog{position:absolute;left:0;right:0;bottom:38px}#mprog .wrap{display:flex;gap:22px;flex-wrap:wrap}
#mprog span{opacity:.35;transition:opacity .3s}#mprog span.on{opacity:1}
@media(max-width:760px){.sheet{flex-basis:88vw;height:58vh}.sheet .tx{left:17%;right:17%}#mprog{display:none}}
/* ===== explore ===== */
#explore{padding:18vh 0 16vh;background:var(--bg2)}
.ex{display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:stretch}
.ex .pv{position:relative;border-radius:8px;overflow:hidden;min-height:440px;background:#000}
.ex .pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s}.ex .pv img.on{opacity:1}
.ex .pv:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,0) 55%)}
.ex .pv .cap{position:absolute;left:26px;right:26px;bottom:24px;z-index:2}
.ex .pv .cap h3{margin:8px 0 10px}.ex .pv .cap dl{display:flex;gap:26px;flex-wrap:wrap;font-size:13px;color:rgba(255,255,255,.85)}
.ex .pv .cap dt{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.ex .pn{border:1px solid var(--line);border-radius:8px;padding:22px;display:flex;flex-direction:column;background:var(--bg)}
.ex .pn svg{width:100%;flex:1}
.ex .pn .rm{fill:rgba(255,255,255,.03);stroke:rgba(255,255,255,.55);stroke-width:1.4;cursor:pointer;transition:fill .3s}
.ex .pn .rm:hover{fill:rgba(210,168,106,.25)}.ex .pn .rm.on{fill:var(--acc)}
.ex .pn text{fill:rgba(255,255,255,.7);font-size:9px;letter-spacing:.14em;text-transform:uppercase;pointer-events:none;font-family:Inter}
.ex .pn .rm.on+text{fill:#111}
.ex .pn .dot{fill:#fff;pointer-events:none}.ex .pn .pulse{fill:none;stroke:#fff;pointer-events:none;animation:pu 2s infinite;transform-box:fill-box;transform-origin:center}
@keyframes pu{from{transform:scale(1);opacity:.9}to{transform:scale(3.4);opacity:0}}
.ex .pn .foot{display:flex;justify-content:space-between;color:var(--mute);margin-top:12px}
@media(max-width:900px){.ex{grid-template-columns:1fr}.ex .pv{min-height:300px}}
/* ===== process ===== */
#process{padding:18vh 0 14vh}
.steps{border-top:1px solid var(--line)}
.step{display:grid;grid-template-columns:120px 1fr 1.1fr;gap:30px;padding:34px 0;border-bottom:1px solid var(--line);align-items:baseline;transition:padding .4s,background .4s}
.step:hover{padding-left:18px;background:rgba(255,255,255,.03)}
.step p{color:var(--mute)}
@media(max-width:760px){.step{grid-template-columns:1fr;gap:8px}}
.mq{overflow:hidden;border-bottom:1px solid var(--line);border-top:1px solid var(--line);padding:22px 0;margin-top:12vh}
.mq div{display:inline-flex;gap:46px;white-space:nowrap;font-family:Archivo;text-transform:uppercase;font-size:clamp(22px,3vw,44px);animation:mq 38s linear infinite;color:rgba(255,255,255,.28)}
.mq div b{font-weight:400;color:var(--acc)}
@keyframes mq{to{transform:translateX(-50%)}}
/* ===== contact ===== */
#contact{min-height:100vh;display:flex;align-items:center;text-align:center;overflow:hidden}
#contact img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.38}
#contact:after{content:"";position:absolute;inset:0;background:radial-gradient(60% 60% at var(--mx,50%) var(--my,45%),rgba(10,12,16,.15),rgba(10,12,16,.94))}
#contact .wrap{position:relative;z-index:2;width:100%}
#contact h2{font-size:clamp(44px,9vw,150px);margin:16px 0 22px}
#contact p{max-width:520px;margin:0 auto;color:rgba(255,255,255,.82)}
#contact .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:34px}
#contact .mail{display:inline-block;margin-top:26px;color:rgba(255,255,255,.7);border-bottom:1px solid rgba(255,255,255,.3)}
footer{border-top:1px solid var(--line);padding:26px 0;font-size:12px;color:var(--mute)}footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:center}
.rv{opacity:0;transform:translateY(26px);transition:opacity 1s,transform 1s cubic-bezier(.2,.8,.2,1)}.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none}#intro h1 i{animation:none;transform:none}.mq div{animation:none}}
</style></head><body>
<nav id="nav"><div class="wrap"><a href="#top" class="lg"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 10V2h8M18 2h8v8M26 18v8h-8M10 26H2v-8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="10" width="8" height="8" fill="currentColor"/></svg>UNBUILT</a>
<div class="links lbl"><a class="t" href="#p2p">Plan to place</a><a class="t" href="#method">Method</a><a class="t" href="#explore">Explore</a><a class="t" href="#process">Process</a><a class="btn" href="#contact">Free preview</a></div></div></nav>

<section id="journey"><div id="top"></div>
  <div id="stage">
    <canvas id="seq" width="384" height="216"></canvas>
    <video id="v1" muted playsinline preload="auto"></video><video id="v2" muted playsinline preload="auto"></video>
    <div class="shade"></div>
    <div id="intro"><div class="wrap">
      <div class="lbl acc">Websites &amp; film from floor plans · for off-plan developers</div>
      <h1><span><i>Walk through it</i></span><span><i>before it&rsquo;s built</i></span></h1>
      <p>This home does not exist yet. Scroll, and walk in anyway.</p>
      <div class="hint lbl"><b></b>Scroll</div>
    </div></div>
    <div id="room"><div class="wrap"><div class="in"><div class="no lbl">01</div><h2></h2><p></p></div></div></div>
    <div id="facts"><span class="lbl">Area</span><div id="fa"></div><span class="lbl" style="margin-top:14px">Faces</span><div id="fo"></div></div>
    <div id="rail"><b></b></div>
  </div>
</section>

<section id="say"><div class="wrap"><p id="sayp">A buyer cannot fall for a floor plan. So we take yours and build the part they are missing: |the walk from the front door to the bedroom window,| months before anyone pours concrete.</p></div></section>

<section id="p2p"><div class="wrap">
  <div class="head rv"><h2>From plan<br><span class="acc">to place</span></h2><p>Drag the line. On the left, what you send us. On the right, what your buyers see.</p></div>
  <div class="cmp rv" id="cmp"><img src="P2PIMG" alt="Finished interior"><div class="plan">PLANSVG</div><div class="bar"></div><span class="tag l lbl">Your floor plan</span><span class="tag r lbl">Their first visit</span></div>
</div></section>

<section id="nums"><div class="wrap"><div class="ng rv">
  <div><b data-n="1">0</b><span>floor plan is all we need to start. A brochure PDF is enough.</span></div>
  <div><b data-n="0">0</b><span>cuts. The whole home is one continuous take, the way a visit feels.</span></div>
  <div><b data-n="NROOMS">0</b><span>spaces in this walk, each with the facts a buyer asks for.</span></div>
  <div><b>Free</b><span>is what the first preview of your own residence costs.</span></div>
</div></div></section>

<section id="method"><div id="mstage">
  <div id="mhead"><div class="wrap"><div class="lbl">How a plan becomes a place</div><div class="lbl" id="mcount">01 / 05</div></div></div>
  <div id="track">
    <div class="sheet pl"><div class="inn">PLANSVG2</div><div class="tx"><div class="lbl acc">01 · Reading</div><h3>We read the plan</h3><p>Walls, openings, areas and levels are taken from your drawing, so the home we build has your proportions and not a generic one.</p></div></div>
    <div class="sheet"><div class="inn"><img src="M2" alt=""></div><div class="tx"><div class="lbl acc">02 · Volume</div><h3>The house in 3D</h3><p>The plan is raised into a full model. Every later image comes from it, which is why a sofa stays where it was two rooms ago.</p></div></div>
    <div class="sheet"><div class="inn"><img src="M3" alt=""></div><div class="tx"><div class="lbl acc">03 · Atmosphere</div><h3>Light and materials</h3><p>Finishes, furniture and daylight follow your brochure and your market. Tell us the buyer, we set the mood.</p></div></div>
    <div class="sheet"><div class="inn"><img src="M4" alt=""></div><div class="tx"><div class="lbl acc">04 · Film</div><h3>One single take</h3><p>The camera enters once and never cuts, pausing where a visitor would: the view, the kitchen, the bedroom window.</p></div></div>
    <div class="sheet"><div class="inn"><img src="M5" alt=""></div><div class="tx"><div class="lbl acc">05 · Website</div><h3>A link buyers scroll</h3><p>The film is tied to the scroll and wrapped in your brand, your room data and your enquiry button. Ready to send to brokers.</p></div></div>
    <div style="flex:0 0 22vw"></div>
  </div>
  <div id="mprog"><div class="wrap lbl"><span>Reading</span><span>Volume</span><span>Atmosphere</span><span>Film</span><span>Website</span></div></div>
</div></section>

<section id="explore"><div class="wrap">
  <div class="head rv"><h2>Every room<br><span class="acc">answers back</span></h2><p>Tap a room on the plan. This is how your buyers explore a residence on the websites we build.</p></div>
  <div class="ex rv">
    <div class="pv" id="pv"><div class="cap"><div class="lbl acc" id="pvn"></div><h3 id="pvt"></h3><dl id="pvd"></dl></div></div>
    <div class="pn">EXSVG<div class="foot lbl"><span>RESNAME</span><span>Tap a room</span></div></div>
  </div>
</div></section>

<section id="process"><div class="wrap">
  <div class="head rv"><h2>Three steps.<br><span class="acc">No meetings.</span></h2><p>Everything happens over WhatsApp or email, at your pace.</p></div>
  <div class="steps rv">
    <div class="step"><span class="lbl acc">Step 01</span><h3>Send a floor plan</h3><p>Any residence you are selling off-plan. A brochure PDF or a screenshot is enough.</p></div>
    <div class="step"><span class="lbl acc">Step 02</span><h3>Receive a free preview</h3><p>A short walk through that residence, built from your plan, so you judge the result on your own project.</p></div>
    <div class="step"><span class="lbl acc">Step 03</span><h3>Approve the full build</h3><p>If you like it, we produce the complete website and film for the residences you choose.</p></div>
  </div>
</div>
<div class="mq"><div><span>Villas</span><b>◆</b><span>Apartments</span><b>◆</b><span>Penthouses</span><b>◆</b><span>Townhouses</span><b>◆</b><span>Towers</span><b>◆</b><span>Sales galleries</span><b>◆</b><span>Broker packs</span><b>◆</b><span>Villas</span><b>◆</b><span>Apartments</span><b>◆</b><span>Penthouses</span><b>◆</b><span>Townhouses</span><b>◆</b><span>Towers</span><b>◆</b><span>Sales galleries</span><b>◆</b><span>Broker packs</span><b>◆</b></div></div>
</section>

<section id="contact"><img src="ENDIMG" alt=""><div class="wrap rv">
  <div class="lbl acc">Free preview</div>
  <h2>Your project,<br>walked through</h2>
  <p>Send one floor plan. We send back a preview of your own residence.</p>
  <div class="cta"><a class="btn mag" href="mailto:info.romeosilva@gmail.com?subject=Free%20preview%20of%20our%20project">Email a floor plan</a><a class="btn ghost mag" href="#top">Walk through again</a></div>
  <a class="mail" href="mailto:info.romeosilva@gmail.com">info.romeosilva@gmail.com</a>
</div></section>
<footer><div class="wrap"><span class="lg" style="font-size:15px">UNBUILT</span><span>Websites and film from floor plans · Dubai</span></div></footer>

<script>
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const touch=matchMedia('(hover:none)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=DATAJSON;
// ---------- reveal ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
// ---------- the walk ----------
const v1=$('#v1'),v2=$('#v2'),seq=$('#seq'),sctx=seq.getContext('2d'),sprite=new Image();
let seqReady=false,lastCell=-1,ready=false,N=0,dur=D.dur;const fps=24,SN=D.sn,SC=12;
sprite.onload=()=>{seqReady=true;lastCell=-1};sprite.src=D.dir+'seq.webp';
function drawSeq(f){if(!seqReady)return;const i=Math.round(f*(SN-1));if(i===lastCell)return;lastCell=i;sctx.drawImage(sprite,(i%SC)*384,Math.floor(i/SC)*216,384,216,0,0,384,216)}
if(!touch){const x=new XMLHttpRequest();x.open('GET',D.dir+'walk.mp4');x.responseType='blob';
  x.onload=()=>{const u=URL.createObjectURL(x.response);v1.src=u;v2.src=u;v1.addEventListener('loadedmetadata',()=>{dur=v1.duration;N=Math.round(dur*fps);ready=true},{once:true})};x.send()}
const rail=$('#rail'),railB=rail.querySelector('b'),roomEl=$('#room'),facts=$('#facts');
D.rooms.forEach(r=>{const d=document.createElement('i');d.style.left=(r.t/D.dur*100)+'%';d.onclick=()=>jump(r.t/D.dur);rail.appendChild(d)});
const dots=[...rail.querySelectorAll('i')];let curRoom=-1;
function setRoom(i){const r=D.rooms[i];roomEl.classList.add('swap');setTimeout(()=>{roomEl.querySelector('.no').textContent=String(i+1).padStart(2,'0')+' / '+String(D.rooms.length).padStart(2,'0');roomEl.querySelector('h2').textContent=r.n;roomEl.querySelector('p').textContent=r.d;$('#fa').textContent=r.a;$('#fo').textContent=r.o;roomEl.classList.remove('swap')},320)}
const journey=$('#journey');let cur=0,fa=-1,fb=-1;const I0=.1;
function jump(f){const top=journey.offsetTop,span=journey.offsetHeight-innerHeight;scrollTo({top:top+span*(I0+f*(1-I0)),behavior:'smooth'})}
// ---------- statement words ----------
const sp=$('#sayp');{const parts=sp.textContent.split('|');sp.innerHTML=parts.map((p,i)=>p.trim().split(/\s+/).map(w=>'<span'+(i===1?' class="a"':'')+'>'+w+'</span>').join(' ')).join(' ')}
const words=[...sp.querySelectorAll('span')];
// ---------- compare ----------
const cmp=$('#cmp');let cx=.5,ctouched=false;
function setX(e){const r=cmp.getBoundingClientRect();cx=Math.min(.97,Math.max(.03,((e.touches?e.touches[0].clientX:e.clientX)-r.left)/r.width));cmp.style.setProperty('--x',(cx*100)+'%');ctouched=true}
cmp.addEventListener('mousemove',setX);cmp.addEventListener('touchmove',setX,{passive:true});cmp.addEventListener('touchstart',setX,{passive:true});
// ---------- numbers ----------
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;nio.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||'';const t0=performance.now();(function tick(t){const k=Math.min(1,(t-t0)/1100),v=Math.round(n*(1-Math.pow(1-k,3)));el.textContent=v+s;if(k<1)requestAnimationFrame(tick)})(t0)}),{threshold:.6});
$$('.ng b[data-n]').forEach(b=>nio.observe(b));
// ---------- explorer ----------
const pv=$('#pv');D.ex.forEach((r,i)=>{const im=new Image();im.src=r.img;im.alt=r.n;im.loading='lazy';pv.insertBefore(im,pv.firstChild)});
const pimgs=()=>[...pv.querySelectorAll('img')].reverse();
function pick(i){const r=D.ex[i];pimgs().forEach((im,k)=>im.classList.toggle('on',k===i));$$('.rm').forEach((el,k)=>el.classList.toggle('on',k===i));$('#pvn').textContent=String(i+1).padStart(2,'0')+' · '+r.k;$('#pvt').textContent=r.n;$('#pvd').innerHTML=r.f.map(f=>'<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>').join('')}
$$('.rm').forEach((el,i)=>{el.addEventListener('click',()=>pick(i));el.addEventListener('mouseenter',()=>pick(i))});pick(0);
// ---------- magnetic buttons + contact light ----------
if(!touch){$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')});
  const ct=$('#contact');ct.addEventListener('mousemove',e=>{const r=ct.getBoundingClientRect();ct.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');ct.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')})}
// ---------- frame loop ----------
const nav=$('#nav'),intro=$('#intro'),method=$('#method'),track=$('#track'),mprog=$$('#mprog span'),mcount=$('#mcount');
function frame(){
  const vh=innerHeight,r=journey.getBoundingClientRect(),span=journey.offsetHeight-vh;
  const tgt=Math.min(1,Math.max(0,-r.top/span));cur+=(tgt-cur)*(reduce?1:.1);
  const k=Math.min(1,cur/I0);intro.style.opacity=1-k;intro.style.transform='translateY('+(-k*40)+'px)';intro.style.pointerEvents=k>.5?'none':'';
  const ui=Math.min(1,Math.max(0,(cur-I0*.7)/(I0*.5)));roomEl.style.opacity=facts.style.opacity=rail.style.opacity=ui;
  const f=Math.min(1,Math.max(0,(cur-I0)/(1-I0)));railB.style.width=(f*100)+'%';
  const t=f*D.dur;let ri=0;D.rooms.forEach((rr,i)=>{if(t>=rr.t-.01)ri=i});
  if(ri!==curRoom){curRoom=ri;setRoom(ri);dots.forEach((d,i)=>d.classList.toggle('on',i<=ri))}
  if(r.bottom>0){
    if(!ready||touch)drawSeq(f);
    if(ready){const fr=f*(N-1),fl=Math.floor(fr),kk=fr-fl,ib=Math.min(N-1,fl+1);
      if(fa!==fl&&!v1.seeking){v1.currentTime=(fl+.5)/fps;fa=fl}
      if(fb!==ib&&!v2.seeking){v2.currentTime=(ib+.5)/fps;fb=ib}
      v2.style.opacity=(fa===fl&&fb===ib&&!v1.seeking&&!v2.seeking)?kk.toFixed(3):0}
  }
  nav.classList.toggle('solid',r.bottom<vh*.5);
  // statement
  const sr=sp.getBoundingClientRect(),sk=Math.min(1,Math.max(0,(vh*.85-sr.top)/(vh*.55+sr.height)));const on=Math.round(sk*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<on));
  // compare: gentle sweep until the visitor takes over
  if(!ctouched){const cr=cmp.getBoundingClientRect();if(cr.top<vh&&cr.bottom>0){const p=Math.min(1,Math.max(0,(vh-cr.top)/(vh+cr.height)));cmp.style.setProperty('--x',(78-p*56)+'%')}}
  // method
  const mr=method.getBoundingClientRect(),ms=method.offsetHeight-vh,mp=Math.min(1,Math.max(0,-mr.top/ms));
  track.style.transform='translate3d('+(-mp*(track.scrollWidth-innerWidth))+'px,0,0)';
  const mi=Math.min(4,Math.floor(mp*5));mprog.forEach((s,i)=>s.classList.toggle('on',i===mi));mcount.textContent='0'+(mi+1)+' / 05';
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
</script></body></html>
