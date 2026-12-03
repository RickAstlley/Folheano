# EP05 (como se faz rosca). Fonte horizontal 1920x1080 (2:57) -> vertical 1080x1920.
# Fundo desfocado + painel 1080x900 com zoom lento; textos PT acima, legenda abaixo (caps.ass).
# A legenda chinesa fica embaixo (y > 890): o recorte do painel só usa y < YMAX e ela nunca entra.
# Títulos, etiquetas e a marca "今日原理" (caixas CJK do OCR em boxes.json) saem com inpainting;
# títulos grandes ficam fora do enquadramento sempre que dá (x de cada plano).
import cv2, numpy as np, subprocess, math, json, bisect
W, H, FPS = 1080, 1920, 30
SW, SH = 1920, 1080
PW, PH, PY = 1080, 900, 520          # painel
SRC = 'src_raw.mp4'
FONT = '/home/user/Folheano/projeto/reviews/fonts/Poppins-ExtraBold.ttf'
WORDS = json.load(open('words.json'))
TOTAL = round(WORDS[-1]['e'] + 1.6, 2)
CJK = __import__('re').compile(r'[　-鿿＀-￯]')
YMAX = 880                            # acima da legenda chinesa
BOX = [[t, [b[:5] for b in bx if CJK.search(b[4]) and b[1] < YMAX]] for t, bx in json.load(open('boxes.json'))]
BT = [b[0] for b in BOX]

def at(i):
    return max(0.0, WORDS[i]['s'] - 0.08)
def wi(txt, start=0):
    """índice da primeira palavra (a partir de start) que começa com txt"""
    for i in range(start, len(WORDS)):
        if WORDS[i]['w'].lower().strip('.,?!:…').startswith(txt.lower()): return i
    raise KeyError(txt)

# (palavra-âncora, src_in, src_out, zoom de, zoom até, x de, x até[, y])   x: 0 esquerda .. 1 direita; y: 0 topo .. 1 base
PLAN = [
 ('Essa', 92.0, 94.6, 1.15, 1.30, .50, .50),     # gancho: rolos esmagando a rosca (filmagem real)
 ('esmagada', 86.0, 89.6, 1.00, 1.15, .50, .50), # rosca aparecendo entre os rolos
 ('nasce', 67.0, 69.9, 1.05, 1.20, .50, .50),    # máquina de laminar de verdade
 ('Olha', 2.6, 8.6, 1.00, 1.25, .40, .50),       # parafuso, espiral vermelha
 ('existem', 157.0, 162.6, 1.00, 1.10, .45, .45),# os jeitos (resumo)
 ('clássico', 9.0, 12.0, 1.00, 1.15, .12, .22),  # torno (título à direita fica fora)
 ('peça', 12.0, 17.0, 1.05, 1.20, .45, .45),     # placa gira, ferramenta entra
 ('passo', 19.8, 24.0, 1.00, 1.12, .55, .55),    # passo 2,5 mm
 ('volta', 24.0, 28.6, 1.00, 1.15, .60, .60),    # sulco contínuo
 ('sai', 31.6, 36.6, 1.00, 1.12, .55, .55),      # sai, volta, corta de novo
 ('cada', 36.6, 40.0, 1.10, 1.20, .55, .55),     # mais fundo
 ('flexível', 41.0, 44.7, 1.05, 1.20, .55, .55), # torno de verdade
 ('milhões', 45.8, 48.0, 1.00, 1.15, .50, .50),  # milhares de parafusos
 ('laminação', 48.0, 51.6, 1.00, 1.10, .10, .15),# pente plano (título à direita fica fora)
 ('cilindro', 51.6, 55.0, 1.00, 1.15, .45, .45),
 ('parada', 55.0, 58.8, 1.05, 1.15, .40, .40),   # uma parada, outra desliza
 ('sulcos', 59.0, 63.2, 1.00, 1.15, .45, .45),   # sulcos afundam
 ('material', 63.2, 66.8, 1.10, 1.20, .55, .55), # vira rosca
 ('Nada', 76.0, 78.4, 1.05, 1.20, .50, .50),     # máquina real, sem cavaco
 ('Por', 70.0, 73.0, 1.05, 1.15, .35, .35),      # blank mais fino x parafuso
 ('passada', 73.0, 76.0, 1.00, 1.15, .65, .65),  # uma passada
 ('Troca', 79.2, 84.8, 1.00, 1.12, .20, .25),    # rolos (título à direita fica fora)
 ('grossas', 96.6, 102.6, 1.00, 1.15, .50, .50), # peças longas
 ('dentro', 103.0, 107.2, 1.05, 1.20, .50, .50), # porca cortada
 ('furo', 107.2, 110.8, 1.00, 1.15, .40, .40),   # máquina do macho
 ('macho', 111.0, 116.8, 1.00, 1.15, .50, .50),  # macho entrando
 ('cavaco', 117.0, 120.8, 1.05, 1.20, .55, .55), # cavaco nos canais
 ('Mas', 120.8, 122.6, 1.00, 1.05, .50, .50, 1), # três furos
 ('pequeno', 122.6, 124.4, 1.45, 1.55, .02, .02, 1),  # furo pequeno: macho quebra
 ('Grande', 124.4, 127.6, 1.45, 1.55, .97, .97, 1),   # furo grande: rosca rasa
 ('fresa', 132.6, 136.2, 1.00, 1.12, .62, .62),  # fresa de rosca (título à esquerda fica fora)
 ('gira', 136.4, 140.0, 1.05, 1.20, .50, .50, 1),
 ('desce', 140.0, 145.5, 1.05, 1.20, .50, .50, 1),
 ('mesma', 145.7, 148.9, 1.00, 1.08, .50, .50, 1), # torno x fresa lado a lado
 ('Agora', 89.8, 92.0, 1.05, 1.20, .50, .50),    # rolos de novo
 ('Comenta', 170.6, 172.9, 1.00, 1.12, .50, .50),# parafuso no medidor
 ('segue', 103.0, 105.2, 1.00, 1.15, .50, .50),  # parafuso e porca (a fonte fica preta a partir de 175,5 s)
]
_pos = []; k = 0
for w0, *r in PLAN:
    if len(r) == 6: r.append(0.5)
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
 ('Essa', 2.0, [('NÃO FOI', WH), ('CORTADA', R)], 130, None),
 ('esmagada', 2.4, [('FOI ESMAGADA', Y)], 110, None),
 ('quatro', 2.4, [('4 JEITOS', Y)], 150, None),
 ('torno', 2.4, [('1. TORNO', WH)], 130, None),
 ('dois', 3.0, [('PASSO', WH), ('2,5 MM', Y)], 120, None),
 ('corta', 2.2, [('VÁRIAS', WH), ('PASSADAS', Y)], 115, None),
 ('laminação', 2.6, [('2. LAMINAÇÃO', WH)], 110, None),
 ('cavaco', 2.4, [('ZERO', G), ('CAVACO', WH)], 130, None),
 ('rolos', 2.6, [('+ ROLOS', Y)], 140, None),
 ('macho', 2.6, [('3. MACHO', WH)], 130, None),
 ('pequeno', 1.9, [('FURO PEQUENO', WH), ('QUEBRA', R)], 100, None),
 ('Grande', 2.8, [('FURO GRANDE', WH), ('ROSCA RASA', R)], 100, None),
 ('fresa', 2.6, [('4. FRESA', WH), ('DE ROSCA', Y)], 120, None),
 ('mesma', 1.3, [('MESMA LÓGICA', WH), ('DO TORNO', Y)], 105, None),
 ('esmagado', 2.4, [('ESMAGADO,', Y), ('NÃO CORTADO', WH)], 105, None),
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
def dezh(f, t, crop=None):
    bx = boxes_at(t)
    if not bx: return f
    m = np.zeros(f.shape[:2], np.uint8)
    for x0, y0, x1, y1, t_ in bx:
        if crop and (x1 < crop[0] - 20 or x0 > crop[2] + 20 or y0 > crop[3] + 20): continue
        big = (y1 - y0) > 60                       # títulos grandes (车削, 搓丝...) têm sombra larga
        p = 26 if big else 12
        m[max(0, y0 - p):min(SH, y1 + p), max(0, x0 - p):min(SW, x1 + p)] = 255
    ys, xs = np.nonzero(m)
    if len(ys) == 0: return f
    ya, yb, xa, xb = max(0, ys.min() - 16), min(SH, ys.max() + 16), max(0, xs.min() - 16), min(SW, xs.max() + 16)
    f[ya:yb, xa:xb] = cv2.inpaint(f[ya:yb, xa:xb], m[ya:yb, xa:xb], 9, cv2.INPAINT_TELEA)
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

def crop_box(z, xpos, ypos):
    ch = YMAX / z; cw = ch * PW / PH
    cx = int((SW - cw) * xpos); cy = int((YMAX - ch) * ypos)
    return cx, cy, int(cx + cw), int(cy + ch)
def compose(src, z, xpos, ypos=0.5):
    bw = int(YMAX*W/H); bx = (SW-bw)//2          # fundo só de cima: a legenda chinesa não aparece borrada
    bg = cv2.resize(cv2.resize(src[:YMAX, bx:bx+bw], (54, 96), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    bg = cv2.GaussianBlur(bg, (0, 0), 12)
    fr = (bg.astype(np.float32)*0.42).astype(np.uint8)
    cx, cy, cx1, cy1 = crop_box(z, xpos, ypos)
    panel = cv2.resize(src[cy:cy1, cx:cx1], (PW, PH), interpolation=cv2.INTER_LANCZOS4)
    fr[PY:PY+PH] = panel
    cv2.line(fr, (0, PY-3), (W, PY-3), (60, 201, 255), 6); cv2.line(fr, (0, PY+PH+2), (W, PY+PH+2), (60, 201, 255), 6)
    return fr

def frame_at(t, frames, a, b, t0, t1, z0, z1, x0, x1, yp=0.5):
    u = (t - t0) / max(0.01, t1 - t0)
    nsrc = len(frames); idx = min(nsrc - 1, int(u * (nsrc - 1)))
    ts = a + idx / 30.0
    z = z0 + (z1-z0)*(u*u*(3-2*u))
    z *= 1 + 0.08*max(0, 1 - (t-t0)/0.25)**2
    xp = x0 + (x1-x0)*u
    src = dezh(frames[idx].copy(), ts, crop_box(z, xp, yp))
    fr = grade(compose(src, z, xp, yp))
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
            t0, a, b, z0, z1, x0, x1, yp = SHOTS[k]; t1 = ends[k]; u = (t-t0)/(t1-t0)
            fr = read_range(a + u*(b-a), a + u*(b-a) + 0.05)
            z, xp = z0+(z1-z0)*u, x0+(x1-x0)*u
            src = dezh(fr[0].copy(), a + u*(b-a), crop_box(z, xp, yp))
            out = grade(compose(src, z, xp, yp))
            for (o0, o1, im, oy) in OVER:
                if o0 <= t < o1: paste(out, im, oy, t, o0, o1)
            cv2.imwrite(f'chk/p{t:06.2f}.jpg', out)
        sys.exit()
    import os; TAIL = float(os.environ.get('TAIL', 0))   # TAIL=t: refaz só os planos a partir de t -> base_tail.mp4
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
        '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p',
        'base_tail.mp4' if TAIL else 'base.mp4'],
        stdin=subprocess.PIPE)
    for (t0, a, b, z0, z1, x0, x1, yp), t1 in zip(SHOTS, ends):
        if t0 < TAIL - 0.01: continue
        frames = read_range(a, b); assert len(frames) > 0, (t0, a, b)
        n = int(round(t1*FPS)) - int(round(t0*FPS))
        for j in range(n):
            t = t0 + j/FPS
            fr = frame_at(t, frames, a, b, t0, t1, z0, z1, x0, x1, yp)
            cv2.rectangle(fr, (0, 0), (int(W*t/TOTAL), 10), (60, 201, 255), -1)
            if j < 2 and t0 > 0: fr = cv2.addWeighted(fr, 0.6, np.full_like(fr, 255), 0.4, 0)
            out.stdin.write(fr.tobytes())
        print('shot', round(t0, 2), len(frames), n, flush=True)
    out.stdin.close(); out.wait()
    print('TOTAL', TOTAL)
