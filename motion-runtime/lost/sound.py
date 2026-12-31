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
# rain: soft wash with drops
for a,b,g in[(0,3,.075),(4,6,.085),(12,14,.06),(52,53,.13),(59,61,.07)]:
 d=C[b]-C[a];put(C[a],noise(d,700,7000)*env(d,.25,.3),g,0,bed)
for a,b,g in[(3,4,.02),(6,12,.012),(14,20,.012),(37,41,.01)]:d=C[b]-C[a];put(C[a],noise(d,300,3000)*env(d,.2,.2),g,0,bed)
for k in range(5):put(.35+k*.55,thud(110+20*k,.25),.13,.5*(-1)**k)
put(B(1)+.18,bell(2300,.6),.05);put(B(1)+.62,thud(140,.2),.1,-.4)
p=B(1)+1.62;put(p,thud(48,.9),.5)
for k,f in enumerate([41.2,55,58.3,82.4,116.5,155.6,233,311]):put(p+k*.012,pluck(f*2,2.2),.09,(k-4)/6)
put(p,noise(.6,300,5000)*np.exp(-T(.6)*9),.3);spark(B(2)+.15,7,.03)
for k in range(4):put(C[4]+.12+k*.28,bell(740,1.8),.13)
def steps(a,d,n,g=.09):
 for k in range(n):put(a+k*d/n,thud(95+8*(k%2),.16),g,.35*(-1)**k)
steps(B(4)+1.15,2.3,14)
for k in range(5):put(B(5)+.15+k*.36,whoosh(.2,500,4000),.13,(-1)**k*.6);put(B(5)+.3+k*.36,thud(180,.12),.09)
put(B(6)+.1,bell(1320,.9),.05);put(B(9)+.05,bell(880,1.2),.03)
put(B(12)+1.9,whoosh(.55,400,3500),.2);put(B(12,.62),noise(.18,900,8000)*np.exp(-T(.18)*28),.55);put(B(13),pad([220,261.6,329.6],3.2,.6,1.5),.05)
put(B(16)+.05,thud(55,.8),.22);steps(B(17),1.6,9)
q=T(1.6)
for k in range(22):put(B(19)+.05+k*.075,bell(2900+90*(k%3),.12),.018)
for k in range(7):put(B(20)+.5+k*.09,bell(3100+230*(k%4),.35),.03,.3)
cr=np.sin(2*np.pi*np.cumsum(170+70*np.sin(q*5)+40*np.sin(q*31))/S*1)*(.5+.5*np.sign(np.sin(2*np.pi*38*q)))*env(1.6,.2,.4);put(B(21)+.85,filt(cr,250,2600),.085,.4)
d=C[25]-C[21];put(C[21],pad([55,82.4,87.3],d,1.2,.3),.12,0,bed)
def heart(a,b,s=1.0,g=.2):
 t=a
 while t<b:put(t,thud(52,.28),g);put(t+.2,thud(46,.25),g*.7);t+=s
heart(C[22],C[25],.95);put(B(25,.36),noise(.05,1500,9000)*np.exp(-T(.05)*90),.6);put(B(25,.38),pad([98,116.5,146.8],2,.05,1.5),.12);put(B(25,.36),thud(60,.7),.3)
heart(C[28]+.2,C[30],.72,.17);put(C[29],noise(C[30]-C[29],200,1600)*env(C[30]-C[29],.8,.05),.09)
for k in range(14):put(B(34)+.15+k*.16,noise(.1,2200,8000)*env(.1,.02,.05),.06,(-1)**k*.3)
for k in range(5):put(B(36)+.2+k*.48,thud(160,.12),.1,(-1)**k*.4)
steps(B(37),1.9,10,.05)
for k in range(5):put(B(39)+.1+k*.45,bell(1900,.09),.06)
spark(B(40)+.3,7,.035);put(B(41),whoosh(2.4,300,2400),.15);spark(B(42),7,.04,1318)
# the quiet night: everything drops out
put(C[43]+.6,noise(2.6,2500,5200)*(np.sin(2*np.pi*2.1*T(2.6))>.55)*(.5+.5*np.sin(2*np.pi*26*T(2.6)))*env(2.6,.3,.3),.02,.4)
d=C[51]-C[44];put(C[44],noise(d,120,900)*(np.clip(T(d)/5,.1,1))*env(d,.8,.6),.17,0,bed);put(C[44]+.2,pad([49,73.4],C[46]-C[44],1.4,.4),.2)
put(B(45)+.1,thud(210,.3),.22);put(B(45)+.1,bell(420,.7),.06);put(B(46)+.05,whoosh(.35),.25);put(B(46)+.25,thud(90,.3),.3);heart(C[47],C[50],.62,.13)
put(B(51)+.72,whoosh(1.7,250,3200),.42);put(B(51)+.72,pad([110,164.8,220,277.2],3.4,.3,1.8),.11)
put(C[52],whoosh(2.3,200,2000),.3)
for k,f in enumerate([261.6,329.6,392,523.3,659.3,784]):put(C[53]+.25+k*.09,pluck(f,2.6),.05,(k-3)/4)
d=C[58]-C[53]
for k in range(16):
 t0=C[53]+.8+k*.62+rng.random()*.3;q=T(.13)
 if t0<C[56]:put(t0,np.sin(2*np.pi*(2900+500*(k%3))*q+3*np.sin(2*np.pi*22*q))*env(.13,.02,.06),.02,(-1)**k*.6)
steps(C[55],.8,6,.06);put(B(55,.3),thud(75,.35),.2);put(C[57],noise(C[59]-C[57],250,1800)*env(C[59]-C[57],.6,.4),.05,0,bed)
put(B(58,.3),whoosh(1.2,300,2600),.22);put(B(59)+.1,whoosh(1.1,400,2600),.12);put(B(59,.42),thud(130,.2),.13)
for k,f in enumerate([196,246.9,293.7,392]):put(C[60]+.05+k*.12,pluck(f,3),.05,(k-2)/3)
# music follows the feelings and ducks under speech
m=dec('D:/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.03),(C[1],.04),(C[9],.036),(C[13],.022),(C[17],.027),(C[20],.014),(C[21],.007),(C[25],.004),(C[26],.013),(C[28],.02),(C[29],.024),(C[30],.006),(C[33],.018),(C[34]+.3,.036),(C[37],.044),(C[38],.02),(C[39],.013),(C[40],.022),(C[42],.044),(C[43]-.1,.03),(C[43]+.3,0),(C[46],0),(C[47],.02),(C[48],.03),(C[49],.012),(C[50],.01),(C[51],.016),(C[51]+.8,.048),(C[53],.05),(C[54]+1,.03),(C[56],.036),(C[58],.04),(C[59],.018),(C[60],.03),(C[61]-.05,.034)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]+fx*.8+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35);w=wave.open('master.wav','wb');w.setparams((2,2,S,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);sp=e_=np.abs(v)>.02
print('peak',np.abs(y).max(),'voice dB',round(rms(v[sp]),1),'rest during speech',round(rms((y-np.tanh(v[:,None]*1.35))[sp]),1))
