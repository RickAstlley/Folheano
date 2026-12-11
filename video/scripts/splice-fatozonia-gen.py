# Passo 3 do FatoZonia: cola os trechos refeitos na ElevenLabs (FLUX 3 Video Edit, sem o texto chinês) no vídeo.
# Dentro de cada trecho: quadro original nítido + pixels do gerado só na área do texto (caixas do OCR com folga
# + pixels claros que sumiram no gerado), com borda suave. Fora dos trechos fica a base já limpa.
# O quadro 0 do original é uma capa com texto: vira cópia do quadro 1.
# Uso: python3 splice-fatozonia-gen.py original.mp4 base.mp4 clips.json ocr.json pasta_gerados saida.mp4 [preview.png]
import cv2, json, re, sys, subprocess, numpy as np
SRC, BASE, CLIPS, OCR, GEN, OUT = sys.argv[1:7]
PREVIEW = sys.argv[7] if len(sys.argv) > 7 else None
clips = json.load(open(CLIPS))
ocr = {int(k): v for k, v in json.load(open(OCR))['ocr'].items()}
CJK = re.compile(r'[一-鿿]')
W, H, XF = 1080, 1920, 5  # XF: quadros de transição nas pontas de cada trecho
K = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))

def load_gen(i):
    cap = cv2.VideoCapture(f'{GEN}/g{i:02d}.mp4'); fps = cap.get(cv2.CAP_PROP_FPS); fr = []
    while True:
        ok, f = cap.read()
        if not ok: break
        fr.append(f)
    return fr, fps

def box_mask(f):
    m = np.zeros((H, W), np.uint8)
    for k in range(f - 6, f + 7):
        for box, t, s in ocr.get(k, []):
            if not CJK.search(t): continue
            p = np.array(box, np.int32)
            h = p[:, 1].max() - p[:, 1].min()
            pad = int(30 + 0.25 * h)
            x0, y0 = p.min(0) - pad; x1, y1 = p.max(0) + pad
            cv2.rectangle(m, (int(x0), int(y0)), (int(x1), int(y1)), 1, -1)
    return m

def diff_mask(orig, gen):
    go = cv2.cvtColor(orig, cv2.COLOR_BGR2GRAY).astype(np.int16)
    gg = cv2.cvtColor(gen, cv2.COLOR_BGR2GRAY).astype(np.int16)
    so = cv2.cvtColor(orig, cv2.COLOR_BGR2HSV)[..., 1]
    m = ((go > 170) & (so < 70) & ((go - gg) > 50)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, K(5))
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m, K(31)))
    out = np.zeros_like(m)
    for j in range(1, n):
        x, y, w, h, a = st[j]
        if m[y:y + h, x:x + w].sum() > 400 and w > 60 and h > 40:
            pad = int(30 + 0.3 * h)  # o letreiro grande tem sombra escura deslocada: cobre a caixa toda com folga
            cv2.rectangle(out, (x - pad, y - pad), (x + w + pad, y + h + pad), 1, -1)
    return out

def clip_masks(a, b, gf, gfps):
    # máscara de cada quadro = soma das máscaras de ±TW quadros (pega o texto também quando entra e sai em fade)
    cap = cv2.VideoCapture(SRC); cap.set(cv2.CAP_PROP_POS_FRAMES, a); ms = []
    for f in range(a, b):
        _, fo = cap.read()
        g = cv2.resize(gf[min(len(gf) - 1, int(round((f - a) / 30 * gfps)))], (W, H), interpolation=cv2.INTER_LANCZOS4)
        ms.append(np.maximum(box_mask(f), diff_mask(fo, g)))
    out = []
    for j in range(len(ms)):
        out.append(alpha(np.maximum.reduce(ms[max(0, j - TW):j + TW + 1])))
    return out

TW = 15

def alpha(m):
    return np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 14) * 1.6, 0, 1)[..., None]

cs, cb = cv2.VideoCapture(SRC), cv2.VideoCapture(BASE)
n = int(cb.get(cv2.CAP_PROP_FRAME_COUNT))
spans = [(round(c['a'] * 30), round(c['b'] * 30), c['i']) for c in clips]
gens, prev = {}, []
w = None if PREVIEW else subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-',
                                           '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
frames = []
for f in range(n):
    ok1, fo = cs.read(); ok2, fb = cb.read()
    if not ok2: break
    out = fb
    for a, b, i in spans:
        if a <= f < b:
            if i not in gens:
                gens.clear(); gf, gfps = load_gen(i); gens[i] = (gf, gfps, clip_masks(a, b, gf, gfps))
            gf, gfps, ams = gens[i]
            k = min(len(gf) - 1, int(round((f - a) / 30 * gfps)))
            g = cv2.resize(gf[k], (W, H), interpolation=cv2.INTER_LANCZOS4)
            al = ams[f - a]
            new = fo * (1 - al) + g * al
            e = min(f - a + 1, b - f) / XF  # transição suave com a base nas pontas
            e = 1.0 if (a == 0 and f < b - XF) else min(1.0, e)
            out = (fb * (1 - e) + new * e).astype(np.uint8)
            if PREVIEW and (f - a) % 24 == 12:
                v = fo.copy(); mm = al[..., 0] > 0.3; v[mm] = (v[mm] * 0.5 + np.array([0, 0, 255]) * 0.5).astype(np.uint8)
                prev.append(np.hstack([cv2.resize(v, (180, 320)), cv2.resize(out, (180, 320))]))
    if f == 1 and w: w.stdin.write(out.tobytes())  # quadro 0 (capa) = cópia do 1
    if w and f >= 1: w.stdin.write(out.tobytes())
    if PREVIEW and f > 20 * 30 and len(prev) >= 36: break
if w: w.stdin.close(); w.wait(); print('ok', OUT)
if PREVIEW:
    prev = prev[:36]
    while len(prev) % 6: prev.append(np.zeros_like(prev[0]))
    cv2.imwrite(PREVIEW, np.vstack([np.hstack(prev[j:j + 6]) for j in range(0, len(prev), 6)])); print('preview', len(prev))
