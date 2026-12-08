import sys,asyncio,os,json
from playwright.async_api import async_playwright
slugs=sys.argv[1:]
OV="""(()=>{const W=document.documentElement.clientWidth;const bad=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+1&&getComputedStyle(e).position!=='fixed'){let p=e.parentElement,cl=false;while(p&&p!==document.body){const s=getComputedStyle(p);if(s.overflowX!=='visible'){cl=true;break}p=p.parentElement}if(!cl&&!e.closest('.revs'))bad.push(e.tagName+'.'+(e.className.baseVal??e.className)+' '+Math.round(r.right))}});return {sw:document.documentElement.scrollWidth,W,bad:bad.slice(0,6)}})()"""
async def one(b,slug,sem,res):
  async with sem:
    url=f"file:///home/claude/previews/{slug}/index.html";out=f"/home/claude/qa/{slug}";os.makedirs(out,exist_ok=True)
    r={}
    for lang in ('es','en'):
      for w in (360,390,430,1440):
        ctx=await b.new_context(viewport={'width':w,'height':900 if w>1000 else 800},locale='es-ES' if lang=='es' else 'en-US',device_scale_factor=1)
        pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
        pg.on('console',lambda m:errs.append('c:'+m.text[:100]) if m.type=='error' else None)
        await pg.goto(url,wait_until='networkidle');await pg.wait_for_timeout(600)
        if lang=='en': await pg.evaluate("document.querySelector('[data-l=en]').click()")
        await pg.evaluate("document.querySelectorAll('.rvl').forEach(e=>e.classList.add('in'))")
        await pg.wait_for_timeout(2500)
        ov=await pg.evaluate(OV)
        if (lang,w) in (('es',390),('en',390),('es',1440),('es',360)):
          await pg.screenshot(path=f"{out}/full_{lang}_{w}.png",full_page=True)
        if (lang,w)==('es',1440):
          await pg.set_viewport_size({'width':1200,'height':630});await pg.evaluate("window.scrollTo(0,0)");await pg.wait_for_timeout(400)
          os.makedirs(f"/home/claude/previews/{slug}/img",exist_ok=True)
          await pg.screenshot(path=f"/tmp/share_{slug}.png")
        r[f'{lang}{w}']=(errs[:3],ov['sw']-ov['W'],ov['bad'])
        await ctx.close()
    res[slug]=r
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();sem=asyncio.Semaphore(4);res={}
    await asyncio.gather(*[one(b,s,sem,res) for s in slugs])
    await b.close()
  for s in slugs:
    probs={k:v for k,v in res[s].items() if v[0] or v[1] or v[2]}
    print(s,'OK' if not probs else json.dumps(probs,ensure_ascii=False)[:600])
asyncio.run(main())
