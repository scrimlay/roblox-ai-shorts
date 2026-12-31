from pathlib import Path
import re
def edit(f,*pairs):
 p=Path(f);s=p.read_text('utf-8-sig')
 for a,b in pairs:s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('timeline.py',('pause={','pause={1:.38,4:.5,5:.72,10:.4,13:.66,15:.5,22:.42,24:.75,27:.46,34:.35,36:.62,39:.7,43:.42,51:.45,54:.34,55:.85,57:.88,58:.65,61:3.5}\n#'),("compute_type='int8',","compute_type='int8',local_files_only=True"),(',.12)',',.11)'))
edit('captions.py',('/mnt/user-data/uploads/ContentStudio/ShortFormStudio-v1/motion-runtime/','../'),('Archivo Black','Arial Black'),("=='r'","=='g'"),("hot={","hot={'twelve','eleven','penguins','fingers','door','doors','pea','chalk','gran',"))
edit('run.cjs',('base town shots','base town sets shots'),('cuts.slice(0,-1).map((x,i)=>Math.floor((x*.49+.51*cuts[i+1])*30))','cuts.slice(0,-1).flatMap((x,i)=>[.15,.6,.9].map(f=>Math.round(30*(x+f*(cuts[i+1]-x)))))'))

