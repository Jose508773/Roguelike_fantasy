'use strict'

function announce(s){toast=s;until=t+3}
function start(){
 queued=false;shake=freeze=blessing=0;nextShrine=8;nextRaid=19;raid=shrine=null;lastSound=0
 p={dash:0,ready:0,direction:0,swing:-1,combo:0,cut:0,dust:0,prism:0,raven:0,ward:0,star:0,bonus:1,haste:0,size:6,x:0,y:0,hp:100,max:100,inv:0,bolt:0,ice:0,zap:0,fire:0,face:1}
 mobs=[];drops=[];shots=[];particles=[];gear=relics.map((_,i)=>i===0?1:0)
 t=kills=xp=walk=0;level=1;need=5;spawn=0;bossAt=60
 resume();announce('Space • Dash through enemies')
 for(let i=0;i<9;i++)summon(false,85+i*13)
}
function resume(){queued=false;mode='run';$('modal').className='';$('modal').innerHTML='';choices=[];keys.clear();stick=null}
function menu(state,title,sub,options){
 mode=state;stick=null;keys.clear()
 const el=$('modal')
 el.className=state
 el.innerHTML='<h2>'+title+'</h2><p>'+sub+'</p><div id="choices"></div>'+(state==='ready'?'<aside>WASD or drag to run &nbsp; ◆ &nbsp; Space to dash &nbsp; ◆ &nbsp; Auto-attack</aside>':'')
 choices=options.map(([label,fn],i)=>{
  const b=document.createElement('button')
  const icon=relicIcon(relics.findIndex(r=>label.startsWith(r[0])))
  b.innerHTML=(state==='loot'?'<span class="sigil">'+icon+'</span>':'')+'<b>'+(state==='ready'?'':(i+1)+' · ')+label+'</b>'
  b.onclick=fn;$('choices').append(b);return b
 })
}
function pause(){
 if(mode==='paused')resume()
 else if(mode==='run')menu('paused','Wilds paused','Dodge red circles, bolts and charge lines. Gold rings mark elite foes.',[['Resume',resume],['New run',start]])
}
$('pause').onclick=pause
