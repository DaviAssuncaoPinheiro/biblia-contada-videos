#!/bin/bash
# Tira o 1:1 e o 1.91:1 dos vídeos do lote 3 a partir do 9:16. Uso: tools/videos_lote3_formatos.sh <painel_video_1.91x1.jpg>
# O painel sai de: node tools/imagens_lote3.mjs <pasta> 1.5 PainelVideo
set -e; P=$1; D=entrega/anuncios/lote3; X="-c:v libx264 -preset medium -crf 18 -threads 2 -c:a copy -movflags +faststart"; COR="-colorspace bt709 -color_primaries bt709 -color_trc bt709"
for v in V5_leproso V6_cinco_minutos; do
  n=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$D/${v}_9x16.mp4")
  ffmpeg -v error -y -i "$D/${v}_9x16.mp4" -vf "crop=1080:1080:0:219" -pix_fmt yuv420p $X "$D/${v}_1x1.mp4"
  ffmpeg -v error -y -i "$D/${v}_9x16.mp4" -loop 1 -framerate 30 -i "$P" -filter_complex "[0:v]crop=1080:1080:0:219,scale=942:942:flags=lanczos,setsar=1[s];[1:v]scale=1800:942:in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv[p];[p][s]overlay=858:0,format=yuv420p[w]" -map "[w]" -map 0:a -frames:v "$n" $X $COR "$D/${v}_1.91x1.mp4"
done
