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
    def page(self, i):
        if i not in self.cache:
            im = cv2.imread(self.files[i])
            if im.shape[1] != 800: im = cv2.resize(im, (800, round(im.shape[0] * 800 / im.shape[1])), interpolation=cv2.INTER_AREA)
            self.cache[i] = im
            if len(self.cache) > 8: self.cache.pop(next(iter(self.cache)))
        return self.cache[i]
    def view(self, cy, vh, vw=800, cx=400):
        vh = int(min(vh, self.H)); y0 = int(min(max(0, cy - vh / 2), self.H - vh))
        vw = int(min(vw, 800)); x0 = int(min(max(0, cx - vw / 2), 800 - vw))
        out = np.zeros((vh, vw, 3), np.uint8)
        for i, o in enumerate(self.off):
            ph = self.hs[i]
            if o >= y0 + vh or o + ph <= y0: continue
            a, b = max(y0, o), min(y0 + vh, o + ph)
            out[a - y0:b - y0] = self.page(i)[a - o:b - o, x0:x0 + vw]
        return out
STRIPS = {}
def strip(cap):
    if cap not in STRIPS:
        STRIPS.clear(); STRIPS[cap] = Strip(cap)
    return STRIPS[cap]

# ---------- apresentador (PNG com alfa)
HOST = [cv2.imread(f, cv2.IMREAD_UNCHANGED) for f in sorted(glob.glob(os.path.join(D, 'host', '*.png')))]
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

def camera(t):
    """Retorna (linha atual, cy, zoom, cap) com transição suave entre planos."""
    i = max(0, np.searchsorted(STARTS, t, 'right') - 1); l = LINES[i]
    p = LINES[i - 1] if i > 0 else l
    u = (t - l['start']) / max(0.01, l['end'] - l['start'])
    z = l.get('z', 1.0) * (1 + 0.035 * ease(u))
    cy = l['y']
    if p['cap'] == l['cap'] and p['y'] != l['y'] and abs(p['y'] - l['y']) < 2600:
        k = ease((t - l['start']) / 0.45); cy = p['y'] + (l['y'] - p['y']) * k
    return i, l, cy, z

STARTS = np.array([l['start'] for l in LINES])
SHORT = None  # (t0, t1, gancho) quando renderiza um corte vertical

def frame_yt(t):
    W, H = 1920, 1080
    i, l, cy, z = camera(t); S = strip(l['cap'])
    WW = 900; vh = H / (WW / 800) / z; vw = 800 / z
    view = S.view(cy + vh * 0.2, vh, vw, l.get('x', 400))
    win = cv2.resize(view, (WW, H), interpolation=cv2.INTER_LINEAR)
    bg = cv2.resize(cv2.resize(view[view.shape[0] // 4: view.shape[0] * 3 // 4], (32, 18), interpolation=cv2.INTER_AREA), (W, H), interpolation=cv2.INTER_CUBIC)
    fr = (bg.astype(np.float32) * 0.33).astype(np.uint8)
    host_big = l['who'] == 'H'
    X0 = (W - WW) // 2
    if host_big: win = (win.astype(np.float32) * 0.55).astype(np.uint8)
    lt = t - l['start']
    if l.get('fl') and lt < 0.2: win = cv2.addWeighted(win, 1 - (0.2 - lt) * 3.5, np.full_like(win, 255), (0.2 - lt) * 3.5, 0)
    sh = int(math.sin(t * 80) * 10 * (1 - lt / 0.5)) if l.get('sh') and lt < 0.5 else 0
    fr[:, X0 + sh:X0 + sh + WW] = win
    cv2.line(fr, (X0 - 3, 0), (X0 - 3, H), (60, 201, 255), 5); cv2.line(fr, (X0 + WW + 2, 0), (X0 + WW + 2, H), (60, 201, 255), 5)
    # apresentador: só na abertura, viradas de capítulo, fim (H) e nos momentos de zoeira (zo)
    if host_big or l.get('zo'):
        dur = l['end'] - l['start'] + 0.3
        k = ease(lt / 0.25) * ease((dur - lt) / 0.25)
        br = 1 + 0.012 * math.sin(t * 1.7)
        hh = int((900 if host_big else 560) * br)
        rgb, a = host_img(l['pose'], hh)
        hx = (W // 2 - rgb.shape[1] // 2) if host_big else (W - rgb.shape[1] + 80 + int((1 - k) * 500))
        blend(fr, rgb, a, hx, H - hh + 40, k if host_big else 1.0)
    # título grande
    if l.get('title') and lt < 3.2:
        k = min(1, lt / 0.25) * min(1, (3.2 - lt) / 0.3)
        rgb, a = text_rgba([(l['title'], YEL if not l.get('tc') else tuple(l['tc']))], 92, 9, WW - 40)
        s = 1.25 - 0.25 * ease(lt / 0.25)
        if s != 1: rgb, a = cv2.resize(rgb, None, fx=s, fy=s), cv2.resize(a, None, fx=s, fy=s)[..., None]
        blend(fr, rgb, a, X0 + WW // 2 - rgb.shape[1] // 2, 70, k)
    draw_caption(fr, t, l, X0 + WW // 2, 905, 1500, 66)
    cv2.rectangle(fr, (0, 0), (int(W * t / TL['total']), 8), (60, 201, 255), -1)
    return fr

def frame_short(t):
    W, H = 1080, 1920
    i, l, cy, z = camera(t); S = strip(l['cap'])
    vh = H / (W / 800) / z; vw = 800 / z
    view = S.view(cy + vh * 0.22, vh, vw, l.get('x', 400))
    fr = cv2.resize(view, (W, H), interpolation=cv2.INTER_LINEAR)
    lt = t - l['start']
    if l.get('fl') and lt < 0.2: fr = cv2.addWeighted(fr, 1 - (0.2 - lt) * 3.5, np.full_like(fr, 255), (0.2 - lt) * 3.5, 0)
    if l['who'] == 'H':
        fr = (fr.astype(np.float32) * 0.5).astype(np.uint8)
        rgb, a = host_img(l['pose'], 1000); blend(fr, rgb, a, W // 2 - rgb.shape[1] // 2, H - 1000)
    elif l.get('zo'):
        dur = l['end'] - l['start'] + 0.3
        k = ease(lt / 0.25) * ease((dur - lt) / 0.25)
        rgb, a = host_img(l['pose'], 520); blend(fr, rgb, a, W - rgb.shape[1] + 120 + int((1 - k) * 500), H - 520)
    ht = t - SHORT[0] if SHORT else 99
    if SHORT and ht < 3.4:
        k = min(1, ht / 0.2) * min(1, (3.4 - ht) / 0.3)
        rgb, a = text_rgba([(SHORT[2], YEL)], 92, 10, 980)
        blend(fr, rgb, a, W // 2 - rgb.shape[1] // 2, 150, k)
    elif l.get('title') and lt < 3.2:
        k = min(1, lt / 0.25) * min(1, (3.2 - lt) / 0.3)
        rgb, a = text_rgba([(l['title'], YEL if not l.get('tc') else tuple(l['tc']))], 110, 10, 1000)
        blend(fr, rgb, a, W // 2 - rgb.shape[1] // 2, 170, k)
    draw_caption(fr, t, l, W // 2, 1060, 960, 70)
    if SHORT and SHORT[1] - t < 3.0:
        k = min(1, (3.0 - (SHORT[1] - t)) / 0.3)
        prgb, pa = pill('SEGUE A PÁGINA · VÍDEO COMPLETO NO CANAL', YEL, 44)
        blend(fr, prgb, pa, W // 2 - prgb.shape[1] // 2, 260, k)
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
    name, col = SPK.get(l['who'], SPK['X'])
    if l.get('name'): name = l['name']
    prgb, pa = pill(name, col, 30)
    blend(fr, prgb, pa, cx - prgb.shape[1] // 2, cy - rgb.shape[0] // 2 - pa.shape[0] - 6)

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
