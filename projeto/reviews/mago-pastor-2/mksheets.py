# Contact sheets for reading: drop uniform rows, 4 columns at half scale. Labels = global y. rowmap.npy: sheet row -> global y.
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from strip import P, OFF
F=ImageFont.truetype("../fonts/Poppins-Bold.ttf",20)
rows=[]
for n,p in enumerate(P):
    im=Image.open(p).convert("RGB"); a=np.asarray(im.resize((360,im.height//2)))
    keep=a.std(axis=(1,2))>6
    for y in range(a.shape[0]):
        if keep[y]: rows.append((a[y],OFF[n]+y*2))
H=1568; cols=4; per=H*cols; k=0
np.save("rowmap.npy",np.array([r[1] for r in rows]))
for s in range(0,len(rows),per):
    sh=Image.new("RGB",(cols*370,H),"white"); d=ImageDraw.Draw(sh)
    for c in range(cols):
        chunk=rows[s+c*H:s+(c+1)*H]
        if not chunk: break
        sh.paste(Image.fromarray(np.stack([r[0] for r in chunk])),(c*370,0))
        for i in range(0,len(chunk),200): d.text((c*370+2,i),f"{i}|{chunk[i][1]}",font=F,fill=(255,0,0),stroke_width=2,stroke_fill="white")
    sh.save(f"sheets/s{k:02d}.jpg",quality=78); k+=1
print(len(rows),k)
