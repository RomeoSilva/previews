#!/usr/bin/env python3
"""Share kit for a client preview: a 4:5 chat video (walkthrough + their plan) and a 1200x630 link card.
usage: share.py <walk.mp4> <plan image> <out dir> "<PROJECT>" "<subtitle>" """
import sys,subprocess,os
from PIL import Image,ImageDraw,ImageFont
walk,plan,out,title,sub=sys.argv[1:6]
F='/home/claude/work/fonts/'
A=lambda s:ImageFont.truetype(F+'ArchivoBlack.ttf',s);I=lambda s:ImageFont.truetype(F+'Inter500.ttf',s)
BG=(13,12,10);INK=(244,240,232);ACC=(205,176,138);MUTE=(165,159,147)
def spaced(d,xy,t,font,fill,sp):
    x,y=xy
    for ch in t: d.text((x,y),ch,font=font,fill=fill);x+=d.textlength(ch,font=font)+sp
def fit(d,t,maxw,s):
    while d.textlength(t,font=A(s))>maxw: s-=2
    return A(s)
# ---- 4:5 video background ----
W,H=1080,1350;bg=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(bg)
spaced(d,(60,64),'BUILT FROM YOUR PUBLISHED FLOOR PLAN',I(22),ACC,4)
ft=fit(d,title.upper(),W-120,84);d.text((60,104),title.upper(),font=ft,fill=INK)
d.text((60,104+ft.size+14),sub,font=I(30),fill=MUTE)
VY=290;VH=608
p=Image.open(plan).convert('RGB');cw,ch=W-120,H-(VY+VH)-150;card=Image.new('RGB',(cw,ch),(255,255,255))
p.thumbnail((cw-40,ch-30));card.paste(p,((cw-p.width)//2,(ch-p.height)//2))
m=Image.new('L',(cw,ch),0);ImageDraw.Draw(m).rounded_rectangle((0,0,cw,ch),18,fill=255);bg.paste(card,(60,VY+VH+34),m)
spaced(d,(60,H-78),'PREVIEW BY',I(20),MUTE,4);d.text((250,H-86),'UNBUILT',font=A(30),fill=INK)
tw=d.textlength('unofficial · interiors indicative',font=I(20));d.text((W-60-tw,H-78),'unofficial · interiors indicative',font=I(20),fill=MUTE)
os.makedirs(out,exist_ok=True);bg.save(out+'/_bg.png')
subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-i',out+'/_bg.png','-i',walk,'-filter_complex',
 f'[1:v]crop=iw:ih-8:0:4,scale={W}:{VH}:flags=lanczos,setsar=1[v];[0:v][v]overlay=0:{VY}:shortest=1,format=yuv420p[o]',
 '-map','[o]','-an','-r','24','-c:v','libx264','-preset','slow','-crf','20','-movflags','+faststart',out+'/share.mp4'],check=True)
os.remove(out+'/_bg.png')
# ---- link card 1200x630 ----
subprocess.run(['ffmpeg','-v','error','-y','-ss','0.3','-i',walk,'-frames:v','1','-vf','crop=iw:ih-8:0:4,scale=1200:675:flags=lanczos,crop=1200:630',out+'/_f.png'],check=True)
c=Image.open(out+'/_f.png').convert('RGB');os.remove(out+'/_f.png')
g=Image.new('L',(1,630));[g.putpixel((0,y),int(max(0,(y-230)/400)**1.3*235)) for y in range(630)]
c.paste(Image.new('RGB',(1200,630),BG),(0,0),g.resize((1200,630)));d=ImageDraw.Draw(c)
ft=fit(d,title.upper(),1080,78);spaced(d,(56,630-ft.size-150),'WALKTHROUGH FROM YOUR FLOOR PLAN',I(20),ACC,4)
d.text((56,630-ft.size-112),title.upper(),font=ft,fill=INK);d.text((56,630-96),sub,font=I(28),fill=(230,226,218))
spaced(d,(56,630-48),'PREVIEW BY UNBUILT',I(18),MUTE,4)
c.save(out+'/share.jpg',quality=86)
print('ok',os.path.getsize(out+'/share.mp4'),os.path.getsize(out+'/share.jpg'))
