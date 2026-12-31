$ErrorActionPreference='Stop'
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames video.mp4 | Tee-Object probe.txt
ffmpeg -v error -xerror -i video.mp4 -f null -
if($LASTEXITCODE){throw 'decode'}
'Full headless decode passed'|Set-Content verify.txt
python compare.py
python -I D:/Shorts/_Assets/Tools/reverse-animation/engine/filmstrip.py . "4,62,73,106,118.6" --dur 1 --fps 8 --width 84
ffmpeg -v error -y -i video.mp4 -vf "fps=1/5,scale=108:192,tile=6x5" -frames:v 1 check.jpg
