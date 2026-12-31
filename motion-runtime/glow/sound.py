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
 for k in range(n):put(a+k*d/n,noise(.13,500,3800)*env(.13,.01,.1),g*.8,.35*(-1)**k);put(a+k*d/n,thud(90,.12),g*.6)
def heart(a,b,s=1.0,g=.2):
 t=a
 while t<b:put(t,thud(52,.28),g);put(t+.2,thud(46,.25),g*.7);t+=s
def shine(t,g=.05,b=523.3):
 for k,f in enumerate([1,1.25,1.5,2,2.5,3]):put(t+k*.06,pluck(b*f,2.4),g,(k-3)/4)
def fizz(t,n=5,g=.05):
 for k in range(n):put(t+k*.13+rng.random()*.05,noise(.06,1800,7000)*env(.06,.004,.04),g);put(t+k*.13,np.sign(np.sin(2*np.pi*110*T(.05)))*.2*env(.05,.004,.03),g)
def giggle(t,d,g=.03):
 for k in range(int(d*9)):
  q=T(.09);f=420+260*rng.random();put(t+k*.11+rng.random()*.04,filt(np.sin(2*np.pi*f*q+4*np.sin(2*np.pi*f*.5*q))*env(.09,.01,.06),300,3500),g,rng.random()*1.6-.8)
def wind(a,b,g):d=C[b]-C[a];put(C[a],noise(d,180,1100)*env(d,.4,.4),g,0,bed)
wind(0,3,.03);wind(5,7,.045);wind(8,11,.03);wind(13,14,.03);wind(15,18,.04);wind(22,32,.055);wind(35,36,.03);wind(37,46,.03)
put(.05,bell(1046,1.4),.05);shine(B(0,.45),.06);spark(B(0,.55),7,.03);spark(B(1),5,.03);giggle(B(1),1.2,.025)
fizz(B(2)+.15,9,.07);put(B(3),pad([261.6,329.6,392],3,.5,1),.05);put(B(4)+.02,thud(60,.7),.25)
steps(B(5)+.05,.2,1);put(B(5,.42),bell(180,.3),.12);put(B(5,.6),bell(170,.3),.12);steps(B(6),1.8,6);giggle(B(6),1.8,.022)
put(B(7,.12),noise(.4,150,900)*env(.4,.05,.1),.16,-.5);put(B(7,.32),noise(.4,150,900)*env(.4,.05,.1),.16,.5)
shine(B(8,.35),.06,587.3);put(B(8),whoosh(.7),.14);steps(B(8),2.8,8,.1);giggle(B(10),3.2,.045);put(B(10,.3),pad([220,277,330],2.6,1,.5),.04)
def cricket(a,b):
 for k in range(int((C[b]-C[a])/.5)):put(C[a]+k*.5,np.sin(2*np.pi*4300*T(.16))*(.5+.5*np.sin(2*np.pi*32*T(.16)))*env(.16,.02,.05),.012,.4)
cricket(11,13);cricket(18,21);spark(B(11)+.3,5,.025,1318)
put(B(12)+.05,bell(1500,.5),.08);put(B(12,.29),thud(150,.2),.2);put(B(12,.35),noise(.3,1500,6000)*env(.3,.02,.05),.12);shine(B(12,.58),.05,659)
shine(B(13),.05);steps(B(13),2.2,8);put(B(14)+.1,thud(170,.15),.12);put(B(14)+.28,thud(170,.15),.12);spark(B(14,.4),5,.03)
put(B(15,.4),whoosh(.25),.25);put(B(15,.6),noise(.35,900,7000)*env(.35,.01,.12),.32);put(B(15,.62),thud(120,.25),.2)
put(B(16)+.35,bell(2000,.5),.1);spark(B(17)+.1,7,.03,1568);put(B(17,.5),pad([196,233,294],2.4,.6,1),.07)
put(B(19,.55),thud(50,.4),.12);fizz(B(20)+.1,12,.09);put(B(20)+.1,pad([110,116.5],1.6,.2,.6),.1)
for x in(.95,1.25,1.55):put(C[21]+x,thud(75,.35),.55);put(C[21]+x,noise(.05,300,2500)*env(.05,.003,.04),.25)
put(B(22),pad([55,82.4,87.3],C[24]-C[22],.3,.5),.2,0,bed);fizz(B(22)+.2,10,.05);heart(B(22),C[24],1.05,.22)
steps(B(24),1.4,16,.14);put(B(24,.45),pad([261.6,329.6,392,523],2.4,.8,.5),.09);put(B(25),pad([246.9,293.7,349],1.8,.1,1.2),.07);put(B(25,.45),whoosh(1.0,150,900),.2)
heart(C[26],C[28],.9,.18);put(C[27],noise(C[28]-C[27],200,1800)*env(C[28]-C[27],1.6,.04),.12)
for u_ in(.3,.47,.64):put(B(27,u_),whoosh(.22),.16)
put(B(28,.7),thud(100,.2),.18)
z=B(29,.12);put(z-.9 if z>.9 else 0,whoosh(1.0,300,5000),.2);put(z,thud(44,1.4),.6);put(z,noise(1.2,400,7000)*np.exp(-T(1.2)*4),.3);shine(z,.1,392);shine(z+.15,.07,784);put(z,pad([196,293.7,392,587],3,.05,2),.12)
fizz(B(31)+.2,6,.04);put(C[32],pad([174.6,220,261.6],C[34]-C[32],.8,.6),.07);fizz(B(33),7,.04);heart(C[33],C[34],1,.15)
put(B(34,.3),bell(880,1),.05);put(B(34,.62),whoosh(1.0,500,5000),.13);shine(B(34,.66),.08);spark(B(34,.7),7,.045);put(B(36)+.1,thud(48,1.1),.35);put(B(36)+.1,pad([130.8,196,261.6,329.6],3.2,.4,1.4),.12)
heart(C[42],C[43],.62,.17);put(B(43,.25),bell(1568,2),.11);shine(B(43,.3),.08,659);spark(B(43,.5),7,.04)
put(B(44)+.1,thud(130,.2),.16);giggle(B(44),1.4,.02)
for k in range(6):
 z=B(45,(.04+k*.13)/1.12+.03);put(z,bell(523.3*2**([0,2,4,7,9,12][k]/12),1.8),.12);put(z,thud(80,.3),.16)
put(B(46),whoosh(2.8,120,1500),.3);shine(B(46,.12),.07,784);put(B(46,.6),bell(1760,.3),.05,.4);put(B(46,.68),bell(2349,.3),.05,.4)
put(B(47)+.1,thud(170,.15),.12);put(B(47)+.3,thud(170,.15),.12);spark(B(47,.4),5,.03);giggle(B(47,.4),1.4,.018)
put(B(49),thud(50,.6),.12);z=B(50,.38);shine(z,.11,523.3);shine(z+.25,.07,1046);spark(z+.2,7,.05);put(z,thud(50,1),.35);giggle(z+.3,2.4,.03);put(z,pad([261.6,329.6,392,523.3],4,.1,2),.09)
m=dec('/mnt/user-data/uploads/Shorts/_Assets/Music/In this town roblox background music.mp3');m=np.resize(m,N)/np.std(m)
K=[(0,.034),(C[3],.03),(C[4],.004),(C[5],.016),(C[8],.03),(C[10],.036),(C[11]-.1,.018),(C[13],.044),(C[15],.03),(C[16],.012),(C[18],.02),(C[20],.004),(C[22],.007),(C[24],.026),(C[25],.007),(C[28],.004),(B(29,.1),.0),(B(29,.1)+.5,.046),(C[31],.02),(C[33],.016),(C[34],.022),(C[36],.04),(C[37],.024),(C[40],.014),(C[42],.004),(B(43,.25),.004),(B(43,.4),.046),(C[45],.05),(C[47],.036),(C[48],.024),(C[49],.004),(B(50,.36),.006),(B(50,.42),.055),(C[51]-.6,.045),(C[51],.02)]
lvl=np.interp(np.arange(N)/S,*zip(*K));a=np.abs(v);h=2400;e=np.convolve(np.interp(np.arange(0,N,h),np.arange(N),np.convolve(a,np.ones(h)/h,'same')),np.ones(5)/5,'same');duck=1-.42*np.clip(np.interp(np.arange(N),np.arange(0,N,h),e)/.05,0,1)
y=v[:,None]+fx*.8+bed*duck[:,None]+(m*lvl*duck*1.15)[:,None]
y[:240]*=np.linspace(0,1,240)[:,None];y[-480:]*=np.linspace(1,0,480)[:,None]
y=np.tanh(y*1.35);w=wave.open('master.wav','wb');w.setparams((2,2,S,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);sp=e_=np.abs(v)>.02
print('peak',np.abs(y).max(),'voice dB',round(rms(v[sp]),1),'rest during speech',round(rms((y-np.tanh(v[:,None]*1.35))[sp]),1))
