set -e
for i in 0 10 20 30 40 50 60; do node phase1/render.cjs phase1/Amedina $(seq $i $((i+9))); done
for k in 0 1; do montage $(printf 'phase1/map%s-'$k'.jpg ' $(seq 0 69)) -tile 10x7 -geometry 112x140+2+2 -background '#101c2a' phase1/check$k.jpg; done
