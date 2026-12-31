from pathlib import Path
s=Path('../last-heart/cinema3/film.js').read_text()
def segment(start,end):return s[s.index(start):s.index(end,s.index(start))]
x=s[:s.index('s.background')]+segment('function actor','let mia=actor')+segment('function paint','for(let a of [mia')
x=x.replace('864,1536','810,1440').replace('0xff5400','0x143680').replace('0xff7000','0x0d3263').replace('0xff9600','0x6cffff').replace('0x381627','0x532028').replace("shirt='#'+rigs[name].Torso[6]","shirt=leo?0x156cd7:mom?0x41745f:0xef471d")
x=x.replace("else shape(g,x,y,z,w,h,d,'#'+c,.16)","else shape(g,x,y,z,w,h,d,shirt,.16)")
x+=Path('set.js').read_text()+'\nwindow.frame=t=>{const cuts=times;'+segment('let i=cuts.findLastIndex','function scene')+segment('function play','function breakfast')+Path('action.js').read_text()
Path('film.js').write_text(x.replace('a==dad','a==kit'))

