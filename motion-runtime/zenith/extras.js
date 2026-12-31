const ensemble=crowdList.map((g,k)=>{
 let rig=g.rig,row=k>10?1:0,slot=k%11-5,dir=slot<0?1:-1
 let x=slot*4.27+row*1.93,z=-6.46-row*4.07-.75*cos(k*5)
 let seed=(.3349+k*.61803)%1
 let prop=group(g)
 if([1,4,7,10,14,18].includes(k)){
  let stem=cyl(prop,0,1.31,0,.018,2.62,0x45405b)
  let balloon=ball(prop,0,3.36,0,1.31,1.64,1.31,[0xff474a,0xffb529,0x37c5cd][k%3]);balloon.castShadow=true
 }
 return {rig,g,k,dir,x,z,seed,prop}
})
let maxGap={},samples={}
function checkGrip(name,got,goal){
 let e=got.distanceTo(goal)
 maxGap[name]=Math.max(maxGap[name]||0,e);samples[name]=(samples[name]||0)+1
}
