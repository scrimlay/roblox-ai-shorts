import numpy as np, wave, json, pathlib
cuts=[0]; a=[]
import subprocess
files=sorted(pathlib.Path('voice').glob('*.wav'))
assert len(files)==65
s=24000
def read(f,tempo):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-af','atempo='+str(tempo),'-ar','24000','-ac','1','-f','f32le','-']),'<f4')
dur=sum((f.stat().st_size-44)/96000 for f in files)
print(dur)
pause=[.43 if j in [1,3,8,12,13,15,19,21,24,32,35,37,42,43,44,47,51,52,56,60,61,63,64] else .1 for j in range(65)]
for j,f in enumerate(files):
 x=read(f,dur/(150-sum(pause)-1));a.extend([x,np.zeros(int(s*pause[j]))]);cuts.append(sum(map(len,a))/s)
cuts[-1]+=1
json.dump(cuts,open('cuts.json','w'));print(np.round(cuts,2))
y=np.pad(np.concatenate(a),(0,s))

rng=np.random.default_rng(2)
def fx(i,d,hz,end,v,noise=False):
 t=np.arange(int(s*d))/s
 u=np.convolve(rng.normal(size=len(t)),np.ones(int(12000/hz))/int(12000/hz),'same') if noise else np.sin(6.283*(hz*t+(end-hz)*t*t/(2*d)))
 j=int(s*i);y[j:j+len(t)]+=v*u*np.sin(np.pi*(t/d)**.52)**2
def cue(i,p=.35):return cuts[i]+p*(cuts[i+1]-cuts[i])
fx(0,cuts[64],350,0,.016,True)
for i in [2,3,5,6,8,16,18,22,25,27,29,30,31,33,38,43,44,45,50,52,53,57,63]:
 fx(cue(i,.07),.54,1140,0,.075,True)
for i in [2,8,13,19,22,30,38,44,53,61]:
 fx(cue(i),.42,139,34,.099)
for i in [12,37]:
 for k in range(3):fx(cue(i,.45)+.108*k,.138,162,87,.17)
for i in [1,10,33,34,36,52,60]:
 fx(cue(i,.56),.145,1040,437,.037)
for i in [7,14,19,53,55]:
 for k in range(5):fx(cue(i)+k*(.16 if i==14 else .058),.079,4200,0,.051,True)
for n in [1,2.71,4.06,5.23]:fx(cue(21,.41),1.25,380*n,378*n,.046/n)
fx(cuts[38],cuts[53]-cuts[38],740,0,.029,True)
fx(cue(53,.25),.61,650,0,.21,True)
music=read('original.wav',150/cuts[-1]);music=np.pad(music,(0,max(0,len(y)-len(music))))[:len(y)]
levels=np.interp(np.arange(len(y))/s,[0,.2,cuts[43],cuts[44],cuts[45],cuts[52],cuts[53],cuts[63],cuts[64],cuts[-1]-.43,cuts[-1]],[0,.038,.034,.006,.03,.016,.043,.023,.002,.044,0])
y+=music*levels/max(.001,np.std(music))
w=wave.open('mix.wav','wb');w.setparams((1,2,s,0,'NONE',''));w.writeframes((np.tanh(y*1.4)*32767).astype('<i2').tobytes());w.close()
