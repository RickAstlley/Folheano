# Contact sheets for reading: drop uniform rows, 4 columns at half scale. Labels = slice index + y.
import numpy as np, glob
from PIL import Image, ImageDraw, ImageFont
F=ImageFont.truetype("../fonts/Poppins-Bold.ttf",20)
rows=[]  # (img_row_array, slice, y)
for p in sorted(glob.glob("pages/*.webp")):
    n=int(p.split("/")[-1][:-5]); a=np.asarray(Image.open(p).convert("RGB").resize((400,None) if False else (400,Image.open(p).height//2)))
    keep=a.std(axis=(1,2))>6
    for y in range(a.shape[0]):
        if keep[y]: rows.append((a[y],n,y*2))
H=1568; cols=4; per=H*cols; k=0
for s in range(0,len(rows),per):
    sh=Image.new("RGB",(cols*410,H),"white"); d=ImageDraw.Draw(sh)
    for c in range(cols):
        chunk=rows[s+c*H:s+(c+1)*H]
        if not chunk: break
        arr=np.stack([r[0] for r in chunk]); sh.paste(Image.fromarray(arr),(c*410,0))
        last=None
        for i,(_,n,y) in enumerate(chunk):
            if n!=last or i%300==0: d.text((c*410+2,i),f"{n}:{y}",font=F,fill=(255,0,0),stroke_width=2,stroke_fill="white"); last=n
    sh.save(f"sheets/s{k:02d}.jpg",quality=75); k+=1
print(len(rows),k)
