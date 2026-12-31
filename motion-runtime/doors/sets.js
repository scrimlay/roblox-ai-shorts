const stage9=[],unit9=()=>{let g=G(s);stage9.push(g);return g},hall9=unit9(),home9=unit9(),lane9=unit9(),chalk9=unit9(),digits9=[],hinges9=[]
const teal9=surface(0x397378),gold9=new T.MeshStandardMaterial({color:0xffdf22,emissive:0xffbd06,emissiveIntensity:.42}),red9=surface(0x8a2537)
function label9(p,x,y,z,w,h,lines,col='#fff9d5'){
 return plane(p,x,y,z,w,h,paint(768,384,c=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.font='bold italic '+(lines.length>1?105:258)+'px "Segoe Print", cursive';lines.forEach((v,k)=>c.fillText(v,384,180+(k-(lines.length-1)/2)*163,730))}),true)}
function door9(p,x,z,a,n){
 let g=G(p,x,0,z);g.rotation.y=a
 for(let j of [-1,1])box(g,j*1.88,3,0,.32,6,.48,pine,.04)
 box(g,0,6,0,4.2,.41,.5,pine,.05);box(g,0,3,-.13,3.55,5.96,.12,night)
 let h=G(g,-1.73,0,.06),m=n==12?gold9:walnut
 box(h,1.73,3,0,3.46,5.74,.25,m,.06)
 for(let j of [-1,1])for(let y of [1.36,4.6]){box(h,1.73+j*.74,y,.125,1.29,1.98,.13,m,.07);box(h,1.73+j*.74,y,.186,1.09,1.78,.09,m,.04)}
 let k=G(h,2.94,2.65,.4);ball(k,0,0,0,.39,.42,.55,brass);box(k,-.25,0,.23,.77,.145,.15,brass,.065)
 let num=label9(h,1.73,3.06,.17,1.94,1,[String(n)])
 if(n!=12)hinges9.push(h)
 return {g,h,k,num}}
for(let p of [hall9,home9]){
 box(p,0,-.16,12,13,.32,32,floorMat)
 box(p,0,5,-.48,13,11,.46,teal9)
 for(let k=-18;k<=18;k++)box(p,k*.33,4,-.241,.028,9,.012,0x488788)
 for(let y of [.24,1.78,7.1])box(p,0,y,-.14,13,.18,.22,pine)
 for(let j of [-1,1])lantern(p,j*3.17,4.75,.13,1.14)
}
box(hall9,0,.014,13,3.83,.025,26,red9)
for(let j of [-1,1]){
 box(hall9,j*1.72,.032,13,.072,.01,26,amber)
 box(hall9,j*4.95,4,13,.44,10,27,teal9)
 for(let k=0;k<5;k++){door9(hall9,j*4.56,3.3+5.1*k,-j*PI/2,10-2*k-(j>0?1:0));lantern(hall9,j*4.18,4.45,5.83+k*5.1,.88)}
}
box(hall9,0,5,26,10,10,.3,teal9);pane(hall9,0,4,25.5,3,4)
const portal9=door9(hall9,0,.21,0,12),note9=label9(hall9,0,3,-.106,4.65,2.25,["Good girl.","Don't open it for me."])
const under9=G(hall9,0,.116,.55)
box(under9,0,0,0,3.49,.115,.14,basic(0xffd655));glow(under9,0,.03,.05,3,amber,.65)
const claws9=Array.from({length:5},(_,k)=>{
 let h=G(under9,(k-2)*.46,0,0),a=h,js=[]
 for(let q=0;q<4;q++){let len=.49-.052*q;a=G(a,0,0,q?.542-.052*q:0);js.push(a);box(a,0,0,len/2,.134,.124,len+.036,q==3?0x996f99:0x352540,.043)}
 return {h,js}})
cyl(chalk9,0,0,0,.067,.64,ivory)
const cooler9=G(home9,2.2,0,.65)
box(cooler9,0,2.75,0,3.4,5.5,1.72,0x96d2cf,.14)
box(cooler9,0,2.76,.91,3.39,5.45,.36,ivory,.15)
box(cooler9,-1.32,3,1.2,.14,1.58,.25,brass,.07)
label9(cooler9,0,4.32,1.12,2,1,['11'],'#184466')
for(let j of [-1,1]){ball(cooler9,j*.36,2.6,1.12,.65,1,.09,night);ball(cooler9,j*.36,2.53,1.16,.46,.69,.06,ivory);ball(cooler9,j*.36,2.7,1.2,.2,.1,.08,amber);for(let q of [-1,1])ball(cooler9,j*.36+.09*q,2.82,1.2,.055,.07,.05,night)}
pane(home9,-2,4,.04,3,4)
const table9=G(home9,0,0,4),peas9=[]
box(table9,0,1.65,0,5.6,.24,3.2,oak,.1)
for(let j of [-1,1])for(let q of [-1,1])box(table9,j*2.37,.8,q*1.2,.31,1.6,.31,walnut)
for(let [x,z] of [[0,.72],[-1.59,-.57],[1.59,-.57]]){cyl(table9,x,1.79,z,.72,.06,0x218099,.77);cyl(table9,x,1.825,z,.68,.04,ivory);box(table9,x+.86,1.81,z,.07,.05,.84,brass)}
for(let k=0;k<7;k++)peas9.push(ball(table9,.37*sin(k*.9),1.95,.72+.37*cos(k*.9),.22,.22,.22,0x7dc932))
const sofa9=G(home9,-1.45,0,2)
box(sofa9,0,1.9,-.68,4,3.8,.75,red9,.3);box(sofa9,0,.9,.22,4,1.8,2,red9,.22)
for(let j of [-1,1])box(sofa9,j*1.9,1.2,.22,.54,2.4,2,red9,.2)
box(lane9,0,-.2,2,50,.4,20,paving)
for(let k=-2;k<3;k++){
 let x=k*8;box(lane9,x,5.6,-2,7.84,11.2,4,k%2?teal9:red9)
 for(let j of [-1,1]){pane(lane9,x+j*2,8,.2,2.43,3);pane(lane9,x+j*2.64,3,.2,1.75,2.5)}
 for(let y of [.3,5.84,11])box(lane9,x,y,.13,7.95,.27,.4,pine)
 if(k)door9(lane9,x,.21,0,7)
}
const lights9=lane9.children.filter(o=>o.material===windowMat[0])
const front9=door9(lane9,0,.21,0,1)
box(lane9,0,.04,1.7,3.5,.08,1.65,walnut)
label9(lane9,0,.1,1.7,3.1,1.52,['WELCOME']).rotation.x=-PI/2
const motes9=Array.from({length:64},()=>ball(hall9,0,0,0,.038,.038,.038,basic(0xffdc86)))


const frame9=[-1,1].map(j=>box(s,0,0,0,.28,6,.18,walnut,.02))

const panel9=box(hall9,0,3,-.18,5,2.42,.118,walnut,.052)
const albums9=[]
for(let j of [1196,1242]){
 let tex=await new T.TextureLoader().loadAsync('/mum'+j+'.jpg');tex.colorSpace=T.SRGBColorSpace
 let pic=unit9();albums9.push(pic)
 box(pic,0,0,0,3.18,5.41,.16,walnut,.07)
 box(pic,0,0,.1,2.98,5.2,.06,brass)
 box(pic,0,0,.16,2.88,5.1,.06,ivory)
 plane(pic,0,.08,.21,2.66,4.73,tex)
}
