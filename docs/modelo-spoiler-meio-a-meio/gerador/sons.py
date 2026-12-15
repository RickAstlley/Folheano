"""Sintetiza efeitos curtos (sem som de fundo contínuo), abaixa os efeitos quando a voz fala e grava mix.wav = voz + efeitos."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1] if len(sys.argv) > 1 else '.'
SR = 44100
rng = np.random.default_rng(7)
def tt(d): return np.arange(int(SR * d)) / SR
def env(n, a=.004, r=None):
    e = np.ones(n); na = max(1, int(SR * a)); e[:na] = np.linspace(0, 1, na)
    nr = int(SR * .006); e[-nr:] *= np.linspace(1, 0, nr); return e
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def pop():
    t = tt(.09); f = 520 + 520 * t / .09; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38) * env(len(t))
def whoosh():
    t = tt(.42); n = rng.standard_normal(len(t)); y = np.zeros_like(t)
    for i, c in enumerate(np.linspace(500, 2600, 8)):
        s = slice(i * len(t) // 8, (i + 1) * len(t) // 8); y[s] = bp(n, c * .7, c * 1.3)[s]
    return lp(y, 4000) * np.sin(np.pi * t / .42) ** 2 * 1.6
def ding():
    t = tt(.7); return (np.sin(2 * np.pi * 1320 * t) + .4 * np.sin(2 * np.pi * 2640 * t) + .2 * np.sin(2 * np.pi * 3960 * t)) * np.exp(-t * 7) * env(len(t)) * .6
def carimbo():
    t = tt(.16); return (np.sin(2 * np.pi * 110 * t) * np.exp(-t * 30) + lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 60) * .8) * env(len(t))
def moedas():
    y = np.zeros(int(SR * .38))
    for k in range(4):
        t = tt(.18); s = np.sin(2 * np.pi * (2600 + k * 430) * t) * np.exp(-t * 30); i = int(SR * k * .06); y[i:i + len(s)] += s[:len(y) - i] * .5
    return y * env(len(y))
def bip():
    t = tt(.13); return np.sign(np.sin(2 * np.pi * 1050 * t)) * .25 * env(len(t), .003) + np.sin(2 * np.pi * 1050 * t) * .3 * env(len(t))
def erro():
    a = tt(.14); x = np.concatenate([np.sin(2 * np.pi * 330 * a) * env(len(a)), np.zeros(int(SR * .04)), np.sin(2 * np.pi * 247 * a) * env(len(a))]); return x * .6
def papel():
    t = tt(.2); n = hp(rng.standard_normal(len(t)), 2500); am = np.abs(lp(rng.standard_normal(len(t)), 40)); am /= am.max() + 1e-9
    return n * am * np.sin(np.pi * t / .2) * .7
def clique():
    t = tt(.03); return hp(rng.standard_normal(len(t)), 1500) * np.exp(-t * 220) * env(len(t), .001)
def sino():
    t = tt(1.3); return sum(a * np.sin(2 * np.pi * f * t) for f, a in [(880, 1), (1760 * 1.01, .5), (2640 * 1.02, .25), (1320 * .99, .3)]) * np.exp(-t * 3.2) * env(len(t)) * .45
def aviao():
    t = tt(2.6); return lp(rng.standard_normal(len(t)), 300) * np.sin(np.pi * t / 2.6) ** 2 * 2.2
def chaves():
    y = np.zeros(int(SR * .4))
    for k in range(7):
        t = tt(.12); s = hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 50); i = int(SR * rng.uniform(0, .26)); y[i:i + len(s)] += s * .5
    return y * env(len(y))
def porta():
    t = tt(.22); return (lp(rng.standard_normal(len(t)), 500) * np.exp(-t * 25) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 18)) * env(len(t))
FX = {k: v for k, v in globals().items() if k in 'pop whoosh ding carimbo moedas bip erro papel clique sino aviao chaves porta'.split()}
GANHO = {'pop': .16, 'whoosh': .10, 'ding': .10, 'carimbo': .22, 'moedas': .12, 'bip': .10, 'erro': .12, 'papel': .12, 'clique': .14, 'sino': .10, 'aviao': .10, 'chaves': .12, 'porta': .15}
voz, sr = sf.read(D + '/voz.wav'); assert sr == SR
if voz.ndim > 1: voz = voz.mean(1)
fx = np.zeros(len(voz) + SR * 3)
lista = json.load(open(D + '/sons.json'))['som']
cache = {}
for t0, tipo, v in lista:
    if tipo not in cache: s = FX[tipo](); cache[tipo] = s / (np.abs(s).max() + 1e-9)
    s = cache[tipo]; i = int(t0 * SR); fx[i:i + len(s)] += s * GANHO[tipo] * v
fx = fx[:len(voz)]
# ducking: efeitos 6 dB mais baixos enquanto a voz soa
e = np.sqrt(lp(voz ** 2, 8).clip(0)); fala = (e > .02).astype(float); fala = lp(fala, 6).clip(0, 1)
fx *= 1 - .5 * fala
mix = voz + fx
pico = np.abs(mix).max(); mix = mix / pico * .95 if pico > .95 else mix
sf.write(D + '/mix.wav', mix, SR); sf.write(D + '/efeitos.wav', fx, SR)
print(len(lista), 'efeitos; pico do efeito', round(float(np.abs(fx).max()), 3), '; pico da voz', round(float(np.abs(voz).max()), 3))
