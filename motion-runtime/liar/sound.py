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
def POP(t,g=.3,p=0):
 # cork pop, then a rubbery spring that wobbles to rest; pitch climbs with p
 r=2**(p/12);q=T(.09);put(t,np.sin(2*np.pi*np.cumsum((320+900*(q/.09)**.6)*r)/S)*np.exp(-q*16),g*1.5);put(t,noise(.05,900,7000)*np.exp(-T(.05)*70),g*.9)
 q=T(.6);put(t+.05,np.sin(2*np.pi*np.cumsum((210+95*np.sin(q*40)*np.exp(-q*4))*r)/S)*np.exp(-q*6.5),g*.75);put(t,thud(105*r,.22),g*.9)
def quack(t,g=.12):
 for k in range(2):q=T(.14);put(t+k*.2,filt(np.sign(np.sin(2*np.pi*np.cumsum(330-500*q)/S))*env(.14,.01,.07),500,2600),g)
def horn(t,g=.1,n=1):
 for k in range(n):q=T(.22);put(t+k*.27,filt(np.sign(np.sin(2*np.pi*(311 if k%2 else 233)*q+.25*np.sin(q*70)))*env(.22,.02,.08),200,2400),g)
def flap(t,n=5,g=.12):
 for k in range(n):put(t+k*.13,whoosh(.16,120,1500),g,(-1)**k*.4)
def ice(t,g=.3):
 put(t,noise(.5,1500,11000)*np.exp(-T(.5)*9),g)
 for k in range(16):put(t+.05+rng.random()*.8,bell(1500+2600*rng.random(),.5),g*.16,rng.random()*1.6-.8)
def tick(t,g=.1):put(t,thud(240,.08),g);put(t,bell(2100,.12),g*.4)
for k,a in enumerate((.45,1.35,2.6)):POP(a,.34+.06*k,k*3)
BOOM(2.6,.4);flap(2.75,4,.14)
POP(c(1)+1.35,.36);POP(c(1)+1.5,.2,5)
for k in range(9):put(c(1)+.1+k*.14,noise(.12,180,420)*env(.12,.02,.04),.05)
put(c(2)+.72,whoosh(.4),.25);POP(c(2)+1.0,.4,-2);POP(c(2)+1.3,.25,6)
for k in range(5):tick(c(2)+1.15+k*.2,.12)
for k,a in enumerate((2.3,3.0,3.5)):POP(c(3)+a,.32+.05*k,k*4)
BOOM(c(3)+3.5,.3)
POP(c(4)+.75,.36);quack(c(4)+.95,.13);creak(c(4)+1.45,.95,.12,120);quack(c(4)+2.5,.12)
for k in range(9):POP(c(5)+.2+k*.12,.12+.012*k,k*2)
BOOM(c(5)+.65,.6);shine(c(5)+1.0,.06,392)
put(c(6),whoosh(1.6,150,1400),.22);horn(c(7)+1.3,.07,2)
put(c(8),pad([196,246.9,293.7],3,.5,1),.05);shine(c(8)+2.2,.05)
steps(c(9),3.5,11,.07);put(c(9)+1.6,pad([146.8,174.6,220],2.2,.5,1),.06)
put(c(10)+.35,whoosh(.5),.15);flap(c(10)+1.5,9,.16);shine(c(10)+1.7,.05)
put(c(11),pad([110,130.8,164.8],2.6,.6,1),.07);heart(c(11)+.6,c(12),.9,.1)
rumble(c(12)+.3,2,.16,110);put(c(12)+.8,whoosh(1.2,150,1200),.2);creak(c(12)+2.75,.35,.13,150)
put(c(13)+.1,whoosh(.3),.3);BOOM(c(13)+.4,.5)
put(c(14)+1.2,whoosh(.25),.35);BOOM(c(14)+1.38,.8);debris(c(14)+1.4,8,.05)
heart(c(15)+.2,c(16),.8,.22);put(c(15),pad([87.3,130.8,155.6],2.6,.6,1),.12)
for k,a in enumerate((.3,.65,1.0,1.3,1.65,1.9,2.1)):put(c(16)+a,bell(660*2**(k*2/12),.8),.13,(-1)**k*.4);POP(c(16)+a,.13,k*2)
spark(c(16)+2.1,7,.05)
def crowdS(t,d,g):
 x=noise(d,350,2600);q=T(d);put(t,x*(.6+.4*np.sin(q*21)*np.sin(q*6.7))*env(d,.25,.5),g,0,bed)
crowdS(c(16)+1.9,2.6,.13);crowdS(c(17)+.6,2.4,.2);steps(c(17),2.8,8,.06)
for k in range(5):put(c(18)+k*(.42-.045*k),whoosh(.34,250,2400),.16+.03*k,(-1)**k*.6)
put(c(19),whoosh(1.1,200,2600),.25);z=c(19)+1.15;BOOM(z,.9);ice(z,.5);debris(z,18,.12)
z=c(20)+.4;roar(z,1.0,.22);BOOM(z,.8);steamS(z,1.2,.12)
heart(c(21),c(22)+1.9,.62,.24);rumble(c(21),2.4,.14,80)
steps(c(22),.35,3,.09)
put(c(23)+.45,whoosh(.36,300,1800),.18);POP(c(23)+.82,.5,-3);BOOM(c(23)+.82,.55);creak(c(23)+.95,.7,.1,60)
BOOM(c(24)+.42,.85);rumble(c(24)+.4,1.3,.25)
steps(c(25),1.7,6,.2);put(c(25),pad([82.4,98,123.5],2.2,.4,.8),.16)
put(c(26),noise(2.6,150,900)*env(2.6,.4,.6),.06);BOOM(c(26)+1.75,.6)
put(c(27),noise(3.5,150,800)*env(3.5,.8,.8),.05)
for k in range(4):tick(c(27)+.95+k*.42,.12)
put(c(27)+.3,pad([146.8,174.6,220],3.2,.8,1.2),.09)
creak(c(28)+.02,.6,.22,44);z=c(28)+.62;BOOM(z,1.0);debris(z,14,.1);rumble(z,1.3,.4);put(z+.02,bell(98,1.8),.3)
for k in range(4):put(c(29)+.45+k*.22,noise(.22,700,6000)*env(.22,.05,.12),.14)
for k in range(9):put(c(29)+1.75+k*.19,noise(.12,1800,6500)*env(.12,.02,.05),.09)
shine(c(29)+.3,.035,330);put(c(30),noise(.4,700,6000)*env(.4,.08,.2),.2);put(c(30)+.2,pad([130.8,196,233],1.8,.4,.8),.1)
put(c(31)+.35,noise(.6,300,1500)*env(.6,.1,.2),.07);POP(c(31)+1.05,.3)
put(c(32)+.42,whoosh(.4,200,1500),.25);POP(c(32)+1.05,.3,2)
for k in range(5):tick(c(33)+.2+k*.2,.05)
POP(c(33)+1.15,.3,4)
horn(c(34)+.15,.12,5);POP(c(34)+1.75,.36,-1);flap(c(34)+1.9,3,.13)
steps(c(35),3,8,.07);POP(c(35)+1.75,.32,7)
put(c(36),pad([130.8,196,246.9,329.6],2.4,.5,1),.15);heart(c(36)+.3,c(37),.9,.16)
put(c(37),pad([116.5,174.6,220,293.7],3,.4,1),.14);put(c(37)+1.7,bell(1174,1.6),.1)
steps(c(38),1.4,8,.2);put(c(38),whoosh(1.4,200,2200),.25)
z=c(39)+1.15;put(z-.15,whoosh(.25),.3);BOOM(z,.75)
q=T(1.9);put(c(40)+.1,noise(1.9,400,3800)*(q/1.9)**1.6*env(1.9,.2,.08),.4);rumble(c(40)+.4,1.5,.22)
POP(c(41)+.95,.48,0);BOOM(c(41)+.95,.5)
POP(c(42)+.25,.42,3);POP(c(42)+.85,.46,5);BOOM(c(42)+.85,.45)
POP(c(43)+.5,.46,7);flap(c(43)+.65,4,.2);POP(c(43)+1.3,.5,9);BOOM(c(43)+1.3,.55)
z=c(44)+1.05;POP(z,.5,11);GROW(z,.3,.8);BOOM(z,.7)
for k in range(3):put(c(44)+1.1+k*.13,bell(392*2**(k*4/12),.8),.1)
BOOM(c(45)+.3,.9);rumble(c(45)+.2,2.4,.25);BOOM(c(45)+1.3,.7);put(c(45),pad([98,146.8,196,246.9,293.7,392],3,.3,1),.2)
creak(c(46)+2.45,.6,.1,150)
for k in range(9):tick(c(47)+.1+k*.17,.06+.022*k)
creak(c(47)+.4,1.2,.2,90);put(c(47)+.9,whoosh(1.0,300,5000),.25)
z=c(48)+.3;BOOM(z,1.1);put(z,noise(.9,400,9000)*np.exp(-T(.9)*5),.5)
for k in range(24):POP(z+.03+k*.075,.2,(k*5)%17-4)
flap(z+.2,8,.12);quack(z+.7,.1);horn(z+1.1,.07,2)
for k in range(12):POP(c(49)+.05+k*.17,.12,(k*7)%19-4)
crowdS(c(49)+.7,2.2,.2);quack(c(49)+1.2,.12);horn(c(49)+1.7,.07,1)
creak(c(50)+.15,.7,.24,42);z=c(50)+.9;BOOM(z,1.1);debris(z,20,.13);rumble(z,1.8,.4);shine(z+.7,.09,392);put(z+.6,pad([98,196,246.9,293.7,392],3,.4,1),.18)
steps(c(51),.45,4,.14);put(c(51)+.5,thud(75,.35),.35);put(c(51)+.3,pad([130.8,196,261.6,329.6,392],3.6,.6,1.4),.16);shine(c(51)+1.6,.05)
put(c(52),noise(1.5,150,800)*env(1.5,.3,.4),.05)
POP(c(53)+.62,.5,4);put(c(53)+.72,bell(1046,1),.1)
steps(c(54),5,11,.06);spark(c(54)+3.0,7,.05);put(c(54),pad([98,146.8,196,246.9,293.7],6,1,2),.12)
for k in range(8):put(c(54)+2.9+k*.33,whoosh(.2,200,1400),.07,(-1)**k*.4)
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.036),(c(5),.04),(c(6),.034),(c(9),.026),(c(11),.018),(c(12),.03),(c(14),.024),(c(14)+1.3,.006),(c(15),.01),(c(16),.05),(c(18)+1.8,.05),(c(19),.036),(c(19)+1.1,.03),(c(19)+1.15,0),(c(24),0),(c(25),.012),(c(27),.02),(c(28)+.55,.008),(c(29),.018),(c(31),.026),(c(34),.034),(c(35),.022),(c(36),.03),(c(37),.022),(c(38),.034),(c(39),.026),(c(40),.012),(c(41)+.9,.012),(c(41)+1,.05),(c(45),.055),(c(46),.022),(c(47),.012),(c(48)+.28,0),(c(48)+.5,.045),(c(49),.05),(c(50),.02),(c(50)+1.2,.055),(c(51)+2,.048),(c(52),.022),(c(53)+.5,.026),(c(54),.036),(c(54)+3,.052),(c(55)-.4,.03),(c(55),.012)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]*1.12+fx*(.35+.65*(duck[:,None]-.58)/.42)*.62+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35);w=wave.open('master.wav','wb');w.setparams((2,2,S,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);sp=e_=np.abs(v)>.02
print('peak',np.abs(y).max(),'voice dB',round(rms(v[sp]),1),'rest during speech',round(rms((y-np.tanh(v[:,None]*1.35))[sp]),1))
