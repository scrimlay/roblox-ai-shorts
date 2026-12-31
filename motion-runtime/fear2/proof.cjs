// Load the production renderer, adding a proof-only fingerprint of the poses.
const fs=require('fs'),src=fs.readFileSync('run.cjs','utf8')
process.env.FILES ||= 'start people rig base town gsets parts wsets monsters shots'
const inspect=`
window.poses=()=>{
 const v=[],add=a=>v.push(...a.elements)
 add(cam.matrixWorld);add(cam.projectionMatrix)
 s.traverseVisible(o=>{
  if(o.isLight&&o.intensity===0)return
  if(o.isMesh||o.isSprite||o.isLight){
   add(o.matrixWorld)
   if(o.isSkinnedMesh)for(let bone of o.skeleton.bones)add(bone.matrixWorld)
   if(o.isLight)v.push(o.intensity,o.color.getHex())
   if(o.isInstancedMesh)v.push(...o.instanceMatrix.array)
   if(o.material?.color)v.push(o.material.opacity,o.material.color.getHex())
  }
 })
 if(sea.visible)v.push(...seaG.attributes.position.array)
 let h=17
 for(const a of v)h=Math.imul(31,h)+Math.round(a*1e6)|0
 return [v.length,h].join('/')
}
`
let a=src.slice(0,src.indexOf('let [dir')).replace(".join('\\n'))}",".join('\\n')+"+JSON.stringify("\n"+inspect)+")}")
let z=src.slice(src.indexOf('}finally'))
async function check(page,fs){
 const rev=!!process.env.COMPARE,L=JSON.parse(fs.readFileSync('_L.json'))
 const file='proof/poses.json',poses=rev?JSON.parse(fs.readFileSync(file)):{}
 const diffs=[],bad=[]
 if(rev)L.reverse()
 for(let [i,u,t] of L){
  const name='b'+i+'-'+Math.round(100*u)+'.jpg',path='proof/'+name
  const [jpeg,pose]=await page.evaluate(x=>[window.frame(x),window.poses()],t)
  const buf=Buffer.from(jpeg.split(',')[1],'base64')
  if(!rev){fs.writeFileSync(path,buf);poses[name]=pose;continue}
  if(poses[name]!==pose)bad.push(name)
  if(!buf.equals(fs.readFileSync(path))){
   fs.writeFileSync(path.replace('/b','/rev'),buf)
   diffs.push(name)
  }
 }
 if(!rev){fs.writeFileSync(file,JSON.stringify(poses));return}
 fs.writeFileSync('proof/compare.json',JSON.stringify({total:L.length,diffs,bad}))
 console.log(L.length,'reverse comparisons, pose changes',bad.length,'JPEG differences',diffs.length,bad.slice(0,10))
 if(bad.length)process.exitCode=1
}
fs.writeFileSync('_q.cjs',a+'await ('+check.toString()+')(page,fs)'+z)
require('./_q.cjs')
