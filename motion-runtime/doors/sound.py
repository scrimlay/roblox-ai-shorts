import numpy as np,json,subprocess,wave
S=48000;C=json.load(open('cuts.json'));N=int(C[-1]*S);rng=np.random.default_rng(7)
def dec(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
v24=np.load('voice.npy').astype('f4');v=np.interp(np.arange(N)/S,np.arange(len(v24))/24000,v24).astype('f4');v*=.115/np.sqrt(np.mean(v[np.abs(v)>.02]**2))
def filt(x,lo,hi):
 F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/S);F*=1/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**4));return np.fft.irfft(F,len(x))
fx=np.zeros((N,2));bed=np.zeros((N,2));B=lambda b,u=0:C[b]+(C[b+1]-C[b])*u
def put(t,x,g=.1,pan=0,to=None):
 i=int(t*S);x=x[:max(0,N-i)];to=fx if to is None else to;x=x*g;to[i:i+len(x),0]+=x*(1-max(0,pan)*.7);to[i:i+len(x),1]+=x*(1-max(0,-pan)*.7)
T=lambda d:np.arange(int(d*S))/S
def noise(d,lo,hi):x=filt(rng.standard_normal(int(d*S)),lo,hi);return x/np.std(x)*.3
def env(d,a,r):q=T(d);return np.clip(q/a,0,1)*np.clip((d-q)/r,0,1)
def thud(f=80,d=.35):q=T(d);return np.sin(2*np.pi*(f*q+f*.06*(1-np.exp(-q*22))))*np.exp(-q*11)+noise(d,60,900)*np.exp(-q*38)
def bell(f,d=2.2):q=T(d);return sum(a*np.sin(2*np.pi*f*r*q)*np.exp(-q*k) for r,a,k in[(1,.6,2),(2.01,.35,3),(2.76,.3,4.5),(5.4,.16,8)])*np.clip(q/.002,0,1)
def whoosh(d=.6,lo=250,hi=2600):return noise(d,lo,hi)*np.sin(np.pi*np.clip(T(d)/d,0,1))**2
def pluck(f,d=1.6):q=T(d);return sum(np.sin(2*np.pi*f*n*q)*np.exp(-q*(2.2+n*1.5))/n**1.4 for n in range(1,7))*np.clip(q/.003,0,1)
def pad(fs,d,a=1,r=1.5):q=T(d);return sum(np.sin(2*np.pi*f*q+k)+.4*np.sin(2*np.pi*f*2.003*q) for k,f in enumerate(fs))/len(fs)*env(d,a,r)
def spark(t,n=7,g=.035,base=1046):
 for k in range(n):put(t+k*.075,bell(base*2**([0,4,7,12,16,19,24][k%7]/12),1),g,(-1)**k*.5)

def knock(at,g=.18,pan=0):
 q=T(.45);r=rng.uniform(.94,1.05)
 x=sum(a*np.sin(6.283*f*q*r)*np.exp(-q*decay) for a,f,decay in [(1,124,16),(.58,210,25),(.51,385,43),(.24,880,68)])
 x+=noise(.45,440,4200)*np.exp(-q*98)*1.75+noise(.45,65,510)*np.exp(-q*18)*.74
 x*=np.clip(q/.001,0,1)
 put(at,x,g,pan);put(at+.081,x,.16*g,-pan);put(at+.158,x,.08*g,-pan)
for i in (1,4,14,24,27,36,39,45,47,55):
 put(B(i,.02),thud(54,.75),.21);put(B(i)-.32,whoosh(.46,130,1420),.092)
for i in (2,3,22,45,46,59):
 for k in range(5):knock(B(i,k*.187),.245 if i==45 else .06,.65*(-1)**k)
for i in (5,28,30,32,33,39,51,57):
 a,b=map(lambda t:int(t*S),C[i:i+2]);x=v[a:b].copy()
 for k in range(1,5):put(C[i]+.087*k,x,.235/k,(-1)**k*.63)
 if i not in (57,39):put(C[i],np.interp(np.arange(0,len(x),.943),np.arange(len(x)),x),.21)
for i,j in [(0,6),(14,16),(23,39),(42,55)]:
 d=C[j]-C[i];put(C[i],pad([73,74.2,110],d),.06,0,bed);put(C[i],noise(d,180,1320)*env(d,.4,.8),.026,0,bed)
for k,f in enumerate([329,392,329,307]):
 q=T(.86);put(C[26]+k*.64,np.sin(6.283*f*q+.3*np.sin(q*30))*env(.86,.15,.29),.044,-.3)
for i in (16,21,54):
 for k in range(4):put(B(i,.16+.136*k),whoosh(.22,850,6400),.097,.32)
for i in (14,26,34,44):
 q=T(.84);put(B(i,.16),np.sin(6.28*(320*q-98*q*q)+2*np.sin(38*q))*env(.84,.12,.4),.031)
for k in range(8):put(B(36,k*.109),thud(380,.13),.08,k/5-.75)
for i in (9,10,19,41,58,61):put(B(i,.42),pluck(740),.069)
spark(B(55,.36));put(C[55],whoosh(1.32),.14)
for start,end in [(20,24),(27,35),(37,40),(50,54)]:
 for at in np.arange(C[start],C[end],.75):put(at,thud(900,.088)*np.exp(-T(.088)*56),.032,.58)
knock(C[-1]-1.05,.31,.42)
# music follows the feelings and ducks under speech
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(C[i],a) for i,a in [(0,.024),(4,.01),(5,.002),(7,.023),(9,.032),(13,.012),(17,.024),(22,.014),(24,.003),(26,0),(28,.008),(34,.004),(37,.009),(38,0),(40,0),(41,.024),(43,.013),(46,.024),(50,.006),(54,0),(55,0),(57,.017),(58,.036),(61,.03)]]+[(C[-1]-1.4,0)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]+fx*.8+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35);w=wave.open('master.wav','wb');w.setparams((2,2,S,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);sp=e_=np.abs(v)>.02
print('peak',np.abs(y).max(),'voice dB',round(rms(v[sp]),1),'rest during speech',round(rms((y-np.tanh(v[:,None]*1.35))[sp]),1))
