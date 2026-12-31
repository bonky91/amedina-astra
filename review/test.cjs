const assert=require('node:assert')
const main={children:[],replaceChildren(){this.children=[]},append(a){this.children.push(a)}}
const ids={ch:{value:-1,add(){}},st:{value:-1,add(){}},mode:{value:3},count:{},reset:{}}
const document={getElementById:id=>ids[id],querySelector:()=>main,createElement:()=>({querySelector(){return this}})},Option=function(){}
global.document=document;global.Option=Option
require('./script.js')
assert.equal(main.children.length,70)
for(let m of [3,4,5]){ids.mode.value=m;ids.mode.onchange();for(let x of main.children)assert(x.src.startsWith('data:image/jpeg;base64,/9j/'))}
for(let r of [0,1,2]){ids.st.value=r;ids.st.onchange();assert.equal(main.children.length,[23,25,22][r])}
ids.reset.onclick();for(let i=0;i<7;i++){ids.ch.value=i;ids.ch.onchange();assert.equal(main.children.length,10)}
console.log('OK')
