# Voz (Lotus, eleven_v4, take 1) acelerada 8% (96 s -> 89 s) com 0,15 s de respiro no início -> voz.wav + words.json no tempo final.
import json, subprocess
LEAD, TEMPO = 0.15, 1.08
raw = json.load(open('w1.json')); raw = raw['words'] if isinstance(raw, dict) else raw
words = []
for w in raw:
    tx = w['text']
    if w.get('type', 'word') != 'word' or tx.startswith('[') or tx.endswith(']'): continue
    words.append({'w': tx, 's': round(LEAD + w['start'] / TEMPO, 3), 'e': round(LEAD + w['end'] / TEMPO, 3), 'p': 1})
json.dump(words, open('words.json', 'w'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'v1.mp3', '-af', f'atempo={TEMPO},adelay={int(LEAD*1000)}|{int(LEAD*1000)}',
                '-ar', '48000', '-ac', '2', 'voz.wav'], check=True)
print('palavras', len(words), 'fim', words[-1]['e'])
