import numpy as np,glob,wave,json
R=24000
a=[np.fromfile(f,'<f4',offset=44) for f in sorted(glob.glob('voice/*.wav'))]
assert len(a)==20
pauses=[.14]*20
for i in [4,11,13,15,16,17,18,19]:pauses[i]=.55
rate=sum(map(len,a))/R/(60-sum(pauses))
print(rate)
track=np.zeros(R*60);starts=[];t=0
for ii,x in enumerate(a):
 starts.append(t)
 u=np.arange(0,len(x),rate)/len(x)
 bend={0:-.048,3:.055,4:.085,6:.093,7:-.045,10:.09,13:-.052,16:-.08,18:-.06,19:.06}.get(ii,.018)
 z=np.interp((u+bend*np.sin(np.pi*u)/np.pi)*len(x),np.arange(len(x)),x)
 if ii==19:
  z=np.tanh(z*2.2)*.64
  z[1:]-=.56*z[:-1].copy()
  z*=1.7
 k=round(t*R);track[k:k+len(z)]+=z*.72
 t+=len(x)/R/rate+pauses[ii]
starts.append(60)
print(starts)
json.dump(starts,open('times.json','w'))
def fx(t,f,l,v,sweep=0):
 x=np.arange(int(R*l))/R
 k=int(t*R)
 track[k:k+len(x)]+=v*np.sin(6.28318*(f*x+sweep*x*x))*np.minimum(x*110,1)*np.exp(-4*x/l)
for i in [0,5,6,12,13,16]:
 for j in range([3,2,2,3,1,1][[0,5,6,12,13,16].index(i)]):
  fx(starts[i+1]-(1.3 if i!=16 else 1.7)+.115*j,670+160*j if i!=16 else 95,.42,.075)
for f in [350,441]:fx(starts[4]-.85,f,.94,.105)
for i in [5,12,16]:
 for dt in [0,.21]:fx(starts[i]-.55+dt,95,.45,.24,-65)
for i in [2,7,8,10,14,15]:fx(starts[i],160,.23,.045,920)
for j in range(3):
 fx(starts[17]+.36*j,124,.34,.13)
 fx(starts[17]+.36*j,248,.33,.05)
for dt in [0,.25,.82,1.07]:fx(58.3+dt,79,.5,.23,-42)
with wave.open('mix.wav','wb') as w:w.setparams((1,2,R,0,'NONE',''));w.writeframes((np.tanh(track*1.55)*31000).astype('<i2').tobytes())
