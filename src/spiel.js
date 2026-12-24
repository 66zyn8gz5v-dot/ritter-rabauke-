/* ---------- Spielzustand ---------- */
let G={},mode='title',cam={x:0,y:0},useTouch=false;const key={};
const ULT=1.9,held=(x,y)=>({x,y,d:1,vx:0,vy:0,on:1,hp:maxHp(),inv:1.5,cy:0,jb:0,dj:0,hi:0,ht:0,hn:0,hit:null,bl:0,bt:9,ca:0,cw:0,cb:0,cp:0,wi:0,ri:0,ul:0,um:0,ne:0,ph:0,sq:0,dead:0,sx:x,sy:y,ck:null});
function start(i,demo,v=LV[i],modus=''){const L=bau(v),y=topY(L,3);G={L,i,v,modus,p:held(48,y),t:0,got:0,ko:0,hs:0,over:0,demo:!!demo,boss:L.en.find(e=>e.boss)||null,frei:0};cam.x=0;cam.y=y-VH*.68;stepMp(L,0);if(!demo){hud(true);$('boss').hidden=true;$('ruf').hidden=true;$('toast').hidden=true}}
let tt=0;function sag(t,s=2.2){if(G.demo)return;$('toast').textContent=t;$('toast').hidden=false;tt=s}
let rt=0;function ruf(a,b='',s=1.6){if(G.demo)return;const r=$('ruf');r.hidden=true;void r.offsetWidth;r.textContent=a;if(b){const m=document.createElement('small');m.textContent=b;r.append(m)}r.hidden=false;rt=s}
const teil=(x,y,n,c,v=120,g=260,l=.6,s=2)=>{for(let i=0;i<n&&G.L.pt.length<420;i++){const a=random()*6.3,q=v*(.3+random()*.7);G.L.pt.push({x,y,vx:cos(a)*q,vy:sin(a)*q-v*.3,g,l:l*(.6+random()*.5),c:Array.isArray(c)?c[floor(random()*c.length)]:c,s:random()<.3?s+1:s})}};
const FUNK=['#ffffff','#fff0a0','#ffb24a'],STAUB=['#f8ecca','#dcc08a','#c3b090'],FEU=['#fff0a0','#ffa83a','#e8562a'],GOLD=['#fff3c0','#f2b93b','#c9822a'],BLAU=['#ffffff','#bfe0ff','#6f95dc'];
const wort=(x,y,t,c='#fff')=>G.L.we.push({x,y,t,c,l:.8});
const stopp=s=>{G.hs=max(G.hs,calm?s*.5:s)},wackel=s=>{shake=max(shake,calm?s*.3:s)};
function mut(n){const p=G.p;if(p.ul>0||p.um>=100||G.demo)return;p.um=min(100,p.um+n);if(p.um>=100){FX.bereit();sag(useTouch?'Heldenmut voll! Drück den Schwert-Blitz.':'Heldenmut voll! Drück R für das Riesenschwert.')}}
function stepMp(L,dt){for(const m of L.mp){m.t+=dt;const ox=m.px,oy=m.py;m.px=m.x+sin(m.t*1.1)*m.ax;m.py=m.y+sin(m.t*1.2)*m.ay;m.dx=ox==null?0:m.px-ox;m.dy=oy==null?0:m.py-oy}}

/* ---------- Treffer ---------- */
// Der Rabauke wird getroffen. Antwort: 'k' Konter, 'b' geblockt, 'h' getroffen, 0 nichts
function treff(x,n=1,o={}){const p=G.p;if(p.dead||p.inv>0||p.wi>0||p.ri>0||p.ul>0||G.over||G.zene)return 0;const vorn=o.rund||(sign(x-p.x)||p.d)===p.d;
 if(p.bl&&vorn){if(p.bt<(S.helm==='rabe'?.3:.2)){p.kt=.3;p.bt=9;G.kon=(G.kon||0)+1;FX.konter();stopp(.1);wackel(4);teil(p.x+p.d*14,p.y-14,18,FUNK,190,0,.4);wort(p.x,p.y-38,'Konter!','#fff0a0');mut(16);if(o.e){o.e.stun=o.e.boss?1.5:2;o.e.st=null;o.e.q=0}return'k'}
  if(!o.schwer){FX.block();teil(p.x+p.d*14,p.y-14,7,BLAU,110,0,.3);p.vx=-p.d*95;wackel(2);p.bg=.2;return'b'}n*=.5}
 if(S.helm==='glut'&&n>=1)n*=.5;p.hp=max(0,p.hp-(G.demo?0:n));p.inv=S.helm==='geist'?2.6:1.3;p.vx=-(sign(x-p.x)||1)*150;p.vy=-150;p.on=0;p.hi=0;FX.aua();stopp(.07);wackel(7);teil(p.x,p.y-14,14,['#cf4636','#fff','#cd7d62']);hud();if(p.hp<=0)stirb();return'h'}
function stirb(){const p=G.p;if(p.dead)return;if(S.helm==='knochen'&&!G.leb){G.leb=1;p.hp=ceil(maxHp()/2);p.inv=2.5;FX.konter();ruf('Aufgestanden!','Der Knochenhelm hat dich gerettet.',1.6);teil(p.x,p.y-14,50,['#fff','#f0ead8','#a98ad0'],220,0,.8,3);hud();return}p.dead=1.7;p.hp=0;p.vy=-240;p.vx=-p.d*50;p.wi=p.ri=p.ul=0;G.ko++;FX.ko();hud()}
function wieder(){if(G.modus){modusEnde();return}const p=G.p,c=p.ck;Object.assign(p,held(c?c.x:48,0),{ck:c,um:p.um});p.y=topY(G.L,colX(p.x));p.sx=p.x;p.sy=p.y;G.L.sh=[];G.L.bo=[];G.L.sl=[];if(G.boss){if(G.boss.an)G.bv=(G.bv||0)+1;const L=G.L,a=neu(G.v.boss,L.arena[1]-90,L.ay,{boss:1,an:0,ph:1});L.en=L.en.filter(e=>!e.boss&&!e.min);L.en.push(a);G.boss=a;G.sperr=0;$('boss').hidden=true}cam.x=clamp(p.x-VW*.4,0,max(0,G.L.end-VW));cam.y=p.y-VH*.68;hud()}
// Gegner bekommt Schaden. art: schwert, unten, bolzen, schild, wirbel, lanze, ult, welle, zurueck
function schaden(e,d,x,art){if(e.dead||e.tief||G.zene||e.boss&&!e.an)return false;const vorn=(sign(x-e.x)||1)===e.d;
 if(e.k==='r'&&!e.stun&&vorn&&'schwert bolzen welle'.includes(art)){FX.kling();teil(e.x+e.d*10,e.y-14,6,FUNK,120,0,.3);e.vx=-e.d*60;e.schutz=.3;if(art==='schwert')G.p.vx=-G.p.d*110;if(!G.tip){G.tip=1;sag('Er blockt! Konter ihn, spring drüber oder nimm den Wirbel.',3)}return false}
 if(e.boss){d=bossSchutz(e,d,x,art);if(!d)return false}else{if(e.stun)d*=1.5;if(art==='bolzen'&&S.helm==='spinne')e.stun=max(e.stun,1.4)}e.hp-=d;e.f=.1;e.vx=(sign(e.x-x)||1)*(e.boss?0:e.k==='v'?120:90);if(!e.boss){if(e.st==='hol'&&e.k!=='r')e.st=null;e.t=max(e.t,.35)}
 FX.treff();stopp(art==='ult'?.02:.05);wackel(2.5);teil(e.x,e.y-e.h*.55,8,FUNK,150,60,.35);if(art!=='ult')mut(e.boss?3.4:5);if(e.hp<=0)tot(e);return true}
function tot(e){if(e.boss){bossTot(e);return}e.dead=1;FX.plopp();stopp(.07);wackel(4);teil(e.x,e.y-e.h/2,22,{s:['#7ad05a','#b8f08a','#3d8a3a'],z:['#fff','#e8e0d0','#a89ab8'],j:['#8b99ad','#8a5a44','#7a5aa8'],v:['#7a5aa8','#a98ad0'],r:['#c3cedb','#8b99ad','#fff'],k:['#8ac05a','#8a5a34','#fff'],a:['#8ac05a','#4a7a4a','#fff'],w:['#8a5a44','#5c3a2c','#fff'],q:['#33283f','#cf4636'],n:['#fff','#bfe0ff'],b:['#8ac05a','#cf4636','#ffa83a'],y:['#7a5aa8','#f2b93b','#fff']}[e.k]||FUNK,170);mut(6);if(!e.min)muenzRegen(e.x,e.y-e.h/2,(e.k==='j'?8:e.k==='r'||e.k==='w'?5:'svq'.includes(e.k)?2:3)*(S.helm==='kobold'?2:1));else if(random()<.4)G.L.he.push({x:e.x,y:e.y-12})}
const muenzRegen=(x,y,n)=>{for(let i=0;i<n;i++)G.L.co.push({x,y,vx:(random()-.5)*130,vy:-130-random()*110,frei:.35,extra:1})};
const trifft=(e,x0,y0,x1,y1)=>e.x+e.w/2>x0&&e.x-e.w/2<x1&&e.y>y0&&e.y-e.h<y1;
// Alles in einem Rechteck treffen: Gegner, Kisten, Geschosse
function schlag(x0,y0,x1,y1,d,art,hit,sx){let n=0;const L=G.L;for(const e of[...L.en])if(!hit.has(e)&&trifftBoss(e,x0,y0,x1,y1)){hit.add(e);if(schaden(e,d,sx,art))n++}
 for(const k of L.kr)if(!k.weg&&!hit.has(k)&&k.x+T>x0&&k.x<x1&&k.y+T>y0&&k.y<y1){hit.add(k);kaputt(k);n++}
 for(const s of L.sh)if(!s.gut&&s.x>x0-4&&s.x<x1+4&&s.y>y0-4&&s.y<y1+4&&!s.welle&&!s.fest)zurueck(s);return n}
function zurueck(s){s.gut=1;const b=G.boss;if(b&&b.an){const k=bossKopf(b),a=Math.atan2(k.y-s.y,k.x-s.x);s.vx=cos(a)*330;s.vy=sin(a)*330;s.g=0;s.l=3}else{s.vx=-s.vx*1.6;s.vy=-abs(s.vy)*.3;s.g=0;s.l=1.6}FX.kling();teil(s.x,s.y,8,FUNK,140,0,.3)}
function kaputt(k){if(k.weg)return;k.weg=1;if(k.k==='truhe'){FX.truhe();muenzRegen(k.x+8,k.y,12);if(random()<.6)G.L.he.push({x:k.x+8,y:k.y-6});teil(k.x+8,k.y+4,24,GOLD,160)}else{FX.kiste();muenzRegen(k.x+8,k.y+4,1+floor(random()*3));teil(k.x+8,k.y+8,16,['#a8744a','#7a4a2c','#c9935e'],150)}wackel(2)}

/* ---------- Der Ritter-Rabauke ---------- */
const KD={wi:()=>U('wirbel')>1?1.1:1.9,ca:()=>.75,cb:()=>.5,cp:()=>(U('pferd')>1?11:16)*(S.helm==='turnier'?.55:1)},SW=()=>1+U('schwert')*.5;
function stepHeld(dt){umhangSpur(G.p);const{p,L}=G,k=G.over||G.zene?{}:key;for(const q of['inv','ca','cw','cp','cb','sq','kt','bg','ht'])p[q]=max(0,(p[q]||0)-dt);p.kl=max(0,(p.kl||0)-dt);
 if(p.dead){p.dead-=dt;p.vy+=700*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;if(p.dead<=0)wieder();return}
 const druck={};for(const q of['j','s','w','a','b','u','p','k']){druck[q]=k[q]&&!p['o'+q];p['o'+q]=k[q]}
 if(druck.u&&p.um>=100&&!p.ri){p.ul=ULT;p.um=0;p.u0=new Set;p.u1=new Set;p.u2=new Set;p.hi=p.wi=0;p.vx=0;FX.ult();ruf('Riesenschwert!','',.9);$('toast').hidden=true}
 if(p.ul>0)return stepUlt(p,L,dt);
 if(druck.p&&U('pferd')&&!p.cp){p.ri=(U('pferd')>1?2.9:2.1)+(S.helm==='turnier'?.9:0);p.r0=p.ri;p.hi=p.wi=0;p.rh=new Set;p.vy=-140;FX.wiehern();teil(p.x,p.y-10,30,['#fff','#bfe0ff','#f2b93b'],160,0,.6)}
 if(p.ri>0)return stepRitt(p,L,k,dt);
 // Wirbel: unverwundbar durch alles hindurch
 if(druck.w&&U('wirbel')&&!p.cw){p.wi=.42;p.wh=new Set;p.wz=0;p.cw=KD.wi()+.42;p.hi=0;p.d=k.l?-1:k.r?1:p.d;FX.wirbel();teil(p.x,p.y-4,10,STAUB,120)}
 if(p.wi>0){p.wi-=dt;p.vx=p.d*265;p.vy=min(p.vy,30);p.wz+=dt;if(p.wz>.17){p.wz=0;p.wh.clear()}schlag(p.x-26,p.y-30,p.x+26,p.y+3,SW()*.8,'wirbel',p.wh,p.x);if(random()<.6)teil(p.x,p.y-2,1,STAUB,60);if(p.wi<=0){p.wi=0;p.vx=p.d*120;p.inv=max(p.inv,.15)}}
 // Schild
 const bl=k.k&&!p.hi&&!p.wi&&!L.bo.some(b=>b.schild);if(bl&&!p.bl)p.bt=0;p.bl=bl?1:0;p.bt+=dt;
 // Laufen
 const m=(k.r?1:0)-(k.l?1:0),V=p.bl?46:132,A=p.on?1150:820;if(!p.wi){if(m){if(!p.hi&&!p.bl)p.d=m;p.vx+=clamp(m*V-p.vx,-A*dt,A*dt)}else p.vx-=clamp(p.vx,-(p.on?1000:380)*dt,(p.on?1000:380)*dt)}
 // Springen
 p.cy=p.on?.1:max(0,p.cy-dt);p.jb=druck.j?.12:max(0,p.jb-dt);if(p.jb>0&&p.cy>0){p.vy=-318;p.on=0;p.cy=p.jb=0;p.dj=0;p.sq=-.12;FX.sprung();teil(p.x,p.y,6,STAUB,70)}else if(druck.j&&!p.on&&p.cy<=0&&U('stiefel')&&!p.dj){p.dj=1;p.vy=-290;p.jb=0;FX.sprung2();teil(p.x,p.y,12,['#fff','#bfe0ff'],110)}
 if(!k.j&&p.vy<-110&&!p.fe)p.vy+=1500*dt;p.vy=min(430,p.vy+880*dt);if(p.vy>0)p.fe=0;if(S.helm==='schwinge'&&k.j&&p.vy>62&&!p.hi){p.vy=62;if(random()<.3)teil(p.x,p.y-8,1,BLAU,30,-20,.4)}if(S.helm==='zauber')mut(dt*2.4);if(p.ne>0){p.ne-=dt;p.vx*=1-min(1,dt*9)}
 if(S.helm==='schleim'&&p.vy>40&&!p.hi)for(const e of L.en)if(!e.boss&&!e.tief&&abs(e.x-p.x)<e.w/2+6&&p.y>e.y-e.h-2&&p.y<e.y-e.h+12){schaden(e,SW()*1.5,p.x,'unten');p.vy=-290;p.fe=1;p.dj=0;p.inv=max(p.inv,.2);FX.sprung2();break}
 // Schwert: drei Schlaege nacheinander, in der Luft ueber Gegnern nach unten
 if(druck.s)p.sb=.16;p.sb=max(0,(p.sb||0)-dt);if(p.sb>0&&!p.hi&&!p.wi&&!p.bl){p.sb=0;const unten=!p.on&&(k.dn||p.vy>-60&&L.en.some(e=>!e.dead&&abs(e.x-p.x)<e.w/2+9&&e.y-e.h>p.y-10&&e.y-e.h<p.y+44));p.hn=unten?3:p.ht>0?(p.hn+1)%3:0;p.hi=unten?.45:p.hn===2?.36:.25;p.h0=p.hi;p.hit=new Set;FX.hieb(unten?2:p.hn);if(p.on&&!unten)p.vx=p.d*(p.hn===2?150:70)}
 if(p.hi>0){p.hi-=dt;const u=p.h0-p.hi;if(p.hn===3){if(u>.04){if(schlag(p.x-9,p.y-8,p.x+9,p.y+17,SW(),'unten',p.hit,p.x)){p.vy=-265;p.dj=0;p.fe=1;p.hi=0;p.ht=.1}}if(p.on)p.hi=0}
  else{const a=p.hn===2?.09:.04;if(u>a&&u<a+.13){const w=p.hn===2?38:32;schlag(p.d>0?p.x+2:p.x-w,p.y-33,p.d>0?p.x+w:p.x-2,p.y+4,SW()*(p.hn===2?2:1),'schwert',p.hit,p.x);if(S.helm==='schatten'&&!p.eh){p.eh=1;L.ec.push({t:.2,a:p.d>0?p.x+2:p.x-w-8,b:p.d>0?p.x+w+8:p.x-2,y:p.y,d:SW()*(p.hn===2?1.2:.6),x:p.x,r:p.d})}if(p.hn===2&&S.helm==='drache'&&!p.fw){p.fw=1;L.bo.push({welle:1,x:p.x+p.d*20,y:p.y-13,vx:p.d*240,l:.75,d:SW(),hit:new Set});FX.feuer()}}else p.fw=p.eh=0}
  if(p.hi<=0){p.hi=0;p.ht=p.hn===2?0:.32}}
 // Armbrust und Schildwurf
 if(druck.a&&U('armbrust')&&!p.ca&&!p.wi){p.ca=KD.ca();p.az=.2;FX.bolzen();const z=L.en.filter(e=>!e.dead&&!e.tief&&(e.x-p.x)*p.d>10&&abs(e.x-p.x)<240&&abs(e.y-p.y)<90).sort((a,b)=>abs(a.x-p.x)-abs(b.x-p.x))[0],w=z?clamp(Math.atan2(z.y-z.h/2-(p.y-13),abs(z.x-p.x)),-.7,.7):0;for(const q of U('armbrust')>2?[-.13,0,.13]:[0])L.bo.push({bolzen:1,x:p.x+p.d*14,y:p.y-13,vx:p.d*400*cos(w+q),vy:400*sin(w+q),l:.8,d:.9+SW()*.5,n:U('armbrust')>1?3:1,hit:new Set});p.vx-=p.d*50}p.az=max(0,(p.az||0)-dt);
 if(druck.b&&U('wurf')&&!p.cb&&!L.bo.some(b=>b.schild)&&!p.wi){L.bo.push({schild:1,x:p.x+p.d*12,y:p.y-13,vx:p.d*330,t:0,w:U('wurf')>1?.5:.36,d:U('wurf')>1?SW()*1.6:SW(),hit:new Set});p.bl=0;FX.wurf()}
 beweg(p,L,dt);
 // Sicherer Boden, Grube, Arena
 if(p.on&&!p.pf&&topY(L,colX(p.x-14))!=null&&topY(L,colX(p.x+14))!=null&&topY(L,colX(p.x))===p.y&&!L.hz.some(h=>abs(h.x+8-p.x)<44)){p.sx=p.x;p.sy=p.y}
 if(p.y>-(L.minH-3)*T||grube(L,p)){FX.plopp();teil(p.x,p.y-10,24,TH[L.th].lava?FEU:BLAU,170);p.hp=max(0,p.hp-(G.demo?0:1));hud();wackel(6);if(p.hp<=0)stirb();if(p.hp>0){FX.aua();Object.assign(p,{x:p.sx,y:p.sy-2,vx:0,vy:0,inv:1.6,hi:0,wi:0})}}
 if(p.on&&abs(p.vx)>20){const o=p.ph;p.ph+=abs(p.vx)*dt*.14;if(floor(o/PI)!==floor(p.ph/PI)&&vol){FX.schritt();if(abs(p.vx)>110)teil(p.x-p.d*6,p.y,1,STAUB,30,60,.3)}}}
const grube=(L,p)=>{if(topY(L,colX(p.x))!=null)return false;let a=colX(p.x),b=a;while(L.h[a]==null&&a>0)a--;while(L.h[b]==null&&b<L.h.length)b++;return p.y>-min(L.h[a]??3,L.h[b]??3)*T+46};
function beweg(p,L,dt){const alt=p.y,nx=p.x+p.vx*dt,s=sign(p.vx);if(s&&wand(L,nx+s*8,p.y)){const c=p.vx;p.vx=0;p.x=clamp(p.x,-1e9,1e9);if(abs(c)>300)wackel(3)}else p.x=nx;p.x=clamp(p.x,8,L.end-8);if(G.sperr)p.x=clamp(p.x,L.arena[0]+8,L.arena[1]-8);
 if(p.pf&&p.on){p.x+=p.pf.dx;p.y+=p.pf.dy}p.pf=null;p.y+=p.vy*dt;const w=p.on;p.on=0;if(p.vy>=0){const b=boden(L,p.x,min(alt,p.y)-1);if(b&&p.y>=b.y-(w?5:0)){if(!w&&p.vy>200){FX.land();p.sq=.12;teil(p.x,b.y,5,STAUB,60)}p.y=b.y;p.vy=0;p.on=1;p.dj=0;if(b.o&&b.o.ax!=null)p.pf=b.o}}}
function stepRitt(p,L,k,dt){const o=p.ri;p.ri-=dt;if(!p.b0)p.b0=0;const V=285;p.vx+=(p.d*V-p.vx)*min(1,dt*8);p.vy+=((k.j?-165:k.dn?170:28)-p.vy)*min(1,dt*7);if(k.l&&!k.r)p.d=-1;else if(k.r&&!k.l)p.d=1;
 const nx=p.x+p.vx*dt,h=topY(L,colX(nx+p.d*14));p.x=clamp(nx,14,L.end-14);if(G.sperr){const a=L.arena[0]+18,b=L.arena[1]-18;if(p.x<a||p.x>b){p.x=clamp(p.x,a,b);p.d*=-1;p.vx=p.d*V*.7;p.rh.clear()}}p.y+=p.vy*dt;const t=[-10,0,14].map(q=>topY(L,colX(p.x+p.d*q))).filter(v=>v!=null),b=t.length?min(...t):null;if(b!=null&&p.y>b-3){p.y+=(b-3-p.y)*min(1,dt*22);p.vy=min(p.vy,0)}p.y=max(p.y,-(L.maxH+8)*T);if(b==null)p.y=min(p.y,-(L.minH)*T+4);
 p.ph+=dt*16;if(floor(o*7)!==floor(p.ri*7))FX.huf();schlag(p.d>0?p.x-12:p.x-62,p.y-38,p.d>0?p.x+62:p.x+12,p.y+4,SW()*2.4,'lanze',p.rh,p.x);if(floor(o*2.4)!==floor(p.ri*2.4))p.rh.clear();teil(p.x-p.d*20,p.y-8,1,['#fff','#bfe0ff','#fff3c0'],40,20,.5,3);
 if(p.ri<=0){p.ri=0;p.cp=KD.cp();p.vy=-190;p.vx=p.d*130;p.inv=max(p.inv,.9);p.on=0;p.dj=0;teil(p.x,p.y-10,30,['#fff','#bfe0ff','#f2b93b'],150,0,.6);FX.plopp()}}
function stepUlt(p,L,dt){const t0=ULT-p.ul;p.ul-=dt;const t=ULT-p.ul,at=q=>t0<q&&t>=q;p.vy=0;p.vx=0;p.bl=0;if(t<.5){p.y-=(p.on?0:0);teil(p.x+(random()-.5)*50,p.y-random()*60,1,GOLD,20,-120,.5)}
 if(at(.55)||at(.95)){FX.hieb(2);FX.wirbel();wackel(5)}if(t>.55&&t<.95)schlag(p.x-84,p.y-64,p.x+84,p.y+6,SW()*3,'ult',p.u0,p.x);if(t>=.95&&t<1.3)schlag(p.x-84,p.y-64,p.x+84,p.y+6,SW()*3,'ult',p.u1,p.x);
 if(at(1.5)){FX.wumms();FX.konter();wackel(18);stopp(.12);schlag(p.x-170,p.y-110,p.x+170,p.y+20,SW()*7,'ult',p.u2,p.x);teil(p.x+p.d*50,p.y,60,[...GOLD,...STAUB],320,380,.9,3);L.wl=[{x:p.x+p.d*50,y:p.y,t:0}]}
 if(p.ul<=0){p.ul=0;p.inv=max(p.inv,.7)}}

/* ---------- Geschosse, Muenzen, Gefahren ---------- */
function stepDinge(dt){const{p,L}=G,da=!p.dead&&!G.over;
 for(const b of L.bo){if(b.schild){b.t+=dt;if(b.t>b.w){const a=Math.atan2(p.y-13-b.y,p.x-b.x),v=min(420,120+(b.t-b.w)*900);if(!b.um){b.um=1;b.hit.clear()}b.vx=cos(a)*v;b.vy=sin(a)*v;if(hypot(p.x-b.x,p.y-13-b.y)<14||b.t>4){b.weg=1;p.cb=KD.cb();FX.block();p.bg=.1}}b.x+=b.vx*dt;b.y+=(b.vy||0)*dt;schlag(b.x-11,b.y-11,b.x+11,b.y+11,b.d,'schild',b.hit,b.x-b.vx*.1);if(random()<.5)teil(b.x,b.y,1,BLAU,20,0,.25)}
  else{b.l-=dt;b.x+=b.vx*dt;b.y+=(b.vy||0)*dt;const r=b.welle?13:5,n=schlag(b.x-r,b.y-r,b.x+r,b.y+r,b.d,b.welle?'welle':'bolzen',b.hit,b.x-b.vx*.05);if(b.welle){if(random()<.8)teil(b.x,b.y+(random()-.5)*20,1,FEU,40,-60,.35,3)}else if(b.hit.size>=b.n)b.weg=1;if(b.funke&&random()<.7)teil(b.x,b.y,1,FEU,25,-30,.3,2);if(b.l<=0||!b.welle&&wand(L,b.x,b.y+11)){b.weg=1;teil(b.x,b.y,5,STAUB,70)}}}L.bo=L.bo.filter(b=>!b.weg);for(const c of L.ec){c.t-=dt;if(c.t<=0)schlag(c.a,c.y-33,c.b,c.y+4,c.d,'schwert',new Set,c.x)}L.ec=L.ec.filter(c=>c.t>0);stepMehr(L,p,dt,da);stepFreund(dt);geistSpur();
 for(const s of L.sh){s.l-=dt;s.vy=(s.vy||0)+(s.g||0)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const g=topY(L,colX(s.x));if(s.welle){s.y=g??s.y;if(g==null)s.l=0}else if(s.t==='geist'){const a=Math.atan2(p.y-14-s.y,p.x-s.x);if(!s.gut){s.vx+=(cos(a)*120-s.vx)*dt*1.6;s.vy+=(sin(a)*120-s.vy)*dt*1.6}}else if(g!=null&&s.y>g){s.l=0;if(s.t==='bombe'){knall(s.x,g)}teil(s.x,g,8,s.t==='pfeil'?STAUB:FEU,100);if(s.t==='ball')FX.feuer()}if((s.t==='ball'||s.t==='stern')&&random()<.7)teil(s.x,s.y,1,FEU,30,-40,.35,3);
  if(s.gut){for(const e of L.en)if(s.l>0&&!e.dead&&trifftBoss(e,s.x-6,s.y-6,s.x+6,s.y+6)&&schaden(e,G.boss?(e.boss?e.mhp*(s.t==='ball'?.045:.03):3):s.t==='ball'?4:2.5+G.v.w*.3,s.x-s.vx,'zurueck')){s.l=0}}
  else if(da&&s.l>0&&abs(s.x-p.x)<(s.welle?13:10)&&(s.welle?p.y>s.y-(s.ho||16):s.y>p.y-27&&s.y<p.y+3)){const r=treff(s.x-s.vx*.05,s.n||.5,{schwer:s.schwer});if(r==='k'&&!s.welle)zurueck(s);else if(r&&!s.welle)s.l=0;if(r==='h'&&s.t==='netz')p.ne=1.6}}L.sh=L.sh.filter(s=>s.l>0);
 const zug=[0,46,90][U('magnet')];for(const c of L.co){if(c.frei!=null){c.frei-=dt;c.vy+=480*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;const g=topY(L,colX(c.x));if(g!=null&&c.y>g-6){c.y=g-6;c.vy*=-.4;c.vx*=.7}}if(!da||c.frei>0)continue;const dx=p.x-c.x,dy=p.y-13-c.y,q=hypot(dx,dy);if(zug&&q<zug){c.x+=dx/q*230*dt;c.y+=dy/q*230*dt}if(abs(dx)<14&&abs(dy)<20){c.weg=1;if(!c.extra)G.got++;S.mu++;FX.muenze();mut(.8);teil(c.x,c.y,4,GOLD,60,0,.3);num()}}L.co=L.co.filter(c=>!c.weg&&c.y<600);
 if(da)for(const h of L.he)if(abs(h.x-p.x)<14&&abs(h.y-p.y+12)<22){if(p.hp<maxHp()){h.weg=1;p.hp=min(maxHp(),p.hp+1);FX.herz();teil(h.x,h.y,14,['#cf4636','#fff'],100,0,.5);hud()}}L.he=L.he.filter(h=>!h.weg);
 for(const k of L.ck)if(!k.an&&da&&abs(k.x-p.x)<14&&abs(k.y-p.y)<40){for(const o of L.ck)o.akt=0;k.an=1;k.akt=1;p.ck=k;p.hp=max(p.hp,min(maxHp(),p.hp+1));FX.fahne();teil(k.x,k.y-30,24,GOLD,130);sag('Banner gehisst!',1.2);hud()}
 if(da)for(const h of L.hz){if(h.k==='dorn'){if(p.x>h.x-4&&p.x<h.x+h.w+4&&p.y>h.y-7&&p.vy>=0&&!p.ri){treff(p.x-p.d,1,{schwer:1,rund:0})}}
  else if(h.k==='axt'){const a=sin(G.t*2.1+h.ph)*1.15,x=h.x+sin(a)*58,y=h.y+cos(a)*58;if(abs(x-p.x)<17&&y>p.y-34&&y<p.y+8)treff(x,1,{schwer:1})}
  else if(h.k==='feuer'){const u=(G.t+h.ph)%2.8;if(u>1.7&&abs(h.x-p.x)<12&&p.y>h.y-50&&p.y<=h.y+4)treff(p.x-p.d,1,{schwer:1})}
  else if(h.k==='feder'){h.s=max(0,h.s-dt);if(abs(h.x-p.x)<14&&p.y>h.y-10&&p.vy>=0&&p.y<=h.y+2&&!p.ri){p.vy=-505;p.fe=1;p.on=0;p.dj=0;h.s=.35;FX.sprung2();FX.wumms();teil(p.x,p.y,14,STAUB,130)}}}
 for(const t of L.pt){t.l-=dt;t.vy+=t.g*dt;t.x+=t.vx*dt;t.y+=t.vy*dt}L.pt=L.pt.filter(t=>t.l>0);for(const w of L.we){w.l-=dt;w.y-=26*dt}L.we=L.we.filter(w=>w.l>0);if(L.wl){for(const w of L.wl)w.t+=dt;L.wl=L.wl.filter(w=>w.t<.6)}}

/* ---------- Gegner ---------- */
function stepFeind(e,dt){if(e.tief&&!e.boss)e.tief=0;const{p,L}=G,dx=p.x-e.x,da=!p.dead&&!G.over&&!G.zene;e.f=max(0,e.f-dt);e.schutz=max(0,(e.schutz||0)-dt);if(e.boss){stepBoss(e,dt);return}if(abs(dx)>VW*.75+60)return;
 const nah=abs(dx),sicht=da&&nah<190&&abs(p.y-e.y)<90;if(e.stun>0){e.stun=max(0,e.stun-dt);e.st=null}
 if(e.k==='v'){if(!e.stun){e.ph+=dt*3;if(e.st==='sturz'){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy-=330*dt;if(e.vy<-120||e.y<e.hy-10){e.st=null;e.t=1.3}}else{e.x+=clamp((sicht?p.x-e.d*40:e.hx)-e.x,-42,42)*dt+e.vx*dt;e.vx*=.94;e.y+=(e.hy+sin(e.ph)*8-e.y)*dt*3;e.d=sign(dx)||1;if((e.t-=dt)<0&&sicht&&nah<95){e.st='sturz';e.vx=dx*1.15;e.vy=max(130,(p.y-10-e.y)*3.3);FX.wurf()}}}else{e.y=min(e.y+60*dt,e.hy+40)}
  if(da&&!e.stun&&nah<14&&abs(e.y-6-p.y+12)<18){const r=treff(e.x,.5,{e});if(r){e.st=null;e.t=1.5;e.vx=-sign(dx)*150}}return}
 // Laufende Gegner bleiben auf ihrem Bodenstueck
 const geh=v=>{const n=e.x+v*dt,c=colX(n+sign(v)*e.w/2);if(topY(L,c)===e.hy&&!L.kr.some(k=>!k.weg&&abs(k.x+8-n)<e.w/2+8&&abs(k.y+T-e.y)<4)){e.x=n;return true}return false};
 e.vx*=1-min(1,dt*7);if(abs(e.vx)>4)geh(e.vx);if(e.k==='s'){e.vy+=700*dt;e.y=min(e.hy,e.y+e.vy*dt);const on=e.y>=e.hy;if(on&&e.vy>0){if(e.vy>60)e.sq=.18;e.vy=0}e.sq=max(0,(e.sq||0)-dt);if(!e.stun){if(on){if((e.t-=dt)<0){e.d=sicht?sign(dx)||1:random()<.5?-1:1;e.vy=-190;e.t=sicht?.75:1.3}}else if(!geh(e.d*62))e.d*=-1}if(da&&!e.stun&&nah<17&&e.y>p.y-20&&e.y-e.h<p.y+2&&p.vy<=60){const r=treff(e.x,.5,{e});if(r==='b')e.vx=-sign(dx)*170}return}
 if(NF[e.k]){NF[e.k](e,dt,{p,L,dx,nah,sicht,da,geh});return}if(e.stun)return;e.t-=dt;
 if(e.k==='a'){e.d=sicht?sign(dx)||1:e.d;if(e.st==='hol'){e.q+=dt;if(e.q>.75){FX.pfeil();const w=Math.atan2(p.y-16-(e.y-13),abs(dx));L.sh.push({t:'pfeil',x:e.x+e.d*10,y:e.y-13,vx:e.d*205*cos(clamp(w,-.6,.6)),vy:205*sin(clamp(w,-.6,.6))-14,g:26,l:2.6,n:.5});e.st=null;e.t=1.5+random()*.5}}else if(da&&nah<230&&abs(p.y-e.y)<100&&e.t<0){e.st='hol';e.q=0;e.d=sign(dx)||1}else if(nah<60&&sicht)geh(-e.d*48);return}
 const W=e.k==='r'?34:28,v=e.k==='r'?34:e.k==='z'?40:52;
 if(e.st==='hol'){e.q+=dt;const H=e.k==='r'?.6:.45;if(e.q>H){e.st='hieb';e.q=0;e.hat=0;FX.hieb(0);geh(e.d*300)}}
 else if(e.st==='hieb'){e.q+=dt;if(e.q<.14&&!e.hat&&da&&dx*e.d>-8&&nah<W+6&&abs(p.y-e.y)<28){const r=treff(e.x,e.k==='r'?1:.5,{e});if(r)e.hat=1}if(e.q>.4){e.st=null;e.t=e.k==='r'?1:.8}}
 else if(sicht){e.d=sign(dx)||1;if(nah<W){if(e.t<0){e.st='hol';e.q=0}}else if(geh(e.d*v))e.ph+=dt*8}else{if(!geh(e.d*v*.5))e.d*=-1;e.ph+=dt*5}}

/* ---------- Ein Schritt ---------- */
function step(dt){time+=dt;if(tt>0&&(tt-=dt)<=0)$('toast').hidden=true;if(rt>0&&(rt-=dt)<=0)$('ruf').hidden=true;shake=max(0,shake-dt*26);if(G.hs>0){G.hs-=dt;return}if(G.slow){G.slow=max(0,G.slow-dt);dt*=.3}G.t+=dt;const{p,L}=G;stepMp(L,dt);
 if(G.zene)stepSzene(dt);stepHeld(dt);for(const e of L.en)if(!e.dead)stepFeind(e,dt);L.en=L.en.filter(e=>!e.dead);stepDinge(dt);
 if(!G.over&&!G.boss&&p.x>L.goal&&p.on&&!p.dead)ziel();if(!G.over&&G.boss&&!G.boss.an&&!G.zene&&p.x>L.arena[0]+70&&!p.dead)bossAn();
 if(G.over){const o=G.over;G.over+=dt;if(o<.6&&G.over>=.6||o<1.1&&G.over>=1.1||o<1.6&&G.over>=1.6)teil(p.x+(random()-.5)*120,p.y-80-random()*40,34,[...GOLD,'#cf4636','#6f95dc','#63bd4c'],170,110,1.1,3);if(p.on&&G.over>.7&&(p.ch||0)<3){p.ch=(p.ch||0)+1;p.vy=-230;p.on=0}if(G.over>(G.boss?5.4:G.modus==='endlos'?1.6:3)){if(G.demo)start(0,1);else if(G.modus)modusWeiter();else fertig()}}
 const zx=(G.sperr&&VW>L.arena[1]-L.arena[0]?(L.arena[0]+L.arena[1])/2-VW/2:clamp(p.x-VW*.42+p.d*18,G.sperr?L.arena[0]-10:0,max(0,(G.sperr?L.arena[1]+10:L.end)-VW))),zy=p.y-VH*(useTouch?(VH>VW?.52:.6):.68);cam.x+=(zx-cam.x)*min(1,dt*5);if(p.on||p.ri||p.y<cam.y+VH*.25||p.y>cam.y+VH*.75)cam.y+=(zy-cam.y)*min(1,dt*(p.y>cam.y+VH*.75?9:4))}
function ziel(){G.over=.01;G.ende=G.t;G.p.inv=9;key.l=key.r=0;FX.sieg();ruf('Geschafft!','',2.6);teil(G.p.x,G.p.y-40,60,GOLD,220,200,1)}
