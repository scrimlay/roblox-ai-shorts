import { KokoroTTS } from "kokoro-js"
const t=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"cpu"})
for(const v of ['af_heart','af_bella'])await(await t.generate("In my town, you could sell the color of your eyes.",{voice:v})).save(`lost/_${v}.wav`)
