from pathlib import Path
p=Path('tests/crowd.cjs')
s=Path('tests/phases.cjs').read_text().split(' cheat(1);cheat(3)')[0]
s=s.replace('for(const i of ids){','''let rows=[]
const original=paintLife
paintLife=()=>{rows=original();return rows}
function countPairs(list){
 let total=0
 for(let a=0;a<list.length;a++)for(let b=0;b<a;b++){
  const u=list[a],v=list[b]
  if(Math.abs(u.x-v.x)<(u.w+v.w)/2&&Math.abs(u.y-v.y)<5)total++
 }
 return total
}
for(const i of ids){''')
s+="""
 cheat(1);cheat(3)
 if(!g.active)throw Error('Wave '+i)
 let highest=-1,before=0,after=0,n=0,seen=0,at=0,total=0
 for(let j=0;j<320&&g.active&&!g.end;j++){
   step(.05);advanceScene(.05)
   if(j%20!==19||!g.mon.length)continue
   draw()
   let a=countPairs(lifeRows.map(v=>({x:v.x,y:v.top,w:v.width}))),b=countPairs(rows)
   before+=a;after+=b;total+=rows.length;n++
   let score=g.mon.length+2*a
   if(score>highest){snap(9);highest=score;seen=g.mon.length;at=g.clock}
 }
 if(!n)throw Error('empty '+i)
 fs.writeFileSync(dest+'/'+i+'-crowd.json',JSON.stringify({i,n,before,after,seen,total,at}))
 leaveDev()
 if(JSON.stringify(save)!==oldSave)throw Error('save')
 console.log(i,n,before,after,seen)
}
`)
})()
"""
p.write_text(s)
