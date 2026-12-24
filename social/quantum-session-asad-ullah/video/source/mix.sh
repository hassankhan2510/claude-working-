#!/bin/bash
# Builds narration + ducked music into mix.wav (76.5 s)
set -e
cd "$(dirname "$0")"
OFF=(0.4 11.4 14.5 17.2 25.6 30.1 35.8 52.2 62.3 42.1 70.7)
IN=""; F=""; for i in 0 1 2 3 4 5 6 7 8 9 10; do IN="$IN -i vo/l$i.wav"; ms=$(python3 -c "print(int(${OFF[$i]}*1000))"); F="$F[$i:a]aresample=48000,aformat=channel_layouts=mono,adelay=${ms}:all=1[v$i];"; done
ffmpeg -v error -y $IN -i interloper-kevin-macleod.mp3 -filter_complex "$F[v0][v1][v2][v3][v4][v5][v6][v7][v8][v9][v10]amix=inputs=11:normalize=0,apad,atrim=0:76.5,loudnorm=I=-16:TP=-1.5,aformat=channel_layouts=stereo,asplit=2[vo][vsc];[11:a]aresample=48000,atrim=0:76.5,asetpts=PTS-STARTPTS,volume=0.55,afade=t=in:d=1,afade=t=out:st=73:d=3.5[mu];[mu][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck];[vo][duck]amix=inputs=2:normalize=0,alimiter=limit=0.89[out]" -map "[out]" -ar 48000 mix.wav
