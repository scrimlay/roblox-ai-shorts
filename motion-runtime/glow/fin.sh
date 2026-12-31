cd /home/claude/v/glow
while [ $(ls frames/*.jpg|wc -l) -lt 4022 ]; do pgrep -f render.sh >/dev/null || (bash ../render.sh &) ; sleep 8; done
O=/mnt/user-data/outputs; mkdir -p $O
ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i master.wav -vf "scale=1080:1920:out_range=tv:out_color_matrix=bt709,setsar=1,ass=story.ass:fontsdir=/usr/share/fonts/truetype/google-fonts/ofl/archivoblack,format=yuv420p" -af "aresample=48000,volume=3.2dB,alimiter=level=false:latency=true:limit=0.79" -c:v libx264 -preset fast -crf 20 -maxrate 11M -bufsize 22M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$O/008 - Blackout.mp4"
cp Cover.png "$O/008 - Blackout.png"; cp story.srt "$O/008 - Blackout.srt"; cp upload.txt "$O/008 - Blackout.txt"; touch /home/claude/v/FIN
