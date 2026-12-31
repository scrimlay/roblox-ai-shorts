from faster_whisper import WhisperModel
import json
m=WhisperModel('base',device='cpu',compute_type='int8',local_files_only=True)
segs,_=m.transcribe('mix.wav',language='en',word_timestamps=True)
w=[[x.word.strip(),x.start,x.end] for a in segs for x in a.words]
json.dump(w,open('words.json','w'))

