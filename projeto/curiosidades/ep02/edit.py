# EP02 (poco de 10 km em Tarim). Fonte horizontal 1280x720 -> vertical 1080x1920:
# fundo desfocado do proprio plano + painel 1080x900 com zoom lento; textos acima, legenda abaixo.
# Marca d'agua "NONO" (x80-240, y44-108) sai com delogo; legenda chinesa (y>612) fica fora do recorte.
# Rotulo chines "10910 米" aparece na fonte em 1.5-3.2 s: fora dos SHOTS.
import cv2, numpy as np, subprocess, math
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
SW, SH, USE = 1280, 720, 612
PW, PH, PY = 1080, 900, 480          # painel
SRC = 'src.mp4'
TOTAL = 78.3
FONT = '/mnt/project-files/reviews/fonts/Poppins-ExtraBold.ttf'

# (inicio no video final, src_in, src_out, zoom de, zoom ate, x de, x ate)
SHOTS = [
 (0.00, 0.0, 1.45, 1.00, 1.15, .5, .5),
 (2.60, 31.2, 34.5, 1.20, 1.05, .5, .5),
 (5.94, 150.3, 153.5, 1.00, 1.15, .3, .6),
 (8.18, 3.3, 6.2, 1.05, 1.20, .5, .5),
 (12.06, 6.3, 9.0, 1.20, 1.00, .5, .5),
 (14.76, 9.0, 12.2, 1.00, 1.15, .4, .6),
 (16.48, 12.3, 15.3, 1.15, 1.00, .5, .5),
 (18.42, 15.3, 20.5, 1.00, 1.18, .6, .4),
 (20.94, 23.8, 27.0, 1.18, 1.00, .5, .5),
 (23.10, 32.4, 35.2, 1.00, 1.15, .5, .5),
 (25.36, 38.7, 42.4, 1.15, 1.00, .5, .5),
 (27.28, 43.9, 47.2, 1.00, 1.18, .5, .5),
 (30.92, 47.2, 52.0, 1.18, 1.00, .5, .5),
 (33.82, 52.0, 56.5, 1.00, 1.15, .5, .5),
 (37.98, 56.5, 59.7, 1.15, 1.00, .5, .5),
 (39.90, 59.7, 65.8, 1.00, 1.18, .5, .5),
 (41.50, 66.5, 69.0, 1.18, 1.05, .5, .5),
 (43.16, 72.0, 75.0, 1.00, 1.15, .3, .7),
 (44.96, 75.0, 79.0, 1.15, 1.00, .5, .5),
 (46.76, 85.5, 89.6, 1.00, 1.15, .6, .4),
 (48.26, 91.9, 95.0, 1.15, 1.00, .5, .5),
 (49.80, 97.6, 102.3, 1.00, 1.15, .5, .5),
 (52.66, 102.4, 104.8, 1.15, 1.00, .5, .5),
 (54.10, 104.8, 107.8, 1.00, 1.15, .5, .5),
 (55.76, 114.1, 117.3, 1.10, 1.00, .5, .5),
 (57.78, 110.4, 114.1, 1.00, 1.12, .5, .5),
 (59.92, 120.3, 126.6, 1.00, 1.18, .5, .5),
 (62.68, 130.2, 132.6, 1.00, 1.15, .5, .5),
 (64.36, 134.9, 137.4, 1.15, 1.00, .5, .5),
 (65.68, 137.4, 140.4, 1.00, 1.15, .5, .5),
 (67.30, 153.8, 157.2, 1.00, 1.12, .4, .6),
 (70.88, 140.4, 145.8, 1.15, 1.00, .5, .5),
 (74.76, 157.2, 161.3, 1.00, 1.20, .5, .5),
]

def font(sz): return ImageFont.truetype(FONT, sz)

def text_img(lines, sz=110, box=None, stroke=10):
    f = font(sz); pad = 36
    ws = [f.getbbox(t, stroke_width=stroke) for t, _ in lines]
    w = max(b[2]-b[0] for b in ws) + pad*2; lh = sz + 24; h = lh*len(lines) + pad*2 - 24
    im = Image.new('RGBA', (w, h), (0,0,0,0)); d = ImageDraw.Draw(im)
    if box: d.rounded_rectangle([0,0,w-1,h-1], 40, fill=box)
    for i, (t, c) in enumerate(lines):
        b = f.getbbox(t, stroke_width=stroke)
        d.text(((w-(b[2]-b[0]))//2 - b[0], pad + i*lh - b[1]), t, font=f, fill=c,
               stroke_width=0 if box else stroke, stroke_fill=(10,10,20))
    return np.array(im)

Y, R, G, WH, DK = (255,201,60), (255,79,79), (120,230,160), (255,255,255), (20,20,30)
TY = 270   # textos acima do painel
OVER = [
 (0.1, 5.9, text_img([('10 KM', Y), ('PRA BAIXO', WH)], 130), TY),
 (6.28, 8.1, text_img([('DESERTO · CHINA', DK)], 70, box=(255,201,60,240)), TY),
 (9.8, 12.0, text_img([('660', Y), ('TONELADAS', WH)], 120), TY),
 (12.78, 14.7, text_img([('82 METROS', Y), ('DE TORRE', WH)], 120), TY),
 (16.98, 18.4, text_img([('+1.000', Y), ('TUBOS', WH)], 120), TY),
 (28.32, 30.9, text_img([('LAMA', Y)], 150), TY),
 (40.4, 43.1, text_img([('TURBINA', Y), ('DE LAMA', WH)], 120), TY),
 (52.66, 54.0, text_img([('POR QUÊ?', R)], 150), TY),
 (62.78, 64.3, text_img([('2025', Y)], 160), TY),
 (65.96, 67.3, text_img([('MUITO', WH), ('PETRÓLEO', G)], 120), TY),
 (69.64, 70.8, text_img([('POÇOS COMUNS', WH), ('6.000 M', WH)], 100), TY),
 (71.52, 74.7, text_img([('ESTE AQUI', WH), ('10.000 M', Y)], 120), TY),
 (74.76, TOTAL, text_img([('SEGUE A PÁGINA', DK)], 76, box=(255,201,60,245)), TY),
]

def ease(x): return 1-(1-x)**3

def paste(fr, im, cy, t, t0, t1):
    a = min(1, (t-t0)/0.18); b = min(1, (t1-t)/0.15); k = max(0, min(a, b))
    p = min(1, (t-t0)/0.22)
    s = 0.6 + 0.4*ease(p) + 0.06*math.sin(p*math.pi)
    h, w = im.shape[:2]; nw, nh = max(2, int(w*s)), max(2, int(h*s))
    if nw > W-40: nh = int(nh*(W-40)/nw); nw = W-40
    im2 = cv2.resize(im, (nw, nh), interpolation=cv2.INTER_AREA)
    x0, y0 = (W-nw)//2, max(0, int(cy - nh/2))
    rgb = im2[..., :3][..., ::-1].astype(np.float32); al = im2[..., 3:4].astype(np.float32)/255*k
    roi = fr[y0:y0+nh, x0:x0+nw].astype(np.float32)
    fr[y0:y0+nh, x0:x0+nw] = (roi*(1-al) + rgb*al).astype(np.uint8)

yy, xx = np.mgrid[0:H, 0:W]
VIG = (1 - 0.45*(((xx-W/2)/(W/2))**2 + ((yy-H/2)/(H/2))**2)/2).clip(0.55, 1)[..., None].astype(np.float32)
rng = np.random.default_rng(7)
LUT = np.clip((np.arange(256)/255.0 - 0.5)*1.12 + 0.5, 0, 1)
LUT = (255*(LUT**1.05)).astype(np.uint8)

def grade(fr):
    fr = cv2.LUT(fr, LUT)
    hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] = np.clip(hsv[..., 1]*1.12, 0, 255)
    fr = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    fr = fr*VIG + rng.normal(0, 3, (H, W, 1)).astype(np.float32)
    return np.clip(fr, 0, 255).astype(np.uint8)

def read_range(a, b):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b-a+0.1), '-i', SRC,
                        '-vf', 'delogo=x=80:y=44:w=162:h=66', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'],
                       capture_output=True).stdout
    n = len(p)//(SW*SH*3)
    return np.frombuffer(p[:n*SW*SH*3], np.uint8).reshape(n, SH, SW, 3)

def compose(src, z, xpos):
    u = src[:USE]
    bw = int(USE*W/H); bx = (SW-bw)//2
    bg = cv2.resize(cv2.resize(u[:, bx:bx+bw], (54, 96), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    bg = cv2.GaussianBlur(bg, (0, 0), 12)
    fr = (bg.astype(np.float32)*0.42).astype(np.uint8)
    ch = USE/z; cw = ch*PW/PH
    cx = int((SW-cw)*xpos); cy = int((USE-ch)/2)
    panel = cv2.resize(u[cy:cy+int(ch), cx:cx+int(cw)], (PW, PH), interpolation=cv2.INTER_LANCZOS4)
    fr[PY:PY+PH] = panel
    cv2.line(fr, (0, PY-3), (W, PY-3), (60, 201, 255), 6); cv2.line(fr, (0, PY+PH+2), (W, PY+PH+2), (60, 201, 255), 6)
    return fr

out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
    '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'base.mp4'],
    stdin=subprocess.PIPE)
ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
for (t0, a, b, z0, z1, x0, x1), t1 in zip(SHOTS, ends):
    frames = read_range(a, b); nsrc = len(frames)
    assert nsrc > 0, (t0, a, b)
    n = int(round(t1*FPS)) - int(round(t0*FPS))
    for j in range(n):
        u = j/max(1, n-1); t = t0 + j/FPS
        z = z0 + (z1-z0)*(u*u*(3-2*u))
        z *= 1 + 0.08*max(0, 1 - (t-t0)/0.25)**2   # soco de zoom no corte
        fr = grade(compose(frames[min(nsrc-1, int(u*(nsrc-1)))], z, x0 + (x1-x0)*u))
        for (o0, o1, im, oy) in OVER:
            if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
        cv2.rectangle(fr, (0, 0), (int(W*t/TOTAL), 10), (60, 201, 255), -1)
        if j < 2 and t0 > 0: fr = cv2.addWeighted(fr, 0.6, np.full_like(fr, 255), 0.4, 0)
        out.stdin.write(fr.tobytes())
    print('shot', t0, nsrc, n, flush=True)
out.stdin.close(); out.wait()
