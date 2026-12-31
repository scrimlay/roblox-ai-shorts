// Masks wrap the same cylinder as the lathed head. One rig, different performances.
const skins=['#ffbf88','#ffbf85','#c88352','#a65d38','#c17e4f','#ffcc9a','#dc956b','#8d5136','#f1b789','#daa078']
const wool=['#0a8579','#ed9022','#692039','#ab3961','#1c6483','#614184','#376e54','#9d4637','#ce8154','#285985']
const faceCache=new Map()
function face(id,emotion,lip,blink,tint,jam,gaze){
 let k=[id===2,emotion,lip,!!blink,tint,!!jam,gaze].join()
 if(faceCache.has(k))return faceCache.get(k)
 let m=paint(384,256,c=>{
 c.scale(2,2);let ink='#160f1b',pale='#fff9db',isSad=['sad','panic','cry','worry'].includes(emotion),angry=emotion=='mad',laugh=emotion=='laugh',shock=emotion=='shock',smirk=emotion=='smug'
 if(jam){for(let [x,y,r] of [[124,94,7],[116,88,9],[131,87,4],[136,96,2],[108,100,3],[72,97,5],[63,92,3],[79,94,6]])dot(c,x,y,r,r*.78,'#c91932');dot(c,113,86,3,1.7,'#ff8989')}
 if(id===2){for(let j=-16;j<17;j++){let x=j*4,y=109-.009*x*x+sin(j*6.8)*2;stroke(c,'M'+(96+x)+' '+y+'l-2 5','#3e2233',1.35)}}
 for(let j of [-1,1]){
 c.save();c.translate(96+j*30,55);c.scale(j,1)
 let tilt=isSad?.41:angry?-.46:smirk?j*.21:-.04
 if(isSad||angry||smirk||shock||id===2){c.save();c.translate(0,shock?-30:-22);c.rotate(tilt);stroke(c,'M-12 0 Q-5 -3 12 -1',ink,id==2?7:5);c.restore()}
 if(blink||laugh)stroke(c,laugh?'M-11 2Q0 -11 11 2':'M-10 -1 Q-1 4 11 0',ink,5)
 else{
 c.translate(gaze*j*4,0);c.rotate(tilt*.64)
 if(emotion=='panic'||shock){dot(c,0,0,16,19,ink);dot(c,0,0,13.6,16.6,pale)}
 c.scale(1,angry||emotion=='worry'||smirk&&j===1?.68:1)
 dot(c,0,0,11.4,14.5,ink)
 if(tint<5){let col=['#ffbc13','#b4c1d0','#803445','#54e45b','#47c3ff'][tint]
 dot(c,0,3,8.11,9.37,col);dot(c,0,-.8,6,8,ink);dot(c,-j*3,-5,2.1,2.1,pale)}
 if(emotion=='cry'){dot(c,0,14,8,3,'#75deff');dot(c,4,21+j*3,3,7,'#ace9fc')}
 }
 c.restore()
 }
 if(emotion=='panic'&&lip==0||emotion=='grit'||lip==3){
 fill(c,'M73 94 Q73 76 96 77 Q117 76 119 94 Q98 91 73 94',ink)
 fill(c,'M78 90 Q78 81 96 81 Q110 80 114 90Z',pale)
 for(let x of [91,102])stroke(c,'M'+x+' 81v9',ink,1.8)
 }else if((isSad||angry)&&(lip==1||lip==4)){
 fill(c,'M74 96Q76 67 96 71Q117 70 118 96Q96 91 74 96',ink)
 fill(c,'M85 91Q95 84 107 91Z','#f67f72')
 }else if(laugh||lip==1||lip==4){
 let d=laugh?'M65 76Q96 83 127 76Q121 113 96 114Q71 114 65 76':'M74 80Q95 84 118 80Q114 107 96 106Q78 104 74 80'
 fill(c,d,ink);c.save();c.clip(new Path2D(d));dot(c,96,laugh?111:104,laugh?18:12,9,'#ee3d49');if(laugh||lip===4)dot(c,96,79,20,7,pale);c.restore()
 }else if(lip==2||shock){dot(c,96,88,10,12,ink);dot(c,96,94,5,2.5,'#c43645')}
 else stroke(c,emotion=='smile'?'M66 78 Q96 115 126 78':smirk?'M76 90 Q104 98 127 77':isSad||angry?'M76 96 Q96 72 116 96':'M78 88 Q96 91 114 88',ink,6)
 })
 faceCache.set(k,m);return m
}
function cloth(id,part,front){
 const leg=part==2,arm=part==1,color=wool[id],skin=skins[id],dark='#191627',gold='#ffc351',milk='#fff2d8',pants=['#24334c','#2e4162','#1b1728'][id%3],size=part?256:512
 let tex=paint(size,512,c=>{
 const rec=(x,y,w,h,v)=>{c.fillStyle=v;c.fillRect(x,y,w,h)},line=(p,v,w)=>stroke(c,p,v,w)
 rec(0,0,size,512,leg?pants:arm&&id===2?milk:color)
 if(leg){
 for(let x=3;x<256;x+=12)rec(x,0,2,399,'#ffffff12')
 rec(0,394,256,118,id==2?'#1e1420':'#512d26');rec(0,380,256,18,'#14111d');rec(0,482,256,30,'#1a1422')
 if(front){line('M17 8L20 82 Q70 82 109 24','#ad917166',4)
 for(let y of [415,435,455])rec(62,y,132,6,id==2?'#392635':'#ac7150')}
 }else if(arm){
 let y=id==1?182:id==2?315:361
 rec(0,y-52,256,52,id==0?'#075451':id==1?'#cc5921':id==2?'#622239':'#2b2736')
 for(let k=1;k<=24;k++)rec(k*10,y-50,3,46,'#fff1')
 rec(0,y-16,256,7,id==2?gold:milk);rec(0,y,256,512-y,skin)
 if(id==0)rec(0,y-35,256,4,'#fdcc80')
 if(front&&id==2)dot(c,55,y-27,12,12,gold)
 }else{
 if(id==1)rec(0,227,512,285,pants)
 if(id==0)rec(0,458,512,54,'#075451')
 if(front){
 fill(c,'M167 0 L256 88 L346 0Z',skin)
 if(id==0){
 fill(c,'M139 0 L257 164 L372 0L343 0 L256 69L169 0Z',milk)
 line('M133 0L256 176L380 0','#074c4b',27);line('M137 0L256 171L376 0',gold,4)
 line('M256 173V501','#034e49',12)
 for(let y of [193,278,363,448]){dot(c,256,y,13,13,'#093c3c');dot(c,255,y-3,10,10,gold);dot(c,252,y-6,4,3,milk)}
 line('M54 315H184L178 418Q114 454 56 415Z','#005e59',8)
 fill(c,'M346 197Q346 159 390 177Q433 158 434 197Q396 281 346 197','#ff3850')
 fill(c,'M390 183L355 158L384 161L398 142L396 160L430 156Z','#99ef81')
 for(let j=0;j<5;j++)dot(c,368+j*11,192+18*(j%2),3,5,milk)
 } else if(id==1){
 line('M156 0Q255 188 358 0','#b9461d',31)
 for(let x of [111,401]){rec(x-31,0,62,243,pants);rec(x-21,0,4,219,'#d8bd82');dot(c,x,231,17,17,gold);dot(c,x-3,225,6,6,milk)}
 line('M160 293H352V398L257 438L160 398Z','#b99463',4)
 line('M161 307H351','#dec581',3);fill(c,'M222 343L249 333L258 309L272 337L298 344L279 363L283 393L256 380L233 394L237 363Z',gold)
 }else if(id==2){
 fill(c,'M123 0L256 240L389 0Z',milk);fill(c,'M219 0H294L280 45L305 132L256 211L207 132L232 45Z',dark)
 for(let j of [-1,1]){c.save();c.translate(256,0);c.scale(j,1);fill(c,'M135 0L196 71L128 89L154 116L0 262L0 219Z','#251526');line('M135 0L0 225','#eea638',6);c.restore()}
 line('M256 225V512',dark,11)
 for(let y of [268,346,424])for(let x of [218,294]){dot(c,x,y,15,15,'#3b1423');dot(c,x,y-5,12,12,gold);dot(c,x-5,y-9,4,4,milk)}
 line('M294 346Q376 455 463 306',gold,5);line('M379 307H488',dark,18)
 }else{line('M152 0 Q256 216 360 0',milk,27);line('M256 111V510','#28193299',7);for(let y of [142,234,326,418])dot(c,256,y,9,9,milk)}
 }else if(id==1)for(let x of [111,401])rec(x-31,0,62,246,pants)
 }
 let limit=leg?387:arm?(id==1?182:id==2?315:361):505
 for(let y=1;y<limit;y+=5)rec(0,y,size,1,'#fff1')
 for(let x=0;x<size;x+=4)for(let y=0;y<limit;y+=13)rec(x,y,1,11,rand()>.5?'#fff2':'#0905162a')
 for(let n=0;n<3;n++){let y=limit-29-n*85;line('M0 '+y+' q51 -3 84 -24l-84 37','#150e2b18',4)}
 let g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#1907213d');g.addColorStop(.4,'#ffffee03');g.addColorStop(1,'#10092224');rec(0,0,size,512,g)
 grain(c,size,512,leg?20:24)
 })
 return mat(0xffffff,.84,0,tex)
}
const hairCols=[0x291928,0x692714,0xafaaa5,0x271525,0x301828,0xa84c23,0x251a21,0x100f18,0x864132,0x312630]
function groom(head,id){
 let root=G(head),tail=G(root),hc=rgb(hairCols[id]),type=id==2?2:id==0||id==3||id==6?0:1
 let j=0
 function lock(pts,w,thick=.63,p=root,light=1){
 let curve=new T.CatmullRomCurve3(pts.map(a=>V(...a))),geo=new T.BufferGeometry(),pos=[],idx=[],colors=[],count=18,m=14
 let frames=curve.computeFrenetFrames(count,false),col=hc.clone().multiplyScalar((.67+.64*rand())*light)
 for(let a=0;a<=count;a++){
 let f=a/count,q=curve.getPointAt(f),n=frames.normals[a],b=frames.binormals[a],rad=w*pow(max(.0001,sin(.07+3.07*f)),.65)*(1-.2*f)
 for(let k=0;k<m;k++){
 let ang=k*TAU/m,pt=q.clone().addScaledVector(n,rad*cos(ang)).addScaledVector(b,rad*thick*sin(ang))
 pos.push(...pt.toArray());colors.push(...col.clone().multiplyScalar((1+.09*cos(ang*4))*(.52+.65*sin(f*PI))).toArray())
 if(a){let l=a*m+k,h=a*m+(k+1)%m;idx.push(l-m,h-m,l,l,h-m,h)}
 }}
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals()
 let material=mats.hair??=new T.MeshStandardMaterial({vertexColors:true,roughness:.41,side:T.DoubleSide})
 mesh(p,0,0,0,geo,material);j++
 }
 ball(root,0,.4,-.135,1.51,.85,1.45,mat(hc,.55));ball(root,0,.06,-.38,1.44,1.15,.95,mat(hc,.63))
 for(let j of [-1,1])for(let a=0;a<5;a++){
 let z=.34-a*.19
 lock([[j*.25,.65,z*.6],[j*.65,.45,z],[j*(.725-.17*z*z),.1,z-.09],[j*(.69+.11*sin(a*2)),-.34-.19*sin(a*2.4),z-.23]],.18,.72)
 }
 if(type==0){
 for(let j of [-1,1])for(let a=0;a<4;a++){
 let height=.32+.1*a
 lock([[.01,.64,.14],[j*.28,height+.23,.56-a*.06],[j*.62,height-.08,.54],[j*(.77+a*.026),-.12-.15*a,.36-a*.05]],.183,.84)
 }
 lock([[.22,.68,.19],[.06,.58,.65],[-.17,.34,.71],[-.49,.13,.62]],.124)
 lock([[-.32,.52,.31],[-.6,.27,.48],[-.71,-.4,.45],[-.54,-.81,.57]],.087)
 tail.position.set(.05,.68,-.63)
 ball(tail,0,0,0,.7,.58,.65,id==0?0xee293c:amber)
 for(let a=0;a<10;a++){
 let x=sin(a*2.4)*.52,z=.26*cos(a*2.4)
 lock([[0,0,0],[x,.17,-.46+z],[x*1.23,-.53,-.84+z],[x*1.04,-1.34-.33*sin(a),-.68+z],[x*.76+.15,-2.09+.25*cos(a),-.95+z]],.285,.78,tail)}
 if(id==3)tail.scale.set(.84,.55,.91)
 }else if(type==1){
 for(let a=0;a<6;a++){let h=a*.092
 lock([[-.47,.34+h*.65,.13-h],[-.21,.49+h,.645-h*.48],[.32+.049*cos(a*1.5),.52+h*.83+.04*sin(a),.68-h*.52],[.69+.09*sin(a),.19+h*.62,.5-h*.36],[.84+.15*sin(a*1.9),-.35+h*2.1,.2-h*.26]],.176,.76)}
 for(let a=0;a<4;a++)lock([[-.3,.44,.4-a*.12],[-.57,.59+.08*a,.46-a*.1],[-.77,.26+.1*a,.36],[-.86,-.19+.16*a,.27]],.165)
 for(let a=0;a<5;a++)lock([[-.32+a*.12,.44,.24],[.04+a*.095,.78,.12],[.55-.24*a,.93+.09*sin(a*2),-.24],[.7-.34*a,.99+.11*cos(a),-.55]],.18)
 lock([[-.3,.44,.27],[-.32,.46,.57],[-.4,.32,.65],[-.57,.11,.56]],.094)
 if(id==4||id==8)root.scale.set(.97,.84,.95)
 }else{
 for(let a=-4;a<=4;a++){
 let x=a*.147
 lock([[x,.32,.34-abs(x)*.29],[x*1.1+.09,.8-.34*abs(x)+.091*sin(a),.52],[x*1.29+.25,.97-.32*abs(x)+.09*cos(a*2),-.28],[x*1.38+.3,.37+.19*sin(a),-1.2+.25*cos(a)]],.21,.82)
 }
 lock([[.21,.77,.22],[.13,.74,.64],[-.17,.55,.71],[-.44,.12,.59]],.118);for(let j of [-1,1])lock([[j*.47,.66,.18],[j*.7,.33,.32],[j*.75,-.21,.14],[j*.85,-.49,.35]],.132)
 }
 return {root,tail}
}

const headShape=new T.LatheGeometry([[.001,-.625],[.4,-.625],[.52,-.614],[.603,-.581],[.649,-.532],[.672,-.46],[.676,-.39],[.676,.39],[.672,.46],[.65,.532],[.6,.58],[.51,.613],[.38,.626],[.001,.627]].map(x=>new T.Vector2(...x)),64)
const decalShape=new T.CylinderGeometry(.6785,.6785,1.05,32,1,true,-1.04,2.08)
function actor(id){
 const g=G(s),body=G(g,0,2,0),neck=G(body,0,1.995,0),head=G(neck,0,.61,0),arms=[],legs=[],hand=[],skin=mat(skins[id],.73)
 let contact=shadow(g,0,.024,0,6.2,2.9)
 mesh(head,0,0,0,headShape,skin)
 let mask=mesh(head,0,-.035,0,decalShape,new T.MeshBasicMaterial({map:face(id,'smile',0,false,5,false,0),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),false)
 let hair=groom(head,id)
 function suit(p,y,w,k){
 let side=cloth(id,k,false),front=cloth(id,k,true),cap=mat(k==2?0x191321:k&&id==2?0xffeed6:wool[id])
 let o=box(p,0,y,0,w,2,1,[side,side,cap,k==1?skin:cap,front,side],.035)
 }
 suit(body,1,2,0)
 for(let j of [-1,1]){
 let a=G(body,1.495*j,1.78,0),l=G(g,.5*j,2,0);arms.push(a);legs.push(l)
 suit(a,-.78,1,1);suit(l,-1,1,2);hand.push(G(a,0,-1.74,0))
 }
 const size=[1,.875,1.065,.98,.82,.98,.935,.97,1,.94][id];g.scale.setScalar(size)
 return {id,g,body,neck,head,mask,hair,arms,legs,hand,size,contact}
}
const cast=Array.from({length:10},(_,j)=>actor(j))
const world=o=>o.getWorldPosition(V()),headPos=a=>world(a.head)
function A(id,x,z,yaw,emotion='still',q={}){
 let p=cast[id],{g,body,neck,head,arms,legs,hair,size}=p,osc=sin(t*3.4+id*1.77),phase=q.step||0,stride=q.stride||0,S=sin(phase)*stride
 g.visible=true
 let dip=q.dip||0,hipY=2+(.012*osc-dip)+(q.lift||0)
 g.position.set(x,q.y||0,z);g.rotation.set(0,yaw,0)
 body.position.y=hipY;body.rotation.set((q.lean||0)+.013*osc+stride*.17,(q.twist||0)+S*.145,(q.roll||0)+.015*cos(t*2.7+id)-stride*.06*cos(phase),'YXZ')
 neck.rotation.set(.021*cos(t*4+id)+(q.pitch||0)-stride*.12,(q.turn||0)+.029*sin(t*2+id),.025*sin(t*3+id)+(q.tilt||0),'YXZ')
 hair.root.rotation.z=.016*sin(t*5)+S*.07
 hair.tail.rotation.x=(q.swish||0)+.075*sin(t*5+1.3)+stride*(.38+.25*cos(phase*2-.43))
 hair.tail.rotation.z=.14*sin(t*3.4)+S*.36
 for(let k of [0,1]){
 let j=2*k-1,angle=q.foot?.[k]??j*S
 let arm=q.arm?.[k]??(.04+.045*sin(t*3+id+k)-j*S*1.35)
 arms[k].rotation.set(-arm,q.side?.[k]||0,q.out?.[k]??(j*(.04+.02*cos(t*4+k)+stride*.10)),'YZX')
 legs[k].position.y=hipY;legs[k].rotation.set(-angle,0,q.spread?.[k]||0)
 }
 if(stride){
 let F=2*cos(S)+.48*abs(sin(S)),b=.12*stride*cos(phase)**2
 g.position.y+=(F-2+b)*size
 }
 p.contact.position.y=.024-g.position.y/size
 let blink=q.blink??((t+.4*id+.3)%3.86<.11)
 let lip=q.lip??(q.talk?speech[floor(t*30)]||0:0)
 p.mask.material.map=face(id,emotion,lip,blink,q.tint??(id==0?(i>=21&&i!=33&&i!=34&&i!=36||i==2?1:0):id==1?0:5),q.jam,q.gaze||0)
 return p
}
function double(a=.26,b=.57){return (u>a&&u<a+.091)||(u>b&&u<b+.091)}

