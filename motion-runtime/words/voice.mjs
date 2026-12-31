import {KokoroTTS} from "kokoro-js"
import {env} from "@huggingface/transformers"
import fs from "node:fs"
import beats from "./story.mjs"
env.allowRemoteModels=false
const voices=JSON.parse(fs.readFileSync("voices.json"))
fs.mkdirSync('voice',{recursive:true})
if(beats.length!==41)throw Error('script length')
fs.writeFileSync('plan.json',JSON.stringify({beats},null,1))
const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"})
for (let [i,b] of beats.entries()){
 const [voice,speed]=voices[b.who]
 const a=await tts.generate(b.narration,{voice,speed:i===37?.69:i===24?.78:speed})
 await a.save('voice/'+String(i).padStart(2,'0')+'.wav')
 console.log(i,a.audio.length/a.sampling_rate)
}
