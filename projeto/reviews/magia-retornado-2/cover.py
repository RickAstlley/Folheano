# capa 1080x1920: blurred skulls bg, Desir close-up bottom, title top, hook box
import os; os.chdir(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
from strip import crop, W0
W,H=1080,1920
F=lambda w,sz: ImageFont.truetype(f"../fonts/Poppins-{w}.ttf",sz)
def fill(im):
    sc=max(W/im.width,H/im.height); im=im.resize((int(im.width*sc)+1,int(im.height*sc)+1),Image.LANCZOS)
    x=(im.width-W)//2;y=(im.height-H)//2; return im.crop((x,y,x+W,y+H))
bg=ImageEnhance.Brightness(fill(crop(0,38087,W0,39300)).filter(ImageFilter.GaussianBlur(5))).enhance(0.5)
hero=crop(0,39750,W0,40900); hero=hero.resize((W,int(hero.height*W/W0)),Image.LANCZOS)
m=Image.new("L",hero.size,255); md=ImageDraw.Draw(m)
for y in range(160): md.line([(0,y),(W,y)],fill=int(255*y/160))
bg.paste(hero,(0,H-hero.height),m)
gr=Image.new("L",(1,H))
for y in range(H): gr.putpixel((0,y),int(235*max(0,1-y/950)))
bg.paste(Image.new("RGB",(W,H),(10,8,18)),(0,0),gr.resize((W,H)))
c=bg.convert("RGBA"); d=ImageDraw.Draw(c)
st=lambda xy,t,f,col,sw=12: d.text(xy,t,font=f,fill=col,stroke_width=sw,stroke_fill="black",anchor="lm")
d.rounded_rectangle((60,90,430,170),radius=20,fill=(255,201,60)); d.text((245,130),"REVIEW",font=F("ExtraBold",52),fill=(18,18,43),anchor="mm")
y=270
for t,col,sz in [("A MAGIA DE UM",(255,255,255),84),("RETORNADO",(255,201,60),124),("DEVE SER",(255,255,255),84),("ESPECIAL",(46,196,182),124)]:
    st((60,y),t,F("ExtraBold",sz),col); y+=sz+22
d.text((64,y+10),"CAPÍTULO 2 · PARTE 2",font=F("Bold",48),fill=(255,246,234),anchor="lm")
c.convert("RGB").save("capa_video.png")
d.rounded_rectangle((40,1580,1040,1810),radius=30,fill=(0,0,0,205))
d.text((540,1650),"VOLTEI 13 ANOS NO PASSADO...",font=F("ExtraBold",58),fill=(255,255,255),anchor="mm")
d.text((540,1740),"E O MUNDO AINDA VAI ACABAR",font=F("ExtraBold",58),fill=(255,79,139),anchor="mm")
c.convert("RGB").save("capa.png"); c.convert("RGB").resize((540,960)).save("capa_preview.jpg")
