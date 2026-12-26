'use strict'

// Short synthesized combat sounds. No audio files or network access.
let audio,muted=false,lastSound=0
function unlock(){
 if(!window.AudioContext||muted)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume()
}
function sound(from,to,duration,volume=.035,type='sine'){
 if(!audio||muted)return
 const at=audio.currentTime,o=audio.createOscillator(),g=audio.createGain()
 o.type=type;o.frequency.setValueAtTime(from,at);o.frequency.exponentialRampToValueAtTime(to,at+duration)
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(volume,at+.006)
 g.gain.exponentialRampToValueAtTime(.0001,at+duration)
 o.connect(g);g.connect(audio.destination);o.start(at);o.stop(at+duration+.01)
}
document.addEventListener('pointerdown',unlock)
document.addEventListener('keydown',unlock)
$('sound').onclick=()=>{
 muted=!muted;$('sound').textContent=muted?'Sound off':'Sound on'
 if(!muted){unlock();sound(310,680,.13)}
}
