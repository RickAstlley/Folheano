# Recorta o fundo verde das imagens do apresentador (projeto/imagens/narrador_manhwa) -> host/*.png com alfa.
import cv2, numpy as np, glob, os
SRC = '/home/user/Folheano/projeto/imagens/narrador_manhwa'
for f in sorted(glob.glob(SRC + '/*.png')):
    im = cv2.imread(f); hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    h, s, v = cv2.split(hsv)
    green = ((h > 35) & (h < 90) & (s > 90) & (v > 60)).astype(np.uint8)
    if green.mean() < 0.25: continue                      # fundo escuro: fica de fora
    a = 255 - cv2.GaussianBlur(green * 255, (5, 5), 0)
    # tira o reflexo verde da borda (despill)
    b, g, r = cv2.split(im.astype(np.int16))
    g = np.minimum(g, np.maximum(r, b) + 10)
    out = cv2.merge([b, g, r]).clip(0, 255).astype(np.uint8)
    rgba = cv2.cvtColor(out, cv2.COLOR_BGR2BGRA); rgba[..., 3] = a
    ys, xs = np.where(a > 20); rgba = rgba[ys.min():ys.max()+1, xs.min():xs.max()+1]
    cv2.imwrite('host/' + os.path.basename(f), rgba)
    print(os.path.basename(f), rgba.shape)
