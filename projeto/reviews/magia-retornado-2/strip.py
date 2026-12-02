# Virtual tall strip over pages/NNN.webp (720 wide, variable heights; page 000 = 600 wide banner, skipped). Global y = OFF[n] + y.
import numpy as np, glob
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
W0=720
P=sorted(glob.glob("pages/*.webp"))[1:]
HS=[Image.open(p).height for p in P]; OFF=list(np.cumsum([0]+HS)); HT=OFF[-1]
_c={}
def sl(n):
    if n not in _c:
        if len(_c)>12: _c.clear()
        _c[n]=Image.open(P[n]).convert("RGB")
    return _c[n]
def crop(x0,y0,x1,y1):
    x0,x1=max(0,int(x0)),min(W0,int(x1)); y0,y1=max(0,int(y0)),min(HT,int(y1))
    out=Image.new("RGB",(x1-x0,y1-y0),"white"); y=y0
    while y<y1:
        n=int(np.searchsorted(OFF,y,side="right")-1); yy=y-OFF[n]; h=min(y1-y,HS[n]-yy)
        out.paste(sl(n).crop((x0,yy,x1,yy+h)),(0,y-y0)); y+=h
    return out
_RM=None
def sy(s,c,r):
    """global y of sheet s, column c, row r (as read on sheets/sNN.jpg)"""
    global _RM
    if _RM is None: _RM=np.load("rowmap.npy")
    return int(_RM[min(len(_RM)-1,s*4*1568+c*1568+int(r))])
def tight(x0,y0,x1,y1,pad=14):
    a=np.asarray(crop(x0,y0,x1,y1)).astype(int); bgc=np.median(np.concatenate([a[:3,:3].reshape(-1,3),a[-3:,-3:].reshape(-1,3)]),0)
    m=np.abs(a-bgc).sum(2)>90; ys,xs=np.nonzero(m)
    if len(xs)<20: return [x0,y0,x1,y1]
    return [max(0,x0+xs.min()-pad),y0+ys.min()-pad,min(W0,x0+xs.max()+pad),y0+ys.max()+pad]
