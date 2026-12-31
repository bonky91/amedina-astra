set -e
node finalart/cut.cjs
python3 finalart/merge.py
cd finalart/Amedina
node --check game.js
python3 build.py
node tests/board.cjs >../board.log
node tests/campaign.cjs >../campaign.log
