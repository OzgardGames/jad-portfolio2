#!/bin/bash
# Compress a raw capture (mp4/mov/gif) for the portfolio and make its poster.
#   scripts/compress-video.sh raw/clip.mov public/projects/foo/videos/clip.mp4
# Output: 1080p H.264, no audio (the site plays everything muted), faststart,
# plus clip.poster.webp next to it. Needs ffmpeg.
set -euo pipefail
in="$1"; out="$2"
mkdir -p "$(dirname "$out")"
ffmpeg -nostdin -v error -y -i "$in" \
  -vf "scale='min(1920,iw)':-2:flags=lanczos,pad=ceil(iw/2)*2:ceil(ih/2)*2" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -an -movflags +faststart "$out"
# Poster from 0.5s in, or the first frame for very short clips.
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")
ss=$(awk -v d="$dur" 'BEGIN{print (d>1)?0.5:0}')
ffmpeg -nostdin -v error -y -ss "$ss" -i "$out" -frames:v 1 -vf "scale='min(1280,iw)':-2" \
  -c:v libwebp -quality 78 "${out%.mp4}.poster.webp"
ls -lh "$out" "${out%.mp4}.poster.webp"
