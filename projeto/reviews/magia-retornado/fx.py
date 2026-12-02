# Motion graphics keyed to narration words (index into timeline words)
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from lib import F, D
EF=ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf",109)
COL={"y":(255,201,60),"p":(255,79,139),"t":(46,196,182),"w":(255,255,255),"r":(235,50,50)}
# (word_idx, emoji, label, color, extra)  extra: shake/flash/pulse/rewind/counter/bignum
FX=[
 (15,"💥","BOOM!","y","flash"),(60,"🔐","ESCAPE ROOM","t",None),(70,"💀","MUNDO ACABOU","p",None),
 (89,"🍨","SORVETE NAPOLITANO","p",None),(98,"🥵","DERRETEU","y",None),(112,"🤏","MENOS, PÔ","t",None),
 (127,"⏳","10 ANOS","y",None),(141,"📵","SEM WI-FI","p",None),(163,"😴","ZZZ...","t",None),
 (193,"🔇","MUTADO","p",None),(202,"📱","GRUPO DA FAMÍLIA","t",None),(210,"👊","POW!","y","shake"),
 (225,"✅","PODE SIM","t",None),(243,None,"150.000.000","y","counter"),(255,None,"0,000004%","p","bignum"),
 (262,"🍀","MEGA-SENA","t",None),(280,"📎","ESTAGIÁRIO","y",None),(299,"💪","CARREGOU O TIME","t",None),
 (316,None,"PULSA","r","pulse"),(335,"🔧","MOTOR","y",None),(348,"🔥","SUPERAQUECEU","p",None),
 (360,"💣","BOMBA","p","shake"),(372,"💾","SAVE APAGADO","t",None),(389,"❌","SÓ QUE NÃO!","p",None),
 (407,"⏪","VOLTOU NO TEMPO","t","rewind"),(425,"❓","???","y",None),(452,"💬","COMENTA!","t",None),
 (459,"🔔","SEGUE A PÁGINA","y",None),(465,"👍","DEIXA O LIKE","p",None),
]
DUR=1.7
def emoji(ch,size):
    im=Image.new("RGBA",(136,128),(0,0,0,0)); ImageDraw.Draw(im).text((0,0),ch,font=EF,embedded_color=True)
    im=im.crop(im.getbbox()); s=size/max(im.size); return im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
def pill(txt,col,size=64):
    f=F(800,size); w=int(f.getlength(txt))+60; h=size+44
    im=Image.new("RGBA",(w+16,h+16),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((8,12,w+8,h+12),radius=h//2,fill=(0,0,0,170))
    d.rounded_rectangle((4,4,w+4,h+4),radius=h//2,fill=COL[col]+(255,),outline=(0,0,0,255),width=5)
    d.text((w//2+4,h//2+4),txt,font=f,fill=(18,18,43),anchor="mm"); return im
_cache={}
def sticker(i):
    if i in _cache: return _cache[i]
    _,em,lab,col,ex=FX[i]
    p=pill(lab,col)
    if em:
        e=emoji(em,200); W_=max(e.width,p.width); im=Image.new("RGBA",(W_,e.height+p.height-20),(0,0,0,0))
        im.alpha_composite(e,((W_-e.width)//2,0)); im.alpha_composite(p,((W_-p.width)//2,e.height-20))
    else: im=p
    _cache[i]=im; return im
def bigtext(txt,col,size):
    f=F(800,size); w=int(f.getlength(txt))+40; im=Image.new("RGBA",(w,size+60),(0,0,0,0))
    ImageDraw.Draw(im).text((w//2,(size+60)//2),txt,font=f,fill=COL[col],anchor="mm",stroke_width=12,stroke_fill=(0,0,0)); return im
def times(words): return [(words[w][0],k) for k,(w,*_) in enumerate(FX)]
def apply(can,t,starts):
    """can: RGB 1080x1920. returns new RGB"""
    W,H=can.size; dx=dy=0; over=None; tint=None
    act=[(t-s,k) for s,k in starts if 0<=t-s<DUR]
    for u,k in act:
        ex=FX[k][4]
        if ex in("shake","flash","pulse") and u<0.45:
            a=(0.45-u)/0.45*26; dx=int(math.sin(u*90)*a); dy=int(math.cos(u*77)*a)
        if ex=="flash" and u<0.35: over=("flash",1-u/0.35)
        if ex=="pulse": over=("pulse",u)
        if ex=="rewind": over=("rewind",u)
    if dx or dy:
        c2=Image.new("RGB",(W,H)); c2.paste(can,(dx,dy)); can=c2
    can=can.convert("RGBA")
    if over:
        kind,v=over; L=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(L)
        if kind=="flash": L=Image.new("RGBA",(W,H),(255,255,230,int(220*v)))
        elif kind=="pulse":
            for r0 in (0,0.4,0.8):
                q=(v-r0)
                if 0<q<0.9:
                    r=int(150+q*900); a=int(220*(1-q/0.9)); d.ellipse((540-r,860-r,540+r,860+r),outline=(235,40,40,a),width=28)
            L.alpha_composite(Image.new("RGBA",(W,H),(160,0,0,int(70*max(0,1-v)))))
        elif kind=="rewind":
            a=int(110*max(0,1-v/DUR)); L=Image.new("RGBA",(W,H),(40,120,255,a)); d=ImageDraw.Draw(L)
            for y in range(0,H,12): d.line((0,y,W,y),fill=(255,255,255,int(a*0.35)),width=3)
        can.alpha_composite(L)
    for u,k in act:
        _,em,lab,col,ex=FX[k]
        if ex=="counter":
            q=min(1,u/1.1); n=int(150_000_000*(1-q)**3)
            txt=f"{n:,}".replace(",",".") if q<1 else "SÓ 6!"
            im=bigtext(txt,col if q<1 else "p",120)
        elif ex=="bignum": im=bigtext(lab,col,150)
        elif ex=="pulse": im=bigtext("PULSA!",col,140)
        else: im=sticker(k)
        q=min(1,u/0.22); s=(0.3+0.7*q)+0.18*math.sin(q*math.pi)
        out=1.0 if u<DUR-0.25 else max(0,(DUR-u)/0.25)
        rot=6*math.sin(u*5)*(1 if k%2 else -1)
        w,h=int(im.width*s),int(im.height*s)
        if w<4 or h<4: continue
        im2=im.resize((w,h),Image.BILINEAR).rotate(rot,expand=True,resample=Image.BILINEAR)
        if out<1: im2.putalpha(im2.getchannel("A").point(lambda a:int(a*out)))
        cx=540 if ex in("counter","bignum","pulse") else (380 if k%2 else 700)
        cy=1440
        can.alpha_composite(im2,(cx-im2.width//2,cy-im2.height//2))
    return can.convert("RGB")
