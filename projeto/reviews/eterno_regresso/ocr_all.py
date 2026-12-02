# OCR dos balões de todas as páginas (RapidOCR). Agrupa linhas próximas em balões.
# Saída: ocr/capNN.json = [{page, y, x, h, text}] com y na tira do capítulo (páginas de 800 px de largura empilhadas).
import glob, json, os, sys
from multiprocessing import Pool
import cv2

def run(path):
    from rapidocr_onnxruntime import RapidOCR
    global _ocr
    if '_ocr' not in globals(): _ocr = RapidOCR()
    im = cv2.imread(path); h, w = im.shape[:2]
    r, _ = _ocr(im)
    out = []
    for b, txt, sc in (r or []):
        if float(sc) < 0.6: continue
        ys = [p[1] for p in b]; xs = [p[0] for p in b]
        out.append((min(ys) * 800 / w, max(ys) * 800 / w, (min(xs) + max(xs)) / 2 * 800 / w, txt))
    return path, h * 800 / w, out

if __name__ == '__main__':
    os.makedirs('ocr', exist_ok=True)
    caps = sorted(glob.glob('pages/cap*'))
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 4) as pool:
        for d in caps:
            fs = sorted(glob.glob(d + '/*.jpg'))
            res = pool.map(run, fs)
            y0 = 0; lines = []
            for path, ph, out in res:
                pg = int(os.path.basename(path)[1:4])
                for a, b, x, t in sorted(out):
                    lines.append({'page': pg, 'y': round(y0 + a), 'y2': round(y0 + b), 'x': round(x), 'text': t})
                y0 += ph
            # balões: linhas com distância vertical < 40 px e x próximo
            bubbles = []
            for l in lines:
                if bubbles and l['y'] - bubbles[-1]['y2'] < 40 and abs(l['x'] - bubbles[-1]['x']) < 260:
                    bubbles[-1]['text'] += ' ' + l['text']; bubbles[-1]['y2'] = l['y2']
                else:
                    bubbles.append(dict(l))
            json.dump({'height': round(y0), 'pages': [os.path.basename(p) for p in fs], 'bubbles': bubbles},
                      open(f'ocr/{os.path.basename(d)}.json', 'w'), ensure_ascii=False, indent=0)
            print(d, len(bubbles), 'balões', flush=True)
