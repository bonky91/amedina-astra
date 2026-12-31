const fs=require('fs'),assert=require('node:assert')
class Element{
 constructor(){this.children=[]}
 add(x){this.children.push(x)}
 append(...x){this.children.push(...x)}
 replaceChildren(){this.children=[]}
}
let db={}
global.document={createElement:()=>new Element(),getElementById:s=>db[s]??=new Element()}
global.Option=class{}
eval(fs.readFileSync('finalart/audit-test.js','utf8')+`
assert.equal(data.length,70);assert.equal(get('dots').children.length,70)
for(let n=0;n<70;n++){
 select(n)
 assert.equal(get('checks').children.length,5)
 assert(!complete(rows[n]))
 for(let m=0;m<data[n].pics.length;m++){get('view').onchange({target:{value:m}});assert(get('pic').src.startsWith('data:image/jpeg;base64,/9j/'))}
 for(let label of get('checks').children){let box=label.children[0];box.checked=true;box.onchange()}
 assert(!complete(rows[n]));get('log').oninput({target:{value:'TEST'}})
 assert(complete(rows[n]))
}
assert(get('status').textContent.startsWith('70 / 70'))
select(1);get('checks').children[0].children[0].checked=false;get('checks').children[0].children[0].onchange()
assert(get('status').textContent.startsWith('69 / 70'))
console.log('70 missions, 217 views, acceptance logic OK')
`)
