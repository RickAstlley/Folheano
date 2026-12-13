# Junta os tempos do alinhamento local (feito no texto com números por extenso) de volta nas palavras do texto
# original, para a legenda mostrar "5%", "2026" etc. Uso: python3 scripts/disp-words.py fala.txt words.json saida.json
import json, re, sys
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extenso.py')).read()
exec(src[:src.index('txt=open')])  # conv(), sem rodar a parte de linha de comando
fala, wj, out = sys.argv[1:4]
toks = open(fala).read().split()
W = [w for w in json.load(open(wj))['words'] if w.get('type', 'word') == 'word']
res, k = [], 0
for t in toks:
    n = len(conv(t).split())
    a, b = W[k], W[k + n - 1]
    res.append({'text': t, 'raw': conv(t), 'start': a['start'], 'end': b['end']})
    k += n
assert k == len(W), (k, len(W))
json.dump({'words': res}, open(out, 'w'), ensure_ascii=False, indent=0)
print(out, len(res))
