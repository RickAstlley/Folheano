# Roteiro -> pedidos de voz -> cortes por fala -> timeline.json + voz.wav
#   python3 build.py jobs        lista os pedidos de voz (jobs.json) a partir de script/cap*.txt
#   python3 build.py split       baixa vo/<job>.mp3 (urls.txt) e corta cada take nas falas
#   python3 build.py timeline    monta timeline.json e voz.wav
# Formato do roteiro (script/capNN.txt), uma fala por linha:  y | Q | texto | opções
#   y = centro do plano na tira do capítulo (px, 800 de largura) ou "=" (mesmo plano)
#   Q = quem fala (H apresentador, E Encrid, R Rem, F barqueiro, ...); texto pode ter [tags] do eleven_v4
#   opções: t=TÍTULO, tc=r,g,b, z=zoom, x=centro horizontal, sh (tremor), fl (flash), name=NOME
import sys, os, json, re, glob, subprocess, wave
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
VOICES = {
 'H': 'QyWUOLLpCqeUq1ZnuAup',  # apresentador Folheano: Leo Antonio — Narrator
 'E': '4XmhZ74tBbUVCXIYNMMo',  # Encrid: Leonardo - Deep & Resonant (mesma do vídeo do cap. 1)
 'F': 'NvHN9pLXN2C3JhUv7ZCi',  # barqueiro: Rannox Elion
 'R': 'ELBrtmIkk40wCZ5YnlwM',  # Rem: Thiago
 'M': 'zoe2cQFqDDW4DteHDEWI',  # mercenário aposentado: Manoel Lopes
 'T': 'r4jY5hfuHMGDRJvImtRm',  # mercenários / taverna: Mr. Horwards
 'K': 'O4zHchxaTYyyLhoM3tNt',  # garoto: Zel
 'S': 'X3j2R63Qu4Gdv6dsU2hB',  # soldados, comandantes: Moutella
 'C': 'bqGNAuwlV9Yp1InN7IgE',  # cavaleiro de pluma vermelha: Wilson Wong
 'V': 'zJ72ys7tsUtDi2rbhNPg',  # velho encapuzado: Begonsi
 'J': '3gem3OI2VZ4v8d4ra5sM',  # Jaxon: Dagozin
 'G': 'td1pAqucJKi0fIG1UBXD',  # Ragna: Luiz
 'A': 'H6CTgG0uZDmiNsMwijeo',  # aldeões, outros: Neto
 'O': 'H2bV051FngNxkuTNROyc',  # Vengeance / oficiais: Eduardo
 'W': 'JgC47uWQV1gKpJtcT73r',  # comandante fada: Angela
 'Y': 'fs3nd19KF2GO2hLTzkBm',  # guerreira inimiga: Lucinda
 'U': 'KFngny3CPdDkcmlKEUlK',  # Audin: nunessilva
 'N': 'E5C8Vu0jXy5PxnTjSgmn',  # Ragna: Richard Castro
 'B': 'e42kBJM4meSMyRbPHGNh',  # Andrew Gardner: Thall Paulo
 'Z': 'oSHjab50V5OS5WLcJC5j',  # assassino: banesVoice
}
MAXC = 1700

def parse():
    lines = []
    for f in sorted(glob.glob('script/cap*.txt')):
        cap = os.path.basename(f)[:-4]; prev_y = 0
        for n, raw in enumerate(open(f, encoding='utf-8')):
            raw = raw.strip()
            if not raw or raw.startswith('#'): continue
            parts = [p.strip() for p in raw.split('|')]
            y, who, text = parts[0], parts[1], parts[2]
            opts = {}
            for o in (parts[3].split(';') if len(parts) > 3 and parts[3] else []):
                k, _, v = o.partition('='); opts[k.strip()] = v.strip() if v else True
            vcap = None
            if ':' in y: vcap, y = y.split(':')
            y = prev_y if y == '=' else int(y); prev_y = y
            lines.append(dict(id=f'{cap}_{n:03d}', cap=cap, y=y, who=who, text=text, **opts, **({'vcap': vcap} if vcap else {})))
    return lines

def spoken(t): return re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', t)).strip()

def jobs(lines):
    out = []
    groups = {}
    for l in lines: groups.setdefault((l['cap'] if l['who'] == 'E' else 'all', l['who']), []).append(l)
    for (cap, who), ls in groups.items():
        chunk, size, k = [], 0, 0
        for l in ls + [None]:
            if l is None or (chunk and size + len(l['text']) > MAXC):
                out.append(dict(id=f'{cap}_{who}_{k}', voice=VOICES[who], who=who, lines=[x['id'] for x in chunk],
                                text='\n\n'.join(x['text'] for x in chunk)))
                chunk, size, k = [], 0, k + 1
            if l is not None: chunk.append(l); size += len(l['text']) + 2
    return out

SR = 44100
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32)
def save(path, a):
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(np.clip(a, -32768, 32767).astype(np.int16).tobytes()); w.close()

def split_take(a, weights):
    """Corta o take em len(weights) falas. Candidatos = silêncios; escolhe por programação dinâmica
    os cortes mais próximos das posições esperadas (proporcionais ao texto), preferindo pausas longas."""
    n = len(weights)
    hop = int(SR * 0.01); fr = len(a) // hop
    rms = np.sqrt((a[:fr * hop].reshape(fr, hop) ** 2).mean(1) + 1e-9)
    db = 20 * np.log10(rms / 32768); sil = db < -40
    runs, s0 = [], None
    for i, v in enumerate(sil):
        if v and s0 is None: s0 = i
        if not v and s0 is not None:
            if i - s0 >= 12: runs.append((s0, i))
            s0 = None
    voiced = np.where(~sil)[0]
    first, last = (int(voiced[0]), int(voiced[-1])) if len(voiced) else (0, fr)
    runs = [r for r in runs if r[0] > first and r[1] < last]
    if n == 1: return [a[max(0, first - 4) * hop:(last + 5) * hop]], []
    w = np.array(weights, float); cum = np.cumsum(w)[:-1] / w.sum()
    T = last - first; exp = first + T * cum
    K = len(runs); mid = np.array([(r[0] + r[1]) / 2 for r in runs]); ln = np.array([r[1] - r[0] for r in runs], float)
    if K < n - 1:
        cuts = [(int(e) - 5, int(e) + 5) for e in exp]
    else:
        INF = 1e18
        cost = lambda i, k: abs(mid[k] - exp[i]) / 100.0 - 1.6 * min(ln[k], 90) / 100.0
        dp = np.full((n - 1, K), INF); bk = np.zeros((n - 1, K), int)
        for k in range(K): dp[0, k] = cost(0, k)
        for i in range(1, n - 1):
            best, bi = INF, -1
            for k in range(K):
                if k - 1 >= 0 and dp[i - 1, k - 1] < best: best, bi = dp[i - 1, k - 1], k - 1
                if bi >= 0: dp[i, k] = best + cost(i, k); bk[i, k] = bi
        k = int(np.argmin(dp[n - 2])); sel = [k]
        for i in range(n - 2, 0, -1): k = bk[i, k]; sel.append(k)
        cuts = [runs[k] for k in reversed(sel)]
    bounds = [first] + [x for r in cuts for x in r] + [last + 1]
    segs = [(bounds[2 * i], bounds[2 * i + 1]) for i in range(n)]
    return [a[max(0, s0 - 4) * hop:(s1 + 5) * hop] for s0, s1 in segs], [(r[1] - r[0]) / 100 for r in cuts]

if __name__ == '__main__':
    cmd = sys.argv[1]
    L = parse()
    if cmd == 'jobs':
        J = jobs(L); json.dump(J, open('jobs.json', 'w'), ensure_ascii=False, indent=1)
        print(len(L), 'falas,', len(J), 'pedidos,', sum(len(j['text']) for j in J), 'caracteres')
        for j in J: print(j['id'], len(j['lines']), len(j['text']))
    elif cmd == 'split':
        import difflib
        J = json.load(open('jobs.json')); os.makedirs('vo/lines', exist_ok=True)
        urls = dict(l.split(None, 1) for l in open('urls.txt') if l.strip())
        byid = {x['id']: x for x in L}
        norm = lambda w: re.sub(r'[^\w]', '', w.lower())
        for j in J:
            mp3 = f"vo/{j['id']}.mp3"
            if not os.path.exists(mp3):
                subprocess.run(['curl', '-sS', '-o', mp3, urls[j['id']].strip()], check=True)
            a = load(mp3); n = len(a)
            toks = [(w, li) for li, lid in enumerate(j['lines']) for w in spoken(byid[lid]['text']).split(' ')]
            wf = f"vo/words/{j['id']}.json"
            if not os.path.exists(wf):          # uma fala só: usa o take inteiro
                times = None
            else:
                ws, intag = [], False
                for w in json.load(open(wf))['words']:
                    t = w['text']
                    if w.get('type', 'word') != 'word': continue
                    if t.startswith('['): intag = True
                    if not intag: ws.append(w)
                    if t.endswith(']'): intag = False
                sm = difflib.SequenceMatcher(None, [norm(t) for t, _ in toks], [norm(w['text']) for w in ws], autojunk=False)
                times = [None] * len(toks)
                for x0, y0, k in sm.get_matching_blocks():
                    for q in range(k): times[x0 + q] = (ws[y0 + q]['start'], ws[y0 + q]['end'])
                miss = sum(t is None for t in times)
                if miss: print(j['id'], 'palavras sem tempo:', miss)
            spans = []
            for li, lid in enumerate(j['lines']):
                idx = [k for k, (_, l2) in enumerate(toks) if l2 == li]
                if times is None:
                    spans.append((0.0, n / SR, None)); continue
                known = [times[k] for k in idx if times[k]]
                if not known: print('  sem tempo na fala', lid); spans.append(None); continue
                spans.append((known[0][0], known[-1][1], [(toks[k][0], times[k]) for k in idx]))
            for li, lid in enumerate(j['lines']):
                sp = spans[li]
                if sp is None: continue
                s0 = max(0.0, sp[0] - 0.06); s1 = sp[1] + 0.14
                if li + 1 < len(spans) and spans[li + 1]: s1 = min(s1, spans[li + 1][0] - 0.02)
                save(f'vo/lines/{lid}.wav', a[int(s0 * SR):int(s1 * SR)])
                wl = []
                if sp[2]:
                    for w, tm in sp[2]:
                        if tm: wl.append([w, round(tm[0] - s0, 3), round(tm[1] - s0, 3)])
                        else: wl.append([w, None, None])
                json.dump(wl, open(f'vo/lines/{lid}.json', 'w'), ensure_ascii=False)
            print(j['id'], 'ok', len(j['lines']))
    elif cmd == 'timeline':
        t = 0.6; out = []; prev = None; voice = []
        for l in L:
            if l.get('off'): continue
            p = f"vo/lines/{l['id']}.wav"
            if not os.path.exists(p): print('falta', p); continue
            a = load(p); dur = len(a) / SR
            if prev is not None:
                t += 1.6 if prev['cap'] != l['cap'] else (0.42 if prev['who'] == l['who'] else 0.55)
            ws = spoken(l['text']).split(' ')
            wt = np.array([len(w) + 2 for w in ws], float); wt = np.cumsum(wt) / wt.sum()
            s0, s1 = t + 0.03, t + dur - 0.05
            words = [[w, round(s0 + (s1 - s0) * (wt[i - 1] if i else 0), 3), round(s0 + (s1 - s0) * wt[i], 3)] for i, w in enumerate(ws)]
            jf = p[:-4] + '.json'
            if os.path.exists(jf):
                real = json.load(open(jf))
                if len(real) == len(words):
                    for i, (w, a0, a1) in enumerate(real):
                        if a0 is not None: words[i] = [w, round(t + a0, 3), round(t + a1, 3)]
            out.append(dict(l, start=round(t, 3), end=round(t + dur, 3), words=words, audio=p))
            voice.append((t, a)); t += dur; prev = l
        total = t + 2.0
        for k, l in enumerate(out):
            l['pose'] = k % 28; l['pose_small'] = int(l['start'] // 22) % 28
            if l.get('z'): l['z'] = float(l['z'])
            if l.get('x'): l['x'] = int(l['x'])
            if l.get('tc'): l['tc'] = [int(v) for v in l['tc'].split(',')]
            if l.get('tc') is None: l.pop('tc', None)
        json.dump(dict(total=round(total, 3), lines=out), open('timeline.json', 'w'), ensure_ascii=False, indent=0)
        buf = np.zeros(int(total * SR) + SR, np.float32)
        for t0, a in voice: i = int(t0 * SR); buf[i:i + len(a)] += a
        save('voz.wav', buf)
        print(len(out), 'falas, total %.1f s (%.1f min)' % (total, total / 60))
