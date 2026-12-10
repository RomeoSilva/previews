import re,subprocess,json,os,html
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin
L=[l.strip().split('|') for l in open('cand2.txt') if l.strip()]
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'
def get(u,o=None,t=15):
    a=['curl','-sL','-m',str(t),'-A',UA,'-H','Accept-Language: es-ES']
    if o: a+=['-o',o,'-w','%{http_code}']
    r=subprocess.run(a+[u],capture_output=True)
    return r.stdout if not o else r.stdout.decode()
def job(i):
    city,sec,name,rt,rv,ph,web=L[i]
    base='https://'+web if not web.startswith('http') else web
    try: h=get(base).decode('utf-8','ignore')
    except Exception: h=''
    cands=[]
    for m in re.findall(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)',h): cands.append(m)
    for m in re.findall(r'<img[^>]+(?:src|data-src|data-lazy-src)=["\']([^"\']+\.(?:jpe?g|webp|png))',h,re.I): cands.append(m)
    for m in re.findall(r'url\(["\']?([^"\')]+\.(?:jpe?g|webp))',h,re.I): cands.append(m)
    seen=[];out=[]
    for c in cands:
        c=urljoin(base,html.unescape(c))
        if c in seen or re.search(r'logo|icon|favicon|sprite|avatar|flag|payment|whatsapp',c,re.I): continue
        seen.append(c)
    got=0
    for j,c in enumerate(seen[:14]):
        o=f'ph/{i}_{j}.img'
        code=get(c,o,12)
        if code=='200' and os.path.exists(o) and os.path.getsize(o)>25000: got+=1
        elif os.path.exists(o): os.remove(o)
        if got>=4: break
    wa=re.findall(r'(?:wa\.me/|api\.whatsapp\.com/send\?phone=|whatsapp\.com/send/\?phone=)\+?(\d{9,13})',h)
    return i,len(h),got,(wa[0] if wa else '')
res=list(ThreadPoolExecutor(12).map(job,range(len(L))))
json.dump(res,open('fetch.json','w'))
print(sum(1 for r in res if r[2]>0),'con fotos de',len(res)); print(sum(1 for r in res if r[3]),'con WhatsApp en web')
