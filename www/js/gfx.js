'use strict';
// Gráficos mejorados. Se carga DESPUÉS de game.js y reemplaza su función draw().
let BGc=null,BGk='';
const ACC=['#5a4a8a','#3f8f4f','#ff7a30'];
function xBG(){const B=BIOMES[G.L.b],c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 let s=G.L.b*97+13;const rn=()=>(s=(s*16807)%2147483647)/2147483647,T=56;
 x.fillStyle=B.bg;x.fillRect(0,0,W,H);
 for(let i=0;i*T<W;i++)for(let j=0;j*T<H;j++){const v=rn();x.fillStyle=(v>.5?'rgba(255,255,255,':'rgba(0,0,0,')+(.02+v*.05)+')';x.fillRect(i*T+1,j*T+1,T-2,T-2);
  if(rn()<.16){x.strokeStyle=ACC[G.L.b];x.globalAlpha=.55;x.lineWidth=2;x.beginPath();const px=i*T+rn()*T,py=j*T+rn()*T;
   for(let k=0;k<3;k++){const a=G.L.b==1?-1.57+rn()-.5:rn()*6.3,l=5+rn()*9;x.moveTo(px+k*4,py);x.lineTo(px+k*4+Math.cos(a)*l,py+Math.sin(a)*l)}x.stroke();x.globalAlpha=1}}
 const m=Math.min(W,H),gr=x.createRadialGradient(W/2,H/2,m*.3,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.7)');x.fillStyle=gr;x.fillRect(0,0,W,H);
 x.strokeStyle=ACC[G.L.b];x.globalAlpha=.6;x.lineWidth=4;x.strokeRect(2,2,W-4,H-4);return c}
function xSh(x,y,r){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+r*.8,r*.9,r*.35,0,0,7);g.fill()}
function xEyes(x,y,w,lx,ly){for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.arc(x+s*w*.32,y,w*.2,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+s*w*.32+lx*w*.07,y+ly*w*.07,w*.1,0,7);g.fill()}}
function xSlime(r,c,lx,ly,ph){const s=Math.sin(G.t*6+ph)*.08;g.save();g.scale(1-s,1+s);g.fillStyle=c;g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;
 g.beginPath();g.ellipse(0,r*.1,r,r*.9,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-r*.35,-r*.45,r*.28,r*.16,-.5,0,7);g.fill();xEyes(0,-r*.1,r*.9,lx,ly);g.restore()}
function xE(e){const p=G.p,t=G.t,r=e.r,a=Math.atan2(p.y-e.y,p.x-e.x),lx=Math.cos(a),ly=Math.sin(a),bat=e.k=='bat',c=e.d.c;
 xSh(e.x,e.y+(bat?8:0),r);g.save();g.translate(e.x,e.y+(bat?-6-Math.abs(Math.sin(t*8+e.ph))*6:0));
 if(e.b){const gr=g.createRadialGradient(0,0,r*.5,0,0,r*2.2);gr.addColorStop(0,c+'66');gr.addColorStop(1,c+'00');g.fillStyle=gr;g.beginPath();g.arc(0,0,r*2.2,0,7);g.fill()}
 g.lineWidth=2;g.strokeStyle='rgba(0,0,0,.45)';
 if(e.k=='slime')xSlime(r,c,lx,ly,e.ph);
 else if(e.k=='skel'){g.fillStyle='#cfcab4';g.fillRect(-r*.5,-r*.1,r,r*.9);g.strokeStyle='#4a463a';g.beginPath();for(let i=0;i<3;i++){g.moveTo(-r*.5,r*.1+i*r*.25);g.lineTo(r*.5,r*.1+i*r*.25)}g.stroke();
  g.fillStyle=c;g.beginPath();g.arc(0,-r*.45,r*.6,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(-r*.22+lx*2,-r*.5,r*.15,0,7);g.arc(r*.22+lx*2,-r*.5,r*.15,0,7);g.fill();
  g.strokeStyle='#8a5a2b';g.lineWidth=3;g.beginPath();g.arc(0,0,r+6,a-.8,a+.8);g.stroke();g.strokeStyle='#ddd';g.lineWidth=1;g.beginPath();g.moveTo(Math.cos(a-.8)*(r+6),Math.sin(a-.8)*(r+6));g.lineTo(Math.cos(a+.8)*(r+6),Math.sin(a+.8)*(r+6));g.stroke()}
 else if(bat){const w=Math.sin(t*14+e.ph)*.6;g.fillStyle='#6b4aa0';for(const s of[-1,1]){g.beginPath();g.moveTo(s*3,0);g.lineTo(s*r*2.2,-r*(.6+w));g.lineTo(s*r*1.5,r*.5);g.lineTo(s*r*.8,r*.8);g.closePath();g.fill()}
  g.fillStyle=c;g.beginPath();g.ellipse(0,0,r*.8,r,0,0,7);g.fill();g.beginPath();g.moveTo(-r*.6,-r*.6);g.lineTo(-r*.4,-r*1.3);g.lineTo(-r*.1,-r*.8);g.moveTo(r*.6,-r*.6);g.lineTo(r*.4,-r*1.3);g.lineTo(r*.1,-r*.8);g.fill();
  g.fillStyle='#ff4040';g.beginPath();g.arc(-r*.3,-r*.1,2.2,0,7);g.arc(r*.3,-r*.1,2.2,0,7);g.fill()}
 else if(e.k=='golem'){g.fillStyle='#7d7d8a';g.fillRect(-r*.8,-r*.6,r*1.6,r*1.5);g.strokeRect(-r*.8,-r*.6,r*1.6,r*1.5);g.fillStyle='#6a6a77';g.beginPath();g.arc(-r*.95,-r*.1,r*.45,0,7);g.arc(r*.95,-r*.1,r*.45,0,7);g.fill();
  g.fillStyle='#5d5d6a';g.fillRect(-r*.45,-r*1.1,r*.9,r*.6);g.fillStyle='#ffb347';g.fillRect(-r*.3,-r*.95,r*.2,r*.14);g.fillRect(r*.1,-r*.95,r*.2,r*.14);
  g.strokeStyle='#4a4a55';g.beginPath();g.moveTo(-r*.3,0);g.lineTo(-r*.1,r*.3);g.lineTo(-r*.3,r*.6);g.moveTo(r*.4,-r*.2);g.lineTo(r*.2,r*.2);g.stroke()}
 else if(e.bi==0){xSlime(r,c,lx,ly,e.ph);g.fillStyle='#ffd34d';g.beginPath();g.moveTo(-r*.5,-r*.7);g.lineTo(-r*.5,-r*1.2);g.lineTo(-r*.25,-r*.95);g.lineTo(0,-r*1.3);g.lineTo(r*.25,-r*.95);g.lineTo(r*.5,-r*1.2);g.lineTo(r*.5,-r*.7);g.closePath();g.fill();g.stroke()}
 else if(e.bi==1){g.translate(0,Math.sin(t*3)*4);g.fillStyle=c;g.beginPath();g.moveTo(0,-r*.3);g.lineTo(r*.95,r);g.lineTo(-r*.95,r);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1a1030';g.beginPath();g.arc(0,-r*.15,r*.38,0,7);g.fill();g.fillStyle='#7dffea';g.beginPath();g.arc(-r*.14+lx*2,-r*.15,2.5,0,7);g.arc(r*.14+lx*2,-r*.15,2.5,0,7);g.fill();
  g.fillStyle='#5a2aa8';g.beginPath();g.moveTo(0,-r*1.5);g.lineTo(r*.6,-r*.45);g.lineTo(-r*.6,-r*.45);g.closePath();g.fill();g.beginPath();g.ellipse(0,-r*.45,r*.8,r*.16,0,0,7);g.fill();
  g.fillStyle='#7dffea';g.beginPath();g.arc(r*1.1,0,6+Math.sin(t*6)*2,0,7);g.fill()}
 else{const f=Math.sin(t*5)*.4;g.strokeStyle='rgba(0,0,0,.4)';g.fillStyle='#a8321c';for(const s of[-1,1]){g.beginPath();g.moveTo(s*r*.4,-r*.2);g.lineTo(s*r*1.8,-r*(.9+f));g.lineTo(s*r*1.3,r*.3);g.closePath();g.fill()}
  g.strokeStyle=c;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(0,r*.4);g.lineTo(-lx*r*1.5,-ly*r*1.5+r*.4);g.stroke();g.lineWidth=2;g.strokeStyle='rgba(0,0,0,.4)';
  g.fillStyle=c;g.beginPath();g.ellipse(0,0,r*.85,r,0,0,7);g.fill();g.stroke();g.fillStyle='#ffb27a';g.beginPath();g.ellipse(0,r*.15,r*.45,r*.6,0,0,7);g.fill();
  const hx=lx*r*.7,hy=ly*r*.7;g.fillStyle=c;g.beginPath();g.arc(hx,hy,r*.5,0,7);g.fill();g.stroke();g.fillStyle='#f5e6c8';g.beginPath();g.moveTo(hx-r*.35,hy-r*.35);g.lineTo(hx-r*.5,hy-r*.8);g.lineTo(hx-r*.1,hy-r*.45);g.moveTo(hx+r*.35,hy-r*.35);g.lineTo(hx+r*.5,hy-r*.8);g.lineTo(hx+r*.1,hy-r*.45);g.fill();
  g.fillStyle=e.tele>0?'#ff9a2a':'#ffe14d';g.beginPath();g.arc(hx-r*.18,hy-r*.05,3,0,7);g.arc(hx+r*.18,hy-r*.05,3,0,7);g.fill()}
 if(e.h>0){g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(0,0,r,0,7);g.fill()}
 g.restore();
 if(!e.b&&e.hp<e.mhp){g.fillStyle='#000b';g.fillRect(e.x-r,e.y-r-14,r*2,5);g.fillStyle='#e8453c';g.fillRect(e.x-r+1,e.y-r-13,(r*2-2)*e.hp/e.mhp,3)}}
function xP(){const p=G.p,t=G.t,r=p.r,mv=G.mx||G.my,bob=mv?Math.sin(t*14)*2:Math.sin(t*3),a=Math.atan2(p.fy,p.fx);
 if(p.dash>0)for(let i=1;i<4;i++){g.fillStyle='rgba(78,168,255,'+(.22-i*.05)+')';g.beginPath();g.arc(p.x-p.dx*i*11,p.y-p.dy*i*11,r,0,7);g.fill()}
 xSh(p.x,p.y,r);g.save();g.globalAlpha=p.inv>0&&Math.floor(t*20)%2?.45:1;g.translate(p.x,p.y+bob*.6);
 g.fillStyle='#8a1f3a';g.beginPath();g.moveTo(-r*.7,-r*.3);g.lineTo(r*.7,-r*.3);g.lineTo(-p.fx*r*1.7+r*.5,-p.fy*r*1.2+r*1.1);g.lineTo(-p.fx*r*1.7-r*.5,-p.fy*r*1.2+r*1.1);g.closePath();g.fill();
 g.fillStyle=p.hit>0?'#fff':'#3a7bd5';g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=2;g.beginPath();g.ellipse(0,r*.15,r*.85,r*.95,0,0,7);g.fill();g.stroke();
 g.fillStyle='#c9a24a';g.fillRect(-r*.8,r*.2,r*1.6,3);
 g.fillStyle='#f1c9a0';g.beginPath();g.arc(0,-r*.55,r*.6,0,7);g.fill();g.stroke();g.fillStyle='#b9c4d6';g.beginPath();g.arc(0,-r*.65,r*.65,3.3,6.1);g.fill();
 g.fillStyle='#111';g.beginPath();g.arc(-r*.2+p.fx*2,-r*.5+p.fy,1.8,0,7);g.arc(r*.2+p.fx*2,-r*.5+p.fy,1.8,0,7);g.fill();
 const sw=p.sl>0?((.15-p.sl)/.15*1.8-.9):0,sa=a+sw,cx=Math.cos(sa),cy=Math.sin(sa);
 g.lineCap='round';g.strokeStyle='#e8f0ff';g.lineWidth=4;g.beginPath();g.moveTo(cx*8,cy*8);g.lineTo(cx*34,cy*34);g.stroke();
 g.strokeStyle='#c9a24a';g.lineWidth=3;g.beginPath();g.moveTo(cx*8-cy*5,cy*8+cx*5);g.lineTo(cx*8+cy*5,cy*8-cx*5);g.stroke();g.restore()}
function draw(){if(!G){g.fillStyle='#14101f';g.fillRect(0,0,W,H);return}
 const k=G.L.b+'_'+W+'_'+H,p=G.p,t=G.t,a=Math.atan2(p.fy,p.fx);if(BGk!=k){BGc=xBG();BGk=k}
 g.save();if(p.hit>0)g.translate(rnd(-3,3),rnd(-3,3));g.drawImage(BGc,0,0);
 if(p.nv>0){const f=1-p.nv/.35,rr=120*f+10;g.fillStyle='rgba(120,200,255,'+.25*(1-f)+')';g.beginPath();g.arc(p.x,p.y,rr,0,7);g.fill();g.strokeStyle='rgba(190,235,255,'+(1-f)+')';g.lineWidth=6;g.stroke();g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,rr*.7,0,7);g.stroke()}
 for(const e of G.E)if(e.tele>0){const d=Math.hypot(p.x-e.x,p.y-e.y)||1;g.lineCap='round';g.strokeStyle='rgba(255,50,50,'+(.2+Math.sin(t*30)*.1)+')';g.lineWidth=e.r*1.2;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+(p.x-e.x)/d*330,e.y+(p.y-e.y)/d*330);g.stroke()}
 const L=G.E.slice();L.push(p);L.sort((u,v)=>u.y-v.y);for(const o of L)o===p?xP():xE(o);
 for(const b of G.B){g.fillStyle='rgba(255,140,40,.3)';g.beginPath();g.arc(b.x,b.y,b.r+5,0,7);g.fill();g.strokeStyle='rgba(255,170,60,.5)';g.lineWidth=4;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx*.05,b.y-b.vy*.05);g.stroke();g.fillStyle='#ffb347';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,b.r*.4,0,7);g.fill()}
 if(p.sl>0){const f=p.sl/.15;g.lineCap='round';g.strokeStyle='rgba(255,255,255,'+f+')';g.lineWidth=3+7*f;g.beginPath();g.arc(p.x,p.y,56,a-.95,a+.95);g.stroke();g.strokeStyle='rgba(120,200,255,'+f*.8+')';g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,46,a-.8,a+.8);g.stroke()}
 for(const q of G.P){g.globalAlpha=Math.min(1,q.t*2.2);g.fillStyle=q.c;const s=2+q.t*6;g.fillRect(q.x-s/2,q.y-s/2,s,s)}g.globalAlpha=1;
 g.textAlign='center';g.lineJoin='round';for(const f of G.F){g.font='bold '+(String(f.s).length>5?19:15)+'px Georgia';g.globalAlpha=Math.min(1,f.t*2);g.lineWidth=3;g.strokeStyle='#000';g.strokeText(f.s,f.x,f.y);g.fillStyle=f.c;g.fillText(f.s,f.x,f.y)}g.globalAlpha=1;
 g.restore();
 if(p.hp<G.st.hp*.3&&p.hp>0){const m=Math.max(W,H),gr=g.createRadialGradient(W/2,H/2,m*.25,W/2,H/2,m*.7);gr.addColorStop(0,'rgba(200,0,0,0)');gr.addColorStop(1,'rgba(200,0,0,'+(.25+Math.sin(t*6)*.1)+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 if(jo){g.fillStyle='rgba(0,0,0,.25)';g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;g.beginPath();g.arc(jo.x,jo.y,50,0,7);g.fill();g.stroke();g.fillStyle='rgba(242,185,75,.7)';g.beginPath();g.arc(jo.cx,jo.cy,22,0,7);g.fill();g.stroke()}}
