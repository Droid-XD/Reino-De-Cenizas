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
draw=function(){if(CS){xCut();return}if(!G){xTitle();return}_drawG();xFX()};

function xHero(hx,hy,s,t){const bob=Math.abs(Math.sin(t*5))*3*s,fl=Math.sin(t*3)*6*s;g.fillStyle='#07040c';
 g.beginPath();g.moveTo(hx-8*s,hy-70*s-bob);g.lineTo(hx-50*s+fl,hy-10*s);g.lineTo(hx+10*s,hy-8*s);g.fill();
 g.beginPath();g.ellipse(hx,hy-40*s-bob,16*s,32*s,0,0,7);g.fill();g.beginPath();g.arc(hx,hy-82*s-bob,12*s,0,7);g.fill();
 g.strokeStyle='#07040c';g.lineWidth=5*s;g.beginPath();g.moveTo(hx+8*s,hy-55*s-bob);g.lineTo(hx+36*s,hy-70*s-bob);g.stroke();
 g.strokeStyle='#ffd9a0';g.lineWidth=3*s;g.beginPath();g.moveTo(hx+36*s,hy-70*s-bob);g.lineTo(hx+66*s,hy-60*s-bob+Math.sin(t*4)*3);g.stroke()}
function xCut(){const k=CS.kind;if(k.k=='title'){xTitle();return}
 const t=performance.now()/1000,m=Math.min(W,H),s=m/360,gy=H*.76,b=k.b,pg=CS.i,
 SK=[['#0e0a1c','#2a1840','#5a3a8a'],['#06140d','#12402a','#3a7a4a'],['#1a0606','#5a1a10','#d05a20']][b],sky=g.createLinearGradient(0,0,0,H);
 sky.addColorStop(0,SK[0]);sky.addColorStop(.7,SK[1]);sky.addColorStop(1,SK[2]);g.fillStyle=sky;g.fillRect(0,0,W,H);
 g.fillStyle=b==2?'rgba(255,120,40,.55)':'rgba(240,230,200,.8)';g.beginPath();g.arc(W*.2,H*.2,m*.07,0,7);g.fill();
 for(let i=0;i<4;i++){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(((t*(10+i*6)+i*300)%(W+400))-200,gy-30-i*20,400,26)}
 g.fillStyle='#0b0714';for(let i=0;i<9;i++){const x=i*W/8,h=m*(.12+((i*37)%5)*.05);
  if(b==1){g.beginPath();g.moveTo(x-18,gy);g.lineTo(x,gy-h*1.6);g.lineTo(x+18,gy);g.fill()}
  else if(b==0)g.fillRect(x-8,gy-h*1.3,16,h*1.3);
  else{g.beginPath();g.moveTo(x-34,gy);g.lineTo(x,gy-h);g.lineTo(x+34,gy);g.fill()}}
 g.fillStyle='#07040c';g.fillRect(0,gy,W,H-gy);
 const fx=W*.74,fy=gy-6*s,bob=Math.sin(t*2)*4*s,ec=['#7dff9a','#7dffea','#ffb02e'][Math.max(0,k.boss)];
 if(k.boss>=0){
  if(k.boss==0){g.beginPath();g.ellipse(fx,fy-45*s+bob,72*s,55*s,0,0,7);g.fill()}
  else if(k.boss==1){g.beginPath();g.moveTo(fx,fy-120*s+bob);g.lineTo(fx+58*s,fy);g.lineTo(fx-58*s,fy);g.fill();g.beginPath();g.moveTo(fx,fy-185*s+bob);g.lineTo(fx+40*s,fy-110*s+bob);g.lineTo(fx-40*s,fy-110*s+bob);g.fill()}
  else{for(const d of[-1,1]){g.beginPath();g.moveTo(fx,fy-70*s);g.lineTo(fx+d*125*s,fy-165*s+Math.sin(t*3)*12*s);g.lineTo(fx+d*80*s,fy);g.fill()}g.beginPath();g.ellipse(fx,fy-50*s,50*s,55*s,0,0,7);g.fill();g.beginPath();g.arc(fx-30*s,fy-110*s+bob,24*s,0,7);g.fill()}
  g.fillStyle=ec;g.globalAlpha=.6+Math.sin(t*4)*.4;const ey=k.boss==2?fy-112*s+bob:k.boss==1?fy-95*s+bob:fy-55*s+bob,ex=k.boss==2?fx-30*s:fx;
  g.beginPath();g.arc(ex-10*s,ey,4*s,0,7);g.arc(ex+10*s,ey,4*s,0,7);g.fill();g.globalAlpha=1;
  g.fillStyle='rgba(140,0,0,'+(.05+Math.sin(t*3)*.03)+')';g.fillRect(0,0,W,H)}
 else for(let i=0;i<4;i++){const x=W*(.56+i*.1),y=gy-4*s+Math.sin(t*3+i)*3,r=(13+i%2*4)*s;g.fillStyle='#07040c';g.beginPath();g.ellipse(x,y-r*.6,r,r*.8,0,0,7);g.fill();g.fillStyle='#ff4a4a';g.beginPath();g.arc(x-r*.3,y-r*.8,2*s,0,7);g.arc(x+r*.3,y-r*.8,2*s,0,7);g.fill()}
 xHero(W*(.14+Math.min(pg,3)*.03)+Math.sin(t*.8)*6,gy+14*s,s,t);
 g.fillStyle=EC[b];for(let i=0;i<26;i++){g.globalAlpha=.25+.3*Math.sin(t*2+i);g.beginPath();g.arc((i*97%W)+Math.sin(t+i)*10,((i*53-t*(15+i%5*6))%H+H)%H,1.4+i%3*.5,0,7);g.fill()}g.globalAlpha=1;
 const vg=g.createRadialGradient(W/2,H/2,m*.3,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
