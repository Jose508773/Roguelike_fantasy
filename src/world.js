'use strict'

// Stable world coordinates keep landmarks in place when the player returns.
function terrain(left,top){
 const trees=[],season=Math.floor(t/60)%3
 for(let j=Math.floor(top/24);j<=Math.floor(top/24)+14;j++)
 for(let i=Math.floor(left/24);i<=Math.floor(left/24)+20;i++){
  const x=i*24,y=j*24,h=Math.abs(Math.floor(Math.sin(i*317+j*791+12)*1000009))
  
  const dark=Math.sin(i*.26)+Math.sin(j*.38)>.85
  const ground=season===1?(dark?['#352039','#362039','#38203a']:['#492636','#482536','#452535']):
   season===2?(dark?['#254061','#243e60','#243e61']:['#365677','#345376','#355575']):dark?['#192944','#1b2b43','#1d3047']:['#203c49','#233f4a','#223d48']
  rect(x,y,24,24,ground[h%3])
  for(let k=1;k<8;k++){
   const a=x+h*k%22,b=y+(h>>k)%22
   rect(a,b,2+h%3,1,season===1?'#693847':season===2?'#688cad':dark?'#2b5249':'#37634d')
   if(k===2){rect(a,b-2,1,3,'#64905b');rect(a+2,b-1,1,2,'#527e50')}
  }
  let onRoad=false
  for(let a=0;a<24;a+=4){
   const yy=y+a,center=24*Math.round(i/19)*19+9*Math.sin(yy*.018)
   const cross=24*Math.round(j/16)*16+40*Math.sin(x*.013)
   for(let b=0;b<24;b+=4){
    const edge=Math.min(Math.abs(yy-cross-13*Math.cos(x*.013)*b/24)-21,Math.abs(x+b-center)-12)
    if(edge<(h+a*7+b*13)%9-4){
     onRoad=true
     rect(x+b,yy,4,4,edge>-6?'#384052':['#484455','#4d4354','#504654'][(a+b+h)%3])
    }
   }
  }
  if(onRoad){
   if(h%3===0){rect(x+4,y+9,10,4,'#413b37');rect(x+4,y+8,10,3,'#70617a');rect(x+5,y+8,6,1,'#ad8f89')}
  }else if(h%10===0)trees.push([x+11,y+16,h])
  else if(h%13===0)sprite('shroom',x+9,y+14)
  else if(h%7===0)for(let a=0;a<3;a++){
   rect(x+5+a*5,y+8+a*a,1,5,'#709153');rect(x+4+a*5,y+7+a*a,3,2,h%2?'#f3ce75':'#bc9bcc')
  }
 }
 for(const [x,y,h] of trees){
  if(h%40===0)aura(x,y-22,28,'#45fff980')
  const tree=season===1?'ember':season===2?'frostpine':h%30===0?'lilac':'pine'
  sprite(h%40===0?'obelisk':tree,x,y+3)
 }
}
function pine(x,y,h,col){
 rect(x-1,y-h,3,h,col)
 for(let j=0;j<7;j++){
  const base=y-h+j*h*.11
  for(let k=0;k<h*.25;k++){
   const w=Math.round((j+2)*k*.11+Math.sin(j+k+x))
   rect(x-w,base+k,2*w+1,1,col)
  }
 }
}
function titleScene(){
 const now=performance.now()/1000
 const sky=['#100f24','#17152e','#211c40','#302452','#483060','#673968','#924668','#bc5969','#ee796c','#ffac72','#ffca81']
 for(let y=0;y<210;y++)rect(0,y,480,1,sky[Math.min(10,Math.floor(y/17))])
 for(let i=0;i<155;i++){
  const x=(i*317)%480,y=(i*i*23)%125
  rect(x,y,1,1,Math.sin(now+i)>.4?'#ffdda5':'#9b82a1')
 }
 for(let j=-29;j<=29;j++){
  const w=Math.round(Math.sqrt(850-j*j))
  rect(112-w,125+j,2*w,1,j<0?'#fff2c2':'#ffdd9b')
 }
 for(let i=0;i<60;i++){
  const y=98+i*7%81,x=(i*89+now*1.7)%570-90
  rect(x,y,12+i%43,1+i%3,i%2?'#ffd69b4d':'#7726544d')
 }
 for(let layer=0;layer<3;layer++){
  for(let x=0;x<480;x++){
   const a=x+layer*95
   const y=146+layer*17+Math.sin(a*.03)*13+Math.sin(a*.076)*5+Math.sin(a*.31)*2
   rect(x,y,1,220-y,['#9b4e68','#623963','#362949'][layer])
  }
 }
 for(let i=0;i<75;i++)pine(i*7,197+Math.sin(i*.21)*9,12+i%13,'#2b213e')
 for(let x=0;x<480;x++){
  const y=164+Math.abs(x-363)*.45+Math.sin(x*.12)*3
  if(y<234)rect(x,y,1,235-y,'#211934')
 }
 function tower(x,y,w,h){
  rect(x-w,y,w*2,h,'#19152f');rect(x-w,y,3,h,'#503052')
  rect(x-w-2,y-4,w*2+4,6,'#201735')
  for(let j=0;j<w*3;j++){
   const a=Math.floor(j/3)
   rect(x-a,y-w*3+j,2*a+1,1,'#1c1633')
   rect(x-a,y-w*3+j,1,1,'#a54862')
  }
  rect(x,y-w*3-9,1,12,'#201732')
  for(let i=0;i<w*2;i++)rect(x-i,y-w*3-9+Math.sin(i*.4+now)*1.3,1,5-i/w*2,'#ac2649')
  for(let i=0;i<3;i++)for(let j=-1;j<2;j++)if((i+j+x)%3)rect(x+j*4,y+6+i*11,1,4,'#ffc076')
 }
 tower(361,111,10,65);tower(381,129,7,50);tower(341,138,7,40)
 rect(324,155,77,22,'#1c1633')
 for(let i=0;i<14;i++)rect(324+i*6,152,3,4,'#1c1633')
 tower(324,149,5,30);tower(398,148,6,42);tower(367,144,8,40)
 for(let x=0;x<480;x++){
  const y=215-Math.abs(x-240)*.18+Math.sin(x*.054)*5
  rect(x,y,1,290-y,'#0e0f20')
 }
 for(let i=0;i<19;i++){
  const h=114-i*5+17*Math.sin(i*3)
  pine(i*9,193+i*2,h,'#0e0f20');pine(480-i*9,202+i*2,h,'#0e0f20')
 }
 c.save();c.translate(240,209);c.scale(2,2)
 for(let i=0;i<17;i++)rect(-5-i,-11+i*.35+Math.sin(i*.4+now*4),1,10-i*.5,i%3?'#a92543':'#d23b44')
 sprite('knight',0,0);sprite('sword',10,-1);c.restore()
 for(let i=0;i<75;i++){
  const x=(i*97+Math.sin(now+i)*6)%480,y=286-(i*43+now*8)%105
  rect(x,y,1+i%2,1+i%2,i%2?'#fda746':'#f65644')
 }
}
