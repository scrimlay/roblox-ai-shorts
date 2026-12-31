# proof.sh dir beats... : 4 frames per beat, sheet to dir.jpg
d=$1;shift
q=$(python -c "import json,sys;C=json.load(open('cuts.json'));print(','.join(str(round(C[b]+(C[b+1]-C[b])*f,3)) for b in map(int,sys.argv[1:]) for f in(.08,.36,.64,.93)))" "$@")
W=360 node run.cjs $d "$q" 2>&1 | grep -iv angle
