#!/bin/bash
# Renderiza o vídeo longo em 4 partes paralelas e junta.
cd "$(dirname "$0")"
T=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
python3 - "$T" <<'PY' > out/parts.txt
import sys; T=float(sys.argv[1]); q=T/4
for i in range(4): print(f"{i} {round(i*q*30)/30:.4f} {T if i==3 else round((i+1)*q*30)/30:.4f}")
PY
while read i a b; do python3 render.py yt out/yt_part$i.mp4 $a $b > out/yt_part$i.log 2>&1 & done < out/parts.txt
wait
for i in 0 1 2 3; do echo "file 'yt_part$i.mp4'"; done > out/yt_list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/yt_list.txt -c copy out/yt_video.mp4
echo pronto
