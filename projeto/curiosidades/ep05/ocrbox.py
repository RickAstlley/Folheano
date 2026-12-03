# Todo texto do quadro a cada 0,2 s -> boxes.json [[t, [[x0,y0,x1,y1,texto,conf], ...]], ...]
# (legenda de baixo, títulos grandes, etiquetas, marca d'água). Depois: zh.txt = legenda de baixo.
import cv2, json
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR(); cap = cv2.VideoCapture('src_raw.mp4'); fps = cap.get(5)
step = max(1, int(round(fps * 0.2))); n = 0; out = []
while True:
    ok = cap.grab()
    if not ok: break
    if n % step == 0:
        _, f = cap.retrieve(); small = cv2.resize(f, (960, 540))
        r, _ = ocr(small)
        bx = []
        for b, t, s in (r or []):
            xs = [p[0] * 2 for p in b]; ys = [p[1] * 2 for p in b]
            bx.append([int(min(xs)), int(min(ys)), int(max(xs)), int(max(ys)), t, round(float(s), 2)])
        out.append([round(n / fps, 3), bx])
    n += 1
json.dump(out, open('boxes.json', 'w'), ensure_ascii=False)
# legenda de baixo (centro, y > 900)
rows = []
for t, bx in out:
    txt = ' '.join(b[4] for b in sorted(bx, key=lambda b: b[0]) if b[1] > 880 and b[5] > 0.6 and 300 < (b[0] + b[2]) / 2 < 1620)
    if rows and rows[-1][2] == txt: rows[-1][1] = t + 0.2
    else: rows.append([t, t + 0.2, txt])
with open('zh.txt', 'w') as fo:
    for a, b, t in rows:
        if t: fo.write(f'{a:7.2f} {b:7.2f} {t}\n')
print(len(out), sum(len(b) for _, b in out))
