#!/bin/zsh
# Join the rendered build (0-7.8 s) with the real hero video: a 0.5 s dissolve at 7.3 s, then the film plays to 10 s.
# Encoded with a keyframe every 6 frames so a page can scrub it by scroll. Run from design/hero-build.
set -e
VID=../../preview/public/media/hero-1080.mp4
XF="xfade=transition=fade:duration=0.5:offset=7.3,trim=0:10,setpts=PTS-STARTPTS"
ENC=(-c:v libx264 -crf 19 -preset slow -g 6 -bf 0 -pix_fmt yuv420p -movflags +faststart -an)
ffmpeg -loglevel error -y -i teardown-out/film-desk.mp4 -i $VID \
  -filter_complex "[0:v]settb=1/60,fps=60,setsar=1[v0];[1:v]fps=60,settb=1/60,scale=1920:1080:flags=lanczos,setsar=1[v1];[v0][v1]${XF}[v]" -map "[v]" $ENC test/hero-desk.mp4
if [[ -f teardown-out/film-phone.mp4 ]]; then
ffmpeg -loglevel error -y -i teardown-out/film-phone.mp4 -i $VID \
  -filter_complex "[0:v]settb=1/60,fps=60,setsar=1[v0];[1:v]fps=60,settb=1/60,crop=603:1072:1000:0,scale=1080:1920:flags=lanczos,setsar=1[v1];[v0][v1]${XF}[v]" -map "[v]" $ENC test/hero-phone.mp4
fi
ls -la test/*.mp4
