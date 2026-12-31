const fs=require('fs'),{execFileSync:exec}=require('child_process')
const batch=require('./atlas.json')
for(let i=0;i<7;i++){
 const sheet='finalart/sheet'+i+'.png'
 if(!fs.existsSync(sheet))continue
 const [w,h]=String(exec('identify',['-format','%w %h',sheet])).split(' ').map(Number)
 const cx=Math.round(w*.5),cy=Math.round(h*([.5,.5,.5,.5,.5,.5,.484][i]))
 const inset=15
 for(let k=0;k<4;k++){
  const n=batch[i][k],file='finalart/Amedina/assets/'+String(n+9).padStart(3,'0')+'.webp'
  const x=k%2?cx+inset:1,y=k>=2?cy+inset:1
  const dx=(k%2?w-1:cx-inset)-x,dy=(k>=2?h-1:cy-inset)-y
  exec('convert',[sheet,'-crop',dx+'x'+dy+'+'+x+'+'+y,'+repage','-quality','94',file])
 }
 console.log(i,w,h)
}
