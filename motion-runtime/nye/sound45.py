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
# 41-beat story. Footfalls come from the rendered gait, so they land with the feet.
import glob
ev={}
for g in glob.glob('finalframes/steps-*.json'):ev.update({int(q):z for q,z in json.load(open(g)).items()})
assert len(ev)==3730
last=-1
for f in range(1,3730):
 if f in[round(x*30) for x in C]:continue
 for who in ev[f]:
  if who not in ev[f-1]:continue
  k,p=ev[f][who];k2,q=ev[f-1][who]
  if k==k2 and 0<abs(p-q)<.9 and int(np.floor(p))!=int(np.floor(q)) and f-last>1:
   last=f
   if who=='14':put(f/30,thud(48,.6),.34,.2*(-1)**int(p));put(f/30,noise(.3,60,700)*np.exp(-T(.3)*14),.12)
   else:put(f/30,thud(96+9*(int(p)%2),.15),{'sprint':.13,'run':.12,'jog':.1,'walk':.08,'sneak':.045}.get(k,.08)*(1 if who=='18' else .75),.25*(-1)**int(p))
def chime(t,g=.14,f=196):put(t,bell(f,3.4),g);put(t,bell(f/2,3.4),g*.7)
def ticks(a,b,s=.5,g=.07):
 for j,t in enumerate(np.arange(a,b,s)):tick(t,g*(1 if j%2 else .75))
BOOM(.05,.3);chime(.1,.1);crowd(.15,1.4,.07);put(c(0)+.02,whoosh(.6),.2)
ticks(c(1)+.1,c(2),.5);put(c(1),whoosh(1.1,120,2200),.14);chime(B(1,.6),.07,261.6)
crowd(B(2,.2),1.8,.08)
for j in range(3):POP(B(3,.3)+j*.8,.07,j*3);cloth(B(3,.2)+j*.8,.3,.08)
put(B(4,.1),whoosh(.4),.12);POP(B(4,.4),.12,4);birdsS(B(4,.55),3,.03)
cloth(B(5,.3),.4,.1);put(B(5,.68),whoosh(.8,300,3800),.26);crowd(B(5,.75),.6,.06)
POP(B(6,.55),.14,5);cloth(B(6,.75),.3,.07)
shine(B(7,.25),.05,392);cloth(B(7,.15),.6,.13);cloth(B(7,.8),.5,.13);put(c(7),pad([196,246.9,293.7],3.0,.7,1),.035)
creak(c(8)+.15,1.6,.09,58)
for j in range(3):chime(c(8)+.3+j*1.1,.1)
crowd(c(9),1.2,.06)
put(c(10),whoosh(.5),.2);cloth(c(10)+.2,.4,.12)
cloth(B(11,.2),.4,.12);creak(B(11,.45),.6,.14,95);BOOM(B(11,.6),.25)
creak(c(12)+.1,2.2,.14,62);ticks(c(12),B(12,.45),.4,.1);tick(B(12,.75),.14)
crowd(c(13)+.1,3,.12);ticks(c(13),c(14),.5,.06);crowd(c(14),.9,.08)
put(c(15),pad([146.8,174.6,220],6.2,.8,1.5),.05);heart(c(15)+.2,c(17)-.3,1.2,.09)
birdsS(c(17)+.1,7,.03);tick(B(17,.3),.05);put(B(17,.55),bell(1760,.5),.05);put(B(17,.6),bell(1760,.5),.05)
put(c(18),noise(3.2,1500,8000)*env(3.2,.1,.6),.05);crackle(c(18)+.2,14,.09);crackle(c(18)+1.6,12,.09)
ticks(c(19)+.2,c(20)-.2,1.0,.05);put(c(19),pad([146.8,174.6,220],3,.8,1.2),.05)
put(c(20),noise(2.7,80,700)*env(2.7,.8,.8),.05,0,bed)
put(c(21)+.1,whoosh(.6),.22);cloth(B(21,.24),.5,.18);rumble(B(21,.24),.8,.16)
put(c(22),pad([146.8,174.6,220],2,.6,.8),.05)
BOOM(c(23)+.12,.3);creak(c(23)+.2,.7,.07,50)
creak(c(24)+.2,.9,.1,48);BOOM(B(24,.42),.55);rumble(B(24,.42),1.3,.35);crackle(B(24,.44),9,.12)
cloth(B(25,.25),1.0,.2);shine(B(25,.45),.07,261.6);put(B(25,.35),pad([196,293.7,392],4.6,1,1.4),.06)
for j in range(9):put(c(26)+.2+j*.37,bell([1046,1318,1568,1760,2093][j%5],1.1),.022,(-1)**j*.6)
put(c(27),pad([130.8,196,246.9,329.6],c(29)-c(27),1,1.5),.045)
for j in range(5):put(c(28)+.4+j*.95,bell([1318,1046,1568,1318,1760][j],1.2),.018,(-1)**j*.6)
shine(c(29)+.1,.045,329.6);birdsS(c(29)+.3,4,.02);crackle(B(29,.52),14,.1)
put(c(30),pad([146.8,220,293.7,370],5.4,.8,1.5),.05)
shine(B(31,.25),.07,392);crackle(B(31,.6),6,.04);put(c(31),pad([130.8,196,261.6,329.6],4.6,.8,1.4),.045)
cloth(B(32,.3),.5,.13);BOOM(B(32,.8),.12)
for j in range(4):chime(c(33)+.05+j*1.0,.1,220);
heart(c(33),c(34),1.0,.12)
for j in range(3):chime(c(34)+.02+j*.45,.13,[220,246.9,293.7][j])
put(c(34)+.4,whoosh(1.15,200,7000),.25)
BOOM(c(35)+.02,.7);shine(c(35)+.05,.09,392)
def firework(t,g=.3,p=0):put(t,whoosh(.5,900,5200),g*.25,p);BOOM(t+.45,g);crackle(t+.55,10,g*.35)
for j in range(3):firework(c(35)+.35+j*.8,.32,(-1)**j*.5)
crowd(c(35)+.4,2.4,.1)
put(c(36),pad([261.6,329.6,392],3.2,.8,1.2),.035);creak(B(36,.3),.5,.06,150);POP(B(36,.5),.2,7);spark(B(36,.52),7,.035)
put(c(37)+.05,bell(1568,.8),.04)
put(c(38),pad([146.8,220,293.7,370],3.4,.6,1),.045);firework(c(38)+.6,.07,-.5);firework(c(38)+2,.07,.5)
crowd(c(39)+.2,2.4,.07);firework(c(39)+.2,.16,-.4);firework(c(39)+1.5,.16,.4)
put(c(40),pad([130.81,196,261.63,329.63],6,.6,1.8),.07);firework(B(40,.45),.26);shine(B(40,.55),.08,392);chime(C[-1]-1.9,.07,261.6)
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.05),(c(8)-.1,.05),(c(10)-.1,.045),(c(10),.055),(c(13),.05),(c(14)-.1,.05),(c(14)+.2,.012),(c(15),.012),(c(16),.022),(c(17),.03),(c(18)+3,.03),(c(19),.016),(c(21),.02),(c(22),.012),(B(23,.1),0),(B(25,.2),0),(c(26),.022),(c(28),.026),(c(31),.03),(c(33),.03),(c(34),.02),(c(34)+.6,0),(c(35)+.1,0),(c(35)+.6,.055),(c(36),.03),(c(38),.034),(c(40),.045),(C[-1],.035)]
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
