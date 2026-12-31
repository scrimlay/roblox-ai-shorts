W=1080 node run.cjs finalframes 1845 1930 >_r1.log 2>&1 &
W=1080 node run.cjs finalframes 1999 2140 >_r2.log 2>&1 &
W=1080 node run.cjs finalframes 2140 2283 >_r3.log 2>&1 &
wait
powershell -NoProfile -ExecutionPolicy Bypass -File finish.ps1
mkdir -p cov013; cp finalframes/$(python -c "import json;c=json.load(open('cuts.json'));print('%04d'%round((c[35]+.62*(c[36]-c[35]))*30))").jpg cov013/0000.jpg
sed -i "s/cov012/cov013/g;s/\"WHAT'S\",845,189/\"DON'T\",760,185/;s/'BEHIND DAD?',945,164/'STOP MOVING',945,150/" thumb.py; python thumb.py
ffmpeg -v error -i final.mp4 -f null - 2>decode.log; wc -c decode.log
ffmpeg -v error -y -ss 62.8 -i final.mp4 -frames:v 1 -vf scale=360:-1 a.png; ffmpeg -v error -y -ss 69 -i final.mp4 -frames:v 1 -vf scale=360:-1 b.png
python -c "
from PIL import Image
S=Image.new('RGB',(1080,640))
for k,f in enumerate(['a.png','b.png','thumb.jpg']):S.paste(Image.open(f).convert('RGB').resize((360,640)),(k*360,0))
S.save('chk.jpg')"
ffmpeg -hide_banner -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12 > loud.log; grep -E "I:|Peak:" loud.log
