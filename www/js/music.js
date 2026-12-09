'use strict';
// Música generada en tiempo real con WebAudio: sin archivos, sin derechos de autor, peso cero.
// Se carga DESPUÉS de game.js y se engancha a hub(), start(), end() y pause().
const Music=(()=>{
 let ctx=null,mg=null,nb=null,cur=null,step=0,next=0,vol=1;
 const F=m=>440*Math.pow(2,(m-69)/12);
 // prog: [desplazamiento en semitonos, 0=menor / 1=mayor]
 const TR={
  hub:{bpm:84,root:57,prog:[[0,0],[-4,1],[3,1],[-2,1]]},
  battle:{bpm:138,root:57,prog:[[0,0],[0,0],[-4,1],[-2,1]]},
  boss:{bpm:152,root:50,prog:[[0,0],[-4,1],[-2,1],[-5,1]]}};
 const ML=[12,null,15,null,19,null,17,15,12,null,null,15,17,null,19,null,15,null,17,null,19,null,22,19,17,null,15,null,12,null,null,null];
 function tone(t,f,d,type,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.03)}
 function hat(t,d,v,hp){const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();s.buffer=nb;f.type='highpass';f.frequency.value=hp;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+d)}
 function kick(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);
  g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.19)}
 function note(t,k,s){const T=TR[k],sd=60/T.bpm/2,st=s%8,[off,mj]=T.prog[Math.floor(s/8)%T.prog.length],r=T.root+off,ch=[0,mj?4:3,7];
  if(k=='hub'){
   if(st==0)for(const c of ch)tone(t,F(r+c),sd*7.5,'sine',.05);
   tone(t,F(r+12+ch[st%3]+(st>3?12:0)),sd*.9,'triangle',.045);
   if(ML[s%32]!=null)tone(t,F(T.root+ML[s%32]),sd*1.8,'sine',.07);
   if(st==0)tone(t,F(r-12),sd*4,'triangle',.08);
  }else{
   const boss=k=='boss';
   tone(t,F(r-12+(boss&&st%4==3?12:0)),sd*.85,'sawtooth',boss?.05:.04);
   tone(t,F(r+12+ch[st%3]+(st>3?12:0)),sd*.7,'square',boss?.03:.022);
   if(boss&&st%4==2)tone(t,F(r+24+ch[2]),sd*.8,'square',.03);
   if(st%4==0)kick(t);if(st%4==2)hat(t,.12,.12,1800);hat(t,.03,boss?.06:.045,7000);
  }}
 function tick(){if(!ctx||!cur)return;mg.gain.setTargetAtTime(S.mute?0:.5*vol*(S.cfg?S.cfg.mus:1),ctx.currentTime,.05);
  let n=0;while(next<ctx.currentTime+.25&&n++<8){note(next,cur,step++);next+=60/TR[cur].bpm/2}}
 function init(){if(ctx)return true;try{const A=window.AudioContext||window.webkitAudioContext;ac=ac||new A();ctx=ac;mg=ctx.createGain();mg.gain.value=.5;mg.connect(ctx.destination);
  nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(tick,100);return true}catch(e){return false}}
 return{
  play(k){if(!k){cur=null;return}if(!init())return;if(k!=cur){cur=k;step=0;next=ctx.currentTime+.1}},
  duck(on){vol=on?.3:1},
  unlock(){if(!init())return;if(ctx.state=='suspended'){ctx.resume();next=ctx.currentTime+.1}}}})();
// enganche con el juego
{const _h=hub,_s=start,_e=end,_p=pause;
 hub=function(t){_h(t);Music.play('hub')};
 start=function(n){_s(n);Music.play(LV[n-1].boss>=0?'boss':'battle');Music.duck(false)};
 end=function(w){_e(w);Music.play(w?'hub':null)};
 pause=function(o){_p(o);Music.duck(!!(G&&G.pause))}}
// primer toque: activa el audio y (en navegador) pide pantalla completa horizontal
let fsDone=false;
function unlockAll(){Music.unlock();if(fsDone)return;fsDone=true;try{const d=document.documentElement,r=d.requestFullscreen&&!document.fullscreenElement?d.requestFullscreen():null;
 if(r&&r.then)r.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
['pointerup','click','keydown'].forEach(t=>addEventListener(t,unlockAll,true));
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});
