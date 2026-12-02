# Planos (quadros) do vídeo, em ordem de leitura e no tempo das palavras.
#   python3 shots.py   (depois de build.py timeline e enrich.py) -> timeline.json["shots"] = [[t, cap, y0, y1], ...]
# Cada capítulo vira um mapa "altura na página -> tempo": a fala i está no y do seu balão e começa em start_i.
# Todo quadro com desenho entra quando a narração chega nele (o quadro do balão já está na tela quando a fala começa).
# Quadros apertados demais (< MIN_SHOT) saem, ficando os de mais desenho; os cortes caem no começo de uma palavra.
# Escolhas manuais em shots_manual.json ({"id_da_fala": [[índice_da_palavra, "capNN", y0, y1], ...]})
# substituem os planos automáticos durante aquela fala.
import json, os, bisect
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
T = json.load(open('timeline.json')); L = [l for l in T['lines'] if not l.get('off')]
MAN = {k: v for k, v in json.load(open('shots_manual.json')).items() if not k.startswith('_')} if os.path.exists('shots_manual.json') else {}
MIN_SHOT, LEAD, ART = 1.1, 0.12, 0.30

def anchor(l): return l['bub'][1] if 'bub' in l else l['y']
WSTART = sorted(w[1] for l in L for w in l['words'])

def snap(t):
    """Leva o corte para o começo da palavra mais perto (até 0,45 s), ou deixa no silêncio."""
    for l in L:
        if l['start'] - 0.05 <= t <= l['end']:
            j = bisect.bisect_left(WSTART, t)
            c = [w for w in WSTART[max(0, j - 2):j + 2] if abs(w - t) < 0.45]
            return (min(c, key=lambda w: abs(w - t)) - LEAD) if c else t
    return t

shots = []
caps = []
for l in L:
    if l['cap'] not in caps: caps.append(l['cap'])
for cap in caps:
    ls = [l for l in L if l['cap'] == cap]
    if cap == 'cap-intro' or 'vcap' in ls[0]:
        for l in ls:
            if 'vcap' in l:
                y0, y1 = l['pan'] if 'pan' in l else (l['y'] - 600, l['y'] + 800)
                shots.append([l['start'] - LEAD, l['vcap'], y0, y1, 9, 0])
        continue
    ps = [p for p in json.load(open(f'crops/{cap}.json'))['panels'] if p['art'] >= ART]
    # nós do mapa (y -> t), só com âncoras crescentes
    knots = []
    for l in ls:
        a = anchor(l)
        if not knots or a > knots[-1][0] + 40: knots.append((a, l['start']))
    end_t = ls[-1]['end']; end_y = max(p['y1'] for p in ps)
    if end_y > knots[-1][0]: knots.append((end_y, end_t))
    if knots[0][0] > 0: knots.insert(0, (0, ls[0]['start'] - LEAD))
    ky = [k[0] for k in knots]
    def f(y):
        j = bisect.bisect_right(ky, y) - 1
        if j >= len(knots) - 1: return knots[-1][1]
        (y0, t0), (y1, t1) = knots[j], knots[j + 1]
        return t0 + (t1 - t0) * (y - y0) / max(1, y1 - y0)
    cand = []   # [ideal, cap, y0, y1, prioridade, lo, hi]
    # quadro de cada fala: o do balão; se o balão ocupa boa parte dele (quase só texto), o próximo quadro
    owner = {}
    for l in ls:
        a = anchor(l); p = next((p for p in ps if p['y0'] <= a < p['y1']), None)
        if p and 'bub' in l and (l['bub'][3] - l['bub'][1]) / (p['y1'] - p['y0']) > 0.33:
            p = next((q for q in ps if q['y0'] >= l['bub'][3] - 40 and q['y0'] - l['bub'][3] < 900), p)
        if p: owner.setdefault(p['y0'], l)
    for p in ps:
        hl = [owner[p['y0']]] if p['y0'] in owner else []   # quadro com a fala de alguém: prioridade
        if hl:
            t = hl[0]['start'] - LEAD; lo, hi = t - 1.0, t + 0.1
        else:
            t = f(p['y0']); lo, hi = t - 1.8, t + 3.0
        cand.append([t, cap, p['y0'], p['y1'], p['art'] + (1 if hl else 0), lo, hi])
    cand.sort(key=lambda c: c[0])
    t0c = min(cand[0][0], ls[0]['start'] - LEAD)
    for c in cand: c[5] = max(c[5], t0c)
    cand[0][0] = cand[0][5] = t0c
    # agenda: cada quadro dentro da sua janela e com pelo menos MIN_SHOT de tela;
    # se não couber, sai o de menor prioridade do trecho apertado
    def schedule(cs):
        t = []
        for j, c in enumerate(cs):
            x = max(c[0], c[5], t[-1] + MIN_SHOT if t else c[5])
            if x > c[6]:
                x = c[6]; k = j - 1
                while k >= 0 and x - t[k] < MIN_SHOT:
                    t[k] = x - MIN_SHOT
                    if t[k] < cs[k][5]: return None, (k, j)
                    x = t[k]; k -= 1
                x = c[6]
            t.append(x)
        return t, None
    while True:
        t, bad = schedule(cand)
        if t: break
        k, j = bad
        drop = min(range(max(1, k), j + 1), key=lambda i: cand[i][4]) if j >= 1 else 1
        cand.pop(drop)
    for c, x in zip(cand, t): c[0] = x
    if len(cand) > 1 and end_t - cand[-1][0] < MIN_SHOT * 0.7 and cand[-1][4] < 1: cand.pop()
    cand = [c[:6] for c in cand]
    for c in cand: c[0] = snap(c[0])
    shots += cand
shots.sort(key=lambda s: s[0])

# escolhas manuais: trocam os planos dentro da fala e o plano de antes continua depois dela
PY1 = {}
def y1_of(cap, y0):
    if cap not in PY1: PY1[cap] = {p['y0']: p['y1'] for p in json.load(open(f'crops/{cap}.json'))['panels']}
    return PY1[cap][y0]
for l in L:
    m = MAN.get(l['id'])
    if not m: continue
    a, b = l['start'] - LEAD, l['end']
    before = [s for s in shots if s[0] <= b]
    resume = before[-1][:] if before and m.get('resume', True) else None
    nxt_auto = [s for s in shots if s[0] >= b]
    shots = [s for s in shots if not (a - 0.05 <= s[0] < b + (0.6 if not m.get('resume', True) else 0))]
    for wi, cap, y0 in m['shots']:
        t = a if wi == 0 else (l['start'] + wi - 0.04 if isinstance(wi, float) else l['words'][wi][1] - LEAD)
        shots.append([t, cap, y0, y1_of(cap, y0), 9, 1])
    if resume and (not nxt_auto or nxt_auto[0][0] - b > 1.0):
        resume[0] = b + 0.05; shots.append(resume)
    shots.sort(key=lambda s: s[0])

# junta planos iguais seguidos
out = []
for s in shots:
    if out and out[-1][1:4] == s[1:4]: continue
    out.append([round(s[0], 3), s[1], int(s[2]), int(s[3])])
out[0][0] = 0.0
T['shots'] = out
json.dump(T, open('timeline.json', 'w'), ensure_ascii=False, indent=0)
dur = [b[0] - a[0] for a, b in zip(out, out[1:])]
used = len({tuple(s[1:]) for s in out})
tot = sum(len([p for p in json.load(open(f'crops/cap{i:02d}.json'))['panels'] if p['art'] >= ART]) for i in range(11))
print('planos', len(out), '| quadros diferentes', used, 'de', tot, '| média', round(T['total'] / len(out), 2), 's | menor', round(min(dur), 2))
