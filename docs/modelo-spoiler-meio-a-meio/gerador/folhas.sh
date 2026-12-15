#!/bin/bash
# folhas.sh pasta_quadros saida_prefixo : rotula cada quadro com o tempo e monta folhas 4x3 (12 quadros)
IN=$1; OUT=$2; mkdir -p "$IN/rot"
for f in "$IN"/a_*.jpg; do b=$(basename "$f" .jpg); t=${b#a_}; t=$(echo "$t" | sed 's/^0*//'); [ -z "$t" ] && t=0
  m=$(python3 -c "t=float('${t:-0}' or 0); print(f'{int(t//60)}:{t%60:05.2f}')")
  ffmpeg -loglevel error -y -i "$f" -vf "scale=640:-1,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='$m':x=8:y=8:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.7" "$IN/rot/$b.jpg"; done
ls "$IN"/rot/*.jpg | sort > /tmp/lista_$$.txt; n=0
split -l 12 -d -a 2 /tmp/lista_$$.txt /tmp/parte_$$_
for p in /tmp/parte_$$_*; do args=(); while read l; do args+=(-i "$l"); done < "$p"; k=$(wc -l < "$p")
  ffmpeg -loglevel error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((k-1))); do printf "[$i:v]"; done)xstack=inputs=$k:layout=$(python3 -c "print('|'.join(f'{(i%4)*640}_{(i//4)*360}' for i in range($k)))"):fill=black" "${OUT}_$(printf %02d $n).jpg"; n=$((n+1)); done
rm -f /tmp/lista_$$.txt /tmp/parte_$$_*
