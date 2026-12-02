# Render do vídeo longo (YouTube 16:9) e dos cortes (9:16) a partir de timeline.json.
# Uso: python3 render.py yt  out.mp4 [t0 t1]     -> 1920x1080
#      python3 render.py short out.mp4 t0 t1      -> 1080x1920 (corte vertical)
# Sem áudio: o mux junta voz e trilha depois.
import sys, json, math, os, glob, subprocess, hashlib
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(D, '..', 'fonts', 'Poppins-ExtraBold.ttf')
FPS = 30
TL = json.load(open(os.path.join(D, 'timeline.json')))
LINES = TL['lines']
YEL, WHITE = (255, 201, 60), (255, 255, 255)
SPK = {  # nome e cor do selo de quem fala
 'H': ('FOLHEANO', (170, 110, 255)), 'E': ('ENCRID', (255, 201, 60)), 'R': ('REM', (255, 120, 80)),
 'F': ('BARQUEIRO', (120, 200, 255)), 'M': ('MESTRE', (200, 200, 200)), 'K': ('GAROTO', (140, 230, 160)),
 'T': ('MERCENÁRIO', (210, 170, 120)), 'S': ('SOLDADO', (180, 190, 210)), 'C': ('CAVALEIRO', (255, 80, 80)),
 'V': ('VELHO', (190, 160, 220)), 'J': ('JAXON', (120, 220, 220)), 'G': ('KRANG', (255, 215, 120)),
 'A': ('ALDEÃO', (200, 200, 160)), 'O': ('VENGEANCE', (180, 200, 255)), 'X': ('???', (255, 255, 255)),
 'W': ('COMANDANTE FADA', (150, 255, 220)), 'Y': ('GUERREIRA', (255, 110, 160)), 'U': ('AUDIN', (230, 210, 140)),
 'N': ('RAGNA', (200, 170, 255)), 'B': ('ANDREW', (255, 160, 90)), 'Z': ('ASSASSINO', (160, 160, 160)),
}

# ---------- páginas (tira de 800 px de largura por capítulo)
class Strip:
    def __init__(self, cap):
        self.files = sorted(glob.glob(os.path.join(D, 'pages', cap, '*.jpg')))
        self.off, self.hs, y = [], [], 0
        for f in self.files:
            w, h = Image.open(f).size; h = round(h * 800 / w)
            self.off.append(y); self.hs.append(h); y += h
        self.H = y; self.cache = {}
        cj = os.path.join(D, 'crops', cap + '.json')
        cj_ = json.load(open(cj)) if os.path.exists(cj) else {}
        self.wm = cj_.get('wmrect', [])
        used = USED_BUB.get(cap, set())   # balões que viram recorte ao lado: o texto sai do desenho
        self.blank = [b for b in cj_.get('bubbles', []) if (b['x0'], b['by0']) in used]
        self.bubs = cj_.get('bubbles', [])
    def page(self, i, raw=False):
        if raw:   # sem apagar o texto dos balões (para o recorte ao lado)
            k = ('raw', i)
            if k not in self.cache:
                b = self.blank; self.blank = []; self.cache.pop(i, None)
                self.cache[k] = self.page(i); self.cache.pop(i, None); self.blank = b
                if len(self.cache) > 10: self.cache.pop(next(iter(self.cache)))
            return self.cache[k]
        if i not in self.cache:
            im = cv2.imread(self.files[i])
            if im.shape[1] != 800: im = cv2.resize(im, (800, round(im.shape[0] * 800 / im.shape[1])), interpolation=cv2.INTER_AREA)
            o = self.off[i]
            for x0, y0, x1, y1 in self.wm:                      # tira a marca do scan
                if y1 > o and y0 < o + im.shape[0]:
                    a, b = max(0, y0 - o - 8), min(im.shape[0], y1 - o + 8)
                    m = np.zeros((b - a, 800), np.uint8); m[max(0, y0 - o) - a:min(im.shape[0], y1 - o) - a, x0:x1] = 255
                    im[a:b] = cv2.inpaint(im[a:b], m, 6, cv2.INPAINT_TELEA)
            for b in self.blank:
                if b['by1'] > o and b['by0'] < o + im.shape[0]: blank_bubble(im, b, o)
            self.cache[i] = im
            if len(self.cache) > 8: self.cache.pop(next(iter(self.cache)))
        return self.cache[i]
    def view(self, cy, vh, vw=800, cx=400, raw=False):
        vh = int(min(vh, self.H)); y0 = int(min(max(0, cy - vh / 2), self.H - vh))
        vw = int(min(vw, 800)); x0 = int(min(max(0, cx - vw / 2), 800 - vw))
        out = np.zeros((vh, vw, 3), np.uint8)
        for i, o in enumerate(self.off):
            ph = self.hs[i]
            if o >= y0 + vh or o + ph <= y0: continue
            a, b = max(y0, o), min(y0 + vh, o + ph)
            out[a - y0:b - y0] = self.page(i, raw)[a - o:b - o, x0:x0 + vw]
        return out
def important(l): return 'bub' in l and bool(l.get('zo') or l.get('sh') or l.get('fl'))
USED_BUB, KEEP_BUB = {}, {}   # USED: texto sai do desenho e vai pro recorte; KEEP: fala importante, fica no balão
for _l in LINES:
    if 'bub' in _l:
        (KEEP_BUB if important(_l) else USED_BUB).setdefault(_l.get('vcap', _l['cap']), set()).add((_l['bub'][0], _l['bub'][1]))

def blank_bubble(im, b, o):
    """Pinta por dentro o texto do balão (fica só o balão branco). Caixa sem contorno: só se o fundo for claro."""
    H = im.shape[0]
    y0, y1 = max(0, b['by0'] - o), min(H, b['by1'] - o); x0, x1 = b['x0'], b['x1']
    if y1 - y0 < 12 or x1 - x0 < 12: return
    reg = im[y0:y1, x0:x1]; g = cv2.cvtColor(reg, cv2.COLOR_BGR2GRAY)
    if b.get('closed'):
        wh = (g > 205).astype(np.uint8)
        n, lab, st, _ = cv2.connectedComponentsWithStats(wh, 4)
        if n < 2: return
        ty0, ty1 = max(0, b['y'] - o - y0), min(y1 - y0, b['y2'] - o - y0)
        band = lab[ty0:ty1] if ty1 > ty0 else lab
        cnt = np.bincount(band.ravel(), minlength=n); cnt[0] = 0
        k = int(cnt.argmax())
        if cnt[k] == 0: return
        comp = (lab == k).astype(np.uint8)
        # buracos do balão = letras
        inv = (1 - comp).astype(np.uint8); ff = inv.copy(); h, w = ff.shape
        mask = np.zeros((h + 2, w + 2), np.uint8)
        for yy, xx in ((0, 0), (0, w - 1), (h - 1, 0), (h - 1, w - 1)):
            if ff[yy, xx] == 1: cv2.floodFill(ff, mask, (xx, yy), 2)
        holes = (ff == 1).astype(np.uint8)
        if holes.sum() > 0.6 * comp.sum(): return
        holes = cv2.dilate(holes, np.ones((3, 3), np.uint8)) & (1 - (ff == 2).astype(np.uint8))
        col = np.median(reg[comp > 0], axis=0)
        reg[holes > 0] = col
    else:
        ty0, ty1 = max(0, b['y'] - o - y0 - 6), min(y1 - y0, b['y2'] - o - y0 + 6)
        r = reg[ty0:ty1, 14:-14]; gg = g[ty0:ty1, 14:-14]
        if r.size == 0 or (gg > 200).mean() < 0.62: return
        m = cv2.dilate((gg < 200).astype(np.uint8), np.ones((3, 3), np.uint8))
        r[m > 0] = np.median(r[gg > 200], axis=0)

STRIPS = {}
def strip(cap):
    if cap not in STRIPS:
        if len(STRIPS) > 2: STRIPS.pop(next(iter(STRIPS)))
        STRIPS[cap] = Strip(cap)
    return STRIPS[cap]

# ---------- apresentador (PNG com alfa)
HOST = []  # apresentador fora do vídeo
_HOST_OFF = [cv2.imread(f, cv2.IMREAD_UNCHANGED) for f in sorted(glob.glob(os.path.join(D, 'host', '*.png')))]
_hc = {}
def host_img(i, h):
    k = (i, h)
    if k not in _hc:
        im = HOST[i % len(HOST)]; s = h / im.shape[0]
        r = cv2.resize(im, (int(im.shape[1] * s), h), interpolation=cv2.INTER_AREA)
        _hc[k] = (r[..., :3].astype(np.float32), r[..., 3:4].astype(np.float32) / 255)
        if len(_hc) > 12: _hc.pop(next(iter(_hc)))
    return _hc[k]
def blend(fr, rgb, a, x, y, k=1.0):
    h, w = rgb.shape[:2]; H, W = fr.shape[:2]
    x0, y0, x1, y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0: return
    s = (slice(y0 - y, y1 - y), slice(x0 - x, x1 - x)); al = a[s] * k
    roi = fr[y0:y1, x0:x1].astype(np.float32)
    fr[y0:y1, x0:x1] = (roi * (1 - al) + rgb[s] * al).astype(np.uint8)

# ---------- textos
_fc = {}
def font(sz):
    if sz not in _fc: _fc[sz] = ImageFont.truetype(FONT, sz)
    return _fc[sz]
_tc = {}
def text_rgba(parts, sz, stroke, maxw):
    """parts = [(texto, cor)] numa linha (quebra se passar de maxw). Retorna (rgb float, alfa)."""
    key = (tuple(parts), sz, stroke, maxw)
    if key in _tc: return _tc[key]
    f = font(sz); words = []
    for t, c in parts:
        for w in t.split(' '):
            if w: words.append((w, c))
    lines, cur, cw = [], [], 0
    sp = f.getlength(' ')
    for w, c in words:
        wl = f.getlength(w)
        if cur and cw + sp + wl > maxw: lines.append(cur); cur, cw = [], 0
        cur.append((w, c, wl)); cw += (sp if cw else 0) + wl
    if cur: lines.append(cur)
    lh = int(sz * 1.18); W = int(min(maxw, max(sum(x[2] for x in l) + sp * (len(l) - 1) for l in lines))) + stroke * 2 + 8
    H = lh * len(lines) + stroke * 2 + 8
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        lw = sum(x[2] for x in l) + sp * (len(l) - 1); x = (W - lw) / 2; y = stroke + 4 + i * lh
        for w, c, wl in l:
            d.text((x, y), w, font=f, fill=c, stroke_width=stroke, stroke_fill=(0, 0, 0))
            x += wl + sp
    a = np.asarray(im).astype(np.float32)
    r = (a[..., :3][..., ::-1].copy(), a[..., 3:4] / 255)
    _tc[key] = r
    if len(_tc) > 400: _tc.pop(next(iter(_tc)))
    return r
def pill(label, color, sz):
    key = ('pill', label, color, sz)
    if key in _tc: return _tc[key]
    f = font(sz); w = int(f.getlength(label)) + sz; h = int(sz * 1.6)
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], h // 2, fill=color + (235,))
    d.text((sz // 2, int(sz * 0.22)), label, font=f, fill=(15, 15, 25))
    a = np.asarray(im).astype(np.float32); r = (a[..., :3][..., ::-1].copy(), a[..., 3:4] / 255)
    _tc[key] = r; return r

# ---------- legenda: blocos de até 3 palavras, palavra atual em amarelo
def cap_blocks(line):
    ws = line['words']; out, cur = [], []
    for w in ws:
        cur.append(w)
        if len(cur) == 3 or w[0][-1:] in '.?!,:…': out.append(cur); cur = []
    if cur: out.append(cur)
    return out
for l in LINES: l['blocks'] = cap_blocks(l)

def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)

SHOTS = TL.get('shots') or []
SHOT_T = np.array([s[0] for s in SHOTS]) if SHOTS else None
def shot_at(t):
    return max(0, int(np.searchsorted(SHOT_T, t, 'right')) - 1)

_focus = {}
def focus(cap, y0, y1):
    """Caixa do desenho dentro do quadro (sem papel branco e sem balões, menos os das falas importantes)."""
    k = (cap, y0, y1)
    if k in _focus: return _focus[k]
    S = strip(cap); v = S.view((y0 + y1) / 2, y1 - y0)
    hsv = cv2.cvtColor(v, cv2.COLOR_BGR2HSV)
    m = ((hsv[..., 2] < 225) | (hsv[..., 1] > 45)).astype(np.uint8)
    keep = KEEP_BUB.get(cap, set())
    for b in S.bubs:
        if b['by1'] > y0 and b['by0'] < y1 and (b['x0'], b['by0']) not in keep:
            m[max(0, b['by0'] - y0):max(0, b['by1'] - y0), b['x0']:b['x1']] = 0
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    m[:, :6] = 0; m[:, -6:] = 0
    r, c = m.sum(1).astype(float), m.sum(0).astype(float)
    if r.sum() < 0.05 * m.size: _focus[k] = (0, 0, 800, y1 - y0); return _focus[k]
    def span(p):
        cs = np.cumsum(p) / p.sum(); return int(np.searchsorted(cs, 0.03)), int(np.searchsorted(cs, 0.97)) + 1
    fy0, fy1 = span(r); fx0, fx1 = span(c)
    pad = 0.05
    fx0, fx1 = max(0, fx0 - (fx1 - fx0) * pad), min(800, fx1 + (fx1 - fx0) * pad)
    fy0, fy1 = max(0, fy0 - (fy1 - fy0) * pad), min(y1 - y0, fy1 + (fy1 - fy0) * pad)
    fy0 += y0; fy1 += y0
    for b in S.bubs:   # fala importante: o balão inteiro fica no quadro
        if (b['x0'], b['by0']) in keep and b['by1'] > y0 and b['by0'] < y1:
            fx0, fx1 = min(fx0, b['x0']), max(fx1, b['x1']); fy0, fy1 = min(fy0, max(y0, b['by0'])), max(fy1, min(y1, b['by1']))
    _focus[k] = (fx0, fy0, fx1, fy1)
    if len(_focus) > 200: _focus.pop(next(iter(_focus)))
    return _focus[k]

def view_of(l, t, vh0, aspect, si=None):
    """Plano: (cap, cy, vh, vw). Mostra o quadro com desenho; se for alto, desce por ele durante o plano."""
    if si is not None:
        s = SHOTS[si]; a = s[0]; b = SHOTS[si + 1][0] if si + 1 < len(SHOTS) else TL['total']
        u = ease((t - a) / max(0.01, b - a)); cap = s[1]
        fx0, fy0, fx1, fy1 = focus(cap, s[2], s[3]); fw, fh = fx1 - fx0, fy1 - fy0
        vw0 = vh0 / aspect
        z = min(vh0 / fh, vw0 / fw, 1.6) if fh > 0 and fw > 0 else 1.0
        z = max(1.0, z)
        vh = vh0 / z
        if fh <= vh: cy = (fy0 + fy1) / 2
        else: cy = fy0 + vh / 2 + (fh - vh) * u          # quadro alto: desce pelo desenho
        z2 = z * (1 + 0.05 * u); vh = vh0 / z2
        return cap, cy, vh, vh / aspect, (fx0 + fx1) / 2
    u = ease((t - l['start']) / max(0.01, l['end'] - l['start']))
    cap = l.get('vcap', l['cap'])
    if 'pan' in l:
        y0, y1 = l['pan']; ph = y1 - y0
        if ph <= vh0:
            z = min(1.45, max(1.0, vh0 / ph * 0.97)); cy = (y0 + y1) / 2
        else:
            z = 1.0; cy = y0 + vh0 / 2 + (ph - vh0) * u
    else:
        z = l.get('z', 1.0); cy = l['y'] + vh0 * 0.2
    z *= 1 + 0.045 * u
    vh = vh0 / z
    return cap, cy, vh, vh / aspect

def grab(l, t, vh0, aspect, W, H, si=None):
    r = view_of(l, t, vh0, aspect, si)
    cap, cy, vh, vw = r[:4]; cx = r[4] if len(r) > 4 else l.get('x', 400)
    v = strip(cap).view(cy, vh, min(800, vw), cx)
    return cv2.resize(v, (W, H), interpolation=cv2.INTER_LINEAR), (cap, cy, vh, vw)

def current(t):
    i = max(0, np.searchsorted(STARTS, t, 'right') - 1)
    return i, LINES[i]

def bubble_img(l, maxw, maxh):
    x0, y0, x1, y1 = l['bub']; cap = l.get('vcap', l['cap'])
    key = ('bub', l['id'], maxw)
    if key in _tc: return _tc[key]
    v = strip(cap).view((y0 + y1) / 2, y1 - y0, x1 - x0, (x0 + x1) / 2, raw=True)
    sc = min(maxw / v.shape[1], maxh / v.shape[0], 1.6)
    v = cv2.resize(v, (max(2, int(v.shape[1] * sc)), max(2, int(v.shape[0] * sc))), interpolation=cv2.INTER_CUBIC)
    v = cv2.copyMakeBorder(v, 5, 5, 5, 5, cv2.BORDER_CONSTANT, value=(20, 20, 20))
    _tc[key] = v; return v

def paste_bubble(fr, l, t, cx, cyb, maxw, maxh, vis):
    """Balão recortado entra com um 'pop' numa área fora do desenho (centro em cx, cyb)."""
    if 'bub' not in l or important(l): return 0
    b = bubble_img(l, maxw, maxh); lt = t - l['start']
    y = int(cyb - b.shape[0] / 2)
    k = Easing(min(1, lt / 0.22)); s = 0.8 + 0.2 * k
    bb = cv2.resize(b, None, fx=s, fy=s) if s < 0.999 else b
    h, w = bb.shape[:2]; X = cx - w // 2; Y = y + (b.shape[0] - h) // 2
    X0, Y0 = max(0, X), max(0, Y); X1, Y1 = min(fr.shape[1], X + w), min(fr.shape[0], Y + h)
    if X1 > X0 and Y1 > Y0:
        sh = fr[Y0 + 10:Y1 + 10, X0 + 10:X1 + 10]
        if sh.size: fr[Y0 + 10:Y1 + 10, X0 + 10:X1 + 10] = (sh * 0.45).astype(np.uint8)
        al = min(1, lt / 0.12)
        roi = fr[Y0:Y1, X0:X1].astype(np.float32)
        fr[Y0:Y1, X0:X1] = (roi * (1 - al) + bb[Y0 - Y:Y1 - Y, X0 - X:X1 - X] * al).astype(np.uint8)
    return b.shape[0]

def Easing(x): return 1 - (1 - x) ** 3

STARTS = np.array([l['start'] for l in LINES])
SHORT = None  # (t0, t1, gancho) quando renderiza um corte vertical

def scene(t, W, H, vh0, aspect):
    """Imagem do plano atual, com troca suave quando o quadro muda (mais curta em montagem rápida)."""
    i, l = current(t)
    lt = t - l['start']
    if SHOTS:
        si = shot_at(t); img, vis = grab(l, t, vh0, aspect, W, H, si)
        st = t - SHOTS[si][0]
        if si > 0:
            plen = SHOTS[si][0] - SHOTS[si - 1][0]
            nlen = (SHOTS[si + 1][0] if si + 1 < len(SHOTS) else TL['total']) - SHOTS[si][0]
            xf = 0.18 if min(plen, nlen) > 0.9 else 0.08
            if st < xf:
                prev, _ = grab(l, SHOTS[si][0] - 0.001, vh0, aspect, W, H, si - 1)
                img = cv2.addWeighted(prev, 1 - st / xf, img, st / xf, 0)
    else:
        img, vis = grab(l, t, vh0, aspect, W, H)
        if i > 0 and lt < 0.25:
            p = LINES[i - 1]
            if ('pan' in p and 'pan' in l and p['pan'] != l['pan']) or p.get('vcap', p['cap']) != l.get('vcap', l['cap']):
                prev, _ = grab(p, min(t, p['end']), vh0, aspect, W, H)
                img = cv2.addWeighted(prev, 1 - lt / 0.25, img, lt / 0.25, 0)
    if l.get('fl') and 0 <= lt < 0.2: img = cv2.addWeighted(img, 1 - (0.2 - lt) * 3.5, np.full_like(img, 255), (0.2 - lt) * 3.5, 0)
    return i, l, img, vis, lt

def draw_title(fr, l, lt, cx, y, maxw, sz):
    if not l.get('title') or lt >= 3.2: return
    k = min(1, lt / 0.25) * min(1, (3.2 - lt) / 0.3)
    rgb, a = text_rgba([(l['title'], YEL if not l.get('tc') else tuple(l['tc']))], sz, 9, maxw)
    s = 1.25 - 0.25 * ease(lt / 0.25)
    if s != 1: rgb, a = cv2.resize(rgb, None, fx=s, fy=s), cv2.resize(a, None, fx=s, fy=s)[..., None]
    blend(fr, rgb, a, cx - rgb.shape[1] // 2, y, k)

def frame_yt(t):
    W, H = 1920, 1080; WW = 900; X0 = (W - WW) // 2
    i, l, win, vis, lt = scene(t, WW, H, H * 800 / WW, H / WW)
    bg = cv2.resize(cv2.resize(win[H // 4: H * 3 // 4], (32, 18), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    fr = (bg.astype(np.float32) * 0.30).astype(np.uint8)
    sh = int(math.sin(t * 80) * 10 * (1 - lt / 0.5)) if l.get('sh') and lt < 0.5 else 0
    fr[:, X0 + sh:X0 + sh + WW] = win
    cv2.line(fr, (X0 - 3, 0), (X0 - 3, H), (60, 201, 255), 5); cv2.line(fr, (X0 + WW + 2, 0), (X0 + WW + 2, H), (60, 201, 255), 5)
    # balão na lateral esquerda, título na lateral direita: nada por cima do desenho
    paste_bubble(fr, l, t, X0 // 2, 430, X0 - 50, 760, vis)
    draw_title(fr, l, lt, W - X0 // 2, 120, X0 - 50, 66)
    draw_caption(fr, t, l, W // 2, 990, 1500, 58)
    cv2.rectangle(fr, (0, 0), (int(W * t / TL['total']), 8), (60, 201, 255), -1)
    return fr

TOPB, ARTH = 390, 1160   # vertical: faixa do balão (0..390), desenho (390..1550), legenda embaixo
def frame_short(t):
    W, H = 1080, 1920
    i, l, art, vis, lt = scene(t, W, ARTH, ARTH * 800 / W, ARTH / W)
    bg = cv2.resize(cv2.resize(art, (18, 32), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    fr = (bg.astype(np.float32) * 0.30).astype(np.uint8)
    d = int(math.sin(t * 80) * 12 * (1 - lt / 0.5)) if l.get('sh') and lt < 0.5 else 0
    fr[TOPB:TOPB + ARTH] = np.roll(art, d, 1) if d else art
    cv2.line(fr, (0, TOPB - 3), (W, TOPB - 3), (60, 201, 255), 5); cv2.line(fr, (0, TOPB + ARTH + 2), (W, TOPB + ARTH + 2), (60, 201, 255), 5)
    ht = t - SHORT[0] if SHORT else 99
    if SHORT and ht < 3.4:
        k = min(1, ht / 0.2) * min(1, (3.4 - ht) / 0.3)
        rgb, a = text_rgba([(SHORT[2], YEL)], 80, 9, 1000)
        blend(fr, rgb, a, W // 2 - rgb.shape[1] // 2, TOPB // 2 - rgb.shape[0] // 2, k)
    else:
        paste_bubble(fr, l, t, W // 2, TOPB // 2 + 4, 1020, TOPB - 40, vis)
    draw_title(fr, l, lt, W // 2, TOPB + ARTH + 14, 1000, 64)
    draw_caption(fr, t, l, W // 2, 1710 if not l.get('title') or lt >= 3.2 else 1760, 1000, 62)
    if SHORT and SHORT[1] - t < 3.0:
        k = min(1, (3.0 - (SHORT[1] - t)) / 0.3)
        prgb, pa = pill('SEGUE A PÁGINA · VÍDEO COMPLETO NO CANAL', YEL, 40)
        blend(fr, prgb, pa, W // 2 - prgb.shape[1] // 2, 1845, k)
    return fr

def draw_caption(fr, t, l, cx, cy, maxw, sz):
    if t < l['start'] or t > l['end'] + 0.3: return
    blk = None
    for b in l['blocks']:
        if t >= b[0][1] - 0.05: blk = b
    if not blk: return
    parts = []
    for j, w in enumerate(blk):
        nxt = blk[j + 1][1] if j + 1 < len(blk) else w[2] + 0.4
        parts.append((w[0].upper(), YEL if w[1] - 0.03 <= t < nxt else WHITE))
    rgb, a = text_rgba(parts, sz, 7, maxw)
    blend(fr, rgb, a, cx - rgb.shape[1] // 2, cy - rgb.shape[0] // 2)


if __name__ == '__main__':
    mode, out = sys.argv[1], sys.argv[2]
    t0 = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
    t1 = float(sys.argv[4]) if len(sys.argv) > 4 else TL['total']
    if mode == 'still':
        for k, t in enumerate(sys.argv[3:]):
            t = float(t); cv2.imwrite(f'{out}_{k:02d}_yt.jpg', frame_yt(t)); cv2.imwrite(f'{out}_{k:02d}_sh.jpg', frame_short(t))
        sys.exit()
    W, H, fn = (1920, 1080, frame_yt) if mode == 'yt' else (1080, 1920, frame_short)
    if mode == 'short' and len(sys.argv) > 5: SHORT = (t0, t1, sys.argv[5])
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS),
                            '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    n0, n1 = int(round(t0 * FPS)), int(round(t1 * FPS))
    for n in range(n0, n1):
        enc.stdin.write(fn(n / FPS).tobytes())
        if (n - n0) % 900 == 0: print(out, f'{(n - n0) / FPS:.0f}s de {(n1 - n0) / FPS:.0f}s', flush=True)
    enc.stdin.close(); enc.wait()
