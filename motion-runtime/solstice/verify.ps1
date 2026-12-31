ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames video.mp4 | Tee-Object probe.txt
ffmpeg -v error -xerror -i video.mp4 -f null -
if($LASTEXITCODE){throw 'decode'}
'Full decode passed'|Set-Content verify.txt
ffmpeg -y -v error -i video.mp4 -vf "fps=1/5,scale=108:192,tile=6x5" -frames:v 1 check.jpg
foreach($f in @('../nightfall/scored.mp4','video.mp4')){ffmpeg -v error -i $f -map 0:a -t 149 -c copy -f hash -}
python -I D:/Shorts/_Assets/Tools/reverse-animation/engine/filmstrip.py . "26,28,38,73,118.6" --dur 1 --fps 8 --width 90
