const times=await (await fetch('/cuts.json')).json()
const cast=[mia,leo,mom,dad,twin]
for(let a of cast){
 a.arms.sort((a,b)=>a.position.x-b.position.x)
 a.tongue=ball(a.h,0,-.49,.83,.28,.34,.12,rose,true)
 a.shade=ball(s,0,-3,0,3.5,.035,1.9,0x100b24,true)
 a.smile=add(a.h,new T.Mesh(new T.TorusGeometry(.19,.04,6,20,2.57),new T.MeshBasicMaterial({color:dark})),0,-.24,.79);a.smile.rotation.z=3.43
}
for(let o of kitchen.children)if(o.position.z>1.5&&o.position.z<2)o.visible=false
for(let k=-9;k<10;k++)shape(kitchen,k*1.31,-3.17,0,1.29,.2,24,k%2?0x904448:0x71303f)
let fold=group(street,0,-3,-3)
for(let j=-7;j<=7;j++){
 shape(fold,j*1.37,0,-6,1.345,.16,12,0x344268)
 for(let k=0;k<5;k++)shape(fold,j*1.37,.09,-k*2.5,.052,.03,1.6,j%3?0x6884ae:gold,0,true)
}
let warning=group(s)
decal(warning,0,0,0,4,2,paint(512,256,c=>{c.strokeStyle='#ffede5';c.lineWidth=13;c.strokeRect(33,42,406,172);c.fillStyle='#ff1337';c.fillRect(48,56,36,144);c.fillRect(452,97,30,65);c.fillStyle='white';c.font='bold 135px Arial';c.fillText('1%',165,175)}))
glow(warning,0,0,-.3,9,0xff1825)
let pieces=Array.from({length:105},()=>shape(s,0,0,0,.09+rand()*.28,.28+.45*rand(),.055,rand()<.55?cyan:white,0,true))
let crack=group(s)
for(let k=0;k<6;k++){
 let x=0,y=0
 for(let j=0;j<7;j++){let b=k*1.047+rand()*.84-.42,dx=sin(b),dy=cos(b);shape(crack,x+dx*.5,y+dy*.5,0,.018+.032*(1-j/7),1.03,.024,cyan,0,true).rotation.z=-b;x+=dx;y+=dy}
}
let life=[gold,gold,rose,rose].map(c=>{let o=group(s);pixel(o,c);glow(o,0,0,.18,3.2,c,.54);return o})
let beam=glow(s,0,.6,2.8,18,white)
let dust=Array.from({length:85},(_,k)=>glow(s,rand()*14-7,rand()*9-3,rand()*8-4,.04+rand()*.16,gold,.74))
let porch=group(s)
shape(porch,0,0,-4,19,18,.4,0x2b2641)
for(let k=-9;k<11;k++)shape(porch,0,k*.72,-3.73,19,.68,.18,0x322e55)
shape(porch,0,.5,-3.5,5,9,.35,0x142144)
for(let j of [-1,1]){shape(porch,2.34*j,.7,-3.21,.26,8.5,.33,0xf3a275);shape(porch,j,1.64,-3.21,1.84,3.69,.16,gold,0,true)}
let bulb=ball(porch,0,5.65,-2.72,.94,1.21,.94,white,true),bloom=glow(porch,0,5.65,-2.14,7,gold)
shape(porch,0,6.34,-2.72,1.58,.23,1.54,dark)
shape(porch,0,-3.14,0,23,.2,16,0x422444)
let keyLight=light(s,0,3,2,gold,0)
