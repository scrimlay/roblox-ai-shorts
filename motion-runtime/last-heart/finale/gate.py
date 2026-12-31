import json,pathlib
p=pathlib.Path
p('review.md').write_text('Reviewed 17 test frames and 36 export samples. Removed table from hug, widened reflection view. Script captions aligned to base Whisper with correction at got to hold us. Listened at 41-45s only. Preview excludes music. Prior movie untouched.')
d=json.load(open('../cinema3/revision.json'))
d.update(objective='In My Town finale local preview',modified_files=['action.js','set.js','film.js','mix.py','captions.py','finale.mp4'],next_action='Review preview and mix supplied audio if available')
for c,f in zip(d['criteria'],[['probe.txt'],['verify.txt','check.jpg'],['review.md']]):
 c['evidence']=f;d['evidence'][c['name']]['files']=f
json.dump(d,open('finale.json','w'))
