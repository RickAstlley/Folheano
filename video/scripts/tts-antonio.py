"""Narração de prévia com a voz Microsoft pt-BR "Antonio" (edge-tts, sem custo).
Uso: python3 tts-antonio.py frases.json pasta_saida
frases.json = [{"id": "t01_1", "text": "..."}...]. Gera <id>.mp3 e <id>.json (tempos das palavras, s)."""
import sys, os, json, asyncio, certifi
certifi.where = lambda: os.environ.get('SSL_CERT_FILE', '/root/.ccr/ca-bundle.crt')
import edge_tts

async def one(text, mp3, js, rate):
    c = edge_tts.Communicate(text, 'pt-BR-AntonioNeural', rate=rate, boundary=os.environ.get('BOUNDARY','SentenceBoundary'),
                             proxy=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'))
    words, audio = [], bytearray()
    async for ch in c.stream():
        if ch['type'] == 'audio':
            audio += ch['data']
        elif ch['type'] == 'WordBoundary':
            words.append({'text': ch['text'], 'start': ch['offset'] / 1e7, 'end': (ch['offset'] + ch['duration']) / 1e7})
    open(mp3, 'wb').write(audio)
    json.dump(words, open(js, 'w'), ensure_ascii=False)

async def main(src, out, rate):
    for f in json.load(open(src)):
        mp3, js = f'{out}/{f["id"]}.mp3', f'{out}/{f["id"]}.json'
        if os.path.exists(mp3) and os.path.exists(js):
            continue
        await one(f['text'], mp3, js, rate)
        print(f['id'])

asyncio.run(main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else '+0%'))
