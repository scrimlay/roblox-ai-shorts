Set-Location -LiteralPath $PSScriptRoot
ffmpeg -v error -y -framerate 30 -i frames/%04d.jpg -i master.wav -vf "scale=1080:1920:out_range=tv:out_color_matrix=bt709,setsar=1,ass=story.ass,format=yuv420p" -af "aresample=48000,volume=5.3dB,alimiter=level=false:latency=true:limit=0.79" -c:v libx264 -threads 10 -preset veryfast -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -metadata "title=Two Blinks" review.mp4
if ($LASTEXITCODE -ne 0) {throw "Encode failed"}
ffprobe -v error -show_entries stream=codec_name,nb_frames,width,height,duration,r_frame_rate,sample_rate -of compact review.mp4

