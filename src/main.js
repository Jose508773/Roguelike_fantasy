'use strict'

document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.key.toLowerCase()
 if(k==='escape'&&!e.repeat)return pause()
 if(mode!=='run'){if(mode==='ready'&&e.key==='Enter')return resume();if(!e.repeat&&['1','2','3'].includes(k))choices[Number(k)-1]?.click();return}
 if(k===' '||k==='shift'){e.preventDefault();if(!e.repeat)dash();return}
 const dir=({arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'})[k]||k
 if(['w','a','s','d'].includes(dir)){e.preventDefault();keys.add(dir)}
})
document.addEventListener('keyup',e=>{
 const k=e.key.toLowerCase()
 keys.delete(({arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'})[k]||k)
})
function point(e){
 const r=board.getBoundingClientRect()
 return {x:(e.clientX-r.left)*480/r.width,y:(e.clientY-r.top)*288/r.height}
}
board.onpointerdown=e=>{
 if(mode!=='run')return
 if(stick){dash();return}
 board.setPointerCapture(e.pointerId);stick={...point(e),id:e.pointerId,dx:0,dy:0}
}
board.onpointermove=e=>{
 if(!stick||stick.id!==e.pointerId)return
 const a=point(e),x=a.x-stick.x,y=a.y-stick.y,d=Math.max(1,Math.hypot(x,y))
 stick.dx=x/d;stick.dy=y/d
}
board.onpointerup=board.onpointercancel=e=>{if(stick?.id===e.pointerId)stick=null}
window.addEventListener('blur',()=>{if(mode==='run')pause()})
let last=0
function frame(now){
 let dt=Math.min(.08,(now-last)/1000);last=now
 if(freeze>0){freeze-=dt;dt=0}
 while(dt>0&&mode==='run'){const step=Math.min(dt,1/60);tick(step);dt-=step}
 draw();requestAnimationFrame(frame)
}
loadArt().then(()=>{
 start()
 menu('ready','THORNFALL','ENDLESS WILDS',[['Begin hunt',resume]])
requestAnimationFrame(frame)
}).catch(error=>{
 $('modal').textContent='Unable to load game art. Keep the assets folder beside index.html.'
 console.error(error)
})
