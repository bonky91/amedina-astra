const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
(async()=>{let start=Number(process.argv[2]),n=Number(process.argv[3]),w=160,h=200,cols=5,b=createCanvas(cols*w,Math.ceil(n/cols)*h),c=b.getContext('2d')
for(let j=0;j<n;j++){let i=start+j,file='frames/'+i+'-'+(i%10===9?3:1)+'.jpg';if(fs.existsSync(file))c.drawImage(await loadImage(file),j%cols*w,Math.floor(j/cols)*h,w,h)}
fs.writeFileSync('sheet.jpg',b.toBuffer('image/jpeg',91))})()
