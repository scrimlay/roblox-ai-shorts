import {KokoroTTS} from "kokoro-js";import fs from "node:fs";import beats from "./giant/story.mjs"
fs.mkdirSync('giant/voice',{recursive:true});const only=process.argv[2]?.split(',').map(Number)
const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"})
const v={n:['af_heart',1.03],d:['am_fenrir',.88]}
for(let [i,b] of beats.entries()){if(only&&!only.includes(i))continue;let a=await tts.generate(b.narration,{voice:v[b.who][0],speed:v[b.who][1]});await a.save(`giant/voice/${String(i).padStart(2,'0')}.wav`)}
fs.writeFileSync('giant/plan.json',JSON.stringify({beats},null,1))
