ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames meridian.mp4 | Tee-Object probe.txt
ffmpeg -v error -xerror -i meridian.mp4 -f null -
if($LASTEXITCODE){throw 'decode'}
'Full decode passed'|Set-Content verify.txt
ffmpeg -y -v error -i meridian.mp4 -vf "fps=1/5,scale=108:192,tile=6x5" -frames:v 1 check.jpg
foreach($f in @('../solstice/video.mp4','meridian.mp4')){ffmpeg -v error -i $f -map 0:a -c copy -f hash -}
New-Item -ItemType HardLink -Path delivery/video.mp4 -Target (Resolve-Path meridian.mp4)
python -I D:/Shorts/_Assets/Tools/reverse-animation/engine/filmstrip.py delivery "99,105,147" --dur 1 --fps 8 --width 90




