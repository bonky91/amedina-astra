function ornament(p){
const u=p.u,x=p.x,y=p.y-3,c=colors[u.k],f=Math.sin(g.t*5+x)*2
switch(u.k){
case 1:for(let s of [-1,1]){rect(x+s*9-2,y-13+f,5,6,c);rect(x+s*12-1,y-16+f,4,4,c)}break
case 2:circle(x,y-9,8,'#ffe085',2);for(let j=-1;j<2;j++)rect(x+j*7-1,y-18+Math.abs(j),3,3,c);break
case 3:for(let j=0;j<3;j++)circle(x-14+j*12,y+7+Math.sin(g.t*3+j)*3,3,'#9bfcff',1.5);break
case 4:line({x:x-10,y:y-12},{x:x+2,y:y-17},c,3);line({x:x+2,y:y-17},{x:x-2,y:y-11},'#eee',2);break
case 5:for(let s of [-1,1])for(let j=0;j<3;j++)rect(x+s*(13+j*2)-2,y-2-j*3+f,5,4,c);break
case 6:circle(x,y-14+f,5,'#fff291',2);rect(x-9,y-14+f,18,1,'#ffec90');break
}}
