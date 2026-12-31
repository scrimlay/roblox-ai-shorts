function prep9(time){
 setup0(time);hung.forEach(g=>g.visible=false);street.visible=false;stage9.forEach(g=>g.visible=false)
 let p=i<8?lane9:i<22&&i!=14||i==41||i>=60?home9:hall9;p.visible=true
 light([6,7,8,9,10,19,41,60,61].includes(i)?'garden':[11,12,13,18,58,59].includes(i)?'sunset':'shopnight')
 lights9.forEach((o,k)=>o.material=i==3&&u>(k%9)*.095?windowMat[3]:windowMat[0])
 for(let j=0;j<2;j++){let o=frame9[j];o.visible=i==31||i==43||i==15}
 if(p==lane9||p==home9){
 if(i<=5||[16,17,20,21].includes(i)){key.position.set(-1.9,4.9,6);key.intensity=34}
 else {sun.intensity*=.65;hemi.intensity*=.8}}
 if(p==hall9&&i!=58&&i!=59){key.position.set(1.9,4.7,2.08);key.intensity=16+2*sin(t*11);bounce.position.set(-2,4.6,5);bounce.intensity=17}
 table9.visible=i>=9&&i<=13;sofa9.visible=i==20||i==21;front9.g.visible=i<6
 portal9.g.visible=under9.visible=i==14||i>=24&&i<=55;portal9.h.rotation.y=i==14?-1.52*E(.1,.94):0
 portal9.g.scale.set(i==55?max(.001,1-E(.18,.54)):1,1,1)
 portal9.k.rotation.z=i==44||i>=45&&i<=54?.56*sin(t*14):0
 portal9.num.scale.x=i==54?1-E(.21,.69):1;portal9.num.position.x=1.73-(1-portal9.num.scale.x)*.63;portal9.num.visible=i!=14&&i!=55
 panel9.visible=note9.visible=i>=55&&i<=58
 under9.visible=portal9.g.visible&&i!=55
 for(let [k,{h,js}] of claws9.entries()){h.visible=i>=35&&i<=54;h.scale.z=i==35?.02+.45*E(.45,1):i==36?.47+.6*E(0,.78):1
 js.forEach((a,q)=>{a.rotation.x=q==1?-.83+.22*sin(7*t+k):q==2?1.32:q==3?-.67:0;a.rotation.y=.12*(k-2)+sin(t*6+k)*.07})}
 hinges9.forEach((h,k)=>h.rotation.y=i==45||i>=47&&i<=54?-.58*max(0,sin(t*10+k*2)):0)
 motes9.forEach((a,k)=>{a.position.set(3.8*sin(k*13+.25*t),((k*.38+t*.29)%6),.5+(k%9)*.55);a.scale.setScalar(i==55?.09:.025)})
}
function face9(a,h=3,yaw=0,roll=0,high=.12){
 let c=headPos(a),d=4+.29*h-.49*u
 C(c.x+d*sin(yaw),c.y+high*d,c.z+d*cos(yaw),c.x,c.y-.14*h,c.z,h*(1-.13*u),roll)}
function pip9(e,h=3.4,q={},ang=0,roll=0,high=.08){
 let a=A(15,0,6.8,PI,e,{tilt:.07*sin(4*u),turn:.17*sin(4*u+i),arm:[.23,.3],...q});key.position.set(-1.41,4.44,4.22);key.intensity=19;face9(a,h,PI+ang,roll,high)
 cam.updateMatrixWorld();if(frame9[0].visible)for(let j=0;j<2;j++){let v=new T.Vector3((2*j-1)*(1.19-.04*u),0,0).unproject(cam);v.sub(cam.position).normalize().multiplyScalar(2.45).add(cam.position);frame9[j].position.copy(v);frame9[j].rotation.y=ang}
 return a}
function kid9(e,h=4,q={},x=-1.25,z=2.33){let a=A(15,x,z,.07,e,{talk:true,turn:.15*sin(4*u),...q});face9(a,h,-.1);return a}
function stub9(a,k){let v=world(a.hand[k]);put(chalk9,v.x,v.y+.37,v.z,0,0,.4,1.94)}
function frontShot9(x,y,h,roll=0){C(x,3.4,7.5-1.3*u,0,y,.36,h-.3*u,roll)}
function grab9(drop=0){
 let a=A(15,-.21,2.24,PI,'panic',{pitch:-.16,lean:.08})
 let v=reach(a,0,V(1.01+.14*drop,2.65-drop,.94+.48*drop))
 return a}
function gran9(){return A(16,-.77,1.28,.2,'grit',{arm:[.4,.32],out:[.47,.58],lean:-.17,spread:[.25,-.2],talk:i==48||i==49,tilt:.09*sin(t*11)})}
function flash9(){let a=A(17,-1.5,2,.11,'smile',{arm:[.18,2+.36*sin(t*6)],tilt:.11});face9(a,4.7,-.24)}
function dinner9(){A(15,-1.82,2.04,0,'worry',{pitch:.33});A(16,1.9,2.24,-.21,'sad',{pitch:.25})}
function night9(){A(1,-5,3+.4*u,.21,'worry');A(3,5,3.4-u,-.14,'still');A(18,0,1.6,0,'panic',{arm:[.11,1.32],turn:.26*sin(t*3)})}
const beats9=[
()=>{night9();C(4-u*3,3,17-u*4,0,4,0,15-4*u)},
()=>{kid9('panic',3.15,{arm:[.2,1.5],blink:false},0,3);cam.rotateZ(-.08)},
()=>{night9();A(15,-1.72,4,.15,'still',{talk:true,arm:[1.4,.1]});C(-4,3,12,-1.2,2.73,3,8-u)},
()=>{night9();hemi.intensity*=1-u;sun.intensity*=1-u;key.intensity*=1-E(.15,.42);bounce.intensity*=1-E(.56,.8);C(-8+13*u,8,19,0,4,0,21)},
()=>{let a=A(18,0,1.8,.3,'worry',{turn:-.6*E(.15,.72)});face9(a,6,-.27,.04)},
()=>face9(A(18,0,1.8,0,'shock',{blink:false,talk:true}),2.6,.05,-.1),
()=>C(1.5-u,3.1,11-3*u,0,2.56,0,9-2*u),
()=>C(0,5-2*u,4,0,.4,1.62,7-u),
()=>kid9('smile',5.72,{arm:[1.12+.09*sin(t*9),.1],out:[1.25,.1]}),
()=>{if(u<.57)kid9('joy',2.62,{gaze:1},-1.4,2.1);else C(0,6,5,0,1.85,4.72,3.6-.6*u)},
()=>{peas9.forEach((a,k)=>a.position.x=.37*sin(k*.9)+(k>4?3*E(.45,.72):0));C(.32,4.7,5.9,0,1.85,4.72,3.55-.4*u)},
()=>{dinner9();C(-1+2*u,9,6,0,1.7,3.6,11-u)},
()=>{dinner9();C(-1+2*u,3,10,0,2.46,2,11.6-u)},
()=>{dinner9();C(0,4,7-u,0,1.85,4.72,4.66-u)},
()=>{A(17,.17,2.5-1.16*u,PI,'still',{step:stepFor(1.16*u,.35,17),stride:.35});frontShot9(-.74,3,10.2,.06)},
()=>pip9('sad',2.83,{tear:true,pitch:.23*u},-.28),
()=>{let a=A(16,-1.56,2.33,.66,'still',{arm:[.3,1.68+.14*sin(12*t)]});reach(a,1,V(1.88,4.24,2.1));stub9(a,1);C(2,3.4,9-u,-.68,3.15,1.4,8.4-u)},
()=>{A(16,-.91,2.51,.44,'joy',{out:[0,1.53],arm:[0,1.43]});C(.1,3.55,11-u,.7,3.1,2,10-u)},
()=>{put(albums9[0],-1.68,3.77,.63,0,0,-.065);C(-3+u,4,7,-1.68,3.82,.88,6.17-.55*u)},
()=>{put(albums9[1],-1.68,3.77,.63,0,0,.048);C(-.63-u,3.71,8,-1.68,3.82,.88,5.92+.56*u)},
()=>{let a=A(16,-1.46,2.18,0,'still',{foot:[1.56,1.56],sit:true,blink:true,pitch:.29+.08*sin(3*t),tilt:.26});stub9(a,1);face9(a,6,.3)},
()=>{A(16,-1.46,2.18,0,'still',{foot:[1.56,1.56],sit:true,blink:true,pitch:.3});let a=A(15,1.48,3.85,-.25,'worry',{arm:[.62+.62*u,0]});stub9(a,0);C(1,3,9-u,.76,2.86,3,6.3-u)},
()=>{let d=5*u,a=A(15,.05,8-d,PI,'still',{step:stepFor(d,.47,15),stride:.47,talk:true});stub9(a,1);C(.5,6,1,0,2.8,8-d,8-u)},
()=>{let a=A(15,0,3,PI*E(.16,.88),'shock',{arm:[.2,1.94]});face9(a,5.8,.24,.06)},
()=>{A(15,-.08,4.5,PI,'shock');C(2.88+u,3.3,10-u,0,3,.4,9-1.42*u,-.07)},
()=>frontShot9(2,3.14,4.36,.08),
()=>{portal9.k.rotation.z=.19*sin(9*t);C(-1+u,1.26,5,.65,2.6,.67,3.2-.6*u)},
()=>pip9('worry',2.64,{tilt:.3*E(.15,.65),gaze:1},.36,.04),
()=>{grab9(1);frontShot9(-2,3,8,-.08)},
()=>pip9('shock',2.73,{blink:false,pitch:-.11},-.08,-.043),
()=>{key.intensity+=6*sin(8*t);frontShot9(-1,3,3.6,-.09)},
()=>pip9('sad',3.82,{tear:true,arm:[1,.8]},.39),
()=>{grab9(1);C(1,8,2.61,.3,1.5,2,6-u,.11)},
()=>pip9('worry',3.32,{pitch:.28-.4*u},-.41,.05),
()=>{grab9(.81*(1-E(.06,.68)));C(2.68,3,2.47,1.01,2.65,.92,2.95-.46*u)},
()=>{C(-1,4-3*u,3.74,0,2.56-2.35*u,.6,4.8-u)},
()=>{C(.87-.93*u,1.1,4.5,0,.2,1.41,4.98-.77*u,-.06);key.position.set(1,1.45,2.7);key.intensity=6},
()=>pip9('panic',3.52,{pitch:.42-.46*E(.08,.64),blink:false},.17,.06),
()=>pip9('worry',2.74,{talk:true,gaze:-1},-.25,-.04),
()=>{portal9.k.rotation.z=.36*E(.1,.5);frontShot9(1,3.04,4.5,.12)},
()=>pip9('panic',2.53,{talk:true,pitch:.14,blink:false},0,0,-.08),
()=>{C(3,4,7-u,2.2,3.17,1.76,5.76-u)},
()=>pip9('panic',4.06,{lean:-.1,arm:[1.37,.1]},.37,.09,.29),
()=>pip9('grit',2.67,{tilt:-.16,pitch:.16},-.33,-.065),
()=>{grab9(1.7*E(.06,.48));C(2.54,2.43,2.56,1.03,2.61,.91,2.6-.4*u,.08)},
()=>{A(15,0,4,.38,'panic',{arm:[2.53,2.62],turn:sin(t*7)});C(.18*sin(t*31),7,14-6*u,0,2.71,4,11-3*u,.1*sin(11*t))},
()=>{let d=u*5.3,a=A(16,0,13-d,PI,'panic',{step:stepFor(d,.72,16),stride:.72});face9(a,7,PI,.07);cam.position.z=max(.84,cam.position.z);cam.lookAt(0,3.2,13-d);cam.updateProjectionMatrix()},
()=>{let a=gran9();a.g.position.z+=1.7*(1-E(0,.62));C(1,2,10,-.68,3,1.6,8-u,.11*sin(u*PI))},
()=>face9(gran9(),3.53,.17,-.11),
()=>{gran9();C(3,4.56,6,-.33,3.52,1,5.4-u,.09)},
()=>{pip9('cry',2.97,{tear:true},.41)},
()=>{C(1.5,1.4,4,.09,.34,1.2,4.96-.65*u,-.11)},
()=>pip9('cry',2.62,{tear:true,pitch:.12,tilt:.11},-.28),
()=>{let a=gran9();face9(a,4.23,.42,-.04)},
()=>{let a=A(15,1.98,1.87,PI,'grit',{lean:.08});reach(a,1,V(.87-1.69*E(.12,.8),3.1,.41));C(-1.32,4,3.5,.11,3.06,.55,5.15-u,.08)},
()=>{fx.flash.value=.74*sin(PI*E(.15,.68));C(0,3,8,0,3,0,9+u)},
()=>C(-1+u,4,7,0,3,-.18,10-1.45*u),
()=>C(0,3,6,0,3,-.18,9.04-.48*u),
()=>{A(16,-.23,2,.11,'sad',{pitch:.12,arm:[1.55,1.57],out:[.04,.06],tilt:-.21,blink:true});A(15,-.07,3.34,.11,'cry',{arm:[.04,.04],blink:true,tilt:.21});sun.intensity*=u;C(2.1-3*u,4,10,0,3.52,2.85,6.2-u)},
()=>{let a=A(15,.12,4-2*u,0,'joy',{step:stepFor(2*u,.39,15),stride:.39,talk:true});stub9(a,1);C(-1,2,10,0,2.4,3,6.8+.4*u)},
()=>{A(16,-.89,2.48,.19,'smile',{arm:[.13,1.23],out:[0,.95*E(.1,.7)]});C(1,3,10,.6,3,2,11.6-u)},
()=>{let a=A(16,-1.87,2,.15,u<.38?'smile':'laugh',{talk:true,tilt:.17*sin(t*4),arm:[.15,.09],out:[0,.04]});A(15,1.63,3.24,-.29,u<.32?'joy':'laugh',{pitch:-.2,lean:.07*sin(t*11),arm:[1,.2]});face9(a,3.81,.11);let k=E(.26,.94);C(0,4,8+7*k,-1.45+1.5*k,3.98-1.41*k,2,4.2+8*k)}
]
window.frame=time=>{prep9(time);beats9[i]();return render()}





