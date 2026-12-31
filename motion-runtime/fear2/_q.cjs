const fs=require('fs'),pp=require('../last-heart/part2/node_modules/puppeteer-core'),http=require('http'),path=require('path')
const server=http.createServer((req,res)=>{
if(req.url=='/'){res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>');return}
let f=path.basename(req.url);if(f==='film.js'){res.setHeader('Content-Type','text/javascript');return res.end((process.env.FILES||'start people base town gsets parts wsets monsters shots').split(' ').flatMap((x,i,files)=>x==='shots'&&!files.includes('monsters')?['monsters','shots']:[x]).map(x=>fs.readFileSync(x+'.js','utf8')).join('\n')+"\n\nwindow.poses=()=>{\n const v=[],add=a=>v.push(...a.elements)\n add(cam.matrixWorld);add(cam.projectionMatrix)\n s.traverseVisible(o=>{\n  if(o.isLight&&o.intensity===0)return\n  if(o.isMesh||o.isSprite||o.isLight){\n   add(o.matrixWorld)\n   if(o.isLight)v.push(o.intensity,o.color.getHex())\n   if(o.isInstancedMesh)v.push(...o.instanceMatrix.array)\n   if(o.material?.color)v.push(o.material.opacity,o.material.color.getHex())\n  }\n })\n if(sea.visible)v.push(...seaG.attributes.position.array)\n let h=17\n for(const a of v)h=Math.imul(31,h)+Math.round(a*1e6)|0\n return [v.length,h].join('/')\n}\n")}if(f.startsWith('three.'))f='../node_modules/three/build/'+f;if(f=='RoundedBoxGeometry.js')f='../node_modules/three/examples/jsm/geometries/'+f
res.setHeader("Content-Type","text/javascript");res.end(fs.existsSync(f)?fs.readFileSync(f):'')
}).listen(0,'127.0.0.1',async()=>{
let b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11']})
try{let page=await b.newPage();page.on('pageerror',e=>{console.log(e);b.close().finally(()=>process.exit(1))});page.on('console',x=>console.log(x.text().slice(0,500)))
await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction('window.frame',{timeout:30000})
await (async function check(page,fs){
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
})(page,fs)}finally{await b.close();server.close()}
})
