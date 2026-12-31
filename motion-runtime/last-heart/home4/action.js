let u=t-cuts[i],S=(a,b)=>smooth((p-a)/(b-a)),hit=(a,w=.07)=>Math.exp(-(((p-a)/w)**2)),jolt=0
let room=i==0||i>=9&&i<=11||i>=16
scene(room);street.visible=!room;porch.visible=i==21;if(i==21)kitchen.visible=false
let red=i>=1&&i<=4?(1+sin(10*t))*.5:0
s.background.setRGB(.024+.59*red,.008,.078)
lamp.color.set(0xff193b);lamp.intensity=red*98;keyLight.intensity=room?21:0
fold.rotation.x=i==2?1.49*S(.1,.93):i>=3?1.47:0
moon.visible=false;warning.visible=i==1;warning.position.set(0,4,-2);warning.scale.setScalar(.2+S(0,.23)+.13*hit(.23))
beam.material.opacity=0;crack.visible=false
for(let a of cast){a.tongue.visible=a.smile.visible=false;a.jaw.visible=true;a.legs.forEach(l=>l.rotation.x=0)}
life.forEach(h=>h.visible=false);pieces.forEach(o=>o.visible=false)
let A=(a,x,y,z,r=0,h=0,n=0,w=.62,m=.22,c=0)=>{
 play(a,x,y,z,r,h,n,.072*wave,w,m,c)
 a.g.rotation.z+=.04*sin(t*5+x)
}
let smile=a=>{a.jaw.visible=false;a.smile.visible=true}
let hands=(a,y=0,x=0,z=1)=>{for(let k of [0,1])reach(a,k,(k?1:-1)*x,y,z)}
let C=(x,y,z,X=0,Y=.8,Z=0,r=0)=>shot(cam,x,y,z,X,Y,Z,r)
let H=(k,x,y,z,size=1)=>{let h=life[k];h.visible=true;h.position.set(x,y+.055*wave,z);h.rotation.y=.24*wave;h.scale.setScalar(size*(1+.065*sin(t*9)))}
let G=(x,y,z,scale=1)=>{crack.visible=true;crack.position.set(x,y,z);crack.scale.setScalar(scale)}
if(i==0){
 A(dad,0,0,0,0,0,.14-.27*q,.84,.32,.6);hands(dad,-.42,-.26)
 board.visible=true;board.position.set(0,.05+.51*q,1.94);board.rotation.set(-.09,PI*S(.02,.34),.08*wave)
 C(1.31-1.7*q,1.67,13-2*q,0,.88)
}else if(i==1){
 let f=S(.07,.31)
 A(mia,0,0,0,0,-.42+.63*f,.19-.76*f,.95,.1+f*.84)
 mia.g.rotation.x=-.25*f;hands(mia,-1,.23+f*.7,.14)
 if(p<.52)C(-1+2*p,.3,6-p,0,1.5,0,.14-.28*p)
 else{mia.g.visible=false;C(-.25,1.2,12-3*p,0,4,-2,-.13+.15*p)}
}else if(i==2||i==3){
 let fall=i==3?S(.02,.27)-.64*S(.32,.76):0
 for(let [k,a] of [mia,leo].entries()){
 let d=k?1:-1,b=sin(t*15+3*k),v=i==2?1:1-S(.08,.3)
 A(a,d*1.79,.29*Math.abs(b)*v-(k?1.31:.67)*fall,k?.47:0,-d*fall*.59,-d*(.34+fall*.28),.13+.22*fall,.97,.66)
 a.g.rotation.x=.22*v+(k?.87:.41)*fall;a.g.rotation.z=d*(.11*b*v+.48*fall)
 a.legs[0].rotation.x=b*v+.93*fall;a.legs[1].rotation.x=-b*v-.44*fall
 for(let l of [0,1])reach(a,l,l?.17:-.17,-.58,(l?1:-1)*b*v+.43*fall)
 }
 if(i==2)C(-3+5*q,-1.7+3*p,16-4*p,0,1.32,0,-.16+.31*q)
 else{
 reach(mia,1,.54,-.47+fall*.67,1);reach(leo,0,-.44,.24,1)
 let f=S(.52,.95);H(1,-1.46+1.56*f,.17+.72*sin(f*PI),1.14+f,.29+.56*f)
 if(p<.53)C(2.42-5*p,3.47,13-5*p,0,-.35,0,.35*fall)
 else C(-1.82+q,1.21,9-2*q,-1.06+f,.7)
 }
}else if(i==4){
 let grab=S(.03,.23)
 A(leo,0,0,0,0,-.49*S(.35,.5),.48-.63*S(.28,.51),1,.3+.58*Math.abs(sin(15*t)),S(.42,.92))
 hands(leo,-.17,-.09-.66*grab);H(1,0,.39+1.65*(1-grab),2,.91)
 leo.g.rotation.x=.18-.29*hit(.28);C(-1.34+2*q,1.6,10-3*q,0,1.08)
}else if(i<=9){
 let f=i==7?S(.08,.47):i==8?1-S(.02,.43):0
 let reveal=i==9?S(.12,.77):0
 A(twin,-3.8*reveal,0,0,0,.1*wave,-.08,.44,.14)
 A(mia,-3.8*reveal,0,3.65,PI,-.1*wave,-.08,.44,.14)
 for(let [a,k] of [[twin,1],[mia,0]]){
 reach(a,k,0,-2+2.57*f,1)
 a.tongue.visible=i==8&&p>.25&&p<.86
 if(a.tongue.visible){a.jaw.scale.y=1.35;a.h.rotation.z=.23;a.tongue.scale.y=.38+.09*wave}
 }
 G(-.5,-.53,1.82,i==5?S(0,.52):1)
 if(i==5||i==6||i==8){mia.g.visible=false;C(i==5?.3:1.2-2*q,i==5?.4:1.39,i==5?4.21+5*q:i==8?6.8-1.58*q:11-4*q,0,i==5?-.45+q:1.37,0,.11-.2*q)}
 else if(i==7)C(8.9-1.2*p,1.24,4.74-2*p,0,.96,1.82)
 else{A(dad,0,0,-1.69,0,.08*wave,-.1,.72,.25,.87);hands(dad,.3);mia.g.visible=false;C(1.3-2*q,1.1,9-3*q,0,1.25)}
}else if(i<=11){
 let k=u<1&&i==10?mia:dad,b=[.25,.61,1.29,1.68].reduce((v,x)=>v+Math.exp(-(((u-x)/.067)**2)),0)
 if(i==11)b=0
 A(k,0,0,0,.22,-.17,.08,.91,.24,.75);reach(k,0,.29,.28,1);reach(k,1,-.36,.27,1)
 k.g.position.z=b*.53;k.g.rotation.x=.26*b
 G(-1,.31,2.38);ring.visible=b>.02;ring.position.set(-.94,1.16,2.49);ring.scale.setScalar(.44+1.2*b)
 C(1.52-p,1.6,8.9-2.45*q+b*.5,0,1.25,0,.07*b)
}else if(i<=14){
 let f=i==12?0:i==13?S(.42,.95):1,g=i==14?S(.25,.84):0
 A(leo,0,0,0,0,.26*wave,.48-.71*S(.35,.72),.64-.48*q,.25)
 if(i>12||p>.64)smile(leo)
 hands(leo,-.84+f, .37+g)
 H(0,0,.18,1.39,.66);H(1,-1.36-2.44*f,.43+0.71*sin(f*PI),1.26,.68);H(2,1.36+2.44*g,.43+0.76*sin(g*PI),1.26,.68)
 if(i==12)C(-1.1+2*q,2.76-1.9*q,11.4-3*q,0,.68+q*.58)
 else{let a=i==13?mia:mom,d=i==13?-1:1,b=i==13?f:g
 A(a,4.11*d,0,0,-.38*d,-.36*d,.31,.85,.43,b*.84);hands(a,-.27,-.31)
 C(1.5*d,1.56,12-3*b,d*(1.16+2.86*b),.73)}
}else if(i==15){
 let pull=S(.15,.43),punch=S(.48,.59),bounce=hit(.63,.09)
 A(mom,0,0,0,-.67*pull+1.14*punch,.42*pull-.77*punch,.19,.04,.19+.68*punch)
 mom.g.rotation.x=-.31*pull+.69*punch;mom.g.position.z=punch*.6
 reach(mom,0,.16,.26,1-2*pull+2.45*punch);reach(mom,1,.26,-.74,.41)
 H(2,.48,.02,.88,.5)
 if(p<.59)G(-.38,.4,2.47)
 let d=Math.max(0,u-(cuts[16]-cuts[15])*.59)
 pieces.forEach((o,k)=>{o.visible=d>0;o.position.set(-.5+sin(k*66)*d*7,.83+cos(k)*d*9-6*d*d,2.41+d*(k%9));o.rotation.set(k+7*d,k-d*4,k)})
 beam.material.opacity=hit(.59,.043);C(1.36-2.7*q,1.02,9.88-3.51*pull+5*punch,-.32,1,0,-.17*pull+.23*punch+.12*bounce)
}else if(i==16){
 let b=S(.3,.83)
 A(dad,-2.19,0,0,1.13,0,.12,.91,.52);A(mom,2.51-1.18*b,.47*b,0,-1.23,0,.14,.77,.58)
 dad.g.rotation.z=.42*b;mom.g.rotation.z=.38*b
 hands(dad,-.09,-.25);hands(mom,-.09,-.25)
 C(1.45-3*q,2.2,11+4*q,0,.63,0,.16-.38*q)
}else if(i==17){
 let f=S(.04,.42),v=hit(.51,.108)
 A(dad,0,-1.33*f,0,0,.11,-.45,.96,.82);dad.g.rotation.x=-.64*f
 for(let [k,a] of [mia,leo].entries()){let d=k?1:-1;A(a,d*1.58,6-5.56*f+.72*v,1.51,-d*.42,0,.41,.68,.65);a.g.rotation.z=-d*(.74-.3*f);hands(a,.86-f,.54)}
 C(-1+q,4.4,15-3*q,0,3.4-3*f,0,.15*v)
}else if(i==18||i==19){
 A(mia,0,0,0,-.16,.19,.39-.62*q,.89,i==19&&p>.63?.46:.075,q)
 reach(mia,1,-.81,-.44,1);if(i==19&&p>.7)smile(mia)
 C(1.11-1.97*q,1.38,i==18?9.2-2.68*q:6.5-.84*q,0,1.35)
}else if(i==21){
 let on=p<.72;bulb.visible=bloom.visible=on;keyLight.intensity=on?85:0
 A(leo,0,1.26*hit(.72,.13),-1,2.97,0,-.58);reach(leo,1,.08,-1+2.7*S(.16,.68),.53)
 C(-1+2*q,1.12+4*q,12-4*q,0,1.54+3.54*q,-3)
}else{
 let f=i==20?S(.03,.42):1,lift=i==20?S(.39,.73):0
 A(dad,0,0,0,0,.31*wave,.36,.36,.16,.77);smile(dad);hands(dad,-.24,.17)
 for(let [k,a] of [mia,leo].entries()){let d=k?1:-1;A(a,d*(2.54-1.14*f),lift*.79,3.4-1.89*f,-d*2.58,0,-.11,.16,.12);hands(a,0,-.24);a.legs[k].rotation.x=-.83*lift}
 if(i==22){A(mom,-2.97,0,-.29,.69,.29,.12,.12,.15);smile(mom);reach(mom,1,.18,-.11,1)}
 C(5.6-10*q,5.8,i==20?16+3*q:20+5*q,i==20?0:-.66,.42)
}
for(let a of cast){a.shade.visible=a.g.visible&&i!=17;a.shade.scale.y=.012;a.shade.position.set(a.g.position.x,-2.98,a.g.position.z)}
dust.forEach((o,k)=>{o.position.y=-3+(k*.91+t*.48)%10;o.material.opacity=.41+.37*sin(t*2+k)})
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.94)}
