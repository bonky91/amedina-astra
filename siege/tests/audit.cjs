const fs=require('node:fs'),assert=require('node:assert/strict')
const el=()=>({children:[],append(a){this.children.push(a)},replaceChildren(...a){this.children=a},add(a){this.children.push(a)},pause(){}})
let els={}, document={createElement:el,getElementById:id=>els[id]??=el()},Option=function(t,k){this.value=k}
eval(fs.readFileSync('Amedina-Abnahme-0.18.4.html','utf8').split('<script>')[1].split('</script>')[0]+`
for(let j=0;j<70;j++){
 k=-1;select(j);assert(!get('film').hidden&&get('film').src.startsWith('data:video/mp4;base64,'))
 assert(!complete(rows[j]))
 for(let m=0;m<data[j].pics.length;m++){k=m;picture();assert(get('film').hidden&&!get('pic').hidden&&get('pic').src.startsWith('data:image/jpeg;base64,'))}
}
console.log('OK 70 missions')
`)
