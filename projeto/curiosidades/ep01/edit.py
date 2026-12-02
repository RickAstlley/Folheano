# Monta base.mp4 (sem audio) a partir de clean.mp4: planos reordenados e retimados na narracao,
# recorte novo com zoom lento (corta a faixa da legenda chinesa, y>1455), soco de zoom no corte,
# cor, vinheta, grao, barra de progresso e textos na tela.
import cv2, numpy as np, subprocess, math
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
SRC = 'clean.mp4'
BOTTOM = 1455          # rotulos chineses na cena (射击孔 23-24 s, 三阳关 31.3-32.3, 手扒岩 43.8-44.6, 亮梯子 68, 鱼木寨 93.4+) ficam fora dos SHOTS; nada abaixo disso no recorte (legenda chinesa em y 1460-1535)
TOTAL = 72.4
FONT = '/mnt/project-files/reviews/fonts/Poppins-ExtraBold.ttf'

# (inicio no video final, src_in, src_out, zoom de, zoom ate, x de, x ate)  x = 0..1 posicao horizontal do recorte
SHOTS = [
 (0.00, 84.0, 86.6, 1.55, 1.38, .5, .5),
 (2.00, 87.0, 90.0, 1.38, 1.50, .3, .6),
 (4.26, 0.0, 2.6, 1.36, 1.52, .5, .4),
 (7.20, 9.3, 12.0, 1.50, 1.36, .6, .4),
 (10.16, 6.6, 9.2, 1.40, 1.55, .5, .5),
 (12.00, 11.0, 14.0, 1.36, 1.48, .2, .7),
 (14.98, 14.0, 17.2, 1.48, 1.36, .5, .5),
 (17.30, 17.5, 21.5, 1.36, 1.50, .5, .5),
 (19.76, 21.6, 23.0, 1.50, 1.38, .5, .5),
 (21.70, 24.5, 28.8, 1.38, 1.52, .4, .6),
 (24.78, 29.0, 31.2, 1.36, 1.46, .6, .4),
 (26.40, 32.5, 34.5, 1.46, 1.36, .4, .6),
 (28.14, 35.7, 39.0, 1.50, 1.36, .3, .5),
 (31.40, 39.0, 43.7, 1.36, 1.46, .5, .5),
 (34.94, 44.6, 48.0, 1.36, 1.50, .5, .5),
 (38.90, 48.0, 51.4, 1.50, 1.38, .3, .7),
 (41.70, 51.4, 56.0, 1.38, 1.52, .6, .4),
 (43.50, 56.5, 60.0, 1.36, 1.48, .5, .5),
 (46.40, 60.0, 63.0, 1.48, 1.36, .4, .6),
 (48.50, 63.4, 67.4, 1.36, 1.50, .5, .5),
 (50.28, 80.9, 82.6, 1.36, 1.50, .5, .5),
 (53.90, 82.4, 86.2, 1.45, 1.36, .5, .5),
 (58.18, 86.2, 88.4, 1.36, 1.50, .4, .6),
 (61.40, 88.4, 90.6, 1.50, 1.38, .5, .5),
 (64.80, 91.0, 93.2, 1.36, 1.55, .5, .5),
 (67.90, 75.5, 79.8, 1.55, 1.36, .5, .5),
]

def font(sz): return ImageFont.truetype(FONT, sz)

def text_img(lines, sz=110, box=None, stroke=10):
    """lines: [(texto, cor)] uma por linha. Retorna RGBA."""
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
# (inicio, fim, imagem, centro y)
OVER = [
 (0.15, 4.15, text_img([('1 PEIXE', Y), ('VS', WH), ('1 EXÉRCITO', R)], 130), 420),
 (5.26, 9.9, text_img([('YUMUZHAI · CHINA', DK)], 64, box=(255,201,60,240)), 300),
 (12.9, 14.9, text_img([('CENTENAS', WH), ('DE METROS', Y)], 110), 360),
 (17.88, 19.7, text_img([('+5 METROS', Y), ('DE PEDRA', WH)], 120), 360),
 (20.7, 24.7, text_img([('9 BURACOS', Y)], 120), 300),
 (30.18, 34.9, text_img([('QUASE 90°', Y)], 130), 330),
 (38.08, 40.2, text_img([('FOME?', R)], 150), 380),
 (45.2, 50.2, text_img([('28 DEGRAUS', Y), ('NO AR', WH)], 120), 340),
 (55.6, 58.1, text_img([('O PEIXE', Y)], 150), 360),
 (59.88, 61.4, text_img([('ÁGUA: SIM', G), ('COMIDA: SIM', G)], 110), 360),
 (65.6, 67.9, text_img([('"YU" = PEIXE', Y)], 120), 360),
 (68.06, TOTAL, text_img([('SEGUE A PÁGINA', DK)], 76, box=(255,201,60,245)), 330),
]

def ease(x): return 1-(1-x)**3

def paste(fr, im, cy, t, t0, t1):
    a = min(1, (t-t0)/0.18); b = min(1, (t1-t)/0.15); k = max(0, min(a, b))
    p = min(1, (t-t0)/0.22)
    s = 0.6 + 0.4*ease(p) + 0.06*math.sin(p*math.pi)
    h, w = im.shape[:2]; nw, nh = max(2, int(w*s)), max(2, int(h*s))
    if nw > W-40: nh = int(nh*(W-40)/nw); nw = W-40
    im2 = cv2.resize(im, (nw, nh), interpolation=cv2.INTER_AREA)
    x0, y0 = (W-nw)//2, int(cy - nh/2)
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
    hsv[..., 1] = np.clip(hsv[..., 1]*1.15, 0, 255)
    fr = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    fr[..., 0] *= 0.97; fr[..., 2] *= 1.03            # leve calor
    fr = fr*VIG + rng.normal(0, 3, (H, W, 1)).astype(np.float32)   # grao tambem disfarca o inpaint
    return np.clip(fr, 0, 255).astype(np.uint8)

def read_range(a, b):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b-a+0.1), '-i', SRC,
                        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    n = len(p)//(W*H*3)
    return np.frombuffer(p[:n*W*H*3], np.uint8).reshape(n, H, W, 3)

out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
    '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'base.mp4'],
    stdin=subprocess.PIPE)
ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
for (t0, a, b, z0, z1, x0, x1), t1 in zip(SHOTS, ends):
    frames = read_range(a, b); nsrc = len(frames)
    n = int(round(t1*FPS)) - int(round(t0*FPS))
    for j in range(n):
        u = j/max(1, n-1); t = t0 + j/FPS
        src = frames[min(nsrc-1, int(u*(nsrc-1)))]
        z = z0 + (z1-z0)*(u*u*(3-2*u))
        z *= 1 + 0.08*max(0, 1 - (t-t0)/0.25)**2   # soco de zoom no corte
        cw, ch = int(W/z), int(H/z)
        cx = int((W-cw)*(x0 + (x1-x0)*u)); cy = max(0, BOTTOM-ch-10)
        fr = cv2.resize(src[cy:cy+ch, cx:cx+cw], (W, H), interpolation=cv2.INTER_LANCZOS4)
        fr = grade(fr)
        for (o0, o1, im, oy) in OVER:
            if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
        cv2.rectangle(fr, (0, 0), (int(W*t/TOTAL), 10), (60, 201, 255), -1)   # barra de progresso
        if j < 2 and t0 > 0: fr = cv2.addWeighted(fr, 0.6, np.full_like(fr, 255), 0.4, 0)  # flash curto no corte
        out.stdin.write(fr.tobytes())
    print('shot', t0, nsrc, n, flush=True)
out.stdin.close(); out.wait()
