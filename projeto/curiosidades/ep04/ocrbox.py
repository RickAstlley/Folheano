# Caixas do texto chinês em todo o quadro (legenda do canto e etiquetas), a cada 0,2 s -> boxes.json
# Também pega números das grades (mantidos depois: só apaga texto com ideograma).
import cv2, json, re
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR(); cap = cv2.VideoCapture('src_raw.mp4'); fps = cap.get(5)
step = max(1, int(round(fps * 0.2))); n = 0; out = []
CJK = re.compile(r'[　-鿿＀-￯]')
while True:
    ok = cap.grab()
    if not ok: break
    if n % step == 0:
        _, f = cap.retrieve(); small = cv2.resize(f, (960, 540))
        r, _ = ocr(small)
        bx = []
        for b, t, s in (r or []):
            if not CJK.search(t): continue
            xs = [p[0] * 2 for p in b]; ys = [p[1] * 2 for p in b]
            bx.append([int(min(xs)), int(min(ys)), int(max(xs)), int(max(ys)), t])
        out.append([round(n / fps, 3), bx])
    n += 1
json.dump(out, open('boxes.json', 'w'), ensure_ascii=False)
print(len(out), sum(len(b) for _, b in out))
