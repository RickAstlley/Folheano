# detect white balloons (closed white blobs with text holes) -> balloons.json as global [x0,y0,x1,y1]
import numpy as np, cv2, json
from strip import *
out=[]; CH=6000
for y0 in range(0,HT,CH):
    y1=min(HT,y0+CH+1200)
    g_=cv2.cvtColor(np.asarray(crop(0,y0,W0,y1)),cv2.COLOR_RGB2GRAY); H,W=g_.shape
    wh=(g_>215).astype(np.uint8)
    k,lab,st,_=cv2.connectedComponentsWithStats(wh,4)
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if ar<2500 or w<60 or h<35 or w>0.97*W or h>900: continue
        if y>=CH: continue
        m=(lab[y:y+h,x:x+w]==i).astype(np.uint8)*255
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        c=max(cs,key=cv2.contourArea); hull=cv2.convexHull(c)
        f=np.zeros_like(m); cv2.drawContours(f,[c],-1,255,-1)
        holes=((f>0)&(m==0)).sum()
        sol=cv2.contourArea(c)/max(1,cv2.contourArea(hull))
        if sol<0.7 or holes<0.02*(f>0).sum(): continue
        out.append([int(x),int(y0+y),int(x+w),int(y0+y+h)])
out.sort(key=lambda b:b[1])
json.dump(out,open("balloons.json","w"))
from PIL import Image, ImageDraw, ImageFont
F=ImageFont.truetype("../fonts/Poppins-Bold.ttf",18)
cw,ch=240,170; cols=8; rows=(len(out)+cols-1)//cols
sh=Image.new("RGB",(cw*cols,ch*rows),(60,60,60)); d=ImageDraw.Draw(sh)
for i,b in enumerate(out):
    im=crop(*b); im.thumbnail((cw-6,ch-24)); x,y=(i%cols)*cw,(i//cols)*ch; sh.paste(im,(x+3,y+22)); d.text((x+4,y+2),f"{i} y{b[1]}",font=F,fill=(255,220,0))
sh.save("balloons.jpg",quality=80); print(len(out),sh.size)
