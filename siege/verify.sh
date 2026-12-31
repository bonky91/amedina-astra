set -eu
mkdir -p frames
node tests/warnings.cjs
node tests/board.cjs >board.log
node tests/campaign.cjs >campaign.log
seq 0 69|xargs -n 4 -P 4 node tests/crowd.cjs frames >crowd.log
seq 0 69|xargs -n 4 -P 4 node tests/motion.cjs frames >render.log
node tests/phases.cjs frames 9 19 29 39 49 59 69 >phase.log
mkdir -p hard
MEISTER=1 node tests/phases.cjs hard 9 19 29 39 49 59 69 >hard.log
python3 audit.py
node tests/audit.cjs
