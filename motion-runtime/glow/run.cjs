// render frames: node run.cjs <projdir> <outdir> <t1,t2,..|start end step>  env W, FILES
const fs=require('fs'),pp=require('puppeteer-core'),http=require('http'),path=require('path')
const [proj,out,a,end,step]=process.argv.slice(2);process.chdir(proj)
const srv=http.createServer((q,res)=>{if(q.url=='/')return res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>{"imports":{"three":"/three.module.js"}}</script><script type=module src="/film.js"></script>')
let f=path.basename(q.url);res.setHeader('Content-Type',f.endsWith('json')?'application/json':'text/javascript');if(f=='film.js')return res.end((process.env.FILES||'start people base town shots').split(' ').map(x=>fs.readFileSync(x+'.js','utf8')).join('\n'));res.end(fs.existsSync(f)?fs.readFileSync(f):'')}).listen(0,'127.0.0.1',async()=>{
const b=await pp.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,protocolTimeout:600000,args:['--no-sandbox','--ignore-gpu-blocklist','--enable-unsafe-swiftshader',...(process.env.GLA||'--use-angle=swiftshader').split(' ')]})
let p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message,e.stack?.split('\n')[1]);b.close().finally(()=>process.exit(1))});p.on('console',x=>console.log(x.text().slice(0,300)))
let t0=Date.now();await p.goto('http://127.0.0.1:'+srv.address().port);await p.waitForFunction('window.frame',{timeout:200000});console.log('load',(Date.now()-t0)/1e3)
fs.mkdirSync(out,{recursive:true});let L=a.includes(',')?a.split(',').filter(Boolean).map(x=>Math.round(+x*30)):[];if(!L.length)for(let k=+a;k<+end;k+=+(step||1))L.push(k)
let t1=Date.now();for(let [n,i] of L.entries()){let f=out+'/'+String(i).padStart(5,'0')+'.jpg';if(process.env.SKIP&&fs.existsSync(f))continue;try{let j=await p.evaluate(t=>frame(t),i/30+1e-4);fs.writeFileSync(f+'.t',Buffer.from(j.split(',')[1],'base64'));fs.renameSync(f+'.t',f)}catch(e){console.log('frame',i,e.message.split('\n').slice(0,2).join(' '))}
if(n%200==0)console.log(n,i,((Date.now()-t1)/1e3).toFixed(1))}
console.log('done',L.length,((Date.now()-t1)/1e3).toFixed(1));await b.close();srv.close()})
