from pathlib import Path as P
x=P('../off-town/mix.py').read_text().split('fx(0,')[0].replace('cuts[-1]+=1','cuts[-1]=150').replace('y=np.pad(np.concatenate(a),(0,s))','y=np.pad(np.concatenate(a),(0,s*3))[:150*s]')
exec(x)
for i in [3,10,15,19,22,23,30,31,43,44,51,52,54]:
 fx(cue(i,.1),.39,1470,0,.11,True)
for i in [16,20,41,45,52,53]:
 for n in [1,2.6,4.13]:fx(cue(i,.56),.65,700*n,693*n,.04/n)
for i in [30,45,52]:fx(cue(i,.56),.28,125,39,.15)
for i in [45,53]:
 for k in range(15):fx(cue(i,.55)+k*.037,.08,4800,0,.13,True)
music=read('D:/Shorts/_Assets/Music/In this town roblox background music.mp3',1)[:len(y)]
levels=np.interp(np.arange(len(y))/s,[0,.25,cuts[28],cuts[30],cuts[31],cuts[52],cuts[53],cuts[58],cuts[59],cuts[61],149,150],[0,.029,.025,.004,.026,.013,.033,.022,.005,.03,.029,0])
y+=music*levels/np.std(music)
w=wave.open('mix.wav','wb');w.setparams((1,2,s,0,'NONE',''));w.writeframes((np.tanh(y*1.4)*32767).astype('<i2').tobytes());w.close()
