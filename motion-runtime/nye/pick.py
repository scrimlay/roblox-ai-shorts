import sys,json
c=[round(x*30) for x in json.load(open('cuts.json'))]
f=[]
for k in map(int,sys.argv[1:]):f+=[int(c[k]+(c[k+1]-1-c[k])*i/8) for i in range(9)]
print(','.join(repr(x/30) for x in f))
