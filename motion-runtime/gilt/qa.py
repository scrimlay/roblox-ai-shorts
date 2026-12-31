from pathlib import Path as P
import re,subprocess as sp,json,hashlib
from PIL import Image,ImageDraw,ImageFont
import numpy as np
cuts=json.load(open('cuts.json'))
path='review.mp4'
def digest(f):
 return hashlib.sha256(P(f).read_bytes()).hexdigest()
def call(*args):
 return sp.check_output(args,text=True).strip()
def check_text():
 narration=[b['narration'] for b in json.load(open('plan.json'))['beats']]
 assert len(cuts)==len(narration)+1==66 and cuts[-1]==150
 for j,x in enumerate(P('story.srt').read_text().strip().split('\n\n')):
  k,tt,v=x.splitlines()
  assert v==narration[j] and int(k)==j+1
  assert tt.split(' --> ')[0]<tt.split(' --> ')[-1]
 assert j==64
 lines=[x.split('}',1)[1] for x in P('story.ass').read_text().splitlines() if x.startswith('Dialogue: ')]
 assert ' '.join(lines)==' '.join(narration)
 assert digest('mix.wav')==digest('../echo/mix.wav')
 assert digest('plan.json')==digest('../echo/plan.json')
 assert digest('D:/Shorts/005 - Zenith/005 - Zenith.mp4')=='411240a8cc4c78795d2f79432ccd052bba4e64d9e037301bc93385ade9b75ca8'
 refs=sorted(P('Penny Machine frames').glob('*.jpg'))
 assert len(refs)==24 and len(set(map(digest,refs)))==24
 for f in refs:Image.open(f).verify()
 result=dict(approved_previous_sha256=digest('D:/Shorts/005 - Zenith/005 - Zenith.mp4'),narration_and_script_sha256=digest('plan.json'),retained_mix_sha256=digest('mix.wav'),subtitle_cues=65,word_captions=len(lines),unique_reference_screenshots=len(refs),source='https://www.youtube.com/shorts/cC5uQ2a7f24')
 print(result)
 P('regression.json').write_text(json.dumps(result,indent=2))
def run():
 probe=json.loads(call('ffprobe','-v','error','-show_streams','-show_format','-of','json',path))
 v,a=probe['streams'];assert (v['width'],v['height'],v['codec_name'],v['r_frame_rate'],v['pix_fmt'],int(v['nb_frames']))==(1080,1920,'h264','30/1','yuv420p',4500)
 assert a['codec_name']=='aac' and a['sample_rate']=='48000'
 assert all(abs(float(x['duration'])-150)<.034 for x in (v,a,probe['format']))
 P('probe.json').write_text(json.dumps(probe,indent=2))
 proc=sp.run(['ffmpeg','-nostats','-hide_banner','-xerror','-i',path,'-vf','scale=216:384,blackdetect=d=.12:pix_th=.078,freezedetect=n=-55dB:d=0.55','-af','ebur128=peak=true:framelog=verbose','-f','null','NUL'],capture_output=True,check=True,text=True)
 s=proc.stderr;P('full-decode.log').write_text(s)
 print(s[s.index("Summary:"):][:510])
 flags=[l for l in s.splitlines() if 'black_start:' in l or 'freeze_start:' in l]
 print(flags[:10])
 assert not flags
 proc=sp.Popen(['ffmpeg','-loglevel','error','-xerror','-i',path,'-vf','scale=180:320:flags=bicubic','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
 sheets={}; ss=sorted(set([round(30*(.49*x+.51*y)) for x,y in zip(cuts,cuts[1:])]))
 keys=[0,2.25,4.6,12.81,15.36,19.63,21.99,22.54,31.91,32.88,37.52,41.77,46.89,49.73,50.8,54.73,57.6,58.54,63.03,65.85,68.39,68.94,70.86,72.11,75.78,76.65,77.02,82.94,86.47,89.17,94.61,97.87,100.63,102.21,102.5,104.61,107.25,111.36,115.93,118.87,119.59,120.67,121.31,123.88,126.5,136.56,137,138.79,147.29,149.27]
 groups=[ss[:35],ss[35:],list(map(lambda x:round(30*x),keys))[:25],list(map(lambda x:round(30*x),keys))[25:]]
 targets={}
 for j,g in enumerate(groups):
  cols=[7,6,5,5][j];out=Image.new('RGB',(cols*180,5*320))
  sheets[j]=out
  for k,n in enumerate(g):targets.setdefault(n,[]).append((out,180*(k%cols),320*(k//cols)))
 # Full-file motion audit and 1-second inspection sheets
 last=None;quality=[]
 boards=[Image.new('RGB',(10*108,5*192)) for _ in range(3)]
 for n in range(4500):
  block=proc.stdout.read(180*320*3);assert len(block)==172800
  im=Image.frombytes('RGB',(180,320),block)
  mat=np.asarray(im)[::4,::4].astype(np.int16)
  if n:quality.append([n,round(mat.mean(),2),round(np.abs(mat-last).mean(),3),round(mat.std(),2)])
  last=mat
  if n in targets:
   for o,x,y in targets[n]:o.paste(im,(x,y))
  if n%30==10:
   k=n//30;boards[k//50].paste(im.resize((108,192),Image.Resampling.LANCZOS),(k%10*108,k%50//10*192))
 assert not proc.stdout.read() and proc.wait()==0
 for j,out in sheets.items():out.save('final'+str(j)+'.jpg',quality=94)
 for j,out in enumerate(boards):out.save('sequence'+str(j)+'.jpg',quality=93)
 q=np.array(quality)
 np.savetxt('motion.csv',q,fmt='%i,%.2f,%.3f,%.2f',header="frame,mean_RGB,mean_delta,stddev")
 review=dict(sha256=digest(path),frames=4500,seconds=150,FFmpeg_alerts=flags,frame_average_RGB_range=[q[:,1].min(),q[:,1].max()],smallest_delta=q[:,2].min(),minimum_contrast=q[:,3].min(),most_abrupt_transitions_sec=[round(n/30,2) for n in q[q[:,2].argsort()[-18:],0]])
 print(review);P('audit.json').write_text(json.dumps(review,indent=2))
if __name__=='__main__':
 check_text()
 if P(path).exists():run()
