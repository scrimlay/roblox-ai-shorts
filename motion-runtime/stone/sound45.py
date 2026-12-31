import numpy as np,json,subprocess,re
S=48000;C=json.load(open('cuts.json'));N=int(C[-1]*S);rng=np.random.default_rng(7)
def dec(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(S),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').copy()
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


def steps(a,d,n,g=.09):
 for k in range(n):put(a+k*d/n,thud(95+8*(k%2),.16),g,.35*(-1)**k)
def heart(a,b,s=1.0,g=.2):
 t=a
 while t<b:put(t,thud(52,.28),g);put(t+.2,thud(46,.25),g*.7);t+=s
def shine(t,g=.05,b=523.3):
 for k,f in enumerate([1,1.25,1.5,2,2.5,3]):put(t+k*.06,pluck(b*f,2.4),g,(k-3)/4)
def rumble(t,d,g=.3,hi=140):put(t,noise(d,22,hi)*env(d,.08,d*.5),g)
def BOOM(t,g=.6):put(t,thud(42,1.3),g);put(t,thud(68,.6),g*.6);put(t,noise(.9,50,1600)*np.exp(-T(.9)*6),g*.7)
def SHRINK(t,g=.16,d=.6):
 q=T(d);f=520-400*(q/d)**.7;put(t,np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(q*60)))/S)*env(d,.02,.2),g)
def creak(t,d,g=.12,f0=70):
 q=T(d);put(t,filt(np.sign(np.sin(2*np.pi*np.cumsum(f0+18*np.sin(q*7)+9*np.sin(q*23))/S))*env(d,.1,.3),80,1400),g)
def crackle(t,n=6,g=.2):
 for k in range(n):put(t+k*.07+rng.random()*.04,noise(.06,700,7000)*np.exp(-T(.06)*50),g,rng.random()-.5)
def steamS(t,d=1.0,g=.09):put(t,noise(d,2500,9000)*env(d,.05,d*.6),g)
def water(a,b,g,lo=250,hi=5000):d=C[b]-C[a];put(C[a],noise(d,lo,hi)*env(d,.3,.3),g,0,bed);put(C[a],noise(d,40,220)*env(d,.4,.4),g*1.1,0,bed)
def birdsS(t,n=6,g=.02):
 for k in range(n):q=T(.12);put(t+k*.17+rng.random()*.06,np.sin(2*np.pi*(2700+500*(k%3))*q+3*np.sin(2*np.pi*24*q))*env(.12,.02,.05),g,(-1)**k*.6)
def roar(t,d,g=.3):
 q=T(d);x=filt(np.sign(np.sin(2*np.pi*np.cumsum(72+14*np.sin(q*9)+8*np.sin(q*47))/S))+rng.standard_normal(len(q))*.6,60,1100);put(t,x/np.std(x)*.3*env(d,.05,d*.45),g)
c=lambda b:C[b]
def POP(t,g=.3,p=0):
 # cork pop, then a rubbery spring that wobbles to rest; pitch climbs with p
 r=2**(p/12);q=T(.09);put(t,np.sin(2*np.pi*np.cumsum((320+900*(q/.09)**.6)*r)/S)*np.exp(-q*16),g*1.5);put(t,noise(.05,900,7000)*np.exp(-T(.05)*70),g*.9)
 q=T(.6);put(t+.05,np.sin(2*np.pi*np.cumsum((210+95*np.sin(q*40)*np.exp(-q*4))*r)/S)*np.exp(-q*6.5),g*.75);put(t,thud(105*r,.22),g*.9)
def quack(t,g=.12):
 for k in range(2):q=T(.14);put(t+k*.2,filt(np.sign(np.sin(2*np.pi*np.cumsum(330-500*q)/S))*env(.14,.01,.07),500,2600),g)
def flap(t,n=5,g=.12):
 for k in range(n):put(t+k*.13,whoosh(.16,120,1500),g,(-1)**k*.4)
def tick(t,g=.1):put(t,thud(240,.08),g);put(t,bell(2100,.12),g*.4)
# A pitched throat, with separate breath and a wobbling formant.
def call(t,f,d,g,pan=0,bend=.5):
 q=T(d);u=q/d
 ph=2*np.pi*np.cumsum(f*(1+bend*np.sin(u*4)+.054*np.sin(47*q)))/S
 x=.55*np.sin(ph)+.32*np.sin(2*ph)+.2*np.sin(3*ph+np.sin(q*25))+.46*noise(d,f,7*f)
 put(t,x*env(d,.028,d*.55),g,pan)
def crowd(t,d,g):
 for j in range(11):call(t+d*.35*rng.random(),240+j*28,d*(.35+.3*rng.random()),g/4,rng.uniform(-.95,.95),.35)
def cloth(t,d,g):
 put(t,whoosh(d,380,3700),g);creak(t,d,.34*g,77)
def surf(a,b,g):
 for t in np.arange(c(a),c(b)-1,1.42):
  d=min(3.2,c(b)-t)
  put(t,whoosh(d,45,480),g,-.23,bed);put(t+.04,whoosh(d-.05,500,4200),g*.46,.34,bed)
# 45-beat story. Footfalls come from the rendered gait, so they land with the feet.
import glob
ev={}
for g in glob.glob('finalframes/steps-*.json'):ev.update({int(q):z for q,z in json.load(open(g)).items()})
assert len(ev)==3330
last=-1
for f in range(1,3330):
 if f in[round(x*30) for x in C]:continue
 for who in ev[f]:
  if who not in ev[f-1]:continue
  k,p=ev[f][who];k2,q=ev[f-1][who]
  if k==k2 and 0<abs(p-q)<.9 and int(np.floor(p))!=int(np.floor(q)) and f-last>1:
   last=f;main=who in('21','22');put(f/30,thud(96+9*(int(p)%2),.15),{'sprint':.13,'run':.12,'jog':.1,'walk':.08,'sneak':.045}.get(k,.08)*(1 if main else .75),.25*(-1)**int(p))
crowd(.1,1.2,.08);crackle(1.75,9,.2);BOOM(1.8,.35);creak(1.9,.8,.12,60);SHRINK(1.8,.05,.5)
for j in range(5):put(B(2,.05)+j*.21,thud(330,.08),.13,(-1)**j*.4)
for j in range(5):put(B(2,.42)+j*.37,thud(130,.2),.18,(-1)**j*.4);POP(B(2,.42)+j*.37,.08,j-3)
rumble(c(3),1.9,.09);put(B(3,.62),whoosh(.7),.22);BOOM(B(3,.98),.3);spark(B(3,.7),5,.03)
for j in range(8):put(c(4)+j*.3,thud(150,.14),.2,(-1)**j*.5);creak(c(4)+j*.3,.18,.05,190)
rumble(c(4),2.3,.12)
for j in range(10):tick(c(5)+j*.225,.11)
put(B(6,.35),whoosh(.6,300,2600),.12);put(B(6,.64),whoosh(.5,500,8000),.42);BOOM(B(6,.65),.22);crackle(B(6,.76),8,.17)
water(7,8,.09);shine(c(8)+.1,.05,261.6);put(c(8),pad([196,246.9,293.7],4.4,.8,1.4),.04)
for u in(.12,.36,.6):put(B(11,u),whoosh(.35),.13);cloth(B(11,u+.22),.25,.16)
cloth(B(13,.17),.3,.12);put(B(13,.24),whoosh(1.0,120,5200),.3);put(B(13,.62),whoosh(1.2,120,5200),.3);crowd(B(13,.4),2,.06)
POP(B(14,.27),.18,2);crowd(B(14,.27),1.1,.16);spark(B(14,.28),7,.035)
for j in range(8):put(B(14,.46)+j*.21,bell(1100+90*(j%3),.15),.03,(-1)**j*.4)
surf(15,27,.045);rumble(c(15)+1.1,1.8,.4);BOOM(B(15,.75),.5)
put(c(16),whoosh(2.4,90,3000),.4)
for j,u in enumerate((.2,.32,.4,.5)):put(B(16,u),whoosh(.5),.16,(-1)**j*.5)
cloth(B(17,.3),.5,.14)
put(B(18,.45),whoosh(.5),.2);BOOM(B(18,.74),.45);water(18,19,.05);crackle(B(18,.76),6,.14)
for j in range(3):creak(c(19)+.2+j*.55,.35,.12,110)
tick(B(19,.8),.13);tick(c(20)+.1,.13);tick(c(20)+.95,.13);crackle(B(20,.2),12,.13);heart(c(20),c(21)-.1,.75,.1)
for j in range(4):cloth(c(21)+j*.5,.3,.13)
crackle(c(21)+.3,6,.08);put(B(22,.3),thud(170,.16),.2);rumble(B(22,.75),1.6,.28)
put(c(23),pad([146.8,174.6,220],2.9,.8,1),.05);shine(B(24,.3),.04,293.7);put(c(24),pad([146.8,220,293.7],4.5,.8,1.2),.05)
shine(B(26,.4),.08,392);put(B(26,.38),pad([196,294,392],2.0,.3,.9),.08)
for j in range(5):creak(c(27)+j*.5,.3,.07,85);put(c(27)+.12+j*.5,thud(210,.09),.1)
surf(27,28,.03)
put(c(28),pad([130.8,196,261.6,329.6],12,1,2),.045)
for j in range(4):creak(c(28)+j*.45,.35,.05,95)
crackle(B(29,.35),7,.08);crackle(B(30,.05),9,.1);birdsS(B(30,.56),3,.03);shine(B(30,.56),.04,329.6)
surf(31,35,.04);tick(c(32)+.1,.16);tick(c(32)+.75,.16);crackle(c(32),9,.12);rumble(B(32,.62),1.5,.3)
cloth(B(34,.05),.5,.16);put(B(34,.28),whoosh(.7),.15);cloth(B(34,.7),.4,.16)
crackle(c(35)+.1,14,.14);creak(c(35)+.3,1.6,.08,55)
heart(c(37),c(39)+.8,1.25,.17);shine(B(38,.42),.05,261.6);put(B(38,.35),pad([130.8,196,261.6],3.4,1.2,.6),.05)
crackle(c(39)+.1,8,.2);BOOM(B(39,.5),.8);crackle(B(39,.5),14,.24);shine(B(39,.52),.1,392);put(B(39,.5),whoosh(1.1,125,6000),.3)
put(c(40),pad([130.81,196,261.63,329.63],5.6,.5,1.6),.06);crackle(c(40),6,.08)
birdsS(c(41),4,.025);crowd(c(41)+.2,2.6,.1)
for j,u in enumerate((.12,.27,.4,.55)):shine(B(41,u),.035,[329.6,392,440,523.3][j])
crackle(c(42)+.2,8,.13);put(B(42,.36),whoosh(.8,300,2600),.14);put(B(42,.61),whoosh(.8,300,9000),.55);BOOM(B(42,.62),.5);crowd(B(42,.66),1,.14)
cloth(B(43,.45),.4,.12);put(c(43),pad([146.8,220,293.7,370],3,.6,1),.045)
put(c(44),pad([130.81,196,261.63,329.63],4.1,.6,1.8),.07);shine(B(44,.1),.05,392)
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.05),(c(8)-.1,.05),(c(8)+.2,.022),(c(12),.024),(B(13,.2),.02),(B(13,.25),.055),(c(15)-.1,.05),(c(15),.03),(c(19),.03),(c(22),.018),(c(27),.018),(c(28),.03),(c(31),.026),(c(34),.022),(B(35,.6),.012),(c(36)-.15,0),(B(39,.45),0),(B(39,.6),.03),(c(41)-.1,.032),(c(41),.055),(c(43),.045),(c(44),.045),(C[-1],.03)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]*1.12+fx*(.35+.65*(duck[:,None]-.58)/.42)*.62+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35)
def measure(path):
 out=subprocess.run(['ffmpeg','-hide_banner','-i',path,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,check=True).stderr.decode(errors='replace').split('Summary:')[-1]
 return tuple(float(re.search(key+r':\s+(-?[\d.]+)',out)[1]) for key in ('I','Peak'))
gain=3.1
for attempt in range(3):
 subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','2','-ar','48000','-i','pipe:0','-af',f'volume={gain}dB,alimiter=level=false:latency=true:limit=0.737','-y','master.wav'],input=y.astype('<f4').tobytes(),check=True)
 loud,peak=measure('master.wav')
 print('gain',gain,'LUFS',loud,'dBTP',peak)
 if abs(loud+13.5)<.16:break
 gain+=-13.5-loud
assert abs(loud+13.5)<.3 and peak< -1.5
