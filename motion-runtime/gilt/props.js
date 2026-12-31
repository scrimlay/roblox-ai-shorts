const items=[],obj=()=>{let o=G(s);items.push(o);return o}
const glaze=mat(0xffead6,.47),frost=mat(0xff92a5,.64),berry=mat(0xd91531,.37)
function makeCake(half=false){
 let g=obj(),ang=half?PI*1.04:TAU,flames=[]
 cyl(g,0,.034,0,1.38,.075,brass);cyl(g,0,.09,0,1.3,.06,ivory)
 for(let [h,y,r,c] of [[.64,.46,1.16,frost],[.14,.4,1.173,glaze],[.112,.824,1.183,glaze]]){
 let a=new T.CylinderGeometry(r,r,h,56,1,false,-.95,ang)
 mesh(g,0,y,0,a,c)
 if(half)for(let m of [-.95,-.95+ang])box(g,.5*r*sin(m),y,r*.5*cos(m),.012,h,r,c==frost?0xe8a154:c).rotation.y=m
 }
 for(let n=0;n<(half?15:30);n++){
 let a=n*TAU/30-.87,x=sin(a),z=cos(a)
 ball(g,x*1.126,.17,z*1.126,.23,.148,.23,glaze)
 ball(g,x*1.104,.795,z*1.104,.266,.19+.105*cos(a*6),.27,glaze)
 if(n%3==0){
 let b=G(g,.904*x,1.032,.904*z);b.rotation.set(.29*x,a,.25*z)
 ball(b,0,-.093,0,.438,.279,.438,glaze);ball(b,0,.071,0,.32,.39,.32,berry)
 for(let k=0;k<3;k++)ball(b,.083*sin(k*2.1),.255,.083*cos(k*2.1),.135,.061,.147,0x548130)
 }}
 if(!half)for(let k=0;k<5;k++){
 let x=.52*sin(k*TAU/5),z=.52*cos(k*TAU/5)
 cyl(g,x,1.16,z,.053,.61,k%2?straw:0x23b7ba)
 for(let y=1;y<1.45;y+=.105)cyl(g,x,y,z,.054,.036,ivory)
 let f=G(g,x,1.49,z);flames.push(f)
 ball(f,0,.11,0,.138,.311,.14,basic(0xffbd32));ball(f,0,.064,.019,.09,.19,.115,basic(0xfff4b2));glow(f,0,.1,0,.98,0xff9525,.91)
 }
 g.flames=flames;return g
}
const cake=makeCake(),slice=makeCake(true)
function put(g,x,y,z,angle=0,sz=1){g.visible=true;g.position.set(x,y,z);g.scale.setScalar(sz);g.rotation.set(0,angle,0);return g}
function holdCake(a,lit=false){
 const l=world(a.hand[0]),r=world(a.hand[1]),q=l.lerp(r,.5)
 put(cake,q.x,q.y-.115,q.z,a.g.rotation.y,.89*a.size)
 cake.flames.forEach(f=>f.visible=lit)
}
const glassColors=[0xffb719,0x00e4c1,0xff416f,0x5fff44,0x438aff,0xb56aff]
const whiteHot=basic(0xfff5b5),lids=mat(0x643522,.8)
function bottle(p,x,y,z,k,hero=false){
 let g=G(p,x,y,z),col=glassColors[k]
 let material=mats['jar'+k]??=new T.MeshStandardMaterial({color:col,roughness:.2,emissive:col,emissiveIntensity:.44})
 let liquid=ball(g,0,0,0,.68,.748,.68,material)
 cyl(g,0,.342,0,.136,.249,brass,.121,16)
 cyl(g,0,.49,0,.169,.11,lids,.18,16)
 cyl(g,0,.354,0,.172,.05,brass)
 let d=ball(g,-.148,.119,.277,.089,.185,.039,whiteHot);d.rotation.z=-.5
 if(hero){
 let bottleGlass=new T.MeshPhysicalMaterial({color:0xe4ffff,roughness:.16,transparent:true,opacity:.23,depthWrite:false,clearcoat:1})
 ball(g,0,0,0,.79,.86,.79,bottleGlass)
 ball(g,.18,-.165,.281,.1,.057,.043,whiteHot)
 cyl(g,0,-.326,0,.242,.067,brass)
 g.glint=glow(g,0,0,.21,2.4,col,.6);g.fill=liquid
 }else if((x+5)%3<1)glow(g,0,0,.29,1.55,col,.36)
 return g
}
const vial=obj(),jar=bottle(vial,0,0,0,0,true),green=obj(),blue=obj()
bottle(green,0,0,0,3,true);bottle(blue,0,0,0,4,true)
const bottleRack=G(booth,0,0,-3.75),stock=[]
box(bottleRack,0,3.9,-.7,10.39,7.78,.4,walnut)
for(let x of [-5.11,5.11]){
 box(bottleRack,x,3.96,0,.37,7.92,1.4,ebony);lampWall(bottleRack,x,5.55,.84)
 for(let y of [.53,7.53])box(bottleRack,x,y,0,.48,.21,1.5,brass)
}
for(let y=0;y<6;y++){
 let h=.5+y*1.15
 box(bottleRack,0,h,0,10.24,.16,1.29,oak,.024)
 box(bottleRack,0,h-.05,.643,10.26,.05,.035,brass)
 for(let x=-5;x<=5;x++){
 let k=floor(rand()*6)
 let v=bottle(bottleRack,x*.89,h+.445,.12,k);stock.push([v,v.position.clone(),k])
 }
}
sign(bottleRack,0,7.64,.44,5.8,1.12,'The Colour Exchange','#0d302a')
const coins=obj(),coin=(g,x,y,z)=>{let a=cyl(g,x,y,z,.274,.087,brass);cyl(a,0,.049,0,.19,.014,0xf69721);return a}
for(let k=0;k<5;k++)coin(coins,0,.09*k,0)
coin(coins,.45,0,.29);coin(coins,-.29,0,.49)
const signs=['3','6','50','50','NO REFUNDS'].map((x,j)=>{let g=obj();sign(g,0,0,0,j==4?3.68:1.47,j==4?.9:.77,j<4?x+'   \u25cf':x,j==4?'#92252c':'#1d2031');return g})
const stall=obj()
box(stall,0,1.28,0,8.4,2.51,1.96,walnut)
box(stall,0,2.609,0,8.69,.24,2.28,oak,.05)
box(stall,0,2.51,1.128,8.57,.057,.04,brass)
for(let j of [-1,1]){lantern(stall,j*3.55,3.26,-.28);box(stall,j*2.02,1.4,1,3.38,1.71,.088,ebony)}
const particles=[],storm=G(s)
for(let k=0;k<250;k++){
 let a=box(storm,0,0,0,.06+.09*rand(),.045+.15*rand(),.036,basic([0xffca43,0xfff5be,0xff8825,0xffde45][k%4]),0,false)
 particles.push([a,rand()*TAU,rand(),rand()])
 if(k%7===0)glow(a,0,0,0,.83,0xffbe32,.62)
}
function burst(x,y,z,v,radius=4,n=80){
 storm.visible=true;storm.position.set(x,y,z)
 particles.forEach(([a,w,d,h],k)=>{
 a.visible=k<n
 if(!a.visible)return
 let l=radius*(.1+d)*v
 a.position.set(l*sin(w),v*radius*h*2.15-3*v*v,l*cos(w))
 a.rotation.set(w+t*6,d+t*5,h+t*7)
 a.scale.setScalar((1-v*.66)*(radius>6?1.8:1))
 })
}
const fragments=obj()
for(let j=0;j<21;j++){
 let a=j*2.4,d=rand()**2*1.18
 let o=mesh(fragments,sin(a)*d,.087,cos(a)*d,new T.TetrahedronGeometry(.06+.143*rand()),j%2?brass:basic(0xffd559));o.rotation.set(a,.61,a*2)
}
glow(fragments,0,.19,0,3.47,amber,.7)
const fogDust=G(s)
for(let j=0;j<80;j++){let a=glow(fogDust,rand()*18-9,rand()*10,rand()*10-7,.043+rand()*.108,0xffe69a,.79);a.userData.y=a.position.y}
function setup(time){
 start(time);cast.forEach(a=>a.g.visible=false);sets.forEach(g=>g.visible=false);items.forEach(g=>g.visible=false)
 coins.children.forEach((o,k)=>{o.visible=true;o.position.set(k<5?0:k==5?.46:-.32,k<5?.09*k:0,k<5?0:.36)})
 storm.visible=false;bottleRack.rotation.x=0
 for(let [a,v]of stock){a.position.copy(v);a.rotation.set(0,0,0)}
 for(let [j,f]of cake.flames.entries()){f.visible=true;f.scale.y=1+.17*sin(t*15+j*8);f.rotation.z=.16*sin(t*9+j)}
 jar.glint.material.opacity=.74;jar.fill.visible=true
 let dusk=(i==2||i>=21&&i<53||i==0)&&i!=33&&i!=34&&i!=36
 let indoor=i==7||i==8||i==9||i==33||i==34||i==36||i>=61
 let day=!dusk&&!indoor,late=i>=53&&i<=60
 street.visible=!indoor;home.visible=indoor
 let sky=day?late?0xffb562:0x7bace3:dusk?0x16244d:0x52333c
 s.background.set(sky);s.fog.color.set(day?late?0xffbc63:0x92899e:0x202145);s.fog.density=day?.018:.024
 hemi.intensity=day?.99:.72;hemi.color.set(day?0xf2f6ff:0xacc5ff)
 sun.position.set(-5,day?12:8,7);sun.color.set(day?0xffe1b3:0xffc193);sun.intensity=day?1.78:.88
 rim.color.set(day?0xffca73:0xa6bbff);rim.intensity=day?1.41:1.92
 key.position.set(-3.7,4.71,2.9);key.color.set(0xff9537);key.intensity=day?6:26
 bounce.position.set(4,5.2,2.2);bounce.color.set(0x879dff);bounce.intensity=day?6:14
 if(indoor){key.position.set(0,4,-.32);key.intensity=22;rim.color.set(0xffbc7b);fx.tint.value=i<40?.47:.12}
 fogDust.position.x=.62*sin(t);fogDust.children.forEach((a,k)=>a.position.y=a.userData.y+.57*sin(t*.74+k))
}

