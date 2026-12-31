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
 let b=boom(a,strength);quake=b*.153;linesOn=.4*b;fx.radial.value=.04*b;fx.flash.value=.07*b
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
// ---- 014: New Year's Eve
const OY=14,NY=13,GIANT=2.9
const day=[0xffd76a,0xff8f5a,0x7fd8ff,0xff7ab8,0x9dff9a,0xc9a4ff]
const clkFace=paint(256,256,c=>{c.fillStyle='#fff4d6';c.fillRect(0,0,256,256);for(let k=0;k<60;k++){c.save();c.translate(128,128);c.rotate(k*TAU/60);c.fillStyle='#2a1c30';k%5?c.fillRect(-1.5,-116,3,9):c.fillRect(-5,-117,10,26);c.restore()}c.fillStyle='#2a1c30';c.font='900 34px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';for(let k=1;k<13;k++)c.fillText(k,128+76*sin(k*TAU/12),130-76*cos(k*TAU/12))})
const clks=[]
function clk(p,x,y,z,r,sp=0,lit=.35){let g=G(p,x,y,z),f=mesh(g,0,0,0,new T.CircleGeometry(r,36),new T.MeshStandardMaterial({map:clkFace,emissive:0xffe2a0,emissiveMap:clkFace,emissiveIntensity:lit,roughness:.6}),false)
 mesh(g,0,0,0,new T.TorusGeometry(r*1.03,r*.12,10,36),brass);let o=cyl(g,0,0,-r*.1,r,r*.18,brass);o.rotation.x=PI/2
 g.h=G(g,0,0,r*.05);box(g.h,0,r*.22,0,r*.12,r*.5,r*.03,0x1b1530);g.m=G(g,0,0,r*.08);box(g.m,0,r*.36,0,r*.08,r*.8,r*.03,0xc9252f);o=cyl(g,0,0,r*.1,r*.09,r*.05,brass);o.rotation.x=PI/2
 g.sp=sp;clks.push(g);return g}
const setClk=(g,m)=>{g.m.rotation.z=-m*TAU/60;g.h.rotation.z=-m*TAU/720}
slateM.color.set(0xe6eeff)
const navyM=mat(0x18225e,.8),trim=mat(0xffc84f,.35,.3)
const OYp=cast[OY],oc={}
{let h=G(OYp.head,0,.72,-.08);h.rotation.x=-.1;cyl(h,0,0,0,1.32,.13,navyM);cyl(h,0,.86,0,.86,1.65,navyM,1.02);cyl(h,0,.2,0,.9,.26,trim,.9);clk(h,0,.98,1.13,.56,.9,.6).rotation.x=-.09
 for(let k=0;k<7;k++){let a=k*TAU/7+.45,w=G(h,1.24*sin(a),-.06,1.24*cos(a));if(cos(a)<.62){cyl(w,0,-.2,0,.02,.4,brass);clk(w,0,-.52,0,.17,1+k%3).rotation.y=a}}
 let L=mesh(OYp.head,0,-.5,.36,new T.ConeGeometry(.52,1.35,14),mat(0xf6f4ff,.9));L.rotation.x=PI-.28;L.visible=false
 let b=OYp.body;oc.in=box(b,0,.95,.5,1.7,2,.1,mat(0x0a0820,1));oc.f=sides.map(j=>{let f=G(b,j*1.02,.95,.6);box(f,-j*.5,0,0,1.04,2.15,.16,navyM,.05);box(f,-j*.98,0,.03,.12,2.17,.18,trim,.03);box(f,-j*.5,0,-.09,.98,2.05,.03,0x7a2a6a);if(j<0)for(let y of [-.75,.75])ball(f,.6,y,.12,.2,.2,.1,trim);return f})
 oc.c=clk(oc.f[1],-1.02,-.24,.17,.66,0,.75)
 for(let j of sides){let o=clk(b,j*1.36,2.02,.15,.42,1.3*j,.5);o.rotation.set(-.7,j*.35,0)}
 oc.l=Array.from({length:64},(_,k)=>{let o=glow(b,0,0,0,.3,day[k%6],0);o.r=[rand(),rand(),rand(),rand()];return o})}
const OL=add(s,new T.PointLight(0xffd9a0,0,60,1.1))
// the giant: op = coat open 0..1, day = lights out 0..1, min = minutes on the chest clock
function old(x,z,yaw,e,q={}){let p=A(OY,x,z,yaw,e,{k:GIANT,blink:q.talk?false:undefined,...q}),o=q.op||0
 oc.f.forEach((f,k)=>f.rotation.y=sides[k]*2.05*o);oc.in.visible=o>.02
 clks.forEach((c,k)=>c.sp&&setClk(c,t*c.sp*22+k*17));setClk(oc.c,q.min??(690+dt*.5))
 oc.l.forEach((l,k)=>{let[a,b,c,d]=l.r,w=t*(.25+.5*d)+a*9,v=q.day||0;l.visible=o>.05;l.position.set((a-.5)*1.5*(1+1.3*v*c)+.12*sin(w*2),.05+b*1.85+.12*cos(w*1.7)+v*c*.5,.62+c*(.25+1.2*v));l.scale.setScalar((.13+.24*d)*(.8+.3*sin(w*5))*min(1,o*1.6));l.material.opacity=.95})
 let c=here(p,0,1.4,2.6);OL.position.copy(c);OL.color.set(q.col??0xffd9a0);OL.intensity=q.glow??26;return p}
const stand=full({H:[0,1.93,0],S:[.04,0,0],F0:[-.62,0,.1],F1:[.62,0,-.1],A0:[.15,.35,0,.35],A1:[.15,.35,0,.35]})
const kneel=full({H:[0,1.02,0],S:[.34,0,0],N:[.38,0,0],F0:[-.62,0,.95],F1:[.62,.08,-.95,1.25],A0:[.55,.4,0,.5],A1:[.55,.4,0,.5]})
// baby New Year
const nyh=G(cast[NY].head,0,.72,0);nyh.rotation.set(-.12,0,-.16);cyl(nyh,0,.62,0,.72,1.35,0xe83f86,.03,24);for(let k=0;k<9;k++)ball(nyh,.5*(1-k/11)*cos(k*2.4),.15+k*.12,.5*(1-k/11)*sin(k*2.4)+.1,.15,.15,.15,day[k%3]);ball(nyh,0,1.34,0,.42,.42,.42,0xffe08a);const nyc=clk(cast[NY].body,0,1.05,.6,.44,0,.9),nyg=glow(cast[NY].body,0,1,-.4,7,0xffcf5a,.35)
function baby(x,z,yaw,e,q={}){let p=A(NY,x,z,yaw,e,{k:.5,...q});setClk(nyc,720+dt*2);nyg.material.opacity=.32+.1*sin(t*3);return p}
// snow
const pts=(n,size,add_)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));let o=new T.Points(g,new T.PointsMaterial({map:halo,size,vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:add_?T.AdditiveBlending:T.NormalBlending}));o.frustumCulled=false;return o}
const snowS=Array.from({length:900},()=>[rand(),rand(),rand(),rand()]),snowI=item(g=>{g.p=pts(900,.42,false);g.add(g.p);g.p.geometry.attributes.color.array.fill(1)})
function snow(x=0,z=0,v=1.5,span=26){snowI.visible=true;let P=snowI.p.geometry.attributes.position;snowS.forEach(([a,b,c,d],k)=>P.setXYZ(k,x+(a-.5)*span+.5*sin(t*(.7+d)+k),(((b*18-t*v*(.6+d))%18)+18)%18,z+(c-.5)*span));P.needsUpdate=true}
const snowM=mat(0xb4c2e4,.95),snowG=item(g=>{box(g,0,-.06,0,70,.2,70,snowM,0,false);for(let k=0;k<46;k++){let a=rand()*TAU,r=8.6+rand()*3;ball(g,r*cos(a)*1.1,0,r*sin(a)*1.35,2.4+rand()*2.6,.7+rand()*1.1,2.2+rand()*2,snowM)}})
const bulbs=item(g=>{for(let n=0;n<2;n++){let z=-13.6+n*1.2,P;for(let k=0;k<=16;k++){let x=-10.5+k*21/16,y=9.6-3.1*(1-((k-8)/8)**2)+(n%2)*1.4,q=V(x,y,z+.5*sin(k));if(P)beam(g,P.toArray(),q.toArray(),.05,0x14142a);P=q;if(k%1==0){let c=k%2?0xffd27a:0xffb45a;ball(g,q.x,q.y-.2,q.z,.24,.34,.24,basic(c));glow(g,q.x,q.y-.2,q.z,1.5,c,.4)}}}})
const leaves=[];for(let g of street.children)if(g.children.filter(o=>o.geometry?.type=='IcosahedronGeometry').length>10)g.children.forEach(o=>o.geometry.type=='IcosahedronGeometry'&&leaves.push([o,o.material]));const frost=mat(0x8fa3d8,.95),frosted=b=>leaves.forEach(([o,m])=>o.material=b?frost:m)
function nye(sn=1,look='night'){town(look);frosted(true);driftLeaves.forEach(l=>l[0].visible=false);snowG.visible=bulbs.visible=true;if(sn)snow(0,0,1.6*sn);BL(0xffd2a0,12,[0,6,8]);rim.intensity=3.4;sun.intensity=1.9;hemi.intensity=.85}
function past(look){town(look);frosted(false);slateM.color.set(0x7a5a66)}
// fireworks
const FN=14,FP=130,fwI=item(g=>{g.p=pts(FN*FP,1.15,true);g.add(g.p)}),fwS=Array.from({length:FN*FP},()=>{let a=rand()*TAU,y=rand()*2-1,r=sqrt(1-y*y);return[r*cos(a),y,r*sin(a),.75+.25*rand()]}),fwC=day.map(c=>new T.Color(c))
let fwN=0
function fw(x,y,z,q,R=7,col=0){if(fwN>=FN)return;let n=fwN++;fwI.visible=true;let P=fwI.p.geometry.attributes.position,Cc=fwI.p.geometry.attributes.color,c=fwC[col%6],c2=fwC[(col+2)%6]
 for(let k=0;k<FP;k++){let m=n*FP+k,[a,b,d,w]=fwS[m],f=q<0||q>1?0:(1-q)**1.1*(q>.5?.55+.45*sin(t*40+k):1)*1.5,e=(1-exp(-4.2*q))*R*(k%3?w:.55*w),C2=k%3?c:c2;P.setXYZ(m,x+a*e,y+b*e-2.6*q*q*R*.35,z+d*e);Cc.setXYZ(m,C2.r*f,C2.g*f,C2.b*f)}
 P.needsUpdate=Cc.needsUpdate=true;fwI.p.geometry.setDrawRange(0,fwN*FP);if(q>0&&q<.25){BL(day[col%6],34*(1-4*q)+12,[x*.3,8,4])}}
function show(rate=1.5,z=-16,y=17,T0=dt){for(let k=0;k<8;k++){let q=T0*rate/2.2-k/4,n=floor(q);if(q<0)continue;q-=n;let h=k*5+n*3;fw(((h*37)%17)-8,y+((h*13)%8)-2,z-((h*7)%5),q,6.5+(h%3)*1.6,h)}}
const bikeP=[];for(let k=0;k<60;k++)for(let j of sides)bikeP.push([j*1.75+1.2*cos(k*TAU/60),1.2*sin(k*TAU/60)]);for(let[a,b]of[[[-1.75,0],[-.75,1.75]],[[-.75,1.75],[1.2,1.75]],[[1.2,1.75],[0,0]],[[0,0],[-1.75,0]],[[0,0],[-.75,1.75]],[[1.75,0],[1.1,2.35]],[[1.1,2.35],[1.75,2.6]],[[-1.2,2],[-.4,2]]])for(let k=0;k<22;k++)bikeP.push([lerp(a[0],b[0],k/21),lerp(a[1],b[1],k/21)])
const skyI=item(g=>{g.p=pts(bikeP.length,.95,true);g.add(g.p)})
function skyBike(x,y,z,k,f){skyI.visible=true;let P=skyI.p.geometry.attributes.position,Cc=skyI.p.geometry.attributes.color;bikeP.forEach(([a,b],n)=>{let w=clamp(f*2-n%7/7);P.setXYZ(n,x+a*k*(.1+.9*w),y+b*k*(.1+.9*w),z);let m=1.3*w*(.7+.3*sin(t*9+n));Cc.setXYZ(n,m,m*.8,m*.4)});P.needsUpdate=Cc.needsUpdate=true}
// props
const boot=item(g=>{box(g,0,.35,.3,1.15,.7,2,0x5a2f22,.2);box(g,0,1.35,-.25,1.05,1.7,1.05,0x6e3a2a,.16);cyl(g,0,2.2,-.25,.66,.36,0xf7f0e0);box(g,0,.05,.3,1.22,.16,2.06,0x20161c,.05);for(let k=0;k<4;k++)box(g,0,.85+k*.3,.32,.6,.09,.1,trim,.02);clk(g,.6,1.5,-.25,.28,2,.6).rotation.y=PI/2})
const gate=item(g=>{for(let j of sides){box(g,j*6.2,8,0,2,16,2,0x59658c,.12);for(let k=0;k<5;k++)box(g,j*6.2,1.5+k*3.2,0,2.2,.3,2.2,0x79869f,.06);box(g,j*6.2,16.4,0,2.8,.9,2.8,snowM,.3);lantern(g,j*4.95,6,1.2,1.7);let d=G(g,j*5.1,0,-.6);d.rotation.y=j*1.15;for(let k=0;k<6;k++)cyl(d,-j*(.4+k*.8),5,0,.09,10,iron);for(let y of [1,5,9.4])box(d,-j*2.4,y,0,4.8,.22,.2,brass)}
 box(g,0,18.2,0,14.8,2.2,1.4,0x3a4470,.2);box(g,0,19.5,0,15,.6,1.8,snowM,.25);plane(g,0,18.2,.74,11,1.7,paint(1024,160,c=>{c.fillStyle='#ffd45c';c.font='900 118px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';c.fillText('GOODBYE GATE',512,86)}),true)
 let pl=plane(g,0,18.2,-.74,11,1.7,g.children.at(-1).material.map,true);pl.rotation.y=PI})
const bigC=item(g=>{box(g,0,8,-1.2,18,26,1.6,0x4b5680);for(let k=0;k<40;k++)box(g,-8+((k*5.3)%16),-3+((k*3.1)%22),-.42,1.7,.7,.14,k%2?0x57638f:0x414b74,.05);g.c=clk(g,0,8,0,5.4,0,.55)
 for(let j of sides){let c=G(g,j*7.4,2.5,.1);g['g'+(j>0?1:0)]=c;let o=mesh(c,0,0,0,new T.TorusGeometry(1.25,.34,8,24),brass);for(let k=0;k<10;k++)box(c,1.65*cos(k*TAU/10),1.65*sin(k*TAU/10),0,.42,.42,.5,brass,.05).rotation.z=k*TAU/10}})
const bike=item(g=>{let red=mat(0xe23a3a,.35,.2);g.w=sides.map(j=>{let w=G(g,0,.85,j*1.35);w.rotation.y=PI/2;let q=G(w);mesh(q,0,0,0,new T.TorusGeometry(.78,.1,10,32),0x1a1622);for(let k=0;k<6;k++){let o=box(q,0,0,0,.035,1.5,.035,0xd8e0ea);o.rotation.z=k*PI/6}return q});beam(g,[0,.85,-1.35],[0,2,-.55],.13,red);beam(g,[0,2,-.55],[0,2,.8],.15,red);beam(g,[0,2,.8],[0,.85,0],.15,red);beam(g,[0,.85,0],[0,2.2,-.6],.13,red);beam(g,[0,.85,0],[0,.85,-1.35],.12,red);beam(g,[0,.85,1.35],[0,2.6,.75],.13,red);beam(g,[-.85,2.65,.6],[.85,2.65,.6],.11,0xd8e0ea);for(let j of sides)ball(g,j*.88,2.65,.6,.24,.2,.2,0x1a1622);box(g,0,2.3,-.62,.52,.2,.85,0x3a1d16,.08);cyl(g,0,2.45,1.05,.4,.02,cream);box(g,0,2.35,1.15,.9,.6,.55,0xffe0a0,.08)})
const flames=Array.from({length:22},(_,k)=>item(g=>glow(g,0,0,0,1,k%3?0xff7a1a:0xffd23c,.85)))
function fire(x,y,z,k=1,w=1.5){flames.forEach((g,n)=>{let f=(t*(1.5+.1*(n%5))+n*.37)%1;put(g,x+(sin(n*7)*.5)*w*(1-.6*f)+.12*sin(t*9+n),y+f*2.3*k,z+cos(n*5)*.35*w*(1-.6*f),0,0,0,k*(1.5*(1-f)+.12))})}
const sausage=(p,x,y,z,k=1,c=0x5a2b18)=>{let g=G(p,x,y,z);let o=cyl(g,0,0,0,.17*k,.75*k,c);o.rotation.z=PI/2;for(let j of sides)ball(g,j*.375*k,0,0,.34*k,.34*k,.34*k,c);return g}
const grill=item(g=>{let o=ball(g,0,1.75,0,3,1.7,2.3,0xc9252f);cyl(g,0,2.12,0,1.55,.5,0x1c1a22,1.62);for(let j of sides)for(let l of sides)beam(g,[j*.8,1.3,l*.5],[j*1.2,0,l*.8],.13,iron);for(let k=0;k<9;k++)box(g,-1.2+k*.3,2.4,0,.05,.05,2,0x9aa3ad);for(let k=0;k<5;k++)sausage(g,-.7+(k%3)*.7,2.52,-.45+.75*(k>2),.85,0x17100f)})
const wurst=item(g=>{sausage(g,0,0,0,1.3,0x17100f);beam(g,[0,0,0],[0,-1.4,.2],.07,0xb9c4cc)})
const chair=item(g=>{let c=0x8a4a3a;box(g,0,.95,0,2.9,.8,2.6,c,.25);box(g,0,2.5,-1.15,2.9,3.2,.75,c,.35);for(let j of sides){box(g,j*1.55,1.45,.05,.65,1.7,2.7,0x9c5846,.28);cyl(g,j*1.2,.25,1,.14,.5,walnut)}box(g,0,1.45,.12,2.2,.35,2.2,0xb06a50,.15);box(g,.1,3.1,-.68,2,1.7,.2,0x2c5a34,.1);box(g,-.95,2.6,-.62,.55,1.5,.25,0x2c5a34,.1);box(g,1.1,2.6,-.62,.55,1.5,.25,0x2c5a34,.1);let s1=G(g,.1,1.72,.35);for(let j of sides)mesh(s1,j*.27,.05,0,new T.TorusGeometry(.2,.035,8,20),brass).rotation.x=-1.2;beam(s1,[-.07,.08,0],[.07,.08,0],.035,brass)})
const photo=item(g=>{box(g,0,0,0,1.7,2,.14,trim,.05);plane(g,0,0,.09,1.42,1.72,paint(284,344,c=>{c.fillStyle='#8fc7a0';c.fillRect(0,0,284,344);c.fillStyle='#2c5a34';c.beginPath();c.ellipse(142,340,120,95,0,0,TAU);c.fill();dot(c,142,160,82,88,'#f2ad82');dot(c,142,222,86,62,'#fff');dot(c,142,164,70,40,'#f2ad82');stroke(c,'M116 226Q142 250 168 226','#7a2a20',8);for(let j of sides){dot(c,142+j*32,148,8,12,'#130d18');c.lineWidth=6;c.strokeStyle='#d99a2b';c.beginPath();c.ellipse(142+j*32,148,24,24,0,0,TAU);c.stroke()}}))})
const wig=item(g=>{for(let k=0;k<26;k++){let a=k*2.4,r=.95*sqrt((k%13)/13);ball(g,r*cos(a),.15+.75*(1-r)+.55*(k%3)*.5,r*sin(a),.85,.85,.85,k%2?0xe85a1a:0xff8a2a)}for(let j of sides)for(let k=0;k<4;k++)ball(g,j*(1.05+.12*k),-.1-.42*k,-.1,.6,.6,.6,0xff8a2a);let n=G(g,.2,1.75,.1);for(let k=0;k<7;k++)beam(n,[cos(k)*.6,0,sin(k)*.6],[cos(k+2)*.6,.18,sin(k+2)*.6],.09,0x6a4526);ball(n,0,.35,0,.5,.45,.6,0x5fb8ff);ball(n,0,.6,.28,.32,.32,.32,0x5fb8ff);ball(n,0,.58,.5,.1,.09,.2,trim)})
const carrot=item(g=>{let o=cyl(g,0,0,0,.22,.9,0xff8a1a,.05,12);o.rotation.x=PI;for(let k=0;k<4;k++)beam(g,[0,.4,0],[.2*sin(k*1.6),.9,.2*cos(k*1.6)],.07,0x3fae4a)})
const donut=item(g=>{mesh(g,0,0,0,new T.TorusGeometry(.75,.42,14,30),0xd99b4e);mesh(g,0,0,.1,new T.TorusGeometry(.75,.39,14,30),0xff6fae);for(let k=0;k<26;k++){let a=k*2.4;let o=box(g,(.75+.2*sin(k*3))*cos(a),(.75+.2*sin(k*3))*sin(a),.48,.17,.06,.06,day[k%6]);o.rotation.z=k}})
const roses=item(g=>{for(let k=0;k<7;k++){let x=.3*cos(k*2.4)*(k?1:0),z=.3*sin(k*2.4)*(k?1:0);beam(g,[0,-.7,0],[x,.3,z],.05,0x3fae4a);ball(g,x,.35,z,.34,.34,.34,0xe8274a)}})
const orb=each(3,()=>item(g=>{g.a=glow(g,0,0,0,1,0xffd76a,.95);g.b=glow(g,0,0,0,.45,0xffffff,1)}))
const light1=(n,v,k=1,c=0xffd76a)=>{let o=orb[n];o.a.material.color.set(c);put(o,v.x,v.y,v.z,0,0,0,k*(1+.12*sin(t*7+n)))}
const globes=[0,1].map(n=>item(g=>{mesh(g,0,0,0,new T.SphereGeometry(1,32,22),new T.MeshBasicMaterial({color:n?0xffb070:0xbfe9ff,transparent:true,opacity:.16,depthWrite:false}),false);glow(g,0,0,-.6,4.4,n?0xff8a3a:0x8fd8ff,.6)}))
const crowdN=(list,e,f)=>list.forEach(([id,x,z,yaw],k)=>A(id,x,z,yaw,typeof e=='string'?e:e[k%e.length],f?f(id,k):{}))
const cheer=(id,k)=>({y:.45*abs(sin(t*6+k)),air:true,pose:full({H:[0,1.95,0],S:[-.08,0,.1*sin(t*6+k)],N:[-.2,0,.12*sin(t*5+k)],A0:[2.7,.35+.2*sin(t*9+k),0,.3],A1:[2.7,.35+.2*cos(t*9+k),0,.3],F0:[-.55,0,0],F1:[.55,0,0]})})
const wave1=(id,k)=>({pose:full({H:[0,1.93+.03*sin(t*5+k),0],S:[0,0,.08*sin(t*3+k)],N:[-.25,0,.1],A1:[2.6,.3+.45*sin(t*9+k),0,.4],A0:[.2,.15,0,.3]})})
const shout=(id,k)=>({pose:full({H:[0,1.9,0],S:[.22+.14*sin(t*9+k),.15*sin(t*4+k),0],N:[-.22,0,.08*sin(t*11+k)],A0:[k%2?2.5+.4*sin(t*10+k):1.3,.3,.2,k%2?.5:.2],A1:[k%2?1:1.5+.3*sin(t*11+k),.3,.1,.4]}),lip:sin(t*13+k*2)>0?4:3,blink:false})
const cr1=[[6,-4.4,1,.5],[3,4.6,.6,-.5],[2,-6.2,3.4,.7],[10,6.3,3,-.7],[8,-3.3,4.6,.3],[12,3.4,4.9,-.3]]
// Wren holding on to something at a world point with both hands
const hold2=(w,v,d=.35)=>{for(let n of [0,1])grab(w,n,v.clone().add(V(0,(n?1:-1)*d,0)),1)}
const S=[
// 0 in my town the old year is a real person
()=>{nye();fwN=0;let v=u,p=old(0,-6+1.6*v,0,'smile',{min:1410+dt*2,glow:34,pose:act({...stand,N:[.5,0,0]},[.18,{...stand,S:[-.1,0,.05],N:[.15,.2,-.1],A1:[2.4,.4,0,.5]},1.5],[.55,{...stand,S:[.12,.1,-.05],N:[.32,-.2,.1],A1:[2.6,.7,0,.3]}],[.8,{...stand,S:[.12,.1,.05],N:[.32,.1,.1],A1:[2.6,.2,0,.4]}])})
 A(8,2.9,1,-.45,'joy',wave1(8,2));wren(-2.3,1.2,.35+.5*E(.35,.6),'wide',{pose:act(standP,[.45,{...standP,N:[-.7,0,0],S:[-.12,0,0],A0:[.6,.4,0,.6],A1:[.6,.4,0,.6]}])})
 hit(.12,.7);C(4.5-4*v,1.3+.6*v,13.5,.2,8.3-.5*v,-4,21.5-1.5*v,-.05+.06*v,17)},
// 1 forty feet, made of clocks
()=>{nye();let v=u,p=old(0,-5,-.25+.5*v,'smug',{min:1412+dt*30,glow:34,pose:{...stand,S:[.02,0,0],N:[.12,-.2+.4*v,.05],A0:[1.1,.9,0,1.7],A1:[1.1,.9,0,1.7]}})
 let y=lerp(1.5,13.2,E(.05,.8,v));C(6*cos(v*2),y+1,9,0,y,-4,lerp(7,8.4,v),.1*sin(v*3),13)},
// 2 we kick him out
()=>{nye();let v=u,d=dt*2.2,k=boom(.95,1),p=old(.4,-7+d+1.1*k,0,k>.15?'shock':'worry',{min:1415,glow:30,pose:addP(full(going(OY,'tired',d*.35,0)),{S:[.25*k,0,0],N:[.2-.4*k,0,0],A0:[.8*k,.6*k,0,0],A1:[.8*k,.6*k,0,0]})})
 let z=-10.8+d;[[6,-5.1],[3,5.1]].forEach(([id,x],n)=>A(id,x*.92,z+2.6,n%2?-.35:.35,n%2?'grit':'laugh',{pose:over(go(id,'jog',d*1.4,n*.3),{A0:[1.6+.3*sin(t*9+n),.3,.1,.2],A1:[1.6-.3*sin(t*9+n),.3,.1,.2]})}))
 hit(.95,.8);track(.3,-3+d*.8,22.5-1*v,.32-.3*v,7.2,2.2,.04*sin(v*5),16)},
// 3 everybody gives him a thing
()=>{nye();let v=u,p=old(0,-7,0,'smile',{min:1418,glow:34,pose:{...kneel,A0:[1,.35,0,.5],A1:[1,.35,0,.5],N:[.42,.35*sin(v*6),0]}})
 let ids=[6,3,16];ids.forEach((id,k)=>{let j=k%2?1:-1,z=1.8-k*2.2,x=j*(3.7-dt*.45),pr=[tape,crate,cups[0],clock,cups[1],stool][k];let P=A(id,x,z,-j*1.05,k%3?'worry':'grit',{pose:addP(full(going(id,'walk',dt*1.2,k*.3)),{A0:[1.3,0,0,.4],A1:[1.3,0,0,.4]})});if(k!=0){let h=here(P,0,1.5,1.7);put(pr,h.x,h.y+.1,h.z,.1*sin(t*5+k),P.g.rotation.y,.1*sin(t*4+k),k==1||k==5?.55:.9)}})
C(1.5-3*v,9.5-1.5*v,14,0,4.8,-1.5,16.5-1.2*v,.03,17)},
// 4 mayor's haircut
()=>{nye();let v=u,off=E(.42,.6,v),p=A(17,-.5,0,.12,v<.42?'smug':'joy',{hat:false,pose:act({...standP,N:[-.1,.3,0],A0:[.7,.9,0,1.8]},[.16,{...standP,N:[-.12,-.35,.12],S:[0,-.2,.05],A0:[.7,.9,0,1.8],A1:[2,.9,.2,1.2]},1.5],[.4,{...standP,S:[.15,0,0],N:[.3,0,0],A0:[2.4,.5,.1,1],A1:[2.4,.5,.1,1]},1.5],[.55,{...standP,S:[-.12,0,0],N:[-.05,.25,0],A0:[2.3,.35,0,.4],A1:[2.3,.35,0,.4]},1.6],[.78,{...standP,S:[.2,.2,0],N:[0,.35,.1],A0:[2.45,.35,0,.3],A1:[2.45,.35,0,.3]}])})
 p.g.updateMatrixWorld(true);let H=p.head.localToWorld(V(0,.62,0)),h=grip(p,0).lerp(grip(p,1),.5);h.y+=.3;let q=H.lerp(h,off);put(wig,q.x,q.y+.35*boom(.3*span(),1),q.z,.1*sin(t*8)*(1+off),p.g.rotation.y+.3*sin(t*5),.12*sin(t*7),1.12*p.K*(1+sqz(.02,.3)))
 F(17,6.4-.5*v,{a:-.1+.25*v,dy:-.08,d:10,roll:.03})},
// 5 ex boyfriend
()=>{nye();let v=u,up=E(.55,.95,v),x=1.35,o=old(1.6,-7.8,-.05,'worry',{min:1425,glow:30,pose:{...kneel,N:[.5,.1,.1]}})
 let P=A(9,x,.3-.3*up,-.25,up>.02?'shock':'smug',{y:4.8*up,air:up>.02,blink:false,pose:up>.02?addP(full(flail(t,9)),{S:[.2,0,0]}):{...standP,N:[0,-.3,.1],A1:[1.4,.1,.2,.7]},gz:.12*sin(t*7)*up})
 P.g.updateMatrixWorld(true);let h=grip(P,1);put(roses,h.x,h.y+.45,h.z+.1,.2,0,.2*sin(t*6),1);let c=here(P,0,2.1,-.6);grab(o,0,c,E(.3,.52,v));
 let w=A(2,-1.5,.9,.95-.7*E(.6,.75,v),v<.55?'grit':'smug',{pose:act({...standP,S:[.4,0,0],A0:[1.5,.1,0,.2],A1:[1.5,.1,0,.2],F0:[-.5,0,.6],F1:[.5,0,-.8]},[.3,{...standP,S:[.55,0,0],A0:[1.6,.1,0,.05],A1:[1.6,.1,0,.05],F0:[-.5,0,.9],F1:[.5,0,-.9]},1.6],[.6,{...standP,S:[-.05,0,.1],N:[-.15,.1,.1],A0:[.6,.3,.6,.9],A1:[.6,.3,.6,.9]},1.5],[.8,{...standP,N:[-.1,.1,-.1],A1:[2.3,.3+.2*sin(t*10),0,.6]}])})
 track(.1,.2,9.8+1.8*up,.1-.2*v,3.4+1.7*up,2.4,.03,11)},
// 6 Mr Bell's diet
()=>{nye();let v=u,b=E(.5,.62,v),m=b*(.5+.5*abs(sin(t*10))),p=A(BELL,0,0,.1,v<.45?'sad':'joy',{lip:b>.2?(sin(t*20)>0?4:1):undefined,sq:.06*sin(t*20)*b,blink:false,pose:act({...standP,N:[.25,-.35,0],A0:[1.4,.2,0,.6],A1:[-.4,.3,0,.3]},[.35,{...standP,N:[0,.3,.1],S:[.05,.1,0],A0:[1.6,.3,0,.3],A1:[-.5,.3,0,.3]}],[.5,{...standP,S:[-.15,0,0],N:[-.2,.1,0],A0:[1.2,.8,0,.2],A1:[1.6,.1,.4,1.3]},1.6])})
 let f=headPos(p),T1=f.clone().add(V(.1,-1.2,1.5));if(b>0)for(let n of[0,1])grab(p,n,T1.clone().add(V((n?1:-1)*.72,-.05,-.1)),b)
 let h=grip(p,0),fl=E(.44,.7,v);put(carrot,h.x-3.5*fl,h.y+.3+3*tossAt(0,1,fl),h.z+.2,.3,0,7*fl,.8);if(v>.36){let q=lerp(0,1,E(.38,.5,v));put(donut,T1.x,T1.y-2.2*(1-q)+.05,T1.z+.1-.5*m*b,-.25,.1,t*.5,.66*q)}
 if(b>.3)burst(f.x,f.y-.4,f.z+1.2,(dt*1.7)%1*.7,{n:9,sp:2.4,up:1.5,k:.16});F(BELL,5.8-.6*v,{a:.12-.2*v,dy:.02,d:10})},
// 7 puts it all in his coat
()=>{nye();let v=u,o=E(.08,.25,v)*(1-E(.72,.9,v)),p=old(0,-6,0,v>.72?'smile':'still',{op:o*.72,day:.1,min:1430,glow:30,pose:act({...stand,N:[.3,0,0]},[.15,{...stand,N:[.45,.1,0],A0:[1.2,.4,.5,1.4],A1:[1.4,.7,0,1]},1.4],[.72,{...stand,N:[.05,0,.12],S:[-.04,0,.03],A0:[1.1,.1,.8,1.7],A1:[1.1,.1,.8,1.7]}])})
 for(let[g,k]of[[wig,0],[donut,1],[roses,2],[cups[0],3]]){let f=clamp((v-.14-k*.12)/.22),a=V([-6,6,-5,5][k],4,2),b=here(p,(k%2?.3:-.3),1,.8);if(f>0&&f<1){a.lerp(b,f);put(g,a.x,a.y+3.5*4*f*(1-f)*.5,a.z,t*5+k,t*4,k,2.1*(1-.75*f))}}
 C(-2+4*v,8.6,11,0,10.2+.8*v,-6,11.2-1.8*v,.03*sin(v*4),17)},
// 8 out of the gate, gone forever
()=>{nye(1.6);let d=dt*2.1,z=-9+d;put(gate,0,0,0);let p=old(0,z,0,'sad',{min:1440,glow:30,pose:addP(full(going(OY,'walk',d*.36,0)),{N:[.12,.25*sin(u*4),0],S:[.08,0,0]})})

 C(1.8-2*u,2.2,14.5,0,8.4,-1,21-1.5*u,.03,18)},
// 9 boy: bye bye
()=>{nye();let p=A(BO,0,0,.05,'laugh',{talk:true,y:.35*abs(sin(t*8)),air:true,blink:false,pose:full({...standP,S:[0,0,.1*sin(t*8)],N:[-.12,0,.1*sin(t*8)],A0:[2.6,.55+.3*sin(t*14),0,.3],A1:[2.6,.55-.3*sin(t*14),0,.3]})});A(8,-5.2,-5,.2,'joy',cheer(8,1));A(12,5.2,-5,-.2,'joy',cheer(12,2));F(BO,6.4-.5*u,{a:.1,dy:.02,d:9})},
// 10 I stole his boot
()=>{nye();let d=dt*5.2,z=-9+d,p=old(2.9,z-9,0,'shock',{glow:30,min:1431,pose:addP(full(going(OY,'jog',d*.33,0)),{A0:[1.4,.2,0,-.2],A1:[1.4,.2,0,-.2],S:[.25,0,0]})})
 let w=wren(-1.5,z,.12*sin(t*3),'laugh',{y:.3*abs(sin(d)),pose:over(go(WR,'sprint',d),{A0:[2.75,.35,0,.35],A1:[2.75,.35,0,.35]}),blink:false});w.g.updateMatrixWorld(true);let h=grip(w,0).lerp(grip(w,1),.5);put(boot,h.x,h.y+.1,h.z-.1,.1*sin(t*9),.7+.2*sin(t*5),.14*sin(t*11),1.45)
 track(.3,z-1,15.5-1.2*u,-.3+.35*u,5.6,1.3,.06*sin(u*7),12)},
// 11 tied his foot to the bell tower
()=>{nye();let v=u,k=boom(.6*span(),1),tr=E(.52,.68,v),p=old(1.5+.4*tr,-5+1.4*tr,.5,tr>0?'shock':'smug',{glow:30,min:1433,blink:false,pose:mix(full({...stand,F1:[.7,.5,.9],S:[.05,0,0]}),full({...stand,S:[.75,0,.12],N:[-.45,0,.1],A0:[2.2,1.1+.5*sin(t*13),0,.2],A1:[2.2,1.1-.5*sin(t*13),0,.2],F0:[-.7,0,-.8],F1:[.7,.4,.7]}),tr)})
 p.g.updateMatrixWorld(true);let f=world(p.ankle[0]),a=V(-4.8,1.3,-7.2),m=a.clone().lerp(f,.5);m.y-=1*(1-tr);rope(a,a.clone().lerp(m,.55).add(V(0,-.35*(1-tr),0)),m,m.clone().lerp(f,.5).add(V(0,-.3*(1-tr),0)),f);cords.forEach(c=>c.scale.x&&0)
 bell.rotation.z=.9*sin(t*9)*tr;wren(-3.6,-2.6,.25,'laugh',{pose:act({...standP,S:[.4,.2,0],N:[0,.2,0],A0:[1.1,.1,.4,.6],A1:[1.1,.1,.4,.6]},[.35,{...standP,S:[-.2,0,.1],N:[-.1,.2,0],A0:[1.7,.3,0,.9],A1:[1.9,.3,0,1]},1.6],[.6,{...toss}])});hit(.6*span(),.45)
 C(-.5+1.5*v,2,13.5,-.2,7.8,-5,21,.04,17)},
// 12 stopped the big clock with my body
()=>{open([],'night');BL(0xffdca0,40,[2,10,9]);snow(0,3,1.8);bigC.visible=true;let sh=.04*sin(t*38),ang=-.52+sh;setClk(bigC.c,0);bigC.c.m.rotation.z=.5+sh;bigC.c.h.rotation.z=.09;bigC.g0.rotation.z=sh*2;bigC.g1.rotation.z=-sh*2
 let tip=V(-sin(.5+sh)*3.1,8+cos(.5+sh)*3.1,.6),w=wren(tip.x+1.15,tip.z+.45,-.35,'grit',{y:tip.y-3.7,air:true,gz:.42+sh,blink:false,pose:full({H:[0,1.95,0],S:[.05,-.1,.12],N:[-.1,.45,-.15+sh],F0:[-.9,.2+.1*sin(t*21),.2],F1:[.9,.5+.1*cos(t*19),.35],A0:[2.5,.2,0,.3],A1:[2.5,.2,0,.3]})})
 for(let n of[0,1])grab(w,n,V(tip.x+(n?.25:-.12),tip.y+(n?.55:-.15),tip.z+.3),1);if(sin(t*31)>.2)burst(0,8,.8,(dt*2)%.5,{n:10,sp:3,up:3,k:.16,from:10});quake=.03;C(.5+1.5*u,6.5,14,-.3,8,0,13.5-4*u,.05+.05*u,14)},
// 13 whole town shouting
()=>{nye();let v=u;crowdN([[6,0,2,0],[2,-3.7,.4,.15],[3,3.7,.4,-.15],[8,-2.1,-4.6,0],[12,2.1,-4.6,0]],['panic','grit','shock'],shout);let p=old(0,-11,0,'worry',{glow:24,min:1430,pose:{...stand,N:[.35,.2*sin(t*2),0]}})
 C(-3+4*v,5.4-2*v,13.5,0,5.6,0,17.5-2*v,.07*sin(v*5),14)},
// 14 boy: let him go
()=>{nye();let p=A(BO,0,0,0,'panic',{talk:true,blink:false,pose:act({...standP,S:[-.1,0,0],A0:[2.3,.4,0,.5],A1:[2.3,.4,0,.5]},[.2,{...standP,S:[.45,0,0],N:[-.35,0,0],A0:[1.2,.5,0,.2],A1:[1.2,.5,0,.2],F0:[-.6,0,.6],F1:[.6,0,-.5]},1.7])});crowdN([[2,-5.2,-5,.2],[6,5.2,-5,-.2]],'panic',shout);hit(.2,.25);F(BO,6.2-.6*u,{a:.05,dy:.0,d:9,up:-.5})},
// 15 but I couldn't
()=>{nye(.6);let v=u;put(boot,-.05,0,1.1,0,.5,0,1);let w=wren(.1,-.6,.1,'worry',{pose:{...standP,S:[.18,0,0],N:[.05,.25*sin(v*5),0],A0:[1.2,.35,.3,.8],A1:[1.2,.35,.3,.8]}});for(let n of[0,1])grab(w,n,V(n?.62:-.68,2.05,.95),.9);w.g.updateMatrixWorld(true);C(.8,3.6,10,0,3,0,7.6-.8*v,.02,10)},
// 16 last year that had my grandad in it
()=>{nye(.6);let v=u,w=wren(0,0,.08,v>.45?'cry':'sad',{tear:v>.4,pose:act({...standP,N:[.35,-.1,0],S:[.12,0,0],A0:[1.2,.1,.4,1.1],A1:[1.2,.1,.4,1.1]},[.45,{...standP,N:[-.05,.1,.08],S:[.05,0,0],A0:[1.1,.1,.5,1.3],A1:[1.1,.1,.5,1.3]}],[.8,{...standP,N:[.12,-.12,-.1],S:[.1,0,0],A0:[1.1,.1,.5,1.45],A1:[1.1,.1,.5,1.45]}])}),h=here(w,0,.72,1.5);put(photo,h.x,h.y,h.z,-.14,.08,.03*sin(t*2),.86);for(let n of[0,1])grab(w,n,V(h.x+(n?1:-1)*.72,h.y-.1,h.z-.02),1);HL(V(1,5,4),5,0xffd9a0);let H=headPos(w);C(.4,H.y,9,0,H.y-1.05+.3*v,0,5.2-.5*v,.02,9)},
// 17 March: bike
()=>{past('morning');let d=dt*5.5,z=-10+d,wb=sin(t*5.2),w,x=.35*wb;put(bike,x,0,z,0,.16*wb,.13*wb,1);bike.w.forEach(q=>q.rotation.z=d/.8)
 w=wren(x-.05*wb,z-.35,.16*wb,'panic',{y:1.0,gz:.13*wb,air:true,blink:false,blow:-.2,sit:[1.15+.3*sin(d*1.3),1.15-.3*sin(d*1.3)],knee:[1.3+.3*sin(d*1.3),1.3-.3*sin(d*1.3)],pose:addP(standP,{S:[.25,0,-.1*wb],N:[-.15,.15*wb,-.15*wb]})});for(let n of[0,1])grab(w,n,bike.localToWorld(V(sides[n]*.8,2.7,.6)),1)
 let g=A(GD,3.1,z-1.6,-.35,'laugh',{pose:addP(go(GD,'jog',d),{S:[.2,0,0],N:[-.05,-.15,0]})});grab(g,0,bike.localToWorld(V(.15,2.4,-1)),.95);flock(-2,6,z-9,u*.8,.6);track(1.2,z-.3,10.6-.8*u,.62-.3*u,3.3,2,.04*wb,11)},
// 18 July: sausages
()=>{past('garden');let v=u;put(grill,.2,0,1.1,0,0,0,1);fire(.2,2.5,.9,.9+.2*sin(t*9),2);HL(V(.2,4,3.5),4,0xff8a3a);let g=A(GD,-.1,-1.5,.1,v<.5?'shock':'joy',{blink:false,pose:act({...standP,S:[-.2,0,0],A0:[1.6,.7,0,.8],A1:[2,.7,0,.6]},[.25,{...standP,S:[.1,.2,0],N:[0,.2,0],A0:[1.5+.2*sin(t*18),.9,0,.6],A1:[1.6,.6,0,.5]},1.6],[.5,{...standP,S:[-.08,0,.08],N:[-.1,.1,.1],A0:[.6,.8,0,1.6],A1:[2.5,.45,0,.3]},1.5])});g.g.updateMatrixWorld(true);let h=grip(g,1);put(wurst,h.x,h.y+1.15,h.z+.1,0,0,.15*sin(t*8),1);flames[21].position.set(h.x,h.y+1.6,h.z);flames[21].scale.setScalar(1.6)
 wren(3.7,-.4,-.45,'laugh',{pose:addP(full(framePose(1.85,.25+.15*sin(t*9),-.15)),{A0:[.7,.1,.7,1.5],A1:[.7,.1,.7,1.5]})});brG.forEach((o,k)=>{let f=(t*.5+k/6)%1;o.visible=true;o.position.set(.2+sin(k)*f*2,4.5+5*f,.5);o.scale.setScalar(1.5+4*f);o.material.color.set(0x3a3440);o.material.opacity=.5*(1-f)});track(1.4,0,12-1.2*v,-.12+.2*v,4,2.4,.03,12)},
// 19 October: empty chair
()=>{inside();let v=u;put(chair,-.8,0,-1.2,0,.18,0,1.15);HL(V(-.4,5.6,1.2),9,0xffcf8a);let w=wren(2.8,.7,-1.25,'sad',{pose:{...standP,S:[.1,0,0],N:[.18,.35,0],A0:[.15,.1,.2,.4],A1:[.15,.1,.2,.4]}});motes(-.4,2,0,3,0xffdf9c,.8,.1);C(1.5-1*v,4.2,12,.9,3,-.4,11.6-1.2*v,.0,12)},
// 20 new year never met him
()=>{nye(.8);put(gate,0,0,-6,0,0,0,.72);let v=u;for(let k=0;k<3;k++)light1(k,V((k-1)*1.6,3.4+k%2,-9),7+3*sin(t*2+k)*.3+3*v,0xffc84f);let w=wren(0,1,.45+.3*v,'sad',{tear:true,pose:{...standP,N:[.08,.25,.08],S:[.12,0,0],A0:[.7,.1,.7,1.6],A1:[.7,.1,.7,1.6]}});put(photo,...here(w,0,.8,1).toArray(),-.2,w.g.rotation.y,.1,.7);C(0,3.6,12,0,4.4,-1,10-1.8*v,.0,11)},
// 21 grabbed the leg
()=>{nye();let v=u,d=dt*2.6,p=old(1.3,-7+d,0,'worry',{glow:30,min:1437,pose:addP(full(going(OY,'walk',d*.34,.1)),{N:[.45,-.1,0],S:[.12,0,0]})});p.g.updateMatrixWorld(true);let a=world(p.ankle[0]),k=world(p.knee[0][1]),m=a.clone().lerp(k,.55),j=E(.05,.24,v);let w=wren(lerp(-4.5,m.x-2.35,j),lerp(m.z+4,m.z+.5,j),lerp(2.2,1.0,j),'grit',{y:max(0,m.y-2.4)*j+1.6*tossAt(.02,.24,v),air:true,blink:false,gx:.0,gz:.12*sin(t*5),pose:mix(full(toss),full({H:[0,1.8,0],S:[.15,0,.1*sin(t*6)],N:[-.15,-.75,.1],A0:[1.4,.4,.3,.6],A1:[1.4,.4,.3,.6],F0:[-.5,.5,.9],F1:[.6,.3,.6]}),j)})
 for(let n of[0,1])grab(w,n,m.clone().add(V(n?-1.5:-.55,n?.5:0,n?-.3:1.6)),j);hit(.24*span(),.4);track(-.6,m.z,11.5-3.5*v,-.32+.1*v,4.2-.7*v,2,.04*sin(v*6),11)},
// 22 please don't take him
()=>{nye(.7);let v=u,p=old(1.95,-1.2,0,'sad',{glow:20,pose:stand});p.g.updateMatrixWorld(true);let m=world(p.ankle[0]).lerp(world(p.knee[0][1]),.5);let w=wren(m.x-2.35,m.z+.7,.75,'cry',{tear:true,talk:true,y:.05,pose:{...standP,S:[.1,0,.06*sin(t*7)],N:[-.38,-.3,.14],A0:[1.4,.4,.3,.6],A1:[1.4,.4,.3,.6]}});for(let n of[0,1])grab(w,n,m.clone().add(V(n?-1.5:-.6,.3*n,n?-.2:1.6)),1);HL(headPos(w).add(V(-.5,1,3)),6,0xffd9b0);F(WR,3.9-.4*v,{a:-.7,dy:.04,up:.6,d:8,side:.1})},
// 23 the old year stopped
()=>{nye(.7);let v=u,p=old(0,-5,0,v<.5?'shock':'sad',{glow:30,min:1438,blink:v>.5&&v<.58,pose:act({...stand,N:[-.1,0,0]},[.2,{...stand,N:[.05,.1,0],S:[.05,0,0]},1.4],[.5,{...stand,N:[.5,-.12,.1],S:[.22,-.05,0]}])});let H=headPos(p);C(-1.5,H.y-5.5+1.5*v,9,H.x,H.y-.3,H.z,10.5-1.5*v,.04-.04*v,15)},
// 24 knelt, ground shook
()=>{nye();let v=u,k=E(.05,.42,v),p=old(0,-6.2,0,'sad',{glow:32,min:1438,pose:mix(full({...stand,N:[.5,0,0],S:[.2,0,0]}),kneel,k)});hit(.42*span(),1.5);let q=(v-.42)*span();wave(0,.15,-3,q*1.2,11);if(q>0){burst(-2,.1,-3,q,{n:35,sp:7,up:4,k:.35});burst(2.4,.1,-3,q,{n:35,sp:7,up:4,k:.35,from:35})}let bn=.9*boom(.42*span(),1);wren(2.3,1.8,-.5,'wide',{y:bn*abs(sin(t*9)),air:bn>.1,pose:mix(standP,full(toss),bn)});C(-3+2*v,2.4,13,0,6.6-1.2*v,-4,18.5-1.5*v,.04,17)},
// 25 opened his coat
()=>{nye();let v=u,o=E(.25,.75,v),p=old(0,-6.2,0,'still',{glow:20+12*o,op:o,day:.35*o,min:1438,col:0xffd27a,pose:mix(kneel,full({...kneel,S:[.08,0,0],N:[.45,0,0],A0:[.9,1,0,.9],A1:[.9,1,0,.9]}),E(.1,.6,v))});for(let j of sides)grab(p,j<0?0:1,oc.f[j<0?0:1].localToWorld(V(-j*.95,.1,.15)),1);wren(-1.9,1.4,.85,'wide',{pose:{...standP,N:[-.25,0,0]}});if(v>.3){motes(0,3,-2,4,0xffd76a,1.6*o,1.2)}fx.bloom.value=.5+.5*o;C(1.5-1.5*v,4,11.5,0,5.6,-5,14.5-2*v,.0,16)},
// 26 inside were all the days
()=>{nye(.5);let v=u,p=old(0,-6.2,0,'smile',{glow:28,op:1,day:.35+.65*v,col:0xffd27a,min:1438,pose:{...kneel,S:[.08,0,0],N:[.5,0,0],A0:[.9,1.1,0,.8],A1:[.9,1.1,0,.8]}});motes(0,1.5,.5,5,0xffd76a,2,.8);let w=wren(1.5,1.6,.35-.5*v,'wide',{blink:false,pose:act({...standP,N:[-.1,-.4,0]},[.4,{...standP,N:[-.3,.3,.1],S:[-.05,.2,0],A1:[1.9,.3,.1,.3],A0:[.5,.3,.2,.8]}],[.8,{...standP,N:[-.35,-.1,-.1],S:[-.08,0,0],A1:[2.2,.4,.1,.3],A0:[2,.4,.1,.4]}])});for(let k=0;k<3;k++)light1(k,V(1.5+1.7*sin(t*1.1+k*2.1),3.6+.7*sin(t*1.7+k),1.9+1.1*cos(t*1.1+k*2.1)),1.1,day[k]);HL(headPos(w).add(V(0,.3,2.6)),7,0xffd27a);fx.bloom.value=.8;C(1.8-1.2*v,3.7,11,.7,4.8-.3*v,-2,10.8-1.2*v,.03,13)},
// 27 giant: bad ones
()=>{nye(.5);let v=u,p=old(0,-6.2,.1,'sad',{talk:true,glow:40,op:1,day:.5,min:1439,pose:act({...kneel,N:[.2,.15,0],S:[.12,0,0]},[.4,{...kneel,N:[.12,-.2,.12],S:[.1,-.05,.04],A1:[1.2,.5,.1,1]}],[.75,{...kneel,N:[.3,.1,0],S:[.16,0,0]}])});F(OY,3.7-.35*v,{a:-.1+.15*v,dy:.12,up:-.8,d:4.4})},
// 28 giant: good ones
()=>{nye(.5);let v=u,p=old(0,-6.2,-.1,v<.6?'still':'smile',{talk:true,glow:42,op:1,day:.7,min:1439,pose:act({...kneel,N:[.25,-.3,-.1],S:[.1,0,0]},[.3,{...kneel,N:[.22,.2,.1],S:[.1,.05,0],A0:[1.5,.4,.2,.8]},1.2],[.68,{...kneel,N:[.4,.1,.12],S:[.18,0,0],A0:[1.3,.3,.2,1]}])});p.g.updateMatrixWorld(true);let h=grip(p,0);for(let k=0;k<3;k++)light1(k,h.clone().add(V(.7*sin(t+k*2),1+.4*sin(t*2+k),1+.5*cos(t+k*2))),1.6,day[k]);F(OY,5-.4*v,{a:.18-.15*v,dy:.18,up:-.6,d:4.2})},
// 29 March wobbling, July on fire
()=>{nye(.4);motes(0,3,-3,6,0xffd76a,2,.6);let v=u,f=E(.44,.54,v),A1=V(lerp(0,-7,f),4.3+.15*sin(t*2),0),B=V(lerp(7,0,f),4.3+.15*sin(t*2+1),0),wb=sin(t*5);HL(V(0,5,4.5),14,f<.5?0xdff4ff:0xffb070)
 if(f<1){put(globes[0],...A1.toArray(),0,0,0,2.35);put(bike,A1.x-.65,A1.y-1.35,.2,0,.95+.2*wb,.16*wb,.52);bike.w.forEach(q=>q.rotation.z=t*5);A(GD,A1.x+1.05,.1,-.75,'laugh',{k:.38,y:A1.y-1.4,air:true,pose:going(GD,'jog',t*4.5,0)});cast[GD].contact.visible=false}
 if(f>0){put(globes[1],...B.toArray(),0,0,0,2.35);put(grill,B.x+.15,B.y-1.6,.75,0,.2,0,.62);fire(B.x+.15,B.y-.1,.7,.75,1.4);if(f>=1||v>.5){let g=A(GD,B.x-.1,-.55,.1,'shock',{k:.46,y:B.y-1.45,air:true,blink:false,pose:addP(full(flail(t,1)),{})});cast[GD].contact.visible=false}}
 C(.6*sin(v*4),4.5,10,0,4.3,0,6.6-.5*v,.02*sin(t),10)},
// 30 I keep them safe
()=>{nye(.6);let v=u,o=1-.75*E(.5,.8,v),p=old(-.6,-6,.12,'smile',{talk:true,glow:40,op:o,day:.5*o,min:1439,pose:act({...kneel,N:[.4,.2,0],S:[.15,0,0]},[.18,{...kneel,N:[.42,.3,.1],S:[.18,.05,0],A1:[1.1,.5,0,.8]}],[.55,{...kneel,N:[.42,.2,-.06],S:[.2,0,0],A0:[1.2,.1,.8,1.6],A1:[1.2,.1,.8,1.6]},1.1])});let w=wren(2.7,1.1,-.75+.1*sin(v*5),v>.6?'smile':'sad',{tear:true,pose:{...standP,N:[-.3,.12,.08],A0:[.8,.1,.6,1.4],A1:[.8,.1,.6,1.4]}});C(1.2,3.6,12.5,.7,5.8,-3,14.6-1.4*v,.02,14)},
// 31 tiny light in my hand
()=>{nye(.6);let v=u,g=E(.02,.26,v),sn=v>.55,w=wren(0,0,.1,sn?(v>.68?'laugh':'smile'):'wide',{tear:v>.6,blink:sn&&v<.68,pose:act({...standP,N:[-.25,0,0],A0:[1.3,.1,.3,.9],A1:[1.3,.1,.3,.9]},[.28,{...standP,N:[.15,0,.05],S:[.1,0,0],A0:[1.3,.05,.45,1],A1:[1.3,.05,.45,1]}],[.55,{...standP,N:[.28,0,-.08],S:[.2,0,0],A0:[1.35,.05,.5,1.3],A1:[1.35,.05,.5,1.3]},1.3],[.7,{...standP,N:[-.1,.05,.12],S:[-.03,0,.05],A0:[1.2,.05,.5,1.15],A1:[1.2,.05,.5,1.15]},1.4])});let q=here(w,0,1.15,1.35);for(let n of[0,1])grab(w,n,q.clone().add(V((n?1:-1)*.28,-.25,0)),1);let o=V(-1.6,8,1).lerp(q.clone().add(V(0,.2,.15)),g);light1(0,o,1.5);HL(o.clone().add(V(0,.3,1)),7,0xffcf6a);if(sn)breathP(o.x,o.y+.3,o.z);let H=headPos(w);fx.bloom.value=.8;C(.5-.6*v,H.y+.4,9,0,H.y-.75,0,5.3-.6*v,.02,9)},
// 32 gave him back his boot
()=>{nye();let v=u,g=E(.25,.6,v),p=old(-2.7,-6,.2,'joy',{glow:32,min:1439,pose:{...kneel,A1:[1.2,.2,0,.4],N:[.5,.1,.05]}});let w=wren(2.7,1,-2.2+1.4*E(.6,.8,v),'smile',{pose:mix(full({...standP,A0:[2.5,.3,0,.3],A1:[2.5,.3,0,.3],S:[-.1,0,0]}),full({...standP,N:[-.2,0,0],A1:[2.4,.3,0,.4]}),g)});w.g.updateMatrixWorld(true);let h=grip(w,0).lerp(grip(w,1),.5),T1=V(2,5,-.4),q=h.clone().lerp(T1,g);grab(p,1,T1.clone().add(V(0,.4,-.6)),E(0,.25,v));put(boot,q.x,q.y-.1+.6*g,q.z,0,.9,.1*sin(t*7),1.4);C(1,3.4,12.5,.5,5.8,-3,17.6-1*v,.02,14)},
// 33 countdown, holding his finger to the gate
()=>{nye(1.2);put(gate,0,0,4.5);let v=u,d=dt*2.1,z=-8+d,p=old(-1.2,z,0,'smile',{glow:32,min:1439+v*.9,pose:addP(full(going(OY,'walk',d*.33,0)),{N:[.42,-.3,.05]})});p.g.updateMatrixWorld(true);let H=V(1.45,4.9+.15*sin(d*2),z+1.7);grab(p,1,H.clone().add(V(-.1,.75,-.1)),1);let w=wren(2.5,z+1.7,-.05,'smile',{tear:true,pose:addP(full(going(WR,'walk',d*1.05,0)),{N:[-.28,.35,.1]})});grab(w,0,H,1);light1(0,here(w,.8,.9,1.0),.9)
 crowdN([[8,-5.6,1.2,.9]],['joy','sad'],wave1);C(2.2-2*v,2.6,14.8,.2,6.6,-1+.4*d,18.5-1.6*v,.02,16)},
// 34 three two one
()=>{nye(.8);let v=u,p=old(0,-5,0,'smile',{glow:34+45*v*v,min:1439.6+v*.4,col:0xffe2a0,pose:act({...stand,N:[.4,.1,0]},[.3,{...stand,N:[-.1,0,0],S:[-.05,0,0],A0:[1,.9,0,.4],A1:[1,.9,0,.4]},1.4],[.7,{...stand,N:[-.35,0,0],S:[-.18,0,0],A0:[1.7,1.2,0,.1],A1:[1.7,1.2,0,.1]},1.4])});setClk(oc.c,719+v);motes(0,8,-3,4,0xffe08a,3*v,4);fx.bloom.value=.4+.5*v*v;fx.flash.value=.5*max(0,v-.85)/.15;quake=.12*v;C(0,6,13,0,11.4,-5,12-3.5*v,.03*sin(t*20)*v,16)},
// 35 turned into fireworks
()=>{nye(.5);let v=u,q=dt;for(let k=0;k<5;k++)fw([0,-2,2.4,0,0][k],[11,8,8.5,14,5][k],-6,q/2.4-.02*k,[11,8,8,9,7][k],[0,1,3,2,5][k]);show(1.7,-14,17,q-.7);fx.flash.value=.7*exp(-5*q);fx.bloom.value=.8;hit(.01,1.4)
 crowdN([[3,-4,-.5,.6],[12,4,-.5,-.6]],'joy',cheer);wren(0,2,.55,'joy',{pose:{...standP,N:[-.4,-.2,0],S:[-.15,0,0],A0:[.8,.3,0,.4],A1:[.8,.3,0,.4]}});C(0,2.4+.8*v,15,0,8.6,-5,24-1*v,.02,18)},
// 36 the new year, very small
()=>{nye(.7);show(.8,-15,18);let v=u,pk=E(.3,.5,v);put(boot,0,-.1,0,0,.35,.03*sin(t*18)*(v>.12&&v<.3),1.5);let p=baby(.0,-.42,.1,v<.6?'wide':'smile',{y:.4+2.05*pk+.12*sqz(.5*span()),air:true,pose:{...standP,N:[-.1,.45*sin(v*9),.15],A0:[1.5*pk,.45*pk,.2,.9],A1:[1.5*pk,.45*pk,.2,.9]}});HL(V(0,5.4,3),9*pk+2,0xffd27a);C(1.4-1.4*v,2.4,11,0,3.1,0,lerp(10.5,6,E(.2,.8,v)),.02,11)},
// 37 did I miss anything
()=>{nye(.7);show(.8,-15,18);put(boot,0,-.1,0,0,.35,0,1.5);baby(0,-.42,.05,'smile',{talk:true,y:2.45,air:true,blink:false,pose:act({...standP,N:[0,.2,.2],A0:[1.5,.45,.2,.9],A1:[1.5,.45,.2,.9]},[.4,{...standP,N:[-.1,-.1,-.28],A0:[1.1,1,0,1.2],A1:[1.1,1,0,1.2]},1.5])});HL(V(0,5.8,3.2),9,0xffd27a);F(NY,5.6-.5*u,{a:.05,dy:.1,up:.4,d:14})},
// 38 told him all about grandad
()=>{nye(.7);show(.6,-15,18);let v=u;put(crate,.35,0,-.3,0,0,0,1.6);let w=wren(-1.35,.15,.42,v<.5?'smile':'laugh',{y:-.25,air:true,sit:[1.45,1.45],knee:[1.45,1.45],talk:true,pose:act({...standP,N:[0,.4,0],A0:[1.2,.4,0,.8],A1:[.8,.1,.4,1.5]},[.25,{...standP,S:[-.05,0,.1],N:[-.15,.3,.1],A0:[2.5,.5,0,.4],A1:[.9,.1,.4,1.6]},1.4],[.5,{...standP,S:[.12,.1,-.1],N:[.05,.4,-.1],A0:[1.5,.9,0,.4],A1:[.9,.1,.4,1.4]},1.4],[.75,{...standP,S:[0,.1,.08],N:[0,.35,.12],A0:[2.2,.3,.2,1],A1:[1,.1,.4,1.6]},1.4])});baby(2.1,.3,-.5,v<.6?'wide':'laugh',{y:1.02,k:.62,air:true,sit:[1.5+.2*sin(t*7),1.5-.2*sin(t*7)],knee:[.8,.8],blink:false,pose:{...standP,N:[-.15,.3,.1*sin(t*5)],A0:[1,.3,.5,1.3],A1:[1,.3,.5,1.3]}});HL(V(.6,4.6,3.6),8,0xffd27a);C(.6-1*v,3.4,11,.3,3,0,10-.8*v,.02,11)},
// 39 never really leaves
()=>{nye(.8);show(1.7,-15,17);let v=u;for(let[a,b,x,z,h]of[[6,2,-4,-2.6,.5],[3,8,4,-2.6,-.5]]){A(a,x-1.6,z,.5,'joy',{pose:{...standP,N:[0,-.1,.18],S:[0,0,-.06*sin(t*4+x)],A1:[1.2,.6,.1,.5]}});A(b,x+1.6,z+.1,-.5,'laugh',{pose:{...standP,N:[0,.1,-.18],S:[0,0,-.06*sin(t*4+x)],A0:[1.2,.6,.1,.5]}})}
 wren(-.8,3,.2,'smile',{pose:{...standP,N:[-.1,0,.1],S:[0,0,.05*sin(t*4)]}});baby(1.5,3.2,-.2,'joy',{k:.6,...cheer(NY,2)});C(-2+3*v,3+3*v,14,0,7-.6*v,-2,17+1.5*v,.02,17)},
// 40 carry the best bit
()=>{nye(.5);let v=u,b=E(.42,.7,v);if(v>.3)show(.6,-17,24,dt-.3*span());let w=wren(0,2,.1,v<.5?'smile':'joy',{tear:v>.35,pose:act({...standP,N:[.25,0,.08],A0:[1.2,.05,.6,1.5],A1:[1.2,.05,.6,1.5]},[.35,{...standP,N:[-.12,.12,.1],S:[-.05,0,0],A0:[1.15,.05,.7,1.6],A1:[1.15,.05,.7,1.6]}],[.62,{...standP,N:[-.3,.25,.1],S:[-.1,.1,0],A0:[1.15,.05,.7,1.6],A1:[2.6,.4+.12*sin(t*5),0,.3]},1.1])});let q=here(w,-.05,1.05,1.05);grab(w,0,q.clone().add(V(.05,-.15,.15)),1);if(v<.55)grab(w,1,q.clone().add(V(.2,-.25,.1)),1-E(.45,.55,v));light1(0,q,1.3+.25*beat1());HL(q.clone().add(V(0,.8,1.6)),6,0xffcf6a);if(b>0)skyBike(-.2,12.4,-7,1.55,b);fx.bloom.value=.7;let H=headPos(w);C(.4-.4*v,lerp(H.y,3,b),12.5,0,lerp(H.y-.6,7.6,b),lerp(2,-1,b),lerp(5.2,15.5,b),.0,13)}
]
function pre(time){
 setup(time);window.steps={};fwN=0;OL.intensity=0;slateM.color.set(0xe6eeff);S[i]()
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}
}
window.frame=time=>{pre(time);return render()}
