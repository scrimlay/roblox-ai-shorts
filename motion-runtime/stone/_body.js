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
const babe=item(g=>{let o=ball(g,0,0,0,1.75,.92,.95,0xfff1cf);o.rotation.z=.1;ball(g,-.72,.2,.1,.86,.84,.82,mat('#ffcfa3'));ball(g,-.86,.44,.02,.72,.5,.76,0x7a3416);ball(g,-.25,.02,.12,.5,1.02,1.06,0xff7a1a)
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
function carried(e,lvl,q={}){let m=q.m,b=1.12,P=here(m,1.5,.25,1.42),p=nell(P.x,P.z,m.g.rotation.y,e,{y:P.y+(q.dy||0),gz:b,air:true,lvl,sit:[1.15,.95],knee:[1.35,1.2],pose:addP({...standP,A0:[.9,.1,.5,1.5],A1:[1.4,.2,.6,1.3],N:[-.05,-.12,.3],S:[.2,0,.1]},q.add||{}),blink:q.blink,gaze:q.gaze,tear:q.tear,still:q.still})
 p.legs[0].updateMatrixWorld(true);grab(p,1,here(m,-.45,1.75,.72),.95);p.g.updateMatrixWorld(true);stone(NE,lvl);return p}
// a neighbour hugging a statue: `th` 0 rock .. 1 warm
function thaw(a,b,x,z,yaw,th,ph=0){let c=cos(yaw),sn=sin(yaw),w=(u,v)=>[x+u*c+v*sn,z-u*sn+v*c],[ax,az]=w(-.05,1.0*sizes[a]),[bx,bz]=w(.05,-1.05)
 let sway=.06*sin(t*4+ph),L=lerp(5.6,-.6,th),B=(th<.02?rock1:A)(b,bx,bz,yaw,th>.45?'joy':'sad',{pose:full({S:[.1,0,sway*th],N:[.1,.3,.1],A0:[1.2,.35,.1,.6],A1:[1.2,.35,.1,.6]})});stone(b,L);heat(b,th>0&&th<1?1.6:0)
 let p=A(a,ax,az,yaw+PI,'laugh',{pose:full({S:[.16,0,sway],N:[.05,-.35,.16],A0:[1.3,.5,.1,.5],A1:[1.3,.5,.1,.5],H:[0,1.92,.1]}),y:.28*abs(sin(t*6+ph))*th})
 if(th>.4){let f=E(.4,.7,th);for(let n of[0,1])grab(B,n,here(p,-sides[n]*.6,1.2,-.6),f)}for(let n of [0,1])grab(p,n,here(B,-sides[n]*.7,1.35-.4*n,-.6),.95);return[p,B]}
