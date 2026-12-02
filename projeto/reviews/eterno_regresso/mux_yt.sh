#!/bin/bash
cd "$(dirname "$0")"
while [ ! -f out/yt_video.mp4 ]; do sleep 20; done
ffmpeg -v error -y -i out/yt_video.mp4 -i mix.wav -filter_complex "[1:a]loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "/home/user/Folheano/entregas/Eterno_Regresso_Caps_0-10_YouTube.mp4"
echo longo pronto
