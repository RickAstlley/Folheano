# OCR das legendas chinesas do canto superior esquerdo, a cada 0,4 s -> zh.txt (início, fim, texto)
import cv2, json
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR(); cap = cv2.VideoCapture('src_raw.mp4'); fps = cap.get(5)
step = int(fps * 0.4); n = 0; rows = []
while True:
    ok = cap.grab()
    if not ok: break
    if n % step == 0:
        _, f = cap.retrieve(); r, _ = ocr(f[0:210, 0:1100])
        txt = ' / '.join(t for b, t, s in (r or []) if float(s) > 0.6)
        t = n / fps
        if rows and rows[-1][2] == txt: rows[-1][1] = t + 0.4
        else: rows.append([t, t + 0.4, txt])
    n += 1
with open('zh.txt', 'w') as fo:
    for a, b, t in rows:
        if t: fo.write(f'{a:7.2f} {b:7.2f} {t}\n')
print(len(rows))
