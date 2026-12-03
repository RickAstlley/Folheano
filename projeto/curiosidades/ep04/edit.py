# EP04 (selecionadora óptica de arroz). Fonte horizontal 1920x1080 (4:11) -> vertical 1080x1920.
# Fundo desfocado + painel 1080x900 com zoom lento; textos PT acima, legenda abaixo (caps.ass).
# Texto chinês (legenda do canto superior esquerdo e etiquetas da cena): caixas do OCR (boxes.json) viram
# máscara das letras (top-hat claro/escuro dentro da caixa) e são apagadas com inpainting.
# A barrinha dourada da legenda (x ~ 60) também sai.
import cv2, numpy as np, subprocess, math, json, bisect
W, H, FPS = 1080, 1920, 30
SW, SH = 1920, 1080
PW, PH, PY = 1080, 900, 520          # painel
SRC = 'src_raw.mp4'
FONT = '/home/user/Folheano/projeto/reviews/fonts/Poppins-ExtraBold.ttf'
WORDS = json.load(open('words.json'))
TOTAL = round(WORDS[-1]['e'] + 1.6, 2)
BOX = json.load(open('boxes.json')); BT = [b[0] for b in BOX]

def at(i):
    return max(0.0, WORDS[i]['s'] - 0.08)
def wi(txt, start=0):
    """índice da primeira palavra (a partir de start) que começa com txt"""
    for i in range(start, len(WORDS)):
        if WORDS[i]['w'].lower().strip('.,?!:…').startswith(txt.lower()): return i
    raise KeyError(txt)

# (palavra-âncora, src_in, src_out, zoom de, zoom até, x de, x até)   x: 0 esquerda .. 1 direita
PLAN = [
 ('Esse', 3.0, 8.6, 1.10, 1.30, .55, .45),        # grão com mancha caindo
 ('caindo', 0.4, 3.0, 1.00, 1.15, .40, .55),     # arroz no ar, câmera
 ('sopro', 8.6, 13.4, 1.05, 1.25, .45, .45),     # um sopro tira o grão
 ('Como', 47.0, 51.5, 1.00, 1.15, .70, .60),     # como enxerga (câmera)
 ('Antigamente', 15.0, 17.6, 1.00, 1.12, .50, .50),
 ('Hoje', 17.6, 22.0, 1.05, 1.20, .50, .50),     # selecionadora na fábrica
 ('várias', 26.3, 30.4, 1.00, 1.15, .50, .50),   # toneladas por hora
 ('arroz', 30.4, 34.6, 1.10, 1.00, .50, .50),    # entra pelo funil
 ('rampa', 34.8, 41.0, 1.00, 1.15, .50, .50),    # rampa inclinada
 ('saída', 41.0, 47.3, 1.00, 1.12, .50, .50),    # sai da rampa, rápido
 ('lê', 51.5, 56.2, 1.05, 1.20, .55, .55),       # linha por linha
 ('empilha', 56.2, 60.2, 1.00, 1.15, .50, .50),  # monta o grão
 ('Tem', 64.5, 73.0, 1.00, 1.12, .55, .55),      # frente e atrás
 ('O', 113.0, 116.5, 1.00, 1.35, .50, .48),      # grão e números de brilho
 ('Arroz', 116.5, 118.8, 1.50, 1.60, .48, .48),  # arroz bom > 200
 ('mancha', 123.0, 125.6, 1.40, 1.50, .95, .95), # mancha < 40 passa do limite
 ('Passou', 126.0, 127.4, 1.15, 1.30, .45, .45), # sopro
 ('pedra', 106.9, 110.2, 1.00, 1.15, .50, .50),  # vidro e pedra
 ('infravermelha', 110.2, 113.2, 1.10, 1.00, .50, .50),
 ('Só', 144.8, 148.9, 1.00, 1.15, .50, .50),     # continua caindo
 ('câmera', 148.9, 156.8, 1.00, 1.12, .50, .50), # câmera em cima, bico embaixo
 ('calcula', 157.0, 160.1, 1.05, 1.20, .50, .50),
 ('cada', 160.1, 166.5, 1.00, 1.15, .50, .50),   # cada bico < 5 mm
 ('abre', 166.5, 172.2, 1.10, 1.00, .50, .50),   # < 1 ms
 ('Como', 172.5, 178.1, 1.00, 1.15, .50, .50),   # velocidades diferentes
 ('sopro', 183.4, 193.5, 1.00, 1.12, .50, .55),  # sopro mais longo
 ('às', 208.5, 218.6, 1.00, 1.15, .50, .50),     # leva grãos bons juntos
 ('É', 218.6, 223.5, 1.05, 1.20, .50, .50),      # de propósito
 ('Por', 233.6, 242.3, 1.00, 1.12, .50, .50),    # passa de novo
 ('até', 242.6, 251.0, 1.00, 1.15, .50, .50),    # quase nada de arroz bom
 ('Você', 0.4, 8.6, 1.15, 1.00, .50, .50),       # CTA
]
_pos = []; k = 0
for w0, *r in PLAN:
    k = wi(w0, k); _pos.append([0.0 if not _pos else at(k), *r]); k += 1
for j, s in enumerate(_pos):                 # velocidade quase natural: no máximo 1,3x
    dur = (_pos[j + 1][0] if j + 1 < len(_pos) else TOTAL) - s[0]
    s[2] = min(s[2], s[1] + dur * 1.3)
SHOTS = [tuple(s) for s in _pos]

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
TY = 300
OV = [  # (palavra, duração, linhas, tamanho, caixa)
 ('caindo', 3.0, [('~4 M/S', Y)], 150, None),
 ('várias', 3.0, [('TONELADAS', Y), ('POR HORA', WH)], 115, None),
 ('décimo', 3.2, [('1/10.000', Y), ('DE SEGUNDO', WH)], 115, None),
 ('frente', 2.6, [('FRENTE', WH), ('+ ATRÁS', Y)], 120, None),
 ('duzentos', 2.2, [('> 200', G)], 160, None),
 ('quarenta', 2.4, [('< 40', R)], 160, None),
 ('infravermelha', 2.6, [('INFRA-', R), ('VERMELHO', WH)], 120, None),
 ('cinco', 2.6, [('< 5 MM', Y)], 150, None),
 ('milésimo', 2.6, [('< 1 MS', Y)], 150, None),
 ('propósito', 3.0, [('MELHOR PERDER', WH), ('UM BOM', G)], 100, None),
 ('rejeitado', 2.6, [('2ª PASSADA', Y)], 120, None),
]
OVER = []; k = 0
for w0, dur, lines, sz, box in OV:
    k = wi(w0, k); t0 = at(k) + 0.05; OVER.append((t0, t0 + dur, text_img(lines, sz, box), TY)); k += 1
OVER.append((at(wi('segue', len(WORDS) - 12)) + 0.05, TOTAL, text_img([('SEGUE A PÁGINA', DK)], 76, box=(255,201,60,245)), TY))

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

# ---- texto chinês fora
K = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))
def boxes_at(t):
    j = bisect.bisect_left(BT, t)
    out = []
    for i in (j - 2, j - 1, j, j + 1):          # caixas dos vizinhos (±0,4 s): pega entrada/saída do texto
        if 0 <= i < len(BOX) and abs(BOX[i][0] - t) <= 0.45: out += BOX[i][1]
    return out
TAG = cv2.cvtColor(cv2.imread('tag_tmpl.png'), cv2.COLOR_BGR2GRAY); TH, TW = TAG.shape
def tags(g):
    """Etiquetas "黑点" que o OCR não leu: acha pela forma (template), até 3 por quadro."""
    r = cv2.matchTemplate(g, TAG, cv2.TM_CCOEFF_NORMED); out = []
    for _ in range(3):
        _, mx, _, (x, y) = cv2.minMaxLoc(r)
        if mx < 0.8: break
        out.append([x, y, x + TW, y + TH, 'tag']); r[max(0, y - TH):y + TH, max(0, x - TW):x + TW] = -1
    return out
def dezh(f, t):
    bx = boxes_at(t) + tags(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY))
    if not bx: return f
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    m = np.zeros(g.shape, np.uint8)
    for x0, y0, x1, y1, t_ in bx:
        big = (y1 - y0) > 34 and t_ != 'tag'        # legenda grande do canto
        pad = 14 if big else 8
        xa, ya, xb, yb = max(0, x0 - pad), max(0, y0 - pad), min(SW, x1 + pad), min(SH, y1 + pad + (60 if big else 0))
        if big:
            r = g[ya:yb, xa:xb]
            th = cv2.morphologyEx(r, cv2.MORPH_TOPHAT, K); bh = cv2.morphologyEx(r, cv2.MORPH_BLACKHAT, K)
            m[ya:yb, xa:xb] |= ((th > 22) | (bh > 30)).astype(np.uint8) * 255
        else:                                       # etiqueta pequena ("黑点", "1980年代"): sai inteira com a pílula
            ext = 150 if any(c in t_ for c in '米秒毫') else 0   # "3.3 米/秒": sai o número junto
            m[max(0, y0 - 16):min(SH, y1 + 16), max(0, x0 - 20 - ext):min(SW, x1 + 20)] = 255
            ra, rb, ca, cb = max(0, y0 - 140), min(SH, y1 + 140), max(0, x0 - 24), min(SW, x1 + 24)
            hsv = cv2.cvtColor(f[ra:rb, ca:cb], cv2.COLOR_BGR2HSV)   # fio e ponto laranja da etiqueta
            org = ((hsv[..., 0] > 8) & (hsv[..., 0] < 30) & (hsv[..., 1] > 120) & (hsv[..., 2] > 140)).astype(np.uint8) * 255
            m[ra:rb, ca:cb] |= cv2.dilate(org, np.ones((5, 5), np.uint8))
        if big and x0 < 260:                        # barrinha dourada à esquerda
            hsv = cv2.cvtColor(f[ya:yb + 40, 20:min(SW, x0)], cv2.COLOR_BGR2HSV)
            gold = ((hsv[..., 0] > 10) & (hsv[..., 0] < 35) & (hsv[..., 1] > 90) & (hsv[..., 2] > 120)).astype(np.uint8) * 255
            m[ya:yb + 40, 20:min(SW, x0)] |= gold[:m[ya:yb + 40, 20:min(SW, x0)].shape[0]]
    m = cv2.dilate(m, np.ones((5, 5), np.uint8))
    ys, xs = np.nonzero(m)
    if len(ys) == 0: return f
    ya, yb, xa, xb = max(0, ys.min() - 12), min(SH, ys.max() + 12), max(0, xs.min() - 12), min(SW, xs.max() + 12)
    f[ya:yb, xa:xb] = cv2.inpaint(f[ya:yb, xa:xb], m[ya:yb, xa:xb], 7, cv2.INPAINT_TELEA)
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

def compose(src, z, xpos):
    bw = int(SH*W/H); bx = (SW-bw)//2
    bg = cv2.resize(cv2.resize(src[:, bx:bx+bw], (54, 96), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    bg = cv2.GaussianBlur(bg, (0, 0), 12)
    fr = (bg.astype(np.float32)*0.42).astype(np.uint8)
    ch = SH/z; cw = ch*PW/PH
    cx = int((SW-cw)*xpos); cy = int((SH-ch)/2)
    panel = cv2.resize(src[cy:cy+int(ch), cx:cx+int(cw)], (PW, PH), interpolation=cv2.INTER_LANCZOS4)
    fr[PY:PY+PH] = panel
    cv2.line(fr, (0, PY-3), (W, PY-3), (60, 201, 255), 6); cv2.line(fr, (0, PY+PH+2), (W, PY+PH+2), (60, 201, 255), 6)
    return fr

def frame_at(t, frames, a, b, t0, t1, z0, z1, x0, x1, j=None):
    u = (t - t0) / max(0.01, t1 - t0)
    nsrc = len(frames); idx = min(nsrc - 1, int(u * (nsrc - 1)))
    ts = a + idx / 24.0
    z = z0 + (z1-z0)*(u*u*(3-2*u))
    z *= 1 + 0.08*max(0, 1 - (t-t0)/0.25)**2
    src = dezh(frames[idx].copy(), ts)
    fr = grade(compose(src, z, x0 + (x1-x0)*u))
    for (o0, o1, im, oy) in OVER:
        if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
    return fr

if __name__ == '__main__':
    import sys
    only = [float(x) for x in sys.argv[1:]]
    ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
    if only:
        import os; os.makedirs('chk', exist_ok=True)
        for t in only:
            k = max(i for i, s in enumerate(SHOTS) if s[0] <= t)
            t0, a, b, z0, z1, x0, x1 = SHOTS[k]; t1 = ends[k]; u = (t-t0)/(t1-t0)
            fr = read_range(a + u*(b-a), a + u*(b-a) + 0.05)
            src = dezh(fr[0].copy(), a + u*(b-a))
            out = grade(compose(src, z0+(z1-z0)*u, x0+(x1-x0)*u))
            for (o0, o1, im, oy) in OVER:
                if o0 <= t < o1: paste(out, im, oy, t, o0, o1)
            cv2.imwrite(f'chk/p{t:06.2f}.jpg', out)
        sys.exit()
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
        '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'base.mp4'],
        stdin=subprocess.PIPE)
    for (t0, a, b, z0, z1, x0, x1), t1 in zip(SHOTS, ends):
        frames = read_range(a, b); assert len(frames) > 0, (t0, a, b)
        n = int(round(t1*FPS)) - int(round(t0*FPS))
        for j in range(n):
            t = t0 + j/FPS
            fr = frame_at(t, frames, a, b, t0, t1, z0, z1, x0, x1)
            cv2.rectangle(fr, (0, 0), (int(W*t/TOTAL), 10), (60, 201, 255), -1)
            if j < 2 and t0 > 0: fr = cv2.addWeighted(fr, 0.6, np.full_like(fr, 255), 0.4, 0)
            out.stdin.write(fr.tobytes())
        print('shot', round(t0, 2), len(frames), n, flush=True)
    out.stdin.close(); out.wait()
    print('TOTAL', TOTAL)
