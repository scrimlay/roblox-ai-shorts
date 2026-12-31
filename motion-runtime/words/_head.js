const wob=(k=0,a=.08,sp=3)=>a*sin(dt*sp+k)
const pop=(a,x=dt)=>{let q=x-a;return q<0?0:1-exp(-5.5*q)*cos(13*q)}        // springy 0 -> 1 with overshoot
const sqz=(a,k=.35,x=dt)=>{let q=x-a;return q<0?0:-k*exp(-7*q)*cos(15*q+.6)}   // squash that rings out
const boom=(a,k=1,x=dt)=>{let q=x-a;return q<0?0:k*exp(-4.5*q)}
const cutN=n=>min(n-1,floor(u*n)),vN=n=>(u*n)%1
const open=(g,look)=>{for(let q of [].concat(g))q.visible=true;light(look)}
function F(id,h,{a=0,up=0,push=0,roll=0,side=0,d,dy=.11,fo}={}){let p=headPos(cast[id]),K=cast[id].K,y=cast[id].g.rotation.y+a,hh=(h-push*u)*K;d=(d||9)*K;let sx=cos(y)*side*K,sz=-sin(y)*side*K;C(p.x+sin(y)*d+sx,p.y+up*K,p.z+cos(y)*d+sz,p.x+sx,p.y-dy*hh,p.z+sz,hh,roll,fo||d)}
const brG=Array.from({length:6},()=>add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8f2ff,transparent:true,depthWrite:false})),0,0,0))
function breathP(x,y,z){brG.forEach((o,k)=>{let v=((dt*.7+k/6)%1);o.visible=true;o.position.set(x-.5*v+.1*sin(k*3),y+.35*v,z+.6*v);o.scale.setScalar(.25+1.1*v);o.material.opacity=.4*(1-v)*min(1,v*5)})}
function hit(a,strength=1){
 let b=boom(a,strength);quake=b*.153;linesOn=.4*b;fx.radial.value=.04*b;fx.flash.value=.07*b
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
const counter=item(g=>{box(g,0,2,0,5.46,.32,2,oak,.1);for(let j of sides)box(g,j*2,1,0,.38,2,.54,walnut)})
const hg=add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xff8a3a,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending})),0,0,0),hg2=add(s,new T.Sprite(hg.material.clone()),0,0,0)
