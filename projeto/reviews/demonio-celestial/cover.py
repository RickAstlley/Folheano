import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
W,H=1080,1920
bg=cover_fill(crop(14,0,1,(500,48,998,833)),W,H).filter(ImageFilter.GaussianBlur(4))
bg=ImageEnhance.Brightness(bg).enhance(0.55)
hero=crop(30,0,1,(510,170,870,800)); hero=hero.resize((W,int(hero.height*W/hero.width)),Image.LANCZOS)
bg.paste(hero,(0,H-hero.height))
g=Image.new("L",(1,H))
for y in range(H): g.putpixel((0,y),int(245*max(0,1-y/1050)))
bg.paste(Image.new("RGB",(W,H),(10,8,18)),(0,0),g.resize((W,H)))
canvas=bg.convert("RGBA"); d=ImageDraw.Draw(canvas)
d.rounded_rectangle((60,90,430,170),radius=20,fill=(255,201,60)); d.text((245,130),"REVIEW",font=F(800,52),fill=(18,18,43),anchor="mm")
y=280
for line,col,sz in [("AS CRÔNICAS DO",(255,255,255),84),("DEMÔNIO",(255,79,139),132),("CELESTIAL",(255,201,60),132)]:
    stroke_text(d,(60,y),line,F(800,sz),col,sw=12,anchor="lm"); y+=sz+30
d.text((64,y+10),"CAPÍTULO 1",font=F(700,48),fill=(255,246,234),anchor="lm")
canvas.convert("RGB").save(f"{D}/capa_video.png")
d.rounded_rectangle((40,1580,1040,1810),radius=30,fill=(0,0,0,200))
d.text((540,1650),"MATARAM MEU MESTRE...",font=F(800,62),fill=(255,255,255),anchor="mm")
d.text((540,1740),"E A CULPA FICOU COMIGO",font=F(800,62),fill=(255,79,139),anchor="mm")
canvas.convert("RGB").save(f"{D}/capa.png")
canvas.convert("RGB").resize((540,960)).save(f"{D}/capa_preview.jpg")
