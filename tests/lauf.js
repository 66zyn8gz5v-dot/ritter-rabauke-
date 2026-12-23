// Testspieler laeuft alle Level durch. Aufruf: node tests/lauf.js [up] [level,...]
const {chromium}=require('playwright');(async()=>{const up=process.argv[2]==='up',nur=process.argv[3]?process.argv[3].split(',').map(Number):null;const b=await chromium.launch();const p0=await b.newPage();await p0.goto('file://'+__dirname+'/../index.html');const N=await p0.evaluate(()=>ritter.LV.length);await p0.close();const Q=[...Array(N).keys()].filter(i=>!nur||nur.includes(i));
const eins=async()=>{while(Q.length){const i=Q.shift(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',i,e.stack.slice(0,300)));await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(200);console.log(i,await p.evaluate(async([i,up])=>{const r=ritter,T=16;r.show('pause');r.S.up=up?{wirbel:2,armbrust:3,wurf:2,pferd:2,stiefel:1,schwert:3,herz:3}:{};r.start(i);const G=r.G,L=G.L,k=r.key;let n=0,far=0,ft=0,ko=[],lk=0,schad=0,lh=G.p.hp,jt=0,bt=0,bl=0;
 const top=c=>L.h[c]==null?null:-L.h[c]*T;
 while(n++<60*420&&!G.over){const p=G.p,B=G.boss,an=B&&(B.an||G.zene);for(const q in k)k[q]=0;let m=1;
  const feind=L.en.filter(e=>!e.dead&&Math.abs(e.x-p.x)<52&&Math.abs(e.y-p.y)<44).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
  if(an){const e=B,dx=e.x-p.x,off=e.stun>0||e.st==='offen'||e.st==='biss'&&e.q>.9,x=e.k==='D'?(off?e.kx:e.x):e.x,d=x-p.x;m=0;if(off)m=Math.abs(d)>24?Math.sign(d):0;else if(Math.abs(d)<90)m=-Math.sign(d);else if(Math.abs(d)>150)m=Math.sign(d);
   if(off&&Math.abs(d)<34){if(p.d!==Math.sign(d))m=Math.sign(d);if(n%9<3)k.s=1}
   if((e.st==='hieb'||e.st==='feuer'||e.st==='welle'||e.st==='ball'||e.st==='biss')&&!off&&Math.random()<.85){k.k=1;if(p.d!==Math.sign(dx)){k.k=0;m=Math.sign(dx)}else m=0}
   if((e.st==='sturm'&&Math.abs(dx)<78&&e.q>.5||e.st==='schwanz'&&e.q>.5||e.st==='flug'&&Math.abs(dx)<100||e.st==='sprung'&&e.q>1.1||L.sh.some(s=>s.welle&&Math.abs(s.x-p.x)<34))&&p.on)jt=.3;
   if(p.um>=100&&off)k.u=1;if(up){if(off&&!p.cp)k.p=1;if(!off&&n%50===0)k.a=1;if(e.st==='sturm'&&Math.abs(dx)<60)k.w=1}}
  else{if(feind){const dx=feind.x-p.x;if(Math.abs(dx)<30){m=p.d===Math.sign(dx)?0:Math.sign(dx);if(n%9<3)k.s=1;if(feind.st==='hol'&&n%4<3&&!p.hi)k.k=1}if(feind.k==='r'&&!feind.stun){bl++;if(bl>90){m=1;if(p.on)jt=.35;if(bl>200)bl=0}}}
   if(L.sh.some(s=>!s.gut&&Math.abs(s.x-p.x)<46&&(s.x-p.x)*p.d>0))k.k=1;
   const c=Math.floor((p.x+p.d*2)/T),h=top(c),v=[1,2].map(q=>top(Math.floor((p.x+10+q*8)/T)));const grube=v.some(q=>q==null),stufe=v.some(q=>q!=null&&q<p.y-6);
   if(m>0&&p.on){const mp=L.mp.find(o=>o.px>p.x-10&&o.px-p.x<150&&(p.pf!==o));let a=Math.floor((p.x+18)/T),w=0;while(L.h[a+w]==null&&w<12)w++;
    if(p.pf){const o=p.pf,z=o.x+(o.ax||o.w/2)+26,rest=z-p.x;m=p.x<o.px+o.w/2-9?1:0;const na=Math.floor(z/T),zh=top(na+0)??top(na+1);if(p.x>o.px+o.w/2-14&&rest<86&&(zh==null||zh>p.y-46)){m=1;jt=.4}}
    else if(grube){if(w>5&&mp){const nah=mp.px-mp.w/2-p.x;m=0;if(nah<52&&mp.py>p.y-40&&mp.py<p.y+40){m=1;jt=.32}}else jt=.4}else if(stufe||p.stau>10)jt=.35;
    const f=L.hz.find(o=>o.k!=='feder'&&o.x-p.x>-6&&o.x-p.x<46);if(f){if(f.k==='dorn'&&f.x-p.x<20)jt=.36;if(f.k==='feuer'){const u=(G.t+f.ph)%2.8;if(u>1&&f.x-p.x<34)m=0}if(f.k==='axt'){const w=Math.sin((G.t+.25)*2.1+f.ph)*1.15,x=f.x+Math.sin(w)*58;if(x>p.x-26&&x<p.x+44)m=x<p.x+20?-1:0}}
    if(L.kr.some(o=>!o.weg&&o.x-p.x<24&&o.x-p.x>-8&&Math.abs(o.y+16-p.y)<6)&&n%9<3)k.s=1;const fe=L.hz.find(o=>o.k==='feder'&&Math.abs(o.x-p.x)<60&&Math.abs(o.y-p.y)<8);if(fe){m=Math.sign(fe.x-p.x)||1;jt=Math.abs(fe.x-p.x)<26?.12:0}}
   if(up&&n%80===0)k.a=1}
  if(jt>0){k.j=1;jt-=1/60}if(m>0)k.r=1;if(m<0)k.l=1;const x0=p.x;r.step(1/60);p.stau=k.r&&Math.abs(p.x-x0)<.2?(p.stau||0)+1:0;
  if(p.hp<lh)schad+=lh-p.hp;lh=p.hp;if(p.dead&&!lk)ko.push(Math.round(p.x/T));lk=p.dead;if(p.x>far+4){far=p.x;ft=n}if(n-ft>60*70&&!an)break;if(n%900===0)await new Promise(q=>setTimeout(q))}
 return(G.over?'GESCHAFFT':'HAENGT bei Feld '+Math.round(G.p.x/T)+' von '+L.h.length)+' '+(n/60|0)+' s, Schaden '+schad+', K.o. '+ko.join(' ')+', Muenzen '+G.got+'/'+L.n+(G.boss?' Boss '+Math.round(G.boss.hp)+'/'+Math.round(G.boss.mhp)+' ph '+G.boss.ph:'')},[i,up]));await p.close()}};await Promise.all([1,2,3,4].map(eins));await b.close()})()
