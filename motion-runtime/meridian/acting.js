for(let [k,o] of sparkles.entries()){o.position.y=((k*3.62+t*.53)%12)-5;o.material.opacity=.45+.42*sin(t*2+k)}
for(let o of cloth){o.scale.set(1,1,1);o.rotation.y=0;o.rotation.z=0}
function tip(a,k,l=1.64){return a.arms[k].localToWorld(new V(0,-l,0))}
function aim(a,k,d){
 let o=a.arms[k];reach(a,k,...a.g.worldToLocal(d.clone()).sub(o.position).toArray())
}
function emotion(a,m,talk=0){a.mask.material.map=expression(m,talk,a.eyes[0].scale.y<.24)}
function sweep(a,start,end){
 let v=0;for(let k=0;k<start.length;k++)v+=start[k]*end[k];return v
}
let hit=(x,w=.08)=>B(x,w),ease=(a,b)=>S(a,b),speech=(energy[Math.floor(t*24)]||0)
for(let a of cast)if(a.g.visible){
 let j=a.id,turn=S(.11,.24)-.65*S(.65,.87)
 a.h.rotation.y+=.125*turn*(j%2?1:-1)
 a.h.rotation.z+=.084*B(.26)-.07*B(.77)
 a.hair.rotation.x+=.075*B(.32)-.065*B(.83)
 if(!air&&i!=9&&i!=10&&i!=15&&i!=64&&a.g.position.y<.16){
 let rot=a.g.rotation.clone();a.g.rotation.x*=.4;a.g.rotation.z*=.53
 a.g.position.y=-.036+Math.abs(a.g.rotation.z)*.55
 for(let l of a.legs){l.rotation.z-=a.g.rotation.z;l.rotation.x-=a.g.rotation.x}
 }
}
if(i==0){C(-3.8+4*q,-1.9+3*q,17.5-4*q,0,1.17,0,.045-.09*q)}
if(i==2||i==22||i==23){
 for(let [k,o] of crowdList.entries()){
 let a=o.rig,j=k%2?1:-1,ht=i==23?1:S(.05+k%5*.07,.69+k%5*.061)
 o.position.y=(4.7+k%6)*ht+.29*sin(t*3+k)*ht
 o.rotation.x=ht*(.45*sin(k*7+t)+.36)
 o.rotation.z=ht*j*(.85+.32*sin(t+k))
 a.legs[0].rotation.x=.91*ht*sin(t*4+k);a.legs[1].rotation.x=-.66*ht*cos(t*5+k)
 }
 if(i==22)C(-3+7*q,-2.6+.95*q,14+5*q,0,1+4*q,-2,-.16+.34*q)
 if(i==2&&p<.65)C(3.4-7*q,-2.2+2*q,14+4*q,0,1.25+4*q,-1,.14-.3*q)
}
if(i==4||i==5){
 let v=S(.16,.68),spin=i==5?S(.19,.66):0
 kit.g.rotation.y=-.34+.74*q+PI*2*spin
 kit.g.rotation.z=-.34*B(.21)+.48*B(.52)-.19*B(.81)
 kit.g.position.y+=.55*sin(PI*p)
 kit.legs[1].rotation.x=.68*B(.51);kit.legs[0].rotation.x=-.9+.69*q
 reach(kit,1,.47,.12+1.4*v,.16);reach(kit,0,-1,.46-.97*v,.23)
 clothAt(...kit.g.localToWorld(new V(0,.76,-.56)).toArray(),-.33+.25*wave)
 cape.rotation.y=kit.g.rotation.y;cape.rotation.x=.36+.21*sin(t*5)
}
if(i>=6&&i<=8){
 aim(kit,0,donut.position)
 if(i==6){girl.h.rotation.y+=.36*q;reach(girl,1,.18,1.2*q-.36,1);emotion(girl,p<.39?'happy':'surprised')}
 if(i==7){kit.h.rotation.x+=.38*B(.43);emotion(kit,p<.48?'happy':'smug',p>.21&&p<.46?3:0)}
 if(i==8){girl.h.rotation.x+=.53*B(.58);emotion(girl,p>.57?'angry':'surprised');girl.hair.rotation.x-=.09*B(.65)}
}
if(i==11){let v=B(.32)+B(.76);girl.h.rotation.x=.23-.38*v;girl.g.rotation.x=.12-.18*v;for(let k of [0,1])reach(girl,k,k?-1:1,.32*v,.98);C(-2+3*q,.83,8.9-2.2*q,0,1.39)}
if(i==13){if(p>.37){C(-.67+.67*q,1.62,6.5-q,0,1.58);scanner.visible=false;girl.h.rotation.x=-.4+.69*S(.4,.81);emotion(girl,'sad');girl.arms[0].rotation.z=-.11}}
if(i==16||i==17){
 let v=i==16?S(.32,.81):1
 kit.g.rotation.y=-.91;girl.g.rotation.y=.78
 cape.position.set(.73-.88*v,.17+.39*v+kit.g.position.y,1.31)
 aim(kit,0,cape.position);aim(girl,1,cape.position)
 if(i==17){emotion(kit,'happy',speech>.09?3:speech>.025?1:0);kit.h.rotation.z=-.11+.19*B(.42);C(-.96+1.53*q,1.38,7.4,1.62,1.35,0)}
}
if(i==18){
 let push=S(.25,.43),fling=S(.41,.88),load=B(.23,.14),jolt=B(.46,.07)
 girl.g.position.x=-1.98-.23*load+.47*push-.24*fling
 girl.g.rotation.set(0,1.26,.16*load-.21*push+.18*fling,'YXZ')
 kit.g.position.set(1.34+1.47*fling,.05+1.3*fling,0)
 kit.g.rotation.set(.25*fling,-1.29,-.63*fling,'YXZ')
 kit.legs[0].rotation.x=-.82*fling;kit.legs[1].rotation.x=.43*fling
 for(let k of [0,1]){
 reach(girl,k,k?-.51:.51,-.74-.5*load+1.02*push-.59*fling,1)
 reach(kit,k,k?.84:-.84,-.66+fling,.48-.8*fling)
 }
 emotion(girl,'angry');emotion(kit,p<.41?'happy':'surprised')
 C(1.32-3*q,-.36+jolt*.24,14-2*push+3*fling,0,.69+fling,0,-.07+.19*fling)
}
if(i==19){
 let v=cl(p/.33);kit.g.position.y=1.38*(1-v*v)-.03
 kit.g.rotation.set(.09*B(.39),-.42,.13*(1-v))
 for(let k of [0,1])kit.legs[k].rotation.x=(k?1:-1)*.38*(1-v)
 C(4.9-2*q,-1.91+5*S(.32,.71),7.7-1.1*q,1.86,-2.34,0,-.094*B(.37))
}
if([24,25,38,40,43].includes(i)){
 let d=i==43?S(.25,1)*7:0,x=3.61*cos(hand.rotation.z),y=1+3.61*sin(hand.rotation.z)
 let swing=.35*sin(t*3.7)+.18*sin(t*6.1)
 kit.g.rotation.set(.08,-.13,swing)
 kit.g.position.set(x+1.98*sin(swing),y-1.95*cos(swing)-d,-.98)
 for(let k of [0,1]){
 aim(kit,k,new V(x+(k?.7:-.7),y,-1.72))
 kit.legs[k].rotation.x=(k?1:-1)*.71*sin(t*6+k)
 if(d>.01)reach(kit,k,k?.92:-.92,.94,.2)
 }
 if(i==24||i==40){emotion(kit,'scared',speech>.08?3:1);C(x-2+q,kit.g.position.y+.45,6.2-1.2*q,x+.3*sin(t*3.7),kit.g.position.y+1.4,-.98)}
}
if(i==27){
 let ph=p*4,step=Math.floor(ph),w=ph-step
 rails.position.y=-1.48*(step+smooth(w));girl.g.rotation.y=PI;girl.g.position.z=-.58
 for(let k of [0,1]){
 let j=k?1:-1,active=(step+k)%2
 reach(girl,k,.06*j,.5+(active?1:-1)*(smooth(w)*2-1),1)
 girl.legs[k].rotation.x=-.35-(active?.65*sin(PI*w):0)
 }
 girl.g.rotation.z=.13*sin(PI*ph);girl.h.rotation.y=.43*cos(PI*ph)
 C(5-3*q,-3,11,0,.52,0,-.14)
}
if(i>=28&&i<=33&&i!=32){
 let drop=i==30?S(0,.88):i==31?1-S(.02,.66):0
 let catchUp=i==28?S(.05,.94):i==31?S(.12,.84):1
 girl.g.position.set(-2,0,0);girl.g.rotation.set(0,.38,0)
 reach(girl,1,.61,.31-1.65*drop,1)
 let pin=tip(girl,1),root=boy.g
 root.rotation.set(.04,-.29,-.42+.21*sin(t*4)+.46*drop)
 boy.legs[0].rotation.x=.09;boy.legs[1].rotation.x=-1.06+.44*wave
 root.position.set(0,0,0)
 let ankle=boy.legs[0].localToWorld(new V(0,-1.66,0))
 root.position.copy(pin).sub(ankle);root.position.x+=.58+(1-catchUp)*1.62;root.position.y-=4*(1-catchUp)
 if(i==31)root.position.y+=2*q
 girl.h.rotation.x=-.48+.86*drop;boy.h.rotation.x=.59
 if(i==29||i==33)C(pin.x-1.51+2*q,pin.y+1.1,7.8-q,pin.x,pin.y,pin.z,.12-.26*q)
 else C(-3+6*q,2.4,18,0,1.37-drop*2,0,.16-.3*q)
}
if(i>=44&&i<=52){
 let fly=i==50?S(.17,.89):i>50?1:0
 let rift=i==44?S(.12,.92):1,throwing=i==45?S(.21,.81):i<45?0:1
 let a=i==44?4-7*rift:i==45?-3+4*q:i>=51?.04:1+.23*wave
 let sep=i==44?3.41+.86*rift:i>50?1.84:4.27-.87*fly
 girl.g.position.set(-sep,0,0);kit.g.position.set(sep,a-.91*fly*(i==50?1:0),0)
 girl.g.rotation.set(.05,.53,.22+.17*wave-.37*fly)
 kit.g.rotation.set(-.1,-.55,-.27+.15*sin(4*t)-.13*fly)
 for(let k of [0,1]){
 let b=k?kit:girl,j=k?1:-1
 reach(b,k,j,.5*sin(t*5+k)-.22,-.37)
 b.legs[k].rotation.x=.65*cos(4*t+k)
 b.legs[1-k].rotation.x=-.82+.46*sin(5*t+k)
 b.h.rotation.x=j*a*.26+.09*sin(4*t);b.h.rotation.y=-j*.52
 }
 reach(girl,1,.8,.25*a,1);reach(kit,0,-.8,-.25*a,1)
 let l=tip(girl,1),h=tip(kit,0)
 if(i>=45&&i<=50){
 cape.position.set(0,0,0);cape.rotation.set(0,0,0);cape.scale.setScalar(1)
 let pt=f=>new V().lerpVectors(l,h,f*throwing).add(new V(-.25*sin(PI*f),-2.7*f*(1-throwing)+sin(PI*f)*(.63*sin(t*6)*(1-fly)-.41),.31*sin(PI*f)))

 cape.visible=false
 let geo=ribbon.geometry,pos=geo.attributes.position
 for(let k=0;k<pos.count;k++){
 let f=(k%41)/40,y=Math.floor(k/41)/10-.5,b=pt(f)
 pos.setXYZ(k,b.x+y*(1-throwing),b.y+y*throwing*(.62+.87*sin(PI*f))-.38*sin(PI*f),b.z+.14*sin(PI*f)*sin(y*13+t*6)+y*.29)
 }
 pos.needsUpdate=true;geo.computeVertexNormals()
 }
 C(2.6-4*q,1.6+a,28-2*q,0,a*.51,0,.2-.45*q)
 if(i==45)C(-2+3*q,1.7,29-1*q,0,a*.44,0,.22-.32*q)
 if(i==46||i==47)C(-1.7+3*q,1+a,14-1.6*q,0,(l.y+h.y)/2,1,.1-.21*q)
 if(i==48)C(-1.8,.86,7,-4.42,1.56)
 if(i==49){emotion(kit,p>.43?'smug':'scared');kit.h.rotation.x+=.27*B(.4);C(1.36,2+a,7-q,4.47,1.5+a)}
 if(i==50){C(-5+10*q,-4+7*q,29-8*q,0,1,0,-.36+.64*q)}
 if(i>=51){emotion(girl,'happy');emotion(kit,'happy');C(-3+5*q,-1+2*q,15-3*q,0,.6,0,.14-.25*q)}
 if(i==52){
 girl.g.rotation.set(0,.63,.04);kit.g.rotation.set(0,-.64,0)
 kit.h.rotation.set(.08,-.25,0)
 let nose=kit.h.localToWorld(new V(0,-.18,.74)),v=S(.17,.67)
 girl.g.position.x=-1.92+.68*v
 aim(girl,1,nose.clone().add(new V(0,-2*(1-v),.61*(1-v))))
 kit.h.rotation.x-=.31*B(.73)
 emotion(kit,p>.64?'surprised':'happy')
 C(.32+1.2*q,1.52,10-2.6*q,.52,1.35,0,.086*B(.71))
 }
}
if(i==53||i==54){
 for(let a of [girl,kit]){
 let j=a==kit?1:-1
 a.g.rotation.z+=j*(i==53?.44*B(.25):.18*(1-q))
 a.h.rotation.x+=i==53?.58*B(.34):.52-.68*S(.12,.54)
 }
 if(i==53)C(-3+5*q,2.41+.54*B(.31),19-4*q,0,2.4-1.82*q,0,.12*B(.3))
}
if(i==55||i==56){aim(kit,0,donut.position);if(i==56){aim(girl,1,donut.position);girl.h.rotation.x=.56-.63*q;emotion(girl,p<.51?'sad':'happy')}}
if(i==62){kit.h.rotation.y=-.41+.71*q;emotion(kit,'smug',speech>.08?3:speech>.02?1:0)}
if(i==63){C(2-4*q,-2.2,16-8*S(.25,.79),0,.76,0,.16-.23*q);ma.g.rotation.x=.32*B(.68)}
for(let [j,a] of cast.entries()){
 let o=shadePads[j];o.visible=a.g.visible&&!air;o.position.x=a.g.position.x;o.position.z=a.g.position.z;o.material.opacity=.81/(1+Math.abs(a.g.position.y))
}
ribbon.visible=i>=45&&i<=50
if(i==5)C(-2+3*q,-.43,15-1.66*q,kit.g.position.x*.65,2.4,0,-.16+.33*q)
if(i==18)C(-2+2*q,1.42,16,0,.63,0,-.14*B(.46))
if(i==33){
 boy.g.position.set(1.35,1.41,0)
 boy.g.rotation.set(0,-.29,.23);reach(boy,1,-.37,-.66,1)
 aim(girl,1,boy.g.position);C(2.36,1.46,10,2.35,1.64,1)
}
if(i==34)C(.85,.63,7,-.34,.32,1)
for(let {a,g,b,l} of badgeFX)if(g.visible){
 let pt=tip(a,1,1.02);g.position.copy(pt).add(cam.position.clone().sub(pt).normalize().multiplyScalar(.7));g.quaternion.copy(cam.quaternion)
}
if(i==35||i==36){
 girl.h.rotation.x=.41-.53*S(.09,.62)
 reach(girl,1,-.82,.26+.32*q,1)
 if(i==35){emotion(girl,p<.49?'sad':'surprised',speech>.08?2:0);C(1.42-2*q,2.81-q,9-2*q,.14,1.16)}
 else {emotion(girl,'smug',speech>.08?1:0);C(-1+.7*q,-.82,9-2*q,0,1.12,0,.08)}
}
if(i==51)C(-4+8*q,-3+5*q,16-3*q,0,.46,0,-.46+.86*q)
if(i==52){reach(kit,0,-.67,-1,-.47);C(.46,1.82,11-2.21*q,.23,1.44)}
if(i==60||i==61){girl.g.visible=false;C(1.42-2*q,2.44,15-3*q,0,3.92,-.72,.041*wave)}
if(i==64){C(-1.4+2*q,-.65,17-2*q,0,.34,0,.14-.24*q)}
for(let {a,g} of badgeFX)if(g.visible){
 let pt=tip(a,1,.99)
 let normal=cam.position.clone().sub(pt).normalize()
 let arm=a.arms[1],local=arm.worldToLocal(cam.position.clone()).sub(new V(0,-.99,0)).normalize()
 g.position.copy(pt).addScaledVector(normal,.55/Math.max(Math.abs(local.x),Math.abs(local.z),Math.abs(local.y)*.48)+.14)
}
if(i==33||i==34){
 let a=i==33?boy:girl
 let d=i==33?1:-1
 if(i==34){girl.g.position.x=-2;boy.g.position.x=2;reach(girl,1,.3,-.7,.22)}
 else reach(boy,1,.12,-.95,.27)
 let g=badgeFX[a.id].g,pt=tip(a,1,1.04)
 C(pt.x+.33*d,pt.y+.38,pt.z+6.8-q,pt.x,pt.y,pt.z, .12*d)
 g.position.copy(pt).add(new V(0,0,.76));g.quaternion.copy(cam.quaternion)
}

if(i==3||i==20||i==39||i==41||i==42){
 let v=S(.09,.42)-S(.74,.97),voice=speech>.11?3:speech>.055?2:speech>.021?1:0
 if(i==3){girl.h.rotation.x=.2-.3*q;girl.h.rotation.y=-.31+.16*q;reach(girl,0,-.35,.37*v-.22,1);emotion(girl,'smug',voice);C(-1.41+2*q,1.5,9-2*q,0,1.28)}
 if(i==20){girl.h.rotation.x=.57-.82*S(.26,.68);girl.h.rotation.y=.74-.84*q;emotion(girl,p<.47?'surprised':'angry');C(3.6-2*q,.63,6.82,-1.86,1.33)}
 if(i==39){reach(girl,0,.7,.36,1);emotion(girl,'angry',voice);C(-2+3*q,4.6,11-4*q,0,1.28,0,.13-.28*q)}
 if(i==41){reach(girl,1,-.6,-.31+.65*v,1);girl.h.rotation.z-=.19*B(.54);C(-3.4+3*q,2.94,10-2*q,0,1.32,0,-.1)}
 if(i==42){reach(girl,1,-.21,.7*v,1);girl.h.rotation.x=-.38+.19*B(.25);C(1.22-q,3.9,8.5-2*q,0,1.7)}
}
if(i==49)kit.g.rotation.z-=.22*S(.54,.88)
if(i==57){ma.g.position.y=3*(1-q);ma.g.rotation.z=.46*(1-q);aim(girl,1,tip(ma,0));aim(ma,0,tip(girl,1))}
if(i==59){aim(kit,0,badge.position);aim(girl,1,badge.position);badge.rotation.z=.27-.54*q}
if(i==64){girl.h.rotation.y=.59-.88*q;kit.h.rotation.y=-.61+.99*q}
if(i==8){
 let a=S(.24,.6)
 donut.position.y+=.57*a
 donut.position.z-=.28*a
 donut.rotation.z*=1-a
 aim(kit,0,donut.position)
}
if(i==18)C(-1.2+2*q,1.11,17,1.22*S(.42,.84),.72,0,-.14*B(.46))
for(let [k,o] of flakes.entries()){
 o.material=i==19?debris[k%3]:o.orig
 if(i==19){
 let v=Math.max(0,(p-.321)*1.94)
 o.position.set(1.85+cos(5*k)*v*3.2,-3+v*(1.97+k%7*.54)-7*v*v,sin(5*k)*v*3.2)
 o.scale.setScalar(.5+.48*cos(k));o.visible=v>0&&o.position.y>-3
 }
}
if(i==30||i==31){
 let y=i==30?S(.05,.89):1-S(.06,.86)
 boy.g.position.y-=.14*y
 girl.g.rotation.z-=.14*y
 girl.h.rotation.x+=.28*y
 C(-1+1.5*q,1.1,21,.6,1.13-2.5*y,0,.09-.18*q)
}
if(i==31){reach(girl,1,.07,-.94,.39);girl.h.rotation.x=.61-1.19*q}
if(i==32){girl.h.rotation.y=.61-.52*q;emotion(girl,p<.38?'surprised':'neutral',speech>.06?2:0)}

if(i==44)C(2.6-4*q,1.6+kit.g.position.y,27-1.45*q,0,kit.g.position.y*.51,0,.16-.37*q)
if(i==45){girl.h.rotation.x=.48-.7*q;kit.h.rotation.x=-.55+.67*q}
if(i==50){girl.h.rotation.x=-.47*S(.02,.62);kit.h.rotation.x=.42-.54*q}
if(i==51){
 let v=S(0,.83)
 girl.g.position.x=-3.29+1.46*v;kit.g.position.x=3.29-1.46*v
 C(-3+6*q,-3+4*q,23-6*q,0,.47,0,-.24+.48*q)
}
for(let [k,o] of crumbs.entries()){
 let v=Math.max(0,(p-.23)*1.8)
 o.visible=i==53&&v>0
 if(o.visible){
 o.position.set((k%2?1:-1)*1.6+v*cos(3.7*k)*5,v*(6+k%11)-v*v*15,1+v*5*sin(k))
 o.scale.y=.21+.45*Math.abs(cos(k));o.rotation.z=v*8+k
 }
}
if(i==53){
 for(let o of frosting)o.visible=p>.25
 icing.visible=p>.25
}
if(i==54){kit.g.position.y=-.56+.83*S(.06,.46)-.17*S(.46,.74);kit.h.rotation.y=-.36*S(.56,.85);emotion(kit,p<.53?'surprised':'happy')}
if(i==56)C(-1.88+2*q,1.6,14-4*q,-.61*q,1.21,.3,.056*sin(PI*p))
if(i==14)C(-1+q,1.3,3-2*q,0,1.22,-7.7)
s.fog.near=Math.max(14,cam.position.length()+1)
s.fog.far=s.fog.near+(air?37:48)
if(i==14){
 let a=crowdList[5].rig
 let v=Math.abs(sin(t*7))
 for(let k of [0,1])reach(a,k,(k?1:-1)*(-.74+.75*v),.21,.88)
 a.h.rotation.x=.11*sin(t*14)
}
rails.position.x=0
if(i>=28&&i<=34){
 rails.position.x=-2.19
 let wrist=girl.arms[0].localToWorld(new V())
 let grip=new V(-3.59,1.48,-1.83)
 aim(girl,0,grip)
 girl.legs[0].rotation.x=.48;girl.legs[1].rotation.x=.21
}
if(i==44||i==45)C(1.2-2*q,kit.g.position.y*.58,32-1.4*q,0,kit.g.position.y*.56,0,.083-.16*q)
if(i==50)C(-5+9*q,-4+7*q,32-10*q,0,1,0,-.26+.49*q)
if(i==51){
 let v=S(.13,.74)
 let l=tip(girl,1),h=tip(kit,0)
 girl.g.position.x+=(h.x-l.x)*.5-.41
 kit.g.position.x-=(h.x-l.x)*.5-.41
 girl.g.position.y+=(h.y-l.y)*.5;kit.g.position.y-=(h.y-l.y)*.5
 C(-3+6*q,-3+4*q,18-2*q,0,.47,0,-.24+.48*q)
}
if(i==57){
 let v=S(.21,.83)
 girl.h.rotation.x=-.54+.62*v;girl.h.rotation.y=.57
 ma.h.rotation.x=.52-.32*v
 emotion(girl,'happy');emotion(ma,v>.5?'happy':'surprised')
 ma.g.position.x=3.61
 reach(girl,1,.31,1-1.42*q,.6);reach(ma,0,-.31,-1+.55*q,.6)
 let delta=tip(girl,1).sub(tip(ma,0))
 ma.g.position.addScaledVector(delta,.9)
 ma.g.position.y=Math.max(-.03,ma.g.position.y)
 C(-1.7+3*q,1,22-2*q,1.61,2-q)
}
if(i==51){
 let l=tip(girl,1),h=tip(kit,0)
 girl.g.position.x-=(1.99-h.x+l.x)*.5;kit.g.position.x+=(1.99-h.x+l.x)*.5
 l=tip(girl,1);h=tip(kit,0)
 ribbon.visible=true
 let geo=ribbon.geometry,pos=geo.attributes.position
 for(let k=0;k<pos.count;k++){
 let f=(k%41)/40,y=Math.floor(k/41)/10-.5,b=new V().lerpVectors(l,h,f)
 pos.setXYZ(k,b.x,b.y+y*(.47+.77*sin(PI*f))-.54*sin(PI*f),b.z+.14*sin(PI*f)*sin(y*13+t*6))
 }
 pos.needsUpdate=true;geo.computeVertexNormals()
 C(-2+4*q,-2+3*q,24-2*q,0,.5,0,-.21+.39*q)
}
if(i==52){
 let v=S(0,.43)
 clothAt(-.42+1.6*v,.81-5*v*v,1.49,.57+v,.78,.57)
}
if(i==30||i==31||i==32){
 let g=badgeFX[0].g,pt=tip(girl,1,1.02)
 g.position.copy(pt).addScaledVector(cam.position.clone().sub(pt).normalize(),.68)
 g.quaternion.copy(cam.quaternion)
}
function beat(a,m,look,blink=false,voice=true){
 let f=Math.floor(t*24),amp=.26*energy[f-1]+.58*speech+.16*(energy[f+1]||0)
 let mouth=voice?(amp>.139?3:amp>.089?2:amp>.038?1:0):0
 a.mask.material.map=expression(m,mouth,blink,look)
 if(voice)a.h.rotation.x+=.56*amp
}
if(i==3){
 beat(girl,p<.29?'surprised':p<.62?'neutral':'smug',p<.26?-1:0,B(.31,.04)>.4)
 girl.h.rotation.x+=.24*B(.24)-.13*B(.42)
}
if(i==11){
 let v=B(.19,.14)+B(.71,.15)
 beat(girl,'sad',0,p<.84)
 girl.h.rotation.x=.45-.51*v;girl.hair.rotation.x+=.11*(B(.29)+B(.81))
}
if(i==13&&p>.37)beat(girl,p<.7?'surprised':'sad',0,B(.67,.054)>.45,false)
if(i==17){
 beat(kit,p<.41?'neutral':p<.84?'happy':'smug',-1,B(.31,.054)>.56,p>.23)
 kit.h.rotation.x=.21-.38*S(.24,.45)+.28*B(.82)
}
if(i==20)beat(girl,p<.47?'surprised':'angry',p>.45?1:0,B(.43,.045)>.44,false)
if(i==32){beat(girl,p<.38?'surprised':'neutral',p<.37?1:-1,B(.43,.06)>.58);girl.h.rotation.z-=.22*S(.4,.67)}
if(i==35||i==36){
 beat(girl,i==35?(p<.37?'sad':'surprised'):(p<.42?'neutral':'smug'),i==35&&p<.59?1:0,B(.56,.046)>.54)
 girl.h.rotation.x+=.21*B(.32)-.16*B(.63)
}
if(i==39||i==40||i==41||i==42){
 let a=i==40?kit:girl
 let m=i==39?'angry':i==40?(p<.38?'surprised':'scared'):i==41?(p<.49?'angry':'sad'):(p<.39?'sad':'happy')
 beat(a,m,a==kit?-1:1,B(i==42?.31:.44,.042)>.49,i!=42||p<.66)
 if(i==40){a.h.rotation.z+=.18*B(.52);a.h.rotation.y-=.29*B(.63)}
 if(i==41){girl.h.rotation.x+=.44*B(.57,.13);girl.hair.rotation.x+=.13*B(.64)}
 if(i==42){
 girl.h.rotation.x=.21-.69*S(.07,.39)+.13*B(.72)
 girl.h.rotation.z+=.17*S(.48,.76)
 reach(girl,1,-.47,.26+.63*S(.18,.57),1)
 C(-.51+1.66*q,3.89,9.44-2.86*q,0,1.46)
 }
}
if(i==49){beat(kit,p<.39?'scared':p<.73?'neutral':'smug',-1,B(.44,.049)>.49,false);kit.h.rotation.y+=.23*B(.53)}
if(i==56){beat(girl,p<.33?'sad':'happy',1,B(.53,.13)>.48,false);girl.h.rotation.z+=.19*B(.72)}
if(i==62){beat(kit,p<.53?'smug':'happy',-1,B(.29,.035)>.5,p>.26);kit.h.rotation.y=-.41+.64*S(.39,.75);kit.h.rotation.z+=.18*B(.76)}
if(i==63){beat(ma,p<.48?'neutral':'angry',p<.4?-1:0,B(.46,.05)>.58,false);ma.h.rotation.y=.42-.79*S(.19,.47)}
if(i==64){
 if(t<148.46){
 A(ma,0,0,0,.12,-.19,-.07);girl.g.visible=kit.g.visible=false
 reach(ma,0,-.18,.17+.34*B(.23),1);reach(ma,1,.66,-.91,.12)
 ma.g.rotation.x=.11+.17*B(.22)
 beat(ma,'angry',0,false)
 C(1.4-2*q,-.4,8.73-2.4*S(.07,.27),0,1.21,0,-.074)
 }else{
 for(let a of [girl,kit]){
 let j=a==girl?1:-1
 beat(a,p<.65?'surprised':'laughing',j,p>.65,false)
 a.h.rotation.y=j*(-.82+.72*S(.43,.64))
 a.g.position.y=-.025+.33*B(.52)+.19*B(.8)
 a.g.rotation.x=.24*B(.76)
 }
 }
}
