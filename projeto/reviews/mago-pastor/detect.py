# Detect panels (non-white blocks) and balloons (white blobs with dark outline + text) on each page; write boxes.json + labeled sheets.
import numpy as np, cv2, json, os
from PIL import Image, ImageDraw, ImageFont
D=os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
Image.MAX_IMAGE_PIXELS=None
F=ImageFont.truetype("../fonts/Poppins-ExtraBold.ttf",34)
out={}
for n in range(14):
    im=Image.open(f"pages/{n:02d}.webp").convert("RGB"); a=np.asarray(im); g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY); H,W=g.shape
    bm=np.zeros((H,W),bool)
    # balloons: white components that are not the page background, fairly convex, with dark text inside
    wh=(g>225).astype(np.uint8)
    k,lab,st,_=cv2.connectedComponentsWithStats(wh,4)
    bal=[]
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if ar<2500 or ar>0.5*W*H or w<70 or h<40 or w>0.97*W: continue
        m=(lab[y:y+h,x:x+w]==i).astype(np.uint8)*255
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        c=max(cs,key=cv2.contourArea); hull=cv2.convexHull(c)
        fill=np.zeros_like(m); cv2.drawContours(fill,[c],-1,255,-1)
        holes=(fill>0)&(m==0)
        sol=cv2.contourArea(c)/max(1,cv2.contourArea(hull))
        if sol<0.75 or holes.sum()<0.02*fill.sum()/255: continue
        bal.append([int(x),int(y),int(x+w),int(y+h)]); bm[y:y+h,x:x+w]|=fill>0
    # panels: rows/cols with non-white content, closed
    nw=(g<235).astype(np.uint8); nw[cv2.dilate(bm.astype(np.uint8),np.ones((15,15),np.uint8))>0]=0
    nw=cv2.morphologyEx(nw,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
    k,lab,st,_=cv2.connectedComponentsWithStats(nw,8)
    panels=[]
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if w>=220 and h>=180 and ar>0.55*w*h: panels.append([int(x),int(y),int(x+w),int(y+h)])
    out[n]=dict(panels=sorted(panels,key=lambda b:b[1]),balloons=sorted(bal,key=lambda b:b[1]))
    # sheet: page cut in 4 vertical chunks side by side, labels
    sh=im.copy(); d=ImageDraw.Draw(sh)
    for j,b in enumerate(out[n]["panels"]): d.rectangle(b,outline=(0,90,255),width=6); d.text((b[0]+8,b[1]+6),f"P{j}",font=F,fill=(0,90,255),stroke_width=4,stroke_fill="white")
    for j,b in enumerate(out[n]["balloons"]): d.rectangle(b,outline=(255,0,0),width=4); d.text((b[0]-4,b[1]-30),f"B{j}",font=F,fill=(255,0,0),stroke_width=4,stroke_fill="white")
    ch=(H+3)//4; s=Image.new("RGB",(4*740,ch),"white")
    for q in range(4): s.paste(sh.crop((0,q*ch,W,min(H,(q+1)*ch))),(q*740,0))
    s=s.resize((s.width*1600//s.height if False else 2960//2, ch//2)) if False else s
    s.resize((s.width//2,s.height//2)).save(f"sheets/s{n:02d}.jpg",quality=70)
    print(n,len(out[n]["panels"]),len(out[n]["balloons"]),ch)
json.dump(out,open("boxes.json","w"))
