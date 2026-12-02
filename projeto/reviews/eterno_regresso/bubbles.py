# Recorte dos balões (a partir do OCR) e nota de "desenho" de cada painel.
# Saída: crops/capNN.json = {"bubbles": [{y,y2,x0,x1,by0,by1,text}], "panels": [{y0,y1,art}]}
import json, glob, os, sys
import numpy as np, cv2
sys.argv = [sys.argv[0], 'x', 'x']
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
import importlib.util
from rapidocr_onnxruntime import RapidOCR
OCR = RapidOCR()
spec = importlib.util.spec_from_file_location('r', 'render.py'); R = importlib.util.module_from_spec(spec); spec.loader.exec_module(R)
os.makedirs('crops', exist_ok=True)
for f in sorted(glob.glob('ocr/cap*.json')):
    cap = os.path.basename(f)[:-5]; S = R.Strip(cap); oc = json.load(open(f))
    out = []; wm = []
    for b in oc['bubbles']:
        t = b['text']
        if any(k in t.upper().replace(' ', '') for k in ('SUSS', 'SISS', 'SUSY', 'CARAIO')):
            wm.append([int(b['y']), int(b['y2']), int(b['x']), len(t)]); continue
        if len(t) < 2: continue
        ty0, ty1, tx = b['y'], b['y2'], b['x']
        a0 = max(0, ty0 - 500); a1 = min(S.H, ty1 + 500)
        reg = S.view((a0 + a1) / 2, a1 - a0)
        g = cv2.cvtColor(reg, cv2.COLOR_BGR2GRAY)
        # largura real do texto: OCR só na faixa do balão
        band = reg[max(0, ty0 - a0 - 12):ty1 - a0 + 12]
        r, _ = OCR(band)
        xs = [p[0] for bx, _, sc in (r or []) for p in bx]
        if xs: tx0, tx1 = int(min(xs)), int(max(xs)); tx = (tx0 + tx1) // 2
        else: tx0, tx1 = tx - 60, tx + 60
        white = (g > 205).astype(np.uint8)
        white = cv2.morphologyEx(white, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(white, 4)
        cy = (ty0 + ty1) / 2 - a0; best = None
        for dy in range(-40, 41, 8):
            for dx in range(-160, 161, 16):
                yy, xx = int(cy + dy), int(tx + dx)
                if 0 <= yy < lab.shape[0] and 0 <= xx < 800 and lab[yy, xx] > 0:
                    k = lab[yy, xx]; x, y, w, h, area = [int(v) for v in st[k]]
                    if y <= ty0 - a0 + 4 and y + h >= ty1 - a0 - 4 and x <= tx0 + 6 and x + w >= tx1 - 6 and area < 0.45 * 800 * (a1 - a0) and w < 790:
                        if best is None or area < best[4]: best = (x, y, w, h, area)
        if best is None:  # sem contorno fechado: caixa em volta do texto
            out.append(dict(y=ty0, y2=ty1, x0=max(0, tx0 - 24), x1=min(800, tx1 + 24),
                                                                 by0=int(ty0 - 30), by1=int(ty1 + 30), text=t, closed=False)); continue
        x, y, w, h, _ = [int(v) for v in best]; m = 10
        out.append(dict(y=ty0, y2=ty1, x0=max(0, x - m), x1=min(800, x + w + m), by0=a0 + y - m, by1=a0 + y + h + m, text=t, closed=True))
    # painéis: nota de desenho = fração de pixels em tons médios (não papel branco, não preto chapado)
    pans = []
    for y0, y1 in json.load(open(f'panels/{cap}.json'))['panels']:
        v = S.view((y0 + y1) / 2, y1 - y0)[::4, ::4]
        g = cv2.cvtColor(v, cv2.COLOR_BGR2GRAY); sat = cv2.cvtColor(v, cv2.COLOR_BGR2HSV)[..., 1]
        art = float((((g > 35) & (g < 215)) | (sat > 60)).mean())
        pans.append(dict(y0=y0, y1=y1, art=round(art, 3)))
    json.dump(dict(bubbles=out, panels=pans, wm=wm), open(f'crops/{cap}.json', 'w'), ensure_ascii=False)
    print(cap, len(out), 'balões', sum(b['closed'] for b in out), 'fechados', len(pans), 'painéis', flush=True)
