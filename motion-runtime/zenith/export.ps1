$ErrorActionPreference='Stop'
if(!$env:MERIDIAN_EXISTING){node run.cjs all}
if($LASTEXITCODE){throw 'render'}
ffmpeg -v error -n -framerate 24 -i frames/%04d.jpg -i ../solstice/video.mp4 -map 0:v -map 1:a -vf "scale=1080:1920,setsar=1,ass=story.ass,fade=out:st=149.53:d=0.5,format=yuv420p" -c:v h264_nvenc -cq 16 -b:v 0 -maxrate 16M -bufsize 32M -t 150 -c:a copy -movflags +faststart zenith2.mp4
if($LASTEXITCODE){throw 'encode'}
./check.ps1







