# Mistura a narração do EP03 com os efeitos (lista SFX do Episode.tsx, em JSON) sem renderizar quadros.
# uso: python3 scripts/mix-spoiler03-ep.py sfx.json saida.wav
# Mesmo resultado sonoro do <Audio> do Remotion: voz em volume 1, cada efeito com o seu volume, cortado em 3,2 s.
import json, subprocess, sys
import numpy as np
SR = 48000
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
fx = json.load(open(sys.argv[1]))
voz = load('public/spoiler03/ep_narracao.mp3')
tl = json.load(open('src/spoiler03/ep/timeline.json'))
n = int(round(tl['durationInFrames'] / 60 * SR))
mix = np.zeros((n, 2), dtype=np.float32)
mix[: min(n, len(voz))] += voz[:n]
cache = {}
for f, t, v in fx:
    if f not in cache:
        cache[f] = load(f'public/spoiler03/sfx/{f}.wav')[: int(3.2 * SR)]
    s = cache[f]
    a = int(round(round(t * 60) / 60 * SR))
    if a >= n: continue
    b = min(n, a + len(s))
    mix[a:b] += s[: b - a] * v
peak = float(np.abs(mix).max())
if peak > 0.99: mix *= 0.99 / peak
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s16le', sys.argv[2]], input=mix.tobytes(), check=True)
print(f'{sys.argv[2]}: {n / SR:.2f} s, pico antes {peak:.3f}, {len(fx)} efeitos')
