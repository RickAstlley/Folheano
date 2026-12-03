# EP06 (numeração das rodovias dos EUA). Fonte vertical 1440x2560 60 fps (1:43) -> 1080x1920 30 fps no tempo da narração.
# Limpeza de cada quadro (na resolução da fonte):
#  - legenda chinesa de baixo: máscara das letras (top-hat claro/escuro) nas caixas do OCR -> inpainting (a nossa legenda fica em cima);
#  - "INTERSTATE" das placas: placas grandes pelas caixas do OCR, placas pequenas pela cor (branco cercado de vermelho);
#  - placas verdes: "BUSINESS" sai, "LOOP"/"SPUR" viram "ANEL"/"RAMAL";
#  - "LOOP = 环线 / SPUR = 支线" vira "ANEL = VOLTA / RAMAL = TERMINA"; 市区 vira CENTRO; bússola 北西东南 vira N O L S.
import cv2, numpy as np, subprocess, math, json, bisect, re, sys, os
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
SW, SH, SFPS = 1440, 2560, 60
SRC = 'src_raw.mp4'
FONT = '/home/user/Folheano/projeto/reviews/fonts/Poppins-ExtraBold.ttf'
WORDS = json.load(open('words.json'))
TOTAL = round(WORDS[-1]['e'] + 1.6, 2)
CJK = re.compile(r'[一-鿿]')
LAT = re.compile(r'STAT|TATE|ERST|NTER|INTE|ESTA|BUSI|SINE|NESS|LOOP|SPUR')
RAW = json.load(open('boxes.json')); BT = [b[0] for b in RAW]
CMP = json.load(open('compass.json')); CT = [c[0] for c in CMP]

def at(i): return max(0.0, WORDS[i]['s'] - 0.08)
def wi(txt, start=0):
    for i in range(start, len(WORDS)):
        if WORDS[i]['w'].lower().strip('.,?!:…"').startswith(txt.lower()): return i
    raise KeyError(txt)

# (palavra-âncora, src_in, src_out): o trecho da fonte toca no tempo da fala (velocidade variável)
PLAN = [
 ('Nos', 0.0, 6.0),          # mapa com as placas, lupa
 ('As', 6.0, 10.8),          # dois dígitos, divisível por 5
 ('Terminou', 10.8, 17.2),   # final 0: leste-oeste, 10 no sul até 90 no norte
 ('Mas', 17.2, 24.2),        # sem 50 e 60
 ('Terminou', 24.2, 37.2),   # final 5: norte-sul, 5 a oeste até 95 a leste
 ('Resumindo', 37.2, 44.8),  # bússola: sudoeste menor, nordeste maior
 ('Viu', 44.8, 51.2),        # final 0 / final 5
 ('rotas', 51.4, 58.0),      # três dígitos
 ('Se', 58.2, 66.4),         # par: volta pra principal
 ('Se', 66.6, 71.8),         # ímpar: termina na cidade
 ('placas', 72.2, 78.6),     # placas verdes
 ('anel', 80.4, 88.4),       # anel: passa pelo centro e volta
 ('ramal', 88.8, 94.0),      # ramal: termina no centro
 ('Juntando', 94.2, 97.4),   # todas as regras
 ('Brasil', 97.4, 102.8),    # mapa final
]
SHOTS = []; k = 0
for w0, a, b in PLAN:
    k = wi(w0, k); SHOTS.append([0.0 if not SHOTS else at(k), a, b]); k += 1

def text_img(lines, sz=110, box=None, stroke=10, fill_box=None):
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

Y, R, G, WH, DK = (255,201,60), (255,79,79), (120,230,160), (255,255,255), (20,20,30)
TY = 230
OV = [  # (palavra, duração, linhas, tamanho)
 ('Nos', 3.2, [('O NÚMERO DA ESTRADA', WH), ('DIZ ONDE VOCÊ ESTÁ', Y)], 78),
 ('dois', 2.2, [('2 DÍGITOS', WH)], 120),
 ('zero', 1.9, [('FINAL 0 OU 5', Y)], 110),
 ('zero', 2.8, [('FINAL 0', Y), ('OESTE - LESTE', WH)], 100),
 ('50', 2.6, [('SEM 50', R), ('E SEM 60', R)], 110),
 ('cinco', 2.8, [('FINAL 5', Y), ('NORTE - SUL', WH)], 100),
 ('sudoeste', 1.8, [('SUDOESTE', WH), ('= MENOR', Y)], 100),
 ('nordeste', 1.8, [('NORDESTE', WH), ('= MAIOR', Y)], 100),
 ('três', 2.4, [('3 DÍGITOS', Y)], 120),
 ('par', 2.6, [('PAR', G), ('= VOLTA', WH)], 120),
 ('ímpar', 2.6, [('ÍMPAR', R), ('= TERMINA', WH)], 120),
]
OVER = []; k = 0
for w0, dur, lines, sz in OV:
    k = wi(w0, k); t0 = at(k) + 0.05; OVER.append((t0, t0 + dur, text_img(lines, sz), TY)); k += 1
OVER.append((at(wi('segue', len(WORDS) - 10)) + 0.05, TOTAL, text_img([('SEGUE A PÁGINA', DK)], 76, box=(255,201,60,245)), TY))

def ease(x): return 1-(1-x)**3
def paste(fr, im, cy, t, t0, t1):
    a = min(1, (t-t0)/0.18); b = min(1, (t1-t)/0.15); k = max(0, min(a, b))
    p = min(1, (t-t0)/0.22); s = 0.6 + 0.4*ease(p) + 0.06*math.sin(p*math.pi)
    h, w = im.shape[:2]; nw, nh = max(2, int(w*s)), max(2, int(h*s))
    if nw > W-40: nh = int(nh*(W-40)/nw); nw = W-40
    im2 = cv2.resize(im, (nw, nh), interpolation=cv2.INTER_AREA)
    x0, y0 = (W-nw)//2, max(0, int(cy - nh/2))
    rgb = im2[..., :3][..., ::-1].astype(np.float32); al = im2[..., 3:4].astype(np.float32)/255*k
    roi = fr[y0:y0+nh, x0:x0+nw].astype(np.float32)
    fr[y0:y0+nh, x0:x0+nw] = (roi*(1-al) + rgb*al).astype(np.uint8)

# ---------- limpeza
K = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (21, 21))
def near(t, T, L, win):
    j = bisect.bisect_left(T, t); out = []
    for i in range(j - 3, j + 3):
        if 0 <= i < len(L) and abs(L[i][0] - t) <= win: out += L[i][1]
    return out
def side(M, k, d):
    ker = np.ones((k, 1) if d in ('up', 'dn') else (1, k), np.uint8)
    anc = {'up': (0, k - 1), 'dn': (0, 0), 'lf': (k - 1, 0), 'rt': (0, 0)}[d]
    return cv2.dilate(M, ker, anchor=anc) > 0
def draw_txt(f, txt, box, color=(255, 255, 255), stroke=(20, 20, 30), bg=None, hfac=1.0):
    x0, y0, x1, y1 = box; h = max(8, int((y1 - y0) * hfac))
    font = ImageFont.truetype(FONT, h); bb = font.getbbox(txt, stroke_width=max(1, h // 14))
    tw, th = bb[2] - bb[0], bb[3] - bb[1]; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    pad = h // 5
    X0, Y0 = int(cx - tw / 2 - pad), int(cy - th / 2 - pad); X1, Y1 = X0 + tw + 2 * pad, Y0 + th + 2 * pad
    X0, Y0 = max(0, X0), max(0, Y0)
    im = Image.fromarray(cv2.cvtColor(f[Y0:Y1, X0:X1], cv2.COLOR_BGR2RGB)); d = ImageDraw.Draw(im)
    if bg: d.rectangle([0, 0, im.width - 1, im.height - 1], fill=bg, outline=(40, 40, 40), width=max(1, h // 12))
    d.text((pad - bb[0], pad - bb[1]), txt, font=font, fill=color,
           stroke_width=0 if bg else max(1, h // 14), stroke_fill=stroke)
    f[Y0:Y1, X0:X1] = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)

_c = cv2.VideoCapture(SRC); _c.set(cv2.CAP_PROP_POS_MSEC, 73500); REF = _c.read()[1]; _c.release()
FIXB = [(394, 662, 558, 708, 'BUSINESS', 1), (878, 660, 1048, 706, 'BUSINESS', 1),
        (438, 710, 508, 740, 'LOOP', 1), (928, 706, 1006, 740, 'SPUR', 1)]
def clean(f, t):
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    m = np.zeros(g.shape, np.uint8); draws = []
    for x0, y0, x1, y1, tx, s in near(t, BT, RAW, 0.45):
        if CJK.search(tx) and 0.6 * SH < y0 < 0.85 * SH and (x1 - x0) > 120:      # legenda chinesa
            xa, ya, xb, yb = max(0, x0 - 16), max(0, y0 - 16), min(SW, x1 + 16), min(SH, y1 + 16)
            r = g[ya:yb, xa:xb]
            th = cv2.morphologyEx(r, cv2.MORPH_TOPHAT, K); bh = cv2.morphologyEx(r, cv2.MORPH_BLACKHAT, K)
            mm = ((th > 22) | (bh > 28)).astype(np.uint8) * 255
            m[ya:yb, xa:xb] |= cv2.dilate(mm, np.ones((9, 9), np.uint8))   # sombra das letras também
    fills = []
    if 74.2 <= t <= 80.95:          # "LOOP = 环线 / SPUR = 支线" (aparece digitado): fundo limpo de 73,5 s + texto PT fixo
        f[370:640, 380:1070] = REF[370:640, 380:1070]
        if t >= 75.3:
            draws.append(('ANEL = VOLTA', (410, 392, 1038, 492), None, 0.85))
            draws.append(('RAMAL = TERMINA', (418, 524, 1034, 616), None, 0.85))
    hits = list(near(t, BT, RAW, 0.21))
    if 72.9 <= t <= 80.5:           # placas paradas: caixas fixas (o OCR falha em alguns quadros e o BUSINESS piscava)
        hits = [h for h in hits if not (h[1] > 640 and h[3] < 760)] + FIXB
    for x0, y0, x1, y1, tx, s in hits:
        if CJK.search(tx) and 0.6 * SH < y0 < 0.85 * SH and (x1 - x0) > 120: continue
        if 74.2 <= t <= 80.95 and y0 < 640 and y1 > 370 and x0 > 370: continue
        u = tx.upper().replace(' ', '')
        if '市区' in tx or tx in ('市', '区'):
            draws.append(('CENTRO', (x0, y0, x1, y1), (255, 255, 255), 0.62))
        elif CJK.search(tx):
            m[max(0, y0 - 8):y1 + 8, max(0, x0 - 8):x1 + 8] = 255
        elif (u in ('LOOP', 'L00P') or u.startswith('LOO')) and (y1 - y0) < 60:
            fills.append((x0, y0, x1, y1)); draws.append(('ANEL', (x0, y0, x1, y1), None, 1.0))
        elif u.startswith('SPU') and (y1 - y0) < 60:
            fills.append((x0, y0, x1, y1)); draws.append(('RAMAL', (x0, y0, x1, y1), None, 1.0))
        elif LAT.search(u) and (y1 - y0) >= 14:                                       # INTERSTATE / BUSINESS (placa grande)
            fills.append((x0, y0, x1, y1))
    # placas grandes: a palavra sai pintando a caixa com a cor da faixa (mediana dos pixels não brancos)
    for x0, y0, x1, y1 in fills:
        xa, ya, xb, yb = max(0, x0 - 4), max(0, y0 - 3), min(SW, x1 + 4), min(SH, y1 + 3)
        reg = f[ya:yb, xa:xb].reshape(-1, 3); band = reg[reg.min(1) < 150]
        if len(band) < 10: continue
        bb, gg, rr = np.median(band, 0)
        red = rr > 130 and gg < 100 and bb < 120; green = gg > 80 and rr < 90 and bb < 140
        if red or green: f[ya:yb, xa:xb] = (bb, gg, rr)      # só pinta se a caixa caiu mesmo na faixa da placa
    # placas pequenas: branco cercado de vermelho
    b_, g_, r_ = [f[..., i].astype(np.int16) for i in range(3)]
    Rm = ((r_ > 140) & (g_ < 100) & (b_ < 120) & (r_ - g_ > 80)).astype(np.uint8)
    Wm = np.minimum(np.minimum(r_, g_), b_) > 135
    for d in ('up', 'dn', 'lf', 'rt'): Wm &= side(Rm, 18, d)
    m |= cv2.dilate(Wm.astype(np.uint8) * 255, np.ones((3, 3), np.uint8))
    # bússola
    cmp = []
    j = bisect.bisect_left(CT, t)
    for i in (j - 1, j):
        if 0 <= i < len(CMP) and abs(CMP[i][0] - t) <= 0.21 and CMP[i][1]: cmp = CMP[i][1]; break
    for x0, y0, x1, y1, ch, s in cmp:
        m[max(0, y0 - 4):y1 + 4, max(0, x0 - 4):x1 + 4] = 255; draws.append((ch, (x0, y0, x1, y1), None, 0.9))
    if m.any():
        ys, xs = np.nonzero(m)
        # inpainting por faixas (a legenda e as placas ficam longe umas das outras)
        for ya, yb in ((0, int(0.6 * SH)), (int(0.6 * SH), SH)):
            sub = m[ya:yb]
            if not sub.any(): continue
            yy, xx = np.nonzero(sub)
            a0, a1 = max(0, yy.min() - 14) + ya, min(yb, yy.max() + 14 + ya)
            c0, c1 = max(0, xx.min() - 14), min(SW, xx.max() + 14)
            f[a0:a1, c0:c1] = cv2.inpaint(f[a0:a1, c0:c1], m[a0:a1, c0:c1], 5, cv2.INPAINT_TELEA)
    for txt, box, bg, hf in draws:
        if bg: draw_txt(f, txt, box, color=(20, 20, 20), bg=bg, hfac=hf)
        else: draw_txt(f, txt, box, hfac=hf)
    return f

def read_range(a, b):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b - a + 0.05), '-i', SRC,
                        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
    n = len(p) // (SW * SH * 3)
    return np.frombuffer(p[:n * SW * SH * 3], np.uint8).reshape(n, SH, SW, 3)

def render(t, src, ts):
    fr = cv2.resize(clean(src.copy(), ts), (W, H), interpolation=cv2.INTER_AREA)
    for (o0, o1, im, oy) in OVER:
        if o0 <= t < o1: paste(fr, im, oy, t, o0, o1)
    return fr

if __name__ == '__main__':
    only = [float(x) for x in sys.argv[1:]]
    ends = [s[0] for s in SHOTS[1:]] + [TOTAL]
    if only:
        os.makedirs('chk', exist_ok=True)
        for t in only:
            k = max(i for i, s in enumerate(SHOTS) if s[0] <= t)
            t0, a, b = SHOTS[k]; u = (t - t0) / (ends[k] - t0); ts = a + u * (b - a)
            fr = read_range(ts, ts + 0.02)
            cv2.imwrite(f'chk/p{t:06.2f}.jpg', render(t, fr[0], ts))
        sys.exit()
    TAIL = float(os.environ.get('TAIL', 0))
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
        '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p',
        'base_tail.mp4' if TAIL else 'base.mp4'], stdin=subprocess.PIPE)
    for (t0, a, b), t1 in zip(SHOTS, ends):
        if t0 < TAIL - 0.01: continue
        n = int(round(t1 * FPS)) - int(round(t0 * FPS))
        nsrc = int((b - a) * SFPS)
        need = [min(nsrc - 1, int(j / max(1, n) * (nsrc - 1))) for j in range(n)]
        # lê a fonte em fluxo e guarda só os quadros usados (60 fps em 1440x2560 não cabe na memória)
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b - a + 0.05), '-i', SRC,
                              '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
        fsz = SW * SH * 3; cur = -1; fr = None; j = 0
        while j < n:
            while cur < need[j]:
                buf = p.stdout.read(fsz)
                if len(buf) < fsz: break
                fr = np.frombuffer(buf, np.uint8).reshape(SH, SW, 3); cur += 1
            assert fr is not None, (t0, a, b)
            out.stdin.write(render(t0 + j / FPS, fr, a + cur / SFPS).tobytes()); j += 1
        p.stdout.close(); p.wait()
        print('shot', round(t0, 2), cur + 1, n, round((b - a) / (t1 - t0), 2), flush=True)
    out.stdin.close(); out.wait()
    print('TOTAL', TOTAL)
