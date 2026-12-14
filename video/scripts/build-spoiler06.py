"""Linha do tempo da prévia do EP06 (PIX × Suécia) com a narração enviada pelo Asty.
- parte01 inteira + parte02 até "...sete em cada dez pessoas." (T01, T04, T05, T06)
- tira "a diarista," do T05
- encurta as pausas: 0,16 s no geral; mais longas só antes de número/virada (KEEP)
Tempos das palavras: raw/asty/words_parteNN.json (scripts/whisper-words.py), remapeados pelos cortes.
Saída: public/spoiler06/previa_narracao.wav + src/spoiler06/timeline.json"""
import json, re, subprocess, numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = f'{ROOT}/public/spoiler06/raw/asty'
SR = 48000
GAP = 0.1
# pausa que fica antes da palavra (normalizada) que vem depois do silêncio
KEEP = {'comeca': 0.4, 'em': 0.34, '3197': 0.9, 'no': 0.3, '689': 0.4, 'mas': 0.3, 'recorde': 0.25}
END_P2 = 'pessoas.'

def pcm(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('ç', 'c').replace('á', 'a').replace('é', 'e').replace('ã', 'a'))

def words(n):
    w = json.load(open(f'{RAW}/words_parte{n}.json'))
    out = []
    for x in w:  # junta pedaços que o whisper separa: "319" ",7"  "89" "%"  "e" "-mail"  "quinta" "-feira"
        if out and re.match(r'^[,.%\-]', x['text']) and x['text'] not in (',', '.'):
            out[-1]['text'] += x['text']
            out[-1]['end'] = x['end']
        else:
            out.append(dict(x))
    return out

a1, w1 = pcm(f'{RAW}/parte01.mp3'), words('01')
a2, w2 = pcm(f'{RAW}/parte02.mp3'), words('02')
k = next(i for i, x in enumerate(w2) if x['text'] == END_P2)
w2 = w2[: k + 1]
a2 = a2[: int((w2[-1]['end'] + 0.25) * SR)]
# tira "a diarista,"
i = next(i for i, x in enumerate(w2) if norm(x['text']) == 'diarista')
cut0, cut1 = w2[i - 1]['start'] - 0.02, w2[i + 1]['start'] - 0.02
f = int(0.012 * SR)
head, tail = a2[: int(cut0 * SR)], a2[int(cut1 * SR):]
ramp = np.linspace(1, 0, f, dtype=np.float32)
head[-f:] = head[-f:] * ramp + tail[:f] * (1 - ramp)
a2 = np.concatenate([head, tail[f:]])
d = cut1 - cut0 + f / SR
w2 = [x for j, x in enumerate(w2) if j not in (i - 1, i)]
for x in w2:
    if x['start'] >= cut1 - 0.01:
        x['start'] -= d
        x['end'] -= d
# junta as partes (0,4 s entre o gancho e o T04)
off = len(a1) / SR + 0.0
audio = np.concatenate([a1, np.zeros(int(0.05 * SR), np.float32), a2])
ws = w1 + [{**x, 'start': x['start'] + off + 0.05, 'end': x['end'] + off + 0.05} for x in w2]

# silêncios (abaixo de -60 dB, só aí se corta) → encurta
n = 480
mm = len(audio) // n
en = 10 * np.log10((audio[: mm * n].reshape(mm, n) ** 2).mean(1) + 1e-12)
q = en < -50
mp, i = [], 0
while i < mm:
    if q[i]:
        j = i
        while j < mm and q[j]:
            j += 1
        a, b = i * n / SR, j * n / SR
        if b - a >= 0.12 and a > 0.05:
            nxt = next((x for x in ws if x['start'] >= b - 0.25), None)
            prv = [x for x in ws if x['end'] <= a + 0.25]
            key = norm(nxt['text']) if nxt else ''
            want = KEEP.get(key, GAP)
            if prv and (prv[-1]['text'].endswith('?') or norm(prv[-1]['text']) == 'carteira'):
                want = max(want, 0.24)
            if prv and prv[-1]['text'].endswith('.') and want == GAP:
                want = 0.15
            want = min(want, b - a)
            if b - a - want > 0.02:
                c0 = a + want / 2
                mp.append((c0, c0 + (b - a - want)))
        i = j
    else:
        i += 1
pieces, last = [], 0
for (x, y) in mp:
    pieces.append(audio[int(last * SR): int(x * SR)])
    last = y
pieces.append(audio[int(last * SR):])
fx = int(0.008 * SR)
y = pieces[0]
for p in pieces[1:]:
    r = np.linspace(1, 0, fx, dtype=np.float32)
    y = np.concatenate([y[:-fx], y[-fx:] * r + p[:fx] * (1 - r), p[fx:]])
def remap(t):
    s = 0
    for (x, yy) in mp:
        if t >= yy:
            s += yy - x
        elif t > x:
            return x - s
    return t - s
for x in ws:
    x['start'], x['end'] = round(remap(x['start']), 3), round(remap(x['end']), 3)
lead = 0.12
y = np.concatenate([np.zeros(int(lead * SR), np.float32), y, np.zeros(int(0.9 * SR), np.float32)])
for x in ws:
    x['start'] += lead
    x['end'] += lead
end = len(y) / SR
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', f'{ROOT}/public/spoiler06/previa_narracao.wav'], input=y.astype(np.float32).tobytes())
json.dump({'end': round(end, 3), 'words': ws}, open(f'{ROOT}/src/spoiler06/timeline.json', 'w'), ensure_ascii=False)
print('dur', round(end, 2), 'cortes de pausa', len(mp), 'economia', round(sum(b - a for a, b in mp), 2))
print(' '.join(f"{x['text']}@{x['start']:.1f}" if x['text'][-1] in '.?' else x['text'] for x in ws))
