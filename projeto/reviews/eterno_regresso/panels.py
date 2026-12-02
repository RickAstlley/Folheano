# Detecta painéis na tira de cada capítulo (faixas separadas por linhas uniformes) e gera folhas de miniaturas.
# Saída: panels/capNN.json = [[y0, y1], ...] e panels/capNN_sheetK.png (miniaturas com o y de início).
import glob, json, os, sys
import numpy as np
from PIL import Image, ImageDraw
os.makedirs('panels', exist_ok=True)
for d in sorted(glob.glob('pages/cap*'))[int(sys.argv[1]) if len(sys.argv) > 1 else 0:]:
    cap = os.path.basename(d)
    rows = []
    for f in sorted(glob.glob(d + '/*.jpg')):
        im = Image.open(f).convert('L'); w, h = im.size
        if w != 800: im = im.resize((800, round(h * 800 / w)))
        rows.append(np.asarray(im))
    strip = np.concatenate(rows, 0); H = strip.shape[0]
    std = strip[:, ::4].std(1)
    gut = std < 5
    segs, start = [], None
    for y in range(H):
        if not gut[y] and start is None: start = y
        if gut[y] and start is not None:
            if y - start >= 160: segs.append([start, y])
            start = None
    if start is not None and H - start >= 160: segs.append([start, H])
    # quebra painéis muito altos em pedaços de ~1400
    out = []
    for a, b in segs:
        n = max(1, round((b - a) / 1400))
        for k in range(n): out.append([a + (b - a) * k // n, a + (b - a) * (k + 1) // n])
    json.dump({'height': H, 'panels': out}, open(f'panels/{cap}.json', 'w'))
    # miniaturas: 110 px de largura, altura até 190
    th = []
    for a, b in out:
        im = Image.fromarray(strip[a:b]).convert('RGB')
        im.thumbnail((110, 190))
        c = Image.new('RGB', (114, 206), (40, 40, 40)); c.paste(im, (2, 14))
        ImageDraw.Draw(c).text((2, 1), f'{a}', fill=(255, 220, 0))
        th.append(c)
    per = 14 * 4
    for k in range(0, len(th), per):
        sh = Image.new('RGB', (114 * 14, 206 * 4), (0, 0, 0))
        for i, c in enumerate(th[k:k + per]): sh.paste(c, ((i % 14) * 114, (i // 14) * 206))
        sh.save(f'panels/{cap}_sheet{k // per}.png')
    print(cap, H, len(out), 'paineis', (len(th) + per - 1) // per, 'folhas', flush=True)
