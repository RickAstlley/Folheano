import numpy as np, cv2, json
from strip import *
out=[]
for c0 in range(0,NS,8):
    y0=c0*SL; y1=min(HT,(c0+9)*SL)
    g_=cv2.cvtColor(np.asarray(crop(0,y0,800,y1)),cv2.COLOR_RGB2GRAY); H,W=g_.shape
    wh=(g_>215).astype(np.uint8)
    k,lab,st,_=cv2.connectedComponentsWithStats(wh,4)
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if ar<2500 or w<70 or h<35 or w>0.97*W or h>900: continue
        m=(lab[y:y+h,x:x+w]==i).astype(np.uint8)*255
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        c=max(cs,key=cv2.contourArea); hull=cv2.convexHull(c)
        f=np.zeros_like(m); cv2.drawContours(f,[c],-1,255,-1)
        holes=((f>0)&(m==0)).sum()
        sol=cv2.contourArea(c)/max(1,cv2.contourArea(hull))
        if sol<0.75 or holes<0.02*(f>0).sum(): continue
        gy=y0+y
        if c0>0 and gy<c0*SL: continue
        if gy>=(c0+8)*SL: continue
        out.append([int(x),int(gy),int(x+w),int(gy+h)])
out.sort(key=lambda b:b[1])
json.dump(out,open("balloons.json","w"))
for i,b in enumerate(out): print(i,f"{b[1]//SL}:{b[1]%SL}",b[0],b[2],b[3]-b[1])
