import json,sys
for name in sys.argv[1:]:
 a=json.load(open(name))
 print(name,len(a),{key:sum(d[key] for d in a) for key in ('frames','bars','overlaps','jumps','changes','shotFrames')})
 print([(d['i'],d['armed'],d['overlaps'],d['jumps'],d['maxJump']) for d in sorted(a,key=lambda d:-d['jumps'])[:6]])
