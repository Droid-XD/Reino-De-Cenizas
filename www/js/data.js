'use strict';
const RAR=[{n:'Común',m:1},{n:'Poco común',m:1.5},{n:'Raro',m:2.2},{n:'Épico',m:3.2},{n:'Legendario',m:5}];
const BIOMES=[{n:'Cripta Olvidada',bg:'#1b1626',fl:'#271f3a'},{n:'Bosque Sombrío',bg:'#10261a',fl:'#1a3827'},{n:'Cráter de Fuego',bg:'#2b1210',fl:'#43201a'}];
const EN={
 slime:{n:'Limo',hp:20,dm:6,sp:55,r:13,c:'#5be37d',xp:5,co:2},
 skel:{n:'Esqueleto',hp:28,dm:8,sp:45,r:13,c:'#e8e4d0',xp:8,co:3},
 bat:{n:'Murciélago',hp:14,dm:5,sp:105,r:10,c:'#9a6bd6',xp:6,co:2},
 golem:{n:'Gólem',hp:90,dm:16,sp:32,r:20,c:'#8c8c99',xp:20,co:8}};
const BOSS=[
 {n:'Rey Limo',hp:450,dm:14,sp:42,r:34,c:'#3ddc84',xp:120,co:80},
 {n:'Hechicero Umbrío',hp:900,dm:18,sp:38,r:28,c:'#a259ff',xp:260,co:160},
 {n:'Dragón Ígneo',hp:1700,dm:24,sp:44,r:40,c:'#ff5a36',xp:500,co:300}];
const BD=[ // peso de rareza del objeto y fragmentos [rareza,cantidad]
 {w:[50,35,13,2,0],f:[[0,6],[1,3]]},
 {w:[10,35,35,17,3],f:[[1,4],[2,3],[3,1]]},
 {w:[0,10,35,35,20],f:[[2,4],[3,3],[4,2]]}];
const LV=Array.from({length:9},(_,i)=>{const n=i+1,pool=['slime'];
 if(n>=2)pool.push('skel');if(n>=3)pool.push('bat');if(n>=5)pool.push('golem');
 const boss=n%3==0?n/3-1:-1;
 return{n,b:Math.floor(i/3),boss,pool,cnt:boss>=0?4+n:4+n*2,sc:1+.22*i}});
const SLOTS={
 weapon:{ic:'⚔️',st:'dmg',b:5,nm:['Espada','Hacha','Daga','Maza'],sf:['del Alba','Carmesí','de Ceniza','Rúnica']},
 armor:{ic:'🛡️',st:'def',b:2,nm:['Coraza','Yelmo','Cota','Peto'],sf:['de Hierro','Umbría','Dracónica','Antigua']},
 acc:{ic:'💍',st:'spd',b:4,nm:['Anillo','Amuleto','Colgante','Talismán'],sf:['Veloz','Vital','del Viento','Arcano']}};
const STN={dmg:'Daño',def:'Defensa',hp:'Salud',spd:'% Velocidad'};
const SLN={weapon:'Arma',armor:'Armadura',acc:'Accesorio'};
const UPG={
 dmg:{n:'Daño',ic:'⚔️',d:'+3 de daño'},hp:{n:'Salud',ic:'❤️',d:'+20 de vida'},
 def:{n:'Defensa',ic:'🛡️',d:'+1.5 de defensa'},spd:{n:'Velocidad',ic:'👟',d:'+4% de velocidad'},
 skl:{n:'Habilidad Nova',ic:'✦',d:'+20% de poder de Nova'}};
const MAXU=8;
const upCost=l=>({c:30+25*l,r:Math.min(4,Math.floor((l+1)/2)),q:2+Math.floor(l/3)});
const GOALS=[
 {id:'m1',t:'Misión',n:'Derrota 20 enemigos',k:'kills',x:20,rw:40},
 {id:'m2',t:'Misión',n:'Supera 3 niveles',k:'clears',x:3,rw:60},
 {id:'m3',t:'Misión',n:'Derrota a un jefe',k:'bosses',x:1,rw:100},
 {id:'m4',t:'Misión',n:'Mejora 3 veces en la herrería',k:'forges',x:3,rw:80},
 {id:'m5',t:'Misión',n:'Usa Nova 10 veces',k:'skills',x:10,rw:50},
 {id:'a1',t:'Logro',n:'Cazador: 150 enemigos',k:'kills',x:150,rw:200},
 {id:'a2',t:'Logro',n:'Esquivador: 40 esquivas',k:'dodges',x:40,rw:120},
 {id:'a3',t:'Logro',n:'Matajefes: derrota 3 jefes',k:'bosses',x:3,rw:400},
 {id:'a4',t:'Logro',n:'Alcanza el nivel 10',k:'lvl',x:10,rw:300},
 {id:'a5',t:'Logro',n:'Maestro de forja: 15 mejoras',k:'forges',x:15,rw:350},
 {id:'a6',t:'Logro',n:'Campeón: completa los 9 niveles',k:'top',x:9,rw:500}];
function mkItem(slot,r){const s=SLOTS[slot],pk=a=>a[Math.floor(Math.random()*a.length)];
 let st=s.st,b=s.b;if(slot=='acc'&&Math.random()<.5){st='hp';b=15}
 return{id:Math.random().toString(36).slice(2,9),slot,r,st,v:Math.round(b*RAR[r].m*(.9+Math.random()*.25)),name:pk(s.nm)+' '+pk(s.sf)}}
