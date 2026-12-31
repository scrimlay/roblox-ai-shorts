function pinHand(a,k,target,key){
 aim(a,k,target)
 a.g.position.add(target.clone().sub(tip(a,k)))
 checkGrip(key,tip(a,k),target)
}
if(crowd.visible)for(let {rig:a,g,k,dir:d,x,z,seed:r,prop} of ensemble){
 let phase=t*(1.67+1.44*r)+k*2.3,role=k%6,chat=role==1||role==2,evt=[2,22,23,57].includes(i)
 let h=i==2||i==22?S(.027+.31*r,.58+.35*r):i==23?1:i==57?1-S(.03+.23*r,.52+.43*r):0
 let start=.05+.26*r,anticipate=evt&&i!=57&&i!=23?B(start,.074):0,land=i==57?B(.52+.43*r,.079):0
 let react=evt?h:i==14?S(.09+.3*r,.46+.34*r):i==19?S(.3+.18*r,.54+.17*r):i==53?S(.23+.17*r,.42+.17*r):0
 let beat=sin(phase),jump=(i==53||i==0||i==61)&&role%2?B(.46+r*.33,.108):0
 g.position.set(x+.085*beat+h*.62*sin(phase*.66),-.027+h*(3.47+5.8*r+.42*beat)+.76*jump,z)
 g.rotation.set(.05*beat+.31*anticipate+.34*land+h*(.32*sin(phase)+.18),d*Math.min(.86,Math.abs(x)*.083)+h*.42*beat,.038*cos(phase)+h*(k%2?1:-1)*(.29+r*.46+.19*beat))
 if(!evt&&chat&&i<12)g.rotation.y+=role==1?.45:-.53
 a.h.rotation.set(-.16+.1*beat+h*.71+.23*react,.19*sin(phase*.74)+d*.18,.12*cos(phase*.9))
 let cheering=role==0||role==3,clap=(i==14&&k==5)||(i==53&&role==2&&react>.2)
 for(let n of [0,1]){
 let j=n?1:-1,f=sin(phase*1.91+n)
 let y=-1,z1=.12+.12*f,w=.12
 if(cheering&&n==k%2){y=.57+.28*beat;w=.49+.21*f;z1=.38}
 if(role==4&&n==1){w=.46;y=-.13;z1=.63}
 if(chat&&n==1&&i<12){y=-.71+.51*f;z1=.8}
 if(react>.1&&!evt){y+=react*(role==5?1.64:.74);z1+=.54*react}
 reach(a,n,j*(w+h*.58),y*(1-h)+h*(.48+.73*f),z1+.24*h)
 if(clap)reach(a,n,j*(-.94+.77*Math.abs(sin(t*(8+r)+k))),.13,1)
 a.legs[n].rotation.set(h*(j*.57+.4*f)+jump*j*.42-g.rotation.x*(1-h),0,-g.rotation.z*(1-h)+h*j*.23)
 }
 if(clap)a.h.rotation.x=.11*sin(14*t)
 let state=h>.18?(r<.29?'laughing':r<.7?'surprised':'scared'):clap?'laughing':i==13||i==19?'surprised':k%3?'happy':'neutral'
 a.mask.material.map=expression(state,chat&&cos(phase*3)>.55?1:0,cos(phase*1.24)>.993,d)
 prop.position.copy(a.arms[1].localToWorld(new V(0,-1.48,0)));g.worldToLocal(prop.position)
 prop.rotation.z=.19*sin(phase*.64)-g.rotation.z;prop.visible=!evt&&i!=14
 if(i==14&&k==5)g.position.set(0,0,-7.7)
}
if(i==2||i==22){
 let alt=i==2&&p>.67
 if(!alt)C(1.91-3*q,-2.41+2*q,15+6*q,0,1.12+3*q,-1,.081-.16*q)
 if(i==22&&p>.62){
 let a=ensemble[5].g.position
 C(-2.7+2*q,a.y-.2,6.3,a.x,a.y+.26,a.z,.2-.39*q)
 }
}
if(i==9||i==10){
 let run=i==9,v=p*(run?2:1),ph=2*PI*v,stance=run?.35:.5
 let fly=run?Math.max(0,sin(PI*cl(((v%.5)-stance)/(.5-stance)))):0
 let rise=.065*(1+cos(ph*2))+.26*fly
 girl.g.position.y+=rise
 girl.g.rotation.y=.14*sin(ph);girl.g.rotation.z=.052*cos(ph)
 girl.h.rotation.y=-girl.g.rotation.y*.88;girl.h.rotation.z=-girl.g.rotation.z
 girl.hair.rotation.x=.081*cos(ph*2-.62)
 for(let l of girl.legs)l.position.y-=rise-.26*fly
}
if(i==27){
 let v=4*p,n=Math.floor(v),u=v-n,travel=n+smooth(u)
 girl.g.rotation.set(.08,PI,.08*sin(PI*v))
 girl.g.position.set(.14*cos(PI*v),.08*sin(2*PI*v),-.47)
 rails.position.y=-1.48*travel
 for(let k of [0,1]){
 let j=k?1:-1,moving=(n+k)%2==0
 let target=new V(-1.4*j,1.48*(moving?2*smooth(u)-smooth(u):1-smooth(u)), -1.83+(moving?.49*sin(PI*u):0))
 aim(girl,k,target)
 if(!moving)pinHand(girl,k,target,'ladder')
 girl.legs[k].rotation.x=-.28-(moving?.82*sin(PI*u):0)
 }
 clothAt(girl.g.position.x,-.48,.93,.18*sin(v*PI),.87)
 C(5.7-4*q,-2.1+2*q,11.7,0,.34,0,-.11+.13*q)
}
if(i>=28&&i<=34){
 let shoulder=girl.arms[0].localToWorld(new V())
 rails.position.x=shoulder.x+1.4
 rails.position.z=shoulder.z-1.48
 let grip=new V(shoulder.x,shoulder.y+.7,rails.position.z)
 rails.position.y=grip.y-1.48
 aim(girl,0,grip)
 if(i==29||i==30){
 let catchPt=tip(girl,1),ankle=boy.legs[0].localToWorld(new V(0,-1.64,0))
 catchPt.x+=.64;boy.g.position.add(catchPt.clone().sub(ankle))
 checkGrip('ankle',boy.legs[0].localToWorld(new V(0,-1.64,0)),catchPt)
 }
}else rails.position.z=-1.83
if([24,25,38,40,43].includes(i)){
 kit.h.rotation.x=.08+.075*sin(t*5);kit.h.rotation.z*=.46;kit.h.rotation.y*=.56;let h=hand.localToWorld(new V(2.48,0,.8)),j=hand.localToWorld(new V(4.04,0,.8))
 if(i!=43||p<.25){
 pinHand(kit,1,j,'clock')
 aim(kit,0,h)
 }else{
 let u=cl((p-.25)/.75)
 kit.g.position.y+=7*S(.31,.95)-7*u*u
 kit.g.rotation.z+=.42*u
 }
}
if(i==16||i==17){
 let r=cape.position.clone()
 aim(girl,1,r.clone().add(new V(-.55,0,0)));aim(kit,0,r.clone().add(new V(.55,0,0)))
 let a=tip(girl,1),b=tip(kit,0)
 cape.position.lerpVectors(a,b,.5);cape.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)
 cape.scale.x=Math.max(.66,a.distanceTo(b)/1.94+.26)
}
if(i==18){
 let v=B(.407,.084)
 kit.g.position.x-=.26*v
 kit.h.rotation.x-=.42*B(.49,.082);kit.hair.rotation.x+=.13*B(.54)
 girl.g.rotation.y+=.14*B(.38)-.15*B(.56)
}
if(i==52&&p>.42){
 let nose=kit.h.localToWorld(new V(0,-.18,.756))
 let dest=nose.clone().add(new V(-.31,0,.12))
 let a=tip(girl,1)
 girl.g.position.addScaledVector(dest.clone().sub(a),S(.42,.67))
 if(p>.68)checkGrip('tap',tip(girl,1),dest)
}
if(i==57){
 let target=tip(girl,1);target.x+=.76
 pinHand(ma,0,target,'return')
}
if(i==64&&t>148.46){
 kit.g.rotation.z+=.17*B(.73);kit.h.rotation.x-=.19*B(.83)
 girl.h.rotation.z+=.16*S(.67,.86)
}
if(t>149.94)console.log(JSON.stringify({maxGap,samples}))


