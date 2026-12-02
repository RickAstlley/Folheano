# Para cada fala da timeline: painel com desenho a mostrar ("pan" = [y0, y1]) e balão a recortar ("bub" = [x0, y0, x1, y1]).
#   python3 enrich.py   (depois de build.py timeline)
import json, re, difflib, unicodedata, os
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
T = json.load(open('timeline.json'))
C = {}
def crops(cap):
    if cap not in C: C[cap] = json.load(open(f'crops/{cap}.json'))
    return C[cap]
def norm(s):
    s = unicodedata.normalize('NFKD', re.sub(r'\[[^\]]*\]', '', s)).encode('ascii', 'ignore').decode().upper()
    return re.sub(r'[^A-Z ]', '', s)
CAPN = {f'cap{i:02d}': i for i in range(11)}
used_titles = set()
for l in T['lines']:
    vcap = l.get('vcap', l['cap']); c = crops(vcap); y = l['y']
    # balão: texto parecido e perto do y da fala (só fala de personagem/caixa do capítulo, não abertura)
    best = None
    if l['who'] != 'H' and 'vcap' not in l:
        tx = norm(l['text'])
        for b in c['bubbles']:
            if abs(b['y'] - y) > 1200: continue
            r = difflib.SequenceMatcher(None, tx, norm(b['text'])).ratio()
            if r >= 0.42 and (best is None or r > best[0]): best = (r, b)
    if best:
        b = best[1]; l['bub'] = [b['x0'], b['by0'], b['x1'], b['by1']]; ref = b['by1']
    else:
        ref = y
    # painel: mais desenho, perto (logo abaixo do balão ou do y)
    cand = []
    for p in c['panels']:
        if p['art'] < 0.45: continue
        cy = (p['y0'] + p['y1']) / 2
        d = cy - (ref + 350)
        if -1900 < d < 2600:
            cand.append((p['art'] - abs(d) / 2600 - (0.25 if d < -600 else 0), p))
    if cand:
        p = max(cand, key=lambda x: x[0])[1]; l['pan'] = [p['y0'], p['y1']]
    # título de capítulo na primeira fala de cada capítulo
    if l['cap'] in CAPN and l['cap'] not in used_titles:
        used_titles.add(l['cap']); l['title'] = f"CAPÍTULO {CAPN[l['cap']]}"; l.pop('tc', None)
json.dump(T, open('timeline.json', 'w'), ensure_ascii=False, indent=0)
n = len(T['lines']); print('balões', sum('bub' in l for l in T['lines']), 'de', n, '| painéis', sum('pan' in l for l in T['lines']))
