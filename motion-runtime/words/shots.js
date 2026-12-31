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
// Outline coordinates run left-to-right, bottom-to-top, looking along -Z.
// Each contour after the first cuts a counter out of the extruded face.
const alphabet={
 A:'00 29 69 80 55:0 51:2 29:2 25:0/33:4 47:4 40:7',
 B:'00 09 69 88 86 75 84 81 70/26 27 57 56/22 24 54 52',
 D:'00 09 59 87 82 50/22 27 47 56 53 42',
 E:'00 09 89 87 27 20:5.6 65:5.6 65:3.5 20:3.5 22 82 80',
 G:'10 01 08 19 79 88 86 56 57 27 22 52 53 43 45 85 81 70',
 H:'00 09 29 26 56 59 89 80 50 53 23 20',
 I:'00 02 32 37 07 09 89 87 57 52 82 80',
 K:'00 09 29 25 59 89 55 80 50 23 20',
 L:'00 09 29 22 82 80',
 M:'00 09 29 45 69 89 80 60 65 42 25 20',
 N:'00 09 29 55 59 89 80 60 24 20',
 O:'20 02 07 29 69 87 82 60/32 23 26 37 57 66 63 52',
 R:'00 09 69 88 85 64 80 50 34 24 20/25 27 57 55',
 S:'01 03 23 22 62 63 15 06 08 19 79 88 86 66 67 27 26 74 83 81 70 10',
 T:'09 89 87 57 50 30 37 07',
 U:'02 09 29 23 32 52 63 69 89 82 60 20',
 V:'09 29 43 69 89 50 30',
 W:'09 29 24 47 64 69 89 70 50 43 30 10',
 Y:'09 29 46 69 89 54 50 30 34'
}
const loveText='I LOVE YOU',advance=c=>c===' '?.46:1.06
const breadth=str=>[...str].reduce((a,c)=>a+advance(c),-.10)
function outlines(str){
 let x=-breadth(str)/2+.04,out=[]
 for(let c of str){
  if(c!==' '){
   let paths=alphabet[c].split('/').map(poly=>poly.split(' ').map(token=>{
    let [a,b]=token.includes(':')?token.split(':').map(Number):[token[0]*10,+token[1]]
    return new T.Vector2(x+a*.011,b*.105+.03)
   }))
   let shape=new T.Shape(paths[0]);shape.holes=paths.slice(1).map(path=>new T.Path(path));out.push(shape)
  }
  x+=advance(c)
 }
 return out
}
const letterM={
 jam:[0xff6176,0xb31a46],love:[0xff8990,0xc81c48],toast:[0xffcb70,0xad481f],
 wet:[0x35ccff,0x1259c7],gold:[0xffcf42,0xc76b14],stone:[0xd3deec,0x59647e],mint:[0x59e0c6,0x10697a]
}
for(let [name,colors] of Object.entries(letterM))letterM[name]=colors.map((c,n)=>{
 let m=mat(c,name==='wet'?.13:.43,name==='gold'?.48:.06)
 if(name==='love'){m.emissive.set(n?0xbb1239:0xff344d);m.emissiveIntensity=n?.45:.87}
 return m
})
function solidText(str,lite=false){
 let k='type'+str+lite
 return geos[k]??=new T.ExtrudeGeometry(outlines(str),{depth:.38,bevelEnabled:!lite,bevelSize:.034,bevelThickness:.046,bevelSegments:3,steps:1}).translate(0,0,-.19)
}
const phrases=new Map()
function say(str,finishName,x,y,z,k,slot=0,tilt=0,yaw=0,pitch=0,floorY=0,squash=1){
 let id=str+finishName+slot,g=phrases.get(id),w=breadth(str)
 if(!g){
  g=item(o=>{
   o.typeGroup=G(o)
   mesh(o.typeGroup,0,0,0,solidText(str),letterM[finishName])
   o.sh=shadow(o,0,0,0,w*1.65,1.6,.8)
   if(finishName==='love')for(let j of [-1,0,1])glow(o.typeGroup,j*w*.33,.5,-.28,4.7,0xff2448,.54)
   if(finishName==='toast')for(let n=0;n<str.length;n++)for(let l=0;l<5;l++)
    ball(o.typeGroup,-w/2+.14+1.06*n+.17*l,.13+.07*rnd(n,l),.237,.048,.048,.018,0xb56b32)
   if(finishName==='stone')for(let j of [-1,1]){
    let x=j*(j<0?1.85:1.94)
    for(let [a,b,c,d] of [[0,.96,.08,.73],[.08,.73,-.03,.61],[-.03,.61,.04,.4]])
     beam(o.typeGroup,[x+a,b,.238],[x+c,d,.238],.023,0x394352,.012)
   }
  })
  phrases.set(id,g)
 }
 put(g,x,y,z,0,yaw,0,k)
 g.typeGroup.rotation.set(pitch,0,tilt);g.typeGroup.scale.set(1+.19*(1-squash),squash,1)
 g.sh.position.y=(floorY+.012-y)/k;g.sh.material.opacity=.88/(1+max(0,(y-floorY)/k))
 return g
}
// A short compression at impact followed by two ballistic bounces.
function land(str,m,x,z,k,when,h,ground=0,slot=0,tipOver=0){
 let q=dt-when,b=q<0?h*(1-clamp(1+q/min(.52,when))**2):
  k*(.37*tossAt(0,.27,q)+.09*tossAt(.27,.41,q))
 let pitch=-tipOver*E(.19,.58,q),tilt=q<0?.17*min(1,-q*3):.1*sin(23*q)*exp(-5*q)
 return say(str,m,x,ground+b+k*(abs(sin(pitch))*.236+abs(sin(tilt))*breadth(str)/2),z,k,slot,tilt,0,pitch,ground,1-.28*pulse(-.04,.035,.14,q)+.09*pulse(.14,.21,.28,q))
}
const slateHill=item(g=>{
 let bed=box(g,0,-1.01,-19,92,2,45,0x587798,.1)
 bed.rotation.x=Math.atan(.34);bed.position.y=19*.34-1.06
 box(g,0,-.51,23,92,1,46,0x577394)
 for(let j of sides)for(let n=0;n<13;n++){
  let z=-n*2.7;tree(g,j*(10+4*rnd(n,j)),z,.78+.65*rnd(n,2),0x225669)
  g.children.at(-1).position.y=-.34*z
 }
})
const slopeY=z=>max(0,-.34*z)
const runwayW=item(g=>{
 box(g,4,-.15,0,70,.3,67,paving)
 for(let n=-2;n<4;n++)cottage(g,n*8.5,-17,0,n+4)
 for(let j of sides)for(let n=-1;n<3;n++)tree(g,j*9.8,n*8.4-5,1.26,0x43687a)
})
function runStreet(mode){open(runwayW,mode);rim.intensity=3.4}
function outside(mode='night',hill=false){
 if(hill){open(slateHill,mode)}else{open(street,mode);lampPost.visible=false}
 if(mode==='night'){
  rim.intensity=4.2;hemi.intensity=1.12;key.intensity=9;bounce.intensity=3
  sun.intensity=1.66;s.fog.density=.013;s.fog.color.set(0x465a91)
 }
}
const valley=item(g=>{
 let count=2048
 g.field=add(g,new T.InstancedMesh(solidText(loveText,true),mat(0xffcdac),count))
 g.field.material.emissive.set(0xff4964);g.field.material.emissiveIntensity=.87
 let o=new T.Object3D()
 for(let n=0;n<count;n++){
  let row=floor(n/32),z=-1-row*.6,x=(n%32-15.5)*2.44+sin(row)*.49
  o.position.set(x,slopeY(z)+.07,z);o.rotation.set(-.31,.09*sin(n),.025*sin(n*5))
  o.scale.setScalar(.206+.042*rnd(n,9));o.updateMatrix();g.field.setMatrixAt(n,o.matrix)
 }
 g.field.frustumCulled=false
})
const slideLetters=[...'ILOVEYOU'].map((ch,n)=>item(g=>{
 g.batch=add(g,new T.InstancedMesh(solidText(ch),letterM[n%3?'jam':'love'],48));g.batch.frustumCulled=false
}))
function avalanche(front,spread=1,shift=0){
 let o=new T.Object3D()
 slideLetters.forEach((g,j)=>{
  g.visible=true
  for(let n=0;n<48;n++){
   let a=j+n*8,lane=a%16,row=floor(a/16),r0=rnd(a,7)
   let z=front-row*1.51-r0*.72,x=shift+(lane-7.5)*1.48*spread+.14*sin(row+t*2)
   let k=(.72+.51*rnd(a,2))*min(1,spread),phase=front*1.41+a
   o.position.set(x,slopeY(z)+k*(.76+.7*abs(sin(phase)))+.05,z)
   o.rotation.set(phase, .36*sin(phase*.5),.45*cos(a+front))
   o.scale.setScalar(k);o.translateY(-k*.5);o.updateMatrix();g.batch.setMatrixAt(n,o.matrix)
  }
  g.batch.instanceMatrix.needsUpdate=true
 })
}
const bridgeW=item(g=>{
 for(let n=0;n<12;n++)box(g,0,-.14,n+.5,5,.28,.98,n%2?oak:walnut,.04)
 for(let j of sides){
  for(let z=0;z<=12;z+=3)box(g,j*2.35,-.6,z,.27,5,.28,ebony)
  box(g,j*2.35,1.72,6,.31,.25,12.5,oak,.05)
 }
 box(g,0,-2.4,6,55,.5,15,mat(0x28729d,.13))
})
const cabin=item(g=>{
 g.shell=G(g)
 for(let j of sides){
  for(let n=0;n<6;n++)box(g.shell,j*(2.25+n*.54),3,-.3,.525,6,.46,n%2?oak:walnut,.04)
  box(g.shell,j*4.98,3,-3,.28,6,6,walnut)
  beam(g.shell,[0,9,-2.8],[j*5.75,5.8,-2.8],.53,ebony,7)
  lantern(g.shell,j*3.36,4,.28,1.12)
 }
 for(let k=0;k<6;k++)box(g.shell,0,6.22+.44*k,-.36,9.6-1.52*k,.44,.4,walnut)
 g.door=G(g,-2,0,0)
 for(let n=0;n<7;n++)box(g.door,.29+n*.57,3,0,.562,6,.23,0x426672,.04)
 for(let y of [.5,5.5])box(g.door,2,y,.15,4,.2,.12,iron)
 g.locks=each(9,n=>{
  let p=G(g.door,1+n%3,4.32-floor(n/3)*1.14,.32)
  mesh(p,0,.21,0,new T.TorusGeometry(.198,.066,8,20),brass)
  box(p,0,-.09,0,.59,.47,.26,brass,.07)
  ball(p,0,-.04,.138,.115,.115,.04,ebony);box(p,0,-.12,.14,.05,.14,.03,ebony)
  return p
 })
 g.leak=box(g,0,3,-.58,4,6,.07,basic(0xffed98))
 g.flare=glow(g,1.96,2.45,.25,6,0xffbc62)
})
function shed(z,opening=0,inhale=0){
 put(cabin,0,slopeY(z),z);cabin.shell.scale.set(1+.072*inhale,1+.04*inhale,1+.1*inhale)
 cabin.door.rotation.y=-opening;cabin.locks[8].rotation.z=i===16?-.66*E(.3,.57):0
 cabin.flare.material.opacity=min(1,opening*3);cabin.leak.visible=opening>0
 HL(V(2,2.8+slopeY(z),z+1),min(36,opening*63),0xffb34d)
}
const rostrum=item(g=>{
 g.halves=sides.map(j=>{
  let p=G(g,j*4.5,2.55,0)
  for(let n=0;n<7;n++)box(p,-j*2.25,-.14,n*.72-2.16,4.5,.28,.7,n%2?oak:pine,.04)
  box(g,j*4.28,1.13,0,.43,2.26,4.83,walnut)
  return p
 })
 box(g,0,.44,2.49,9,.88,.2,0xa42238)
})
const bakeShop=item(g=>{
 box(g,0,2.6,-2.5,7.4,5.2,5,0xffd2a0,.16)
 for(let j of sides)pane(g,j*2.21,2.45,.06,1.73,2.6,0)
 box(g,0,1.68,.1,1.88,3.36,.25,forest)
 for(let j of sides)beam(g,[0,7.84,-2.4],[j*4.34,5,-2.4],.46,ebony,6.1)
 for(let n=0;n<13;n++)box(g,(n-6)*.58,4.17,.72,.58,.27,1.74,n%2?red:cream,.08).rotation.x=.31
 for(let n=-1;n<=1;n++)ball(g,n*.82,5.36,.34,1.18,1.52,.68,0xd77932).rotation.z=-.62*n
})
const sweepBrush=item(g=>{
 box(g,0,.59,0,2.84,.31,.57,oak,.09)
 for(let n=0;n<23;n++)box(g,(n-11)*.12,.24,0,.126,.49,.55,n%3?0xbf7336:0xefad52,.035)
 g.pole=cyl(g,0,0,0,.5,1,walnut)
})
const cask=item(g=>{
 cyl(g,0,1.36,0,1.31,2.72,oak,1.31,14)
 for(let y of [.24,1.36,2.47])cyl(g,0,y,0,1.34,.16,iron,1.34,14)
})
const cakeW=item(g=>{
 cyl(g,0,.06,0,1.06,.12,cream);cyl(g,0,.36,0,.9,.5,0xb34745)
 cyl(g,0,.61,0,.93,.2,0xffedd2)
 for(let n=0;n<9;n++)ball(g,.76*sin(n*TAU/9),.74,.76*cos(n*TAU/9),.24,.23,.24,red)
})
const candleW=item(g=>{
 cyl(g,0,.36,0,.084,.72,teal)
 for(let n=0;n<4;n++)cyl(g,0,.09+n*.16,0,.086,.052,cream)
 g.fire=ball(g,0,.91,0,.24,.4,.21,basic(0xffe16d));glow(g,0,.91,0,1.9,0xffac35)
})
function flame(x,y,z,k=1){
 put(candleW,x,y,z,0,0,0,k);candleW.fire.scale.y=.36+.08*sin(t*17)
 HL(V(x,y+.96*k,z),3*k,0xffb049)
}
const butterW=item(g=>box(g,0,0,0,.34,.17,.27,0xffe272,.045))
const wetDrops=each(48,n=>item(g=>ball(g,0,0,0,.19,.33,.19,n%2?letterM.wet[0]:basic(0xb1efff))))
const lampW=item(g=>lantern(g,0,.52,0,1.08))
const looseWrap=item(g=>{
 box(g,0,0,0,1,.32,.38,0xad3739,.11)
 for(let j of sides)for(let n=0;n<2;n++)box(g,j*(.29+.07*n),0,.19,.034,.25,.02,0xffbd71)
})
const snailW=item(g=>{
 ball(g,0,.15,0,.84,.29,.42,0x79b490);ball(g,-.11,.38,0,.55,.55,.54,0xc76133)
 mesh(g,-.11,.38,.25,new T.TorusGeometry(.123,.028,8,19),cream)
 for(let j of sides){cyl(g,.31,.34,j*.1,.023,.34,forest);ball(g,.31,.53,j*.1,.102,.102,.102,ebony)}
})
function snailAt(x,z){
 put(snailW,x+.16*u,0,z)
 say('HELLO','mint',x+1.1+.09*u,0,z,.18,8)
}
const plaster=item(g=>{
 box(g,0,0,0,.64,.18,.024,0xfad196,.035);box(g,0,0,.02,.19,.17,.02,cream)
})
const lostKey=item(g=>kinds.key(g))
const heldWord=(x,y,z,k=.149)=>say(loveText,'love',x,y,z,k,12)
function golden(){
 outside(i===40?'sunset':'night',true)
 put(lampW,-2.6,0,2.7)
 key.position.set(-2.6,3.8,4.9);key.intensity=17;key.color.set(0xffbe80)
 if(i<40){sun.color.set(0xffdec5);sun.intensity=1.85;rim.color.set(0xffaf79)}
 motes(0,3,0,5,0xffce8c,.45,.16)
}

// 2.5-unit letters, three lines high. Rotate about the stack's centre.
function giantW(x,y,z,angle=0){
 for(let [n,str] of ['YOU','LOVE','I'].entries()){
  let a=-3.55+n*2.56
  say(str,'love',x,y+a*cos(angle),z+a*sin(angle),2.48,9,0,0,angle)
 }
}
const kneelW={...framePose(.94,.13,.09),F0:[-.62,.01,.96],F1:[.65,.02,-.98,1.32],A0:[.19,.29,.23,.53],A1:[.18,.32,.26,.61]}
function twistW(p,v){
 let h=here(p,-.36+.26*v,.9-.16*v,1.18),a=.37*sin(dt*5)*v
 put(looseWrap,h.x,h.y,h.z,0,0,a,1.36)
 for(let k of [0,1]){
  let r0=1.06*sides[k]
  reach(p,k,V(h.x+r0*cos(a),h.y+r0*sin(a),h.z))
 }
}
const fingersW=item(g=>{
 g.top=G(g,.11,0,0)
 box(g.top,-.19,.29,0,.43,.125,.18,hues.skin[KID],.06)
 box(g,-.09,.08,0,.42,.16,.19,hues.skin[KID],.07)
})
function palmW(p,n,target){
 // Solve to the wrist, then cancel arm stretch at the cuff. Rest-pose hand
 // depth is 1, so a horizontal palm surface sits half a rig unit above centre.
 let a=p.arms[n],w=p.wrist[n],j=sides[n]
 let centre=p.g.worldToLocal(target.clone()),root=centre.clone().add(V(0,0,-.24))
 let bodyTarget=p.body.worldToLocal(p.g.localToWorld(root.clone())).sub(a.position)
 let stretch=solve(a,p.elbow[n],[.56,.22,.22,.42],1,bodyTarget,V(j*1.42,-.85,-.32))
 a.scale.setScalar(stretch)
 w.scale.setScalar(1/stretch)
 let level=new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)
 w.quaternion.copy(quatIn(p.elbow[n][2],p.g).invert().multiply(level))
 p.g.updateMatrixWorld(true)
 return grip(p,n)
}
function palmGirl(y,bow){
 let p=girlW(0,.48,0,i===40&&u<.47?'wide':'smile',full({...framePose(1.85-max(0,2.34-y),.04,bow),U:[-.07,-.07]}),{still:true})
 let a=[0,1].map(n=>palmW(p,n,V(sides[n]*.397,y-.38,1.72)))
 let mid=a[0].clone().lerp(a[1],.5);mid.y+=.38
 return mid
}

const girlW=(x,z,a,e,pose,q={})=>A(KID,x,z,a,e,{pose,blink:false,...q})
const fatherW=(x,z,a,e,pose,q={})=>A(POPPA,x,z,a,e,{pose,blink:false,...q})
const recoilW={...framePose(1.58,-.21,.16),A0:[.62,.89,.1,.75],A1:[.53,1.14,.08,.78]}
const crouchW={...framePose(1.01,.47,-.35),F0:[-.66,0,.57],F1:[.66,0,-.5],A0:[.4,.54,.18,.72],A1:[.72,.42,.28,.66]}
const waitW={...framePose(1.84,.12,-.48),A0:[.26,.16,.32,.61],A1:[.28,.18,.26,.68]}
function birthday(){
 outside('dusk');put(counter,0,0,1.84,0,0,0,.84)
 put(cakeW,0,1.815,1.84);flame(0,2.52,1.84)
}
function toeW(p){
 let v=p.ankle[1].localToWorld(V(0,-.025,.511))
 at(plaster,v);plaster.quaternion.copy(p.ankle[1].getWorldQuaternion(new T.Quaternion()))
}
const S=[
// 0. Start in motion. The second word starts at the actual lower lip.
function hook(){
 outside('morning')
 let jump=tossAt(.055,.279),away=E(.056,.265)
 let p=girlW(-.34-.83*away,-.14-.38*away,.3,u<.17?'joy':'wide',
  act(leanIn,[.026,crouchW,3],[.079,toss,2.65],[.208,crouchW,2.5],[.34,{...waitW,N:[.42,.26,-.12]}],[.68,{...recoilW,N:[.36,.22,.1]}]),{y:jump*.98,talk:true,air:jump>0})
 land('TALK','jam',.5,1.29,.62,.54,2.44,0,0,1.22)
 let a=E(.48,.82),m=p.head.localToWorld(V(0,-.27,.74))
 if(a>0)say('OUT','mint',lerp(m.x,.72,a),lerp(m.y,.01,a*a),lerp(m.z,2.27,a),.43*E(.48,.64),0,.13*sin(a*PI))
 hit(.54,.55);snailAt(1.08,-2.35)
 track(-.08,.47,7.73-.73*E(0,1),-.1+.17*E(0,1),1.28,1.89+.59*u)
},
// 1. A heavy O catches the outstretched shoe.
function toes(){
 outside('morning')
 let a=E(.46,.73),b=E(.77,.92)
 let p=A(4,0,0,0,'shock',{pose:act(standP,[.1,{H:[0,1.54,0],F1:[.64,0,1.08]}],[.732,{H:[-.28,1.55,0],F1:[.76,.55,1.04,-.3]}])})
 let y=p.ankle[1].localToWorld(V(0,.15,.32)).y
 say('OW','gold',.64+1.6*b,lerp(3.8,y,a*a)+.52*tossAt(.73,.89),1.37,.94,0,-.06*a+.78*b,0,0,y,1-.28*pulse(.72,.755,.82))
 hit(.73*span(),.88)
 C(-1.05+1.4*u,3.85-2.64*a,6,.56,1.5-.57*a,1.18,5.9-1.31*a,-.05*b)
},
// 2. Hand follows the raised ankle throughout the hop.
function yelp(){
 outside('morning')
 let p=A(4,0,0,-.22,'wide',{talk:true,y:.62*tossAt(.1,.69),pose:act(
  {...crouchW,F1:[.67,.91,.96,-.6]},[.04,{...framePose(1.83,.22,-.48),F1:[.73,1.28,1,-.66],A0:[.3,1.45,.1,.7]},2.4],[.52,{...framePose(1.34,.4,-.18),F1:[.71,.9,1.21,-.51],A0:[.6,.68,.2,.46]},2.5])})
 reach(p,1,p.ankle[1].localToWorld(V(.46,.51,.14)))
 track(0,0,8.97-.77*u,-.08,2.47,1.6,-.075+.14*u)
},
// 3. Two courses of toast. The pat rides the underside of the baker's hand.
function toast(){
 outside('morning');put(counter,0,0,1.67)
 let p=A(3,0,0,-.08,'joy',{lip:u<.29?4:0,pose:act(waitW,[.07,recoilW],[.31,leanIn],[.7,{...framePose(1.69,.33,.19),A0:[.8,.31,.28,.57]}])})
 for(let n of [0,1]){
  let a=E(.04+.115*n,.48+.105*n)
  if(a>0)say(n?'GOOD':'MORNING','toast',-.25,lerp(4.34,2.17+.53*n,a)+.52*sin(PI*a),lerp(.88,1.74,a),.49*E(0,.45,a),n,.075*sin(TAU*a),0,0,2.16)
 }
 let v=E(.41,.74),h=reach(p,1,V(1.43-.89*E(.64,.95),4.2-.63*v,1.59))
 put(butterW,h.x,h.y-.32,h.z)
 track(0,1.16,8.48-.56*u,.22-.18*u,3.23,4.12)
},
// 4. The wet letters clear her head. Only the spray comes down on her.
function sorry(){
 outside('morning')
 A(7,-1.66,0,.52,'worry',{lip:u<.38?2:0,pose:act(waitW,[.1,leanIn],[.52,recoilW])})
 A(8,1.63,-.17,-.46,u<.48?'smile':'wide',{pose:act(standP,[.31,waitW],[.49,crouchW,2],[.66,recoilW])})
 let v=E(.06,.65),x=-1.26+2.6*v
 if(v>0)say('SORRY','wet',x,4.18+1.99*sin(PI*v)+.66*v,1,.59*E(.04,.32),0,-.09*sin(v*TAU))
 wetDrops.forEach((o,n)=>{
  let q=clamp((u-.34-rnd(n,3)*.3)*2.45)
  if(q>0&&q<1)put(o,x+(rnd(n,6)-.5)*(2.8+q),5.48-5.4*q*q,1.08+.49*sin(n),0,0,.24*sin(n),.97*sin(PI*q))
 })
 wave(1.7,.03,1.24,(u-.78)*3,1.9)
 track(.06,.42,12.72-.83*u,.12,2.61,6.34,-.04)
},
// 5. The speech splits the boards along the centre seam.
function podium(){
 outside('morning');put(rostrum,0,0,0)
 let v=E(.61,.78),fall=E(.72,.98)
 rostrum.halves.forEach((o,k)=>o.rotation.z=sides[k]*1.3*v)
 A(17,0,-.67,.09,u<.62?'smug':'wide',{y:2.55-10*fall*fall,floor:2.55,lip:u<.6?3:0,pose:act(
  {...standP,A0:[1.9,.62,.12,.6]},[.18,{...waitW,A1:[1.76,.87,.1,.43]}],[.42,leanIn],[.61,recoilW,2],[.72,toss])})
 for(let n=0;n<7;n++){
  let a=.1+n*.082,q=E(a-.104,a)
  if(q>0)say(n%2?'ME':'MORE','gold',.82*(n%2?1:-1)+n*.16,2.55+n*.56+(1-q*q)*1.97-8*fall*fall,1.53,.54*q,n,.23*fall*(n-3),0,0,2.55)
 }
 splash(0,1.88,.67,2.6,.8);track(0,0,19-2*u,.17-.25*u,4.31,2.1+.8*v)
},
// 6. A two-handed push broom, with the ferrule pivoting at ground level.
function sweeping(){
 outside('sunset')
 let swing=.5-.5*cos(u*PI*3),x=-1.36+2.72*swing
 let p=fatherW(0,0,0,'worry',full({...framePose(1.54,.31,.12,.1*x,-.065*x),H:[.21*x,1.54,0],S:[.31,.21*x,-.07*x]}),{scarf:1})
 let base=V(x,.67,2.33),end=V(-.24*x,5.23,1.81)
 put(sweepBrush,x,0,2.33)
 link(sweepBrush.pole,V(0,.67,0),end.clone().sub(V(x,0,2.33)),.17)
 for(let n of [0,1]){
  let h=base.clone().lerp(end,n?.6:.81);h.x+=sides[n]*.57;reach(p,n,h)
 }
 for(let n=0;n<3;n++)say(['HI','OK','NO'][n],n%2?'gold':'mint',max(.43+n*1.07,x+1.91+n*1.07),.01,2.32,.42,n,0,0,-1.49)
 track(.64+.28*x,1,12.5-.91*u,.33-.46*u,2.6,4.51)
},
// 7. Across the birthday flame.
function silence(){
 birthday();let h=E(.22,.58)
 fatherW(0,0,.06,'worry',act(leanIn,[.16,{...waitW,N:[.28,-.12,.11]}],[.53,{...framePose(1.65,-.08,.32,.48),A0:[.41,.31,.4,.63]}]),{scarf:.2+.76*h})
 track(0,.63,7.66-.82*u,-.17,4.21,2.62)
},
// 8. Reverse. A birthday wish goes unanswered.
function waiting(){
 birthday();let v=pulse(.12,.45,.82)
 let p=girlW(0,0,-.05,u<.49?'smile':'sad',act(waitW,[.1,{...framePose(1.97,-.07,-.36),U:[.15,.15]}],[.55,{...framePose(1.58,.21,.22),U:[-.12,-.12]}]))
 for(let n of [0,1])grab(p,n,V(sides[n]*1.14,2.25,1.08),v)
 track(0,.53,6.7-1.12*E(0,1),.32-.16*u,2.69,4.1)
},
// 9. Follow the lump down the coat.
function swallow(){
 outside('dusk');let v=E(.49,.81)
 let p=fatherW(0,0,-.12,u<.65?'grit':'worry',act(leanIn,[.12,{...framePose(1.98,-.14,-.28),U:[.16,.16]}],[.51,crouchW,1.55],[.76,{...framePose(1.8,.08,.15),U:[-.1,-.1]}]),{gulp:v,puff:pulse(.24,.45,.61),scarf:.09})
 F(POPPA,3.59+1.19*v,{a:.16,dy:.16+.1*sin(PI*v),up:-.51,push:.23})
},
// 10. Grip the coat hem and pull it out twice.
function question(){
 outside('dusk')
 let tug=pulse(.17,.32,.48)+pulse(.49,.63,.8)
 let p=fatherW(1.14,0,-.32,'sad',act(standP,[.1,{...framePose(1.78,.06,.32,-.45),A0:[-.36,.42,0,.35]}],[.62,{...framePose(1.6,.11,.45,-.55),A0:[-.48,.44,0,.26]}]))
 let g=girlW(-1.78,1.97,1.05,'worry',act(leanIn,[.11,waitW],[.47,{...framePose(1.65,-.15,-.57),A0:[.31,.18,.24,.6]}],[.77,waitW]),{talk:true})
 let h=here(p,-.86,.16,.77+.11*tug);grab(g,1,h,E(.01,.19))
 track(-.1,1.05,12.9-1.5*E(0,1),.14,3.11,6.78)
},
// 11. Cheeks and sleeves inflate at different speeds.
function balloons(){
 outside('dusk')
 let f=E(.24,.68),w=.57*f*sin(28*dt)
 fatherW(0,0,.02,'wide',act(waitW,[.14,recoilW],[.44,{...framePose(1.94,-.09,-.05),U:[.16,.16],A0:[.21,1.1+w,0,.51],A1:[.16,1.1-w,0,.38]}],[.8,{...framePose(1.56,.17,-.17),A0:[.46,.55-w,.1,.51],A1:[.26,.66+w,.2,.42]}]),{red:E(.05,.44),puff:f,scarf:.01})
 F(POPPA,5.66,{a:-.16+.32*u,push:1.4,roll:.08*sin(PI*u),dy:.16})
},
// 12. Plant, gulp, accelerate into a run.
function flee(){
 runStreet('sunset')
 let a=E(.24,.43),d=10.5*max(0,dt-.65)**1.33,x=-2.31+d
 let p=fatherW(x,0,PI/2,'panic',mix(act(recoilW,[.09,crouchW,1.9]),go(POPPA,'run',d),a),{puff:1-E(.04,.23),gulp:E(.03,.26),scarf:.71,speed:a})
 track(x+.69,0,13.59+2*a,.57-.76*E(.2,.97),2.76,2.22)
},

// 13. The barrel hides the child, then one eye comes back into view.
function follow(){
 outside()
 let d=3.82*E(0,.64),v=E(.43,.72)
 put(cask,.84,0,1.64)
 put(lostKey,.42,2.83,1.56,-PI/2,.47,0,.54)
 girlW(-4.16+d,-.16,1.57-1.17*v,'worry',mix(go(KID,'sneak',d),act(leanIn,[.45,crouchW,1.74],[.73,{...framePose(1.57,.22,-.12,.51,.21),H:[-.31,1.57,0]}]),v))
 track(-2.89+.74*d,.44,8.36-1.4*v,-.17,1.77,1.62)
},
// 14. Crane over the rail while following the climb, finishing on the locks.
function climb(){
 outside('night',true);put(bridgeW,0,0,0);shed(-12.5)
 let d=21*E(-.1,1.11),z=11-d,y=slopeY(z)
 let pose=go(KID,'jog',d)
 for(let f of [pose.F0,pose.F1])f[1]+=(slopeY(z-f[2]*sizes[KID])-y)/sizes[KID]
 girlW(0,z,PI,'still',pose,{y,floor:y})
 let a=E(.47,1)
 C(9.4-6.42*u,10+3*sin(PI*u),z+10,0,1.61+y+2.43*a,z-2.65,18-6.6*a,-.06+.06*u)
},
// 15. Breathing planks.
function breathing(){
 outside('night',true)
 let v=sin(u*TAU*1.47-.96)
 shed(0,0,v);put(lostKey,3.4,.11,1.22,-PI/2,.8,0,.65)
 track(.16,0,22.2-3.8*u,.42-.28*u,3.23,1.16,.038*v,15)
},
// 16. Touch the brass lock, then draw the door out on its hinge.
function ninth(){
 outside('night',true)
 let a=E(.55,.94);shed(0,.119*a)
 let p=girlW(2.12,2.05,-2.32,'worry',act(standP,[.1,leanIn],[.56,{...framePose(1.52,-.08,.19),A1:[.41,.34,.17,.51]}]))
 reach(p,0,p.g.localToWorld(V(-1.56,2.12,-.14)))
 let lock=cabin.locks[8].localToWorld(V(.23,-.04,.36))
 grab(p,1,lock,E(0,.35))
 C(-.04+.47*u,3.84-.46*u,6.3,1.29,2.68,.47,6.94-1.21*a,-.04)
},
// 17. The blast throws her diagonally, outside the door arc.
function bang(){
 outside('night',true)
 let v=E(.09,.81)
 shed(0,.119+1.58*E(.09,.5),1-v)
 girlW(2.96+.96*v,2.48+4.62*v,-2.18+2*v,'wide',act(crouchW,[.05,toss,2.6],[.55,recoilW,2.5]),{air:true,y:2.31*tossAt(.1,1),gz:-.44*v})
 splash(.3,2.1,.12,2.34,1.11)
 wave(.25,.1,2,(u-.12)*1.34,9)
 fx.flash.value+=.37*pulse(.09,.18,.48)
 C(3.6-3*v,4.1+2*v,13+9*v,1.67,2.89,1.91+v,11+10*v,.09*sin(PI*v))
},
// 18. Look up the chute from above the tree line.
function breakFree(){
 outside('night',true)
 let z=-29+34*E(-.07,1.12)
 shed(-33,1.67);avalanche(z,.8)
 let b=E(.08,.93)
 C(-11+17*b,21-9*b,z+21,0,slopeY(z)+1.8,z-4,37-10*b,-.12+.21*b)
 hit(.08,.53)
},
// 19. The baker is on the safe side of the shop.
function pancake(){
 outside('night',true)
 let v=E(.35,.53),peek=E(.61,.96)
 put(bakeShop,-.85,0,1);bakeShop.scale.y=1-.9*v
 avalanche(-15+14.96*E(0,.5),.67,-1)
 A(3,3.87,2.61,-.71,'wide',{pose:act(standP,[.19,crouchW,1.83],[.59,{...framePose(1.83,.12,.16,-.36,.14),A0:[.37,.36,.22,.61]}]),y:0})
 splash(-1,1.44,.45,.72,1.01)
 C(7.52+1.22*peek,5.68-3.51*peek,16,1.31*peek,2.6-.88*v,1,20.8-6.2*peek,.07*v)
},
// 20. Separate lanes. The Mayor accelerates through the middle.
function outrun(){
 runStreet('night')
 let d=16*u,z=-7+d
 for(let [n,id] of [4,8,7,3].entries()){
  let x=[-4.68,4.68,-4.4,4.4][n],off=n<2?.2:-4.61
  let p=A(id,x,z+off,0,n%2?'panic':'wide',{pose:go(id,'run',d,n*.23),speed:1})
  if(id===4)toeW(p)
 }
 let pass=E(.04,.84),dist=d+11*pass
 let p=A(17,0,z-7+11*pass,0,'grit',{pose:go(17,'sprint',dist),speed:1})
 p.hair.hat.scale.y=.67
 reach(p,0,p.head.localToWorld(V(-1.25,.24,.03)),V(-1,-.65,0))
 C(1.8-3.2*u,7.32-4.5*pass,z+15.6,0,3.62,z,24.2-3.3*pass,-.05+.08*pass)
},
// 21. Roll the stack toward the lens, edge first.
function oncoming(){
 outside('night',true)
 let z=-28+33*u*u,angle=z*.31
 giantW(0,slopeY(z)+3.77,z,angle)
 avalanche(z-5.6,1)
 C(.88-1.57*u,1.1+1.3*u,12,0,3.42,z,24-14*E(.2,1),.12*u)
},
// 22. A caught toe, knee drop and two frantic shoves.
function scramble(){
 outside('night',true)
 let d=4.9*E(-.13,.32),a=E(.15,.36),back=E(.41,.6)+E(.68,.94)
 let seated={...framePose(.6,-.29,.14),F0:[-.55,.04,1.32,-.35],F1:[.55,.1,1.38,-.31],A0:[-.36,.27,.1,.11],A1:[-.31,.29,.08,.14]}
 let pose=mix(go(KID,'run',d),act(tuck,[.22,seated,2.36],[.4,{...seated,F1:[.58,.27,.8],S:[.14,0,.05]},2],[.56,{...seated,F0:[-.6,.32,.83]},2],[.78,seated,2]),a)
 let x=-3.85+d-.69*back
 let p=girlW(x,2,1.51-.47*a,'wide',pose)
 for(let k of [0,1])grab(p,k,p.g.localToWorld(V(sides[k]*1.59,.29,-.66)),a)
 hit(.34*span(),.49)
 track(x+.31,2,8.74-1.43*a,-.21+.38*u,1.46-.54*a,1.2)
},
// 23. Rack up to the ridge. Scarf slides below the mouth.
function ridge(){
 outside('night',true)
 let a=E(.09,.43),d=6.36*E(.12,.68)
 girlW(-1.52,3,.38-2.4*a,'shock',act(fold,[.03,{...crouchW,N:[-.46,-.54,0]}],[.38,waitW]))
 fatherW(6.86-d,-6,-1.48+1.29*E(.42,.74),'grit',mix(go(POPPA,'run',d),act(recoilW,[.51,crouchW],[.71,{...framePose(1.91,.12,.12),A0:[.61,.58,.16,.3],A1:[.57,.5,.19,.4]}]),E(.41,.72)),{y:2.04,floor:2.04,scarf:1-E(.65,.91)})
 C(-2.51+3.14*a,2.32+1.45*a,9.3-.81*u,-1.54+2*a,2.15+3.86*a,2.7-8.7*a,6.6+6.5*a)
},
// 24. The shout expands below the chin.
function shout(){
 outside('night',true)
 let v=E(.12,.79)
 let p=fatherW(0,0,0,'rage',act(crouchW,[.04,{...framePose(1.98,-.19,-.23),A0:[-.45,.91,0,.32],A1:[-.45,.91,0,.32]},2.9],[.19,{...framePose(1.59,.38,-.26),A0:[.39,1.25,.1,.37],A1:[.39,1.25,.1,.37]},2.66],[.62,leanIn]),{scarf:0,lip:u<.65?5:0})
 let m=p.head.localToWorld(V(0,-.36,.78))
 if(v>0)say('MOVE','stone',m.x,m.y-2.47*v,m.z+4.72*v,1.23*v)
 hit(.23*span(),.93);C(-1.24+1.26*v,3.75,12.86+3*v,0,4.75-1.29*v,.9+3.83*v,7.25+6.28*v,-.065+.079*v)
},
// 25. The impact drives a ring outwards.
function wall(){
 outside('night',true)
 let v=E(.04,.41)
 girlW(3.93,3,-.83,'wide',act(fold,[.22,crouchW],[.39,recoilW,1.8],[.64,fold]))
 land('MOVE','stone',0,1.54,1.55,.41*span(),9)
 wave(0,.1,1.54,(u-.41)*2.12,9);splash(0,1.96,.41,.19,1.38)
 C(6.1-6*u,10.7-6*v,14,1.28,4.32-3.21*v,1.5,19.3-4.08*v,.045-.09*u)
},
// 26. The bevel stops just short of her cheek.
function stop(){
 golden()
 let q=1-(1-clamp(u/.72))**3
 let p=girlW(6.21,1.31,-1.16,'wide',act(crouchW,[.16,waitW],[.44,recoilW],[.64,{...framePose(1.82,.01,.09,-.09),A0:[.19,.19,.21,.52],A1:[.25,.31,.34,.42]}]))
 let nose=p.head.localToWorld(V(0,-.09,.68))
 let x=lerp(nose.x-5.32,.08,E(.54,.72))-12*(1-q)
 giantW(x,3.6,1.02,0)
 HL(V(nose.x-.79,3.7,2.6),2+3*q,0xff6257)
 C(5.87+.06*q,3.92-.33*q,9.3,nose.x-.22,nose.y-.38,1.48,8.83-4.89*E(.01,.86),.043*(1-q))
},

// 27. Let the dust fall out of frame before the cut.
function quiet(){
 golden()
 let step=E(.44,.88)
 girlW(6.16+.94*step,1.67,-1.22,'shock',mix(act(crouchW,[.08,standP],[.32,waitW]),go(KID,'walk',-.94*step),pulse(.36,.63,.98)))
 giantW(0,3.6,1.02)
 for(let [o,a,b,c] of dust){o.position.set(3+6*a,max(.09,5*b-3*u),3+c);o.material.opacity=.39*(1-u)}
 C(9.71,4.29,10.76,5.48+.29*step,2.34,1.5,8.74+.53*step)
},
// 28. Only now show the entire inscription.
function answer(){
 golden()
 let v=E(.05,.78),a=E(.37,.96)
 giantW(0,3.6,1.02)
 girlW(6.58,2.07,-1.1,'shock',act(standP,[.19,waitW],[.51,{...framePose(1.81,-.1,-.39),A0:[.33,.41,.29,.86],A1:[.31,.32,.36,.71]}]))
 C(.34*v,3.75+1.21*v,6.1+20.3*v,.95*v,3.84-1.33*v,1.1,3.08+24.63*v)
 fx.bloom.value=.62+.57*a;HL(V(4.61,3.39,3.14),4+8*a,0xff5366)
},
// 29. Tilt from three rows to the crest.
function hillside(){
 outside('night',true);put(valley,0,0,0)
 let a=E(0,1)
 C(0,2.15+2*a,3,0,1.46+5.2*a,-3-12*a,5.38+16*a)
 valley.field.material.emissiveIntensity=.28+.78*a;fx.bloom.value=.97
},
// 30. Follow a diagonal of repeating letters to the horizon.
function thousands(){
 outside('night',true);put(valley,0,0,0)
 let v=E(-.09,1.09)
 valley.field.material.emissiveIntensity=1.06+.42*v
 C(-13+25*v,11.13+15*v,7+10*v,0,5.54,-13,28.32+21*v,-.07+.09*v)
 fx.bloom.value=.97;s.fog.density=.006;fx.iris.value=.25
},
// 31. Two keepsakes next to their words.
function memories(){
 golden()
 let a=E(.27,.71)
 for(let j of sides)say(loveText,'love',j*3,.02,2,.47,j)
 flame(-3.13,.49,2,.91);put(schoolBag,3,.98,1.93,0,-.18,.06,.64)
 C(-3.86+7.63*a,1.63+.38*sin(PI*u),8.1,-3+6*a,.63,2,8.57+.73*sin(PI*u))
},
// 32. A wisp of warmth under each palm.
function warm(){
 golden()
 let v=E(.08,.49),rise=E(.54,.93)
 let p=girlW(0,.43,0,u<.61?'worry':'smile',act(waitW,[.09,crouchW],[.63,{...framePose(1.31,.32,.19),F0:[-.56,0,.38],F1:[.56,0,-.37]}]))
 for(let k of [0,1])grab(p,k,V(sides[k]*(.75-.14*rise),1.13+.3*rise,1.87),v)
 say(loveText,'love',0,.02,1.94,.38)
 breathP(.09,.41,1.81);HL(V(0,.89,2.61),4.3,0xff774e)
 track(0,1.26,6.97-.61*v,.31-.46*u,1.37,6.3)
},
// 33. He goes down on one knee and takes the scarf end.
function kneel(){
 golden()
 let v=E(.16,.72)
 let p=fatherW(0,.16,-.14,'sad',mix(standP,full(kneelW),v),{talk:true,scarf:0,fidget:true})
 twistW(p,v)
 track(.1,.6,12.52-3.3*v,-.3+.14*u,2.62-.61*v,1.14)
},
// 34. Ashamed, he checks her reaction.
function apology(){
 golden()
 let p=fatherW(0,.16,.19,'worry',act(kneelW,[.09,{N:[.38,-.29,.09],S:[.25,-.04,.04]}],[.54,{N:[-.15,.27,-.09],S:[.05,.03,-.04]}]),{talk:true,scarf:0,fidget:true})
 twistW(p,1)
 F(POPPA,5.58,{a:.16-.25*u,up:.38,dy:.24,push:.71})
},
// 35. A thumb and finger leave a gap the size of a crumb.
function little(){
 golden()
 let v=E(.07,.42),pinch=E(.39,.78)
 let p=girlW(0,1,-.11,'smile',act(waitW,[.14,{...framePose(1.78,.11,-.21),A0:[.29,.24,.31,.51]}],[.53,{...framePose(1.93,.06,.11),N:[.17,-.16,-.08]}],[.75,waitW]),{talk:true})
 let h=grab(p,1,p.g.localToWorld(V(1.23,3.71,1.24)),v)
 put(fingersW,h.x,h.y+.16,h.z+.13,0,-.32,0,max(.001,v))
 fingersW.top.rotation.z=-.61+.58*pinch
 C(.51,3.31,7,.36,2.93,1.53,4.8-.73*v,.025)
},
// 36. Shrink into the scarf before the breath.
function inhale(){
 golden()
 let v=E(.16,.79)
 fatherW(0,0,.09,'worry',act(kneelW,[.06,{S:[.36,0,.06],N:[.24,.03,.06],U:[-.14,-.14]}],[.29,{H:[0,1.29,0],S:[-.12,.09,0],N:[-.14,.12,0],U:[.23,.23],A0:[.1,.51,.13,.47],A1:[.13,.59,.21,.53]}],[.78,{N:[.16,0,0]}]),{scarf:0,sq:.035*v,lip:v>.2?2:0})
 F(POPPA,6.93,{up:-1.61,a:-.32+.13*v,dy:.18,push:1.15})
},
// 37. Bring the camera in gently on the whispered words.
function whisper(){
 golden()
 let p=fatherW(0,.16,-.31,'sad',act(kneelW,[.01,{S:[.19,0,.06],N:[.17,-.11,0]}],[.39,{S:[.29,.05,0],N:[-.03,.16,-.06]}],[.75,{S:[.16,0,0],N:[.12,.04,.03]}]),{talk:true,scarf:0})
 let m=p.head.localToWorld(V(0,-.29,.79)),v=E(.66,.98)
 if(v>0)heldWord(m.x,m.y-.69*v,m.z+.33*v,.146*v)
 HL(m,.16+.42*v,0xff9f76)
 F(POPPA,3.55,{a:.32-.23*u,up:.09,dy:.15,push:.32})
},
// 38. Catch the phrase with both palms.
function catchWord(){
 golden()
 let v=E(.11,.52),sag=pulse(.51,.6,.85),p=palmGirl(2.41-.24*sag,.25*E(.26,.79))
 let y=p.y+1.56*(1-v*v)+.061*tossAt(.52,.63)
 heldWord(p.x,y,p.z);HL(V(p.x,y+.15,p.z+.4),.53,0xff726c)
 C(.51-.47*v,4.26-.56*v,6.2,0,y-.16,1.75,4.65-.75*v,.026*(1-v))
},
// 39. A tiny tilt makes the enamel catch the dawn.
function smallest(){
 golden()
 let v=sin(TAU*E(0,1)),h=palmGirl(2.46+.062*v,.27+.06*v)
 heldWord(h.x,h.y,h.z)
 HL(V(0,h.y+.17,h.z+.31),.46,0xff816c)
 C(.38-.81*u,3.55,4.83,0,h.y-.16,h.z,2.86-.26*sin(PI*u),.023*v)
},
// 40. Support from beneath. Both characters face the same point from opposite sides.
function heaviest(){
 golden()
 let down=E(.02,.32),lift=E(.43,.72),offer=E(.14,.39)
 let h=palmGirl(2.46-.43*down+.62*lift,.17+.18*down-.29*lift)
 let d=fatherW(0,3.48,PI,lift>.43?'smile':'worry',
  full({...kneelW,H:[0,.82+.29*lift,0],S:[.15+.07*down-.16*lift,0,0],N:[.07+.18*down-.26*lift,0,-.05]}),{scarf:0,still:true})
 for(let n of [0,1]){
  let j=sides[n]
  let target=V(-j*(.84+.81*(1-offer)),h.y-1.42-.19*(1-offer),h.z+.09+.38*(1-offer))
  palmW(d,n,target)
 }
 say(loveText,'love',h.x,h.y,h.z,.148,12,0,PI/2)
 HL(V(.5,h.y+.17,h.z),.83,0xff816c)
 let v=E(0,.76)
 C(8.6+5.4*v,3.61+.53*v,1.86-.58*v,0,2.36,1.82,7.15+4.42*v)
 sun.intensity=2.1+1.4*lift
}

]
function pre(time){
 setup(time);window.steps={};S[i]()
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}
}
window.frame=time=>{pre(time);return render()}
