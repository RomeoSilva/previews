#!/usr/bin/env python3
# Fills index.tpl -> index.html. Swap CFG when the new walkthrough is ready.
import json,os
H=os.path.dirname(os.path.abspath(__file__))
CFG=dict(
 dir="../../monocromo/assets/", dur=36, sn=108, res="Demo residence",
 rooms=[ # t (s), name, line, area, faces
  (0,"Arrival","Over still water, under the palm.","520 m² home","South"),
  (6,"The great room","Double height, glass on two sides.","86 m²","South-west"),
  (11.5,"Infinity pool","Eighteen metres that end in the horizon.","18 × 5 m","West"),
  (19,"Kitchen & dining","A marble island and a table for twelve.","54 m²","East"),
  (25,"The floating stair","Solid oak, rising into light.","Double height","North light"),
  (33,"Master suite","Waking up to the hills.","48 m²","South-east"),
 ],
 p2p="../assets/f3.webp", m=["../assets/f0.webp","../assets/f1.webp","../assets/f4.webp","../assets/f2.webp"], end="../assets/f5.webp",
 # explorer: key, name, image, facts, rect on the 600x400 plan (x,y,w,h)
 ex=[("Living","The great room","../assets/f1.webp",[("Area","86 m²"),("Faces","South-west"),("Ceiling","6.2 m")],(40,40,250,190)),
     ("Kitchen","Kitchen & dining","../assets/f3.webp",[("Area","54 m²"),("Faces","East"),("Island","3.4 m marble")],(290,40,170,190)),
     ("Terrace","Terrace & pool","../assets/f2.webp",[("Area","120 m²"),("Faces","West"),("Pool","18 m")],(40,230,420,130)),
     ("Stair","The floating stair","../assets/f4.webp",[("Treads","Solid oak"),("Guard","Frameless glass"),("Light","North")],(460,40,100,130)),
     ("Suite","Master suite","../assets/f5.webp",[("Area","48 m²"),("Faces","South-east"),("View","Hills")],(460,170,100,190))],
)
def plan(dark=False,labels=True):
    ink="#16181a" if not dark else "#efe9dd"
    s=f'<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" fill="none" stroke="{ink}">'
    s+='<defs><pattern id="g%d" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="%s" stroke-opacity=".12" stroke-width=".6"/></pattern></defs><rect width="600" height="400" fill="url(#g%d)" stroke="none"/>'%(dark,ink,dark)
    s+=f'<rect x="40" y="40" width="520" height="320" stroke-width="5"/>'
    for k,n,im,f,(x,y,w,h) in CFG["ex"]:
        s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" stroke-width="2.2"/>'
        if labels: s+=f'<text x="{x+10}" y="{y+20}" fill="{ink}" stroke="none" font-family="Inter,sans-serif" font-size="9" letter-spacing="1.6">{k.upper()}</text><text x="{x+10}" y="{y+33}" fill="{ink}" fill-opacity=".55" stroke="none" font-family="Inter,sans-serif" font-size="8">{f[0][1]}</text>'
    # door swings + dimension lines
    s+=f'<path d="M290 150a34 34 0 0 1 34 34M460 110a30 30 0 0 0-30 30M200 230a30 30 0 0 1 30-30" stroke-width="1"/>'
    s+=f'<path d="M40 378h520M40 372v12M560 372v12M22 40v320M16 40h12M16 360h12" stroke-width="1"/>'
    s+=f'<text x="300" y="393" text-anchor="middle" fill="{ink}" stroke="none" font-family="Inter,sans-serif" font-size="8" letter-spacing="2">GROUND FLOOR · INDICATIVE</text>'
    return s+'</svg>'
def exsvg():
    s='<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet"><rect x="40" y="40" width="520" height="320" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="4"/>'
    for k,n,im,f,(x,y,w,h) in CFG["ex"]:
        s+=f'<rect class="rm" x="{x}" y="{y}" width="{w}" height="{h}"/><text x="{x+10}" y="{y+20}">{k}</text><circle class="dot" cx="{x+w/2}" cy="{y+h/2}" r="3"/><circle class="pulse" cx="{x+w/2}" cy="{y+h/2}" r="3"/>'
    return s+'</svg>'
D=dict(dir=CFG["dir"],dur=CFG["dur"],sn=CFG["sn"],
  rooms=[dict(t=t,n=n,d=d,a=a,o=o) for t,n,d,a,o in CFG["rooms"]],
  ex=[dict(k=k,n=n,img=im,f=f) for k,n,im,f,_ in CFG["ex"]])
t=open(os.path.join(H,"index.tpl")).read()
rep={"WALKDIR/":CFG["dir"],"P2PIMG":CFG["p2p"],"PLANSVG2":plan(dark=True),"PLANSVG":plan(),"EXSVG":exsvg(),"M2":CFG["m"][0],"M3":CFG["m"][1],"M4":CFG["m"][2],"M5":CFG["m"][3],
     "ENDIMG":CFG["end"],"NROOMS":str(len(CFG["rooms"])),"RESNAME":CFG["res"],"DATAJSON":json.dumps(D)}
for a,b in rep.items(): t=t.replace(a,b)
open(os.path.join(H,"index.html"),"w").write(t);print("built",len(t))
