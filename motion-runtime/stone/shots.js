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
for(let id of [NE,MU,BELL,9,2,3,5,10,13,17,12]){A(id,0,0);stone(id,-99)}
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
const S=[
// 0 run, or this happens
()=>{town();let d=dt*12;if(u<.42){let v=u/.42,z=-13+d
 ;[6,13,17,10,12].forEach((id,k)=>A(id,[-3,3,-1.7,2,.3][k],z-3-1.7*k+.6*sin(dt*4+k),0,'panic',{pose:k%2?over(go(id,'sprint',d,k*.3),flail(t,id)):go(id,'sprint',d,k*.3),blink:false}))
 nell(-.2,z+.6,0,'grit',{pose:addP(go(NE,'sprint',d),{N:[0,.5*sin(v*5),0]}),blink:false});track(-.1,z,10.6-2*v,.2-.3*v,3.4,1.1,.05*sin(v*6),9)}
 else{let v=(u-.42)/.58,L=lerp(-.3,6.2,E(.18,.86,v)),live=1-E(.6,.75,v)
 for(let [id,x,k] of [[6,-4.6,0],[13,4.6,4],[10,-4.2,9]])A(id,x,-12+k+v*17,0,'panic',{pose:over(go(id,'sprint',v*17,k),flail(t,id))})
 let p=A(9,.1,2,0,v>.2?'panic':'worry',{still:true,blink:false,pose:mix(full({...framePose(1.9,.3,.3),A0:[1.2,.1,.8,1.9]}),play([[0,leanIn],[.14,{...framePose(1.7,.45,.35),A0:[.9,.3,.6,.7],A1:[.9,.3,.6,.7]},1.6],[.55,{S:[-.25,.35,.1],N:[-.3,.3,.1],A0:[2.4,.6,.2,.7],A1:[2.1,1,.2,.9]},1.5]],v*1.8),1)})
 stone(9,L);hit(1.75,.35);track(0,2,9.4-2.6*v,-.25+.25*v,3.5+.6*v,2.2,-.05*v,10)}},
// 1 nobody ever stops
()=>{town();let v=u,z=-9+dt*6
 for(let [id,x,b,kind,ph] of [[17,-1.9,1,'strut',0],[3,1.9,2.4,'jog',.3],[8,-.1,-1.6,'run',.6],[16,3.2,-3,'jog',.1],[4,-3.3,-3.6,'run',.8],[15,.9,-5,'run',.2]]){let D=dt*6
 A(id,x,z+b,0,id==17?'smug':'smile',{pose:addP(go(id,kind,D*(kind=='strut'?1.25:1),ph),{N:[0,.5*sin(t*3+ph*9),0]}),y:id==8?.5*abs(sin(t*6)):undefined})}
 track(0,z,13.4-1.6*v,.3-.45*v,3.7,1.5,.03)},
// 2 eating, homework
()=>{town();if(u<.4){let v=u/.4,d=dt*9,z=-9+d
 let p=nell(0,z,0,'laugh',{pose:addP(go(NE,'run',d),{N:[.12*sin(t*16),0,0]})});let m=headPos(p).add(V(0,-.5,.75)),q=abs(sin(t*9))
 grab(p,0,here(p,-.35,1.15,1.35));let h=grip(p,0);put(bowl,h.x+.25,h.y+.2,h.z+.25,.3*sin(t*13),0,.2*sin(t*11),1);grab(p,1,V(h.x+.5,h.y+.5,h.z+.3).lerp(m,q))
 extras.slice(0,6).forEach((o,n)=>{let f=(dt*2+n/6)%1;put(o,h.x+(n%3-1)*.8*f,h.y+.4+2.4*f-3*f*f,h.z-3*f,t*9,n,t*7,.28)})
 A(3,-2.5,z-3,0,'panic',{pose:over(go(3,'sprint',d),flail(t,3))});track(0,z,8.6-v,.3,3.1,1.8,.05,9)}
 else{let q=(dt*1.35)%1,h=4*q*(1-q),q2=(dt*1.35+.5)%1,h2=4*q2*(1-q2);put(tramp,0,0,1);tramp.m.scale.y=1;tramp.m.position.y=1.08-.2*(h<.15||h2<.15?1:0)
 let a=nell(-1.05,1,.35,'smile',{y:1.15+2.6*h,air:true,sq:-.16*(h<.12),pose:mix(full(tuck),full({...toss,A0:[.7,.1,.6,1.2],A1:[2.4,.9,0,.2]}),h)});let b=A(BO,1.1,.8,-.35,'laugh',{y:1.15+2.4*h2,air:true,gx:-(q2)*TAU,pose:mix(full(toss),full(tuck),h2)})
 let g=here(a,-.3,.1,1.7);put(extras[0],g.x,g.y,g.z,-.9,0,.2,1.5);extras.slice(1,11).forEach((o,n)=>put(o,3*sin(n*2.3+t*.6),2.5+n*.42+.5*sin(t*4+n),-.6+1.8*cos(n*1.7),t*2+n,n,t+n,1.1))
 track(0,1,11-1.2*u,-.25+.3*u,3.9,1.1,-.05,11)}},
// 3 teacher on skates
()=>{town();let z=-12.5+dt*5.4,crash=E(.66,.76),a=t*11,x=1.1*sin(dt*4)
 let slip=.5*sin(dt*9),p=A(2,x,z,.35*sin(dt*5),crash>.3?'shock':'panic',{y:.32+1.9*tossAt(.66,.98),air:u>.66,gx:-1.75*crash,blink:false,pose:over(full({...framePose(1.6,.3*sin(dt*9),-.2,0,.3*sin(dt*7)),F0:[-.6-.35*slip,.25*max(0,slip),.95*slip],F1:[.6-.35*slip,.25*max(0,-slip),-.95*slip]}),flail(t*.8,2))})
 for(let n of[0,1]){let w=world(p.ankle[n]);let q=skates[n];put(q,w.x,w.y-.55,w.z,0,0,0,1);p.ankle[n].getWorldQuaternion(q.quaternion);q.position.copy(p.ankle[n].localToWorld(V(0,-.6,.12)))}
 ;[13,15,20].forEach((id,k)=>A(id,[-2.7,2.8,-1.2][k],z-4.4-k*.6,0,k==1?'laugh':'shock',{pose:addP(go(id,'jog',dt*5.6,k*.3),{N:[-.1,.2*sin(t*4+k),0]})}))
 extras.forEach((o,n)=>{let f=dt-2.1-.02*n;if(f>0)put(o,x+3.4*sin(n*5)*f,3+7*f-9*f*f+n*.05,z+2*cos(n*3)*f,t*4+n,n,t*3)})
 hit(3.02,.9);track(x*.6,z,11.6-1.4*u,-.3+.4*u,3.5,1.7,.09*sin(dt*4),10)},
// 4 popcorn beds
()=>{inside();[[-3.1,GD],[0,NE],[3.1,BO]].forEach(([x,id],n)=>{let c=(dt*1.9+n*.37)%1,h=4*c*(1-c),j=.1*abs(sin(t*23+n*2));put(beds[n],x,j,-.4,.035*sin(t*29+n),0,.05*sin(t*25+n))
 let q={y:1.55+(1.4+1*(n==1))*h,gx:n==1?-.3+.2*h:-PI/2+.9*h*(n-1||.6),gz:.4*sin(dt*5+n)*h,air:true,pose:over(mix(standP,full(toss),h),flail(t*.7,n),.5*h),blink:n!=1?undefined:true}
 let z=1.55;if(id==NE)nell(x,z,0,'grit',q);else A(id,x,z,0,id==GD?'still':'panic',q)
 extras.slice(n*4,n*4+4).forEach((o,m)=>{let f=(dt*1.9+m*.25+n*.2)%1;put(o,x+(m-1.5)*.8,1.7+5*f-4.6*f*f,-1.6+f,t*6+m,m,t*4,.5)})})
 HL(V(0,6,5),7,0xffd2a0);quake=.05;C(2.4-3*u,8.2,11.4,0,3.5,-.2,11.8,.06*sin(t*3))},
// 5 ten seconds
()=>{town();let p=nell(0,1.5,.12,'worry',{pose:addP(jogOn(NE),{N:[.05,.25*sin(dt*4),0]}),blink:false});grab(p,0,here(p,-.35,1.25,1.35));grab(p,1,here(p,.35,1.25,1.35));let h=grip(p,0).lerp(grip(p,1),.5);put(clock,h.x,h.y-.42+.05*pulse(0,.1,.3,(dt*4)%1),h.z+.5,-.25,.1,.07*sin(t*32),.74);clock.hands.rotation.z=-floor(dt*4.4)*TAU/10-.12*pop(0,(dt*4.4%1)/4.4)
 A(5,-3,-1+6*u,0,'panic',{pose:go(5,'sprint',6*u*1.5)});A(12,3,-5+8*u,0,'panic',{pose:over(go(12,'sprint',8*u),flail(t,12))});track(0,1.5,7.4-2.1*u,-.2+.25*u,3.15,2.6,.04*sin(t*3),9)},
// 6 the sneeze
()=>{town();let L=lerp(-.4,6.4,E(.74,1)),v=u;for(let [id,x,b] of [[10,-3.2,-6],[6,4.8,-10]])A(id,x,b+14*u,0,'shock',{pose:go(id,'sprint',14*u)})
 let p=A(BELL,0,1.5,.2,v>.62?'cry':v>.3?'worry':'still',{blink:v>.55,still:v>.7,lip:v<.62&&v>.18?4:0,pose:act({...framePose(1.9,.05,0)},[.1,{S:[-.3,.1,0],N:[-.35,0,0],A0:[1.6,.2,.8,1.9],A1:[1.4,.5,.6,1.7]}],[.3,{S:[-.12,0,0],N:[-.1,0,0]}],[.42,{S:[-.55,.12,0],N:[-.6,0,.1],U:[.3,.3],A0:[2,.9,.2,1.5],A1:[1.9,1,.2,1.5]}],[.63,{...framePose(1.5,.5,-.2),A0:[-.9,.5,0,.2],A1:[-.8,.5,0,.2],F0:[-.7,0,.7],F1:[.7,0,-.7]},2.4])})
 stone(BELL,L);let q=dt-.65*span();if(q>0){let h=headPos(p);jets([[h.x,h.y-.4,h.z+.6,1,2,9,.25,.8]]);wave(h.x,h.y,h.z+1,q*2,4)}hit(.65*span(),.7);track(0,1.7,9.6-2.6*u,.55-.1*u,3.4,2.2,-.04,10)},
// 7 very nice fountain
()=>{town();put(basin,0,0,0);let p=rock1(BELL,0,-.35,.3,'cry',{y:1.2,blink:true,pose:{...framePose(1.5,.4,-.2),A0:[-.9,.5,0,.2],A1:[-.8,.5,0,.2],F0:[-.7,0,.5],F1:[.7,0,-.5]}}),h=p.head.localToWorld(V(0,-.35,.75))
 jets([[h.x,h.y,h.z,.8,2.2,5,.7,.8],[-2.6,.8,.6,.1,4,-.3,.7,.6],[2.6,.8,.6,-.1,4,-.3,.7,.6]]);let z=-9+17*u;nell(3.1,z,-.35*pulse(.2,.45,.8),'laugh',{pose:addP(go(NE,'run',17*u),{N:[0,-.7,0],A0:[1.3,.6]},pulse(.1,.5,.9))})
 A(16,-3.6,6-13*u,PI,'smile',{pose:go(16,'jog',13*u)});track(0,.4,12.6-2.4*u,.35-.5*u,3.8,2.6,.02,11)},
// 8 in the middle of town, my mum
()=>{town();mum();let D=dt*9;[[17,-2.9,-9],[13,2.9,-13],[4,-3.4,-16]].forEach(([id,x,b],k)=>A(id,x,b+D,0,'smile',{pose:go(id,'run',D,k*.3)}))
 A(12,3.3,9-D,PI,'worry',{pose:go(12,'sprint',D)});let z=8.6-dt*2.6;nell(-1.9,z,PI-.25*E(.4,.8),'sad',{pose:addP(go(NE,'jog',dt*2.6),{N:[-.2,-.35,0]},E(.2,.7))});motes(0,4,0,4,0xffe2a0,.5);C(3.5-3*u,2.1,16-4*u,-.2,3.3,0,11.8-3.2*u,-.02)},
// 9 when I was a baby
()=>{town();let p=mum();let z=-7;motes(0,4,1,3,0xffe2a0,.5);A(6,3.2,-14+dt*8,0,'smile',{pose:go(6,'run',dt*8)});F(MU,6.8-1.5*u,{a:-.55+.45*u,dy:.16,up:.2})},
// 10 she just got tired
()=>{town();mum('smile',{x:.2,z:-.4});let k=E(.3,.45);A(8,-2.05,1.5,.75,'smug',{pose:addP(over(jogOn(8,7),{A1:[1.3,1.1,.1,1.4]},k),{U:[.35*k,.35*k],N:[0,.5*sin(dt*5),.2*k]})})
 A(10,2.35,1.6,-.8,u>.45?'laugh':'still',{pose:addP(over(jogOn(10,7,.5),{A0:[2.1,.2,1,2]},pulse(.4,.6,.9)),{N:[-.5,0,.2],S:[-.3,0,0]},pulse(.4,.6,.9)),lip:pulse(.4,.6,.9)>.4?4:0})
 nell(-3.3+dt*.7,-3.4,.6,'sad',{pose:addP(go(NE,'walk',dt*1.4),{S:[.2,0,0],N:[.15,.4,0]})});track(.1,0,10-1.3*u,.15-.3*u,3.5,2.4,-.03)},
// 11 coats on her
()=>{town();let p=mum('smile',{z:-.3});[[13,-2.9,1.5,1],[12,3.3,.9,-1.1],[15,-.2,-2.9,0]].forEach(([id,x,z,y],n)=>{let a=.06+.24*n,f=E(a+.08,a+.28);let q=A(id,x,z,y,'laugh',{pose:addP(over(jogOn(id,7,n*.3),{A1:[2.6,.2,.1,.2],A0:[2.2,.3,.1,.4]},pulse(a-.1,a+.1,a+.35)),{S:[-.2,0,0]},pulse(a,a+.12,a+.3)),y:.8*tossAt(a,a+.3)})
  let from=grip(q,1),to=n==0?world(p.elbow[0][1]).add(V(-.25,.25,.1)):n==1?world(p.elbow[1][1]).add(V(.25,.25,.1)):world(p.hand[0]).add(V(-.3,.25,.3));from.lerp(to,f).y+=1.6*sin(PI*f);put(coats[n],from.x,from.y,from.z,(1-f)*5*f,.5*(n==0?1:n==1?-1:0),.5*sin(dt*9)*(1-f)+.1*wob(n),.92)})
 hit((.62)*span(),.1);track(.1,.3,11.6-.9*u,.12-.25*u,3.4,2.7,.03)},
// 12 your mum gave up
()=>{town();mum('smile',{x:1.5,z:-2.6});let w=world(cast[MU].hand[0]);coats.slice(0,2).forEach((o,n)=>{let h=world(cast[MU].elbow[n][1]);put(o,h.x,h.y+.2,h.z,0,.3,0,.9)})
 A(BO,-.7,1.4,.35,'laugh',{talk:true,pose:addP(act({},[.05,{S:[.35,.3,0],N:[-.1,-.2,0],A1:[1.55,.3,0,.05]},1.8],[.4,{S:[-.2,.2,0],A1:[1.5,.7,0,.1]}],[.62,{S:[.45,.3,.1],N:[-.2,-.2,.1],A1:[1.6,.3,0,0]},1.8]),{H:[0,-.12*abs(sin(t*9)),0]})});F(BO,7.2-1.3*u,{a:-.25,dy:.02,side:.5,roll:-.05})},
// 13 so I ran
()=>{let v=u;if(u<.24){town();mum('smile',{x:-1.2,z:-3.6});nell(0,1,.1,u<.12?'cry':'rage',{tear:u<.12,blink:false,pose:act(framePose(1.8,.28,.3),[.1,{S:[-.1,0,0],N:[-.15,0,0],U:[.2,.2]}],[.17,{...leanIn,S:[.5,.4,0]},1.8])});F(NE,6-3*u,{dy:.05,a:.1});return}
 town('sunset');let T0=dt-.97,h2=T0>1.55,tv=T0-(h2?1.55:0),d=tv*13,z=-14+tv*11,l=clamp(tv/1.55)
 for(let [id,x,b,sp] of h2?[[17,-3.1,6,6],[8,3.2,10,6]]:[[4,-3.1,5,6],[BO,3.2,8,6],[11,-3.6,11,6]]){let D=tv*sp;A(id,x,-14+b+D,0,'shock',{pose:addP(go(id,'sprint',D*1.4,b),{N:[0,-Math.sign(x)*.7,0]},pulse(.1,.6,1,l)),blink:false})}
 nell(0,z,0,'grit',{pose:go(NE,'sprint',d+(h2?20:0)),blink:false});linesOn=.45;if(!h2)track(0,z,8.6-l,.25-.5*l,2.9,.9,.07,8);else C(1.8*(1-l),.9,z+7.2,0,2.9,z,7.2-1.2*l,-.09)},
// 14 won every race, never sat down
()=>{if(u<.42){town();let v=u/.42,D=dt*12,z=-11+D,br=E(.62,.66,v),q=max(0,dt-.93);put(tape,0,0,1);tape.a.rotation.y=-1.2*br;tape.b.rotation.y=1.2*br;tape.a.position.z=tape.b.position.z=br*1.1;tape.a.position.x=-1.6-br;tape.b.position.x=1.6+br
 for(let [id,x,b] of [[4,-2.2,-3],[17,2,-4.4]])A(id,x,z+b,0,'worry',{pose:over(go(id,'sprint',D),flail(t,id))})
 nell(0,z,0,v>.6?'laugh':'grit',{pose:over(go(NE,'sprint',D),{A0:[2.8,.5,0,.1],A1:[2.8,.5,0,.1],S:[-.1]},E(.55,.7,v))});if(q>0)extras.forEach((o,n)=>put(o,4*sin(n*3)*(.3+q),4.6+3*q-4*q*q+sin(n),2+2*cos(n*2),t*6+n,n,t*5,.6));C(1.6,1.6,14,0,3.5,2,11.8-1.5*v,.04)}
 else{town('sunset');let v=(u-.42)/.58,no=E(.38,.5,v),z=1;put(stool,2.2,0,.2,0,0,0,.85)
 let p=nell(-.4,z,.1,no>.5?'mad':'smile',{pose:addP(jogOn(NE,10),{N:[0,.9*sin(dt*14)*no*(1-E(.85,1,v)),0],S:[-.15,0,0]})});for(let n of[0,1])grab(p,n,here(p,sides[n]*.95,.25,1.2));cups.forEach((o,n)=>{let h=here(p,n<3?(n-1)*.95:(n-3.5)*.95,(n<3?.35:1.0),1.35);put(o,h.x,h.y+.03*sin(t*17+n),h.z,0,n,.09*sin(t*11+n),.86)})
 A(GD,2.5,-1.5,-.5,'smile',{pose:addP(jogOn(GD,6),{A1:[1.2,.1,.2,.3],A0:[1.2,.1,.2,.3],S:[.2,0,0]})});track(.6,.6,9.5-v,-.12+.2*v,3.2,2.3,-.02)}},
// 15 storm
()=>{gale();flashy(.75);let D=dt*11;[[17,-2.8,0],[2,2.7,2],[6,-.6,-4],[13,3.4,-7]].forEach(([id,x,b],k)=>A(id,x*1.2,-13+b+D,0,'panic',{pose:over(go(id,'sprint',D,k*.3),headGrab(t,id)),hatOff:id==17?[-3*u,3*u,2*u]:undefined}));nell(.5,-9+D*.9,0,'wide',{pose:addP(go(NE,'sprint',D*.9),{N:[-.4,.6,0]},pulse(.1,.4,.9)),blink:false});C(-2+u,1.1,14,.2,4.6,0,14-u*2,-.12+.05*u);hit(.75,.4)},
// 16 blown off their feet
()=>{gale(1,24);let v=u;[[17,2.8,0,0],[3,-.2,-2,.12],[12,1.6,2.2,.2],[2,3.2,-3.5,.05],[8,-1.5,.8,.28]].forEach(([id,x,z,a],k)=>{let f=E(a+.12,a+.75),h=tossAt(a+.12,a+.75),X=x+1-7.5*f*(k==1?.6:1);A(id,X,z,-1.2*f+.3,'panic',{y:3.1*h,air:h>0,gz:5.6*f*(k%2?1:.8),gx:1.2*h,pose:mix(full({...framePose(1.7,.5,-.3),A0:[1.9,.8],A1:[1.9,.8]}),over(full(toss),flail(t,id)),E(a,a+.2)),blink:false})})
 let p=nell(-1.7,2.6,.9,'grit',{pose:act({...leanIn,F0:[-.7,0,.9],F1:[.7,0,-.9]},[.3,{S:[.7,.1,.1],A0:[2.3,.4,.8,1.8]}],[.65,{...framePose(1.4,.8,-.4)}])});extras.forEach((o,n)=>{let f=(dt*1.1+n*.13)%1;put(o,8-16*f,1+n*.45+sin(t*5+n),n%4,t*8,n,t*7,.8)});hit(.45,.4);linesOn=max(linesOn,.35);track(0,.5,12.6-1.4*u,.2,3.4,1.5,.12*sin(dt*3),11)},
// 17 get up
()=>{gale();let up=E(.25,.8),m=A(13,1.35,1.2,-1.1,'worry',{pose:mix(full({...fold,H:[0,.8,0],S:[.1,0,0]}),full(leanIn),up),y:.2*tossAt(.3,.7)}),p=nell(-1.25,1.5,1.2,'rage',{talk:true,blink:false,pose:act({...leanIn,S:[.6,0,0]},[.2,{...framePose(1.5,-.35,.1),F0:[-.6,0,.8],F1:[.6,0,-.7]},1.6],[.7,{S:[-.15,0,0],N:[0,0,0]}])});let P=here(p,.4,.1,1.75);grab(p,0,P);grab(p,1,P);grab(m,0,P);grab(m,1,P);A(3,3.1,-6+10*u,0,'panic',{pose:over(go(3,'sprint',10*u),flail(t,3))});track(0,1.3,8.6-u,.12,3,2,.06*sin(t*6))},
// 18 slipped
()=>{gale();let k=E(.45,.72),D=dt*9,z=-7.5+min(D,9+3*k)+(k>0?1.2*k:0);put(pudl,0,.02,2.2,0,0,0,1.5);let on=u<.45;mum('smile',{x:2.4,z:9});cast[MU].g.visible=cast[MU].contact.visible=false
 let p=nell(0,on?-7.5+D:lerp(.4,3,k),0,on?'grit':'shock',{y:on?0:1.7*tossAt(.45,.76)+.25*k,air:!on,gx:-1.35*k,blink:false,pose:on?go(NE,'sprint',D):over(mix(full(tuck),full(toss),k),flail(t,1),.7)});if(u>.74)splash(p.g.position.x,2,.74,0,.18);hit(.74*span(),.9);track(0,on?-7.5+D+.4:1.6,9.6-1.2*k,.5-.2*k,2.8,1.3,-.1*k,9)},
...[19,20].map(b=>()=>{gale();let e=b==20,L=e?lerp(-2.2,-.95,E(.05,.8)):-9,tug=pulse(.1,.25,.4,(dt*1.25)%1);put(crate,.75,e?-.5:-.2,3.05,0,.2,.12*tug,.72)
 let p=nell(0,.6,.1,e?'panic':'grit',{lvl:L,n:[0,.35,-1],y:0,blink:false,pose:addP({...standP,H:[0,.5,0],F0:[-.7,0,1.35,-.2],F1:[.65,.12,2.15,-.9],S:[.25,0,0],N:[.1,.1,0]},{S:[-.6,.12,.1],N:[-.2,.1,0],H:[0,.05,-.25]},tug)})
 if(!e){let P=here(p,.35,.15,1.6);for(let n of [0,1])grab(p,n,P)}else{for(let n of [0,1])grab(p,n,here(p,sides[n]*.95,.55+.3*sin(t*20+n),1.15))}
 if(e)heat(NE,.12);if(e&&u>.48)F(NE,5.6-1.2*(u-.48),{a:.18,up:.6,dy:.08});else if(e)C(1.5,4.6,6.2,.15,.75,1.7,4.4-.5*u,-.08);else track(.3,1.4,6.7-.6*u,.42-.2*u,1.55,2.8,.04)}),
// 21 crawl and grab
()=>{gale();let k=E(.68,.8),c=dt*1.5,z=-1.2+min(dt,2.1)*.95+.2*sin(c*TAU);mum('smile',{z:4.2,yaw:PI})
 let s0=sin(c*TAU),p=nell(0,z-1.9,0,u>.6?'grit':'cry',{y:.62,gx:1.12,air:true,blink:false,lvl:lerp(.3,1.15,u),pose:{...standP,H:[.08*s0,1.95,0],S:[-.35,.25*s0,0],N:[-.75,-.2*s0,0],F0:[-.6,.1+.4*max(0,s0),-.3,.9],F1:[.6,.1+.4*max(0,-s0),-.3,.9],A0:[2.3,.2,0,.4],A1:[2.3,.2,0,.4]}})
 if(k<.02)for(let n of[0,1]){let r=sin(c*TAU+n*PI);grab(p,n,V(sides[n]*.85,.18+.4*max(0,r),z+1.7+.75*r))}else{grab(p,0,V(-.8,.2,z+1.3));grab(p,1,V(2,1.9,z+2.3),k)}
 cast[MU].g.visible=cast[MU].contact.visible=false;C(2.6-u,1.15,z+6.8,0,1.35,z+.4,6.2-.8*u,.06)},
// 22 my mum's hand, 23 looked at her properly
()=>{gale();flashy(.75);let m=mum('smile'),r=E(.5,.95),p=nell(-.5,2.75,PI-.15,u>.45?'wide':'cry',{lvl:1.5,blink:false,pose:addP(full({...framePose(1.35,-.1,-.25),F0:[-.55,0,.5],F1:[.55,0,-.6,.6]}),{N:[-.35,0,0]},r)});let H=grip(m,0);grab(p,1,H.clone().add(V(0,-.2,.22)));grab(p,0,H.clone().add(V(-.4,-.3,.15)),.9*E(.2,.4));C(lerp(3.1,4.2,r),lerp(3.1,2.2,r),lerp(5.6,8.2,r),lerp(.2,.1,r),lerp(2.75,3.35,r),1,lerp(4.4,6.9,r),.04*(1-r))},
()=>{gale(u<.5?1:0);if(u>=.5)rainfall(0,0,3,9,22);let m=mum('smile'),p=nell(-.2,3.1,PI,'cry',{tear:true,blink:u>.2&&u<.24,lvl:1.55,pose:{...framePose(1.6,-.15,-.45),N:[-.45,.12,.06]}});for(let n of [0,1])grab(p,n,here(m,sides[1-n]*.35,.72,1.7));if(u<.48){cast[MU].g.visible=cast[MU].contact.visible=false;C(-1,4.7,-3,-.2,3.2,3.1,5-u,-.03)}else F(MU,6.2-2.2*(u-.48),{a:.3-.25*u,up:-1.1,dy:.12});HL(V(0,4.5,3.6),3,0xffd0a0)},
// 24 they were curled
()=>{gale(0);rainfall(0,0,3,9,22);let m=mum('smile'),p=nell(-1.9,2.3,2.4,'sad',{lvl:1.6,pose:{...framePose(1.75,.1,-.15),A0:[.4,.1]}});let a=E(.1,.75),e0=world(m.elbow[1][1]),h=grip(m,0),P=grip(m,1).lerp(e0,a).add(V(0,.35,.3));grab(p,0,P);HL(V(-1,5,3.5),5,0xffd9a8);C(lerp(-1.4,2.2,u),6.3-.5*u,6,0,3.15,1,lerp(5.4,4.6,u),.03)},
// 25 like she was holding something
()=>{gale(0);rainfall(0,0,3,7,22);let m=mum('smile');nell(-2.5,1.6,2.1,'worry',{lvl:1.7,pose:{...framePose(1.8,.05,-.2),N:[-.2,-.1,.25]}});HL(V(0,4.6,2.8),6*u,0xffc27a);let a=-.7+1.2*u;C(9*sin(a),4.6,9*cos(a),0,3.5,.6,6.7-.9*u)},
// 26 as big as a baby
()=>{gale(0);let m=mum('smile'),k=E(.38,.72);motes(0,3.4,1.2,1.6,0xffc27a,.9*E(.2,.6),.6);let v=inArms(m,babe,k*(1+.12*sqz(.0)));hg.visible=true;hg.position.copy(v);hg.scale.setScalar(4.6*k);hg.material.opacity=.5*k*(1-.3*sin(t*3)**2);HL(V(v.x,v.y+.7,v.z+1.3),9*k,0xffc27a);nell(-2.3,2,2.2,u>.5?'cry':'worry',{tear:u>.5,lvl:1.75,pose:act(framePose(1.75,.05,-.1),[.5,{N:[-.05,-.2,.12],A0:[1.6,.2,.9,1.9],A1:[1.5,.2,.9,1.9]}])});C(.8-u,5.2,8,-.35,3.5,.9,6.8-1.6*u)},
// 27 Grandad
()=>{gale();let m=mum('smile',{x:2.2,z:-1.4,yaw:-.3});nell(1.5,1.2,-1.1,'cry',{lvl:1.8,tear:true,pose:{...framePose(1.7,.05,-.1),N:[-.15,.1+.3*E(0,.3),.1]}});let z=.2+.9*u;gramps(-1.55,z,.75,'sad',{talk:true,pose:addP(full(framePose(1.72,.3,-.1)),{N:[0,.2*sin(dt*2),.12]})});HL(V(-.4,5,4),7,0xffd2a0);if(u<.35)track(0,.3,9.2-u,-.2,3.4,2.5);else F(GD,6.6-.8*u,{a:-.3,dy:.13})},
// 28 the night it happened
()=>{town('night');lampPost.visible=true;BL(0xffb765,22,[3,6,4]);let k=E(.42,.55),st=1-k,sw=sin(dt*5.5)*st
 let m=mum(k>.5?'smile':'worry',{lvl:-9,blink:undefined,x:.35*sw,pose:addP(mumP,{H:[.1*sw,-.14*abs(sin(dt*5.5))*st,0],S:[0,.22*sw,.12*sw],N:[.05,0,.1*sw]}),w:.1*abs(sw)});let v=inArms(m,babe,1,.18*sw+.03*sin(t*24)*st);HL(V(v.x-.3,v.y+1.2,v.z+2),5,0xffcf90);if(k>.5)motes(0,4,1,3,0xffd9a0,.6)
 if(u<.42)track(0,.4,8.8-u,.35-.3*u,3.4,2.4,.03*sw);else C(-1.6+u,5.3,7.6,-.1,3.95,.7,5.5-1*u)},
// 29 ten seconds
()=>{town('night');lampPost.visible=true;BL(0xffb765,20,[3,6,4]);let L=lerp(-.5,1.7,E(.3,.95)),lk=pulse(.12,.3,.55),m=mum(lk>.4?'worry':'smile',{lvl:L,blink:u>.6&&u<.65,pose:addP(mumP,{N:[.22,.55,.05],S:[.1,.18,0]},lk)});inArms(m);heat(MU,.1);if(u>.24&&u<.55)C(2.2,1.7,6.6,0,1.1,.2,4.2-u,.05);else track(0,.4,u<.3?7.4:8.7-1.4*u,-.25+.3*u,3.3,2.6)},
// 30 all night
()=>{town(u>.55?'morning':'night');if(u<=.55){lampPost.visible=true;BL(0xffb765,18,[3,6,4])}let m=mum('smile',{lvl:lerp(1.8,6.4,E(0,.8)),still:u>.45,tear:u>.12&&u<.55,blink:u>.5?false:undefined,pose:mumP});inArms(m,babe,1,.02*sin(t*2));if(u>.66)cast[MU].hair.tail.rotation.set(0,0,0);if(u<.55)F(MU,6.4-1.2*u,{a:-.35+.3*u,dy:.2,up:.2});else C(1.5,2.4,14,0,3.6,0,7+7*(u-.55))},
// 31 she gave it to me
()=>{gale();mum('smile',{x:-1.6,z:-1.5,yaw:.2});gramps(3.1,-1.4,-.6,'cry',{});nell(.4,1.8,-.15+.4*E(.55,.8),'cry',{tear:true,lvl:lerp(1.75,2.1,u),pose:act({...framePose(1.7,.2,.25)},[.2,{S:[.05,0,0],N:[-.15,.1,.1]}],[.42,{S:[.3,0,.05],N:[.2,0,-.1],A0:[1.5,.1,.95,2],A1:[1.5,.1,.95,2]}],[.72,{S:[-.08,-.2,0],N:[-.15,-.5,.1]}])});HL(V(.4,4.5,5),4,0xffd2a0);F(NE,6.3-1.9*u,{a:.15-.3*u,dy:.1})},
// 32 three two
()=>{gale();flashy(.62);let L=lerp(1.9,2.5,u),tug=pulse(0,.4,1,(u*2)%1);let p=nell(0,1,.15,'panic',{lvl:L,blink:false,pose:addP({...framePose(1.75,.1,-.1),A0:[1,1.1,.2,.9],A1:[1,1.1,.2,.9]},{S:[.35,.4*sin(dt*18),0],N:[.3,0,0]},tug)});heat(NE,.25);if(u<.52)C(.8,1.7,7,0,1.7,1,4.4-u,.07);else F(NE,5.4-u,{a:.2,dy:.18,roll:-.07})},
// 33 could have run
()=>{gale();mum('smile',{x:1.9,z:.8,yaw:PI-.5});nell(-.4,1.4,PI-.1,'worry',{lvl:2.15,blink:false,pose:act(framePose(1.8,.1,0),[.08,{S:[.1,-.2,0],N:[-.1,-.35,0]}],[.52,{S:[0,.4,0],N:[-.15,.75,.1]}])});for(let [id,x,b] of [[6,-2.2,-1],[13,-.6,-4]])A(id,x,b-9*u,PI,'panic',{pose:go(id,'sprint',9*u)});HL(V(0,4,4),5,0xffd2a0);C(-1.3+.5*u,4.2,10,.3,2.9,0,7.9-.8*u,.02)},
// 34 climbed into her arms
()=>{gale();let m=mum('smile'),k=E(.28,.72),P=here(m,1.95,-.6,1.55);if(k>=.98)carried('cry',2.35,{m,tear:true,blink:u>.88});else{let a=smooth(k),x=lerp(1.0,P.x,a),z=lerp(3.4,P.z,a),p=nell(x,z,lerp(PI+.2,TAU,E(.35,.95,k)),'grit',{y:P.y*a+1.1*sin(PI*k)*.6,gz:1.12*E(.4,1,k),air:k>.02,lvl:2.2,blink:false,pose:k>0?mix(full({...framePose(1.5,.5,-.4),A0:[2.4,.2],A1:[2.4,.2]}),full({...tuck,A0:[.9,.1,.5,1.5]}),k):act({...framePose(1.75,.1,-.3)},[.05,{...framePose(1.3,.5,-.5),A0:[2.2,.3],A1:[2.2,.3]},1.4])});if(k<.6)for(let n of[0,1])grab(p,n,here(m,(1-2*n)*.8,1.5,.9),E(.12,.3)*(1-k))}
 HL(V(0,5,4.5),5,0xffd2a0);C(-.8-1.4*(1-u),2.7+1.2*u,10,.1,2.9+.6*u,.9,8.4-1.9*u,.02)},
// 35 up to my chin
()=>{let k=E(.5,.6);gale(u<.56?1:0);let m=mum('smile');carried(u<.75?'cry':'still',lerp(2.35,3.95,E(.02,.62)),{m,tear:u<.55,still:u>.6,blink:u>.8?true:undefined});HL(V(-.4,5,4.5),6-2*k,0xffd2a0);if(u<.4)C(1.2,4.4,8.6,.1,3.4,1,6.3-u,.03);else F(NE,5.6-1.1*u,{a:.05,dy:-.02,up:.4,side:.25})},
// 36 except one thing
()=>{gale(0);let m=mum('smile');carried('still',4,{m,still:true,blink:true});key.intensity=0;C(0,2.4,16,0,3.4,.6,11.5-1.5*u)},
// 37 my heart, 38 for both of us
()=>{gale(0);sun.intensity=.7;let m=mum('smile'),p=carried('still',4,{m,still:true,blink:true});thump(hg,p,.95);let v=hg.position;HL(V(v.x,v.y,v.z+1.2),14*beat1(),0xff8a3a);C(-.2,3.8,9,-.1,3.7,1.2,6.3-1.3*u-.1*beat1())},
()=>{gale(0);sun.intensity=.7;let m=mum('smile'),p=carried('still',4,{m,still:true,blink:true});thump(hg,p,.95);let v=hg.position.clone(),k=E(.4,.62);HL(V(v.x,v.y+.3,v.z+1.2),15*beat1(),0xff8a3a);if(k>.01){thump(hg2,m,1.15*k);hg2.position.copy(here(m,-.1,1.3,.8))}heat(MU,k*(.3+.9*beat1()));heat(NE,.3+.7*beat1());motes(0,4,1.4,2.4,0xffa050,.7*k,.7);C(1.6*(u-.5),4,9.6,0,3.8,1,6.1+1.2*E(.35,.7)-.5*u)},
// 39 the crack
()=>{gale(0);let c=.5*span(),m=mum('smile',{lvl:lerp(6.6,3.4,E(.62,1))}),p=carried('still',4,{m,still:true,blink:u<.7,});heat(MU,.4+2.6*E(.2,.6));heat(NE,.4+2.2*E(.2,.6));let q=dt-c;burst(0,4.2,1.6,q,{n:46,sp:5,up:6,k:.42});wave(0,3.5,1.5,q*1.5,7);hit(c,1);HL(V(0,4.5,4),6+16*E(.3,.6),0xffa550);ray(0,4,-1.2,.35*E(.45,.6),0xffc070,.8);C(-.6+u,4.3,9,0,3.9,1,u<.45?5.4-u:7.2+.6*u)},
// 40 you got so big
()=>{town('sunset');let L=lerp(3.4,-1,E(0,.4)),m=mum('smile',{lvl:L,still:false,talk:true,tear:u>.5,blink:undefined,pose:addP(mumP,{N:[.06,-.12+.1*sin(dt*2),.08*sin(dt*1.7)],S:[0,.05*sin(dt*1.6),.03]})});heat(MU,1.2*(1-E(.2,.45)));let p=carried(u>.28?'smile':'wide',lerp(3.9,-1.5,E(.02,.4)),{m,tear:u>.3,add:{N:[-.05,.35*E(.2,.4),0]}});heat(NE,1.2*(1-E(.2,.45)));if(dt<1.2)burst(0,3.6,1.6,dt+.5,{n:40,sp:4,up:4,k:.3});motes(0,4,1,3,0xffd9a0,.8,.8);BL(0xffd2a0,14,[0,6,7]);C(-.3+.6*u,4.6,9,-.15,4.05,1,5.9-.7*u)},
// 41 hugging statues
()=>{town();ray(0,8,-12,.18,0xffe0a0,1.4);thaw(4,9,-2.2,1,1.8,E(.25,.7),0);thaw(15,5,2.2,.8,-1.8,E(.35,.8),1);thaw(16,3,0,-4,1.8,E(.1,.5),2);thaw(6,17,-3.4,-7,1.8,E(.3,.8),3);thaw(8,10,3.4,-7,-1.8,E(.5,.95),4);let d=dt*4;nell(.1,-3+d*.9*.8,0,'laugh',{pose:addP(go(NE,'run',d),{N:[-.2,.7*sin(dt*3),0],A0:[1.2,1],A1:[1.2,1]})});motes(0,4,1,6,0xffe2a0,1,.6);C(3-5*u,4.8,16,0,3.2,-.5,12.6-1.8*u,.02)},
// 42 the end of the sneeze
()=>{town();put(basin,0,0,0);let a=.62,sn=dt-a*span(),L=lerp(6,-1.2,E(.05,.4)),b=u<a
 let p=A(BELL,0,-.3,.12,sn>.5?'smile':b&&u>.3?'worry':'cry',{y:1.2,blink:u<.3||(sn>-.1&&sn<.45),lip:b&&u>.4?4:0,pose:act({...framePose(1.5,.4,-.2),A0:[-.9,.5,0,.2],A1:[-.8,.5,0,.2],F0:[-.7,0,.5],F1:[.7,0,-.5]},[.3,{...framePose(1.8,-.2,-.2),A0:[1.7,.3,.7,1.8],A1:[1.7,.6,.5,1.6]}],[.45,{S:[-.6,0,0],N:[-.6,0,.1],U:[.3,.3]}],[a,{...framePose(1.5,.5,-.2),A0:[-1,.6,0,.1],A1:[-1,.6,0,.1]},2.4],[.85,{...framePose(1.92,-.05,0),A0:[.2,.2],A1:[2.6,.3,0,.4]}])});stone(BELL,L);heat(BELL,u<.42?1.3:0)
 let h=p.head.localToWorld(V(0,-.35,.75)),f=max(0,sn);if(sn>0&&sn<.55)jets([[h.x,h.y,h.z,-2,3,10,.35,1.2],[h.x,h.y,h.z,2,3,10,.35,1.2]]);if(sn>0)wave(h.x,h.y,h.z+1,f*1.8,6);hit(a*span(),1.1)
 ;[[12,-2.6,1.9,1],[13,2.6,1.9,-1]].forEach(([id,x,z,j],n)=>{let k=clamp(f/.75);A(id,x-j*2.2*k,z+2.2*k,j*.9+PI*.5*j*0,sn>0?'shock':'laugh',{y:2.4*4*k*(1-k)*.8,air:k>0&&k<1,gz:j*TAU*k*.98,pose:k>0&&k<1?over(full(toss),flail(t,id)):addP(full(framePose(1.85,.1,-.15)),{H:[0,-.1*abs(sin(t*8+n)),0]})})})
 track(0,.6,12.8-1.4*u+1.5*E(a,a+.1),.1-.15*u,3.7,2.4,.02,11)},
// 43 you don't have to keep running
()=>{town('sunset');let k=E(.42,.62),x0=.75;put(stool,-1.35,0,.6,0,0,0,.92);let d=min(dt,.95)*4;mum('smile',{x:1.45,z:0,yaw:-.35,lvl:-9,free:true,still:false,blink:undefined,pose:{...framePose(1.93,.04,.12),N:[.12,-.35,.1],A0:[.7,.25,.1,.4]}})
 let z=lerp(-3.4,.95,clamp(d/3.8)),p=nell(-1.35,k>0?.95:z,.1+.2*k,u>.6?'smile':'worry',{y:k>0?.42*k+.4*sin(PI*k):0,air:k>0,sit:k>.5?[1.45,1.45]:undefined,knee:[1.4,1.4],pose:k>0?mix(standP,full({...framePose(1.95,-.05,-.05),N:[-.08,.35,.12],A0:[.6,.12,.3,.6]}),k):addP(go(NE,'run',d*1.15),{N:[0,.3,0]})});if(k>.6)joinHands(p,cast[MU],.12,2.6,.75);motes(0,3,1,5,0xffe2a0,.8);A(GD,-3.4,-4.2,.5,'smile',{sit:false,pose:addP(full(framePose(1.85,-.05,-.1)),{A1:[2.4+.3*sin(t*7),.4,0,.3]})});track(0,.4,9.8-1.1*u,.1-.2*u,3.1,2.5)},
// 44 someone who'll stop for you
()=>{town('sunset');let m=mum('smile',{lvl:-9,still:false,blink:undefined,pose:addP(mumP,{S:[0,.03*sin(t*1.5),.05*sin(t*1.5)]})});carried('smile',-9,{m,blink:u>.45?true:undefined,add:{N:[0,.15,.08*E(.3,.6)]}});let q=E(.25,.6),stop=(id,x,z0,z1,yaw)=>{let D=(z1-z0)*q;A(id,x,z0+D,yaw*E(.6,.75),q>.9?'smile':'worry',{pose:mix(go(id,'jog',D),full({...framePose(1.93,.03,.05),N:[.05,0,.14]}),E(.55,.68))})};stop(17,-3.3,-9,-1.2,1.0);stop(15,3.3,-10,-1.8,-1.0);stop(BELL,-2.2,-14,-4.4,.4);stone(BELL,-9);stop(6,2.3,-13,-4.6,-.4);motes(0,4,1,5,0xffd9a0,1,.7);ray(0,5,-6,.16*E(.2,.7),0xffd090,1.3);BL(0xffd2a0,12,[0,6,7]);C(.6-1.2*u,4.5-.8*u,13,0,3.75-.2*u,.6,5.6+4.6*E(.1,.95))},
]
function pre(time){
 setup(time);window.steps={};S[i]()
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}
}
window.frame=time=>{pre(time);return render()}
