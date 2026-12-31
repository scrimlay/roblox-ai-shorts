import numpy as np, wave, json, pathlib
cuts=[0]; a=[]
for f in sorted(pathlib.Path('voice').glob('*.wav')):
 s=24000;x=np.fromfile(f,"<f4",offset=44); x=x[:np.where(abs(x)>.006)[0][-1]+1600];a.extend([x,np.zeros(int(s*(.55 if len(cuts) in [7,12,16] else .24)))]);cuts.append(sum(map(len,a))/s)
cuts[-1]+=1
json.dump(cuts,open('cuts.json','w'));print(np.round(cuts,2))
y=np.pad(np.concatenate(a),(0,s))

rng=np.random.default_rng(2)
def fx(i,d,hz,end,v,noise=False):
 t=np.arange(int(s*d))/s
 u=np.convolve(rng.normal(size=len(t)),np.ones(int(12000/hz))/int(12000/hz),'same') if noise else np.sin(6.283*(hz*t+(end-hz)*t*t/(2*d)))
 j=int(s*i);y[j:j+len(t)]+=v*u*np.sin(np.pi*(t/d)**.52)**2
fx(0,cuts[4],480,0,.085,True)
fx(cuts[1]-.45,1,115,32,.095)
for j in range(9):fx(cuts[2]+j*.27,.14,700,0,.18,True)
for i in [7,11,12,15]:
 for k in [.25,.72]:
  fx(cuts[i]+k,.15,175,54,.12);fx(cuts[i]+k,.07,3800,0,.074,True)
fx(cuts[12]+.98,1.4,5300,0,.046,True)
for j in range(36):fx(cuts[12]+1.22+rng.random(),.24,rng.uniform(1400,5400),3500,.008)
w=wave.open('mix.wav','wb');w.setparams((1,2,s,0,'NONE',''));w.writeframes((np.tanh(y*1.45)*32767).astype('<i2').tobytes());w.close()


