from pathlib import Path
import wave,numpy as np,json
source=wave.open('mix.wav','rb')
assert source.getparams()[:3]==(1,2,24000)
s=24000
pcm=np.frombuffer(source.readframes(source.getnframes()),'<i2')
base=np.arctanh(pcm.astype(np.float64)/32767)/1.4
mix=base.copy()
rng=np.random.default_rng(2)
for j in range(13):rng.normal(size=int(s*.39))
cuts=json.load(open('cuts.json'))
for k in (45,53):
 at=cuts[k]+.55*(cuts[k+1]-cuts[k])
 refnoise=np.zeros_like(base)
 for n in range(15):
  t=np.arange(int(s*.08))/s
  w=np.convolve(rng.normal(size=len(t)),np.ones(2)/2,'same')
  ix=int((at+n*.037)*s)
  refnoise[ix:ix+len(t)]+=.13*w*np.sin(np.pi*(t/.08)**.52)**2
 nz=refnoise!=0
 corr=np.corrcoef(refnoise[nz],base[nz])[0,1]
 assert corr>.41,corr
 mix-=refnoise
 print(k,'previous noise contribution r',round(corr,3))
 # Inharmonic glass debris. A short impact, then smaller pieces as they settle.
 r=np.random.default_rng(115+k)
 for j in range(10 if k==45 else 19):
  pos=int((cuts[k]+(.439 if k==45 else .048)*(cuts[k+1]-cuts[k])+(.036*j if j else 0)+r.uniform(0,.009))*s)
  t=np.arange(int(s*.255))/s
  sound=np.zeros_like(t)
  for f in r.uniform(1470,7600,6):
   sound+=np.sin(f*t*2*np.pi)*np.exp(-t*r.uniform(23,63))*.23
  sound+=r.normal(size=len(t))*np.exp(-t*158)*.49
  mix[pos:pos+len(t)]+=(.115 if j==0 else .071/(1+j*.12))*sound
out=pcm.copy()
ch=np.abs(mix-base)>1e-9
out[ch]=np.rint(np.tanh(mix[ch]*1.4)*32767).astype('<i2')
assert np.isfinite(mix).all()
with wave.open('master.wav','wb') as f:
 f.setparams(source.getparams());f.writeframes(out.tobytes())
print('unchanged PCM percent',round(100*np.mean(pcm==out),2))
