$ErrorActionPreference='Stop'
while(!(Test-Path finalframes/4270.jpg)){Start-Sleep -Seconds 2}
Start-Sleep 1
if((Get-ChildItem finalframes -Filter *.jpg).Count -ne 4271){throw 'missing frames'}
ffmpeg -v error -y -framerate 30 -i finalframes/%04d.jpg -i master.wav -vf "scale=1080:1920:out_range=tv:out_color_matrix=bt709,setsar=1,ass=story.ass,format=yuv420p" -af "aresample=48000,volume=3.1dB,alimiter=level=false:latency=true:limit=0.735" -c:v libx264 -threads 8 -preset veryfast -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart final.mp4
if($LASTEXITCODE){throw 'encode failed'}
ffmpeg -v error -y -i final.mp4 -vn -ar 16000 -ac 1 test.wav
python verify.py test.wav >score.log

