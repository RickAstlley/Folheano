# Todo texto do quadro a cada 0,2 s -> boxes.json [[t, [[x0,y0,x1,y1,texto,conf], ...]], ...] em pixels da fonte (1440x2560).
# Depois: zh.txt = legenda chinesa de baixo (y ~ 0,6..0,8 da altura).
import cv2, json
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR(); cap = cv2.VideoCapture('src_raw.mp4'); fps = cap.get(5)
SW, SH = int(cap.get(3)), int(cap.get(4)); S = 2.0
step = max(1, int(round(fps * 0.2))); n = 0; out = []
while True:
    ok = cap.grab()
    if not ok: break
    if n % step == 0:
        _, f = cap.retrieve(); small = cv2.resize(f, (int(SW / S), int(SH / S)))
        r, _ = ocr(small)
        bx = []
        for b, t, s in (r or []):
            xs = [p[0] * S for p in b]; ys = [p[1] * S for p in b]
            bx.append([int(min(xs)), int(min(ys)), int(max(xs)), int(max(ys)), t, round(float(s), 2)])
        out.append([round(n / fps, 3), bx])
    n += 1
json.dump(out, open('boxes.json', 'w'), ensure_ascii=False)
rows = []
for t, bx in out:
    txt = ' '.join(b[4] for b in sorted(bx, key=lambda b: b[0]) if 0.6 * SH < b[1] < 0.82 * SH and b[5] > 0.6)
    if rows and rows[-1][2] == txt: rows[-1][1] = t + 0.2
    else: rows.append([t, t + 0.2, txt])
with open('zh.txt', 'w') as fo:
    for a, b, t in rows:
        if t: fo.write(f'{a:7.2f} {b:7.2f} {t}\n')
print(len(out), sum(len(b) for _, b in out))
