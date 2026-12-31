const fs=require('fs'),acorn=require('acorn'),scope=require('eslint-scope'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const files=read('run.cjs').match(/process.env.FILES\|\|'([^']+)'/)[1].split(' ')
const film=files.map(n=>read(n+'.js')).join('\n')
const ast=acorn.parse(film,{sourceType:'module',ecmaVersion:'latest',ranges:true,locations:true})
const graph=scope.analyze(ast,{ecmaVersion:2022,sourceType:'module',ignoreEval:true})
const globals=new Set('document window Path2D fetch console Math Array Object String Number JSON Set Map Uint16Array Float32Array Infinity undefined'.split(' '))
const missing=graph.globalScope.through.filter(r=>!globals.has(r.identifier.name)).map(r=>r.identifier.name+'@'+r.identifier.loc.start.line)
assert.deepEqual(missing,[])
assert.deepEqual(graph.scopes[1].variables.filter(v=>v.defs.length>1).map(v=>v.name),[])
console.log(files.join(' '),'module parsed, no duplicate top-level or unresolved names')

// Exercise real Three.js transforms and skinning without drawing or starting a browser.
const T={...require('three'),WebGLRenderer:class {shadowMap={};setSize(){}getContext(){return {disable(){},getParameter(){return 'No GPU. Numerical check only.'},getExtension(){return {}}}}},
 PMREMGenerator:class {fromScene(){return {texture:null}}}}
const {RoundedBoxGeometry}=require('three/addons/geometries/RoundedBoxGeometry.js')
const canvas=new Proxy({getImageData:()=>({data:[]})},{get:(o,k)=>o[k]||(()=>canvas)})
const document={createElement:()=>({getContext:()=>canvas})}
const AsyncFunction=(async()=>{}).constructor
const run=new AsyncFunction('T','RoundedBoxGeometry','window','document','Path2D','fetch','assert','diagnostics',film.replace(/^import .*$/gm,'')+`
assert.equal(S.length,times.length-1)
assert.equal(cabin.locks.length,9)
let frameCount=Math.round(times.at(-1)*30),seen=new Set(),worst=0,bands=new Map(),bad=[],reachErr={}
let rawReach=reach
reach=function(p,n,target,...args){
 let actual=rawReach(p,n,target,...args)
 reachErr[i]=max(reachErr[i]||0,target.distanceTo(actual))
 return actual
}
for(let f=0;f<frameCount;f++){
 pre(f/30);seen.add(i)
 cam.updateMatrixWorld()
 assert(cam.projectionMatrix.elements.every(Number.isFinite)&&cam.matrixWorld.elements.every(Number.isFinite))
 for(let p of cast)if(p.g.visible){
  assert(![13,14].includes(p.id))
  p.g.updateMatrixWorld(true)
  for(let obj of [p.head,...p.hand,...p.ankle])assert(obj.matrixWorld.elements.every(Number.isFinite))
  let h=headPos(p).project(cam),y=.5-.5*h.y
  if(y>.65&&y<.77&&abs(h.x)<1)bands.set(i,1+(bands.get(i)||0))
 }
 if(i===40&&u>.4){
  let a=grip(cast[KID],0),b=grip(cast[POPPA],1)
  worst=max(worst,abs(a.y-b.y-1.04))
 }
 if(diagnostics&&[0,1,3,5,6,8,10,16,20,26,28,32,38,39,40].includes(i)&&f%24===0){
  let xyz=v=>v.toArray().map(n=>n.toFixed(2)).join(',')
  console.log(i,u.toFixed(2),cast.filter(p=>p.g.visible).map(p=>p.id+' head '+xyz(headPos(p).project(cam))+' hands '+p.hand.map(o=>xyz(world(o))).join(' / ')).join(' | '))
 }
}
assert.equal(seen.size,S.length)
console.log(frameCount,'frames',seen.size,'beats, finite camera and active joint matrices')
console.log('Head centres in caption region (frames)',Object.fromEntries(bands))
console.log('Maximum IK target error by beat',Object.fromEntries(Object.entries(reachErr).map(([k,v])=>[k,+v.toFixed(3)])))
console.log('Lift vertical contact deviation',worst)
assert(worst<.001)
`)
run(T,RoundedBoxGeometry,{},document,class {},async f=>({json:()=>JSON.parse(read(f.slice(1)))}),assert,process.argv.includes('--detail')).catch(e=>{console.error(e);process.exitCode=1})

