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
# Parade and schoolyard
steps(.08,3,9,.12);flap(.32,5);call(.13,104,.89,.2,.44)
for z in (.28,1.32):flap(c(1)+z,4,.2);quack(c(1)+z,.18)
steps(c(1),2,4,.23)
for z in (.12,.58,1.54):
 roar(c(2)+z,.41,.36);call(c(2)+z,115,.32,.24,.27,.76)
for j in range(16):
 z=c(3)+.06+j*.228;pan=(-1)**j*.59
 put(z,thud(310,.09),.29,pan);put(z+.024,bell(1590,.12),.105,pan);put(z,noise(.055,1100,6700)*np.exp(-T(.055)*79),.36,pan)
put(B(3,.18),whoosh(1.44),.16);POP(c(4)+.55,.18,-6)
for j in range(7):tick(c(4)+.74+.116*j,.16)
crowd(c(5),2,.1);steps(c(5),2.6,8,.13)
for j in range(4):tick(c(6)+.03+j*.14,.13)
rumble(c(6)+.3,1.48,.26)
for j in range(11):put(c(6)+.43+j*.112,thud(211+j*19,.12),.086)
roar(c(7),1.58,.21);BOOM(c(7),.27)
put(c(7)+2.83,whoosh(1.81,90,4300),.46);call(c(7)+3,66,1.39,.13,-.1,-.36)
for j in range(5):
 call(c(8)+.11+j*.32,337,.24,.082,.52);call(c(8)+.23+j*.32,139,.24,.116,-.6)
# Dad, rescue, running home and the two zip checks
shine(c(9),.066,329.6);water(10,11,.078);rumble(c(10),2.6,.26)
put(B(10,.31),whoosh(1.61,125,5000),.36);creak(B(10,.5),1.16,.08)
steps(c(11),5.05,11,.13);steps(c(12),2.28,9,.106);crowd(c(13),2.71,.17)
flap(B(13,.46),6,.11);put(c(14)+.24,whoosh(.28),.18)
crackle(c(15),8,.065);creak(c(16),.6,.047,126)
for z in (1.5,3.15):
 a=c(17)+z;put(a,whoosh(.34,800,7400),.25);crackle(a,5,.13);tick(a+.32,.16)
heart(c(18),c(19),1.2,.09);cloth(B(19,.53),.63,.094)
# Sea wall
steps(c(20),2.89,8,.125);surf(20,25,.061);put(c(21),bell(211,2.83),.092,-.44)
steps(c(22),2.7,6,.11);roar(B(22,.67),1.05,.095)
put(c(23),whoosh(2.05,180,1600),.21);rumble(c(24),1.67,.28)
put(c(24),whoosh(1.62,200,6600),.26);steamS(B(24,.37),1.2,.115)
tick(B(25,.58),.14);steamS(B(25,.62),.55,.15);SHRINK(B(25,.62),.061,.39)
heart(c(26)+.12,c(27),.94,.1)
put(c(27),whoosh(2.18,160,3800),.24);call(c(27)+.42,64,1.55,.093,0,-.28)
steps(c(28),2.38,12,.18);steps(c(28)+.23,2.09,6,.24)
surf(28,32,.065);put(B(29,.26),whoosh(1.63),.31);SHRINK(B(29,.46),.054,1.09)
a=c(30)+.24;BOOM(a,1.07);cloth(a,.46,.29);crackle(a,4,.185)
put(a,thud(148,.32),.46);put(a,noise(.16,550,8100)*np.exp(-T(.16)*27),.47)
call(c(31)+.48,88,1.64,.13,-.33,.19);put(B(31,.84),thud(),.14)
for j in range(11):put(c(32)+.3+j*.134,bell(394+56*j,1.1),.041,(-1)**j*.58)
shine(c(32)+2.14,.08,392);put(c(32)+2.12,pad([196,294,392],1.98,.38,.91),.078)
crowd(c(33),2,.19);steps(c(33),1.87,11,.16)
# A vast raincoat takes shape, then leave only the narration
surf(33,39,.042);rumble(c(34),3.97,.26)
for j in (34,35,36,38):cloth(c(j),c(j+1)-c(j),.22)
heart(c(37),c(38)-.25,.89,.11);BOOM(c(38),.49)
surf(40,43,.03);cloth(B(40,.17),1.91,.12);heart(c(41),c(43)-.29,1.12,.083)
for u in (0,.32,.66):put(B(43,u),whoosh(.36),.19)
a=c(44)+1.32;BOOM(a,.32);shine(a,.081,261.63)
put(a,pad([130.81,196,261.63,329.63],5.89,.75,1.66),.061)
call(c(45),104,1.65,.13,-.28,.38);cloth(B(45,.67),1.26,.21)
for j,z in enumerate((.17,1.04,2.03,3.02)):
 a=c(46)+z;cloth(a-.16,.33,.14);POP(a,.23,j*4-7)
spark(a+.16,5,.039);cloth(c(48),1.1,.146);call(B(50,.66),123,.62,.061,-.35,.17)
birdsS(c(51),6,.029);steps(c(51),4,11,.092);call(B(51,.56),130,.72,.146,.28,.26)
water(52,53,.034,1500,6800);creak(c(52)+.48,.61,.069,149);tick(B(52,.71),.09)
steps(c(53),3.27,10,.113);quack(B(53,.3),.1);flap(B(53,.54),5,.1)
steps(c(54),4.92,10,.072);shine(c(54)+1.98,.043,329.63)
put(c(54),pad([130.81,196,261.63,329.63],4.94,1.68,2.57),.064)
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.04),(c(5),.043),(c(6),.012),(c(8),.038),(c(9),.047),(c(13),.04),(c(15),.022),(c(18),.008),(c(20),.031),(c(23),.018),(c(25),.023),(B(25,.69),0),(c(28),0),(c(28)+.31,.037),(c(30),.03),(c(30)+.25,.006),(c(31),.014),(B(32,.6),.047),(c(34),.017),(c(38),.033),(c(39)-.22,.035),(c(39),0),(c(40),0),(c(41),.013),(c(43),.011),(c(44),.025),(B(44,.5),.049),(c(46),.056),(B(47,.68),.062),(c(48),.016),(c(50),.023),(c(51),.04),(c(52),.031),(c(53),.042),(c(54)+2,.047),(c(55),0)]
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
