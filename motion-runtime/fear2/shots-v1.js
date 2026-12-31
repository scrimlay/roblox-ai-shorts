const wob=(k=0,a=.08,sp=3)=>a*sin(dt*sp+k)
const pop=(a,x=dt)=>{let q=x-a;return q<0?0:1-exp(-5.5*q)*cos(13*q)}        // springy 0 -> 1 with overshoot
const sqz=(a,k=.35,x=dt)=>{let q=x-a;return q<0?0:-k*exp(-7*q)*cos(15*q+.6)}   // squash that rings out
const boom=(a,k=1,x=dt)=>{let q=x-a;return q<0?0:k*exp(-4.5*q)}
const hop=(sp=9,h=.5,ph=0)=>{let v=abs(sin(dt*sp/2+ph));return{y:v*h,air:v>.12,foot:[.25*v,-.25*v],sq:.12*(v-.5)}}
const cutN=n=>min(n-1,floor(u*n)),vN=n=>(u*n)%1
const open=(g,look)=>{for(let q of [].concat(g))q.visible=true;light(look)}
function F(id,h,{a=0,up=0,push=0,roll=0,side=0,d,dy=.11,fo}={}){let p=headPos(cast[id]),K=cast[id].K,y=cast[id].g.rotation.y+a,hh=(h-push*u)*K;d=(d||9)*K;let sx=cos(y)*side*K,sz=-sin(y)*side*K;C(p.x+sin(y)*d+sx,p.y+up*K,p.z+cos(y)*d+sz,p.x+sx,p.y-dy*hh,p.z+sz,hh,roll,fo||d)}
const mist=(n=5,y=2,z=1)=>{for(let k=0;k<n;k++){let g=banks[k];g.position.set((k-n/2)*2.6+2*sin(t+k),y+u+.55*sin(t*1.3+k),z+.5*sin(k*2));g.scale.set(16,6,1);g.material.opacity=.08+.39*u}}

const brG=Array.from({length:6},()=>add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8f2ff,transparent:true,depthWrite:false})),0,0,0))
function breathP(x,y,z){brG.forEach((o,k)=>{let v=((dt*.7+k/6)%1);o.visible=true;o.position.set(x-.5*v+.1*sin(k*3),y+.35*v,z+.6*v);o.scale.setScalar(.25+1.1*v);o.material.opacity=.4*(1-v)*min(1,v*5)})}
const gait=(speed=6,st=.46)=>({step:t*speed,stride:st})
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
function pack(friend=false){
 let z=1+u*2,e=friend?'joy':'wide'
 town(friend?'sunset':'morning')
 wren(0,z,0,friend?'smile':'wide',{...gait(),blink:false,turn:.22*sin(t*3),gaze:sin(t*3)>0?1:-1})
 gus(.1,z-3.21,{kind:friend,k:1.09})
 A(17,-3.61,z-3,.21,e,{...gait(5),hat:false});chicken(-4.45,z-7,1.32,{yaw:.27})
 A(7,3.36,z-2,-.21,e,gait());dog(4.38,z-6,1.42,{yaw:-.29})
 C(.44*sin(u*4),2.91,12+z,0,4.58,z-1,13.57-.67*u,.033*cos(u*4),12)
}
function homeward(mode){
 let reveal=mode===44,p=reveal?E(.235,.59):0,z=2*u,a=mode===11?lerp(-.62,.12,u):.12+.14*u
 town('sunset')
 a*=1-p;dad(-1+p*.99,z-1.48*p,.08+.24*p,'smile',{...gait(4,.39),turn:.35*pulse(.48,.76,1)})
 if(mode!==11){
  let step=reveal?E(.27,.47):0,x=2.27+2.31*(reveal?E(.24,.514):0)
  wren(x,z-2.35+step*2.38-1.12*E(.4,.61),-.34*p,p?'shock':'joy',{...gait(9,.62-.43*p),jumper:step>.005,pitch:-.144,turn:-.56*p,blink:false})
  if(reveal&&step>.005){
   let c=empty(2.27,z-2.35+3.92*(reveal?E(.31,.61):0),1,{y:1.61+.054*sin(t*5),yaw:.06,arm:[.09,.22],out:[.07,.1]})
   c.h.rotation.y=.23*p;hit(1.32,.26)
   key.intensity*=.66;BL(0xfff2c6,1.3,[2.1,3.4,1.3])
  }
  if(reveal)for(let [o] of driftLeaves)o.visible=false
  if(!reveal)gus(x+.53,z-6,{k:.94,yaw:-.15})
 }
 let cx=mode===11?-.95+u*1.42:.47+p*1.78
 C(cx+14*sin(a),mode===11?1+2*u:3+u-p,14*cos(a)+z,cx,3.39-.27*p,z-.51,mode===11?8.5+3.4*u:11.9-.87*p,.018)
}
function touch(p,n,goal){
 reach(p,n,goal)
 p.arms[n].scale.y=world(p.arms[n]).distanceTo(goal)/(1.62*p.K)
 p.g.updateMatrixWorld(true)
}
const pair=(e='worry',d='smile',q={})=>{
 inside()
 let a=wren(-1.47,1,.43,e,{pitch:-.24,turn:.31,...q})
 let b=dad(1.48,-.26,-.44,d,{turn:-.28,pitch:.26})
 return [a,b]
}

function wallWalk(z,eyes=11,e='worry',q={}){
 let w=wren(-.32,z,0,e,{...gait(7),arm:[undefined,1.01],blink:false,...q})
 carry(w,1,q.fire??1)
 gus(.33,z-3.62,{eyes,run:q.run,k:1.07})
 return w
}
function oceanLight(v=1){BL(0xb9eaff,10*v,[-1,5,4])}
function guard(x,z,k=1,q={}){
 let g=gus(x,z,{kind:true,lit:.69,k,...q})
 HL(V(x,5.31,z+2.8),8,0xffcc71)
 return g
}
function lostLamp(a){
 harbor(.94);let w=wallWalk(0,a,'wide',{fire:0,arm:[1.31,1.23],out:[.16,.14]})
 s.fog.density=.015;shore.visible=stars.visible=false
 s.background=rgb(0x080c18);dome.visible=false
 sun.intensity=.26;rim.intensity=.64;hemi.intensity=.39;s.environmentIntensity=.1
 return w
}
function catchGirl(v){
 let w=wren(.28,1.23,-.22,v>.86?'shock':'wide',{y:2.22*(1-v),air:true,gz:-.32*(1-v),foot:[.49,-.32],arm:[.87,.62],out:[.62,.61],pitch:-.2,blink:false})
 let hold=w.body.localToWorld(V(-1.35,1.46,.24))
 gus(-.66,-2.5,{hands:[hold],eyes:2+v*2,kind:v>.31,nod:-.74*v,pitch:.26})
 oceanLight()
}
function titan(k=12,q={}){
 let g=empty(q.x??0,q.z??-6,k,{y:q.y??k*.39,yaw:-.07,bow:.11,...q})
 rim.intensity=5;sun.color.set(0xffe9ba);sun.intensity=2.12
 return g
}
const runLamps=sides.map(()=>item(g=>lantern(g,0,0,0,.92)))
function below(e='panic',q={}){
 let p=dad(0,1,.02,e,{pitch:-.24,arm:[.46,1.16],tear:true,...q})
 carry(p);return p
}


const ghost=shellCoat.clone(true)
items.push(ghost);s.add(ghost)
const ghostM=new T.MeshBasicMaterial({color:0xffde55,transparent:true,opacity:.53,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending})
ghost.traverse(o=>{if(o.isMesh){o.material=ghostM;o.castShadow=false}})
function outline(p,pt){
 put(ghost,...pt.toArray(),0,p.g.rotation.y,0,.89+.04*sin(t*14))
 ghost.children.slice(-2).forEach((o,n)=>o.rotation.copy(p.arms[n].rotation))
}

const schoolBag=item(g=>{
 mesh(g,0,.62,0,new T.TorusGeometry(.27,.088,8,18),forest)
 box(g,0,0,0,1.55,1.52,.72,0xc42243,.24)
 box(g,0,.21,.4,1.51,.83,.19,0xff4860,.17)
 box(g,0,-.35,.43,1.17,.45,.18,0x861548,.08)
 for(let j of sides)box(g,j*.47,.01,.56,.14,.47,.068,amber,.031)
 ball(g,0,.31,.53,.43,.43,.1,cream)
})
function hug(e,d,who,a){
 harbor(.11,.39)
 let w=wren(-1.6+.85*a,.88,.41,e,{pitch:-.19,turn:.19,tilt:-.19*a,talk:who==WR,arm:[.32,1.31],tear:i===48})
 let p=dad(1.31-.61*a,.11,-.53,d,{y:-1.36-.4*a,foot:[1.26,.3],pitch:.23,turn:-.1,tilt:.22*a,talk:who==DA,tear:i===48})
 reach(p,0,w.body.localToWorld(V(-.88,1.16,.31)))
 reach(w,1,p.body.localToWorld(V(.71,.94,.58)))
 guard(-1.67,-4,.97,{nod:-.91});BL(0xffd2ac,11,[.31,4,3.74])
}
function shrink(){
 harbor(.09)
 let sec=t-times[46],ends=[.17,1.04,2.03,3.02],sizes=[3.5,2.5,2,1]
 let k=10,impact=0,stretch=0
 ends.forEach((a,n)=>{k-=sizes[n]*pop(a,sec);impact+=boom(a,1,sec);stretch+=sqz(a,.17,sec)})
 k=max(.84,k)
 let drop=E(.14,2.93,sec),y=6.16*(1-drop)
 let w=wren(-1.1,1,0,sec<2.94?'shock':'smile',{y,air:true,arm:[.33,2.31-drop*2],pitch:-.21*(1-drop),sq:stretch*.45})
 guard(-1.84,-2.23,1,{hands:[null,V(-.67,y-.12,1)]})
 let v=(k-1)/9,merge=E(2.44,3.18,sec)
 if(merge<1)empty(-1.1+(1-merge)*(2.81+6*v),-2.65+3.54*merge,k,{sq:stretch,y:1.59+v*4,roll:.12*sin(t*4)*(1-merge),yaw:-.16})
 if(merge>.37&&merge<1)outline(w,world(w.body))
 quake=impact*.13;linesOn=.47*impact;fx.radial.value=.013*impact;fx.flash.value=.033*impact
 wave(-1.1,.14,1,(sec-3.02)*1.64,5)
 motes(0,3+y,1,5,0xffdf66,1)
 oceanLight(.76)
 let h=i==46?51-28*E(.01,.91):21-13*E(.08,.69)
 C(i==46?3:-2,5+y,i==46?38:18,-.92+(1-merge)*(1.64+v*6),3.28+v*14,0,h,.03*cos(t*4))
}

const S=[
// 0
()=>pack(),
()=>{town();A(17,-.76,1,.16,'panic',{...gait(7),hat:false,pitch:-.27,arm:[1.13,.6]});chicken(.51,-4,1.73,{yaw:-.16});C(-1+u*2,1.6,14,0,7.6,-1,18.7-1.3*u,.05,16)},
()=>{town();A(7,1.26,1,-.07,'wide',{...gait(10,.67),turn:-.47,lean:.16});dog(-.88,-3.85,1.41,{yaw:.15});C(1.8-u,3.1,12,.04,4.83,0,12-1.53*u,-.08,13)},
()=>{town();let a=E(.14,.69);spider(.49,-2,1.43,{yaw:.13});A(16,-1.65,2,.28,'wide',{...gait(7),pitch:-.24,turn:.3})
 C(2.31-2*a,1+2*a,11,3.51-2.66*a,1.27+3.66*a,1,5.34+12.6*a,.064-.11*a,10)},
()=>{town();lampPost.visible=true;let a=pop(.55)
 A(6,2.9-.78*a,1.72,.28,'panic',{tilt:.15,turn:.46,arm:[.4,1.4]});teeth(3.4+2.41*a,-1.49,1.42,{lean:.33*a})
 C(3.19+u,4.52,12,3.67,4.13,1.7,11.43-u,.03)},
()=>{town();let z=-1+u*3
 ;[[17,-3.61,-2,chicken],[7,3.4,-2,dog],[20,0,2,broccoli],[8,3.98,3,fishFear],[4,-4.06,3,clockFear]].forEach(([id,x,d,f],n)=>{
 A(id,x,z+d,0,'shock',{hat:false,...gait(5+n)});f(x,z+d-3,.94+.19*(n<2),{y:n<2?2:0})})
 s.fog.density=.006;C(-2+4*u,9,15,0,3.8,0,22.4-u*1.81,.03)},
// 6
()=>{let a=E(0,.39);town('night',a);key.intensity=31*(1-a);bounce.intensity=0;sun.intensity=1.81-.64*a;BL(0xffdfbd,6,[0,4,4])
 wren(0,1,0,'wide',{pitch:-.14*a,tilt:.13*a,blink:false});gus(0,-2.42,{eyes:11*E(.21,.98),k:1.12})
 C(0,3.79,10,0,4.63,1,6.27+u*1.78,0,9)},
()=>{town('night');BL(0xffdfbd,5,[0,4,4]);let a=E(.52,.94),b=pulse(.65,.84,1)
 gus(.28,-2.43,{pitch:.16,nod:-1.19*a,k:1.13});wren(-.43,1,0,'wide',{turn:.47*a,blow:-.41*b,tilt:.13*b,blink:false})
 if(b)breathP(.68,3.91,1.29)
 C(1.3-1.8*a,1.8+a*1.6,12,-.13,4.17,0,11.56-6.11*a,-.031,11)},
()=>{town();for(let j of sides){A(j<0?BO:8,j*1.42,1,-j*.3,'laugh',{...hop(12,.28),arm:j<0?[.3,1.45]:[1.39,.34],lean:.16});(j<0?broccoli:fishFear)(j*1.91,-2.94,1.55,{laugh:true,y:2.01})}
 C(-1,4.29,11,0,5.06,0,14.2-1.65*u,.08)},
()=>{town('sunset');dad(-.46,1,.19,'smile',{turn:.12-.24*u});C(-.6+2*u,.38,10,0,4.68,1,8.31-1.36*u,-.04)},
()=>{harbor(.38,1.32);pier.visible=false;rainfall(0,-3,-5,24)
 BL(0xffce94,16,[0,5,4]);let a=E(.14,.81),y=.24*sin(t*4)
 put(rescue,-1,y,0,0,0,.06*sin(t*4));let d=dad(-1.14,0,.71,'grit',{lean:.43-.33*a,y:y+.18,pitch:.22})
 let man=A(4,1.5-.53*a,2.51-.55*a,-.57,'panic',{y:y-3.7+3.67*a,arm:[2.22,.5],gz:-.23})
 let grip=world(man.hand[0]).lerp(world(d.hand[1]),.42);touch(d,1,grip);touch(man,0,grip);clockFear(3.82,-2,1.05,{y:-1.2})
 jets([[2,-1,2,-.5,6,1,.32,1.7]]);fx.flash.value=.36*boom(.32)
 C(4-3*u,3.26,13,0,2.38,1,13.01-.84*u,.125*sin(t*4))},
()=>homeward(11),
()=>homeward(12),
// 13
()=>{town('sunset');dad(0,1,0,'smile',{arm:[.2,2.4+.24*sin(t*8)]})
 for(let j of sides){A(j<0?7:17,j*3.74,-1,-j*.4,'joy',{hat:false,...hop(9,.57),arm:[2.4,2.44],out:[.46,.46]});(j<0?dog:chicken)(j*3.56,-5,1.15,{laugh:true,y:1.41})}
 C(2-3*u,2,13,0,4.8,0,19-1.8*u,.018)},
()=>{town();let a=pop(.27);A(BO,-.49,1,.12,'smug',{talk:true,arm:[.17,1.48*a],turn:-.13,side:[0,-.34]});broccoli(1,-2,1.26,{lean:-.14})
 C(-.32,3.38,9,0,4.08,0,8.06-1.22*u,.061,8)},
()=>{pair();C(1-u,4.23,12,0,3.57,0,11.81-1.75*u,.025)},
()=>{pair('shock','still',{talk:true,arm:[.32,.61+u*.63]});F(WR,4.73,{a:-.62,up:2,push:.72})},
()=>{inside()
 let a=pulse(.19,.36,.433)+pulse(.58,.762,.839)
 let w=wren(-1.14,0,.13,'worry',{check:a,pitch:.24*a})
 let d=dad(1.62,1.07,-.37,'worry',{pitch:.37,lean:.06,y:-1.42,turn:-.23,gaze:-1})
 touch(d,0,world(w.zip).add(V(.31,-.21,.31)));d.arms[0].scale.x=d.arms[0].scale.z=.61
 let p=world(w.zip),v=E(.08,.29)*(1-E(.86,.993))
 C(.25,4.11,9,p.x+1.68-1.24*v,2.82+.88*(1-v),p.z,8.74-5.31*v,.05,7.71)},
()=>{pair('sad','worry');cast[DA].mask.material.map=face(DA,'worry',speech[floor(t*30)],false,-1,0);F(DA,3.95,{up:-.73,a:-.1,push:.43})},
()=>{inside();wren(-.72,1.63,.1,'sad',{pitch:.31*u,tear:u>.58,gaze:-1})
 dad(1.07,-1,.5,'still',{turn:-1.23*E(.28,.76),pitch:.16});C(-.41,4.96,10,0,3.9,1,8.21-u*1.09,-.05,8.7)},
// 20
()=>{town('night');let w=wallWalk(-1+3*u,11,'grit',{turn:.28-.39*u});oceanLight(.51)
 C(-2+u*3,2.08,10,0,3.22,w.g.position.z,8.22-1.1*u,-.05)},
()=>{harbor(.14);tower.position.x=0;flock(0,7,-13,u,1)
 C(7-6*u,5+4*u,13,.45,7,-14,26-4*u,.051)},
()=>{harbor(.32);let z=-2+u*4
 wallWalk(z);C(11-u*2,12,14,0,3,-1,21.66-2*u,.16)},
()=>{harbor(.51+1.21*u);wallWalk(1+u,7,'shock');mist(8,.87,3.83);oceanLight(.59)
 C(-3*u,4.1,11,0,3.53,1,10.4-1.19*u,-.04)},
()=>{harbor(.58,1.7);let a=E(.05,.61);wallWalk(0,3,'panic',{lean:.17,turn:-.45});oceanLight()
 jets([[-2.89,-.2,.21,2.7,9.2,-1.4,a,.86],[-2.9,-.5,-2,3.7,8,-.7,a,.89]])
 sea.position.y=-1.2+1.32*a;hit(.57,.71);C(4.51,1.43,11,0,3,0,12.6-2.4*u,-.152)},
()=>{harbor(.63);let v=(1-E(.26,.52))*(1-.78*abs(sin(t*27)))+.91*pulse(.53,.58,.65)
 let w=wallWalk(0,1,'wide',{fire:v,arm:[.42,1.41],pitch:.27,turn:.39})
 let p=world(w.hand[1]);C(3.81,3.77,8,p.x-.52,2.62,p.z,5.48-1.08*u,.071);fx.flash.value=.12*boom(1.16)},
()=>{let w=lostLamp(0);for(let j of sides)reach(w,(j+1)/2,V(j*.58,2.97+.19*sin(t*5+j),1.41));BL(0x6588ff,1.3,[0,4,3.4]);F(WR,5.93,{a:-.22+u*.36,up:.43,dy:.18,push:.51})},
()=>{lostLamp(E(.16,.55));C(.27,4,9,-.18,4.62,0,6.9-.81*u,-.037,9)},
()=>{harbor(.5);let z=-4+u*10
 wallWalk(z,11,'panic',{run:true,...gait(14,.92),lean:.22,turn:.53*sin(dt*6),fire:0})
 BL(0xc8dfff,14,[0,4,z+3]);quake=.093;linesOn=.36;fx.radial.value=.05
 if(u<.49)C(2.44,1,10+z,0,3.79,z,10.5-5*u,.15);else C(-5+u*3,6,9+z,0,3.15,z,8.06-2*u,-.179)},
()=>{harbor(.15,1.08,0);let a=E(.43,.92),z=-3+u*6
 wren(.21,z,0,'wide',{...gait(12,.74),y:-2.7*a,gx:.91*a,arm:[1.8,2.11],out:[.6,.86],pitch:-.42})
 gus(0,-5+u*2,{pitch:-.48,run:true});oceanLight()
 C(.53,18,2.33,0,.2,z-1.8,17-4*u,.34*u)},
// 30
()=>{harbor(.42,.92,.18);catchGirl(.03);hit(.24,1.4)
 burst(-.97,2,.18,dt-.24,{n:19,k:.27,sp:3,up:3});wave(0,2.2,1,(dt-.24)*1.71,5.2)
 C(1.55,4.49,11,.04,5.36,1,8.61-1.37*pop(.24),-.18+.04*E(.78,1))},
()=>{harbor(.32,.51,3.6);catchGirl(E(.06,.81))
 C(-4.6+u*1.6,2.5,12,0,4.36-1.17*u,0,11.8-1.09*u,.06)},
()=>{harbor(.35);let v=E(.09,.62)
 wren(-.39,1,.23,'shock',{pitch:-.4,turn:.5*v})
 guard(.18,-2.27,1.09,{eyes:2+9*E(.02,.45),lit:v,nod:-.41})
 ray(.4,6.78,-3.13,.27*v,0xffd471);BL(0xffda88,15*v,[.4,4.66,3.7]);motes(0,4,1,6,0xffdd77,v)
 C(1.28-2*u,3.41,12,0,5.22-.54*u,0,8.17+3.42*u,.017)},
()=>{town('night');rainfall(0,-2,-5);oceanLight(1.56);let z=u*5-2
 for(let j of sides){A(j>0?7:6,j*1.62,z,-j*.19,'panic',{...gait(12,.76),arm:[2.36,2.61],out:[.32,.33],lean:.24});(j>0?dog:teeth)(j*2.57,z-4,1.29)}
 C(1.33-u,2.67,11+z,0,4,z,13.34-2.73*u,.086);quake=.05},
()=>{harbor(.49);tower.position.x=-23
 let g=titan(8.6,{z:-18+u*5,y:1.15,yaw:.55-.3*u,arm:[.33,-.39],out:[.22,.16]})
 for(let a of g.arms)a.g.scale.y=1.58
 sun.intensity=.09;hemi.intensity=.13;s.environmentIntensity=.06;rim.intensity=2.1
 banks.slice(11).forEach((o,n)=>{o.position.set(13*sin(n+t*.22),9+n%6*4,-26);o.scale.set(32,21,1);o.material.opacity=.34})
 boats.forEach((o,n)=>{o.position.x=[-4.82,5,9][n];o.position.z=5-2*n;o.position.y+=.61;o.scale.setScalar(.76);o.rotation.y=n?-.47:.33})
 C(-2,2,23,0,11,-13,41-4*u,-.04)},
()=>{harbor(.17);let a=E(.02,.97);titan(9.1,{x:-3+8*a,z:-22,y:.4+4*a,yaw:-.53+.35*a,out:[.2,.27]})
 tower.position.set(-4,-2,-7);sun.intensity=.34;hemi.intensity=.22
 C(2-3*u,1.23,23,0,11+5*a,-17,38-2*a,.063);quake=.04},
()=>{harbor(.19);let g=titan(12,{arm:[.37,.4]})
 let p=u<.48?world(g.arms[0].end):world(g.h)
 C(p.x-6,3,18,p.x,p.y+(u<.48?3:0),p.z,23+4*u,-.11)},
()=>{harbor(.19);let a=E(.36,.76)
 wren(.05,.52,0,'wide',{pitch:.52-.94*a,blink:false,arm:[.55,.66],out:[.48,.48]})
 guard(.79,-3);oceanLight()
 C(1.5-u*2,6.5-4*a,8,0,2.44+.96*a,.71,5.63-1.47*a,.051)},
()=>{harbor(.08);tower.position.set(-11,-1,0);tower.scale.setScalar(.59);sweep.rotation.y=2.91-2.31*u
 cone.scale.y=1.94;cone.position.z=27
 titan(15,{x:1,z:-10,y:10.71,yaw:-.24+.17*u,out:[.08,.084],arm:[.34*sin(dt*1.37),-.36*sin(dt*1.37-.46)],roll:.027*sin(dt*1.5)})
 below();for(let j of sides){
  let n=+(j>0),z=-3+12*u+n*.8,p=A(n?7:17,1.84*j,z,-.25*j,'panic',{...gait(11,.9),pitch:-.39,k:.62,arm:[.56,1.17]})
  let h=world(p.hand[1]); put(runLamps[n],h.x,h.y-.55,h.z,0,0,wob(n,.23,9))
  ;(n?dog:chicken)(j*3.6,z-6,.59)
 }
 banks.forEach((o,n)=>{o.position.set(18*sin(t*.18+n),1+n%7*1.35,-4+n%4*2);o.scale.set(26,7,1);o.material.opacity=.19+.11*cos(n+t)})
 s.fog.density=.005;C(-4+6*u,2.5,55,0,23,-8,63-4*u,-.026);quake=.027},
()=>{harbor(.05);let g=titan(12,{bow:.26});let p=world(g.h)
 C(3-u*3,24,26,p.x,p.y,p.z,34-14*u,.012)},
// 40
()=>{harbor(.07);titan(12,{y:6.7,arm:[.52,.26]});let d=below('panic',{lip:sin(t*14)>-.69?5:4,turn:.15*sin(t*3)})
 let h=headPos(d);BL(0xffd397,10,[h.x+.74,h.y-.3,h.z+2.3])
 C(3-u*2,2.31,19,0,6.2-1.44*u,1,19.5-11.73*u,.04)},
()=>{harbor(.035);titan();s.fog.density=.005;sun.intensity=1.14;below('cry',{pitch:-.13+.17*u,turn:-.2+u*.37});oceanLight(.24);F(DA,4.74,{up:-1.42,push:.69,roll:.04})},
()=>{harbor(.09);titan();below('worry',{pitch:.16,turn:.21,arm:[.21,.59]});oceanLight()
 F(DA,3.13,{up:.91,a:.53-u*.31,push:.33,dy:.05})},
()=>{let n=cutN(3);if(n===0)pack();else if(n==1){pair();C(0,4,12,0,3.7,0,10)}else homeward(12)
 let p=cast[WR],pt=world(p.body)
 outline(p,pt);fx.tint.value=.57;fx.flash.value=.18*exp(-vN(3)*9)},
()=>homeward(44),

// 45
()=>{harbor(.14);let rise=E(.02,.51),contact=E(.43,.71)
 let g=titan(10,{x:13.54,z:-2.2,y:6.71,roll:0,yaw:0,out:[.08,.2],arm:[.32,.41]})
 let end=world(g.arms[0].end),x=end.x-1.97,y=lerp(.11,end.y-3.86,rise)
 let w=wren(x,1.16,.14,'grit',{y,arm:[.42,1.04+1.93*contact],pitch:-.36,air:true,turn:.17})
 if(contact>.01)touch(w,1,world(w.hand[1]).lerp(end.clone().add(V(0,.68,.21)),contact))
 guard(x-.74,-2.13,1,{hands:[null,V(x,y-.16,1.02)],pitch:-.2})
 BL(0xffdfa1,13,[x,y+4,4])
 C(x-4+u,3+rise*4.2,15,x+.91,y+3.69,0,14.9-3.44*contact,-.044)},
()=>shrink(),
()=>shrink(),
()=>{hug('cry','worry',DA,E(.01,.51));C(.36-u,3.01,12,0,3.21,.7,10.33-2.41*u,.037)},
()=>{hug('worry','sad',WR,1);F(WR,4.46,{a:-.68+u*.18,up:1.2,push:.66,side:.12})},
()=>{hug('smile','smile',DA,1);F(DA,3.82,{a:.58-.22*u,up:-.82,push:.24,side:-.11})},
()=>{town();let z=u*3;wren(-.86,z+1,0,'joy',{...gait(),turn:.38,arm:[2.46+.24*sin(t*9),.27]})
 let g=gus(.78,z-2.34,{kind:true,pitch:-.08,hands:[null,V(2.92,3.34,z)]})
 put(schoolBag,1.51,3.44,z+.05,.063,0,.17*sin(t*5),1.39)
 for(let j of sides){A(j<0?4:8,j*4.31,z-3,-j*.44,'joy',{arm:[.46,2.58+.29*sin(t*8)]});(j<0?clockFear:fishFear)(j*5.34,z-6,1.38)}
 C(-1.6+u*3,3.11,14+z,.26,4.22,z,15.72-4.31*u,-.028)},
()=>{open(casement,'night');put(casement,0,0,0)
 let a=pop(.48);empty(.94-.74*a,-2.41,2.48,{y:-3.54+2.44*a,turn:.55*sin(t*3),bow:.17,roll:-.12*a,arm:[1.29,1.16]})
 BL(0xffb44b,16,[0,4,2]);rainfall(0,-1,4,14,9)
 C(-1.37+u*2,3.48,14,0,4,0,15.34-3.92*u,.032)},
()=>pack(true),
()=>{ 
 harbor(.055,.28);light('dusk')
 let z=1.34-dt*1.2,ph=dt*4.92,q={step:ph,stride:.38,out:[0,0]},tilt=E(.53,.89)
 pier.scale.x=2.64;pier.scale.z=.47;pier.position.z=3.1+z;sea.material.roughness=.94;tower.position.set(-5.16,-1,-20);tower.scale.setScalar(.54);cone.visible=false
 for(let boat of boats)boat.visible=false;key.intensity=0;bounce.intensity=0;rim.color.set(0xa4eaff);rim.intensity=5
 sun.intensity=2.05;sun.color.set(0xffd897)
 let w=wren(-2.27,z+.26,PI,'smile',{...q,jumper:true,turn:-.49})
 let p=dad(0,z,PI,'smile',{...q,turn:.31-.74*tilt})
 let c=empty(2.27+.045*sin(ph),z+.26,1,{y:1.64+.08*abs(sin(ph)),yaw:PI+.06,arm:[.38*sin(ph),.1],out:[.045,.04],roll:.046*sin(ph-.6),bow:-.44*tilt,turn:.32+2.19*tilt})
 p.g.scale.x*=.75;p.g.scale.y*=1.083;w.g.scale.x*=.723;c.scale.x*=.723
 p.contact.visible=w.contact.visible=false
 function hold(arm,len,goal){
  let d=arm.parent.worldToLocal(goal.clone()).sub(arm.position)
  arm.scale.set(arm.parent===p.body ? .99 : 1,d.length()/len,.72)
  arm.quaternion.setFromUnitVectors(V(0,-1,0),d.normalize())
 }
 for(let j of sides){
  let h=V((1.36+.095*sin(ph*j))*j,2.12+.148*cos(2*ph),z+.32+j*.7*sin(ph))
  let n=+(j<0)
  hold(p.arms[n],1.88,h)
  if(j<0)hold(w.arms[0],1.84,h)
  else hold(c.arms[1].g,1.36,h)
  let grip=closingHands[n];put(grip,h.x,h.y,h.z+.072,.08*sin(ph),0,.13*j)
 }
 HL(V(3,4,z+2.75),2.9,0xffed93);BL(0x8cefff,27,[3.7,4,z-2.88])
 C(0,8.02,z+14,0,3.51,z,13.42-.18*E(.01,.4),0,14)
},

]
if(S.length!==55||times.length!==56||times[55]*30!==4428)throw Error('Bad 012 timeline')
const closingHands=sides.map(j=>item(g=>{
 box(g,0,0,0,.69,.57,.69,cast[DA].skin,.16)
 box(g,.23*j,.19,.24,.28,.34,.32,cast[DA].skin,.104)
 if(j>0)box(g,-.19,-.04,.28,.37,.37,.29,cast[WR].skin,.112)
}))
function pre(time){
 setup(time);S[i]()
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}
}
window.frame=time=>{
 pre(time)
 let frame=render()
 if(i===54){
  pier.scale.setScalar(1);sea.material.roughness=.25;cone.visible=true
  for(let boat of boats)boat.visible=true
  shellCoat.arms[1].g.scale.setScalar(1)
 }
 return frame
}
