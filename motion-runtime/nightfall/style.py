from pathlib import Path
s=Path('../off-town/film.js').read_text()
for a,b in [('0xfff1dd,0xceadff,1.44','0xbadfff,0xff83b4,1.18'),('0xffd6a5','0xffebcb'),('0x532028','0x211438'),('0x156cd7','0x08314a'),('0xef471d','0xffae12'),('0x143680','0x08b8ba'),('0x402333','0xffdec0'),('0xf9b98a','0x342455'),('0xc8896c,0','0x9266ff,0,true'),('0xd06948,0xf39f53,0x4c9798,0xd78278','0x59276e,0x372570,0x154870,0x532961'),('0x23517c)','j%3?0xffaa51:0x45eaff,0,true)'),('0xc65f3e','0x38204d'),('0x769acf,0xb36142,0x439b98','0x241250,0x273279,0x0c3252'),('ball(high,x,12*R()-3,z,8,2,4,white,true)','R();for(let u=0;u<6;u++)shape(high,x,y+10-u*2,z+2.55,3,.23,.08,u%2?cyan:gold,0,true)'),('0xff9551,117','0xff247d,300'),('0x68ebff,27','0x68ebff,62')]:s=s.replace(a,b)
s=s.replace('let flag=shape(fair,j*.76,4.7+.023*j*j,-6,.69,.84,.08,[red,gold,mint,cream][Math.abs(j)%4])','''let flag=group(fair,j*.98,4.8+.018*j*j,-6)
ball(flag,0,0,0,.63,.85,.63,j%3?0xff5038:gold,true)
for(let sign of [-1,1])shape(flag,0,.39*sign,0,.39,.11,.39,navy)
shape(flag,0,-.61,0,.07,.41,.07,gold)
glow(flag,0,0,.36,2.3,0xff6b00,.48)''')
s=s.replace('let f={g,h,eyes', '''let trim=leo?0x54fffa:0xff3561
for(let j of [-1,1]){
 shape(g,j*.8,0,.505,.22,1.93,.11,trim,.02,true)
 shape(g,j*.54,-.56,.57,.54,.36,.14,dark)
 shape(g,j*.54,-.43,.65,.5,.05,.04,white)
 if(!leo&&!mom){
 ball(h,1.01*j,.79,-.24,1.14,1.21,1.09,hair)
 ball(h,.98*j,.73,.13,.87,.89,.62,hair)
 shape(h,j*1.1,.65,.53,.42,.42,.11,gold,.04,true).rotation.z=.78
 }
}
for(let arm of arms)shape(arm,0,-.66,0,1.062,.18,1.062,trim,.05,true)
for(let leg of legs)shape(leg,0,-1.94,.1,1.06,.16,1.27,trim)
if(leo){for(let j of [-1,1])shape(h,.39*j,.94,.83,.74,.48,.28,navy,.13);for(let j of [-1,1])shape(h,.39*j,.94,.98,.61,.31,.09,cyan,.08,true)}
else shape(g,0,.83,.16,2.28,.45,1.21,trim,.2)
let ink=new T.MeshBasicMaterial({color:0x120a28,side:T.BackSide})
let parts=[];g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)parts.push(o)})
for(let o of parts)add(o,new T.Mesh(o.geometry,ink)).scale.setScalar(1.047)
let f={g,h,eyes''')
s=s.replace('window.frame=t=>', '''const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v; void main(){vec3 d=normalize(v);float k=smoothstep(-.44,.35,d.y+.06*sin(d.x*7.));vec3 c=mix(vec3(.98,.23,.51),vec3(.055,.04,.28),k);float m=length(d-normalize(vec3(.23,.17,-1.)));c+=vec3(.4,.75,1.)*(1.-smoothstep(.09,.093,m)+.37*exp(-m*7.));gl_FragColor=vec4(c,1.);}`})
const dome=add(s,new T.Mesh(new T.SphereGeometry(66,48,32),skyMat))
let dust=new T.BufferGeometry(),coords=[]
for(let j=0;j<1300;j++)coords.push(68*(R()-.5),50*(R()-.5),-R()*36-1)
dust.setAttribute('position',new T.Float32BufferAttribute(coords,3))
let stars=add(s,new T.Points(dust,new T.PointsMaterial({size:.076,color:0xffed96,fog:false})))
let rim=light(s,4,4,-3,0x00faff,310)
for(let j=0;j<3;j++){let ring=add(scanner,new T.Mesh(new T.TorusGeometry(2.9+j*.52,.035,8,72),new T.MeshBasicMaterial({color:j==1?pink:cyan})),0,-2.78,0);ring.rotation.x=PI/2}
window.frame=t=>''')
s=s.replace('r.render(s,cam);','''dome.position.copy(cam.position);stars.position.y=4*sin(t*.44);stars.position.x=2*cos(t*.3)
s.fog.color.set(air?0x743ec8:0x391458);s.fog.near=11;s.fog.far=51
sun.position.set(-6,7,7);sun.intensity=air?1.64:2.04
for(let a of cast)if(a.g.visible){
 if(air&&i!=52)a.legs.forEach((l,k)=>{l.rotation.x+=(k?1:-1)*(.42+.25*sin(t*5));l.rotation.z=(k?1:-1)*.15})
 else a.legs.forEach(l=>l.rotation.z=0)
 a.h.rotation.z+=.044*sin(t*4+i)
}
if([0,1,4,6,9,11,15,17,22,23,25,27,33,38,40,43,49,55,58,62].includes(i)){
let pivot=new T.Vector3();cam.getWorldDirection(pivot);pivot.multiplyScalar(cam.position.length()*.88).add(cam.position)
let turn=(i%2?1:-1)*(.42-.66*q)
cam.position.sub(pivot).applyAxisAngle(new T.Vector3(0,1,0),turn).add(pivot)
cam.lookAt(pivot);cam.rotateZ(.12*sin(i+3*q))
}
cam.zoom=1+.07*sin(p*PI);cam.updateProjectionMatrix()
r.render(s,cam);''')
Path('film.js').write_text(s)
