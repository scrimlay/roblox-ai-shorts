import { KokoroTTS } from "kokoro-js"
import fs from "node:fs"
import beats from "./story.mjs"
fs.mkdirSync('voice',{recursive:true})
const only=process.argv[2]?.split(',').map(Number)
const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"})
for(let [i,b] of beats.entries()){ if(only&&!only.includes(i))continue
 let a=await tts.generate(b.narration,{voice:b.who=='m'?'bf_emma':b.who=='g'?'bf_isabella':'af_heart',speed:b.who!='n'?.9:1.03})
 await a.save(`voice/${String(i).padStart(2,'0')}.wav`)}
fs.writeFileSync('plan.json',JSON.stringify({beats},null,1))

