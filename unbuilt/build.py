#!/usr/bin/env python3
# Builds the three Unbuilt landing variants: ./index.html (A), ./b/index.html, ./c/index.html
import os

MAIL = "info.romeosilva@gmail.com"
SUBJ = "Free%20preview%20of%20our%20project"

LOGOS = {
 # A: "UN" drawn as outline only (not built yet), "BUILT" solid
 "a": '<span class="lg lg-a"><i>UN</i>BUILT</span>',
 # B: plan corner brackets around the wordmark
 "b": '<span class="lg lg-b"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 10V2h8M18 2h8v8M26 18v8h-8M10 26H2v-8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="10" width="8" height="8" fill="currentColor"/></svg>UNBUILT</span>',
 # C: a doorway glyph, then spaced wordmark
 "c": '<span class="lg lg-c"><svg viewBox="0 0 22 28" aria-hidden="true"><path d="M2 27V2h18v25" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 27V10l8-3v20" fill="currentColor"/></svg>U N B U I L T</span>',
}

THEME = {
 "a": dict(bg="#f3f1ea", ink="#16181a", mute="#5d6166", line="rgba(22,24,26,.16)", acc="#16181a", accink="#f3f1ea", card="#e9e6dc", name="Lámina"),
 "b": dict(bg="#0b0e13", ink="#f2f3f5", mute="#9aa1ab", line="rgba(255,255,255,.14)", acc="#f2f3f5", accink="#0b0e13", card="#141922", name="Noche"),
 "c": dict(bg="#e9dfd0", ink="#2a2118", mute="#6d5f50", line="rgba(42,33,24,.18)", acc="#9a5b2e", accink="#fff7ec", card="#dfd2bf", name="Arena"),
}

CSS = """
@font-face{font-family:Archivo;src:url(%(R)sassets/archivo-black.woff2) format('woff2');font-display:swap}
@font-face{font-family:Inter;src:url(%(R)sassets/inter-300.woff2) format('woff2');font-weight:300;font-display:swap}
@font-face{font-family:Inter;src:url(%(R)sassets/inter-400.woff2) format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:Inter;src:url(%(R)sassets/inter-500.woff2) format('woff2');font-weight:500;font-display:swap}
:root{--bg:%(bg)s;--ink:%(ink)s;--mute:%(mute)s;--line:%(line)s;--acc:%(acc)s;--accink:%(accink)s;--card:%(card)s}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font-family:Inter,system-ui,sans-serif;font-weight:300;line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img,video{display:block;max-width:100%%}
.wrap{max-width:1240px;margin:0 auto;padding:0 28px}
.lbl{font-size:11px;letter-spacing:.24em;text-transform:uppercase;font-weight:500}
h1,h2,h3{font-family:Archivo,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.95;letter-spacing:-.01em}
h1{font-size:clamp(34px,7vw,104px)}
h2{font-size:clamp(34px,5vw,72px)}
h3{font-size:clamp(20px,2vw,28px);line-height:1.05}
p.lead{font-size:clamp(17px,1.5vw,21px);max-width:560px;color:var(--mute)}
/* logo */
.lg{display:inline-flex;align-items:center;gap:10px;font-family:Archivo,sans-serif;font-size:20px;letter-spacing:.06em;line-height:1}
.lg svg{height:22px;width:auto}
.lg-a i{font-style:normal;color:transparent;-webkit-text-stroke:1.3px var(--ink)}
.lg-c{font-size:15px;letter-spacing:.12em}
/* nav */
nav{position:fixed;inset:0 0 auto 0;z-index:20;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:color-mix(in srgb,var(--bg) 78%%,transparent);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
nav .links{display:flex;gap:28px;align-items:center}
nav .links a.t{opacity:.75}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:40px;background:var(--acc);color:var(--accink);font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;border:1px solid var(--acc);transition:transform .25s}
.btn:hover{transform:translateY(-2px)}
.btn.ghost{background:transparent;color:var(--ink);border-color:var(--ink)}
nav .btn{padding:10px 16px}
@media(max-width:720px){nav .links a.t{display:none}}
/* hero */
header{padding:120px 0 0}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}
.reel{position:relative;overflow:hidden;border-radius:6px;background:#000}
.reel video{width:100%%;height:100%%;object-fit:cover}
.reel .tag{position:absolute;left:18px;bottom:16px;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.6)}
/* A: stacked, framed film under a huge title */
.hero-a h1{margin:18px 0 26px}
.hero-a .row{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;flex-wrap:wrap;margin-bottom:44px}
.hero-a .reel{aspect-ratio:16/8}
.hero-a .wrap{background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:80px 80px;background-position:28px 0}
/* B: full-bleed film behind the title */
.hero-b{padding:0;position:relative;min-height:100vh;display:flex;align-items:flex-end}
.hero-b .reel{position:absolute;inset:0;border-radius:0}
.hero-b .reel:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(11,14,19,.92) 0,rgba(11,14,19,.25) 55%%,rgba(11,14,19,.55) 100%%)}
.hero-b .wrap{position:relative;z-index:2;padding-bottom:8vh;padding-top:110px;width:100%%}
.hero-b h1{margin:16px 0 22px}
.hero-b p.lead{color:rgba(255,255,255,.8)}
/* C: split */
.hero-c .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center;min-height:calc(100vh - 120px);padding-bottom:60px}
.hero-c h1{font-size:clamp(30px,3.4vw,50px);margin:16px 0 22px}
.hero-c .reel{aspect-ratio:4/5;border-radius:200px 200px 6px 6px}
@media(max-width:860px){.hero-c .wrap{grid-template-columns:1fr}.hero-c .reel{aspect-ratio:16/11;border-radius:6px}}
/* sections */
section{padding:clamp(80px,12vh,150px) 0;border-top:1px solid var(--line)}
header+section{margin-top:clamp(60px,9vh,110px)}
.hero-b+section{margin-top:0;border-top:0}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:50px}
.head p{max-width:420px;color:var(--mute)}
.demo{position:relative;display:block;border-radius:6px;overflow:hidden;aspect-ratio:16/8;background:#000}
.demo img{width:100%%;height:100%%;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}
.demo:hover img{transform:scale(1.04)}
.demo:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.7),rgba(0,0,0,0) 55%%)}
.demo .t{position:absolute;left:30px;right:30px;bottom:28px;z-index:2;color:#fff;display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}
.demo .t h3{font-size:clamp(28px,4vw,56px)}
.demo .go{padding:13px 20px;border:1px solid #fff;border-radius:40px}
.strip{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:8px}
.strip img{aspect-ratio:16/10;object-fit:cover;border-radius:4px;width:100%%}
@media(max-width:720px){.demo{aspect-ratio:4/3}.strip{grid-template-columns:repeat(3,1fr)}.strip img:nth-child(n+4){display:none}}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
.grid3>div{background:var(--bg);padding:34px 30px 40px}
.grid3 .n{color:var(--mute);margin-bottom:70px;display:block}
.grid3 p{color:var(--mute);margin-top:14px;font-size:15px}
@media(max-width:860px){.grid3{grid-template-columns:1fr}.grid3 .n{margin-bottom:26px}}
.note{margin-top:28px;color:var(--mute);max-width:640px}
#contact{text-align:center}
#contact h2{font-size:clamp(40px,7vw,110px)}
#contact p{margin:22px auto 0;color:var(--mute);max-width:520px}
#contact .cta{justify-content:center}
#contact .mail{display:block;margin-top:26px;font-size:15px;color:var(--mute)}
footer{border-top:1px solid var(--line);padding:28px 0;font-size:12px;color:var(--mute)}
footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:center}
.rv{opacity:0;transform:translateY(24px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
"""

REEL = '<div class="reel"><video autoplay muted loop playsinline preload="metadata" poster="%(R)sassets/f0.webp"><source src="%(R)sassets/reel.mp4" type="video/mp4"></video><div class="tag lbl">Villa Monocromo · walkthrough made from plans</div></div>'
H1 = "Walk through it<br>before it&rsquo;s built"
LEAD = "Unbuilt turns your floor plans into a scroll-through website and a walkthrough film of the finished home, so your buyers can step inside months before handover."
CTA = '<div class="cta"><a class="btn" href="%(DEMO)s">Open the live demo</a><a class="btn ghost" href="mailto:%(MAIL)s?subject=%(SUBJ)s">Get a free preview</a></div>'

HERO = {
 "a": '<header class="hero-a"><div class="wrap"><div class="lbl">Off-plan sales · Websites &amp; film from floor plans</div><h1>' + H1 + '</h1><div class="row"><p class="lead">' + LEAD + '</p>' + CTA + '</div>' + REEL + '</div></header>',
 "b": '<header class="hero-b">' + REEL + '<div class="wrap"><div class="lbl">Off-plan sales · Websites &amp; film from floor plans</div><h1>' + H1 + '</h1><p class="lead">' + LEAD + '</p>' + CTA + '</div></header>',
 "c": '<header class="hero-c"><div class="wrap"><div><div class="lbl">Off-plan sales · Websites &amp; film from floor plans</div><h1>' + H1 + '</h1><p class="lead">' + LEAD + '</p>' + CTA + '</div>' + REEL + '</div></header>',
}

BODY = """
<section id="work"><div class="wrap">
  <div class="head rv"><h2>One home,<br>start to finish</h2><p>This residence does not exist. The website and every second of film were produced from a floor plan. Scroll it the way your buyers would.</p></div>
  <a class="demo rv" href="%(DEMO)s"><img src="%(R)sassets/f0.webp" alt="Villa Monocromo, entrance over the water garden"><div class="t"><div><div class="lbl">Live demo</div><h3>Villa Monocromo</h3></div><span class="go lbl">Scroll to walk in →</span></div></a>
  <div class="strip rv"><img src="%(R)sassets/f1.webp" alt="Great room"><img src="%(R)sassets/f2.webp" alt="Terrace"><img src="%(R)sassets/f3.webp" alt="Kitchen and dining"><img src="%(R)sassets/f4.webp" alt="Floating stair"><img src="%(R)sassets/f5.webp" alt="Master suite"></div>
</div></section>

<section id="what"><div class="wrap">
  <div class="head rv"><h2>What you<br>receive</h2><p>Two deliverables per residence, built to be shared with buyers and brokers the same day.</p></div>
  <div class="grid3 rv">
    <div><span class="n lbl">01</span><h3>A website buyers scroll through</h3><p>One continuous walk from the front door to the master suite, driven by the scroll. Works from a link, on desktop and mobile, with your branding and your enquiry button.</p></div>
    <div><span class="n lbl">02</span><h3>A walkthrough film</h3><p>The same journey as a single-take film for your sales gallery, social channels and broker packs.</p></div>
    <div><span class="n lbl">03</span><h3>Room by room, in your words</h3><p>Each space carries the facts a buyer asks for: area, orientation, finishes, views. Followed by the project story: location, plans and availability on request.</p></div>
  </div>
</div></section>

<section id="process"><div class="wrap">
  <div class="head rv"><h2>How it<br>works</h2><p>No meetings, no calls. Everything happens over WhatsApp or email.</p></div>
  <div class="grid3 rv">
    <div><span class="n lbl">Step 1</span><h3>Send a floor plan</h3><p>A brochure PDF is enough. Tell us which residence you want to lead with.</p></div>
    <div><span class="n lbl">Step 2</span><h3>Get a free preview</h3><p>We build a short preview of that residence from your plan, at no cost, so you judge the result on your own project.</p></div>
    <div><span class="n lbl">Step 3</span><h3>Approve the full build</h3><p>If you like it, we produce the complete website and film for the residences you choose.</p></div>
  </div>
</div></section>

<section id="contact"><div class="wrap rv">
  <div class="lbl">Free preview</div>
  <h2 style="margin-top:16px">See your project<br>this way</h2>
  <p>Reply with a floor plan and we will send back a preview of your own residence.</p>
  <div class="cta"><a class="btn" href="mailto:%(MAIL)s?subject=%(SUBJ)s">Email a floor plan</a><a class="btn ghost" href="%(DEMO)s">Open the live demo</a></div>
  <a class="mail" href="mailto:%(MAIL)s">%(MAIL)s</a>
</div></section>
<footer><div class="wrap">%(LOGO)s<span>Unbuilt · Websites and film from floor plans · Dubai</span></div></footer>
<script>
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
</script>
"""

def page(v):
    R = "" if v == "a" else "../"
    DEMO = ("" if v == "a" else "../") + "../monocromo/"
    d = dict(THEME[v], R=R, DEMO=DEMO, MAIL=MAIL, SUBJ=SUBJ, LOGO=LOGOS[v])
    head = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>Unbuilt — Walk through it before it\'s built</title>'
            '<meta name="description" content="Unbuilt turns floor plans into scroll-through websites and walkthrough films for off-plan developers.">'
            '<meta property="og:title" content="Unbuilt — Walk through it before it\'s built"><meta property="og:image" content="https://romeosilva.github.io/previews/unbuilt/assets/f0.webp">'
            '<style>' + CSS % d + '</style></head><body>')
    nav = ('<nav><div class="wrap"><a href="#">' + LOGOS[v] + '</a><div class="links lbl"><a class="t" href="#work">Demo</a><a class="t" href="#what">What you get</a><a class="t" href="#process">Process</a>'
           '<a class="btn" href="#contact">Free preview</a></div></div></nav>')
    return head + nav + (HERO[v] % d) + (BODY % d) + '</body></html>'

here = os.path.dirname(os.path.abspath(__file__))
for v in "abc":
    out = os.path.join(here, "index.html") if v == "a" else os.path.join(here, v, "index.html")
    open(out, "w").write(page(v))
    print("wrote", out)
