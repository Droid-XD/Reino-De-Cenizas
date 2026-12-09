'use strict';
// Menú de inicio, ajustes (pausa), historia y tutorial. Se carga DESPUÉS de music.js.
S.cfg=Object.assign({mus:.8,sfx:1,bs:1,bo:.85,lefty:0,vib:1,intro:0,seen:{}},S.cfg||{});
const mShow=h=>{$('#ui').innerHTML=h};
const STORY=[
 {a:'👑',h:'Valdora',t:'Hace mil años, la Corona de Brasas mantenía encendido el reino de Valdora.'},
 {a:'🌑',t:'Una noche la corona se quebró en tres fragmentos. La ceniza cubrió las tierras y los monstruos despertaron.'},
 {a:'🗝️',t:'El Rey Limo guarda el primero en la Cripta Olvidada. El Hechicero Umbrío esconde el segundo en el Bosque Sombrío. El Dragón Ígneo duerme sobre el tercero, en el Cráter de Fuego.'},
 {a:'🛡️',t:'Tú eres el último Guardián. Derrota a los tres, forja tu equipo y vuelve a encender el reino.'}];
const BTXT=['El Rey Limo se deshace y deja caer el primer fragmento de la corona. Aún quedan dos.',
 'El Hechicero Umbrío se desvanece. El segundo fragmento brilla en tus manos. El Cráter de Fuego te espera.',
 'El Dragón Ígneo ruge por última vez. Los tres fragmentos se unen y la Corona de Brasas vuelve a arder. ¡Valdora está salvada!'];
const TUT=[
 {a:'🕹️',h:'Moverte',t:'Arrastra el dedo en la mitad izquierda de la pantalla. Mientras más lejos arrastres, más rápido corres.'},
 {a:'⚔️',h:'Atacar',t:'Mantén pulsado ⚔. Tu héroe apunta solo al enemigo más cercano.'},
 {a:'➤',h:'Esquivar',t:'Pulsa ➤ para rodar. Eres invulnerable un instante: úsalo contra balas y embestidas.'},
 {a:'✦',h:'Nova',t:'✦ cuesta 40 de energía (barra azul). Daña a todo lo cercano y destruye proyectiles.'},
 {a:'🐉',h:'Jefes',t:'En los niveles 3, 6 y 9 te espera un jefe. Una franja roja avisa que va a embestir.'},
 {a:'💎',h:'Botín',t:'Los jefes sueltan objetos y fragmentos de 5 rarezas: común, poco común, raro, épico y legendario.'},
 {a:'🔨',h:'Herrería',t:'Gasta monedas y fragmentos para mejorar daño, salud, defensa, velocidad y Nova. Desmonta objetos que no uses para conseguir más fragmentos.'},
 {a:'⚙️',h:'Ajustes',t:'En la pausa puedes cambiar el volumen, el tamaño de los botones y el modo zurdo.'}];
let PG=null,mBack=null;
function mPager(pages,done,i){i=i||0;const p=pages[i],last=i==pages.length-1;PG={pages,done,i};
 mShow(`<div class="modal"><div class="pg">${p.h?`<h1>${p.h}</h1>`:''}<div class="art">${p.a}</div><p>${p.t}</p></div><div class="row" style="align-items:center;justify-content:center;width:100%"><button class="btn alt" data-m="pv"${i?'':' disabled'}>◀</button><span>${i+1}/${pages.length}</span><button class="btn" data-m="nx">${last?'Listo':'▶'}</button></div></div>`)}
const mProg=()=>S.st.clears>0||S.lvl>1||S.inv.length>1||S.coins!=30;
function mTitle(){G=null;['#hud','#ctl'].forEach(s=>$(s).classList.add('hide'));Music.play('hub');
 mShow(`<div class="title"><div class="tt"><h1>Reino de<br>Cenizas</h1><p>La Corona de Brasas se apagó…</p></div><div class="menu"><button class="btn" data-m="play">${mProg()?'▶ Continuar':'▶ Jugar'}</button>${mProg()?'<button class="btn alt" data-m="new">Nueva partida</button>':''}<button class="btn alt" data-m="set">⚙ Ajustes</button></div></div>`)}
function mSetHTML(){return`<div class="set">${[['mus','🎵 Música',0,1,.05],['sfx','🔊 Efectos',0,1,.05],['bs','🎮 Tamaño de botones',.7,1.4,.05],['bo','◐ Opacidad de botones',.3,1,.05]].map(([k,n,a,b,s])=>`<label>${n}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${S.cfg[k]}"></label>`).join('')}<label class="sw">✋ Modo zurdo (joystick a la derecha)<input type="checkbox" data-k="lefty"${S.cfg.lefty?' checked':''}></label><label class="sw">📳 Vibración<input type="checkbox" data-k="vib"${S.cfg.vib?' checked':''}></label></div>`}
function mSettings(back){mBack=back;mShow(`<div class="modal"><h1>Ajustes</h1>${mSetHTML()}<button class="btn" data-m="back">Volver</button></div>`)}
function mPause(){mShow(`<div class="modal tr"><h1>Pausa</h1>${mSetHTML()}<div class="row" style="justify-content:center"><button class="btn" data-a="resume">Continuar</button><button class="btn alt" data-m="tutp">❓ Cómo jugar</button><button class="btn alt" data-a="quit">Salir</button></div></div>`)}
function mApply(){const c=S.cfg,s=document.documentElement.style;s.setProperty('--bs',c.bs);s.setProperty('--bo',c.bo);$('#ctl').classList.toggle('lefty',!!c.lefty)}
function mPlay(){if(!S.cfg.intro){S.cfg.intro=1;save();mStory(STORY,()=>mPager(TUT,()=>hub('map')),{k:'title'})}else hub('map')}
$('#ui').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;sfx(500,.04,'triangle');
 const A={play:mPlay,story:()=>mPager(STORY,mTitle),tut:()=>mPager(TUT,mTitle),tutp:()=>mPager(TUT,mPause),set:()=>mSettings(mTitle),sethub:()=>mSettings(()=>hub()),title:mTitle,back:()=>mBack(),
  new:()=>mShow('<div class="modal"><h1>¿Nueva partida?</h1><div>Se borrará todo tu progreso.</div><div class="row"><button class="btn alt" data-m="title">Cancelar</button><button class="btn" data-m="yes">Borrar y empezar</button></div></div>'),
  yes:()=>{const c=S.cfg;S=fresh();S.cfg=Object.assign(c,{intro:0,seen:{},epi:0});save();mTitle()},
  pv:()=>mPager(PG.pages,PG.done,PG.i-1),nx:()=>PG.i>=PG.pages.length-1?PG.done():mPager(PG.pages,PG.done,PG.i+1)};
 if(A[m])A[m]()});
$('#ui').addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;S.cfg[k]=e.target.type=='checkbox'?(e.target.checked?1:0):+e.target.value;mApply();save();if(k=='sfx')sfx(600,.08,'triangle')});
// efectos con volumen ajustable
sfx=function(f,d,t){const v=.05*S.cfg.sfx;if(S.mute||v<.001)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g2=ac.createGain(),n=ac.currentTime;o.type=t||'sine';o.frequency.value=f;g2.gain.setValueAtTime(v,n);g2.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g2);g2.connect(ac.destination);o.start();o.stop(n+d)}catch(e){}};
if(navigator.vibrate){const vb=navigator.vibrate.bind(navigator);navigator.vibrate=x=>S.cfg.vib?vb(x):0}
// enganches con el juego
pause=function(on){if(!G||G.over)return;G.pause=on;G.held={};if(on)mPause();else mShow('');Music.duck(on)};
let CS=null;
const CUT={
 1:[{h:'Nivel 1 · Cripta Olvidada',t:'Entras en la Cripta Olvidada. El aire huele a ceniza y algo se arrastra en la oscuridad.'}],
 2:[{h:'Nivel 2 · Cripta Olvidada',t:'Los muertos no descansan. Huesos y sombras custodian el camino hacia el Rey Limo.'}],
 3:[{h:'Nivel 3 · El Rey Limo',t:'Sobre un trono de baba, el Rey Limo te espera. El primer fragmento brilla en su corona.'},{t:'«¡Nadie se lleva mi tesoro, Guardián!»'}],
 4:[{h:'Nivel 4 · Bosque Sombrío',t:'Dejas la cripta atrás. El Bosque Sombrío susurra tu nombre entre las raíces.'}],
 5:[{h:'Nivel 5 · Bosque Sombrío',t:'Los gólems de piedra despiertan. La magia del Hechicero Umbrío los guía hacia ti.'}],
 6:[{h:'Nivel 6 · El Hechicero Umbrío',t:'El Hechicero flota entre las sombras. El segundo fragmento late dentro de su orbe.'},{t:'«La corona es mía. Ven, Guardián, y apágate con ella.»'}],
 7:[{h:'Nivel 7 · Cráter de Fuego',t:'El Cráter de Fuego arde bajo tus pies. Cada paso te acerca al último fragmento.'}],
 8:[{h:'Nivel 8 · Cráter de Fuego',t:'La lava ilumina un camino de huesos. El dragón sabe que vienes.'}],
 9:[{h:'Nivel 9 · El Dragón Ígneo',t:'El Dragón Ígneo despierta sobre el último fragmento. Es la batalla final por Valdora.'},{t:'El suelo tiembla. Respira hondo, Guardián: todo termina aquí.'}]};
const EPI=[{h:'La Corona de Brasas',t:'Los tres fragmentos se unen en tus manos y la corona estalla en luz.'},{t:'La ceniza se disipa. Los campos reverdecen y Valdora despierta de su largo invierno.'},{t:'El reino te recordará como el Guardián que devolvió el fuego. Pero siempre habrá nuevas sombras…'}];
function mStory(pages,done,kind){if(CS)clearInterval(CS.iv);CS={pages,i:0,done,kind,txt:'',n:0};['#hud','#ctl'].forEach(x=>$(x).classList.add('hide'));Music.play('hub');mPg()}
function mPg(){const p=CS.pages[CS.i];CS.txt=p.t;CS.n=0;
 mShow(`<div class="cut"><div class="cthead">${p.h||''}</div><div class="ctbox"><p id="ctp"></p><span class="ctn">Toca para continuar ▶</span></div><button class="skip" data-m="skip">Saltar ⏭</button></div>`);
 clearInterval(CS.iv);CS.iv=setInterval(()=>{if(!CS)return;CS.n+=2;const el=$('#ctp');if(el)el.textContent=CS.txt.slice(0,CS.n);if(CS.n>=CS.txt.length)clearInterval(CS.iv)},30)}
function mEnd(){if(!CS)return;clearInterval(CS.iv);const d=CS.done;CS=null;d()}
function mNext(){if(!CS)return;if(CS.n<CS.txt.length){CS.n=CS.txt.length;$('#ctp').textContent=CS.txt;clearInterval(CS.iv);return}if(++CS.i>=CS.pages.length)mEnd();else mPg()}
$('#ui').addEventListener('click',e=>{if(!CS||!e.target.closest('.cut'))return;sfx(400,.05,'triangle');if(e.target.closest('[data-m="skip"]'))mEnd();else mNext()});
{const _h=hub,_s=start,_e=end;
 hub=function(t){_h(t);const tp=$('#ui .top');if(tp)tp.insertAdjacentHTML('beforeend','<button data-m="sethub">⚙</button><button data-m="title">⌂</button>')};
 const go=n=>{_s(n);if(n==1&&S.st.clears==0){fl(W*.27,H*.62,'Arrastra aquí para moverte','#fff',5);fl(W*.74,H*.42,'⚔ ataca · ➤ esquiva · ✦ Nova','#fff',5)}};
 start=function(n){if(S.cfg.seen[n]){go(n);return}S.cfg.seen[n]=1;save();const L=LV[n-1];G=null;mStory(CUT[n],()=>go(n),{k:'cut',b:L.b,boss:L.boss})};
 end=function(w){_e(w);const L=G&&G.L;if(!w||!L)return;
  if(L.boss>=0){const h=document.querySelector('#ui .modal h1');if(h)h.insertAdjacentHTML('afterend','<p class="story">'+BTXT[L.boss]+'</p>')}
  if(L.n==9&&!S.cfg.epi){S.cfg.epi=1;save();const html=$('#ui').innerHTML;setTimeout(()=>{if(G&&G.over&&!CS)mStory(EPI,()=>mShow(html),{k:'title'})},2800)}}}
mApply();mTitle();
