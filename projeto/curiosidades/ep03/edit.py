# EP03 (compensador síncrono / apagão ibérico). Fonte horizontal 1920x1080 (6:14) -> vertical 1080x1920, 2:44.
# Fundo desfocado do próprio plano + painel 1080x700 com zoom lento; textos PT acima, legenda abaixo (caps.ass).
# Legenda chinesa (y > 945) e títulos chineses do topo (y < 150) ficam fora do recorte.
# Marca d'água "我是五月": a fixa (canto sup. dir.) fica fora do recorte; a flutuante é achada por
# template (gradiente) quadro a quadro e apagada com inpainting.
import cv2, numpy as np, subprocess, math, json
W, H, FPS = 1080, 1920, 30
SW, SH = 1920, 1080
UY0, UY1 = 150, 945                 # faixa útil da fonte
PW, PH, PY = 1080, 700, 560          # painel
SRC = 'src_raw.mp4'
FONT = '/home/user/Folheano/projeto/reviews/fonts/Poppins-ExtraBold.ttf'
WORDS = json.load(open('words.json'))
TOTAL = round(WORDS[-1]['e'] + 1.6, 2)

def at(p, i):
    ws = [w for w in WORDS if w['p'] == p]
    return max(0.0, ws[i]['s'] - 0.08)

# (parte, palavra-âncora, src_in, src_out, zoom de, zoom até, x de, x até)
PLAN = [
 (1, 0,   4.6,  10.5, 1.00, 1.18, .50, .50),   # máquina 300 t
 (1, 15,  0.0,   2.6, 1.15, 1.00, .50, .50),   # não gera energia
 (1, 24, 11.2,  15.0, 1.00, 1.15, .50, .50),   # por que pagar
 (1, 32, 24.2,  27.5, 1.05, 1.20, .30, .55),   # mapa Espanha/Portugal
 (1, 41, 27.5,  31.0, 1.20, 1.05, .55, .50),   # 28/04/2025
 (1, 49, 30.5,  35.5, 1.00, 1.15, .50, .50),   # cidade apagada
 (1, 61, 36.0,  39.5, 1.00, 1.20, .50, .50),   # cobre / 50 Hz
 (1, 70, 39.5,  43.5, 1.15, 1.00, .50, .50),   # corrente alternada
 (1, 77, 44.0,  50.0, 1.00, 1.15, .45, .60),   # engrenagens
 (1, 91, 53.0,  59.5, 1.15, 1.00, .50, .50),   # curto-circuito
 (1, 104, 61.5, 69.0, 1.00, 1.15, .50, .50),   # ar-condicionado / cidade
 (1, 115, 71.0, 80.5, 1.10, 1.00, .50, .60),   # freio / 49,48 Hz
 (1, 126, 81.5, 89.5, 1.00, 1.15, .50, .50),   # 49 Hz
 (1, 139, 90.5, 99.5, 1.10, 1.00, .55, .50),   # 47,5 Hz turbina
 (1, 154, 100.0, 108.0, 1.00, 1.15, .40, .60), # dominó
 (2, 0,  108.5, 117.0, 1.00, 1.15, .50, .50),  # baterias / solar
 (2, 16, 120.0, 128.0, 1.10, 1.00, .50, .50),  # chip atrasado
 (2, 35, 128.0, 132.5, 1.00, 1.15, .50, .50),  # tensão / desliga
 (2, 47, 24.0,  27.5, 1.25, 1.35, .35, .30),  # meio-dia >60%
 (2, 67, 132.5, 136.5, 1.15, 1.30, .50, .60),  # overvolt / trip
 (2, 78, 150.0, 156.0, 1.00, 1.15, .50, .50),  # o compensador
 (2, 86, 156.0, 163.0, 1.15, 1.00, .50, .50),  # gerador sem caldeira
 (2, 95, 163.0, 167.5, 1.00, 1.12, .45, .50),  # 200 t / corte
 (2, 105, 167.5, 171.5, 1.10, 1.00, .50, .50), # rotor 100 t
 (2, 117, 171.5, 177.0, 1.00, 1.15, .50, .50), # 3000 rpm
 (3, 0,  178.0, 187.0, 1.00, 1.15, .50, .50),  # instante zero
 (3, 16, 188.0, 191.5, 1.00, 1.15, .45, .55),  # 600 km/h
 (3, 26, 191.5, 199.0, 1.10, 1.00, .50, .50),  # devolve energia
 (3, 42, 199.5, 205.0, 1.00, 1.15, .50, .50),  # segurar a tensão
 (3, 47, 214.0, 223.0, 1.00, 1.15, .50, .50),  # 5 a 8x corrente
 (3, 61, 235.5, 243.5, 1.10, 1.00, .50, .50),  # absorve excesso
 (3, 73, 243.5, 247.0, 1.00, 1.12, .50, .50),  # primeiro segundo
 (3, 78, 109.5, 116.0, 1.10, 1.00, .50, .50),  # baterias e térmicas
 (3, 85, 44.0,  50.0, 1.15, 1.00, .60, .40),  # volta aos 50 Hz (engrenagens)
 (3, 101, 279.0, 287.0, 1.00, 1.15, .50, .50), # construir: rotor 30x
 (3, 118, 287.0, 297.0, 1.10, 1.00, .50, .50), # 5000 G
 (3, 136, 297.0, 305.0, 1.00, 1.15, .50, .50), # anéis
 (3, 145, 316.0, 334.0, 1.00, 1.10, .50, .50), # água ultrapura
 (3, 162, 350.5, 361.0, 1.00, 1.12, .50, .50), # chips x aço
 (3, 174, 171.5, 177.0, 1.10, 1.00, .50, .50), # aço girando (3000 rpm)
 (3, 187, 156.0, 162.0, 1.15, 1.00, .50, .50),  # CTA na máquina
]
YPOS = {}                                    # (parte, palavra): posição vertical do recorte, 0 topo .. 1 base
SHOTS = [(0.0 if k == 0 else at(p, i), a, b, z0, z1, x0, x1, YPOS.get((p, i), .5)) for k, (p, i, a, b, z0, z1, x0, x1) in enumerate(PLAN)]

from PIL import Image, ImageDraw, ImageFont
def text_img(lines, sz=110, box=None, stroke=10):
    f = ImageFont.truetype(FONT, sz); pad = 36
    ws = [f.getbbox(t, stroke_width=stroke) for t, _ in lines]
    w = max(b[2]-b[0] for b in ws) + pad*2; lh = sz + 24; h = lh*len(lines) + pad*2 - 24
    im = Image.new('RGBA', (w, h), (0,0,0,0)); d = ImageDraw.Draw(im)
    if box: d.rounded_rectangle([0,0,w-1,h-1], 40, fill=box)
    for i, (t, c) in enumerate(lines):
        b = f.getbbox(t, stroke_width=stroke)
        d.text(((w-(b[2]-b[0]))//2 - b[0], pad + i*lh - b[1]), t, font=f, fill=c,
               stroke_width=0 if box else stroke, stroke_fill=(10,10,20))
    return np.array(im)

Y, R, G, WH, DK, B = (255,201,60), (255,79,79), (120,230,160), (255,255,255), (20,20,30), (110,190,255)
TY = 330
def ov(p, i, dur, lines, sz=120, box=None):
    t0 = at(p, i) + 0.05
    return (t0, t0 + dur, text_img(lines, sz, box), TY)
OVER = [
 ov(1, 0, 4.6, [('300', Y), ('TONELADAS', WH)], 130),
 ov(1, 16, 2.6, [('ZERO', R), ('ENERGIA', WH)], 130),
 ov(1, 41, 3.0, [('28/04/2025', Y)], 120),
 ov(1, 52, 3.4, [('+50 MILHÕES', Y), ('SEM LUZ', WH)], 110),
 ov(1, 68, 2.4, [('50 Hz', G)], 170),
 ov(1, 126, 3.2, [('49 Hz', Y)], 170),
 ov(1, 139, 3.4, [('47,5 Hz', R)], 160),
 ov(2, 18, 2.4, [('2 PONTOS', WH), ('FRACOS', R)], 120),
 ov(2, 54, 3.2, [('MEIO-DIA', WH), ('SOL + VENTO', Y)], 110),
 ov(2, 74, 2.6, [('APAGÃO', R)], 150),
 ov(2, 83, 3.2, [('COMPENSADOR', Y), ('SÍNCRONO', WH)], 105),
 ov(2, 95, 3.0, [('+200 T', Y), ('AÇO E COBRE', WH)], 115),
 ov(2, 107, 3.2, [('ROTOR', WH), ('~100 T', Y)], 125),
 ov(2, 129, 3.2, [('3.000', Y), ('RPM', WH)], 140),
 ov(3, 0, 2.6, [('TRUQUE 1', DK)], 80, box=(255,201,60,240)),
 ov(3, 22, 3.0, [('+600 KM/H', Y)], 130),
 ov(3, 42, 2.4, [('TRUQUE 2', DK)], 80, box=(255,201,60,240)),
 ov(3, 54, 3.2, [('5 A 8x', Y), ('A CORRENTE', WH)], 120),
 ov(3, 76, 2.2, [('1º SEGUNDO', Y)], 120),
 ov(3, 109, 3.4, [('30x MAIS', Y), ('RÁPIDO', WH)], 120),
 ov(3, 123, 3.6, [('5.000 G', R)], 160),
 ov(3, 155, 3.2, [('ÁGUA', B), ('ULTRAPURA', WH)], 120),
 ov(3, 189, 2.8, [('CHIP', B), ('OU AÇO?', Y)], 130),
 (at(3, 197) + 0.05, TOTAL, text_img([('SEGUE A PÁGINA', DK)], 76, box=(255,201,60,245)), TY),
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

# ---- marca d'água flutuante
TM = cv2.cvtColor(cv2.imread('wm_tmpl.png'), cv2.COLOR_BGR2GRAY)
def grad(x):
    x = cv2.GaussianBlur(x, (3, 3), 0).astype(np.float32)
    return cv2.magnitude(cv2.Sobel(x, cv2.CV_32F, 1, 0), cv2.Sobel(x, cv2.CV_32F, 0, 1))
TG = grad(TM); th, tw = TM.shape
NZ = np.random.default_rng(1).random((SH, SW)).astype(np.float32)*2   # ruído: evita falso 1.0 em área lisa
def dewm(f):
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    r = cv2.matchTemplate(grad(g) + NZ, TG, cv2.TM_CCOEFF_NORMED)
    r[:140, 1650:] = -1                       # a marca fixa do canto já fica fora do recorte
    _, mx, _, (X, Yy) = cv2.minMaxLoc(r)
    if mx < 0.55: return f
    pad = 6
    ya, yb, xa, xb = max(0, Yy-24), min(SH, Yy+th+24), max(0, X-24), min(SW, X+tw+24)
    roi = f[ya:yb, xa:xb]
    m = np.zeros(roi.shape[:2], np.uint8)
    m[max(0, Yy-ya-pad):Yy-ya+th+pad, max(0, X-xa-pad):X-xa+tw+pad] = 255
    f[ya:yb, xa:xb] = cv2.inpaint(roi, m, 7, cv2.INPAINT_TELEA)
    return f

yy, xx = np.mgrid[0:H, 0:W]
VIG = (1 - 0.45*(((xx-W/2)/(W/2))**2 + ((yy-H/2)/(H/2))**2)/2).clip(0.55, 1)[..., None].astype(np.float32)
rng = np.random.default_rng(7)
LUT = np.clip((np.arange(256)/255.0 - 0.5)*1.10 + 0.5, 0, 1)
LUT = (255*(LUT**1.04)).astype(np.uint8)

def grade(fr):
    fr = cv2.LUT(fr, LUT).astype(np.float32)
    fr = fr*VIG + rng.normal(0, 2.5, (H, W, 1)).astype(np.float32)
    return np.clip(fr, 0, 255).astype(np.uint8)

def read_range(a, b):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b-a+0.1), '-i', SRC,
                        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    n = len(p)//(SW*SH*3)
    return np.frombuffer(p[:n*SW*SH*3], np.uint8).reshape(n, SH, SW, 3)

def compose(src, z, xpos, ypos=.5):
    u = src[UY0:UY1]; UH = UY1-UY0
    bw = int(UH*W/H); bx = (SW-bw)//2
    bg = cv2.resize(cv2.resize(u[:, bx:bx+bw], (54, 96), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    bg = cv2.GaussianBlur(bg, (0, 0), 12)
    fr = (bg.astype(np.float32)*0.42).astype(np.uint8)
    ch = UH/z; cw = ch*PW/PH
    cx = int((SW-cw)*xpos); cy = int((UH-ch)*ypos)
    panel = cv2.resize(u[cy:cy+int(ch), cx:cx+int(cw)], (PW, PH), interpolation=cv2.INTER_LANCZOS4)
    fr[PY:PY+PH] = panel
    cv2.line(fr, (0, PY-3), (W, PY-3), (60, 201, 255), 6); cv2.line(fr, (0, PY+PH+2), (W, PY+PH+2), (60, 201, 255), 6)
    return fr

if __name__ == '__main__':
    import sys
    only = [float(x) for x in sys.argv[1:]]   # tempos para prévia (quadros soltos)
    if only:
        ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
        for t in only:
            k = max(i for i, s in enumerate(SHOTS) if s[0] <= t)
            t0, a, b, z0, z1, x0, x1, yp = SHOTS[k]; t1 = ends[k]; u = (t-t0)/(t1-t0)
            fr = read_range(a + u*(b-a), a + u*(b-a) + 0.05)[0].copy()
            fr = grade(compose(dewm(fr), z0+(z1-z0)*u, x0+(x1-x0)*u, yp))
            for (o0, o1, im, oy) in OVER:
                if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
            cv2.imwrite(f'chk/p{t:06.2f}.jpg', fr)
        sys.exit()
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
        '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'base.mp4'],
        stdin=subprocess.PIPE)
    ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
    for (t0, a, b, z0, z1, x0, x1, yp), t1 in zip(SHOTS, ends):
        frames = read_range(a, b); nsrc = len(frames)
        assert nsrc > 0, (t0, a, b)
        n = int(round(t1*FPS)) - int(round(t0*FPS))
        for j in range(n):
            u = j/max(1, n-1); t = t0 + j/FPS
            z = z0 + (z1-z0)*(u*u*(3-2*u))
            z *= 1 + 0.08*max(0, 1 - (t-t0)/0.25)**2   # soco de zoom no corte
            src = dewm(frames[min(nsrc-1, int(u*(nsrc-1)))].copy())
            fr = grade(compose(src, z, x0 + (x1-x0)*u, yp))
            for (o0, o1, im, oy) in OVER:
                if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
            cv2.rectangle(fr, (0, 0), (int(W*t/TOTAL), 10), (60, 201, 255), -1)
            if j < 2 and t0 > 0: fr = cv2.addWeighted(fr, 0.6, np.full_like(fr, 255), 0.4, 0)
            out.stdin.write(fr.tobytes())
        print('shot', round(t0, 2), nsrc, n, flush=True)
    out.stdin.close(); out.wait()
    print('TOTAL', TOTAL)
