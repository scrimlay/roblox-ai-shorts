// node voice-any.mjs FOLDER [beats]   voices come from FOLDER/voices.json
import {KokoroTTS} from "kokoro-js";import fs from "node:fs"
const [d,o]=process.argv.slice(2),only=o?.split(',').map(Number),beats=(await import(`./${d}/story.mjs`)).default,v=JSON.parse(fs.readFileSync(d+'/voices.json'))
fs.mkdirSync(d+'/voice',{recursive:true});const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"})
for(let [i,b] of beats.entries()){if(only&&!only.includes(i))continue;let a=await tts.generate(b.narration,{voice:v[b.who][0],speed:v[b.who][1]});await a.save(`${d}/voice/${String(i).padStart(2,'0')}.wav`)}
fs.writeFileSync(d+'/plan.json',JSON.stringify({beats},null,1))
