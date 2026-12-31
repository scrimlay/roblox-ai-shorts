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
 z=-17+12*v
 ;[7,13,17,10,6].forEach((id,k)=>{let D=(11+k*.51)*v;A(id,(k%3-1)*3.1,-13+floor(k/3)*4+D,0,'shock',{pose:k%2?over(go(id,'run',D,k*.31),flail(t,id)):go(id,'sprint',D,k*.31)})})
 chicken(-3,z-3,1.4,runner(d));dog(2,z-1,1.33,runner(d+1));spider(.4,z-7,1.5,runner(d+2));track(0,z+4,15.5,.24,3.9,2,-.075,12)
 }else{
 let D=v*3,z=D-3
 wren(0,z,0,'smile',{pose:addP(go(WR,'walk',D),{N:[-.11,.8-.1*v,.12]},pulse(.03,.47,.95,v)),blink:false})
 gus(.13,z-3.7,{k:1.18,nod:-.65+.44*tossAt(.26,.8,v),pitch:.37,hands:[V(-2,3.6,z-2),V(2.4,4.1,z-2)]})
 for(let j of sides)A(j<0?7:13,4.3*j,z-9+v*12,0,'panic',{pose:over(go(j<0?7:13,'sprint',v*15),flail(t,j+2))})
 track(0,z,11.72-.84*v,-.11,4,2)
 }}

function mugAt(p,f){
 let h=headPos(p).add(V(-.48,-.48,1.19))
 grab(p,1,h.clone().add(V(.43,0,0)),f)
 putAt(cup,grip(p,1).add(V(-.4,0,.06)),.44*f,0,.08)
}
function shoulders(p,w){for(let n of [0,1])grab(p,n,here(w,sides[n]*1.26,1.35,.25))}
function zipGirl(p,amt,up,pull){
 let w=wren(-1.39,.25,.72,'worry',{pose:act({},[.15,framePose(1.93,-.08,-.17,.39)],[.39,framePose(1.81,.11,.39,.23)],[.62,framePose(1.88,-.16,.31)],[.85,framePose(1.9,0,-.17,.31)]),check:1-up+.5*pull,y:.19*pull})
 grab(p,0,world(w.zip).add(V(.2,-.5,.12)),amt,V(-1,-.79,-1));return w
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
const eyeBeams=each(6,()=>item(g=>{let o=mesh(g,0,0,15,new T.CylinderGeometry(3.1,.22,30,24,1,true),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.2,color:0xffdf88,side:T.DoubleSide,fog:false}),false);o.rotation.x=PI/2}))
const pudl=item(g=>{let o=cyl(g,0,0,0,1.5,.05,mat(0x78bfe8,.08,.2));o.scale.z=.55})
const climbButtons=each(7,()=>item(g=>{let o=cyl(g,0,0,0,.42,.24,brass);o.rotation.x=PI/2}))
const clock=item(g=>{let o=cyl(g,0,0,0,.95,.24,walnut);o.rotation.x=PI/2;o=cyl(g,0,0,.08,.8,.2,cream);o.rotation.x=PI/2;g.hands=G(g,0,0,.22);box(g.hands,0,.26,0,.09,.55,.05,night);box(g,.18,0,.2,.4,.09,.05,night)})
function frontZ(g){return new T.Box3().setFromObject(g.children[0]).max.z}
function hugPair({kn=1,rush=1,back=1,lift=0,talk}){
 let dx=.9*back*(1-lift*.4),x=.95+dx*.5
 let p=dad(x,-.2-.3*back,-.85,lift>.5?'joy':'cry',{tear:true,talk:talk===DA,pose:mix(full({S:[-.12,0,.05],N:[.1,-.15,.14],F0:[-.7,0,.3],F1:[.7,0,-.3]}),addP(act({...fold,A0:[1.4,.9,0,.3],A1:[1.4,.9,0,.3]},[.13,{S:[-.3,.05,0],N:[-.1,0,.1]},1.5],[.32,{S:[.3,-.05,.08],N:[.1,-.2,.18]}]),{}),kn)})
 let sp=.35*sin(lift*PI)*sin(u*20),w=wren(lerp(-3.4,x-1.55,rush),lerp(1.8,.55,rush)-.1*back,.95,lift>.4?'smile':'cry',{y:.3*tossAt(.03,.16)+1.05*lift,air:rush<1||lift>.1,gz:sp*.4,pose:mix(go(WR,'run',rush*3),act(leanIn,[.12,{S:[.2,.1,0],N:[-.05,.1,-.16]}],[.6,{...toss,A0:[1.5,.3],A1:[1.5,.3],S:[.05,0,0],N:[-.05,.1,-.14]}]),E(.08,.18))})
 let g=E(.08,.18);grab(p,0,here(w,.15,1.15,-.66),g);grab(p,1,here(w,.75,1.7,-.5),g);grab(w,1,here(p,-.2,1.7,-.62),g*.9);grab(w,0,here(p,-1.15,1.5,.1),g*.8)
 hit(.13*span(),.5);BL(0xffd2ac,14,[.3,5,5]);guard(-3.6,-5,.95,{nod:-.9+.2*sin(t*6)})
}
// ---- 013: stone
const NE=21,MU=22,GD=1,BELL=7
const stoned={}
// level is measured along `n` (actor space) from the feet: everything below it is rock
function stone(id,level,n=[0,1,0]){
 let p=cast[id],Z=stoned[id]
 if(!Z){Z=stoned[id]={P:{value:new T.Vector4(0,1,0,-99)},H:{value:0}};let M=new Map()
  let conv=m=>{if(!m||!m.isMeshStandardMaterial)return m;if(M.has(m))return M.get(m);let c=m.clone();M.set(m,c)
   c.onBeforeCompile=sh=>{sh.uniforms.stP=Z.P;sh.uniforms.stH=Z.H
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 stW;').replace('#include <project_vertex>','#include <project_vertex>\nstW=(modelMatrix*vec4(transformed,1.)).xyz;')
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 stW;uniform vec4 stP;uniform float stH;
float stR(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float stN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(stR(i),stR(i+vec3(1,0,0)),f.x),mix(stR(i+vec3(0,1,0)),stR(i+vec3(1,1,0)),f.x),f.y),mix(mix(stR(i+vec3(0,0,1)),stR(i+vec3(1,0,1)),f.x),mix(stR(i+vec3(0,1,1)),stR(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float n=stN(stW*3.3)*.6+stN(stW*11.)*.4,d=stP.w-dot(stP.xyz,stW)+(n-.5)*.5,k=smoothstep(-.03,.03,d),l=dot(diffuseColor.rgb,vec3(.3,.59,.11));
vec3 g=vec3(.30,.33,.37)*(.45+1.05*sqrt(l))*(.72+.55*n);diffuseColor.rgb=mix(diffuseColor.rgb,g,k);
float e=exp(-abs(d)*13.);diffuseColor.rgb+=e*vec3(.16,.17,.18);totalEmissiveRadiance+=e*stH*vec3(1.,.55,.16);
float c=abs(stN(stW*2.1+7.)-.5);totalEmissiveRadiance+=k*stH*smoothstep(.03,.0,c)*vec3(1.,.6,.2);}`)}
   c.customProgramCacheKey=()=>'stone';return c}
  p.g.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(conv):conv(o.material)});p.skin=M.get(p.skin)||p.skin}
 let q=new T.Quaternion();p.g.getWorldQuaternion(q);let v=V(...n).normalize().applyQuaternion(q)
 Z.P.value.set(v.x,v.y,v.z,v.dot(p.g.position)+level*p.K);Z.H.value=0;return Z}
const heat=(id,v)=>stoned[id].H.value=v

function rock1(id,x,z,yaw,e,q={}){let p=A(id,x,z,yaw,e,{blink:false,...q,still:true});p.hair.tail.rotation.set(0,0,0);p.hair.root.rotation.z=0;stone(id,q.lvl??99);return p}
function nell(x,z,yaw,e,q={}){let p=A(NE,x,z,yaw,e,q);stone(NE,q.lvl??-99,q.n);return p}
const mumP=full({H:[0,1.93,0],S:[.1,0,.05],N:[.3,-.24,.1],F0:[-.6,0,.12],F1:[.6,0,-.14]})
const curl=(p,w=0)=>{grab(p,0,here(p,.5,.86+w,1.2));grab(p,1,here(p,-.5,.66+w,1.34));p.g.updateMatrixWorld(true)}
function mum(e='smile',q={}){let p=q.lvl===undefined||q.lvl>50?rock1(MU,q.x||0,q.z||0,q.yaw||0,e,{pose:mumP,...q}):A(MU,q.x||0,q.z||0,q.yaw||0,e,{pose:mumP,...q});if(q.lvl!==undefined)stone(MU,q.lvl);if(!q.free)curl(p,q.w||0);return p}
const babe=item(g=>{let o=ball(g,0,0,0,1.75,.92,.95,0xc4ece0);o.rotation.z=.1;ball(g,-.72,.2,.1,.86,.84,.82,mat('#ffcfa3'));ball(g,-.86,.44,.02,.72,.5,.76,0x7a3416);ball(g,-.3,0,0,.3,.96,.99,0xfff6e0)
 for(let j of sides){let e=ball(g,-.72+j*.17,.2,.5,.15,.045,.05,0x130d18);e.rotation.z=j*.1}ball(g,-.72,.06,.53,.12,.05,.04,0xc05548)})
const inArms=(p,o=babe,k=1,rz=0)=>{let v=here(p,-.02,1.22,1.12);put(o,v.x,v.y,v.z,-.35,p.g.rotation.y,.14+rz,k*p.K);return v}
const walker=item(g=>{for(let j of sides){beam(g,[j*.95,2.2,-.5],[j*1.02,.25,-.5],.13,0xb9c4cc);beam(g,[j*.95,2.2,.4],[j*1.02,.25,.6],.13,0xb9c4cc);beam(g,[j*.95,2.2,-.5],[j*.95,2.2,.4],.15,0xc42243);beam(g,[j*1.02,.08,-.95],[j*1.02,.08,1.05],.2,oak)}beam(g,[-.95,1.6,.45],[.95,1.6,.45],.12,0xb9c4cc);ball(g,.5,2.35,.4,.34,.3,.34,0xffc84f)})
function gramps(x,z,yaw,e,q={}){let r=.13*sin(t*5.5),p=A(GD,x,z,yaw,e,{pose:addP(q.pose||full(framePose(1.72,.34,-.2)),{H:[0,-.05*abs(sin(t*5.5)),r*1.2],S:[r,0,0],N:[-r*.7,0,0]}),...q,...(q.pose?{pose:addP(q.pose,{H:[0,0,r*1.2],S:[r,0,0],N:[-r*.7,0,0]})}:{})})
 let w=1.62;put(walker,x+w*sin(yaw),.1,z+w*cos(yaw),r,yaw,0,1.12);for(let n of [0,1])if(!(q.freeHand===n))grab(p,n,walker.localToWorld(V(sides[n]*.95,2.3,-.15)));return p}
const jogOn=(id,sp=9,ph=0)=>addP(going(id,'jog',t*sp,ph),{})
const bed=n=>item(g=>{box(g,0,.62,0,2.9,.5,5.2,oak,.08);box(g,0,1.02,.1,2.7,.5,4.9,cream,.2);box(g,0,1.5,-2.75,3,3,.3,walnut,.12);box(g,0,1.36,-1.8,2,.34,1.1,0xffffff,.16);for(let j of sides)for(let l of sides)box(g,j*1.2,.2,l*2.3,.28,.5,.28,walnut);box(g,0,1.31,1.2,2.76,.16,2.6,[0xff7a1a,0x3f8fe0,0xe85a92][n],.07)})
const beds=[0,1,2].map(bed)
const tramp=item(g=>{let o=mesh(g,0,1.1,0,new T.TorusGeometry(2.5,.2,10,40),0x2f8fe0);o.rotation.x=PI/2;g.m=cyl(g,0,1.08,0,2.42,.06,0x20242e);for(let k=0;k<6;k++)cyl(g,2.4*cos(k*TAU/6),.55,2.4*sin(k*TAU/6),.1,1.1,0xb9c4cc)})
const skates=[0,1].map(()=>item(g=>{box(g,0,.12,.1,.7,.12,1.35,0xe85a92,.04);for(let j of sides)for(let l of sides){let o=cyl(g,j*.3,-.1,l*.45+.1,.19,.17,0xffc84f);o.rotation.z=PI/2}}))
const basin=item(g=>{cyl(g,0,.35,0,3.1,.7,rock);cyl(g,0,.72,0,2.75,.06,mat(0x4db5ec,.1,.1));let o=mesh(g,0,.72,0,new T.TorusGeometry(2.95,.24,10,44),0xb9bec4);o.rotation.x=PI/2;cyl(g,0,.8,0,1.25,.8,0x9aa1a8)})
const coats=[0xe8574a,0x3f8fe0,0xffc84f,0x58b368].map(c=>item(g=>{box(g,0,-.75,0,1.35,1.5,.42,c,.14);for(let j of sides)box(g,j*.8,-.62,0,.4,1.25,.36,c,.12).rotation.z=j*.22;box(g,0,-.04,0,.8,.18,.5,cream,.06)}))
const tape=item(g=>{for(let j of sides)cyl(g,j*3.2,2,0,.13,4,0xc9252f);g.a=box(g,-1.6,3,0,3.2,.34,.05,0xff3b4e,.02);g.b=box(g,1.6,3,0,3.2,.34,.05,0xff3b4e,.02);box(g,0,6.2,0,7,1.1,.2,0xffffff,.05);for(let k=0;k<14;k++)box(g,-3.25+k*.5,5.95+.5*(k%2),.12,.5,.5,.05,0x15131c,.01)
 for(let j of sides)cyl(g,j*3.2,5,0,.13,3,0xc9252f)})
const cups=[0,1,2,3,4].map(()=>item(g=>{cyl(g,0,0,0,.42,.16,walnut);cyl(g,0,.28,0,.1,.5,brass);let o=ball(g,0,.85,0,.86,.9,.86,brass);for(let j of sides)mesh(g,j*.5,.88,0,new T.TorusGeometry(.2,.06,8,16),brass)}))
const crate=item(g=>{box(g,0,.55,0,2.6,1.05,1.6,oak,.07);for(let j of sides)box(g,j*1,.55,0,.16,1.14,1.68,walnut);beam(g,[-1.4,1.35,-.2],[1.6,.95,.3],.34,walnut)})
const bowl=item(g=>{let o=ball(g,0,0,0,.95,.6,.95,0xe8574a);for(let k=0;k<9;k++)ball(g,.26*cos(k*2.4),.22+.05*(k%3),.26*sin(k*2.4),.24,.16,.24,0xffe08a)})
const hg=add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xff8a3a,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending})),0,0,0),hg2=add(s,new T.Sprite(hg.material.clone()),0,0,0)
const beat1=()=>{let q=(dt%.92)/.92;return exp(-9*q)+.65*(q>.26?exp(-9*(q-.26)):0)}
const thump=(o,p,k)=>{o.visible=true;o.position.copy(here(p,.2,1.15,.7));o.scale.setScalar((1.5+1.8*beat1())*k);o.material.opacity=.35+.6*beat1()}
const gale=(rain=1,v=19)=>{town('night');if(rain)rainfall(0,0,3,v,22);BL(0x9db8ff,14,[-2,6,8]);rim.intensity=4.5;sun.color.set(0x9fb4e8);sun.intensity=1.5}
const flashy=(a)=>{fx.flash.value=.32*boom(a)}
// Nell carried sideways like a baby; g = 0 on the ground, 1 in the arms
function carried(e,lvl,q={}){let m=q.m,b=1.12,P=here(m,1.95,-.6,1.55),p=nell(P.x,P.z,m.g.rotation.y,e,{y:P.y+(q.dy||0),gz:b,air:true,lvl,sit:[1.15,.95],knee:[1.35,1.2],pose:addP({...standP,A0:[.9,.1,.5,1.5],A1:[.9,.1,.6,1.5],N:[-.05,-.12,-.5],S:[.12,0,-.1]},q.add||{}),blink:q.blink,gaze:q.gaze,tear:q.tear,still:q.still})
 p.legs[0].updateMatrixWorld(true);grab(p,1,here(m,1.7,.1,2.3),.95);grab(p,0,here(m,-.2,.1,2.3),.9);p.g.updateMatrixWorld(true);stone(NE,lvl);return p}
// a neighbour hugging a statue: `th` 0 rock .. 1 warm
function thaw(a,b,x,z,yaw,th,ph=0){let c=cos(yaw),sn=sin(yaw),w=(u,v)=>[x+u*c+v*sn,z-u*sn+v*c],[ax,az]=w(-.05,1.0*sizes[a]),[bx,bz]=w(.05,-1.05)
 let sway=.06*sin(t*4+ph),L=lerp(5.6,-.6,th),B=(th<.02?rock1:A)(b,bx,bz,yaw,th>.45?'joy':'sad',{pose:full({S:[.1,0,sway*th],N:[.1,.3,.1],A0:[1.2,.35,.1,.6],A1:[1.2,.35,.1,.6]})});stone(b,L);heat(b,th>0&&th<1?1.6:0)
 let p=A(a,ax,az,yaw+PI,'laugh',{pose:full({S:[.16,0,sway],N:[.05,-.35,.16],A0:[1.3,.5,.1,.5],A1:[1.3,.5,.1,.5],H:[0,1.92,.1]}),y:.28*abs(sin(t*6+ph))*th})
 if(th>.4){let f=E(.4,.7,th);for(let n of[0,1])grab(B,n,here(p,-sides[n]*.6,1.2,-.6),f)}for(let n of [0,1])grab(p,n,here(B,-sides[n]*.7,1.35-.4*n,-.6),.95);return[p,B]}
