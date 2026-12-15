import json, sys
a, b, saida = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3]
T = json.load(open('tempos.json')); S = json.load(open('sons.json'))
L = [f'# Bloco {a:.0f}–{b:.0f} s do episódio 6 (Spoiler do Brasil, PIX × Suécia)', '',
 'Formato: YouTube 16:9, 1920×1080, animação 2D vetorial no estilo do canal irmão Caso Frio, paleta do Brasil (verde #009C3B, amarelo #FFDF00, azul #002776, branco).',
 'Regras do dono: sem vídeo de banco, sem filtro por cima, sem tela vazia, um número grande por vez, legenda curta palavra a palavra embaixo, personagens nos lugares certos e na hora certa,',
 'móveis e objetos parados presos ao cenário, câmera sempre acompanha o que está sendo dito, NUNCA som de fundo contínuo (só efeitos curtos e baixos).', '',
 '## Frases da narração (tempo início–fim em segundos)']
for i, f in enumerate(T['frases']):
    if f['fim'] >= a and f['ini'] <= b: L.append(f"- {f['ini']:.2f}–{f['fim']:.2f}: {f['tela']}")
L += ['', '## Cenas (nome, entra, sai)'] + [f'- {n}: {x}–{y}' for n, x, y in S['cenas'] if y >= a and x <= b]
L += ['', '## Títulos grandes na tela (entra, sai, texto)'] + [f'- {x}–{y}: "{g}" / "{p}"' for x, y, g, p in S['tit'] if y >= a and x <= b]
L += ['', '## Efeitos sonoros (tempo, tipo, volume relativo 0–1). Todos curtos (30 ms a 1,3 s; o "aviao" tem 2,6 s), mixados uns 20 dB abaixo da voz e abaixados mais 6 dB enquanto a voz fala.'] + [f'- {t:.2f}: {k} ({v})' for t, k, v in S['som'] if a <= t <= b]
pausas = [(T['frases'][i]['fim'], T['frases'][i + 1]['ini'] - T['frases'][i]['fim']) for i in range(len(T['frases']) - 1) if a <= T['frases'][i]['fim'] <= b]
L += ['', '## Pausas entre frases (fim da frase, duração)', ', '.join(f'{x:.1f}: {d:.2f}s' for x, d in pausas), '', 'Volume final: normalizado em −14 LUFS, pico −1 dBTP.']
open(saida, 'w').write('\n'.join(L)); print(len(L), 'linhas')
