#!/usr/bin/env python3
# Fills index.tpl -> index.html. Swap CFG when the new walkthrough is ready.
import json,os
H=os.path.dirname(os.path.abspath(__file__))
CFG=dict(
 dir="walk/", dur=23.67, sn=71, res="Residence 2704 · demo",
 rooms=[ # t (s), name, line, area, faces
  (0,"Kitchen & dining","A travertine island, an oak table for six, and the city at the end of the room.","38 m²","West light"),
  (5.2,"Living room","Floor-to-ceiling glass on two sides. The sofa faces the skyline.","42 m²","South-west"),
  (11.5,"The terrace","Step outside. The sea on one side, the city on the other.","46 m²","West"),
  (19,"Master suite","A second door to the terrace, and the sunset from bed.","31 m²","West"),
 ],
 p2p="walk/r2.webp", m=["walk/r0.webp","walk/r1.webp","walk/r3.webp","walk/r4.webp"], end="walk/r5.webp",
 # explorer: key, name, image, facts, rect on the 600x400 plan (x,y,w,h)
 ex=[("Kitchen","Kitchen & dining","walk/r1.webp",[("Area","38 m²"),("Light","West"),("Island","3.2 m travertine")],(40,40,300,170)),
     ("Living","Living room","walk/r2.webp",[("Area","42 m²"),("Faces","South-west"),("Glazing","Floor to ceiling")],(340,40,220,170)),
     ("Terrace","The terrace","walk/r3.webp",[("Area","46 m²"),("Faces","West"),("View","Skyline and sea")],(340,210,220,150)),
     ("Suite","Master suite","walk/r5.webp",[("Area","31 m²"),("Faces","West"),("Access","Direct to terrace")],(130,210,210,150)),
     ("Entry","Entrance","walk/r0.webp",[("Area","9 m²"),("Storage","Full-height"),("Sightline","Door to skyline")],(40,210,90,150))],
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
    s+=f'<text x="300" y="393" text-anchor="middle" fill="{ink}" stroke="none" font-family="Inter,sans-serif" font-size="8" letter-spacing="2">LEVEL 27 · INDICATIVE</text>'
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
