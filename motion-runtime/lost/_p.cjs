const fs=require('fs'),pp=require('../last-heart/part2/node_modules/puppeteer-core'),http=require('http'),path=require('path')
const server=http.createServer((req,res)=>{
if(req.url=='/'){res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>');return}
let f=path.basename(req.url);if(f==='film.js'){res.setHeader('Content-Type','text/javascript');return res.end((process.env.FILES||'start people base town shots').split(' ').map(x=>fs.readFileSync(x+'.js','utf8')).join('\n'))}if(f.startsWith('three.'))f='../node_modules/three/build/'+f;if(f=='RoundedBoxGeometry.js')f='../node_modules/three/examples/jsm/geometries/'+f
res.setHeader("Content-Type","text/javascript");res.end(fs.existsSync(f)?fs.readFileSync(f):'')
}).listen(0,'127.0.0.1',async()=>{
let b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11']})
try{let page=await b.newPage();page.on('pageerror',e=>{console.log(e);b.close().finally(()=>process.exit(1))});page.on('console',x=>console.log(x.text().slice(0,500)))
await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction('window.frame',{timeout:30000})
fs.mkdirSync('probe',{recursive:true});let L=JSON.parse(fs.readFileSync('_p.json'));for(let [n,e] of L.entries()){let j=await page.evaluate(x=>window.ev(x),e);if(typeof j==='string'&&j.startsWith('data:'))fs.writeFileSync('probe/'+String(n).padStart(2,'0')+'.jpg',Buffer.from(j.split(',')[1],'base64'));else console.log(JSON.stringify(j))}}finally{await b.close();server.close()}
})
