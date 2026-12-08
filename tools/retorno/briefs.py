import sys,urllib.parse,json
sys.path.insert(0,'/home/claude/ret')
from clients import CLIENTS
from sectors import SECT,HC
from msgs import M
def ret(c):
    cv=dict(SECT[c['sector']]['calc']);cv.update(c.get('calc',{}))
    A=cv['leads']*cv['lost']/100*cv['rec']/100*cv['conv']/100*cv['val']
    B=cv['appts']*cv['ns']/100*cv['nsr']/100*cv['aval']
    C=c['hire']['cost']*c['hire'].get('pct',50)/100 if c.get('hire') else cv['hrs']*HC
    return round(A),round(B),round(C),cv['cuota'],round((A+B+C-cv['cuota'])*12)
def phone(c):
    import re
    return re.sub(r'\D','',c['wa'])
WA={'atelier-dental':'+34 952 19 25 04','centro-ubud':'+34 602 54 41 43','ecobaby':'+34 640 97 77 16','fomo-bar':'+34 615 11 31 75','clinica-queipo':'+34 619 96 89 58',
'mariana-arocha':'+34 651 36 21 81','castilla-bersabe':'+34 951 57 67 46','dentalaser':'+34 620 65 45 79','fuengdental':'+34 600 88 88 45','arques-clinic':'+34 662 40 84 08',
'clinicas-love':'+34 682 48 30 03','clinica-metica':'+34 722 35 70 00','incorpore':'+34 640 71 51 66','clinic-new-aesthetic':'+34 680 42 61 43','med-marbella':'+34 636 32 48 35',
'clinica-dr-campos':'+34 952 82 18 11','nexus-fisio':'+34 601 00 61 40','sintesis-center':'+34 640 71 68 30','fisuma':'+34 689 11 42 53','interfisio':'+34 625 42 20 82',
'union-salud':'+34 666 24 76 19','tore':'+34 606 60 00 04','best-dental':'+34 695 62 83 38','lola-escalante':'+34 633 58 71 93','vet-banos-carmen':'+34 648 58 63 12',
'vet-velazquez':'+34 645 12 69 69','blue-parrot':'+34 647 93 36 22','laura-moral':'+34 680 88 83 35','vamos-academy':'+34 600 68 13 02','fitness-lab':'+34 682 59 21 12'}
PRIO={'atelier-dental':1,'centro-ubud':1,'ecobaby':1,'fomo-bar':1,'vamos-academy':3,'fitness-lab':3}
def m2(c,a):
    url=f"https://propuestas.nokoko.es/{c['slug']}/?v=1"
    t=(f"Soy Romeo, de Málaga. Sé que es raro escribiros así. Normalmente otras empresas os venden una web; yo he preferido enseñaros cuánto tiempo y dinero podéis ahorrar. "
       f"He preparado un boceto para {c['short']}: un asistente que {a}, y una calculadora con vuestros datos: {url} "
       f"Antes de decidir nada, os invito a mirarlo con calma: creo que tenéis mucho potencial y por eso he invertido mi tiempo en este boceto. "
       f"También hacemos automatizaciones a medida, webs y más en nokoko.es, sin compromiso. Si no os interesa, decídmelo y no os vuelvo a escribir.")
    return t,url
out=[]
for c in CLIENTS:
    s=c['slug'];c['wa']=WA[s];A,B,C,q,y=ret(c);a,b,cc,job=M[s];t2,url=m2(c,job)
    words=len(t2.split())
    num=phone(c)
    def link(m1): return 'https://wa.me/'+num+'?text='+urllib.parse.quote(m1)
    hire=c.get('hire')
    md=f"""# {c['name']} · brief de retorno (8-dic-2026)
**Boceto:** {url}  ·  **WhatsApp verificado:** {c['wa']} (cuenta de empresa, chat vacío)  ·  **Prioridad:** {PRIO.get(s,2)}
**Ficha Maps:** {c['rating']} ★ · {c['reviews']} reseñas · {c['fulladdr']}

## Dolor principal y trabajo que sustituye
- Dolor: {c['copy']['es']['lead']}
- Trabajo que sustituye el software: {job}.
{('- Señal de oro: ' + hire['h']['es'] + ' → ' + hire['help'][0]) if hire else ''}

## Retorno estimado al año (valores por defecto de la calculadora; supuestos marcados en la página)
- Clientes/pacientes nuevos recuperados: ≈ {format(A,',').replace(',','.')} €/mes · citas que no se pierden: ≈ {format(B,',').replace(',','.')} €/mes · {'parte del puesto que asume' if hire else 'horas de recepción liberadas'}: ≈ {format(C,',').replace(',','.')} €/mes
- Cuota supuesta: {q} €/mes → **≈ {format(y,',').replace(',','.')} €/año** (estimación, no promesa; se corrige con sus datos).

## Diseño (único)
Layout «{c['layout']}», paleta {c['pal']['bg']} / {c['pal']['ink']} / {c['pal']['acc']} / {c.get('pal',{}).get('acc2','')}, fuentes {c['fonts']['d']} + {c['fonts']['t']} + {c['fonts']['m']}, monograma «{c['mono']['l']}». Fotos propias de su ficha de Google Maps. Movimiento: zoom lento de la foto de portada (sin puntos de vídeo en Flow).

## Mensajes (envío solo con OK de Romeo) · recomendada **B**
**A · Perdéis dinero sin enteraros**
{a}
{link(a)}

**B · La pregunta incómoda** ⭐
{b}
{link(b)}

**C · Lo que ve tu cliente**
{cc}
{link(cc)}

**Mensaje 2 (sustituye al audio · {words} palabras)**
{t2}
"""
    out.append((s,md,y,words))
open('/tmp/briefs.json','w').write(json.dumps([[s,md,y,w] for s,md,y,w in out],ensure_ascii=False))
for s,md,y,w in out: print(s,y,w)
