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

