# Cut a balloon out of the page in its own shape: flood region of the balloon's fill colour, fill holes (text), grow to include outline.
import numpy as np, cv2
from PIL import Image, ImageDraw
def cut(im):
    a=np.asarray(im.convert("RGB")).astype(np.int16); h,w=a.shape[:2]
    c=a[h//4:3*h//4, w//4:3*w//4].reshape(-1,3)
    q=(c//24); keys,cnt=np.unique(q[:,0]*10000+q[:,1]*100+q[:,2],return_counts=True)
    k=keys[cnt.argmax()]; sel=(q[:,0]*10000+q[:,1]*100+q[:,2])==k; seed=c[sel].mean(0)
    m=(np.abs(a-seed).sum(2)<70).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(m,8)
    cy0,cy1,cx0,cx1=h//4,3*h//4,w//4,3*w//4
    best,bs=0,-1
    for i in range(1,n):
        s=(lab[cy0:cy1,cx0:cx1]==i).sum()
        if s>bs: best,bs=i,s
    m=(lab==best).astype(np.uint8)*255
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    f=np.zeros_like(m); cv2.drawContours(f,cs,-1,255,-1)
    r=max(5,int(min(h,w)*0.035))
    f=cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))
    f=cv2.GaussianBlur(f,(3,3),0)
    ys,xs=np.nonzero(f>128); e=3
    touch={"l":xs.min()<=e,"t":ys.min()<=e,"r":xs.max()>=w-1-e,"b":ys.max()>=h-1-e} if len(xs) else {}
    out=im.convert("RGBA"); out.putalpha(Image.fromarray(f)); bb=out.getbbox()
    return (out.crop(bb) if bb else out), touch

def cut_full(crop_fn,n,ch,k,b,tries=5):
    """Cut a balloon; if its shape touches the crop edge it is truncated, so grow that side and retry."""
    x0,y0,x1,y1=b; mx=(x1-x0)*0.08; my=(y1-y0)*0.08; x0,y0,x1,y1=x0-mx,y0-my,x1+mx,y1+my
    for _ in range(tries):
        c,t=cut(crop_fn(n,ch,k,(x0,y0,x1,y1)))
        if not any(t.values()): return c,True
        gw,gh=(x1-x0)*0.3,(y1-y0)*0.3
        if t["l"]: x0=max(500*k,x0-gw)
        if t["r"]: x1=min(500*k+500,x1+gw)
        if t["t"]: y0-=gh
        if t["b"]: y1+=gh
    # text printed straight on the page (no balloon outline): keep the original box, rounded
    x0,y0,x1,y1=b; mx=(x1-x0)*0.1; my=(y1-y0)*0.25
    im=crop_fn(n,ch,k,(x0-mx,y0-my,x1+mx,y1+my)).convert("RGBA")
    m=Image.new("L",im.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),radius=min(im.size)//5,fill=255)
    im.putalpha(m); return im,False
