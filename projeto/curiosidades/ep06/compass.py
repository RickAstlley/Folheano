# Bússola (36–53 s): acha 北 西 东 南 por template (várias escalas) a cada 0,2 s -> compass.json [[t, [[x0,y0,x1,y1,'N'|'O'|'L'|'S',score], ...]], ...]
import cv2, json, numpy as np
f = cv2.imread('chk/full40.png', 0)
TPL = {'N': f[446:504, 686:750], 'O': f[626:684, 496:560], 'L': f[626:684, 876:940], 'S': f[806:869, 686:750]}
cap = cv2.VideoCapture('src_raw.mp4'); fps = cap.get(5)
out = []
for t in np.arange(36.0, 53.2, 0.2):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, fr = cap.read()
    if not ok: break
    g = cv2.cvtColor(fr[:1300], cv2.COLOR_BGR2GRAY); hits = []
    for k, tp in TPL.items():
        best = (0, None, 1)
        for s in np.arange(0.7, 2.3, 0.1):
            tt = cv2.resize(tp, None, fx=s, fy=s)
            r = cv2.matchTemplate(g, tt, cv2.TM_CCOEFF_NORMED); _, mx, _, p = cv2.minMaxLoc(r)
            if mx > best[0]: best = (mx, p, s)
        mx, p, s = best
        if mx > 0.6:
            h, w = int(tp.shape[0] * s), int(tp.shape[1] * s)
            hits.append([p[0], p[1], p[0] + w, p[1] + h, k, round(float(mx), 2)])
    out.append([round(float(t), 2), hits])
json.dump(out, open('compass.json', 'w'))
for t, h in out[::5]: print(t, [(x[4], x[0], x[1], x[2]-x[0], x[5]) for x in h])
