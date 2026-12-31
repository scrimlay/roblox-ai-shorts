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
assert len(ev)==3472
last=-1
for f in range(1,3472):
 if f in[round(x*30) for x in C]:continue
 for who in ev[f]:
  if who not in ev[f-1]:continue
  k,p=ev[f][who];k2,q=ev[f-1][who]
  if k==k2 and 0<abs(p-q)<.9 and int(np.floor(p))!=int(np.floor(q)) and f-last>1:
   last=f;main=who in('18','19');put(f/30,thud(96+9*(int(p)%2),.15),{'sprint':.13,'run':.12,'jog':.1,'walk':.08,'sneak':.045}.get(k,.08)*(1 if main else .75),.25*(-1)**int(p))
flap(.3,5);quack(.45,.13);crowd(.9,1.3,.09);roar(1.3,.45,.12);call(B(0,.75),66,.75,.09,.2,-.3)
for z in(.15,.75):flap(c(1)+z,4,.17);quack(c(1)+z,.15)
for j in range(9):
 z=B(2,.08)+j*.27;put(z,thud(310,.09),.2,(-1)**j*.5);put(z+.02,bell(1590,.12),.07,(-1)**j*.5)
roar(c(3)+.4,.5,.26);BOOM(B(3,.51),.2);cloth(B(3,.52),.5,.12);roar(B(3,.7),.5,.2)
rumble(c(4),1.2,.2)
rumble(c(5),1.6,.24);[tick(B(5,.42)+j*.09,.08) for j in range(6)];put(B(5,.6),whoosh(1.3,90,4300),.36);call(B(5,.62),66,1.2,.12,-.1,-.36)
shine(c(6),.05,329.6)
water(7,8,.07);rumble(c(7),2.6,.2);BOOM(B(7,.35),.25);put(B(7,.33),whoosh(1.3,125,5000),.3)
surf(8,9,.03);put(c(9)+.15,whoosh(.35),.14);tick(B(10,.6),.07)
tick(B(11,.33),.08)
for u in(.67,.85):put(B(11,u),whoosh(.3,800,7400),.24);crackle(B(11,u),5,.1);tick(B(11,u)+.26,.14)
cloth(B(12,.08),.4,.07);creak(B(13,.3),.5,.03,120)
cloth(B(14,.03),.4,.1);put(B(14,.18),whoosh(.6),.2);BOOM(B(14,.45),.18);creak(B(14,.48),.6,.09,95);POP(B(14,.7),.2,-6);rumble(B(14,.72),.9,.15)
surf(15,24,.045);shine(B(15,.52),.045,261.6);put(c(16),pad([98,147],1.9,.4,.6),.04)
BOOM(B(17,.36),.6);put(B(17,.2),whoosh(1.1,125,6000),.45);water(17,18,.06);crackle(B(17,.4),5,.16)
tick(B(18,.05),.1);steamS(B(18,.05),.6,.12);SHRINK(B(18,.24),.05,.4);BOOM(B(18,.53),.14)
heart(c(19),c(20)-.1,.8,.12);call(c(19)+.2,58,1.4,.12,0,-.3);tick(B(19,.36),.07)
put(c(20),whoosh(.6),.2);rumble(c(21),1.4,.24);roar(B(21,.32),.7,.19)
put(B(22,.12),whoosh(.7),.24);BOOM(B(22,.42),.2);creak(B(22,.6),.5,.08,150);crackle(B(22,.65),6,.1)
crackle(B(23,.4),6,.2);BOOM(B(23,.42),.24);put(B(23,.5),whoosh(1.1,180,2600),.3)
BOOM(B(24,.2),.5);cloth(B(24,.18),.5,.2);crackle(B(24,.4),4,.12)
call(B(25,.2),104,1.1,.09,0,.3);put(c(25),pad([196,246.9,293.7],2.8,.5,.9),.05);surf(24,27,.03)
for j in range(11):put(B(26,.3)+j*.13,bell(394+56*j,1.1),.04,(-1)**j*.58)
shine(B(26,.68),.08,392);put(B(26,.68),pad([196,294,392],1.8,.3,.9),.07)
crowd(c(27),2.1,.2);quack(B(27,.4),.1);roar(B(27,.55),.5,.12)
rumble(c(28),2,.3);surf(28,38,.045);creak(B(28,.3),1.2,.07,48)
for j in(29,30,31):cloth(c(j),c(j+1)-c(j),.18)
creak(B(29,.1),1.5,.1,44);BOOM(B(30,.1),.4);BOOM(B(31,.26),.95);rumble(B(31,.26),1.8,.36);put(B(31,.55),whoosh(1.4,60,900),.4)
water(32,33,.05);BOOM(B(32,.55),.4)
heart(c(33),c(36)-.1,1.0,.11);cloth(c(35),1.2,.06)
rumble(c(36),1.7,.2);put(B(36,.42),whoosh(.6),.2)
cloth(B(37,.05),1.2,.2);creak(B(37,.3),1.4,.07,60);put(B(37,.6),whoosh(1.4,60,700),.26);heart(B(37,.62),c(38)-.2,.8,.1)
for j,u in enumerate((.08,.3,.5,.68)):SHRINK(B(38,u),.09,.45);cloth(B(38,u),.4,.18);POP(B(38,u)+.3,.12,j*4-7)
spark(B(38,.82),6,.04);shine(B(38,.84),.07,261.63)
put(c(39),pad([130.81,196,261.63,329.63],6.4,.8,1.7),.055);cloth(B(39,.35),.6,.1);surf(39,42,.02)
call(B(42,.55),110,.7,.1,.28,.3);cloth(B(42,.75),.3,.08);birdsS(c(42),4,.02)
creak(B(43,.35),.8,.06,120);cloth(B(43,.55),.9,.13);tick(B(43,.62),.09)
put(c(44),pad([130.81,196,261.63,329.63],4.4,.6,2.2),.06);cloth(B(44,.8),.5,.12);POP(B(44,.92),.13,5);surf(44,45,.02)
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.05),(c(5),.045),(B(5,.6),.012),(c(6),.036),(c(9),.045),(c(11),.024),(c(14),.036),(c(16),.024),(c(18),.016),(c(18)+.4,.004),(c(20)-.05,.004),(c(20),.05),(c(23),.045),(B(23,.5),0),(c(25),0),(c(25)+.5,.026),(B(26,.6),.05),(c(27),.045),(c(28),.018),(c(30),.012),(c(31),.02),(c(33),.012),(c(36)-.1,.01),(c(36),.045),(B(37,.6),.03),(c(38),.03),(B(38,.85),.045),(c(39),.02),(c(42)-.1,.024),(c(42),.05),(c(44),.056),(C[-1]-.8,.056),(C[-1],0)]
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
