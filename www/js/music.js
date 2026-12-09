'use strict';
// Música generada en tiempo real con WebAudio (sin archivos). Cada nivel tiene su propia pista.
// Se carga DESPUÉS de game.js y se engancha a hub(), start(), end() y pause().
const Music=(()=>{
 let ctx=null,mg=null,nb=null,cur=null,step=0,next=0,vol=1;
 const F=m=>440*Math.pow(2,(m-69)/12),PENT=[0,3,5,7,10,12,15,17];
 function mel(seed){let s=seed*7919+13;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=[];for(let i=0;i<32;i++)a.push((i%2==0&&r()<.7)||r()<.2?PENT[Math.floor(r()*PENT.length)]:null);return a}
 const D=(bpm,root,prog,st,bw,aw,lw)=>({bpm,root,prog,st,bw,aw,lw:lw||'triangle'});
 // prog: [semitonos, 0=menor/1=mayor] · st: a=marcha, b=avance, c=jefe
 const TR={
  hub:{bpm:84,root:57,prog:[[0,0],[-4,1],[3,1],[-2,1]],st:'calm'},
  l1:D(108,52,[[0,0],[-4,1],[-2,1],[-4,1]],'a','triangle','triangle'),
  l2:D(120,50,[[0,0],[-2,1],[-4,1],[-2,1]],'a','sawtooth','square'),
  l3:D(148,54,[[0,0],[-4,1],[-2,1],[-5,1]],'c','sawtooth','square'),
  l4:D(118,55,[[0,0],[3,1],[-2,1],[-4,1]],'b','triangle','triangle','sine'),
  l5:D(130,57,[[0,0],[-4,1],[3,1],[-2,1]],'b','sawtooth','square'),
  l6:D(156,50,[[0,0],[-4,1],[-2,1],[-5,1]],'c','sawtooth','square','square'),
  l7:D(126,48,[[0,0],[-4,1],[-2,1],[0,0]],'b','sawtooth','sawtooth'),
  l8:D(138,47,[[0,0],[-2,1],[-4,1],[-5,1]],'b','square','square','triangle'),
  l9:D(164,57,[[0,0],[-4,1],[-5,1],[-7,1]],'c','sawtooth','square','square')};
 Object.keys(TR).forEach((k,i)=>{TR[k].ml=mel(i+1)});
 const ML=[12,null,15,null,19,null,17,15,12,null,null,15,17,null,19,null,15,null,17,null,19,null,22,19,17,null,15,null,12,null,null,null];
 function tone(t,f,d,type,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.03)}
 function hat(t,d,v,hp){const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();s.buffer=nb;f.type='highpass';f.frequency.value=hp;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+d)}
 function kick(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);
  g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.19)}
 function note(t,k,s){const T=TR[k],sd=60/T.bpm/2,st=s%8,[off,mj]=T.prog[Math.floor(s/8)%T.prog.length],r=T.root+off,ch=[0,mj?4:3,7],u=T.st;
  if(u=='calm'){
   if(st==0)for(const c of ch)tone(t,F(r+c),sd*7.5,'sine',.05);
   tone(t,F(r+12+ch[st%3]+(st>3?12:0)),sd*.9,'triangle',.045);
   if(ML[s%32]!=null)tone(t,F(T.root+ML[s%32]),sd*1.8,'sine',.07);
   if(st==0)tone(t,F(r-12),sd*4,'triangle',.08);return}
  const c=u=='c';
  if(u=='a'){if(st%4==0)tone(t,F(r-12),sd*3.6,T.bw,.07)}else tone(t,F(r-12+(c&&st%4==3?12:0)),sd*.85,T.bw,c?.05:.04);
  if(u!='a'||st%2==0)tone(t,F(r+12+ch[st%3]+(st>3?12:0)),sd*(u=='a'?1.6:.7),T.aw,c?.03:.025);
  const m=T.ml[s%32];if(m!=null&&(u!='a'||st%2==0))tone(t,F(T.root+12+m),sd*1.5,T.lw,.045);
  if(c&&st%4==2)tone(t,F(r+24+ch[2]),sd*.8,'square',.03);
  if(st%4==0)kick(t);
  if(u=='a'){if(st%4==2)hat(t,.1,.09,1800);if(st%2==0)hat(t,.03,.035,7000)}
  else{if(st%4==2)hat(t,.12,.12,1800);hat(t,.03,c?.06:.045,7000)}}
 function tick(){if(!ctx||!cur)return;mg.gain.setTargetAtTime(S.mute?0:.5*vol*(S.cfg?S.cfg.mus:1),ctx.currentTime,.05);
  let n=0;while(next<ctx.currentTime+.25&&n++<8){note(next,cur,step++);next+=60/TR[cur].bpm/2}}
 function init(){if(ctx)return true;try{const A=window.AudioContext||window.webkitAudioContext;ac=ac||new A();ctx=ac;mg=ctx.createGain();mg.gain.value=.5;mg.connect(ctx.destination);
  nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(tick,100);return true}catch(e){return false}}
 return{
  play(k){if(!k||!TR[k]){cur=null;return}if(!init())return;if(k!=cur){cur=k;step=0;next=ctx.currentTime+.1}},
  duck(on){vol=on?.3:1},
  unlock(){if(!init())return;if(ctx.state=='suspended'){ctx.resume();next=ctx.currentTime+.1}}}})();
{const _h=hub,_s=start,_e=end,_p=pause;
 hub=function(t){_h(t);Music.play('hub')};
 start=function(n){_s(n);Music.play('l'+n);Music.duck(false)};
 end=function(w){_e(w);Music.play(w?'hub':null)};
 pause=function(o){_p(o);Music.duck(!!(G&&G.pause))}}
let fsDone=false;
function unlockAll(){Music.unlock();if(fsDone)return;fsDone=true;try{const d=document.documentElement,r=d.requestFullscreen&&!document.fullscreenElement?d.requestFullscreen():null;
 if(r&&r.then)r.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
['pointerup','click','keydown'].forEach(t=>addEventListener(t,unlockAll,true));
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});
Music.play('hub');
