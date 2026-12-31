import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const input=path.resolve(process.argv[2]||'../demo/kokoro-narration/narrated-plan.json');
const data=JSON.parse(fs.readFileSync(input,'utf8').replace(/^\uFEFF/,''));
fs.mkdirSync('public/voices',{recursive:true});
let start=0;
const beats=data.beats.map((b,i)=>{
 const source=path.resolve(path.dirname(input),b.audio);
 const name=`voices/beat-${i}.wav`;
 fs.copyFileSync(source,path.join('public',name));
 const seconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nokey=1:noprint_wrappers=1',source],{encoding:'utf8'}).trim());
 if(!(seconds>0&&seconds<15))throw new Error('Invalid beat duration');
 const frames=Math.ceil((seconds+.12)*30);
 const result={...b,audio:name,frames,start};start+=frames;return result;
});
fs.writeFileSync('src/plan.json',JSON.stringify({...data,beats,totalFrames:start},null,2));
console.log('Prepared',beats.length,'beats;',start,'frames');
