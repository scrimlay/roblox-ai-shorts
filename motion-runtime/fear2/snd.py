s=open('sound.py',encoding='utf8').read()
a=s.index('# Parade and schoolyard');b=s.index("m=dec('D:/Shorts")
k0=s.index('\nK=[')+1;k1=s.index('\n',k0)
cues='''# 45-beat story. Footfalls come from the rendered gait, so they land with the feet.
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
'''
K="K=[(0,.05),(c(5),.045),(B(5,.6),.012),(c(6),.036),(c(9),.045),(c(11),.024),(c(14),.036),(c(16),.024),(c(18),.016),(c(18)+.4,.004),(c(20)-.05,.004),(c(20),.05),(c(23),.045),(B(23,.5),0),(c(25),0),(c(25)+.5,.026),(B(26,.6),.05),(c(27),.045),(c(28),.018),(c(30),.012),(c(31),.02),(c(33),.012),(c(36)-.1,.01),(c(36),.045),(B(37,.6),.03),(c(38),.03),(B(38,.85),.045),(c(39),.02),(c(42)-.1,.024),(c(42),.05),(c(44),.056),(C[-1]-.8,.056),(C[-1],0)]"
assert s[k0:k1].startswith('K=[')
s=s[:a]+cues+s[b:k0]+K+s[k1:]
open('sound45.py','w',encoding='utf8').write(s)
for f,p in(('captions.py',[('len(P)==55 and len(C)==56','len(P)==45 and len(C)==46'),('range(55)','range(45)')]),('verify.py',[('range(0,55,4)','range(0,45,4)'),('min(55,k+4)','min(45,k+4)')])):
 t=open(f,encoding='utf8').read()
 for x,y in p:assert t.count(x)==1,x;t=t.replace(x,y)
 open(f,'w',encoding='utf8').write(t)
