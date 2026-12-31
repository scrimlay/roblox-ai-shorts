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


def steps(a,d,n,g=.09):
 for k in range(n):put(a+k*d/n,thud(95+8*(k%2),.16),g,.35*(-1)**k)
def heart(a,b,s=1.0,g=.2):
 t=a
 while t<b:put(t,thud(52,.28),g);put(t+.2,thud(46,.25),g*.7);t+=s
def shine(t,g=.05,b=523.3):
 for k,f in enumerate([1,1.25,1.5,2,2.5,3]):put(t+k*.06,pluck(b*f,2.4),g,(k-3)/4)
def rumble(t,d,g=.3,hi=140):put(t,noise(d,22,hi)*env(d,.08,d*.5),g)
def BOOM(t,g=.6):put(t,thud(42,1.3),g);put(t,thud(68,.6),g*.6);put(t,noise(.9,50,1600)*np.exp(-T(.9)*6),g*.7)
def GROW(t,g=.22,d=.55):
 q=T(d);f=90+260*(q/d)**1.6;x=np.sin(2*np.pi*np.cumsum(f)/S);put(t-.05,(x+.5*np.sign(x)*.4)*env(d,.03,.2),g*.55);put(t,whoosh(.5,200,2400),g*1.2)
def SHRINK(t,g=.16,d=.6):
 q=T(d);f=520-400*(q/d)**.7;put(t,np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(q*60)))/S)*env(d,.02,.2),g)
def creak(t,d,g=.12,f0=70):
 q=T(d);put(t,filt(np.sign(np.sin(2*np.pi*np.cumsum(f0+18*np.sin(q*7)+9*np.sin(q*23))/S))*env(d,.1,.3),80,1400),g)
def crackle(t,n=6,g=.2):
 for k in range(n):put(t+k*.07+rng.random()*.04,noise(.06,700,7000)*np.exp(-T(.06)*50),g,rng.random()-.5)
def debris(t,n=12,g=.09):
 for k in range(n):put(t+.25+rng.random()*.9,thud(130+90*rng.random(),.13),g,rng.random()*1.4-.7)
def steamS(t,d=1.0,g=.09):put(t,noise(d,2500,9000)*env(d,.05,d*.6),g)
def water(a,b,g,lo=250,hi=5000):d=C[b]-C[a];put(C[a],noise(d,lo,hi)*env(d,.3,.3),g,0,bed);put(C[a],noise(d,40,220)*env(d,.4,.4),g*1.1,0,bed)
def birdsS(t,n=6,g=.02):
 for k in range(n):q=T(.12);put(t+k*.17+rng.random()*.06,np.sin(2*np.pi*(2700+500*(k%3))*q+3*np.sin(2*np.pi*24*q))*env(.12,.02,.05),g,(-1)**k*.6)
def roar(t,d,g=.3):
 q=T(d);x=filt(np.sign(np.sin(2*np.pi*np.cumsum(72+14*np.sin(q*9)+8*np.sin(q*47))/S))+rng.standard_normal(len(q))*.6,60,1100);put(t,x/np.std(x)*.3*env(d,.05,d*.45),g)
c=lambda b:C[b]
birdsS(.1,3)
z=.62;GROW(z,.3);BOOM(z,.6);debris(z);steamS(z+.3)
put(c(1)+.58,bell(300,.8),.2);put(c(1)+.58,thud(200,.15),.3);GROW(c(1)+.95,.28);BOOM(c(1)+.95,.35);steamS(c(1)+1)
creak(c(2)+.3,.65,.14);z=c(2)+.95;GROW(z,.32);BOOM(z,.75);debris(z,20,.12);crackle(z,10,.25);steamS(z+.2)
put(c(3)+.1,noise(.6,400,3000)*env(.6,.3,.2),.12);SHRINK(c(3)+.75,.18);steamS(c(3)+.7,.9)
put(B(4)+.3,bell(1320,.6),.04);creak(c(4)+1,1.2,.03,160)
BOOM(c(5)+.45,.7);BOOM(c(5)+1.25,.85);rumble(c(5)+.4,1.6,.3)
rumble(c(6),2.6,.22,90);put(c(6)+.2,pad([49,73.4,98],3,1,1),.2);birdsS(c(6)+1,5,.014)
for k in range(3):put(B(7,k/3),bell(880*[1,.89,.75][k],1.4),.05)
rumble(c(8),2.8,.08,80);put(c(10)+.5,noise(1.3,40,900)*np.exp(-T(1.3)*3),.6);put(c(10)+.5,noise(.2,1500,9000)*np.exp(-T(.2)*25),.35);roar(c(10)+1,1.6,.16);rumble(c(10),2.7,.2)
steps(c(11),2.2,6,.07);put(c(11),pad([110,164.8],2.6,.8,.8),.05)
for k in range(3):put(B(12,k/3),whoosh(.25),.12);creak(B(12,k/3)+.1,.6,.06,48)
z=c(13);roar(z,1.5,.5);BOOM(z+.02,.8);rumble(z,1.8,.4);put(z,whoosh(1.6,200,3000),.5);debris(z,10,.07)
steps(c(14),1.4,4,.06);put(c(14),pad([220,261.6,329.6],2.4,.4,1),.06)
shine(c(16)+.2,.035);steps(c(16),1.5,8,.07)
for k in range(8):put(c(17)+.1+k*.28,noise(.1,300,2400)*env(.1,.02,.05),.12,(-1)**k*.4)
birdsS(c(18)+.4,5,.018);put(c(18),pad([130.8,196,261.6],2.4,.5,1),.05)
shine(B(20,.4),.06,392);put(B(20,.4),pad([174.6,220,261.6,349.2],3,.5,1.2),.07)
SHRINK(c(21)+.75,.2);rumble(c(21)+.75,1.4,.3);debris(c(21)+.75,8,.05)
for a in(.3,.75,1.15):crackle(c(22)+a,8,.32);put(c(22)+a,thud(60,.5),.4)
creak(c(22)+1.2,1,.14,44)
put(c(23),noise(1.2,500,8000)*env(1.2,.01,.5),.5);BOOM(c(23),.35)
water(23,26,.07);put(c(24)+.6,pad([41.2,61.7,82.4,123.5],3.2,1,1),.3);rumble(c(24)+.5,2.4,.25)
creak(c(25)+.3,1.6,.16,40);heart(c(26),c(27),1.05,.2);water(26,27,.03)
GROW(c(27)+.75,.26);BOOM(c(27)+.75,.5);steamS(c(27)+.9)
put(c(28),pad([146.8,185,220],4,.6,1),.05);shine(c(30)+.2,.03,330)
z=c(31)+.3;BOOM(z,1.0);crackle(z,18,.4);debris(z,20,.12);rumble(z,2,.5);put(z,noise(1.8,300,7000)*env(1.8,.02,.6),.45)
water(31,35,.12);water(39,46,.085);creak(c(33)+.2,2.4,.2,38);creak(c(32),1.2,.16,42)
heart(c(34),c(36),.85,.22);put(c(35),noise(c(36)-c(35),120,1800)*env(c(36)-c(35),1.9,.05),.2);steamS(c(35)+1,1.4,.07)
z=c(36)+.42;crackle(z,8,.3);GROW(z,.32);BOOM(z,.6);debris(z,8)
for a,g in((.1,.6),(.8,.75),(1.55,.95)):GROW(c(37)+a,.34);BOOM(c(37)+a,g);debris(c(37)+a,12,.09)
put(c(38),pad([196,246.9,293.7,392],2.4,.6,.8),.09);birdsS(c(38)+.2,6,.022);put(c(38),whoosh(2,150,1200),.15)
for k in range(2):BOOM(c(39)+.1+k*.2,.4)
BOOM(c(39)+.5,.9);creak(c(39)+.7,1.8,.2,46);creak(c(40),1.4,.24,40);rumble(c(40),1.5,.35)
z=c(41)+.7;roar(z,1.9,.3);BOOM(z,.6);put(z,whoosh(1.6,250,3500),.4);put(c(42),whoosh(1.9,200,2500),.35);rumble(c(42),2,.25)
for k in range(5):
 z=c(43)+1.1+k*.42;GROW(z,.24);BOOM(z,.4+.05*k)
D3=c(45)-c(44)
for f,g in((0,.7),(.25,.8),(.48,1.0)):z=c(44)+f*D3+.18;GROW(z,.34);BOOM(z,g);debris(z,16,.12);crackle(z,6,.2)
put(c(45),pad([98,146.8,196,246.9,293.7,392],3.6,.3,1.2),.16);creak(c(45)+.3,2.6,.18,44);rumble(c(45),3,.25)
water(46,47,.04)
for k in range(9):put(c(46)+.15+k*.285,bell(1250+90*(k%3),.12),.07,(-1)**k*.4);put(c(46)+.15+k*.285,thud(210,.1),.12)
shine(c(47)+.6,.08,392);put(c(47),pad([196,246.9,293.7,392,493.9],3.4,1,1),.1);birdsS(c(47)+.8,8,.022)
for a in(1.0,1.7,2.4,3.0,3.5):SHRINK(c(49)+a,.15,.35);put(c(49)+a,bell(523*2**(a/4),.6),.05);put(c(49)+a+.05,thud(90+50*a,.2),.25-.05*a)
steps(c(50),.9,7,.07);put(c(50)+1.05,thud(75,.35),.2);put(c(50)+1,pad([130.8,196,261.6,329.6,392],4.2,.6,1.4),.1)
creak(c(51)+.2,1,.04,260);SHRINK(c(51)+1.2,.06,.3)
creak(c(52)+1,1,.08,120);z=c(52)+2.0;GROW(z,.3);BOOM(z,.5);put(z,bell(1900,.5),.12);put(z+.02,thud(320,.12),.35);put(z+1.0,bell(900,.4),.05);steamS(z)
birdsS(c(53)+.1,5,.02);shine(c(54)+1.6,.07,392);put(c(54),pad([98,146.8,196,246.9,293.7],6,1.2,2.4),.1);birdsS(c(54)+3,5,.014)
m=dec('/mnt/user-data/uploads/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.036),(c(3),.036),(c(5)+.3,.012),(c(6),.026),(c(9),.022),(c(10),.012),(c(12),.02),(c(13)-.05,.012),(c(13),0),(c(14),.004),(c(14)+.4,.022),(c(16),.036),(c(18),.034),(c(19),.014),(c(20),.026),(c(21)+.6,.02),(c(22),0),(c(24),.004),(c(26),.008),(c(28),.018),(c(30),.03),(c(31),.03),(c(31)+.3,.004),(c(33),.018),(c(34),.014),(c(35),.006),(c(36),.02),(c(37),.045),(c(39),.045),(c(40),.026),(c(41),.012),(c(42),.02),(c(43),.036),(c(45),.055),(c(46),.034),(c(47)+.6,.05),(c(48),.02),(c(49),.036),(c(50),.05),(c(51),.036),(c(53),.036),(c(54),.03),(c(54)+2.4,.05),(c(55)-.3,.03),(c(55),.01)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]*1.12+fx*(.35+.65*(duck[:,None]-.58)/.42)*.62+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35);w=wave.open('master.wav','wb');w.setparams((2,2,S,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);sp=e_=np.abs(v)>.02
print('peak',np.abs(y).max(),'voice dB',round(rms(v[sp]),1),'rest during speech',round(rms((y-np.tanh(v[:,None]*1.35))[sp]),1))
