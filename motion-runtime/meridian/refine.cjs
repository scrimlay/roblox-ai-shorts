const fs=require('fs'),pp=require('../last-heart/part2/node_modules/puppeteer-core'),http=require('http'),path=require('path')
const server=http.createServer((req,res)=>{
if(req.url=='/'){res.end('<script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>');return}
let f=path.basename(req.url);if(f.startsWith('three.'))f='../node_modules/three/build/'+f;if(f=='RoundedBoxGeometry.js')f='../node_modules/three/examples/jsm/geometries/'+f
res.setHeader("Content-Type","text/javascript");res.end(fs.existsSync(f)?fs.readFileSync(f):'')
}).listen(0,'127.0.0.1',async()=>{
let b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11']})
try{let page=await b.newPage();page.on('pageerror',e=>console.log(e));page.on('console',x=>console.log(x.text().slice(0,130)))
await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction('window.frame',{timeout:6000})
let all=process.argv[2],dir=all?'frames':'test';fs.mkdirSync(dir,{recursive:true})
for(let i of all?Array.from({length:Math.ceil(require("./cuts.json").at(-1)*24)},(_,k)=>k).filter(k=>[3,11,13,17,20,32,35,36,39,40,41,42,49,56,62,63,64].includes(require("./cuts.json").findLastIndex(t=>t<=k/24))):require("./cuts.json").slice(0,-1).map((x,i)=>Math.floor((x*.46+.54*require("./cuts.json")[i+1])*24))){
let j=await page.evaluate(t=>frame(t),i/24);fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(j.split(',')[1],'base64'));if(i%240==0)console.log(i,new Date())}
}finally{await b.close();server.close()}
})






