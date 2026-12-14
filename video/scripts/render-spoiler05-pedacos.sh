#!/bin/bash
# Uso: scripts/render-spoiler05-pedacos.sh [máx. de pedaços]  (marca .ok em out/ep05; apague o .ok de um pedaço para refazê-lo)
# ONLY="p16 p17" scripts/render-spoiler05-pedacos.sh 1  → só esses pedaços, nessa ordem de número
# Renderiza em pedaços de 1 min (3600 quadros); pula os prontos (marca .ok). Retoma após reinício.
cd "$(dirname "$0")/.." && mkdir -p out/ep05
N=$(node -e "console.log(require('./src/spoiler05/ep/timeline.json').durationInFrames)")
P=3600; T=$(( (N+P-1)/P )); MAX=${1:-99}; n=0
for i in $(seq 1 $T); do
  id=$(printf "p%02d" $i)
  [ -f out/ep05/$id.ok ] && continue
  [ -n "$ONLY" ] && [[ " $ONLY " != *" $id "* ]] && continue
  [ $n -ge $MAX ] && break; n=$((n+1))
  a=$(( (i-1)*P )); b=$(( i*P-1 )); [ $b -ge $N ] && b=$((N-1))
  if npx remotion render SPOILER-05 out/ep05/$id.mp4 --frames=$a-$b --muted --codec=h264 --crf=18 > out/ep05/$id.log 2>&1; then
    touch out/ep05/$id.ok; echo "$id pronto $(date +%T)" >> out/ep05/queue.log
  else echo "$id FALHOU $(date +%T)" >> out/ep05/queue.log; fi
done
echo "FIM $(date +%T)" >> out/ep05/queue.log
