let u=t-cuts[i],B=i<4||i>=8&&i<=11
scene(!B);street.visible=false;beach.visible=B
let F=i==11||i==12||i==15?Math.max(0,1-Math.min(Math.abs(u-.3),Math.abs(u-.77))*6):0
let sh=smooth((u-.85)*1.2)
glass.visible=i>=4&&i<=7||i==3||i==12&&u<1
glass.position.set(0,i==5||i==6?-1.7:.58,i==3?-1:1.67);glass.rotation.x=i==3?-PI/2:0
if(i==3)glass.position.y=-3.14
tide.uniforms.tick.value=t;water.position.z=i==0?-34:i==1?-34-16*q:-80
water.position.y=.06*sin(t*5);sun.position.y=i==0?8-13*smooth((p-.54)*2.2):-5
let A=(a,x,z,yaw,l=0,h=0,w=.65,m=.28,c=0)=>play(a,x,0,z,yaw,l,h,.07*wave,w,m,c)
let C=(...args)=>shot(cam,...args)
let H=(x,y,z,k=1)=>{heart.visible=true;heart.position.set(x,y,z);heart.scale.setScalar(k*(1+.13*F));heart.rotation.y=.23*wave;shine.material.opacity=.52+F}
if(i<2){
 A(mia,-1.56,1,2.87,.25,-.44+.79*q);A(leo,1.4,0,-2.8,-.18,-.49+.82*q)
 reach(leo,1,.07,.69-q,1)
 if(!i)C(1.6-2*p,1.2+2*q,15-3*q,0,1.3-2*q,-6)
 else {mia.g.visible=leo.g.visible=false;C(-3+5*p,9-6*q,3-5*p,0,-3,-8,-.11+.11*q)}
}else if(i<4){
 let b=sin(t*13),run=i==2?1:0
 A(leo,0,0,i==2?.25:-.5,.24-.48*q,.41*q,.89,.44)
 leo.g.position.y+=run*Math.abs(b)*.25;leo.g.rotation.x=.18*run
 leo.legs.forEach((l,k)=>{l.rotation.x=run*b*(k?1:-1);reach(leo,k,k?.29:-.29,-.77,(k?-1:1)*b*run+.25)})
 if(i==2){beach.position.z=13*(1-p);C(-3+4*q,-1.99+3*q,10-3*p,0,.3,0,-.09+.13*p)}
 else {beach.position.z=0;leo.g.position.z=-3.8;C(3-3*q,10-7*q,4,0,-2.5,-1,.22-.22*q)}
}else if(i<8||i==12){
 if(i==5||i==6){
 let f=i==5?q:1-q
 A(twin,0,0,0,0,.06,.9,.12,q);A(mia,0,3.34,PI,0,.06)
 reach(twin,1,.03,-1+1.6*f,1);reach(mia,0,-.03,-1+1.6*f,1)
 C(8.4-1.3*p,1.78,4.3-1.1*p,0,.91,1.67,.06*wave)
 }else{
 A(dad,0,0,0,.24*wave,-.04,.95,.44+.39*wave,.64)
 for(let k of [0,1])reach(dad,k,k?.13:-.13,-.27+(i==7?.65*sin(t*11):F),1)
 if(i==4)C(1,2,13-4*q,0,.55)
 else C(.55*wave,1.18,7+3*sh,0,1,0,.036*wave)
 }
}else if(i<12){
 let lift=i==8?q:i==11?1.3+q:1
 A(leo,0,0,.09,-.57*(i==9||i==10?q:0),.38-.54*lift,.75,i==10?.37+.28*sin(t*14):.13,.64)
 reach(leo,0,-.05,lift-.92,1)
 H(-1.17*lift/Math.max(1,lift),.34+(lift-1)*1.14,1+lift*.91,.82)
 if(i==9||i==10){A(mia,-3.26,.16,1,.32,.14,.97,i==9?.5+.32*wave:.14,q);reach(mia,1,.17,-1+q,1)}
 if(i==9)C(-3+.9*p,1.21,10,-1.69,1)
 else if(i==10)C(-2.35+p,1.32,6.4-p,-.47,1.2)
 else C(1-2*q,i==11?-1.5:1.7,10-1.52*p,-.68,.69+lift*.29)
}else{
 let h=i==13?q:1
 A(dad,0,0,0,.16*wave,.26,.36,.11,.82)
 for(let [k,a] of [mia,leo].entries()){
 let j=k?1:-1
 A(a,j*(2.63-1.23*h),4-2.35*h,-j*2.53,0,-.25,.28,.1)
 reach(dad,k,j*(1-h),-.39,1);reach(a,1-k,-j*.5,.1,1)
 }
 if(i==14){mia.g.visible=dad.g.visible=false;A(mom,-1.68,0,.5,.11,.23,.3,.15,.86);leo.g.rotation.y=-1.17;H(1-2.38*q,.34+.47*sin(PI*p),1.15);C(.92-p,1.44,14-1.7*p,-.41,.65)}
 else if(i==15){mia.g.visible=leo.g.visible=false;reach(dad,1,.2,.74+F,1);H(1.37,2.7,1,.54);C(1.6-1.6*q,1.28,9.7-p,.46,1.31)}
 else {if(i==16){A(mom,-2.84,-.18,.69,.32,.19,.16,.09);reach(mom,1,0,0,1)}
 C(2.2-4*p,3+q,16-5*h+(i==16?6+6*q:0),i==16?-.65:0,.81)}
}
shadows.forEach(([a,o])=>{o.visible=B&&a.g.visible;o.position.set(a.g.position.x,-3.19,a.g.position.z)})
let D=i==12?Math.max(0,u-.95):0
shards.forEach((o,k)=>{o.visible=D>0;o.position.set(sin(k*32)*D*6,1+cos(k)*D*7-4*D*D,1.7+D*(k%8));o.rotation.set(k+D*6,k,k-D*4)})
flash.position.set(0,1,3);flash.material.opacity=i==12?Math.max(0,1-Math.abs(u-1)*3):.4*F
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.945)}


