'use strict';
// Gráficos extra. Se carga DESPUÉS de gfx.js: envuelve draw() y añade la escena del título.
const TC=['#9a6bff','#a7ff7a','#ff8a3d'],EC=['#c9a6ff','#d8ff8a','#ffb066'];
let EMB=null;
function xFX(){const t=G.t,b=G.L.b,p=G.p;
 if(!EMB||EMB.b!=b||EMB.w!=W){EMB=[];for(let i=0;i<32;i++)EMB.push({x:rnd(0,W),y:rnd(0,H),s:rnd(.6,1.6),v:rnd(10,32),p:rnd(0,6)});EMB.b=b;EMB.w=W}
 for(const[x,y]of[[16,66],[W-16,66],[16,H-16],[W-16,H-16]]){const f=.85+Math.sin(t*9+x)*.15,gr=g.createRadialGradient(x,y,0,x,y,95*f);
  gr.addColorStop(0,TC[b]+'55');gr.addColorStop(1,TC[b]+'00');g.fillStyle=gr;g.fillRect(x-95,y-95,190,190);g.fillStyle='#ffe2a0';g.beginPath();g.arc(x,y,3*f,0,7);g.fill()}
 g.fillStyle=EC[b];for(const e of EMB){g.globalAlpha=.25+.3*Math.sin(t*3+e.p);g.beginPath();g.arc(e.x+Math.sin(t+e.p)*12,((e.y-t*e.v)%H+H)%H,e.s*2,0,7);g.fill()}g.globalAlpha=1;
 for(const e of G.E)if(e.h>.07){g.strokeStyle='rgba(255,255,255,'+e.h*8+')';g.lineWidth=3;g.beginPath();g.arc(e.x,e.y,e.r+(.1-e.h)*320,0,7);g.stroke()}
 const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,85);gr.addColorStop(0,'rgba(255,210,122,.2)');gr.addColorStop(1,'rgba(255,210,122,0)');g.fillStyle=gr;g.fillRect(p.x-85,p.y-85,170,170);
 if(p.nv>0){g.fillStyle='rgba(150,210,255,'+.14*p.nv/.35+')';g.fillRect(0,0,W,H)}
 if(G.boss&&t<2.4){g.globalAlpha=Math.min(1,(2.4-t)*1.5);g.font='bold 34px Georgia';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000';g.strokeText(BOSS[G.boss.bi].n,W/2,H*.3);g.fillStyle='#ffb347';g.fillText(BOSS[G.boss.bi].n,W/2,H*.3);g.globalAlpha=1}}
function xTitle(){const t=performance.now()/1000,m=Math.min(W,H),sky=g.createLinearGradient(0,0,0,H);
 sky.addColorStop(0,'#0e0a1c');sky.addColorStop(.6,'#3a1a30');sky.addColorStop(1,'#8a3a1c');g.fillStyle=sky;g.fillRect(0,0,W,H);
 const mg=g.createRadialGradient(W*.78,H*.25,0,W*.78,H*.25,m*.35);mg.addColorStop(0,'rgba(255,230,190,.35)');mg.addColorStop(1,'rgba(255,230,190,0)');g.fillStyle=mg;g.fillRect(0,0,W,H);
 g.fillStyle='#f3e6c4';g.beginPath();g.arc(W*.78,H*.25,m*.08,0,7);g.fill();
 g.fillStyle='#1c1028';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,H*.7-Math.abs(Math.sin(x*.011)*H*.16)-Math.sin(x*.03)*H*.03);g.lineTo(W,H);g.fill();
 const cx=W*.64,cy=H*.6,cw=W*.2,ch=H*.34;g.fillStyle='#0d0816';g.fillRect(cx,cy,cw,ch);
 for(const[ox,oh]of[[0,.5],[.4,.75],[.8,.55]]){const x=cx+cw*ox,w=cw*.22,h=ch*oh;g.fillRect(x,cy-h,w,h);g.beginPath();g.moveTo(x-3,cy-h);g.lineTo(x+w/2,cy-h-m*.1);g.lineTo(x+w+3,cy-h);g.fill()}
 g.fillStyle='#ffb347';for(let i=0;i<6;i++)if(Math.sin(t*2+i*2)>-.5)g.fillRect(cx+cw*(.1+i*.15),cy+ch*(.2+(i%2)*.3),5,8);
 for(let i=0;i<3;i++){const a=t*1.2+i*2.1,x=cx+cw*(.2+i*.3),y=cy-ch*1.05+Math.sin(a)*8;g.fillStyle='rgba(255,200,80,'+(.6+Math.sin(a*2)*.3)+')';g.beginPath();g.moveTo(x,y-9);g.lineTo(x+7,y+6);g.lineTo(x-7,y+6);g.fill()}
 g.fillStyle='#ff9a4a';for(let i=0;i<30;i++){g.globalAlpha=.3+.3*Math.sin(t*2+i);g.beginPath();g.arc((i*97%W)+Math.sin(t+i)*10,((i*53-t*(20+i%5*6))%H+H)%H,1.5+i%3*.5,0,7);g.fill()}g.globalAlpha=1;
 const hx=W*.2,hy=H*.9,s=m/360,fl=Math.sin(t*3)*6*s;g.fillStyle='#07040c';
 g.beginPath();g.moveTo(hx-8*s,hy-70*s);g.lineTo(hx-55*s+fl,hy-10*s);g.lineTo(hx+10*s,hy-8*s);g.fill();
 g.beginPath();g.ellipse(hx,hy-40*s,16*s,32*s,0,0,7);g.fill();g.beginPath();g.arc(hx,hy-82*s,12*s,0,7);g.fill();
 g.strokeStyle='#07040c';g.lineWidth=5*s;g.beginPath();g.moveTo(hx+8*s,hy-55*s);g.lineTo(hx+34*s,hy-100*s);g.stroke();
 g.strokeStyle='#ffd9a0';g.lineWidth=3*s;g.beginPath();g.moveTo(hx+34*s,hy-100*s);g.lineTo(hx+52*s,hy-150*s);g.stroke()}
const _drawG=draw;
draw=function(){if(!G){xTitle();return}_drawG();xFX()};
