let S=(a,b)=>smooth((p-a)/(b-a)),B=(a,w=.095)=>Math.exp(-(((p-a)/w)**2)),u=t-cuts[i]
let air=i>=24&&i<=52&&i!=37||i==21,clock=[21,24,25,38,39,40,41,42,43].includes(i)
square.visible=!air;high.visible=air;tower.visible=clock;rails.visible=air&&!clock&&i<45
scanner.visible=[0,1,4,9,10,11,12,13,14,15,37,58,59,60,61].includes(i)
crowd.visible=!air&&i<58;cape.visible=donut.visible=badge.visible=false
cake.visible=i>=53&&i<=56;cracks.visible=i==19||i==20;cracks.scale.setScalar(i==19?S(.31,.39):1)
s.background.set(air?0x74c1f4:0xffdfa4);s.fog.color.set(air?0xb0d4fb:0xffe4bf)
sun.position.set(6,11,6);sun.intensity=air?1.52:2.25
for(let a of cast){a.g.visible=false;a.smile.visible=false;a.jaw.visible=true;a.pow.visible=a.spark.visible=true;a.legs.forEach(o=>o.rotation.x=0)}
frosting.forEach(o=>o.visible=i>=53&&i<=56)
let A=(a,x=0,y=0,z=0,r=0,l=0,n=0,w=.1,m=.21,c=0)=>{
 play(a,x,y,z,r,l,n,.067*sin(t*4+x),w,m,c)
 a.g.rotation.x+=.05*sin(t*3);a.g.rotation.z+=.04*wave
}
let smile=a=>{a.jaw.visible=false;a.smile.visible=true}
let arms=(a,y,x=.2,z=.65)=>{for(let k of [0,1])reach(a,k,k?x:-x,y,z)}
let C=(x,y,z,X=0,Y=.7,Z=0,h=0)=>shot(cam,x,y,z,X,Y,Z,h)
let close=(a,z=6)=>C(a.g.position.x+1.34-2.5*q,a.g.position.y+1.25,a.g.position.z+z-.62*q,a.g.position.x,a.g.position.y+1.43,a.g.position.z)
let clothAt=(x,y,z,rot,len=1,w=1)=>{
 cape.visible=true;cape.position.set(x,y,z);cape.rotation.set(0,0,rot);cape.scale.set(w,len,1)
 cloth.forEach((o,k)=>{o.position.z=.28*sin(t*7-k*.63)*k/12;o.rotation.x=.39*cos(t*7-k*.63)*k/12})}
let D=(x,y,z,e=0,rot=0)=>{donut.visible=true;donut.position.set(x,y,z);donut.rotation.set(rot,0,.19*wave);crumb.forEach((o,k)=>o.visible=k>=e)}
let panel=i==1?(p<.51?1:2):i==4?1:i==12?3:i>=13&&i<16?2:i==37||i==60?5:i==61?4:0
readout.forEach((o,k)=>o.visible=k==panel)
laser.visible=i==10||i==12||i==37||i==60;laser.position.y=2.95-5.54*(i==12?(t*3)%1:q)
glowScan.intensity=i==12?Math.max(0,62*wave):11;glowScan.color.set(i==12||i==13?red:cyan)
bell.rotation.z=.68*sin(t*11);hand.rotation.z=i<38?-.08:i==38?-.08-.74*q:-.82
let rising=i==2?S(.04,.68):i==22?q:i==23?1:i==57?1-q:0
crowdList.forEach((a,k)=>{
 let j=k%11;a.position.y=-.71+.12*sin(t*5+k)+rising*(4+k%6*1.2)
 a.rotation.z=.08*sin(t*3+k)+rising*.56*sin(t*2+k)
 a.limbs.forEach((o,n)=>o.rotation.z=(n?1:-1)*(.21+rising*1.96+.17*sin(t*6+k)+(i==14&&k==5?1.4:0)))})
flakes.forEach((o,k)=>{
 let v=i==53?Math.max(0,(p-.26)*2.5):i==19?Math.max(0,p-.3):p
 o.visible=[0,1,19,53,61].includes(i)&&v>0
 if(i==19||i==53){o.position.set(sin(k*13)*v*6,(i==19?-3:0)+v*(4+k%8)-6*v*v,cos(k)*v*5);o.scale.setScalar(i==53?1.29:.66)}
 else{o.position.set(7*sin(k*53),7-((k*3.22+t*3)%11),-3+5*cos(k));o.scale.setScalar(.76)}
 o.rotation.set(t*5,k,k+t*3)})
flare.material.opacity=i==53?B(.25,.048):i==12?.6*B(.77):i==52?B(.66,.06):0
if(i==0||i==9||i==10||i==11||i==15||i==35||i==36||i==58){
 A(girl,0,.1,0,.16,-.38+.73*q,.17-.41*q,i==15?.91:.28,.24+.36*B(.6))
 if(i==0){smile(girl);arms(girl,-.94+1.55*S(.25,.63),.63);C(5-8*q,4-3*p,19-7*q,0,1.63)}
 else if(i==10){girl.g.position.z=2-2*q;girl.legs.forEach((o,k)=>o.rotation.x=(k?1:-1)*.48*sin(t*9));C(-1+2*q,1,14-4*q)}
 else if(i==11){arms(girl,.25,-.79);girl.eyes.forEach(o=>o.scale.y=.085);girl.jaw.scale.y=.2+.56*Math.abs(sin(t*16));girl.g.rotation.x=.23*wave;close(girl)}
 else if(i==15){let v=B(.36)+B(.72);girl.g.position.y=v*.63;arms(girl,-.9+1.77*v,.48);C(2-3*q,1,13-4*q)}
 else{if(i==36){smile(girl);reach(girl,1,-.4,.13,1);girl.g.rotation.z=-.17}if(i==58)C(4-7*q,3,18-5*p,0,1.48);else close(girl,7)}
}else if(i==1||i==4||i==5){
 let a=i==1&&p>.51?girl:kit,h=a==kit?1+1.03*sin(PI*p):0
 A(a,0,h,1,-.23,.41,.18,a==kit?.08:.95,.3)
 if(a==kit){smile(a);arms(a,.37,.91);a.legs[0].rotation.x=-.92;clothAt(0,h+.75,.34,-.44)}
 if(i==5){a.g.rotation.z=.84*sin(t*3);a.g.position.x=1.35*wave;C(-2+4*q,-1,12-4*q,0,2)}
 else C(1.6-3*p,1.71,15-2*p,0,2.12)
}else if(i==2||i==3||i==22||i==23||i==57){
 A(girl,0,0,0,.23,-.46,-.63,.94,.69)
 arms(girl,-.46,.76)
 if(i==23||i==57){A(ma,2.64,3+wave-rising*-1-3*(i==57?q:0),0,-.54,-.31,.42,.94,.72);arms(ma,.72,1);ma.g.rotation.z=.72*wave;reach(girl,1,.62,1,.11);C(3,1,17,1.31,2.35)}
 else if(i==3){C(4-6*q,2,7,0,1.31,0,PI*2*q)}
 else{C(4-7*q,1+10*q,17+6*q,0,2.56,0,.14-.28*q);if(i==2&&p>.65)C(1+wave,12-4*q,3,0,.21,0,-.21+.21*p)}
}else if(i>=6&&i<=8){
 let f=i==6?q:i==7?1:1-q
 A(girl,-1.53,0,0,.45,.31,-.32,.87,.56)
 A(kit,1.63,1.5,-.28,-.5,-.21,.26,.12,.44);smile(kit)
 reach(kit,0,-.27,-.71+.81*f,1);reach(girl,1,.35,.13,1)
 D(i==8?1.01-2.53*S(.03,.55):-.66+1.69*f,i==8?2.84+.8*sin(S(.05,.58)*PI):.77+1.98*f,1.39-(i==8?1.13*q:0),i==6?0:i==7&&p<.44?0:6,i==8?1.51*S(.1,.57):0)
 if(i==7)C(2.34,3.27,7.62-.84*B(.51),1.21,2.89,1)
 else if(i==8)C(.5-2*q,3.52,11-2*q,-1.22,2)
 else C(-1+q,1,12-.75*q,0,1.5)
}else if(i==12||i==13||i==37||i==60||i==61){
 A(girl,0,0,0,0,.17,-.38,.84,.35);if(i==61)smile(girl)
 if(i==37){reach(girl,1,.41,1,.21);readout[5].visible=p>.43;readout[0].visible=p<=.43}
 C(.4*wave,3.89,16-4*S(.13,.42),0,i==37?2.34:3.32,-.72,i==12?.046*sin(45*t):0)
}else if(i==14){
 let a=crowdList[5];scanner.visible=false;a.limbs.forEach((o,k)=>o.rotation.set(-1.44,0,(k?1:-1)*(-.72-.21*sin(18*t))))
 C(.4*wave,.75,3.21-2*q,0,.4,-5.5)
}else if(i>=16&&i<=20||i==59||i==62||i==64){
 let v=i==16?1.63*(1-q):i==18?.71+.28*wave:i==19?1.36*(1-S(0,.33)):0
 A(girl,-1.85,0,0,.76,.21,-.19,.72,.23)
 A(kit,1.89,v,0,-.74,-.25,.14,.32,.3+.24*wave)
 if(i<18||i==62)smile(kit)
 reach(kit,0,-.27,-.44,1);reach(girl,1,.35,-.28,1)
 if(i==16||i==17)clothAt(.28-q*.46,.81+v,1.14,-.06)
 if(i==18){girl.g.rotation.x=.46*q;arms(girl,-.71+q*1.15,-.15);kit.g.rotation.z=-.62*q}
 if(i==19){cracks.position.x=1.85;C(1.91,-1.83,7.3-2.36*q,1.9,-2.24,0,.08*B(.37))}
 else if(i==59){badge.visible=true;badge.position.set(.55,.82,1.48);C(.83,1.28,13-3*q,0,1.54)}
 else if(i==64){kit.h.rotation.y=.71*q;girl.h.rotation.y=-.79*q;for(let a of [kit,girl]){a.jaw.scale.y=1;a.g.position.y=.47*B(.32);arms(a,-.23,.64)}C(0,1.4,16-3*q,0,1.1)}
 else if(i==17||i==62)close(kit,7)
 else if(i==20)close(girl)
 else C(1-2*p,1.5,15-3*q)
}else if(i==21){
 C(2-4*q,6.33,10-4*q,0,7.84,-1.8,.08*wave)
}
else if([24,25,38,40,43].includes(i)){
 let d=i==43?S(.31,.95)*7:0
 let x=3.61*cos(hand.rotation.z),y=1+3.61*sin(hand.rotation.z)
 A(kit,x,y-1.98-d,-.57,-.14,-.33,.43,.92,.44+.43*Math.abs(sin(13*t)),.38)
 arms(kit,1,-.68,-.61);kit.g.rotation.z=.19*wave;kit.legs[1].rotation.x=.7*wave
 if(i==25||i==38)C(4-5*q,y+1.3,17-5*q,x-.94,y-1,0,-.15+.22*q)
 else if(i==43)C(x+1,1,11,x,y-1-d*.83)
 else close(kit,7.1)
}else if(i==26||i==27||i==39||i==41||i==42||i==32){
 A(girl,0,0,0,i==27?2.91:.21,-.26,i==26?.41:-.45,.81,.38+.31*wave,i==42?q:.04)
 if(i==26){clothAt(.41,.44,1.28,.28);arms(girl,-.31,-.61);C(-.81+q,1.35,8.73-p)}
 else if(i==27){
 rails.position.y=-4*p
 for(let k of [0,1]){let j=k?1:-1;reach(girl,k,.13,.43+j*sin(t*9),1);girl.legs[k].rotation.x=.51+j*.51*sin(t*9)}
 clothAt(0,-.38,.68,-.29,.85);C(3-5*p,-1.34,11-2*q)}
 else{if(i==42)reach(girl,1,-.21,.78,1);if(i==32)girl.h.rotation.x=.5-.84*q;close(girl,i==41?8.47:6.42)}
}else if(i>=28&&i<=34){
 let y=i==28?-2+4*q:i==30?2-4*q:i==31?-2+4*q:2
 A(girl,-1.64,0,0,.67,.31,-.25,.74,.49)
 A(boy,1.52,y,0,-.38,-.26,.32,.96,.68)
 boy.g.rotation.z=-.39+.26*wave;arms(boy,.47,.75)
 reach(girl,1,.11,y*.39-.54,1)
 if(i==33||i==34){boy.pow.visible=boy.spark.visible=girl.pow.visible=girl.spark.visible=i==33&&p<.43;reach(boy,1,-.81,-.44,1);reach(girl,1,-.21,.34,1)}
 if(i==33||i==34){boy.g.rotation.y=-.15;boy.g.position.set(.66,1.26,0);girl.g.position.set(-2.15,0,0);girl.g.rotation.y=.26;reach(boy,1,-.23,-.86,.35);reach(girl,1,0,-.33,.72);C(1.11-1.43*q,1.1,i==34?6.51:11.24-1.21*q,i==34?-.31:.87,.78)}
 else C(1-2*p,1,14-2*q,0,y*.56)
}else if(i>=44&&i<=52){
 let a=i==44?4-7*q:i==45?-3+4*q:i==50?1.3+3*q:i>50?.25:1.27
 let lift=i==50?3*q:0,d=i>=51?1.66:i>=45?3.14:2.23
 A(girl,-d,lift,0,.79,.28,-.26,.89,.47)
 A(kit,d,a,0,-.91,-.21,.34,.92,.52)
 reach(girl,1,.07,.13+a*.24,1);reach(kit,0,-.04,-.44,1)
 girl.g.rotation.z=.22+.11*wave;kit.g.rotation.z=-.25+.18*wave
 girl.legs[0].rotation.x=-.76;kit.legs[1].rotation.x=-.63
 if(i>=45&&i<=50)clothAt(-.88,.83+lift,1.33,1.69+.14*wave,i==45?q*.74:.72,.42)
 if(i==47||i==48)C(-.33,1.76,7.89-1.34*q,0,1,1)
 else if(i==49)close(kit)
 else if(i==52){kit.g.position.x=1.51;kit.h.rotation.x=.07;reach(girl,1,.06,.48,1);girl.g.position.x=-1.92+.86*q;kit.pow.visible=kit.spark.visible=p<.66;C(1.48-2.49*p,1.75,9-1.95*q,0,1.34,0,.13*B(.65))}
 else C(3.2-5*q,2+lift,20-2*q,0,(a+lift)/2,0,.26-.52*q)
}else if(i>=53&&i<=56){
 let y=i==53?7-7*S(0,.28)+1.41*B(.39):.16
 A(girl,-1.61,y,0,.58,.27,.11,.45,.32,i==56?.73:0)
 A(kit,1.61,y,0,-.42,-.24,.14,.26,.15)
 if(i>=54)smile(kit)
 if(i==53){arms(girl,.71,.76);arms(kit,.67,.54);C(-3+6*q,6,18-4*q,0,1.76)}
 else if(i==54)close(kit,7)
 else{reach(kit,0,-.22,-.11,1);D(.29-.78*q,.61+.24*q,1.78,12);if(i==56)smile(girl)
 C(.89-1.34*q,1.53,i==55?6.3:13.6,0,i==55?.6:1.28,1)}
}else if(i==63){
 A(ma,0,0,0,.26,-.32,-.19,.11,.39+.34*sin(t*13));reach(ma,1,-.29,.5,1);C(-2+3*q,1,17-11*q,0,1.37)}
icing.visible=i>=53&&i<=56
bridge.visible=false;sign.visible=false;sign.position.set(0,.04,2.32)
if(i==4){scanner.visible=false;C(3-6*q,.22,13,0,1.83)}
if(i==9||i==11||i==15)scanner.visible=false
if(i==11)arms(girl,-.33,-.72)
if(i==1&&p<.51){kit.g.position.y=.12+.51*p;kit.g.position.z=0;C(1,1.1,15,0,2.21)}
if(i==19)C(1.28,1.6,6.1-2*p,1.8,-2.79)
if(i==24||i==40){kit.h.rotation.y=.22;C(kit.g.position.x-.5,kit.g.position.y+1.42,6.21,kit.g.position.x,kit.g.position.y+1.31)}
if(i==27){rails.position.y=-p*5;girl.g.position.z=-.58}else rails.position.y=0
if(i==49||i==54||i==62){kit.h.rotation.y=.42;close(kit,7)}
if(i==55)C(0,1.54,8.6-p,0,.96,1.11)
if(i==63)C(3-4*q,2,19-12*q,0,.97)
if(i==56)reach(kit,0,-.56,-.35,1)
if(i>=45&&i<=50){
 let pos=(a,k)=>a.arms[k].localToWorld(new V(0,-1.73,0))
 let a=pos(girl,1),b=pos(kit,0),v=b.sub(a)
 cape.position.copy(a);cape.quaternion.setFromUnitVectors(new V(0,-1,0),v.clone().normalize())
 cape.scale.set(.49,v.length()/2.76*(i==45?S(0,.75):1),.45)
 if(i==47||i==48)C(.87-q,2.74,10.8-1.04*p,0,1.05,1.21)
}
if(i==52){girl.g.position.x=-2.01+.97*S(.18,.65);kit.g.rotation.y=-.97;kit.h.rotation.y=-.28;reach(girl,1,-.32,.37,1);C(.8-1.81*q,1.51,8.29-2*q,.34,1.42)}
if(i==57){ma.g.position.y=3.31-3.31*q;ma.g.rotation.z=.44*(1-q);reach(ma,0,-.36,-.31,1)}
if(i==59){scanner.visible=false;kit.g.rotation.y=-.44;badge.position.set(.38,.8,1.6)}
if(i==61)C(.47*wave,4,15-4*q,0,3.66)
wind.visible=air;wind.children.forEach((o,k)=>o.position.y=((k*11+t*(i>=43?3:.43))%20)-9)
streaks.forEach((o,k)=>{o.visible=[27,30,31,43,44,50,51,52].includes(i);o.position.y=((t*(i==27?-12:16)+k*7.34)%24+24)%24-12})
if(i==29||i==30||i==33){
 let d=i==30?S(.12,.68):0
 reach(girl,1,.14,.34-d*1.43,1)
 let spot=girl.arms[1].localToWorld(new V(0,-1.69,0))
 let ankle=boy.legs[0].localToWorld(new V(0,-1.69,0))
 boy.g.position.add(spot.sub(ankle))
 if(i==33){boy.g.rotation.z=-.1;reach(boy,1,-.71,-.94,.25)}
 C(2-3*p,2,14-3*q,0,1.44-d)
}
if(i==31){boy.g.position.y=-.48+4*q;C(-1+q,2,14,0,1.17)}
if(i==34){girl.g.position.x=-1.62;C(.86-q,.77,6.61,-.28,.49)}
for(let {a,g,b,l} of badgeFX){
 g.visible=a.g.visible&&[19,28,29,30,31,32,33,34,35,36,52].includes(i)
 a.pow.visible=a.spark.visible=false
 if(g.visible){
 let pt=a.arms[1].localToWorld(new V(0,-1.21,0));g.position.copy(pt).add(cam.position.clone().sub(pt).normalize().multiplyScalar(.68));g.quaternion.copy(cam.quaternion)
 b.visible=l.visible=!(i==19&&p>.3||i==30||i==33&&a==boy&&p>.45||i==34&&(a==boy||p>.35)||i==36||i==52&&p>.61)
 }
}
beamLight.intensity=i==12||i==13?48+22*wave:i==21?84:0
if(air){s.background.set(0x4898da);s.fog.color.set(0xb4c9ef)}
if(i>=38&&i<=52){sun.intensity=1.11;beamLight.position.set(-4,3,-2);beamLight.intensity=112}else beamLight.position.set(0,3,3)
if(i==44||i==50||i==53)cam.rotateZ(.062*B(.34)*sin(57*t))
if(i==52){for(let j of badgeFX)j.g.visible=false;kit.g.rotation.z=0;girl.g.rotation.z=0;kit.h.rotation.x=0;reach(girl,1,-.36,.33,1)}
if(i==2&&p>.64)C(-2+3*q,10,6,0,.51,0,.26)
if(i==16||i==18)C(2-4*q,1.98,15-1.94*q,0,.72)
if(i==17||i==62){kit.g.rotation.y=-.37;kit.h.rotation.y=.12}
if(i==8)reach(kit,0,.02,-.75,1)
if(i==28||i==31||i==44||i==51){cam.position.y+=4.7;cam.lookAt(0,.1,0);cam.rotateZ(.24-.51*q)}
if(i==41){girl.h.rotation.y=.28-.6*q;reach(girl,0,-.18,.19,1)}
if(i==45||i==46||i==50){let lift=i==50?3*q:0;C(3-5*q,3.4+lift,20,0,1+lift,0,.22-.44*q)}
if(i==57){C(3-5*q,4.5,19,0,1.64)}
if(i==63){ma.h.rotation.y=-.37;ma.g.rotation.x=.23*S(.49,.8)}
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.934)}
