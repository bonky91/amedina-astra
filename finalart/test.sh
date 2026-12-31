set -e
cd finalart/Amedina
for i in 0 10 20 30 40 50 60; do node tests/scenes.cjs ../screens $(seq $i $((i+9))); done
