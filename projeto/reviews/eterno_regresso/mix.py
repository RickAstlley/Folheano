# Trilha completa: voz + música por capítulo (abaixa sozinha sob a voz) + impacto nos golpes + página virando.
#   python3 mix.py [t0 t1] -> mix.wav (ou recorte t0..t1 para os cortes verticais)
import json, os, sys, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
SR = 44100
SFX = '/home/user/Folheano/video/public/sfx/'
T = json.load(open('timeline.json')); L = T['lines']; total = T['total']
MUSIC = {'dark': 'music/dark.mp3', 'calm': 'music/calm.mp3', 'battle': 'music/battle.mp3'}
PLAN = {'cap-intro': 'battle', 'cap00': 'dark', 'cap01': 'calm', 'cap02': 'battle', 'cap03': 'dark', 'cap04': 'battle', 'cap05': 'calm',
        'cap06': 'dark', 'cap07': 'battle', 'cap08': 'dark', 'cap09': 'calm', 'cap10': 'battle'}

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

n = int((total + 1) * SR)
voice = load('voz.wav')[:n]; voice = np.pad(voice, (0, n - len(voice)))
# música: cada capítulo usa uma faixa em loop, com fade de 1,5 s nas trocas
mus = np.zeros(n, np.float32)
caps = []
for l in L:
    if not caps or caps[-1][0] != l['cap']: caps.append([l['cap'], l['start'], l['end']])
    caps[-1][2] = l['end']
cache = {}
for i, (c, a, b) in enumerate(caps):
    a = 0 if i == 0 else a - 1.2; b = total if i == len(caps) - 1 else caps[i + 1][1] + 0.3
    k = PLAN[c]
    if k not in cache: cache[k] = load(MUSIC[k])
    tr = cache[k]; seg_n = int((b - a) * SR)
    off = int((i * 37.0 % (len(tr) / SR - 5)) * SR)            # começa em pontos diferentes da faixa
    seg = np.tile(tr, int(np.ceil((seg_n + off) / len(tr))) + 1)[off:off + seg_n].copy()
    f = int(1.5 * SR); ramp = np.linspace(0, 1, f)
    seg[:f] *= ramp; seg[-f:] *= ramp[::-1]
    s0 = int(a * SR); mus[s0:s0 + seg_n] += seg[:max(0, min(seg_n, n - s0))]
# abaixa a música quando tem voz (envelope suave)
hop = 441
env = np.sqrt(np.convolve((voice[:len(voice) // hop * hop].reshape(-1, hop) ** 2).mean(1), np.ones(30) / 30, 'same'))
duck = np.where(env > 0.01, 0.30, 1.0)
duck = np.convolve(duck, np.ones(25) / 25, 'same')
gain = np.repeat(duck, hop); gain = np.pad(gain, (0, n - len(gain)), constant_values=1.0)
music_level = 0.22
mix = voice * 1.0 + mus * music_level * gain
# efeitos
hit = load(SFX + 'impacto.mp3') * 0.35; page = load(SFX + 'papel.mp3') * 0.5
for l in L:
    s0 = int(l['start'] * SR)
    if l.get('sh') or l.get('fl'): mix[s0:s0 + len(hit)] += hit[:max(0, n - s0)]
for c, a, b in caps[1:]:
    s0 = int((a - 0.9) * SR); mix[s0:s0 + len(page)] += page[:max(0, n - s0)]
t0 = float(sys.argv[1]) if len(sys.argv) > 1 else 0; t1 = float(sys.argv[2]) if len(sys.argv) > 2 else total
out = sys.argv[3] if len(sys.argv) > 3 else 'mix.wav'
seg = np.clip(mix[int(t0 * SR):int(t1 * SR)], -1, 1)
import wave
w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((seg * 32767).astype(np.int16).tobytes()); w.close()
print(out, round(len(seg) / SR, 1), 's')
