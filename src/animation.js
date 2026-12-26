'use strict'

function rect(x,y,w,h,color){
 c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)
}
function circle(x,y,r,color,width=1){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,tau);c.stroke()
}
function arc(x,y,r,start,end,color,width){
 c.beginPath();c.arc(x,y,r,start,end);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function aura(x,y,r,tint){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,tint);g.addColorStop(1,'#00000000')
 rect(x-r,y-r,2*r,2*r,g)
}
function knightPose(){
 const swing=(t-p.swing)/.25,cut=swing>=0&&swing<1
 const run=p.running||p.dash>t,step=run?Math.floor(walk*1.35)%4:0
 const lift=run?[0,-1,-2,-1][step]:Math.floor(Math.sin(t*3)*.55)
 const face=cut?Math.sign(Math.cos(p.arc))||p.face:p.face
 c.save();c.scale(face,1)
 if(p.dash>t)c.rotate(.34)
 for(let i=0;i<16;i++){
  const y=-6+lift+i*(run?.12:.52)+Math.sin(t*10-i*.45)*(1+i*.08)
  rect(-5-i,y,2,10-i*.5,i%6<3?'#a11440':'#db2d49')
  rect(-5-i,y,2,1,'#ff9963')
 }
 sprite(cut?(swing<.22?'windup':'lunge'):run?'stride'+step:'knight',cut?2:0,6+lift,1,t<p.inv&&p.dash<=t&&Math.sin(t*32)>0)
 c.restore()
 if(!cut){
  c.save();c.scale(face,1);c.translate(9,3+lift);c.rotate(.26+(run?.54:0)+Math.sin(t*4)*.1)
  sprite('sword',0,0);c.restore();return
 }
 const sign=p.combo===2?-1:1,span=p.spin?tau:2.85
 const sweep=1-(1-swing)**3,theta=p.arc+sign*span*(sweep-.5)
 const r=p.spin?43:31
 for(let j=0;j<17;j++){
  const a=theta-sign*j*.115
  c.globalAlpha=(1-j/17)*(1-swing**3)
  arc(0,0,r-j*.22,a-.09,a+.09,p.spin?'#ffaf3c':'#37dbe7',7-j*.35)
  arc(0,0,r+2-j*.22,a-.09,a+.09,'#fffad3',2)
 }
 c.globalAlpha=1
 c.save();c.rotate(theta+Math.PI/2);sprite('sword',0,-4,2);c.restore()
}
function actor(u){
 const hero=u===p,boss=u.type==='king',z=boss||u.type==='golem'?2:1
 const phase=hero?walk:t*(u.type==='golem'?6:10)+u.phase
 const beat=Math.floor(phase*2)%4
 rect(u.x-u.size,u.y+4,u.size*2,4,'#10212baa')
 c.save();c.translate(Math.round(u.x),Math.round(u.y))
 if(hero){knightPose();c.restore();return}
 if(u.elite)circle(0,1,u.size+4,'#ffc357')
 if(u.aim&&t<u.launch)for(let j=10;j<100;j+=6)rect(u.aim.x*j,u.aim.y*j,3,2,'#ff653f')
 if(u.x>p.x)c.scale(-1,1)
 let pose=u.type,y=6*z
 switch(u.type){
  case 'slime':{
   const jump=Math.max(0,Math.sin(phase))
   pose=jump>.26?'hop':'land';y=6-jump*6;break
  }
  case 'bat':
   pose=['batUp','bat','batDown','bat'][beat];y-=3+Math.sin(phase)*2;break
  case 'hound':
   if(u.aim&&t<u.launch){c.translate(-2,3);c.scale(1.13,.75)}
   else if(beat===1||beat===2||u.aim){pose='houndLeap';y-=3}
   break
  case 'golem':
   if(beat===0||beat===2){pose='golemStep';if(!beat)c.scale(-1,1)}
   else y+=2
   break
  case 'spider':
   for(let i=-1;i<=1;i++){
    const leg=Math.sin(phase*2+i*3)*2
    rect(-7,2+i*3+leg,4,1,'#ed6180');rect(3,2+i*3-leg,4,1,'#ed6180')
   }
   break
  case 'wisp':case 'hexer':case 'reaper':
   y-=3+Math.sin(phase*.45)*3
   if(u.type==='hexer'&&u.cast-t<.6)pose='hexCast'
   if(u.cast-t<.6)aura(5,-6,15,'#e869ffbb')
   break
  case 'king':
   if(u.enraged)pose='kingRage'
   y-=Math.sin(phase*.4)*2
   if(u.cast-t<.7)aura(0,-10,32,'#ff4c26cc')
   break
  default:y+=beat%2
 }
 if(u.flash>t)c.translate(-2,0)
 sprite(pose,0,y,z,u.flash>t)
 if(boss){rect(-17,-34,34,3,'#26122a');rect(-17,-34,34*u.hp/u.max,2,'#ff6563')}
 c.restore()
}
