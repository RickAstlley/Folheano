# Lê um resultado salvo de creative_get_flow_run_status (transcrições) e grava vo/words/<job>.json + urls.txt.
import json, sys, re, os
sess = dict(l.split() for l in open('sessions.txt') if l.strip())
by_sess = {v: k for k, v in sess.items()}
have = dict(l.split(None, 1) for l in open('urls.txt') if l.strip())
os.makedirs('vo/words', exist_ok=True)
for path in sys.argv[1:]:
    txt = open(path).read()
    d = json.loads(txt[txt.index('{'):]) if not txt.lstrip().startswith('{') else json.loads(txt)
    for t in d.get('transcripts', []):
        url = t['source']['url']; s = re.search(r'content_generation/([^/]+)/', url).group(1)
        job = by_sess.get(s)
        if not job: print('sem job para', s); continue
        json.dump({'words': t['words']}, open(f'vo/words/{job}.json', 'w'), ensure_ascii=False)
        if job not in have:
            open('urls.txt', 'a').write(f'{job} {url}\n'); have[job] = url
        print(job, len(t['words']), 'palavras')
