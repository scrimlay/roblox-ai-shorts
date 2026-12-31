# clip.sh NAME START END [every] : renders in 3 parallel parts, then a movie and a motion strip
N=$1;S=$2;E=$3;V=${4:-6};mkdir -p m_$N;L=$(( (E-S+2)/3 ))
for k in 0 1 2;do a=$((S+k*L));b=$((a+L));[ $b -gt $E ]&&b=$E;[ $b -gt $a ]&&W=${W:-540} node run.cjs m_$N $a $b >_c$k.log 2>&1 & done;wait
if grep -il "error" _c?.log; then tail -n 8 _c?.log; exit 1; fi
ffmpeg -v error -y -framerate 30 -start_number $S -i m_$N/%04d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p $N.mp4
ffmpeg -v error -y -i $N.mp4 -vf "select='not(mod(n,$V))',scale=170:-1,tile=9x$(( (E-S+V-1)/V/9+1 ))" -frames:v 1 $N.jpg
