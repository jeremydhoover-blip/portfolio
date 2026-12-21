#!/usr/bin/env bash
# Shrinks a finished Debrief for the web and makes its poster.
# Usage: scripts/debrief-media.sh <racer id> <source.mp4> [poster second, default 12]
# Writes media/debrief/<id>.mp4 (720x1280, about 4 MB) and media/debrief/<id>.jpg.
set -euo pipefail
id="$1"; src="$2"; at="${3:-12}"
mkdir -p media/debrief
ffmpeg -v error -y -i "$src" -vf scale=720:1280 -c:v libx264 -preset slow -crf 25 -maxrate 1.6M -bufsize 3.2M \
  -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "media/debrief/$id.mp4"
ffmpeg -v error -y -ss "$at" -i "media/debrief/$id.mp4" -frames:v 1 -vf scale=540:960 -q:v 4 "media/debrief/$id.jpg"
ls -la "media/debrief/$id.mp4" "media/debrief/$id.jpg"
