'use strict';
const $=s=>document.querySelector(s),cv=$('#cv'),g=cv.getContext('2d');
let W,H;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}addEventListener('resize',rs);rs();
const KEY='reino_cenizas_v1',rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const RC=['#b0b8c4','#4cd964','#3d9bff','#b45cff','#ffb02e'];
function fresh(){const w=mkItem('weapon',0);w.name='Espada Oxidada';w.v=5;
 return{coins:30,xp:0,lvl:1,mats:[0,0,0,0,0],up:{dmg:0,hp:0,def:0,spd:0,skl:0},inv:[w],eq:{weapon:w.id,armor:null,acc:null},unl:1,claimed:{},st:{kills:0,clears:0,bosses:0,forges:0,skills:0,dodges:0},mute:false}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.up){const f=fresh();return Object.assign(f,d,{st:Object.assign(f.st,d.st)})}}catch(e){}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load(),G=null,tab='map',tt=0;
const need=l=>Math.round(20*l+8*l*l);
function stats(){const b={dmg:0,def:0,hp:0,spd:0};Object.values(S.eq).map(id=>S.inv.find(i=>i.id===id)).filter(Boolean).forEach(i=>b[i.st]+=i.v);
 return{dmg:10+S.up.dmg*3+S.lvl*2+b.dmg,hp:100+S.up.hp*20+S.lvl*8+b.hp,def:S.up.def*1.5+b.def,spd:150*(1+S.up.spd*.04+b.spd/100),skl:1+S.up.skl*.2}}
// ---------- audio ----------
let ac;function sfx(f,d,t){if(S.mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime;o.type=t||'sine';o.frequency.value=f;v.gain.setValueAtTime(.05,n);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v);v.connect(ac.destination);o.start();o.stop(n+d)}catch(e){}}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600)}
// ---------- combate ----------
function start(n){const L=LV[n-1],st=stats();
 G={L,st,t:0,p:{x:W/2,y:H*.72,r:14,hp:st.hp,en:100,fx:0,fy:-1,mx:0,my:1,dx:0,dy:-1,atk:0,dash:0,dcd:0,inv:0,hit:0,sl:0,nv:0},E:[],B:[],F:[],P:[],todo:L.cnt,sp:1,over:false,pause:false,mx:0,my:0,keys:{},held:{},boss:null,kills:0,gold:0,xp:0};
 if(L.boss>=0){const d=BOSS[L.boss];G.boss=spawn('boss',W/2,110,1,d);G.boss.b=1;G.boss.bi=L.boss;G.boss.act=0;G.boss.cd=2}
 $('#ui').innerHTML='';['#hud','#ctl'].forEach(s=>$(s).classList.remove('hide'));$('#bossb').classList.toggle('hide',L.boss<0);
 if(L.boss>=0)$('#bossb b').textContent=BOSS[L.boss].n;
 fl(W/2,H*.4,BIOMES[L.b].n+' · Nivel '+n,'#fff',2)}
function spawn(k,x,y,sc,d){d=d||EN[k];const hp=d.hp*(k=='boss'?1:sc),e={k,d,x,y,hp,mhp:hp,dm:d.dm*(1+(sc-1)*.7),r:d.r,cd:rnd(.5,1.5),h:0,ph:rnd(0,6),tele:0,dsh:0};G.E.push(e);return e}
function fl(x,y,s,c,t){G.F.push({x,y,s,c,t:t||.8})}
function burst(x,y,c,n){for(let i=0;i<n&&G.P.length<70;i++){const a=rnd(0,6.3),v=rnd(40,150);G.P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.5,c})}}
function shoot(x,y,a,sp,dm){G.B.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dm,r:6})}
function hurt(d){const p=G.p;if(p.inv>0||G.over)return;d=Math.max(1,Math.round(d*20/(20+G.st.def)));p.hp-=d;p.inv=.6;p.hit=.15;fl(p.x,p.y-22,'-'+d,'#ff6464');sfx(110,.15,'sawtooth');if(navigator.vibrate)navigator.vibrate(30);if(p.hp<=0)end(false)}
function dmgE(e,d,kx,ky){e.hp-=d;e.h=.1;fl(e.x,e.y-e.r,Math.round(d),'#ffe27a');e.x+=kx;e.y+=ky;sfx(220,.05,'square');if(e.hp<=0&&!e.dead)die(e)}
function die(e){e.dead=1;S.st.kills++;G.kills++;const co=Math.round(e.d.co*(e.b?1:G.L.sc)),xp=Math.round(e.d.xp*(e.b?1:G.L.sc));S.coins+=co;G.gold+=co;addXp(xp);burst(e.x,e.y,e.d.c,e.b?30:10);
 if(!e.b&&Math.random()<.08){S.mats[0]++;fl(e.x,e.y,'+◆','#b0b8c4')}
 if(e.b){G.todo=0;G.E.forEach(o=>{if(!o.dead){o.dead=1;burst(o.x,o.y,o.d.c,8)}})}}
function addXp(n){G.xp+=n;S.xp+=n;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;G.st=stats();G.p.hp=G.st.hp;fl(G.p.x,G.p.y-40,'¡NIVEL '+S.lvl+'!','#f2b94b',1.4);sfx(700,.3,'triangle')}}
const live=()=>G&&!G.pause&&!G.over;
function attack(){if(!live())return;const p=G.p;if(p.atk>0||p.dash>0)return;let t=null,bd=130;
 G.E.forEach(e=>{const d=Math.hypot(e.x-p.x,e.y-p.y)-e.r;if(d<bd){bd=d;t=e}});
 if(t){const a=Math.atan2(t.y-p.y,t.x-p.x);p.fx=Math.cos(a);p.fy=Math.sin(a)}
 p.atk=.32;p.sl=.15;sfx(320,.06,'square');
 G.E.forEach(e=>{const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;
  if(d<62+e.r&&((dx*p.fx+dy*p.fy)/d>.2||d<e.r+20)){const c=Math.random()<.12,k=e.b?2:12;dmgE(e,G.st.dmg*(c?2:1)*rnd(.9,1.1),dx/d*k,dy/d*k)}})}
function dodge(){if(!live())return;const p=G.p;if(p.dcd>0)return;let dx=p.mx,dy=p.my;if(G.mx||G.my){dx=G.mx;dy=G.my}const l=Math.hypot(dx,dy)||1;p.dx=dx/l;p.dy=dy/l;p.dash=.18;p.inv=.35;p.dcd=.8;S.st.dodges++;sfx(500,.1,'triangle')}
function nova(){if(!live())return;const p=G.p;if(p.en<40){toast('Energía insuficiente');return}
 p.en-=40;p.nv=.35;S.st.skills++;sfx(160,.35,'sawtooth');
 G.E.forEach(e=>{const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;if(d<120+e.r)dmgE(e,G.st.dmg*2.2*G.st.skl,dx/d*(e.b?4:40),dy/d*(e.b?4:40))});
 G.B=G.B.filter(b=>Math.hypot(b.x-p.x,b.y-p.y)>120)}
function bossAI(e,dt,ux,uy){const rage=e.hp<e.mhp*.5,a0=Math.atan2(uy,ux),fan=(n)=>{for(let i=0;i<n;i++)shoot(e.x,e.y,a0+(i-(n-1)/2)*.24,190,e.dm)},ring=(n,o)=>{for(let i=0;i<n;i++)shoot(e.x,e.y,o+i*6.283/n,150,e.dm)};
 if(e.tele>0){e.tele-=dt;if(e.tele<=0){e.vx=ux*420;e.vy=uy*420;e.dsh=.55}return}
 if(e.dsh>0){e.dsh-=dt;e.x=cl(e.x+e.vx*dt,30,W-30);e.y=cl(e.y+e.vy*dt,70,H-30);return}
 e.x+=ux*e.d.sp*dt*(rage?1.5:1);e.y+=uy*e.d.sp*dt*(rage?1.5:1);
 e.cd-=dt;if(e.cd>0)return;e.cd=rage?1.5:2.3;e.act++;const o=e.act%2;
 if(e.bi==0){if(o)for(let i=0;i<(rage?3:2);i++)spawn('slime',e.x+rnd(-40,40),e.y+rnd(-40,40),G.L.sc);else{fan(5);if(rage)ring(8,0)}}
 else if(e.bi==1){if(o)ring(rage?18:14,G.t);else{fan(5);e.x=rnd(60,W-60);e.y=rnd(100,H*.4)}}
 else{if(o)e.tele=.7;else{ring(10,G.t);fan(3)}}}
function update(dt){const p=G.p,K=G.keys;G.t+=dt;
 ['atk','dash','dcd','inv','hit','sl','nv'].forEach(k=>{if(p[k]>0)p[k]-=dt});p.en=Math.min(100,p.en+8*dt);
 let mx=G.mx,my=G.my;const kx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),ky=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 if(kx||ky){const l=Math.hypot(kx,ky);mx=kx/l;my=ky/l;G.mx=mx;G.my=my}else if(!jo){mx=my=0;G.mx=G.my=0}
 if(mx||my){p.mx=mx;p.my=my;if(!G.held.atk&&!(p.atk>0)){p.fx=mx;p.fy=my}}
 if(p.dash>0){p.x+=p.dx*430*dt;p.y+=p.dy*430*dt}else{p.x+=mx*G.st.spd*dt;p.y+=my*G.st.spd*dt}
 p.x=cl(p.x,16,W-16);p.y=cl(p.y,70,H-16);if(G.held.atk)attack();
 G.sp-=dt;if(G.todo>0&&G.sp<=0&&G.E.filter(e=>!e.b&&!e.dead).length<4+(G.L.n>>1)){G.todo--;G.sp=1.3;const s=ri(0,3),side=s%2;spawn(pick(G.L.pool),side?(s==1?-20:W+20):rnd(0,W),side?rnd(80,H):(s==0?60:H+20),G.L.sc)}
 for(const e of G.E){if(e.dead)continue;if(e.h>0)e.h-=dt;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
  if(e.b)bossAI(e,dt,ux,uy);
  else if(e.k=='skel'){const s=e.d.sp*dt;if(d<120){e.x-=ux*s;e.y-=uy*s}else if(d>170){e.x+=ux*s;e.y+=uy*s}e.cd-=dt;if(e.cd<=0){e.cd=2;shoot(e.x,e.y,Math.atan2(uy,ux),170,e.dm)}}
  else{if(e.k=='bat'){e.ph+=dt*5;e.x-=uy*Math.sin(e.ph)*70*dt;e.y+=ux*Math.sin(e.ph)*70*dt}e.x+=ux*e.d.sp*dt;e.y+=uy*e.d.sp*dt}
  if(d<e.r+p.r)hurt(e.dm)}
 G.E=G.E.filter(e=>!e.dead);
 for(const b of G.B){b.x+=b.vx*dt;b.y+=b.vy*dt;if(Math.hypot(b.x-p.x,b.y-p.y)<b.r+p.r){b.x=-999;hurt(b.dm)}}
 G.B=G.B.filter(b=>b.x>-40&&b.x<W+40&&b.y>-40&&b.y<H+40);
 G.F.forEach(f=>{f.y-=30*dt;f.t-=dt});G.F=G.F.filter(f=>f.t>0);
 G.P.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt});G.P=G.P.filter(q=>q.t>0);
 if(!G.over&&!G.todo&&!G.E.length)end(true);hud()}
function hud(){const p=G.p;$('#hp i').style.width=Math.max(0,p.hp/G.st.hp*100)+'%';$('#hp span').textContent=Math.ceil(Math.max(0,p.hp))+' / '+G.st.hp;
 $('#en i').style.width=p.en+'%';$('#xp i').style.width=S.xp/need(S.lvl)*100+'%';$('#lv').textContent='Nv '+S.lvl+'  ·  🪙 '+S.coins+'  ·  Nivel '+G.L.n;
 if(G.boss)$('#bb i').style.width=Math.max(0,G.boss.hp/G.boss.mhp*100)+'%'}
// ---------- fin de nivel ----------
function wr(w){let r=Math.random()*100,i=0;for(;i<4&&r>=w[i];i++)r-=w[i];return i}
function end(win){G.over=true;G.mx=G.my=0;G.held={};save();const L=G.L;let h='';
 if(win){S.st.clears++;const bonus=20*L.n;S.coins+=bonus;G.gold+=bonus;if(L.n==S.unl&&L.n<9)S.unl++;
  if(L.boss>=0){S.st.bosses++;const d=BD[L.boss],it=mkItem(pick(Object.keys(SLOTS)),wr(d.w));S.inv.push(it);
   h+=`<div class="card it r${it.r}"><span class="ic">${SLOTS[it.slot].ic}</span><div><b>${it.name}</b><small>${RAR[it.r].n} · +${it.v} ${STN[it.st]}</small></div></div>`;
   h+='<div class="row">'+d.f.map(([r,q])=>{S.mats[r]+=q;return`<span class="tag r${r}" style="color:${RC[r]}">◆ ${q} ${RAR[r].n}</span>`}).join('')+'</div>'}
  save();const fin=L.n==9;
  $('#ui').innerHTML=`<div class="modal"><h1>${fin?'¡Reino salvado!':'¡Victoria!'}</h1><div>+${G.gold} 🪙 · +${G.xp} XP · ${G.kills} enemigos</div>${h}${fin?'<div>Has derrotado al Dragón Ígneo. Sigue mejorando tu equipo.</div>':''}
  ${L.n<9?`<button class="btn" data-a="next">Siguiente nivel</button>`:''}<button class="btn alt" data-a="retry">Repetir nivel</button><button class="btn alt" data-a="quit">Volver al reino</button></div>`;sfx(660,.4,'triangle')}
 else{$('#ui').innerHTML=`<div class="modal"><h1>Has caído</h1><div>Conservas ${G.gold} 🪙 y ${G.xp} XP ganados.</div><button class="btn" data-a="retry">Reintentar</button><button class="btn alt" data-a="quit">Volver al reino</button></div>`;sfx(90,.6,'sawtooth')}}
function pause(on){if(!G||G.over)return;G.pause=on;G.held={};
 $('#ui').innerHTML=on?`<div class="modal"><h1>Pausa</h1><button class="btn" data-a="resume">Continuar</button><button class="btn alt" data-a="mute">Sonido: ${S.mute?'apagado':'encendido'}</button><button class="btn alt" data-a="quit">Salir al reino</button></div>`:''}
// ---------- dibujo ----------
function draw(){if(!G){g.fillStyle='#14101f';g.fillRect(0,0,W,H);return}
 const B=BIOMES[G.L.b],p=G.p;g.fillStyle=B.bg;g.fillRect(0,0,W,H);g.strokeStyle=B.fl;g.lineWidth=2;g.beginPath();
 for(let x=0;x<W;x+=56){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=56){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
 if(p.nv>0){g.strokeStyle='#8fd8ff';g.lineWidth=6;g.beginPath();g.arc(p.x,p.y,120*(1-p.nv/.35)+10,0,7);g.stroke()}
 for(const e of G.E){if(e.tele>0){g.strokeStyle='#ff3030';g.lineWidth=3;g.beginPath();g.arc(e.x,e.y,e.r+10+Math.sin(G.t*30)*4,0,7);g.stroke()}
  g.fillStyle=e.h>0?'#fff':e.d.c;g.beginPath();g.arc(e.x,e.y,e.r,0,7);g.fill();
  g.fillStyle='#111';g.beginPath();g.arc(e.x-e.r*.35,e.y-e.r*.2,e.r*.15+1,0,7);g.arc(e.x+e.r*.35,e.y-e.r*.2,e.r*.15+1,0,7);g.fill();
  if(!e.b&&e.hp<e.mhp){g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-8,e.r*2,4);g.fillStyle='#e44';g.fillRect(e.x-e.r,e.y-e.r-8,e.r*2*e.hp/e.mhp,4)}}
 g.fillStyle='#ff8a3d';for(const b of G.B){g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}
 g.globalAlpha=p.inv>0&&Math.floor(G.t*20)%2?.4:1;g.fillStyle=p.hit>0?'#fff':'#4ea8ff';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();
 g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.fx*24,p.y+p.fy*24);g.stroke();g.globalAlpha=1;
 if(p.sl>0){g.strokeStyle='#fff';g.lineWidth=5;const a=Math.atan2(p.fy,p.fx);g.beginPath();g.arc(p.x,p.y,56,a-.9,a+.9);g.stroke()}
 for(const q of G.P){g.fillStyle=q.c;g.fillRect(q.x,q.y,4,4)}
 g.font='bold 15px Georgia';g.textAlign='center';for(const f of G.F){g.fillStyle=f.c;g.globalAlpha=Math.min(1,f.t*2);g.fillText(f.s,f.x,f.y)}g.globalAlpha=1;
 if(jo){g.strokeStyle='#fff5';g.lineWidth=3;g.beginPath();g.arc(jo.x,jo.y,50,0,7);g.stroke();g.fillStyle='#fff6';g.beginPath();g.arc(jo.cx,jo.cy,22,0,7);g.fill()}}
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(live())update(dt);draw()}
// ---------- controles ----------
let jp=null,jo=null;
cv.addEventListener('pointerdown',e=>{if(!live()||jp!==null||(S.cfg&&S.cfg.lefty?e.clientX<W*.4:e.clientX>W*.6))return;jp=e.pointerId;jo={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY};try{cv.setPointerCapture(jp)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==jp||!G)return;const dx=e.clientX-jo.x,dy=e.clientY-jo.y,l=Math.hypot(dx,dy),m=Math.min(l,50);G.mx=l>8?dx/l*m/50:0;G.my=l>8?dy/l*m/50:0;jo.cx=jo.x+(l?dx/l*m:0);jo.cy=jo.y+(l?dy/l*m:0)});
const rel=e=>{if(e.pointerId===jp){jp=null;jo=null;if(G)G.mx=G.my=0}};cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
function btn(id,dn,up){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();dn()});if(up)['pointerup','pointerleave','pointercancel'].forEach(t=>b.addEventListener(t,up))}
btn('#bAtk',()=>{if(G)G.held.atk=1;attack()},()=>{if(G)G.held.atk=0});btn('#bDodge',dodge);btn('#bSkill',nova);btn('#bPause',()=>pause(true));
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!G)return;G.keys[k]=1;if(k=='j'||k==' ')G.held.atk=1;if(k=='k')dodge();if(k=='l')nova();if(k=='p'||k=='escape')pause(!G.pause)});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(!G)return;G.keys[k]=0;if(k=='j'||k==' ')G.held.atk=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(true);save()}});
// ---------- menús ----------
const card=i=>`<span class="ic">${SLOTS[i.slot].ic}</span><div><b>${i.name}</b><small>${RAR[i.r].n} · ${SLN[i.slot]} · +${i.v} ${STN[i.st]}</small></div>`;
function vMap(){return'<h2>Mazmorras</h2>'+LV.map(L=>{const lock=L.n>S.unl,b=L.boss>=0;return`<div class="card${lock?' lock':''}"><div><b>${lock?'🔒 ':''}Nivel ${L.n}${b?' · Jefe: '+BOSS[L.boss].n:''}</b><small>${BIOMES[L.b].n} · ${L.pool.map(k=>EN[k].n).join(', ')}</small></div>${lock?'':`<button class="btn" data-a="play" data-v="${L.n}">Jugar</button>`}</div>`}).join('')}
function vEq(){const s=stats(),eqd=Object.keys(SLOTS).map(k=>{const i=S.inv.find(x=>x.id==S.eq[k]);return i?`<div class="card it r${i.r}">${card(i)}</div>`:`<div class="card lock"><div>${SLN[k]}: vacío</div></div>`}).join('');
 return`<h2>Equipo</h2><div class="row"><span class="tag">⚔️ ${Math.round(s.dmg)}</span><span class="tag">❤️ ${s.hp}</span><span class="tag">🛡️ ${s.def.toFixed(1)}</span><span class="tag">👟 ${Math.round(s.spd)}</span></div><br>${eqd}<h2>Inventario</h2>`+
 (S.inv.length?S.inv.slice().sort((a,b)=>b.r-a.r).map(i=>{const on=S.eq[i.slot]==i.id;return`<div class="card it r${i.r}">${card(i)}<div style="flex:none">${on?'<span class="tag">Equipado</span>':`<button class="btn" data-a="eq" data-v="${i.id}">Equipar</button><br><button class="btn alt" style="margin-top:4px" data-a="dis" data-v="${i.id}">Desmontar</button>`}</div></div>`}).join(''):'<div class="card">Vacío. Derrota jefes para conseguir objetos.</div>')}
function vForge(){return'<h2>Herrería</h2><div class="card"><small>Mejora tus atributos con monedas y fragmentos. Desmonta objetos para obtener fragmentos de su rareza.</small></div>'+Object.keys(UPG).map(k=>{const l=S.up[k],u=UPG[k],mx=l>=MAXU,c=upCost(l);
 return`<div class="card"><span style="font-size:26px">${u.ic}</span><div><b>${u.n}</b> · Nv ${l}/${MAXU}<small>${u.d}</small>${mx?'<small>Nivel máximo</small>':`<div class="need"><span class="${S.coins>=c.c?'ok':'bad'}">🪙 ${c.c}</span><span class="${S.mats[c.r]>=c.q?'ok':'bad'}">◆ ${S.mats[c.r]}/${c.q} ${RAR[c.r].n}</span></div>`}<div class="pb"><i style="width:${l/MAXU*100}%"></i></div></div>${mx?'':`<button class="btn${S.coins>=c.c&&S.mats[c.r]>=c.q?'':' off'}" data-a="up" data-v="${k}">Mejorar</button>`}</div>`}).join('')}
function prog(k){return k=='lvl'?S.lvl:k=='top'?S.unl-(S.unl==9&&S.st.clears>0&&S.st.bosses>=3?0:1):S.st[k]}
function vGoals(){return'<h2>Misiones y logros</h2>'+GOALS.map(q=>{const v=Math.min(q.x,prog(q.k)),ok=v>=q.x,cd=S.claimed[q.id];
 return`<div class="card${cd?' lock':''}"><div><b>${q.t==='Logro'?'🏆':'📜'} ${q.n}</b><small>${v}/${q.x} · Premio: ${q.rw} 🪙</small><div class="pb"><i style="width:${v/q.x*100}%"></i></div></div>${cd?'✔':`<button class="btn${ok?'':' off'}" data-a="claim" data-v="${q.id}">Reclamar</button>`}</div>`}).join('')}
function hub(t){if(t)tab=t;G=null;['#hud','#ctl'].forEach(s=>$(s).classList.add('hide'));
 const V={map:vMap,eq:vEq,forge:vForge,goals:vGoals},N={map:'🗺️ Aventura',eq:'🎒 Equipo',forge:'🔨 Herrería',goals:'📜 Misiones'};
 const sc=$('#ui .body')?$('#ui .body').scrollTop:0;
 $('#ui').innerHTML=`<div class="hub"><div class="top"><b>Nv ${S.lvl}</b><div class="xpb"><i style="width:${S.xp/need(S.lvl)*100}%"></i></div><span>🪙 ${S.coins}</span><button data-a="mute">${S.mute?'🔇':'🔊'}</button></div><div class="mats">${S.mats.map((m,i)=>`<span class="r${i}">◆ ${m}</span>`).join('')}</div><div class="body">${V[tab]()}</div><nav>${Object.keys(N).map(k=>`<button class="${k==tab?'on':''}" data-a="tab" data-v="${k}">${N[k]}</button>`).join('')}</nav></div>`;
 $('#ui .body').scrollTop=sc}
function forge(k){const l=S.up[k];if(l>=MAXU)return;const c=upCost(l);
 if(S.coins<c.c)return toast('Faltan monedas: necesitas '+c.c);
 if(S.mats[c.r]<c.q)return toast('Faltan fragmentos '+RAR[c.r].n+' (necesitas '+c.q+')');
 S.coins-=c.c;S.mats[c.r]-=c.q;S.up[k]++;S.st.forges++;save();sfx(800,.2,'triangle');toast(UPG[k].n+' mejorada al nivel '+S.up[k]);hub()}
function claim(id){const q=GOALS.find(x=>x.id==id);if(!q||S.claimed[id]||prog(q.k)<q.x)return toast('Aún no completado');S.claimed[id]=1;S.coins+=q.rw;save();toast('+'+q.rw+' monedas');sfx(700,.2,'triangle');hub()}
$('#ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;sfx(500,.04,'triangle');
 if(a=='play')start(+v);else if(a=='tab')hub(v);else if(a=='up')forge(v);else if(a=='claim')claim(v);
 else if(a=='eq'){const i=S.inv.find(x=>x.id==v);if(i){S.eq[i.slot]=i.id;save();hub()}}
 else if(a=='dis'){const i=S.inv.find(x=>x.id==v);if(i&&S.eq[i.slot]!=i.id){S.inv=S.inv.filter(x=>x!==i);S.mats[i.r]+=2;save();toast('+2 fragmentos '+RAR[i.r].n);hub()}}
 else if(a=='mute'){S.mute=!S.mute;save();G&&G.pause?pause(true):hub()}
 else if(a=='resume')pause(false);else if(a=='quit'){save();hub('map')}
 else if(a=='retry')start(G.L.n);else if(a=='next')start(G.L.n+1)});
hub('map');requestAnimationFrame(loop);
