for(let o of [tower,scanner,high,cape,donut,flare,cracks,badge,bridge,icing,sign,wind,ribbon,...frosting,...badgeFX,...crumbs])o.visible=false
const wood=0x572733,iron=0x173042
let market=group(s)
for(let j of [-1,1]){
for(let k=0;k<5;k++){
let x=j*8,z=4-k*4
shape(market,x,1,z,.34,13,.34,iron)
shape(market,x*.5,7.6,z,8.5,.22,.22,iron).rotation.z=-j*.31
let glass=shape(market,x*.5,7.71,z,8.5,.06,4,cyan);glass.rotation.z=-j*.31;glass.material=new T.MeshStandardMaterial({transparent:true,opacity:.19,color:cyan})
ball(market,x*.72,4.1,z,.59,.94,.59,0xffce58,true);cyl(market,x*.72,5.38,z,.04,2.14,gold)
glow(market,x*.72,4.1,z,3,gold)
}}
let rack=group(s,0,-3,-3.6)
function vial(root,x,y,z,color){
 let g=group(root,x,y,z)
 ball(g,0,0,0,.64,.76,.64,color,true);cyl(g,0,.41,0,.13,.2,gold);cyl(g,0,.55,0,.102,.13,wood)
 cyl(g,0,-.32,0,.19,.08,gold);ball(g,-.12,.12,.27,.096,.19,.055,white,true)
 glow(g,0,0,.31,.98,color,.52);return g
}
let jars=[]
for(let k=0;k<4;k++){
shape(rack,0,.58+k*1.34,0,10,.16,1,wood);shape(rack,0,.58+k*1.34,.52,10,.05,.06,gold)
for(let n=-5;n<=5;n++)jars.push(vial(rack,.85*n,1.04+k*1.34,0,[gold,mint,rose,cyan,0xbd8aff][(n+6+k*3)%5]))
}
for(let j of [-1,1])shape(rack,j*4.9,2.6,0,.26,5.35,1,wood)
let bottle=vial(s,0,0,0,0xffbe00),board=group(s)
let labels=['GREEN   3','BLUE   6','50 COINS','NO REFUNDS','50 COINS'].map(v=>words(board,v,0,0,.11,3.55,.92,'#36152a','#ffe57c'))
shape(board,0,0,0,3.7,1.07,.2,gold)
let door=group(s,-2,-3,1.47)
for(let n=0;n<9;n++)shape(door,.23+n*.46,3.35,0,.45,6.7,.17,wood)
for(let y of [.5,5.93])shape(door,2.05,y,.12,4.14,.19,.14,iron)
ball(door,3.65,3,.23,.31,.31,.31,gold)
let home=group(s)
for(let j of [-1,1]){shape(home,j*5.1,0,1.26,6,16,.5,0xdca373);shape(home,j*2.2,0,1.56,.38,15,.44,cream)}
let table=group(s)
shape(table,0,-1.13,1.78,8,.24,2.35,wood);shape(table,0,-1,1.77,2.4,.06,2.43,0xb5252d)
for(let j of [-1,1])cyl(table,j*1.8,-.94,1.72,.66,.06,cream)
cake.scale.setScalar(.235)
let candles=group(cake)
for(let k=-2;k<=2;k++){cyl(candles,k*1.44,.62,0,.16,1.56,rose);ball(candles,k*1.44,1.74,0,.28,.6,.28,gold,true)}
let jam=group(kit.h)
for(let k=0;k<5;k++)ball(jam,.34+k*.052,-.43+.041*sin(4*k),.75,.09,.088,.014,0xb81529)
let coins=group(s)
for(let k=0;k<5;k++)cyl(coins,0,k*.078,0,.29,.076,gold)
let flash=glow(s,0,1.65,1,14,gold)
const kid=actor(6)
window.frame=t=>{
let i=times.findLastIndex(x=>x<=t),p=(t-times[i])/(times[i+1]-times[i]),q=smooth(p),u=t-times[i],S=(a,b)=>smooth((p-a)/(b-a)),B=(a,w=.1)=>Math.exp(-(((p-a)/w)**2)),w=sin(t*4),is=(...v)=>v.includes(i)
let twin=is(7,8,9,29,59,60),mem=is(7,8,9,33,34),shop=i>=10&&i<=14||i==1,house=i>=23&&i<=30,final=i>=61,smash=i==53?S(.05,.86):0
let who='gkgmgkg ggkk kk kkg bgbgg ggkkk gkggk gbggg ggbgk kbbgb bmk kgb bgmgk gk gkg kk gk'.replaceAll(' ','')
let lead=is(1,2,5,9,10,11,12,13,14,23,24,25,27,30,39,40,41,47,48,55,56,59,61,62,64)?kit:is(15,16,18,32,38,42,43,50,51)?boy:is(3,4,46)?ma:girl
if(is(47,48))lead=kid
let duo=is(6,7,33,34,43,44,51,52,54,58,63,64)
let pair=is(43)?[boy,kit]:is(44,51,52)?[girl,boy]:i==54?[ma,kid]:[girl,kit]
let run=is(22,31,54),close=is(0,2,8,9,13,14,17,18,19,20,21,24,25,26,27,28,29,34,35,36,39,40,46,48,49,50,56,57,59,60,62),low=is(3,15,32,42,51,53,55)
let sale=i>=15&&i<=21||i>=32&&i<=53
rack.visible=sale&&!mem&&!is(46,47,48,49);rack.rotation.z=-1.4*smash-.08*(i==52?B(.8):0)
for(let [k,o] of jars.entries()){
o.position.set((k%11-5)*.85,1.04+Math.floor(k/11)*1.34,0);o.rotation.z=0
if(smash){o.position.y+=smash*(5+6*sin(k*7));o.position.z+=smash*(3+2*cos(k));o.rotation.z=k*smash}
}
table.visible=mem||shop||final;home.visible=door.visible=house
door.rotation.y=-1.63*(i==23?S(.01,.64):i==30?1-S(.14,.7):1)
market.visible=!house&&!table.visible;crowd.visible=market.visible&&!sale&&!is(0,2,22,31,58,59,60)
for(let {rig:a,g,k,x,z,seed:r} of ensemble){
let h=t*(1.6+r)+k,j=k%2?1:-1
g.position.set(x+.34*sin(h)+(i==54?-x*.38*q:0),0,z+.39*cos(h));g.rotation.y=.51*j+.22*sin(h)
a.h.rotation.set(.1*sin(h),.42*cos(h),.1*cos(h));a.mask.material.map=expression(i>=54?'happy':'neutral',0,cos(h)>.993,0,2+k%3)
a.arms[0].rotation.x=.72+.86*sin(h);a.arms[1].rotation.x=.44+.66*cos(h)
}
jam.visible=is(14,64)
let showCake=is(1,10,11,12,22,63,64)
cake.visible=showCake;cake.position.set(0,-.32,1.9);candles.visible=i<64
let idx=[4,5,12,38,16].indexOf(i);board.visible=idx>=0;labels.forEach((o,k)=>o.visible=k==idx);board.position.set(0,i==12?-.18:.14,2.18)
for(let a of [...cast,kid]){
let {g,h,arms,legs}=a,j=pair.indexOf(a),d=j==0?1:-1,v=t*3.7+a.id,beat=sin(v)
g.visible=duo?j>=0:a==lead
if(!g.visible)continue
g.position.set(duo?-d*1.88:.09*beat,0,0);g.rotation.set(0,duo?d*.53:.16*sin(i*7),0)
h.rotation.set(.05*beat+.08,.18*sin(v*.59)+.23*(duo?d:0),.054*beat)
a.hair.rotation.z=.024*sin(v-.39)
let sad=is(2,12,17,21,28,29,31,35,36,37,55,57,58),happy=is(1,6,7,8,9,10,11,13,14,18,22,26,34,54,60,61,63,64)
let mode=sad?'sad':happy?'happy':is(38,42,43,50,51,52)?'angry':is(19,20,24,25,27,39,44,46,47,48,53,62)?'surprised':is(15,16,32)?'smug':'neutral'
let blink=twin?(B(.34,.065)+B(.64,.065)>.42):cos(v*.66)>.995
let talking=is(13,17,18,25,26,27,37,40,42,46,48,61,62,63)&&a==lead&&p<.84
a.mask.material.map=expression(mode,talking&&sin(29*t)>.04?(beat>0?1:2):0,blink,duo?d:0,a==girl?(i>=21&&!mem?1:0):a==kit?0:i==4?3:i==5?4:2)
for(let n=0;n<2;n++){
let sign=n?1:-1
arms[n].rotation.set(.13+.11*sin(v+n),0,sign*.11);legs[n].rotation.set(0,0,0);legs[n].position.y=-1
if(talking&&n==i%2)arms[n].rotation.x=.55+1.19*B(.39,.22)+.22*beat
if(is(1,11,22,64)||mem)arms[n].rotation.x=1.27+.08*beat
if(is(28,35,37,46,53))arms[n].rotation.x=.45+1.22*S(.1,.56)+.09*beat
}
if(run){stride(a,u*1.25,3.45,-3,true);if(duo)g.position.x=-d*(3.35-1.39*q);if(i==22){arms.forEach(o=>o.rotation.set(1.24,0,0));cake.position.set(g.position.x,-.06,g.position.z+1.32)}}
if(is(11,12,14,41,55))h.rotation.x=.32+.17*sin(p*4)
if(is(27,39,47,49))h.rotation.y=-.76+1.46*S(.17,.55)
if(i==43&&j==0||i==51&&j==1){arms[j?0:1].rotation.x=1.7;g.rotation.y=d*1.22;g.position.x+=d*.8*q}
if(i==52){if(!j){g.rotation.x=.61*B(.23);legs[1].rotation.x=1.45*B(.73);g.rotation.y=1.29}else g.rotation.z=-.42*q}
if(is(16,38,41,19,20,44))arms[0].rotation.x=1.52+.15*w
}
coins.visible=is(16,41);coins.position.copy(lead.arms[0].localToWorld(new V(0,-1.42,0))).y+=.54
bottle.visible=is(0,19,20,32,33,44,45)
bottle.position.set(-.66+.31*q,1.15+.45*q,1.24)
if(i==32)bottle.position.set(-1,.3,1.47)
if(i==33)bottle.position.set(0,.61,3+6*q)
if(i==44)bottle.position.set(-1.3+2.43*p,1.02+1.05*sin(p*PI),1.39)
if(i==45){bottle.position.set(.52-p,-.32-2.29*S(0,.55),1.4);bottle.visible=p<.57}
bottle.rotation.z=is(44,45)?p*6:0
flash.material.opacity=i==20?B(.51,.24):i==53?B(.72,.28):i==45?B(.56):0
flash.position.set(0,i==45?-2.6:1.5,2.2)
for(let [k,o] of flakes.entries()){
o.visible=is(45,53,54,55)
let f=i==45?S(.55,1):i==53?p:1
o.position.set(7*f*sin(45*k),i==45?-2.8+1.68*sin(PI*f):6*cos(k*4+t)+2,1.5+2*sin(k));o.rotation.z=k+t*5;o.material=mats[[gold,true]]??o.orig
}
let z=run?lead.g.position.z:0,y=duo?.52:close?1.58:low?-.21:.72
let dist=duo?18:close?6.23:low?15:12
if(is(0,8,21,29,56,57,59,60))dist=5.54
if(is(1,11,12,64))y=.43
if(i==45){z=1.4;y=-2.11;dist=6}
if(i==41){y=1;dist=9}
if(i==53)dist=18
let pan=sin(i*2.7)*dist*.16*(1-2*q)
cam.position.set(pan,low?-2.31:close?1.65:1.28,z+dist*(1-.123*q))
cam.lookAt(0,y,z);cam.rotateZ(.044*sin(i*7+q)+.12*(i==52?B(.69):0))
dome.position.copy(cam.position);lens.value=dist*(1-.123*q)
r.setRenderTarget(target);r.render(s,cam);r.setRenderTarget(null);r.render(screen,ortho)
return r.domElement.toDataURL('image/jpeg',.94)}
