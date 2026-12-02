from lib import *
W,H=1080,1920
bg=cover_fill(crop(25,3,3,(1500,0,2000,833)),W,H).filter(ImageFilter.GaussianBlur(3))
bg=ImageEnhance.Brightness(bg).enhance(0.75)
drag=crop(4,2,2,(1034,205,1458,725)); drag=drag.resize((W,int(drag.height*W/drag.width)),Image.LANCZOS)
bg.paste(drag,(0,H-drag.height))
# dark gradient top
g=Image.new("L",(1,H)); 
for y in range(H): g.putpixel((0,y),int(230*max(0,1-y/1100)))
bg.paste(Image.new("RGB",(W,H),(10,6,20)),(0,0),g.resize((W,H)))
des=crop(6,1,1,(548,262,952,700)); des=des.resize((540,int(des.height*540/des.width)),Image.LANCZOS)
fr=Image.new("RGB",(des.width+24,des.height+24),"white"); fr.paste(des,(12,12))
fr=fr.rotate(-4,expand=True,resample=Image.BICUBIC,fillcolor=(0,0,0,0)) if False else fr
sh=Image.new("RGBA",(fr.width+40,fr.height+40),(0,0,0,0)); ImageDraw.Draw(sh).rectangle((20,20,fr.width+20,fr.height+20),fill=(0,0,0,170))
sh=sh.filter(ImageFilter.GaussianBlur(14))
canvas=bg.convert("RGBA"); 
frr=fr.convert("RGBA").rotate(4,expand=True,resample=Image.BICUBIC)
canvas.alpha_composite(sh.rotate(4,expand=True),(30,900)); canvas.alpha_composite(frr,(40,900))
d=ImageDraw.Draw(canvas)
# badge
d.rounded_rectangle((60,90,520,170),radius=20,fill=(255,201,60)); d.text((290,130),"REVIEW ZOEIRA",font=F(800,50),fill=(18,18,43),anchor="mm")
y=270
for line,col in [("A MAGIA DE UM",(255,255,255)),("RETORNADO",(255,201,60)),("DEVE SER",(255,255,255)),("ESPECIAL",(46,196,182))]:
    stroke_text(d,(60,y),line,F(800,108 if col!=(255,255,255) else 84),col,sw=12,anchor="lm"); y+= 118 if col!=(255,255,255) else 96
canvas.convert('RGB').save(f'{D}/capa_video.png')
# hook bottom
d.rounded_rectangle((40,1560,1040,1800),radius=30,fill=(0,0,0,190))
stroke_text(d,(540,1625),"O ESTAGIÁRIO SALVOU O MUNDO...",F(800,54),(255,255,255),sw=0)
stroke_text(d,(540,1715),"E O DRAGÃO EXPLODIU NA CARA!",F(800,58),(255,79,139),sw=0)
canvas.convert("RGB").save(f"{D}/capa.png")
canvas.convert("RGB").resize((540,960)).save(f"{D}/capa_preview.jpg")
