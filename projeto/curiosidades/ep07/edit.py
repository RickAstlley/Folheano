# EP07 (por dentro do submarino nuclear). Fonte horizontal 1920x1080 (5:06) -> vertical 1080x1920. Base: EP05.
# Fundo desfocado + painel 1080x900 com zoom lento; textos PT acima, legenda abaixo (caps.ass).
# A legenda chinesa fica embaixo (y > 890): o recorte do painel só usa y < YMAX e ela nunca entra.
# Etiquetas chinesas e em inglês (Trim tank, reactor, US$5.0 billion...) saem com inpainting (a caixa colorida inteira);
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
import re
LAT = re.compile(r'[A-Za-z]{2,}'); UNIT = re.compile(r'^[\d.,+\s]*(m|cm)$')
def tira(tx): return CJK.search(tx) or (LAT.search(tx) and not UNIT.match(tx.strip()))
BOX = [[t, [b[:5] for b in bx if tira(b[4]) and b[1] < YMAX]] for t, bx in json.load(open('boxes.json'))]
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
 ('Esse', 0.0, 3.0, 1.00, 1.15, .50, .50),        # gancho: míssil saindo da água
 ('não', 29.4, 32.0, 1.00, 1.12, .50, .50),       # casco fechado, sem janela
 ('Então', 228.0, 231.2, 1.00, 1.12, .50, .50),   # corte com a tripulação (145)
 ('Esse', 2.0, 5.4, 1.00, 1.12, .50, .50),        # classe Virginia
 ('São', 5.4, 7.8, 1.00, 1.10, .50, .50),         # 114,8 m
 ('mais', 7.8, 10.2, 1.00, 1.10, .50, .50),       # maior que um campo
 ('pesa', 15.2, 18.6, 1.00, 1.12, .50, .50),      # 5 mil carros
 ('Mas', 27.0, 31.4, 1.00, 1.10, .50, .50),       # tão pesado
 ('Na', 35.6, 40.6, 1.00, 1.10, .50, .50),        # tanques de lastro
 ('descer', 40.8, 45.3, 1.00, 1.10, .60, .60),    # respiro abre
 ('sai', 45.4, 51.0, 1.00, 1.10, .60, .60),       # ar sai, mar entra
 ('fica', 51.2, 56.0, 1.00, 1.10, .50, .50),      # afunda
 ('subir', 57.4, 62.0, 1.00, 1.10, .60, .60),     # fecha o respiro, ar comprimido
 ('empurra', 62.2, 66.0, 1.00, 1.10, .60, .60),   # água sai
 ('submarino', 66.2, 69.8, 1.00, 1.10, .50, .50),      # sobe
 ('sem', 107.2, 112.0, 1.00, 1.10, .50, .50),     # sem janela
 ('periscópio', 114.4, 119.2, 1.00, 1.10, .50, .50),  # periscópio antigo
 ('dois', 119.4, 126.0, 1.00, 1.10, .50, .50),    # mastros com câmera
 ('mostram', 127.8, 131.8, 1.00, 1.10, .50, .50), # telas
 ('Mas', 132.4, 136.0, 1.00, 1.10, .50, .50),     # só na superfície
 ('Lá', 139.8, 146.4, 1.00, 1.10, .50, .50),      # sonar
 ('quase', 149.8, 153.4, 1.00, 1.10, .50, .50),   # só escuta
 ('ar', 242.9, 247.4, 1.00, 1.10, .50, .50),      # e o ar?
 ('máquina', 247.5, 253.6, 1.00, 1.10, .50, .50), # eletrólise
 ('vai', 253.7, 257.4, 1.00, 1.10, .50, .50),     # oxigênio vai pros corredores
 ('Outra', 261.0, 268.0, 1.00, 1.10, .50, .50),   # depurador de CO2
 ('quem', 273.5, 279.6, 1.00, 1.10, .50, .50),    # reator
 ('calor', 286.0, 293.0, 1.00, 1.10, .50, .50),   # vapor
 ('turbina', 294.9, 301.0, 1.00, 1.10, .50, .50), # turbina, eixo e hélice
 ('Comenta', 231.4, 236.8, 1.00, 1.10, .50, .50), # beliches
 ('segue', 304.0, 306.1, 1.00, 1.10, .50, .50),   # submarinos na superfície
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
 ('Esse', 3.6, [('US$ 5 BILHÕES', Y)], 120, None),
 ('janela', 1.6, [('ZERO', R), ('JANELAS', WH)], 130, None),
 ('cento', 2.6, [('145 PESSOAS', WH)], 115, None),
 ('quase', 2.6, [('114,8 METROS', Y)], 120, None),
 ('cinco', 1.8, [('= 5 MIL CARROS', WH)], 105, None),
 ('lastro', 2.6, [('TANQUES', WH), ('DE LASTRO', B)], 120, None),
 ('descer', 2.4, [('DESCER:', WH), ('ENTRA ÁGUA', B)], 115, None),
 ('subir', 2.6, [('SUBIR:', WH), ('ENTRA AR', Y)], 120, None),
 ('periscópio', 2.4, [('SEM', WH), ('PERISCÓPIO', R)], 120, None),
 ('câmera', 2.4, [('CÂMERA +', WH), ('INFRAVERMELHO', Y)], 100, None),
 ('som', 2.4, [('SONAR', B)], 140, None),
 ('escutam', 1.8, [('SÓ ESCUTA', G)], 120, None),
 ('quebra', 3.0, [('ÁGUA VIRA', WH), ('OXIGÊNIO', B)], 115, None),
 ('carbônico', 2.4, [('FILTRO DE', WH), ('GÁS CARBÔNICO', Y)], 95, None),
 ('reator', 2.6, [('REATOR', R), ('NUCLEAR', WH)], 125, None),
 ('aguentaria', 1.9, [('VOCÊ', WH), ('AGUENTARIA?', Y)], 115, None),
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
def plate(f, x0, y0, x1, y1, tol=38, lim=140):
    """se o texto está numa caixa de cor chapada, devolve o retângulo da caixa"""
    xa, ya, xb, yb = max(0, x0 - 6), max(0, y0 - 6), min(SW, x1 + 6), min(SH, y1 + 6)
    reg = f[ya:yb, xa:xb].astype(np.int16)
    ring = np.concatenate([reg[:4].reshape(-1, 3), reg[-4:].reshape(-1, 3), reg[:, :4].reshape(-1, 3), reg[:, -4:].reshape(-1, 3)])
    c = np.median(ring, 0)
    if (np.abs(ring - c).max(1) < tol).mean() < 0.75: return x0, y0, x1, y1
    if not (c.max() - c.min() > 80 or c.max() < 45): return x0, y0, x1, y1   # só etiqueta colorida ou preta (não o casco cinza)
    ok = lambda px: (np.abs(px.astype(np.int16).reshape(-1, 3) - c).max(1) < tol).mean() > 0.5
    while ya > 0 and y0 - ya < lim and ok(f[ya - 1, xa:xb]): ya -= 1
    while yb < SH and yb - y1 < lim and ok(f[yb, xa:xb]): yb += 1
    while xa > 0 and x0 - xa < lim and ok(f[ya:yb, xa - 1]): xa -= 1
    while xb < SW and xb - x1 < lim and ok(f[ya:yb, xb]): xb += 1
    return xa, ya, xb, yb
def dezh(f, t, crop=None):
    bx = boxes_at(t)
    if not bx: return f
    m = np.zeros(f.shape[:2], np.uint8)
    for x0, y0, x1, y1, t_ in bx:
        if crop and (x1 < crop[0] - 260 or x0 > crop[2] + 260 or y0 > crop[3] + 200): continue
        if re.search(r'EXPL|WORK|ODED|ORKS', t_.upper()): continue   # marca pintada na torre do modelo 3D: fica (não é chinês; apagar borrava)
        big = (y1 - y0) > 60
        p = 26 if big else 12
        x0, y0, x1, y1 = plate(f, x0, y0, x1, y1)  # etiqueta com fundo chapado (amarelo/preto/azul): apaga a caixa inteira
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
