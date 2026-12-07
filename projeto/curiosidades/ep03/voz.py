# Junta as 3 partes da voz (Lotus, eleven_v4) com atempo 1.08 e grava voz.wav + words.json no tempo final.
import json, subprocess
AT = 1.08; LEAD = 0.15; GAP = 0.32
DUR = [57.156, 46.759, 71.158]
offs, t = [], LEAD
for d in DUR: offs.append(t); t += d/AT + GAP
total_voice = t - GAP
words = []
for i, off in enumerate(offs):
    for w in json.load(open(f'w{i+1}.json'))['words']:
        tx = w['text']
        if w.get('type') != 'word' or tx.startswith('[') or tx.endswith(']'): continue
        words.append({'w': tx, 's': round(off + w['start']/AT, 3), 'e': round(off + w['end']/AT, 3), 'p': i+1})
json.dump(words, open('words.json', 'w'), ensure_ascii=False)
flt = ';'.join(f'[{i}:a]atempo={AT},adelay={int(o*1000)}|{int(o*1000)}[a{i}]' for i, o in enumerate(offs))
subprocess.run(['ffmpeg','-v','error','-y','-i','v1.mp3','-i','v2.mp3','-i','v3.mp3','-filter_complex',
  flt + ';[a0][a1][a2]amix=inputs=3:normalize=0:duration=longest[v]','-map','[v]','-ar','48000','-ac','2','voz.wav'], check=True)
print('offs', [round(o,3) for o in offs], 'fim voz', round(total_voice,2), 'palavras', len(words))
