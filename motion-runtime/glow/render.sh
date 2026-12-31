cd /home/claude/v; export W=1080 SKIP=1 FILES='start people base town sets shots'
for try in 1 2 3; do node run.cjs glow frames 0 4022 2 > r0.log 2>&1 & node run.cjs glow frames 1 4022 2 > r1.log 2>&1; wait; [ $(ls glow/frames/*.jpg | wc -l) -ge 4022 ] && break; done
