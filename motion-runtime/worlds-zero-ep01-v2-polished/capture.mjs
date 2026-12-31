import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir);
const qa=path.join(dir,'qa');fs.mkdirSync(qa,{recursive:true});
const mode=process.argv[2]||'preview', width=Number(process.argv[3]||720), height=Math.round(width*16/9), fps=Number(process.argv[4]||24);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/,'');
 const f=path.resolve(root,rel);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','mjs':'text/javascript','json':'application/json'})[path.extname(f).slice(1)]||'application/octet-stream');fs.createReadStream(f).pipe(res)
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'zero-render-'));
const chrome=spawn(process.env.CHROME_PATH|| (process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':'chromium'),['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-timer-throttling','--disable-renderer-backgrounding','--remote-debugging-port=0','--user-data-dir='+temp,'--window-size='+width+','+height,'about:blank'],{stdio:'ignore',windowsHide:true});
let ws, ff;
try{
 let portFile=path.join(temp,'DevToolsActivePort');
 for(let i=0;i<100&&!fs.existsSync(portFile);i++)await sleep(200);
 if(!fs.existsSync(portFile))throw Error('Chrome did not start');
 const port=fs.readFileSync(portFile,'utf8').split(/\r?\n/)[0];
 let targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})});
 let id=0,pending=new Map(),errors=[];
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const cb=pending.get(m.id);if(cb){pending.delete(m.id);m.error?cb.reject(Error(JSON.stringify(m.error))):cb.resolve(m.result)}}else if(m.method==='Runtime.exceptionThrown'){errors.push(JSON.stringify(m.params.exceptionDetails));console.error('JS',errors.at(-1).slice(0,1200))}});
 const cd=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 async function ev(expression){const v=await cd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(v.exceptionDetails)throw Error(JSON.stringify(v.exceptionDetails));return v.result.value}
 await cd('Runtime.enable');await cd('Page.enable');await cd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
 await cd('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'+path.basename(dir)+'/index.html?w='+width});
 for(let i=0;i<100;i++){if(await ev('!!window.ready'))break;if(errors.length)throw Error(errors.at(-1));await sleep(200);}
 if(!await ev('!!window.ready'))throw Error('World never became ready');
 console.log('Renderer',JSON.stringify(await ev('window.studioStatus()')));
 const names=await ev('window.getShotNames()');
 async function frame(shot,t,u){const b=await ev(`window.renderShot(${shot},${t},${u});window.capture()`);return Buffer.from(b,'base64')}
 for(let i=0;i<names.length;i++){const b=await frame(i,1.1,.57);fs.writeFileSync(path.join(qa,'shot-'+String(i).padStart(2,'0')+'.jpg'),b);console.log('Preview',i,names[i],b.length)}
 if(mode==='preview')process.exitCode=0;
 else {
 const audioDir=path.join(dir,'narration');
 const files=fs.readdirSync(audioDir).filter(x=>/^voice-\d+\.wav$/i.test(x)).sort();
 if(files.length!==9)throw Error('Expected 9 beat wav files, got '+JSON.stringify(fs.readdirSync(audioDir)));
 let timeline=[],start=0;
 for(let i=0;i<files.length;i++){const f=path.join(audioDir,files[i]);const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f],{encoding:'utf8'}));const frames=Math.ceil((duration+.13)*fps);timeline.push({beat:i,source:files[i],duration,frames,startFrame:start,seconds:frames/fps}); start+=frames;}
 fs.writeFileSync(path.join(dir,'timeline.json'),JSON.stringify({fps,width,height,frames:start,duration:start/fps,timeline},null,2));
 ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-threads','4','-movflags','+faststart','-y',path.join(dir,'raw.mp4')],{stdio:['pipe','ignore','inherit'],windowsHide:true});
 const done=once(ff,'exit'); let count=0,started=Date.now();
 for(const b of timeline){console.log('Rendering beat',b.beat+1,b.frames,'frames');for(let j=0;j<b.frames;j++){let u=j/Math.max(1,b.frames-1),shot=b.beat;
 if(b.beat===6){shot=u<.55?6:7;u=u<.55?u/.55:(u-.55)/.45;}else if(b.beat>=7)shot=b.beat+1;
 const data=await frame(shot,j/fps,u);
 if(!ff.stdin.write(data))await once(ff.stdin,'drain');
 if(++count%100===0)console.log('Frames',count,'/',start,'elapsed',Math.round((Date.now()-started)/1000)+'s');}}
 ff.stdin.end();const [code]=await done;if(code!==0)throw Error('ffmpeg exit '+code);console.log('Rendered',count,'frames in',Math.round((Date.now()-started)/1000)+'s');
 }
}finally{if(ws)ws.close();chrome.kill();server.close();setTimeout(()=>{try{fs.rmSync(temp,{recursive:true,force:true})}catch{}},700).unref();}
