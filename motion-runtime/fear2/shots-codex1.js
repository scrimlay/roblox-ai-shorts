const wob=(k=0,a=.08,sp=3)=>a*sin(dt*sp+k)
const pop=(a,x=dt)=>{let q=x-a;return q<0?0:1-exp(-5.5*q)*cos(13*q)}        // springy 0 -> 1 with overshoot
const sqz=(a,k=.35,x=dt)=>{let q=x-a;return q<0?0:-k*exp(-7*q)*cos(15*q+.6)}   // squash that rings out
const boom=(a,k=1,x=dt)=>{let q=x-a;return q<0?0:k*exp(-4.5*q)}
const cutN=n=>min(n-1,floor(u*n)),vN=n=>(u*n)%1
const open=(g,look)=>{for(let q of [].concat(g))q.visible=true;light(look)}
function F(id,h,{a=0,up=0,push=0,roll=0,side=0,d,dy=.11,fo}={}){let p=headPos(cast[id]),K=cast[id].K,y=cast[id].g.rotation.y+a,hh=(h-push*u)*K;d=(d||9)*K;let sx=cos(y)*side*K,sz=-sin(y)*side*K;C(p.x+sin(y)*d+sx,p.y+up*K,p.z+cos(y)*d+sz,p.x+sx,p.y-dy*hh,p.z+sz,hh,roll,fo||d)}
const mist=(n=5,y=2,z=1)=>{for(let k=0;k<n;k++){let g=banks[k];g.position.set((k-n/2)*2.6+2*sin(t+k),y+u+.55*sin(t*1.3+k),z+.5*sin(k*2));g.scale.set(16,6,1);g.material.opacity=.08+.39*u}}

const brG=Array.from({length:6},()=>add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8f2ff,transparent:true,depthWrite:false})),0,0,0))
function breathP(x,y,z){brG.forEach((o,k)=>{let v=((dt*.7+k/6)%1);o.visible=true;o.position.set(x-.5*v+.1*sin(k*3),y+.35*v,z+.6*v);o.scale.setScalar(.25+1.1*v);o.material.opacity=.4*(1-v)*min(1,v*5)})}
const dad=(x,z,yaw=0,e='smile',q={})=>A(DA,x,z,yaw,e,{blink:false,...q})
const lanterns=[0,1].map(n=>item(g=>{
 let l=lantern(g,0,-.82,0,.84)
 if(!n){l.children[0].material=iron;l.children.at(-1).visible=false}
 mesh(g,0,-.07,0,new T.TorusGeometry(.218,.038,8,20),iron)
}))
function carry(p,n=1,v=1){
 let h=world(p.hand[n]);put(lanterns[+(v>.05)],h.x,h.y-.22,h.z,0,.19,wob(0,.21,6))
 if(v>0)HL(V(h.x,h.y-.48,h.z+.4),4*v,0xffb354)
 return h
}
function hit(a,strength=1){
 let b=boom(a,strength);quake=b*.153;linesOn=.82*b;fx.radial.value=.132*b;fx.flash.value=.19*b
}
function oceanLight(v=1){BL(0xb9eaff,10*v,[-1,5,4])}
function guard(x,z,k=1,q={}){
 let g=gus(x,z,{kind:true,lit:.69,k,...q})
 HL(V(x,5.31,z+2.8),8,0xffcc71)
 return g
}
function titan(k=12,q={}){
 let g=empty(q.x??0,q.z??-6,k,{y:q.y??k*.39,yaw:-.07,bow:.11,...q})
 rim.intensity=5;sun.color.set(0xffe9ba);sun.intensity=2.12
 return g
}
const schoolBag=item(g=>{
 mesh(g,0,.62,0,new T.TorusGeometry(.27,.088,8,18),forest)
 box(g,0,0,0,1.55,1.52,.72,0xc42243,.24)
 box(g,0,.21,.4,1.51,.83,.19,0xff4860,.17)
 box(g,0,-.35,.43,1.17,.45,.18,0x861548,.08)
 for(let j of sides)box(g,j*.47,.01,.56,.14,.47,.068,amber,.031)
 ball(g,0,.31,.53,.43,.43,.1,cream)
})
// Key times are beat fractions. Springs run in seconds, even across angle changes.
const span=()=>times[i+1]-times[i]
const act=(first,...keys)=>play([[0,first],...keys.map(([a,q,r=1.28])=>[a*span(),q,r])],dt)
const framePose=(h=1.94,s=0,n=0,yaw=0,r=0)=>({H:[0,h,0],S:[s,0,r],N:[n,yaw,-r*.36]})
const tuck={...framePose(1.14,.66,-.33),A0:[1.3,.36,.9,1.65],A1:[1.44,.42,1.1,1.8],F0:[-.65,0,.54],F1:[.69,0,-.6]}
const toss={...framePose(1.86,-.21,-.19),A0:[2.51,.66,.11,.3],A1:[2.22,.91,.4,.61],F0:[-.57,.66,.8],F1:[.53,.46,-.74]}
const leanIn={...framePose(1.74,.42,-.13),A0:[1.01,.24,.46,.53],A1:[1.28,.28,.52,.42]}
const fold={...framePose(1.08,.17,-.1),F0:[-.61,0,.93],F1:[.64,.06,-.88,1.22],A0:[.62,.3,.21,.79],A1:[.48,.22,.25,.97]}
const standP=full({})
function go(id,kind,d,ph=0){
 window.steps[id]=[kind,2*(d/(GAIT[kind].L*sizes[id])+ph)]
 return going(id,kind,d,ph)
}
const grip=(p,k)=>world(p.hand[k])
const here=(p,x,y,z)=>p.body.localToWorld(V(x,y,z))
const grab=(p,k,target,f=1,pole)=>reach(p,k,grip(p,k).lerp(target,f),pole)
const tossAt=(a,b,x=u)=>{let v=clamp((x-a)/(b-a));return 4*v*(1-v)}
const splash=(x,z,a,h=0,k=.42)=>{burst(x,h,z,(u-a)*span(),{n:27,sp:5,up:4,k});hit(a*span(),k)}
const track=(x,z,h=9,a=.08,y=3.1,b=2,r=0,d=12)=>C(x+d*sin(a),b,z+d*cos(a),x,y,z,h,r)
const runner=(d,a=0,k=1)=>({yaw:a,y:abs(sin(d*.95))*.49*k,lean:.12*sin(d*.94),sq:.09*sin(d*1.89-.8),pace:d})
const extras=Array.from({length:13},(_,n)=>item(g=>box(g,0,0,0,.73,.49,.045,n%2?cream:0xffe4aa,.02)))
const hurdle=item(g=>{box(g,0,.59,0,2.3,1.18,1.46,oak,.07);for(let j of sides)box(g,j*.82,.62,0,.12,1.24,1.53,walnut)})
const stool=item(g=>{box(g,0,1.22,0,2.65,.26,2.54,oak,.1);for(let j of sides)for(let l of sides)box(g,j, .59,l,.21,1.2,.21,walnut)})
const counter=item(g=>{box(g,0,2,0,5.46,.32,2,oak,.1);for(let j of sides)box(g,j*2,1,0,.38,2,.54,walnut)})

const cup=item(g=>{cyl(g,0,0,0,.38,.78,cream);cyl(g,0,.39,0,.32,.013,walnut);mesh(g,.39,0,0,new T.TorusGeometry(.22,.062,8,18),cream)})
const cords=each(4,()=>item(g=>ball(g,0,0,0,1,1,1,0xd99b4e)))
function rope(...points){points.slice(1).forEach((p,n)=>{let g=cords[n];g.visible=true;link(g,points[n],p,.094)})}
function putAt(g,p,...rest){put(g,p.x,p.y,p.z,...rest)}
function hoodPull(p,k=1){for(let n of [0,1])grab(p,n,p.head.localToWorld(V(sides[n]*1.11,-.44,.72)),k,V(2*sides[n],-1,.4))}
function joinHands(a,b,x,y,z){
 let P=V(x,y,z)
 for(let p of [a,b]){let n=p.g.worldToLocal(P.clone()).x>0?1:0;reach(p,n,P.clone().lerp(world(p.arms[n]),.075))}
}
function streetRace(n,v){
 town();let d=dt*13,z=-14+d
 if(n===0){
 let fly=E(.15,.81,v),grabHat=pulse(.26,.64,.99,v)
 A(17,0,z,0,'panic',{pose:over(addP(go(17,'sprint',d),{N:[-.5,-.52,.12]},grabHat),{A0:[2.81,.33,.3,.43],U:[.24,0]},grabHat),hatOff:[-fly*2.86,tossAt(.15,1,v)*1.65,fly*3],blink:false})
 chicken(-.2,z-5.3,1.29,runner(d));track(0,z,12.8-2.3*v,.09-.21*v,4.42,1.3,.05*sin(v*6))
 }else if(n===1){
 z=-9+12*v
 ;[7,13,17,10,6].forEach((id,k)=>{let D=(11+k*.51)*v;A(id,(k%3-1)*3.1,-5+floor(k/3)*4+D,0,'shock',{pose:k%2?over(go(id,'run',D,k*.31),flail(t,id)):go(id,'sprint',D,k*.31)})})
 chicken(-3,z-3,1.4,runner(d));dog(2,z-1,1.33,runner(d+1));spider(.4,z-7,1.5,runner(d+2));track(0,z,20.7,.98,5.18,5.8,-.075,12)
 }else{
 let D=v*3,z=D-3
 wren(0,z,0,'smile',{pose:addP(go(WR,'walk',D),{N:[-.11,.8-.1*v,.12]},pulse(.03,.47,.95,v)),blink:false})
 gus(.13,z-3.7,{k:1.18,nod:-.65+.44*tossAt(.26,.8,v),pitch:.37,hands:[V(-2,3.6,z-2),V(2.4,4.1,z-2)]})
 for(let j of sides)A(j<0?7:13,3*j,z-7+v*12,0,'panic',{pose:over(go(j<0?7:13,'sprint',v*15),flail(t,j+2))})
 track(0,z,11.72-.84*v,-.11,4,2)
 }}

function mugAt(p,f){
 let h=headPos(p).add(V(-.48,-.48,1.19))
 grab(p,1,h.clone().add(V(.43,0,0)),f)
 putAt(cup,grip(p,1).add(V(-.4,0,.06)),.44*f,0,.08)
}
function shoulders(p,w){for(let n of [0,1])grab(p,n,here(w,sides[n]*1.26,1.89,.19))}
function zipGirl(p,amt,up,pull){
 let w=wren(-1.39,.25,.72,'worry',{pose:act({},[.15,framePose(1.93,-.08,-.17,.39)],[.39,framePose(1.81,.11,.39,.23)],[.62,framePose(1.88,-.16,.31)],[.85,framePose(1.9,0,-.17,.31)]),check:1-up+.5*pull,y:.19*pull})
 grab(p,0,world(w.zip),amt,V(-1,-.79,-1));return w
}
function gallop(x,z,d){
 let a=d*.91
 gus(x,z,{run:true,y:.76*abs(sin(a)),nod:-1.42+.31*cos(a-.7),pitch:-.08,roll:.1*cos(a),hands:sides.map(j=>V(x+2*j,.55+max(0,1.74*j*sin(a)),z+1.18+1.83*j*cos(a)))})
}
function storm(flash){
 harbor(.35,1.56);let v=flash?vN(3):u,a=pulse(.15,.4,.73,v),x=-.63+2.04*E(.26,.48,v)
 let w=wren(x,0,-.44,'panic',{pose:play([[0,leanIn],[.05,tuck,1.46],[.38,flip(toss),2],[.66,fold,1.83],[1.06,leanIn]],v*1.53),y:.51*tossAt(.27,.57,v),gz:-1.15*a})
 carry(w);gus(-1.33,-2.13,{nod:-1.04*a,hands:[V(-2.33,2,0),V(x-.7,3.8,.68)]})
 jets([[-3,-1,0,2,4+8*a,0,.51,1.66]]);rainfall(0,0,5,12,9);oceanLight(1.12)
 if(!flash)splash(x,0,.34,1,.99);else fx.flash.value=.21
 track(0,0,flash?13:10.75,flash?-.62:.27,3.56,flash?5:2,.13*a)
}

const farPier=item(g=>{for(let l=0;l<12;l++)box(g,0,-1.71,1+l*2,5.36,3.42,2,rock,.07)})
const chainLoops=each(17,n=>item(g=>mesh(g,0,0,0,new T.TorusGeometry(.21,.057,8,14),iron)))
function chains(b){chainLoops.forEach((o,n)=>{let j=n-8;put(o,j*.31+Math.sign(j||1)*b*4,2.66+j*j*.009+b*(n%5),.4+3*b,n%2*1.24,b*n,n*b)})}
function caught(gripT,v){
 harbor(.22,.54,1.51)
 let a=i===24?1:0,swing=a*sqz(.32,1.15),x=.4+1.3*swing,z=3-3*v
 let w=wren(x,z,-.14,'wide',{pose:i===24?act(toss,[.12,tuck],[.28,toss],[.5,leanIn],[.76,{N:[-.5,-.45,.04]}]):act(leanIn,[.12,{N:[-.57,-.48,0]}],[.28,tuck],[.42,standP],[.56,{S:[.17,0,-.16],N:[-.15,.27,0]}]),y:1.91*(1-v)+1.73*tossAt(0,1,v)+2*a*(1-gripT),gz:swing,air:v<1,blink:v>.72&&v<.97})
 let hand=here(w,-1.32,1.56,.14).add(V(-3*(1-gripT)-E(.83,1,v),0,0))
 gus(-.34,-2.5,{kind:v>.2,nod:-.94*v,eyes:3+7*v,hands:[hand,headPos(w).add(V(1.17+2.74*(1-v),.76,0))]})
 oceanLight(1.5);if(a)splash(x,z,.22,3.72,.89)
 track(0,z,a?10.31:11.78,a?.38:-.31,a?4.57:4, a?2:4.2,.07*swing)
}
const S=[
()=>streetRace(cutN(3),vN(3)),
// 1
()=>{town();lampPost.visible=true
 let f=E(.08,.46),a=-1.01*f,d=15*u,x=2.18-8*max(0,u-.31),z=-3+15*min(u,.31)+8.45*max(0,u-.31),hop=tossAt(.5,.92)
 put(hurdle,-1.12,0,4.99,0,-1,0)
 let p=A(17,x,z,a,'shock',{pose:mix(over(go(17,'sprint',d),flail(t,17),pulse(.11,.34,.56)),full(toss),hop),y:2.01*hop,air:hop>0})
 grab(p,1,V(3.3,3.45,2.4),pulse(.15,.34,.48))
 chicken(1.4,-7+8*E(0,.62),1.18,{...runner(d,a*.47),peck:pulse(.15,.43,.7)})
 splash(x,z,.92);track(x,z,12.4,a+.49,4.3,2.6,-.13*f,9)},
()=>{town();let d=dt*10,z=d-15,v=vN(2),k=cutN(2),look=pulse(.046,.29,.48)
 A(13,-.79,z,0,'panic',{pose:over(addP(go(13,'sprint',d),{S:[-.3,.72,-.18],N:[-.45,1,.14]},look),flail(t,13),1-look),speed:.7})
 spider(0,z-6,1.4,{...runner(d),wobble:pulse(.61,.77,.89)})
 if(!k)track(0,z,11.3-v,.18,4,2,-.1)
 else track(2.77,z-3.4,5.7-1.23*v,.57,1.93,.36,-.11+v*.2,6)},
()=>{town();let d=dt*10+4*E(.55,.94),z=-20+d,bite=pulse(.27,.51,.66),v=vN(2)
 let Q=go(7,'sprint',d);for(let n of [0,1])Q['F'+n][1]*=1+E(.52,.65)
 let p=A(7,0,z,0,'shock',{pose:over(addP(Q,{N:[-.21,-1,.25],S:[-.21,-.42,0]},bite),{A0:[-.64,.43,0,.21]},.85),speed:.78})
 putAt(schoolBag,grip(p,0).add(V(0,-.54,0)),.26,0,-.5+bite)
 dog(-1,z-7+2.31*bite,1.35,{...runner(d),bite})
 extras.forEach((o,n)=>{let f=u-.2-n*.036;if(f>0)put(o,-1.2+3*sin(n*8)*f,2.5+f*(16-20*f),z-14*f,t*n,n,t*5+n)})
 hit(.51*span(),.68);track(-.35,z,cutN(2)?10.7:12.8,cutN(2)?-.67:-.1,4,1.6,.054,10)},
// 4
()=>{town('night',E(0,.6));let w=wren(0,0,0,'worry',{pose:act({},[.03,leanIn],[.24,{...framePose(1.7,-.2,.12,.6),U:[.27,.25]}],[.56,{...framePose(1.46,.22,-.16,-.33),A0:[2,.1],A1:[2,.1]}],[.78,{N:[-.24,.17,.1]}]),blink:false})
 hoodPull(w,E(.06,.46));gus(0,-3,{eyes:11*E(.12,.98),nod:-1.17+.4*u});BL(0x91baff,9,[0,4,3]);track(0,0,9.3-1.96*u,.06,4.52,3.2)},
()=>{town('night',1);let v=vN(3),k=cutN(3),breath=pulse(.61,.78,.91),rise=E(0,.33)
 let w=wren(0,0,.18,u>.85?'wide':'panic',{pose:act(leanIn,[.04,framePose(1.83,-.22,-.42,-.62)],[.27,{N:[-.56,.58,.06],A1:[.5,.14,.14,1.14]}],[.43,{S:[-.19,.24,.04],N:[-.33,.84,.04]}],[.59,tuck],[.78,{...framePose(1.48,.21,-.15,-.32),A0:[.42,.36,0,.84]}],[.91,{N:[-.42,.22,.2]}]),blow:-breath*.51,blink:breath>.7})
 PP[WR+'hood0'].g.rotation.x=.47*breath;hoodPull(w,1-E(.02,.21)+breath)
 gus(0,-3.3,{k:1.28,y:-2.7*(1-rise),pitch:.2+.37*breath,nod:-.5-1.13*breath})
 BL(0xffbd77,12,[0,5,2]);if(k===0)track(0,0,10.8,.25,4.6,.3)
 else if(k===1)C(-1,6,7,.1,7,-2,7.63-v)
 else{let h=headPos(w);breathP(h.x,h.y+.33,h.z);F(WR,6.88,{a:-.42,roll:.08*breath})}},
()=>{town('sunset');let d=dt*4.81,z=d-5
 for(let j of sides){let a=j<0?.09:.29,f=E(a,a+.35),id=j<0?7:13
 A(id,j*(1.8+3*f),j*2-2,-j*.62,'panic',{pose:mix(full(tuck),full(toss),tossAt(a,a+.45)),y:1.58*tossAt(a,a+.43)})
 ;(j<0?dog:spider)(j*(2.85+4*f),-6,1.09,{lean:-j*.28*f,sq:-.28*pulse(a,a+.22,a+.45),y:tossAt(a,a+.53)})}
 dad(0,z,0,'smile',{pose:addP(go(DA,'strut',d),{N:[-.23,.58,.16],S:[-.08,.11,.03]},pulse(.16,.52,.93))});track(0,z,13.5-3.87*u,-.13+.26*u,3.82,.55)},
// 7
()=>{harbor(.14,1.1);pier.visible=false;let y=.32*sin(t*4),heave=E(.61,.92),crash=pulse(.33,.52,.66)
 put(rescue,-1,y,0,0,0,.07*sin(t*4)-.16*crash)
 let p=dad(-1,0,.88,'grit',{y:y+.24,pose:act(leanIn,[.05,framePose(1.63,-.24,.31)],[.16,leanIn],[.25,framePose(1.8,-.25,.33)],[.37,tuck],[.52,leanIn],[.63,{...framePose(1.65,-.27,.1),F0:[-.72,0,.5]}],[.83,fold])})
 let m=A(4,1.82-1.34*heave,2.75-1.47*heave,-.71,'panic',{y:y-3.74+4*heave,pose:mix(full(toss),full(tuck),heave),air:true})
 let end=headPos(m).add(V(0,-.62,0)),b=here(p,0,1.08,.39)
 for(let n of [0,1])reach(p,n,b.clone().lerp(end,.18+.33*pulse(.02,.54,.98,(dt*1.78+.5*n)%1)),V(sides[n],-.74,-.52))
 reach(m,0,end.clone().lerp(b,.29));rope(b,...[grip(p,0),grip(p,1)].sort((a,c)=>a.distanceTo(b)-c.distanceTo(b)),grip(m,0),end)
 jets([[2,-1,2,-.5,6+7*crash,1,.32,1.7]]);rainfall(0,1,4,12,12);hit(.45*span());oceanLight(1.7)
 if(!cutN(2))track(0,1,8.5,-.24,3.4,4.8,-.14)
 else track(.1,1,13.5-2*u,.38,2.31,2.15,.12*crash)},
()=>{town('sunset');let d=dt*4.1,z=d-8,k=cutN(2),a=pulse(.03,.38,.71)
 dad(0,z,0,'smile',{pose:addP(go(DA,'walk',d),{S:[-.11,.55,0],N:[.13,1,.06]},a)})
 let b=dt*7.3;wren(1.12,b-19,.01,'smile',{pose:addP(go(WR,'jog',b),{N:[-.28,-.51,0]},E(.43,.81))})
 gus(1,b-24,{run:true,k:.94});if(!k)track(-.52,z,10.5,.56,4.1,3.7)
 else track(.73,z-1,12.34,-.48,3.42,3.1)},
()=>{town();let poke=pulse(.09,.32,.51)
 let w=wren(1.52,0,-.67,'sad',{pose:act({},[.21,{...framePose(1.6,-.29,.07,-.35),A1:[.34,.82]}],[.46,leanIn],[.62,framePose(1.82,.14,.23,.45)])})
 let b=A(BO,-1.52,.28,.97,u>.4?'laugh':'smile',{pose:act({},[.02,leanIn],[.23,{S:[.35,.12,0]}],[.37,framePose(1.87,-.23,-.11)],[.54,{...framePose(1.46,.84,.06),A1:[.88,.08,1.45,1.57]}],[.76,{S:[.51,0,-.2]}]),talk:true})
 grab(b,0,world(w.zip),poke);broccoli(-2.45,-4,1.16,{laugh:true,sq:-.19*poke});gus(2.8,-5,{nod:-1.35,pitch:.41})
 track(0,.2,10.91-1.24*u,.1,3.2,3.14,-.04)},
// 10
()=>{inside();put(stool,-1.54,0,0);put(counter,.26,0,-1.47)
 let climb=E(.12,.39),w=wren(-2.57+1.19*climb,.61-.61*climb,1.07,'worry',{y:climb*1.35,pose:act({F0:[-.61,1.68,1.13],...framePose(1.53,.39,-.41)},[.11,{...leanIn,F1:[.51,.86,-.61]}],[.31,standP],[.47,framePose(1.91,-.16,-.27)],[.58,leanIn],[.74,{S:[.29,-.2,.05],N:[-.55,.26,.17],A1:[1.42,.6,.32,.91]}],[.9,{N:[-.4,.05,-.16]}]),talk:true})
 grab(w,0,V(-.86,2.34,-.45),pulse(0,.16,.43))
 let p=dad(1.57,-.35,-.94,'smile',{pose:act({},[.13,framePose(1.88,.12,.21,-.37)],[.46,{N:[.05,-.44,.09]}],[.72,{A1:[1.27,.3,.26,1.38]}])})
 mugAt(p,.12+.8*E(.45,1))
 if(!cutN(2))track(-.3,0,11.76,.21,3.66,4)
 else F(WR,5.72,{a:-.76,up:.61,side:.29,push:1})},
()=>{inside();let k=cutN(3),kneel=E(.27,.52),v=vN(3)
 let p=dad(1.29,-.6,-.87,u<.27?'wide':'worry',{pose:act({S:[-.13,0,0],N:[-.14,0,0]},[.06,{N:[.1,-.39,0]}],[.18,{S:[.09,0,.1],N:[.25,-.41,.08]}],[.29,fold],[.44,{S:[.45,.16,0],N:[.07,-.23,.14]}],[.63,{N:[.22,-.18,.07]}],[.76,{S:[.27,.12,.02]}],[.84,{S:[.42,.22,0]}],[.93,{N:[-.06,-.36,.11]}])})
 mugAt(p,1-E(.16,.35))
 let w=zipGirl(p,kneel,E(.44,.64),pulse(.67,.705,.766)+pulse(.823,.866,.932))
 if(!k)F(DA,5.82,{a:.56,dy:.12,push:1})
 else if(k===1)track(.02,0,9.62,.26,3.28,4)
 else C(2,3.21,6,-.52,2.36,.45,4.13-.61*v,-.07)},
()=>{inside();let w=wren(-1.28,.55,1.47,'sad',{pose:act({},[.08,framePose(1.82,-.1,-.32)],[.54,framePose(1.61,.17,.15)])})
 let p=dad(1.15,-.43,-.86,'worry',{pose:act(fold,[.08,{S:[.5,.22,-.11],N:[-.14,-.32,.14]}],[.34,{S:[.22,0,.04],N:[.24,-.61,.01],U:[.16,.19]}],[.56,{N:[-.12,.54,.04]}],[.76,{S:[.38,.11,0],N:[.05,-.34,.15]}]),talk:true,gaze:pulse(.46,.66,.85)})
 shoulders(p,w);F(DA,6.07,{a:.72,dy:.12,push:1.44,side:-.33})},
()=>{inside();let a=E(.09,.48),kick=pulse(.43,.65,.88)
 let w=wren(-1.29,.4,1-1.94*a,'sad',{pose:act({},[.09,framePose(1.78,-.13,.16,-.76)],[.26,{...framePose(1.84,.24,.21),U:[-.21,-.28],F1:[.61,.47,.22]}],[.4,{F1:[.61,0,.21],F0:[-.57,.42,-.6]}],[.51,{F0:[-.51,.64,1.33,-.59],S:[-.04,0,.18]}],[.7,{F0:[-.6,0,.4],S:[.29,.13,0]}])})
 let p=dad(1.55,-.72,-.84,'worry',{pose:act(fold,[.23,leanIn],[.48,{S:[.52,.29,.12],A0:[1.56,.13,0,.1]}],[.72,{S:[.05,0,0],A0:[.48,.23,.1,.27]}])})
 grab(p,0,headPos(w),.68*kick);track(-.11,0,11.9-.98*u,.12,3.41,2.44,-.05)},
// 14
()=>{town('night');put(casement,0,0,-1);let k=cutN(3),drop=E(.28,.46),d=10*max(0,(u-.53)*span()),z=1+E(.21,.43)+d
 let Q=act({...fold,F1:[.69,1.07,1]},[.04,{S:[.58,.26,-.29],F0:[-.66,.66,-.87]}],[.18,toss],[.37,tuck],[.47,leanIn])
 let w=wren(.1,z,0,'grit',{y:1.13*(1-drop)+.52*tossAt(.14,.41),pose:mix(Q,go(WR,'run',d),E(.5,.62))})
 grab(w,0,V(-1.71,1.05,.53),1-E(.15,.32));carry(w)
 let squeeze=pulse(.36,.59,.81),g=gus(0,-4+6.4*E(.47,.79)+7*E(.74,1),{k:1.05,run:true,nod:-1.21*squeeze,y:.87*tossAt(.48,.82)})
 g.scale.x*=1-.55*squeeze;g.scale.y*=1-.21*squeeze
 splash(0,2,.45);if(k===0)track(0,1,8.71,.39,3.23,3.84)
 else if(k===1)track(0,z,8.65,-.39,2.63,.92,-.069)
 else track(0,z,13.21,.11,4.13,2)},
()=>{harbor();let d=min(12,dt*8),z=8-d,k=cutN(2)
 let w=wren(0,z,PI-.43*E(.42,.75),'wide',{pose:mix(go(WR,'run',d),act(tuck,[.51,leanIn],[.63,{...framePose(1.89,-.16,-.48,.21),A1:[2.53,.37,0,.3]}],[.82,{N:[-.31,-.24,.08],A1:[2.28,.41,.05,.36]}]),E(.44,.6))})
 carry(w);gus(-1,z+5,{run:true,yaw:PI})
 if(k)C(5.4,4.24,z+13,0,9,-10,29-4*vN(2),-.043)
 else track(0,z,9.16,2.32,3.08,1.62,-.08,7)},
()=>{harbor(.51);let a=E(.57,.89),d=min(3.09,dt*2.8),z=-3-d
 let w=wren(0,z,PI-PI*a,'worry',{pose:over(go(WR,'sneak',d),act({N:[.28,.34,0]},[.13,{A0:[1.54,.74,.02,.5],N:[.26,-.47,.14]}],[.26,{A0:[1.25,.08,1.38,1.28]}],[.39,{A0:[1.1,1.29,0,.23],N:[-.12,-.65,.05]}],[.54,{...tuck,F1:[.7,.66,.31]}],[.72,standP],[.82,leanIn]),.49+.51*a)})
 carry(w);mist(5,.13,z-.83);gus(0,z+6,{eyes:3,nod:-1.33})
 track(0,z,8.82-.94*u,2.48+u*.95,2.77,1.66+2*u,.073,6)},
()=>storm(false),
()=>{harbor(.54);let v=1-E(.04,.23)+pulse(.26,.29,.34),strike=pulse(.43,.54,.63)
 let w=wren(0,0,.03,'panic',{pose:act({A1:[1.7,.39,.26,.67]},[.04,{S:[.31,.23,0],N:[.11,.3,.1]}],[.19,{A1:[2.31,.18,.39,.51]}],[.27,{A1:[.87,.32,0,.28]}],[.34,{A1:[1.72,.19,.22,.62],A0:[2.41,.27,0,.42]}],[.47,leanIn],[.6,{N:[.18,.12,0],U:[.13,.13]}],[.74,{S:[.19,0,.09],N:[.27,0,.09]}])})
 let close=E(.58,.84);grab(w,1,here(w,.17,1.82,1.32),close);let h=carry(w,1,v)
 grab(w,0,h.clone().add(V(-.45,-.71,.05)),max(strike,close));hit(.53*span(),.42)
 oceanLight(.79);if(!cutN(2))track(.33,0,8.6,-.26,2.77,3.36)
 else F(WR,6.57,{dy:.21,a:.31})},
()=>{harbor(.28);hemi.intensity=.21;sun.intensity=.25
 let w=wren(0,0,-.19,'wide',{pose:act({...tuck,S:[.29,0,0]},[.07,{S:[.06,0,0],N:[.07,0,0],U:[.19,.23]}],[.32,{N:[-.14,.34,.09]}],[.54,{N:[-.23,.76,.12],S:[-.06,.31,0]},.61],[.77,{N:[-.37,1.04,.06]},.65]),blink:false,blow:-.31*tossAt(.05,.67),gaze:E(.2,.68)})
 grab(w,1,here(w,.13,1.51,1));carry(w,1,0);gus(0,-3.34,{eyes:E(.18,.68),nod:-1.33,pitch:.28})
 let h=headPos(w);breathP(h.x-.49,h.y,h.z);BL(0x90b7ff,4,[0,3,3])
 track(0,0,7.35-1.3*u,.09,4.03,3.33,-.055,7)},
// 20
()=>{harbor();let d=dt*11.9,z=d-12
 let p=wren(0,z,0,'shock',{pose:over(go(WR,'sprint',d),tuck,1-E(0,.19)),speed:1})
 if(u<.1)carry(p,1,0);else put(lanterns[0],1,.75+2.31*(1-E(.1,.63))+.51*tossAt(.63,.86),-11+2*E(.1,.61),0,0,-1.66*E(.1,.71))
 gallop(0,z-6,d);BL(0xbadfff,13,[0,4,z+3]);track(0,z,9.13-.92*u,-.38+.55*u,2.91,.41,.069,7)},
()=>{harbor();let d=dt*11,z=-15+d,k=cutN(3),g=z-8+4.16*u
 wren(0,z,0,'panic',{pose:addP(go(WR,'sprint',d),{N:[-.17,.94,.11],S:[-.14,.54,0]},E(.46,.87))})
 gallop(0,g,d);BL(0xaecfff,15,[0,4,z+2])
 if(!k)track(0,z,4.84,-.91,1.34,.51,-.14,5)
 else if(k===1)track(.08,g,5.36,.23,5,4.1,.09,6)
 else track(.24,z,9.73,-.41,4,4.8,-.06,6)},
()=>{harbor(.22,.84,-7)
 let v=clamp((u-.06)/.47),d=8*v+1.76*(v-.5)**3+max(0,u-.53)*16.1,z=-12+d,k=cutN(3),roll=E(.51,.7),jump=3.14*4*v*(1-v)
 put(farPier,0,0,-2)
 let Q=act(tuck,[.026,toss,1.75],[.26,{N:[.23,.32,0],F1:[.76,.86,-1.3],A0:[1.49,.3,0,.32]}],[.43,tuck,1.81],[.63,fold],[.74,{...framePose(1.04,-.58,.4),F0:[-.61,0,-1.16,1.13],F1:[.61,0,-1.16,1.13],A0:[.12,1.1],A1:[.2,1.43]}],[.91,leanIn])
 let r=roll*TAU,h=1.86
 wren(0,z-h*sin(r),0,'grit',{pose:Q,y:jump+h*(1-cos(r)),gx:r,air:true})
 let smash=E(.826,.94);chains(smash);gallop(0,z-4.3,d);splash(0,-3.7,.53);splash(0,.41,.855,2.4,.8)
 BL(0xd9f4ff,17,[1,4,z+3]);track(0,z,[11,10.43,10.35][k],[1.31,.68,.18][k],jump*.66+3.44,[1,6,1.27][k],-.09,9)},
()=>{harbor(.22,.73,1.63);let d=5*(1-(1-clamp(u/.39))**2),z=d-3.59,v=E(.53,1),a=pulse(.27,.55,.76)
 let Q=mix(go(WR,'sprint',d),act(fold,[.16,{...framePose(1.53,-.37,.19),F1:[.6,0,1.11]}],[.32,{S:[.1,0,.18]}],[.48,leanIn],[.62,toss],[.8,tuck]),E(.1,.34))
 Q=over(Q,flail(t*1.7,WR),.38+.62*a)
 wren(0,z+2.36*v,0,'panic',{pose:Q,gx:.72*a+1.24*v,y:-3.47*v*v,air:v>0})
 gallop(0,z-6+u*2.14,d);BL(0xccefff,16,[0,4,4]);splash(0,1,.3)
 if(!cutN(2))track(0,z,9,.69,2.47,2.19,-.12)
 else C(.21,11,4,0,0,2.31+v,11.7-2*v,-.16*u)},
()=>caught(E(.02,.23),0),

]
function pre(time){
 setup(time);window.steps={};S[i]()
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}
}
window.frame=time=>{pre(time);return render()}
