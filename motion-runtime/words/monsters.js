// Poses are rebuilt from the shot clock, even when frames arrive out of order.
const sides=[-1,1],each=(n,f)=>Array.from({length:n},(_,k)=>f(k))
function link(o,a,b,w){
 o.position.copy(a).lerp(b,.5);o.scale.set(w,a.distanceTo(b)+w*.51,w)
 o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())
}
function eye(p,x,y,z,r,iris,lashes=false){
 let g=G(p,x,y,z),pupil=G(g,0,0,.74*r)
 ball(g,0,0,0,2*r,2*r,1.7*r,0xfff7db)
 ball(pupil,0,0,0,1.24*r,1.29*r,.43*r,iris)
 ball(pupil,0,0,.17*r,.86*r,.96*r,.32*r,0x140f25)
 ball(pupil,-.22*r,.26*r,.32*r,.3*r,.32*r,.1*r,basic(0xffffff))
 if(lashes)for(let j of [-1,0,1])beam(g,[j*.46*r,.76*r,0],[j*.8*r,1.49*r,.18],.074,night)
 return (n,q)=>{g.scale.y=q.laugh?.22:1-.95*pulse(0,.085,.18,(t+n*.86)%3.21);pupil.position.x=r*.19*sin(t*3+n*.38);pupil.position.y=-r*(.18+.14*cos(t*4+n))}
}
function puppet(build){
 let body,eyes=[],animate
 let rig=item(g=>{shadow(g,0,.04,0,7.8,4.6);body=G(g);animate=build(body,(...a)=>eyes.push(eye(...a)))})
 return (x,z,k=1,q={})=>{
 put(rig,x,q.y||0,z,0,q.yaw||0,0,k)
 body.position.y=.14*abs(sin(t*4))+(q.laugh?.35*abs(sin(t*10)):0)
 body.rotation.z=.037*sin(t*3)+(q.lean||0)
 body.scale.y=1+.025*sin(t*4)+(q.sq||0)
 eyes.forEach((a,n)=>a(n,q));animate(q)
 return rig}
}
const chicken=puppet((g,look)=>{
 let white=0xffefd1,gold=0xf78a12
 ball(g,0,4.1,-.6,5.5,5.5,5,white)
 let head=G(g,0,7,0)
 ball(head,0,0,0,4,4.3,3.8,white)
 each(4,n=>ball(head,0,2.14-.18*n,.93-.64*n,.85,1.62,.99,straw).rotation.x=-.48)
 let beak=G(head,0,-.72,1.66)
 for(let j of sides){
 look(head,j*.92,.23,1.54,j>0?.94:.77,0xff8220)
 ball(head,j*.41,-1.46,1.51,.76,1.55,.81,straw)
 }
 for(let j of sides)ball(beak,0,.27*j,.56,2.05,.6,2.11,gold)
 let limbs=sides.map(j=>{
 let wing=G(g,j*2.14,5.17,0),foot=G(g,j*1.37,0,0)
 for(let n=0;n<5;n++)ball(wing,j*.5,-1.27,n*.67-1.9,1.1,3.27-n*.13,.96,n%2?white:0xffdb9b).rotation.x=.44
 cyl(foot,0,1.45,0,.33,2.64,gold)
 for(let a of [-1,0,1]){let toe=G(foot,0,.28,0);toe.rotation.y=a*.54;ball(toe,0,0,1.06,.78,.57,2.89,gold);ball(toe,0,0,2.4,.34,.29,.68,cream)}
 return [wing,foot,j]})
 return q=>{head.position.set(.27*sin(t*5),7+.46*sin(t*7),.48*cos(t*7));head.rotation.set(.21+.13*cos(t*7),.19*sin(t*4),.13*sin(t*6))
 head.position.y-=4.45*(q.peck||0);head.position.z+=2.6*(q.peck||0);head.rotation.x+=.77*(q.peck||0);beak.children[0].rotation.x=.42*abs(sin(t*10))
 for(let [wing,foot,j] of limbs){wing.rotation.z=j*(.33+.66*abs(sin(t*6)));foot.position.y=max(0,j*sin(t*6))*.76;foot.position.z=j*cos(t*6)}}
})
function shag(g,y,w,h,d,cols,n){
 ball(g,0,y,0,w,h,d,cols[0])
 return each(n,k=>{
 let a=k*2.4,l=1-2*k/n,b=sqrt(1-l*l),x=sin(a)*b,z=cos(a)*b
 if(z>.49&&l>-.69)return
 let o=cyl(g,x*w*.48,y+l*h*.46,z*d*.48,.028,.69+rand()*.75,cols[k%cols.length],.33+rand()*.2,6)
 o.rotation.x=-z*.87;o.rotation.z=x*.79
 return o})
}
const dog=puppet((g,look)=>{
 let fur=[0x984026,0xc06a33,0x642633,0xea963e],h=G(g,0,4,0)
 shag(h,.27,5.6,5.48,4.6,fur,160)
 ball(h,0,-.34,1.97,5.04,3.86,1.75,0x400e26)
 for(let n=-4;n<=4;n++)for(let j of sides){
 let tooth=cyl(h,n*.487,-.41+j*(1.09-.032*n*n),2.77-.029*n*n,.045,n%3?.77:1.23,cream,.268,12)
 if(j<0)tooth.rotation.x=PI
 }
 ball(h,0,1.24,2.34,2.19,1.21,1.44,0x24192a)
 let paws=[],ears=sides.map(j=>{
 look(h,j*1.15,1.84,1.71,.73,0x70d8f9)
 ball(h,j*.48,1.31,2.98,.32,.28,.24,night)
 let paw=G(g);paws.push(paw);ball(paw,j*1.48,.56,.53,2,1.18,2.18,fur[1])
 for(let a of [-1,0,1])ball(paw,j*1.48+.44*a,.48,1.45,.42,.48,.72,cream)
 let ear=G(h,j*2,1.98,0);ball(ear,j*.41,-1,0,1.76,3.75,1.47,fur[2]);return ear})
 let tongue=G(h,0,-.8,3.08),p=tongue
 let segments=each(9,n=>{p=G(p,0,n?-.37:0,0);ball(p,0,-.18,0,1.17,.88,.48,0xff4a72);ball(p,0,-.2,.24,.044,.52,.022,0xbf174b);return p})
 return q=>{paws.forEach((p,n)=>{let a=(q.pace??t*5)*.91+n*PI;p.position.set(0,1.15*max(0,sin(a)),1.47*cos(a))});h.scale.y=1-.33*(q.bite||0);h.position.z=.82*(q.bite||0);h.rotation.z=.13*sin(t*5);h.position.y=4.22+.27*sin(t*7);ears.forEach((o,k)=>o.rotation.z=sides[k]*(.33+.4*sin(t*7-.7)));segments.forEach((o,n)=>o.rotation.set(-.09+.12*sin(t*5-n*.5),0,.135*sin(t*6-n*.42)))}
})
const spider=puppet((g,look)=>{
 let plum=0x33173f,shoe=mat(0xec0b38,.21)
 ball(g,0,4.37,-1.46,4.1,4.4,4.8,plum)
 ball(g,0,4.13,.8,3.8,3.27,3.4,0x652174)
 for(let j of sides){look(g,.79*j,4.28,2.2,.71,0x70dab9,true);cyl(g,j*.39,3.17,2.22,.02,.73,cream,.19)}
 ball(g,0,3.51,2.38,.75,.21,.21,red)
 let bag=G(g,3,3,2);mesh(bag,0,0,0,new T.TorusGeometry(.49,.071,9,24),brass);box(bag,0,-.72,0,1.63,1.22,.82,0xe44083,.2);box(bag,0,-.45,.4,1.62,.42,.13,0xff85aa,.08);ball(bag,0,-.61,.49,.25,.25,.13,brass)
 let legs=each(8,n=>{
 let j=n%2?1:-1,l=floor(n/2),z=2.25-l*1.5,x=j*(1.69+l*.87)
 let a=ball(g,0,0,0,1,1,1,plum),b=a.clone();g.add(b)
 let foot=G(g,x,0,z)
 ball(foot,0,.34,.42,1.02,.69,1.72,shoe)
 box(foot,0,.69,-.2,.86,.42,1.17,shoe,.14).rotation.x=.51
 cyl(foot,0,.52,-.65,.078,1,shoe,.13)
 ball(foot,0,.96,-.49,.93,.43,.78,shoe)
 cyl(foot,0,1.16,-.49,.32,.12,brass)
 return q=>{let ph=(q.pace??t*10)+n*2.35;foot.rotation.z=n===1?(q.wobble||0)*.74*sin(t*25):0;foot.position.set(x,.52*max(0,sin(ph)),z+.35*cos(ph));foot.rotation.y=.35*j
 let knee=V(j*(3.16+l*.47),4.15+.61*l+.24*sin(ph),z)
 link(a,V(j,4,.1),knee,.35);link(b,knee,foot.localToWorld(V(0,1,-.46)).applyMatrix4(g.matrixWorld.clone().invert()),.297)}
 })
 return q=>{legs.forEach(f=>f(q));bag.rotation.z=.3*sin(t*7);bag.position.y=3.77+.28*sin(t*5)}
})
const broccoli=puppet((g,look)=>{
 let lime=0x99cf43
 cyl(g,0,2.53,0,.83,3.78,lime,1.08)
 each(52,n=>{let a=n*2.4,r=sqrt(n/52)*1.72;let o=mesh(g,r*sin(a),4.62-r*r*.3,r*cos(a),curlGeo,[0x14804a,0x41af44,0x09673b][n%3]);o.scale.setScalar(1.21)})
 let arms=sides.map(j=>{look(g,j*.47,2.99,.95,.39,forest)
 ball(g,j*.59,.42,0,.89,.86,1.26,forest)
 let a=G(g,j*.72,2.46,0);ball(a,j*.81,0,0,2,.41,.4,lime)
 for(let n of [-1,0,1])ball(a,j*1.87,n*.26,0,.66,.25,.42,cream).rotation.z=j*n*.49
 return a})
 let mouth=ball(g,0,2.29,.98,.76,.44,.18,night);box(g,0,2.4,1.082,.29,.21,.06,cream)
 return q=>{mouth.scale.y=q.laugh?.72+.35*sin(t*13):.44;arms.forEach((a,n)=>a.rotation.z=sides[n]*(.14+.77*sin(t*6+n*2)))}
})
// A furious alarm clock, a puffer fish and a chattering set of dentures.
function oddity(kind){return puppet((g,look)=>{
 let h=G(g,0,3,0),m=[red,0xf68d23,0xe85c83][kind]
 ball(h,0,0,0,4.49,4,2.72,m)
 if(!kind){ball(h,0,0,.74,3.86,3.56,1.54,cream);each(12,n=>{let a=n*PI/6;box(h,1.65*sin(a),1.54*cos(a),1.2,.1,.28,.1,night).rotation.z=-a})}
 if(kind==1)each(20,n=>{let a=n*PI/10;cyl(h,2.21*sin(a),1.99*cos(a),0,.28,.91,amber,0).rotation.z=-a})
 if(kind==2){box(h,0,-.33,1,4,1.84,1.3,0x640c33,.52);for(let j of sides)for(let a=-3;a<=3;a++)box(h,.51*a,-.33+j*.46,1.66,.5,.72,.55,cream,.1)}
 for(let j of sides){
 look(h,j*.73,kind==2?1.06:.44,1.48,.6,teal)
 if(!kind)ball(h,j*1.43,1.7,0,1.68,.96,1,red).rotation.z=-j*.61
 if(kind==1)ball(h,j*2.1,.1,0,1.38,1.74,.56,red)
 ball(g,j*.93,.67,0,1.12,1.43,1.36,m)}
 let mouth=ball(h,0,-.62,1.53,1,.6,.56,night);mouth.visible=kind!=2
 return q=>{h.rotation.z=.21*sin(t*7);mouth.scale.y=.5+.44*sin(t*10);h.position.y=3+.29*sin(t*6)}
})}
const clockFear=oddity(0),fishFear=oddity(1),teeth=oddity(2)
const inkFur=[0x080818,0x12122d,0x191636,0x070617]
const dark=item(g=>{
 shadow(g,0,.04,0,7,4)
 g.chest=G(g,0,3.48,0)
 shag(g.chest,0,4.89,5.43,3.51,inkFur,136)
 g.head=G(g,0,6,0)
 g.tufts=shag(g.head,0,5.53,4.25,3.69,inkFur,210)
 g.haze=each(27,n=>glow(g,0,0,0,1.7,0x6466d7,.15))
 g.arms=sides.map(j=>{
 let horn=cyl(g.head,j*1.75,1.94,0,.44,1.54,0x5a4d79,.013,9);horn.rotation.z=-j*.47
 ball(g,j*1.2,1,0,1.85,2.35,2.39,inkFur[0])
 let a=ball(g,0,0,0,1,1,1,inkFur[1]),b=ball(g,0,0,0,1,1,1,inkFur[0]),hand=G(g)
 ball(hand,0,0,0,1.81,1.42,1.38,inkFur[2])
 each(4,n=>ball(hand,(n-1.5)*.405,-.47,.45,.49,1.17,.66,inkFur[1]).rotation.z=(n-1.5)*.12)
 ball(hand,-j*.86,.12,.35,.58,1.06,.73,inkFur[2]).rotation.z=j*.5
 return {a,b,hand}
 })
 g.smile=mesh(g.head,0,-.81,1.645,new T.TorusGeometry(.44,.055,8,24,PI),cream);g.smile.rotation.z=PI
 g.eyes=[[-.74,.04,.69],[.73,.08,.61],[0,1.16,.38],[-1.28,1.03,.33],[1.19,1.04,.47],[-1.97,.32,.36],[2,.19,.45],[-1.74,-.59,.29],[1.6,-.7,.31],[-.99,-1.02,.27],[.86,-.99,.36]].map(([x,y,r],n)=>{
 let z=.17+1.87*sqrt(1-(x/2.86)**2-(y/2.23)**2)
 let e=G(g.head,x,y,z),p=G(e,0,0,.61*r),m=new T.MeshBasicMaterial({color:0xffdf63})
 ball(e,0,0,0,r*2,r*2,r*1.52,m)
 ball(p,0,0,0,r*.94,r*1.27,r*.47,0x100c22)
 ball(p,-.18*r,.27*r,.236*r,r*.28,r*.28,.11,basic(0xffffff))
 let halo=glow(e,0,0,.89*r,6*r,0xffcd56)
 return (q)=>{let v=clamp((q.eyes??11)-n),lit=q.lit||0
 e.scale.y=v*(1-.99*pulse(0,.108,.22,(t+.814*n)%(2.74+.094*n)));e.visible=e.scale.y>.065;halo.visible=e.scale.y>.33
 p.position.set(.18*r*sin(t*2+n*.13),r*(q.gaze??-.26),.66*r)
 p.scale.setScalar((q.kind?1.14:.81)*(1-.76*lit))
 m.color.set(0xffbe35).lerp(rgb(0xfffee2),.31+lit*.69);halo.material.opacity=.11+lit*.82}
 })
})
function gus(x,z,q={}){
 let g=dark,k=q.k||1,ph=t*(q.run?10:4),sway=sin(ph),breathe=sin(t*3.8)
 put(g,x,q.y||0,z,0,q.yaw||0,q.roll||0,k)
 g.chest.scale.set(1+.062*breathe,1-.03*breathe,1+.052*breathe)
 g.head.position.set(.19*sway,5.98+.21*breathe+(q.nod||0),.42+.14*cos(t*3.8))
 g.head.rotation.set((q.pitch??.11)+.05*breathe,.088*cos(t*2.4),.06*sway+(q.kind?.15:0))
 g.tufts.forEach((o,n)=>{if(o)o.scale.y=1+.18*sin(t*5+n)})
 g.haze.forEach((o,n)=>{let a=(t*.51+n/27)%1;o.position.set((n%2?1:-1)*(2.2+.6*sin(n+t*3)),a*7,-.69);o.material.opacity=.19*sin(a*PI);o.scale.setScalar(1+2*a)})
 g.eyes.forEach(f=>f(q));g.smile.visible=!!q.kind
 g.arms.forEach(({a,b,hand},n)=>{
 let j=sides[n],goal=q.hands?.[n],P=goal?g.worldToLocal(goal.clone()):V(j*(3+.27*sin(ph-.6)),1.1+.25*abs(sway),j*(q.run?2:.6)*sway)
 let elbow=V(j*3.32,3+.28*cos(ph-.2),-.19).lerp(P,goal?.39:0)
 link(a,V(j*1.66,4.22,0),elbow,1.48);link(b,elbow,P,1.18)
 hand.position.copy(P);hand.rotation.set(goal?-.7:.21*sin(ph-.6),0,goal?j*1.23:j*.1)
 })
 return g
}
const shellCoat=item(g=>{
 slicker(g);g.h=hood(G(g,0,2.61,-.06),true).g
 g.arms=sides.map(j=>sleeve(G(g,j*1.51,1.78,0)))
})
function empty(x,z,k=1,q={}){
 let g=shellCoat,r=.79*k
 put(g,x,q.y??r*(2+.08*sin(t*3)),z,q.pitch||0,q.yaw||0,q.roll??.045*sin(t*2.4),r)
 for(let a of g.arms)a.g.scale.y=1
 g.scale.y*=1+(q.sq||0)+.015*sin(t*2)
 g.h.rotation.set((q.bow||0)+.055*sin(t*2.7),q.turn||0,.05*sin(t*2-.6))
 g.arms.forEach(({g},n)=>g.rotation.set(-(q.arm?.[n]??.14)-.105*sin(t*2.6+n),0,sides[n]*(q.out?.[n]??(.19+.12*sin(t*2.5-.76+n)))))
 return g
}
