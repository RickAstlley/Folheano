# Legenda ASS palavra por palavra (blocos de ate 3 palavras, palavra atual em amarelo), a partir de words.json.
import json, re
W = json.load(open('words.json'))
FIX = {'maldeia': 'aldeia', 'Para': 'Pra', 'para': 'pra', 'Daí': 'Dali', 'graus': 'degraus'}
ws = []
for i, x in enumerate(W):
    t = x['w']; core = re.sub(r'[^\wÀ-ú]', '', t)
    if core in FIX: t = t.replace(core, FIX[core])
    if t == 'o' and i+1 < len(W) and W[i+1]['w'] == 'maldeia': t = 'uma'
    if t == 'esse' and W[i-1]['w'] == 'Mas': t = 'e se'
    if t == 'de' and i+1 < len(W) and W[i+1]['w'] == 'graus': continue
    ws.append(dict(x, w=t))
def ts(s): return f"{int(s//3600)}:{int(s%3600//60):02d}:{s%60:05.2f}"
out = ["[Script Info]", "PlayResX: 1080", "PlayResY: 1920", "", "[V4+ Styles]",
 "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
 "Style: C,Poppins ExtraBold,100,&H00FFFFFF,&H00FFFFFF,&H00140A0A,&H64000000,1,0,0,0,100,100,0,0,1,7,3,5,60,60,0,1",
 "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
# blocos: ate 3 palavras, quebra em pontuacao
blocks, cur = [], []
for x in ws:
    cur.append(x)
    if len(cur) == 3 or re.search(r'[.,?!:]$', x['w']): blocks.append(cur); cur = []
if cur: blocks.append(cur)
for bi, b in enumerate(blocks):
    nxt = blocks[bi+1][0]['s'] if bi+1 < len(blocks) else b[-1]['e']+1.0
    for k, x in enumerate(b):
        s = x['s']; e = b[k+1]['s'] if k+1 < len(b) else min(nxt, b[-1]['e']+0.6)
        txt = ' '.join(('{\\c&H3CC9FF&}' + y['w'].upper().rstrip('.,') + '{\\c&HFFFFFF&}') if j == k else y['w'].upper().rstrip('.,') for j, y in enumerate(b))
        pop = '{\\fscx112\\fscy112\\t(0,90,\\fscx100\\fscy100)}' if k == 0 else ''
        out.append(f"Dialogue: 0,{ts(s)},{ts(max(e, s+0.05))},C,,0,0,0,,{{\\pos(540,1200)}}{pop}{txt}")
open('caps.ass', 'w').write('\n'.join(out) + '\n')
print(len(blocks), 'blocos')
