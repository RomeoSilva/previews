import sys,json,urllib.parse,re
sys.path.insert(0,'/home/claude/ret/a132');sys.path.insert(0,'/home/claude/ret')
import copy132
from sectors import SECT,HC
CFG=copy132.CFG
def ret(d):
    cv=dict(SECT[d['sector']]['calc']);cv.update(d.get('calc',{}))
    A=cv['leads']*cv['lost']/100*cv['rec']/100*cv['conv']/100*cv['val'];B=cv['appts']*cv['ns']/100*cv['nsr']/100*cv['aval'];C=cv['hrs']*HC
    return round(A),round(B),round(C),cv['cuota'],round((A+B+C-cv['cuota'])*12)
E=lambda n:format(n,',').replace(',','.')
by={};rows=[]
for k,c in enumerate(CFG):
    d,(a,b,cc,job),F=copy132.client(c,k)
    A,B,C,q,y=ret(d)
    url=f"https://propuestas.nokoko.es/{c['slug']}/?v=1"
    num='34'+re.sub(r'\D','',c['phone'])
    t2=(f"Soy Romeo, de Málaga. Sé que es raro escribiros así. Normalmente otras empresas os venden una web; yo he preferido enseñaros cuánto tiempo y dinero podéis ahorrar. "
        f"He preparado un boceto para {c['short']}: un asistente que {job}, y una calculadora con vuestros datos: {url} "
        f"Antes de decidir nada, os invito a mirarlo con calma: creo que tenéis mucho potencial y por eso he invertido mi tiempo en este boceto. "
        f"También hacemos automatizaciones a medida, webs y más en nokoko.es, sin compromiso. Si no os interesa, decídmelo y no os vuelvo a escribir.")
    L=lambda m:'https://wa.me/'+num+'?text='+urllib.parse.quote(m)
    flags=[]
    if c['indiv']: flags.append('⚠ nombre de persona: comprobar que hay equipo (regla: no autónomos) antes de enviar')
    if c['heroless']: flags.append('sin fotos propias utilizables en Maps → portada gráfica con su paleta')
    if c['nohrs']: flags.append('Google no muestra horario → horario SUPUESTO L–V 9–20 en la página')
    if c['domi']: flags.append('servicio a domicilio (sin local)')
    ph=c['phone'];phf=f"+34 {ph[:3]} {ph[3:5]} {ph[5:7]} {ph[7:]}"
    md=f"""## {c['short']} · {c['city']}
**Boceto:** {url} · **WhatsApp:** {phf} (verificado sin escribir) · **Ficha:** {c['rating']} ★ · {c['reviews']} reseñas · {c['fulladdr']} · web: {c['web'] or '—'}
- Dolor: {d['copy']['es']['h1'].replace('<em>','').replace('</em>','')} {d['copy']['es']['lead'].split('. ')[1] if '. ' in d['copy']['es']['lead'] else ''}
- Trabajo que sustituye: {job}.
- Retorno estimado (calculadora por defecto, supuestos marcados): nuevos ≈ {E(A)} €/mes · citas recuperadas ≈ {E(B)} €/mes · horas de recepción ≈ {E(C)} €/mes · cuota {q} €/mes → **≈ {E(y)} €/año** (estimación, no promesa).
- Diseño: layout «{c['layout']}» · {c['fonts']['d']} + {c['fonts']['t']} + {c['fonts']['m']} · acento {c['pal']['acc']} / {c['pal']['acc2']} · monograma «{c['mono']['l']}» ({c['mono']['shape']}).{(' · ' + ' · '.join(flags)) if flags else ''}
- **A** {a}
- **B ⭐** {b} → {L(b)}
- **C** {cc}
- **Mensaje 2:** {t2}
"""
    by.setdefault(c['city'],[]).append((y,md))
    rows.append((c['city'],c['short'],c['sector'],y,c['indiv'],c['slug'],phf))
for city,v in by.items():
    v.sort(key=lambda t:-t[0])
    head=f"# Briefs de retorno · {city} · {len(v)} bocetos nuevos (8-dic-2026)\nConstruidos con Opus 5.5. Mensajes en estilo de Romeo; recomendada **B**. Envío SOLO con OK de Romeo, chat comprobado vacío y respetando vecinos (misma calle/barrio, días distintos). Ordenados por retorno estimado.\n\n"
    open(f'/home/claude/ret/a132/briefs-{city.lower().replace("á","a")}.md','w').write(head+'\n'.join(m for _,m in v))
json.dump(rows,open('/home/claude/ret/a132/rows.json','w'),ensure_ascii=False)
print({c:len(v) for c,v in by.items()}, sum(r[3] for r in rows))
