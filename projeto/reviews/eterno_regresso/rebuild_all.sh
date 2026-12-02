#!/bin/bash
cd /home/user/Folheano/projeto/reviews/eterno_regresso
[ -f mix.wav ] || python3 mix.py < /dev/null
rm -f out/yt_video.mp4 out/yt_part*.mp4
./render_yt.sh < /dev/null
./mux_yt.sh < /dev/null
./make_shorts.sh < /dev/null
echo TUDO PRONTO
