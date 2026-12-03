# Passo 2 do FatoZonia: tira as legendas e títulos chineses (caixas do OCR -> máscara das letras -> inpaint) e grava o vídeo limpo.
# Uso: python3 clean-fatozonia-base.py base_original.mp4 ocr.json public/fatozonia01/base.mp4 4
# Remove burned-in Chinese text: OCR boxes (±window) -> glyph mask -> inpaint ROI
import cv2, json, sys, numpy as np, subprocess
from multiprocessing import Pool
SRC, OCR, OUT, NPROC = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
d = json.load(open(OCR)); N = d['n']; ocr = {int(k): v for k, v in d['ocr'].items()}
MANUAL = [(60, 108, (250, 360, 830, 900))]  # single glyph 甘 missed by OCR
def boxes_for(i):
    out = []
    for k in range(i - 6, i + 7):
        for box, txt, c in ocr.get(k, []):
            if c < 0.45: continue
            xs = [p[0] for p in box]; ys = [p[1] for p in box]
            big = (max(ys) - min(ys)) > 120
            pad = 30 if big else 14
            out.append((int(min(xs)) - pad, int(min(ys)) - pad, int(max(xs)) + pad, int(max(ys)) + pad + 8, big))
    for a, b, bx in MANUAL:
        if a <= i <= b: out.append(bx + (True,))
    return out
K = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
def clean(f, i):
    bx = boxes_for(i)
    if not bx: return f
    H, W = f.shape[:2]
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); s = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)[..., 1]
    m = np.zeros((H, W), np.uint8); mb = np.zeros((H, W), np.uint8)
    for x0, y0, x1, y1, big in bx:
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
        sub = ((g[y0:y1, x0:x1] > 185) & (s[y0:y1, x0:x1] < 70)).astype(np.uint8)
        (mb if big else m)[y0:y1, x0:x1] |= sub
    m = cv2.dilate(m, K(11))
    if mb.any():
        mb = cv2.morphologyEx(mb, cv2.MORPH_OPEN, K(5))  # drop sparkle noise
        m = np.maximum(m, cv2.dilate(mb, K(45)))
    m = np.maximum(m, np.roll(np.roll(m, 6, 0), 6, 1))  # drop shadow
    m = cv2.dilate(m, K(5))
    ys, xs = np.nonzero(m)
    if len(ys) == 0: return f
    y0, y1 = max(0, ys.min() - 40), min(H, ys.max() + 40); x0, x1 = max(0, xs.min() - 40), min(W, xs.max() + 40)
    roi = f[y0:y1, x0:x1].copy()
    f[y0:y1, x0:x1] = cv2.inpaint(roi, m[y0:y1, x0:x1] * 255, 9, cv2.INPAINT_TELEA)
    return f
def work(rng):
    a, b = rng
    cap = cv2.VideoCapture(SRC); cap.set(cv2.CAP_PROP_POS_FRAMES, a)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1080x1920', '-r', '30', '-i', '-',
                          '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{OUT}.part{a:05d}.mp4'], stdin=subprocess.PIPE)
    for i in range(a, b):
        ok, f = cap.read()
        if not ok: break
        p.stdin.write(clean(f, i).tobytes())
    p.stdin.close(); p.wait(); return f'{OUT}.part{a:05d}.mp4'
if __name__ == '__main__':
    if len(sys.argv) > 5:  # preview mode: list of seconds
        cap = cv2.VideoCapture(SRC); ims = []
        for t in map(float, sys.argv[5].split(',')):
            i = int(t * 30); cap.set(cv2.CAP_PROP_POS_FRAMES, i); ok, f = cap.read()
            ims.append(cv2.resize(np.hstack([f.copy(), clean(f, i)]), (432, 384)))
        rows = [np.hstack(ims[j:j + 4]) for j in range(0, len(ims), 4)]
        cv2.imwrite(OUT, np.vstack(rows)); sys.exit()
    step = (N + NPROC - 1) // NPROC
    parts = Pool(NPROC).map(work, [(a, min(N, a + step)) for a in range(0, N, step)])
    open(OUT + '.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', OUT + '.txt', '-c', 'copy', OUT], check=True)
    print('ok', OUT)
