from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageEnhance
import os
D=os.path.dirname(os.path.abspath(__file__))
_pages={}
def page(n):
    if n not in _pages: _pages[n]=Image.open(f"{D}/pages/{n:03d}.webp").convert("RGB")
    return _pages[n]
def crop(n,ch,k,r):
    x0,y0,x1,y1=r; s=1.44
    box=(int((x0-500*k)*s),int(ch*1200+y0*s),int((x1-500*k)*s),int(ch*1200+y1*s))
    im=page(n); box=(max(0,box[0]),max(0,box[1]),min(im.width,box[2]),min(im.height,box[3]))
    return im.crop(box)
def cover_fill(im,W,H):
    sc=max(W/im.width,H/im.height); im=im.resize((int(im.width*sc)+1,int(im.height*sc)+1),Image.LANCZOS)
    x=(im.width-W)//2;y=(im.height-H)//2; return im.crop((x,y,x+W,y+H))
F=lambda w,sz: ImageFont.truetype(f"{D}/../fonts/Poppins-{w}.ttf",sz)
def stroke_text(d,xy,txt,font,fill,sw=10,anchor="mm",stroke="black"):
    d.text(xy,txt,font=font,fill=fill,stroke_width=sw,stroke_fill=stroke,anchor=anchor)
