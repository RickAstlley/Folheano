# Virtual tall strip over pages/NNN.webp (800 wide). Global y = slice*3500 + y.
import numpy as np, glob
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SL=3500; W0=800
_c={}
def sl(n):
    if n not in _c:
        if len(_c)>12: _c.clear()
        _c[n]=Image.open(f"pages/{n:03d}.webp").convert("RGB")
    return _c[n]
NS=len(glob.glob("pages/*.webp")); HT=(NS-1)*SL+Image.open(f"pages/{NS-1:03d}.webp").height
def g(s): # "slice:y" or number
    if isinstance(s,str): a,b=s.split(":"); return int(a)*SL+int(b)
    return s
def crop(x0,y0,x1,y1):
    x0,x1=max(0,int(x0)),min(W0,int(x1)); y0,y1=max(0,int(y0)),min(HT,int(y1))
    out=Image.new("RGB",(x1-x0,y1-y0),"white"); y=y0
    while y<y1:
        n=y//SL; yy=y-n*SL; h=min(y1-y, SL-yy, sl(n).height-yy)
        if h<=0: break
        out.paste(sl(n).crop((x0,yy,x1,yy+h)),(0,y-y0)); y+=h
    return out
_RM=None
def sy(s,c,r):
    """global y of sheet s, column c, row r (as read on sheets/sNN.jpg)"""
    global _RM
    if _RM is None: _RM=np.load("rowmap.npy")
    return int(_RM[min(len(_RM)-1,s*4*1568+c*1568+int(r))])
def tight(x0,y0,x1,y1,pad=14):
    """shrink a rect box to the pixels that differ from its corner colour (text on plain page)"""
    a=np.asarray(crop(x0,y0,x1,y1)).astype(int); bgc=np.median(np.concatenate([a[:3,:3].reshape(-1,3),a[-3:,-3:].reshape(-1,3)]),0)
    m=np.abs(a-bgc).sum(2)>90; ys,xs=np.nonzero(m)
    if len(xs)<20: return [x0,y0,x1,y1]
    return [max(0,x0+xs.min()-pad),y0+ys.min()-pad,min(W0,x0+xs.max()+pad),y0+ys.max()+pad]
