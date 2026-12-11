# EP03: troca trechos da narração por regravações mais informativas (raw/v2/rN_*.mp3).
# Para cada troca: acha o trecho antigo nas palavras alinhadas da tomada, corta no meio das pausas
# antes e depois, cola o trecho novo (sem o silêncio das pontas) e grava take_X_v2.mp3,
# words_X_v2.json (tempos deslocados) e fala_X_v2.txt (texto com o trecho novo).
import json, re, subprocess, sys, unicodedata
RAW = 'public/spoiler03/raw'
# [tomada, primeiras palavras do trecho antigo, últimas palavras do trecho antigo, regravação]
SWAPS = [
    ('s01v2', 'O Brasil ainda está no começo. Mas', 'detalhe. É sinal.', 'r0_s01'),
    ('s02', 'Quem acompanha o dia a dia', 'agora eu vou lá.', 'r2_s02'),
    ('s03', 'O desenvolvedor. Ele não pode', 'cobra por esse meio.', 'r3_s03'),
    ('s04', 'O desenho é preventivo.', 'vira promessa.', 'r5_s04'),
    ('s05a', 'As multas aplicadas são', 'foi desmembrado.', 'r6_s05a'),
    ('s08', 'Porque lei que fica', 'papel bonito.', 'r7_s08'),
]
n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()))
def words(p):
    return [w for w in json.load(open(p))['words'] if w.get('type', 'word') == 'word']
def find(ws, phrase, after=0):
    p = [n(x) for x in phrase.split()]
    for i in range(after, len(ws) - len(p) + 1):
        if all(n(ws[i + k]['text']) == p[k] for k in range(len(p))):
            return i
    raise SystemExit(f'não achei: {phrase}')
def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
def fala_text(take):
    if take == 's01v2':
        return open(f'{RAW}/fala_s01_abertura.txt').read().strip() + ' ' + open(f'{RAW}/fala_s01.txt').read().split('Olha só', 1)[1].join(['Olha só', ''])
    return open(f'{RAW}/fala_{take}.txt').read()
for take, a, b, r in SWAPS:
    W = words(f'{RAW}/words_{take}.json')
    i = find(W, a)
    j = find(W, b, i) + len(b.split()) - 1
    cutA = (W[i - 1]['end'] + W[i]['start']) / 2 if i else max(0, W[i]['start'] - 0.05)
    cutB = (W[j]['end'] + W[j + 1]['start']) / 2 if j + 1 < len(W) else dur(f'{RAW}/take_{take}.mp3')
    N = words(f'{RAW}/v2/{r}_words.json')
    nA, nB = max(0, N[0]['start'] - 0.04), N[-1]['end'] + 0.06
    padA = max(0.02, W[i]['start'] - cutA - 0.04)
    padB = max(0.02, cutB - W[j]['end'] - 0.06)
    newlen = padA + (nB - nA) + padB
    shift = newlen - (cutB - cutA)
    out = W[:i] + [{**w, 'start': round(w['start'] - nA + cutA + padA, 3), 'end': round(w['end'] - nA + cutA + padA, 3)} for w in N] + [{**w, 'start': round(w['start'] + shift, 3), 'end': round(w['end'] + shift, 3)} for w in W[j + 1:]]
    json.dump({'words': out}, open(f'{RAW}/words_{take}_v2.json', 'w'), ensure_ascii=False)
    fc = (f'[0:a]atrim=0:{cutA:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[a];'
          f'aevalsrc=0:d={padA:.3f}:s=44100[z1];'
          f'[1:a]atrim={nA:.3f}:{nB:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[b];'
          f'aevalsrc=0:d={padB:.3f}:s=44100[z2];'
          f'[0:a]atrim={cutB:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[c];'
          f'[a][z1][b][z2][c]concat=n=5:v=0:a=1[o]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{RAW}/take_{take}.mp3', '-i', f'{RAW}/v2/{r}.mp3', '-filter_complex', fc, '-map', '[o]', '-c:a', 'libmp3lame', '-b:a', '192k', f'{RAW}/take_{take}_v2.mp3'], check=True)
    # texto: troca o trecho antigo (da 1ª à última frase) pelo novo
    txt = re.sub(r'\s+', ' ', fala_text(take))
    s0 = txt.index(a); s1 = txt.index(b, s0) + len(b)
    txt = txt[:s0] + open(f'{RAW}/v2/{r}.txt').read().strip() + txt[s1:]
    open(f'{RAW}/fala_{take}_v2.txt', 'w').write(txt.strip() + '\n')
    print(f'{take}: {cutA:.2f}–{cutB:.2f} s ({cutB-cutA:.1f} s) → {newlen:.1f} s · tomada {dur(f"{RAW}/take_{take}_v2.mp3"):.1f} s')
