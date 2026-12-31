import subprocess as sp,json,re,hashlib,sys
from pathlib import Path
from PIL import Image
def run(*a):return sp.check_output(a,text=True,encoding='utf8')
p=Path('D:/Shorts/009 - Count The Doors');b=p/p.name
f='final.mp4'
stream=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',f))['streams']
v,a=stream
assert (v['width'],v['height'],v['r_frame_rate'],v['nb_frames'])==(1080,1920,'30/1','4023')
assert a['sample_rate']=='48000' and abs(float(v['duration'])-float(a['duration']))<.05
print('Video',v['codec_name'],v['duration'],v['nb_frames'],'audio',a['codec_name'],a['duration'])
sp.run(['ffmpeg','-xerror','-v','error','-i',f,'-map','0:v','-map','0:a','-f','null','-'],check=True)
print('decode ok')
meter=sp.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True).stderr.decode(errors='replace').split('Summary:')[-1]
print(meter[:410])
assert float(re.search(r'Peak:\s+([-.0-9]+)',meter)[1])<-1.5
srt=Path('story.srt').read_text(encoding='utf8').strip().split('\n\n')
script=[x['narration'] for x in json.load(open('plan.json'))['beats']]
assert [x.splitlines()[2] for x in srt]==script
def sec(x):
 h,m,s=re.split(':',x);return 3600*int(h)+60*int(m)+float(s.replace(',','.'))
prev=0
for q in srt:
 x,y=map(sec,q.splitlines()[1].split(' --> '));assert prev<=x<y<=134.1;prev=y
print('English captions',len(srt),'exact match, ordered, within bounds')
thumb=Path(str(b)+' Thumbnail.jpg')
assert Image.open(thumb).size==(1080,1920) and thumb.stat().st_size<2000000
print('Thumbnail bytes',thumb.stat().st_size)
print('sha256',hashlib.sha256(Path(f).read_bytes()).hexdigest())
c=json.load(open('cuts.json'))
ids=[round((c[j]*.56+c[j+1]*.44)*30) for j in range(62)]
expr='+'.join('eq(n\\,%d)'%n for n in ids)
sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf','select='+expr+',scale=126:224,tile=9x7','-frames:v','1','-q:v','2','delivery.jpg'],check=True)
print('Contact sheet sampled',len(ids),'frames')
