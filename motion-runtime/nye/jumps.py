import json,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def g(f):
 i=Image.open(f'finalframes/{f:04d}.jpg');i.draft('L',(135,240));return np.asarray(i.convert('L').resize((90,160)),float)
G=list(ThreadPoolExecutor(6).map(g,range(3730)))
C=json.load(open('cuts.json'));s=[round(x*30) for x in C]
d=np.array([0]+[np.abs(G[i]-G[i-1]).mean() for i in range(1,3730)])
for i in range(2,3728):
 if not any(abs(i-c)<=1 for c in s) and d[i]>6 and d[i]>2.2*max(d[i-1],d[i+1]):print('jump',i,sum(c<=i for c in s)-1,d[i-1:i+2].round(1))
print('checked',len(d))
