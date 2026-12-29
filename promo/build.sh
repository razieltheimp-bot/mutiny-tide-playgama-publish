#!/bin/bash
# Cuts the recorded take into the vertical promo. Usage: build.sh <take.webm> <font folder with pirata.ttf and sans800.ttf> <out.mp4>
set -e; V="$1"; F="$2"; OUT="$3"; T=$(mktemp -d)
seg(){ # n start dur caption
 ffmpeg -v error -y -ss $2 -t $3 -i "$V" -vf "fps=30,crop=540:960:0:0,scale=1080:1920:flags=lanczos,drawbox=x=0:y=1380:w=iw:h=190:color=0x0e2a33@0.82:t=fill,drawtext=fontfile=$F/sans800.ttf:text='$4':fontcolor=white:fontsize=66:x=(w-text_w)/2:y=1440" -an -c:v libx264 -pix_fmt yuv420p -crf 19 $T/$1.mp4; echo "file '$T/$1.mp4'" >> $T/list.txt; }
seg 1 2.0 2.2 "Rob the Company blind"
seg 2 6.3 2.3 "Sail the open sea"
seg 3 70.4 3.0 "Fire your broadsides"
seg 4 73.9 2.8 "Raid four trading companies"
seg 5 77.2 2.0 "Board their ships"
seg 6 79.3 2.4 "Take the loot"
seg 7 82.3 3.0 "Lose a fight..."
seg 8 88.9 4.4 "...and that captain hunts you"
ffmpeg -v error -y -f lavfi -i color=c=0x12808f:s=1080x1920:d=3.2:r=30 -vf "drawtext=fontfile=$F/pirata.ttf:text='Mutiny Tide':fontcolor=white:fontsize=190:x=(w-text_w)/2:y=660,drawtext=fontfile=$F/sans800.ttf:text='Free pirate game':fontcolor=0xf6b81c:fontsize=72:x=(w-text_w)/2:y=920,drawtext=fontfile=$F/sans800.ttf:text='Play in your browser':fontcolor=white:fontsize=60:x=(w-text_w)/2:y=1040,drawtext=fontfile=$F/sans800.ttf:text='Link in bio':fontcolor=white:fontsize=60:x=(w-text_w)/2:y=1130" -c:v libx264 -pix_fmt yuv420p -crf 19 $T/9.mp4; echo "file '$T/9.mp4'" >> $T/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/list.txt -c copy $T/v.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $T/v.mp4)
ffmpeg -v error -y -i $T/v.mp4 -stream_loop -1 -i "$(dirname "$0")/../game/snd/battle.mp3" -t $D -af "afade=t=in:d=0.4,afade=t=out:st=$(echo "$D-1.2"|bc):d=1.2" -c:v copy -c:a aac -b:a 160k -movflags +faststart "$OUT"
rm -rf $T; echo "$OUT $D s"
