const fs=require('fs'),pp=require('../last-heart/part2/node_modules/puppeteer-core'),http=require('http'),path=require('path')
const server=http.createServer((req,res)=>{
if(req.url=='/'){res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>');return}
let f=path.basename(req.url);if(f==='film.js'){res.setHeader('Content-Type','text/javascript');return res.end((process.env.FILES||'start people base town sets shots').split(' ').map(x=>fs.readFileSync(x+'.js','utf8')).join('\n'))}if(f.startsWith('three.'))f='../node_modules/three/build/'+f;if(f=='RoundedBoxGeometry.js')f='../node_modules/three/examples/jsm/geometries/'+f
res.setHeader("Content-Type","text/javascript");res.end(fs.existsSync(f)?fs.readFileSync(f):'')
}).listen(0,'127.0.0.1',async()=>{
let b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11']})
try{let page=await b.newPage();page.on('pageerror',e=>{console.log(e);b.close().finally(()=>process.exit(1))});page.on('console',x=>console.log(x.text().slice(0,500)))
await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction('window.frame',{timeout:30000})
let [dir='proof',which='',end]=process.argv.slice(2),cuts=require('./cuts.json')
fs.mkdirSync(dir,{recursive:true});let seq=which.includes(',')?which.split(',').map(x=>Math.round(+x*30)):which===''?cuts.slice(0,-1).flatMap((x,i)=>[.15,.6,.9].map(f=>Math.round(30*(x+f*(cuts[i+1]-x))))):Array.from({length:+end-(+which)},(_,k)=>+which+k)
if(which==='fix')seq=cuts.slice(0,-1).flatMap((a,j)=>[8,11,12,13,16,21,28,32,34,44,54,58,60,61].includes(j)?Array.from({length:Math.ceil(cuts[j+1]*30)-Math.ceil(a*30)},(_,k)=>Math.ceil(a*30)+k):[])
let start=Date.now()
for(let [n,i] of seq.entries()){
 let j=await page.evaluate(t=>frame(t),i/30)
 fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(j.split(',')[1],'base64'))
 if(n===0||n%300===299||n==seq.length-1)console.log(n+1,i,((Date.now()-start)*.001).toFixed(1))
}
}finally{await b.close();server.close()}
})
