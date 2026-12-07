from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageEnhance
import os
D=os.path.dirname(os.path.abspath(__file__))
_pages={}
def page(n):
    if n not in _pages: _pages[n]=Image.open(f"{D}/pages/{n:03d}.webp").convert("RGB")
    return _pages[n]
def crop(n,ch,k,r):
    x0,y0,x1,y1=r; s=2.88
    box=[int((x0-500*k)*s),int(ch*2400+y0*s),int((x1-500*k)*s),int(ch*2400+y1*s)]
    im=page(n); box[0]=max(0,box[0]); box[2]=min(im.width,box[2])
    if box[1]<0 and os.path.exists(f"{D}/pages/{n-1:03d}.webp"):   # balloon continues on the previous page
        p=page(n-1); top=p.crop((0,max(0,p.height+box[1]),im.width,p.height)); cur=im.crop((0,0,im.width,min(im.height,box[3])))
        out=Image.new("RGB",(im.width,top.height+cur.height)); out.paste(top,(0,0)); out.paste(cur,(0,top.height))
        return out.crop((box[0],0,box[2],out.height))
    if box[3]>im.height and os.path.exists(f"{D}/pages/{n+1:03d}.webp"):   # ...or on the next page
        p=page(n+1); cur=im.crop((0,max(0,box[1]),im.width,im.height)); bot=p.crop((0,0,im.width,min(p.height,box[3]-im.height)))
        out=Image.new("RGB",(im.width,cur.height+bot.height)); out.paste(cur,(0,0)); out.paste(bot,(0,cur.height))
        return out.crop((box[0],0,box[2],out.height))
    box[1]=max(0,box[1]); box[3]=min(im.height,box[3])
    return im.crop(tuple(box))
def cover_fill(im,W,H):
    sc=max(W/im.width,H/im.height); im=im.resize((int(im.width*sc)+1,int(im.height*sc)+1),Image.LANCZOS)
    x=(im.width-W)//2;y=(im.height-H)//2; return im.crop((x,y,x+W,y+H))
F=lambda w,sz: ImageFont.truetype(f"{D}/../fonts/Poppins-{w}.ttf",sz)
def stroke_text(d,xy,txt,font,fill,sw=10,anchor="mm",stroke="black"):
    d.text(xy,txt,font=font,fill=fill,stroke_width=sw,stroke_fill=stroke,anchor=anchor)
