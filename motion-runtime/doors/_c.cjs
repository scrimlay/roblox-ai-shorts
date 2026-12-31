const fs=require('fs'),pp=require('../last-heart/part2/node_modules/puppeteer-core'),http=require('http'),path=require('path')
const server=http.createServer((req,res)=>{
if(req.url=='/'){res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>');return}
let f=path.basename(req.url);if(f==='film.js'){res.setHeader('Content-Type','text/javascript');return res.end((process.env.FILES||'start people base town sets shots').split(' ').map(x=>fs.readFileSync(x+'.js','utf8')).join('\n'))}if(f.startsWith('three.'))f='../node_modules/three/build/'+f;if(f=='RoundedBoxGeometry.js')f='../node_modules/three/examples/jsm/geometries/'+f
res.setHeader("Content-Type","text/javascript");res.end(fs.existsSync(f)?fs.readFileSync(f):'')
}).listen(0,'127.0.0.1',async()=>{
let b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11']})
try{let page=await b.newPage();page.on('pageerror',e=>{console.log(e);b.close().finally(()=>process.exit(1))});page.on('console',x=>console.log(x.text().slice(0,500)))
await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction('window.frame',{timeout:30000})
let c=require('./cuts.json'),R={};for(let f=0;f<4023;f+=1){let b=c.findLastIndex(x=>x<=f/30);let r;try{r=await page.evaluate(t=>window.clips(t),f/30)}catch(e){console.log(b,e.message.slice(0,200));continue}for(let k in r){let q=(R[b]??={})[k]??=[0,0,0];q[0]++;if(r[k]>q[1]){q[1]=r[k];q[2]=+((f/30-c[b])/(c[b+1]-c[b])).toFixed(2)}}}
fs.writeFileSync('clips.json',JSON.stringify(R));for(let b in R)console.log(b,Object.entries(R[b]).sort((x,y)=>y[1][1]-x[1][1]).map(([k,v])=>k+' '+v[1]+'@'+v[2]+'x'+v[0]).join(' | '))}finally{await b.close();server.close()}
})
