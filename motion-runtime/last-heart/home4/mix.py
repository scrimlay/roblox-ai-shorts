import numpy as np, wave, json, pathlib
cuts=[0]; a=[]
for f in sorted(pathlib.Path('voice').glob('*.wav')):
 s=24000;x=np.frombuffer(__import__("subprocess").check_output(["ffmpeg","-v","error","-i",str(f),"-af","atempo=1.15","-f","f32le","-"]),"<f4"); x=x[:np.where(abs(x)>.006)[0][-1]+1600];a.extend([x,np.zeros(int(s*(.38 if len(cuts) in [11,15,19,20,22] else .12)))]);cuts.append(sum(map(len,a))/s)
cuts[-1]+=1
json.dump(cuts,open('cuts.json','w'));print(np.round(cuts,2))
y=np.pad(np.concatenate(a),(0,s))

rng=np.random.default_rng(2)
def fx(i,d,hz,end,v,noise=False):
 t=np.arange(int(s*d))/s
 u=np.convolve(rng.normal(size=len(t)),np.ones(int(12000/hz))/int(12000/hz),'same') if noise else np.sin(6.283*(hz*t+(end-hz)*t*t/(2*d)))
 j=int(s*i);y[j:j+len(t)]+=v*u*np.sin(np.pi*(t/d)**.52)**2
fx(0,cuts[16],480,0,.038,True)
for i in [0,1,2,3,5,9,12,13,14,16,17,20]:
 fx(cuts[i],.56,1500,0,.041,True)
for i in [1,2,3,13,14,17]:
 fx(cuts[i]+.35,.48,110,35,.103)
for j in [.25,.61,1.29,1.68]:
 fx(cuts[10]+j,.13,260,48,.13);fx(cuts[10]+j,.055,3200,0,.11,True)
j=cuts[15]+.59*(cuts[16]-cuts[15])
fx(j-.28,.62,140,31,.24);fx(j,1.1,6600,0,.065,True)
for k in range(50):fx(j+rng.random()*.93,.19,rng.uniform(1600,5800),3000,.009)
fx(cuts[21]+.72*(cuts[22]-cuts[21]),.09,2900,0,.16,True)
w=wave.open('mix.wav','wb');w.setparams((1,2,s,0,'NONE',''));w.writeframes((np.tanh(y*1.45)*32767).astype('<i2').tobytes());w.close()
