# Retângulo de cada marca "SUSSYSCAN.COM" (faixa preta + seta verde) a partir da posição do OCR.
import json, glob, os, sys
import numpy as np, cv2
sys.argv = [sys.argv[0], 'x', 'x']
import importlib.util
spec = importlib.util.spec_from_file_location('r', 'render.py'); R = importlib.util.module_from_spec(spec); spec.loader.exec_module(R)
for f in sorted(glob.glob('crops/cap*.json')):
    cap = os.path.basename(f)[:-5]; d = json.load(open(f)); S = R.Strip(cap); rects = []
    for y, y2, x, n in d['wm']:
        a0, a1 = y - 25, y2 + 25
        v = S.view((a0 + a1) / 2, a1 - a0); g = cv2.cvtColor(v, cv2.COLOR_BGR2GRAY)
        band = g[20:-20]
        dark = (band < 45).mean(0) + (band > 200).mean(0)          # faixa preta com letra branca
        hsv = cv2.cvtColor(v[20:-20], cv2.COLOR_BGR2HSV)
        green = ((hsv[..., 0] > 35) & (hsv[..., 0] < 85) & (hsv[..., 1] > 120)).mean(0)
        col = (dark > 0.85) | (green > 0.2)
        xl = x; xr = x
        while xl > 0 and col[xl - 1:xl].any() or (xl > 0 and col[max(0, xl - 12):xl].any()): xl -= 1
        while xr < 799 and (col[xr:xr + 1].any() or col[xr:min(800, xr + 12)].any()): xr += 1
        # altura: linhas escuras da faixa
        rows = (g[:, xl:xr] < 45).mean(1) > 0.4
        ry = np.where(rows)[0]
        t0 = a0 + (ry[0] if len(ry) else 14); t1 = a0 + (ry[-1] if len(ry) else len(rows) - 14)
        rects.append([int(max(0, xl - 4)), int(t0 - 4), int(min(800, xr + 4)), int(t1 + 5)])
    d['wmrect'] = rects; json.dump(d, open(f, 'w'), ensure_ascii=False)
    print(cap, len(rects))
