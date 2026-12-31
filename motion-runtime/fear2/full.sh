mkdir -p finalframes
for k in 0 1 2;do a=$((k*1158));b=$((a+1158));[ $b -gt 3472 ]&&b=3472;W=1080 node run.cjs finalframes $a $b >_f$k.log 2>&1 & done;wait;tail -qn1 _f?.log;ls finalframes/*.jpg|wc -l
