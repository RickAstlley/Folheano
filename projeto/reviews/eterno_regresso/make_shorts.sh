#!/bin/bash
# Cortes verticais (9:16, até 2:55) a partir da mesma linha do tempo do vídeo longo.
cd "$(dirname "$0")"
while [ ! -f out/yt_video.mp4 ]; do sleep 20; done
python3 - <<'PY' > out/shorts.txt
import json
for s in json.load(open('shorts.json')): print(s['id'], s['t0'], s['t1'], s['hook'])
PY
render_one() {
  id=$1; a=$2; b=$3; hook="$4"
  python3 render.py short out/short_$id.v.mp4 $a $b "$hook" < /dev/null > out/short_$id.log 2>&1
  python3 mix.py $a $b out/short_$id.wav < /dev/null >> out/short_$id.log 2>&1
  d=$(python3 -c "print(round($b-$a,2))")
  ffmpeg -nostdin -v error -y -i out/short_$id.v.mp4 -i out/short_$id.wav -filter_complex "[1:a]afade=t=in:d=0.3,afade=t=out:st=$(python3 -c "print($d-0.6)"):d=0.6,loudnorm=I=-14:TP=-1.5[a]" \
    -map 0:v -map "[a]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t $d \
    "/home/user/Folheano/entregas/Eterno_Regresso_Corte_$id.mp4" >> out/short_$id.log 2>&1
  echo "corte $id pronto"
}
export -f render_one
N=0
while read id a b hook; do render_one $id $a $b "$hook" & N=$((N+1)); if [ $((N%3)) -eq 0 ]; then wait; fi; done < out/shorts.txt
wait
echo todos os cortes prontos
