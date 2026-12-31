import { KokoroTTS } from "kokoro-js";
import fs from "node:fs";
import path from "node:path";
const [planArg, folderArg, voice="af_heart"] = process.argv.slice(2);
if (!planArg || !folderArg) throw new Error("Usage: node narrate.mjs PLAN OUTPUT_DIRECTORY [voice]");
const input = path.resolve(planArg), dest = path.resolve(folderArg);
if(fs.existsSync(dest) && fs.readdirSync(dest).length) throw new Error("Output exists");
fs.mkdirSync(dest,{recursive:true});
const plan = JSON.parse(fs.readFileSync(input,"utf8").replace(/^\uFEFF/,""));
const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"});
for(let i=0;i<plan.beats.length;i++){
  const b=plan.beats[i], name=`voice-${String(i+1).padStart(2,"0")}.wav`;
  const audio=await tts.generate(b.narration,{voice:b.cast,speed:b.speed});
  await audio.save(path.join(dest,name));
  if(b.image) b.image=path.resolve(path.dirname(input),b.image);
  b.audio=name;
  console.log("Narrated beat",i+1);
}
fs.writeFileSync(path.join(dest,"narrated-plan.json"),JSON.stringify(plan,null,2));
console.log("Kokoro narration complete:",dest);

