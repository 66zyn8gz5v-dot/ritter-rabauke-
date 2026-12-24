// Prüft Helme, Schmiede, Zeitrennen, Feldzug, Turnier, Speichern und Knöpfe
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:900,height:460}});let n=0,f=0;p.on('pageerror',e=>{f++;console.log('ERR',e.stack.slice(0,400))});const ok=(t,w)=>{n++;if(!w){f++;console.log('FALSCH',t)}};
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);const ev=(g,a)=>p.evaluate(g,a);
await ev(()=>{window.lauf=(s,k={})=>{const r=ritter;for(const q in r.key)r.key[q]=0;Object.assign(r.key,k);for(let i=0;i<s*60;i++)r.step(1/60);for(const q in r.key)r.key[q]=0};window.leer=(helm='eisen',i=0)=>{const r=ritter;r.show('pause');r.S.helm=helm;r.start(i);r.G.L.en=[];r.G.p.inv=0;lauf(.1);r.G.p.inv=0};window.feind=(k,dx=24)=>{const r=ritter,e=r.bau({w:0,th:'dorf',d:'f12 '+k+'.5'}).en[0];e.x=r.G.p.x+dx;e.hx=e.x;e.y=e.hy=r.G.p.y;e.t=9;r.G.L.en.push(e);return e}});
// Helme
ok('Kobold doppelt',await ev(()=>{const z=h=>{leer(h);const c=ritter.G.L.co.length,e=feind('k');ritter.schaden(e,99,0,'schwert');return ritter.G.L.co.length-c};return z('kobold')===2*z('eisen')}));
ok('Spinne fesselt',await ev(()=>{leer('spinne');const e=feind('k');ritter.schaden(e,.1,0,'bolzen');return e.stun>1}));
ok('Schleim prallt',await ev(()=>{leer('schleim');const e=feind('k',0),p=ritter.G.p;p.y-=60;p.vy=60;p.on=0;lauf(.3);return e.hp<e.mhp&&p.vy<0}));
ok('Knochen steht auf',await ev(()=>{leer('knochen');const p=ritter.G.p;p.hp=.5;p.inv=0;p.y=9e3;lauf(.05);return p.hp>=2&&!p.dead}));
ok('Schwinge gleitet',await ev(()=>{const z=h=>{leer(h);const p=ritter.G.p;p.y-=200;p.on=0;p.oj=1;lauf(.5,{j:1});return p.vy};return z('schwinge')<=62.1&&z('eisen')>200}));
ok('Stern laedt Mut',await ev(()=>{leer('zauber');lauf(3);return ritter.G.p.um>5}));
ok('Schatten schlaegt nach',await ev(()=>{const z=h=>{leer(h);const e=feind('w',22);e.hp=e.mhp=99;e.stun=9;lauf(.02,{s:1});lauf(.6);return 99-e.hp};return z('schatten')>z('eisen')*1.3}));
ok('Drache Feuerwelle',await ev(()=>{leer('drache');let w=0;for(let i=0;i<60;i++){lauf(.03,{s:i%3===0?1:0});if(ritter.G.L.bo.some(b=>b.welle))w=1}return w}));
ok('Geist schuetzt laenger',await ev(()=>{const z=h=>{leer(h);const p=ritter.G.p;ritter.G.L.sh.push({t:'pfeil',x:p.x+8,y:p.y-12,vx:-10,vy:0,l:1,n:.5});lauf(.1);return p.inv};return z('geist')>z('eisen')+1}));
// Konter und Schild
ok('Konter',await ev(()=>{leer();const p=ritter.G.p;ritter.G.L.sh.push({t:'pfeil',x:p.x+26,y:p.y-12,vx:-200,vy:0,l:1,n:.5});lauf(.12,{k:1});return ritter.G.kon===1&&p.hp===4&&ritter.G.L.sh[0]?.gut}));
// Alle Faehigkeiten
for(const[k,u,t]of[['w','wirbel','wi'],['a','armbrust','az'],['p','pferd','ri']])ok('Faehigkeit '+k,await ev(([k,u,t])=>{leer();ritter.S.up[u]=0;lauf(.05,{[k]:1});const a=ritter.G.p[t]>0;ritter.S.up[u]=1;lauf(.05);lauf(.05,{[k]:1});return !a&&ritter.G.p[t]>0},[k,u,t]));
ok('Schildwurf kommt zurueck',await ev(()=>{leer();ritter.S.up.wurf=1;lauf(.05,{b:1});const a=ritter.G.L.bo.length;lauf(2);return a===1&&ritter.G.L.bo.length===0}));
ok('Flaemmchen trifft',await ev(()=>{leer();ritter.S.up.freund=1;const e=feind('k',70);e.hp=e.mhp=50;e.stun=9;lauf(4);ritter.S.up.freund=0;return e.hp<50}));
// Schluessel
ok('Schluessel',await ev(()=>{leer('eisen',2);const L=ritter.G.L,p=ritter.G.p;if(!L.key)return false;p.x=L.key.x;p.y=L.key.y;p.vy=0;lauf(.03);return ritter.S.key.dorf3===1}));
// Zeitrennen
await ev(()=>{ritter.S.done={dorf1:1,dorf2:1,dorfB:1,waldB:1};ritter.show('map')});await p.click('#modi [data-go=rennen]');ok('Rennkacheln',await p.locator('#lvs .lv').count()===2);await p.click('[data-lv="0"]');await ev(()=>{const G=ritter.G;lauf(.5);G.p.x=G.L.goal-20;G.p.y=-9e2;G.L.en=[];lauf(6,{r:1})});ok('Rennen fertig',await ev(()=>ritter.S.zeit.dorf1>0&&document.querySelector('#box h2').textContent.includes(':')));ok('Geist gemerkt',await ev(()=>ritter.S.geist.dorf1.length>=10));await p.click('[data-go=neu]');ok('Noch einmal',await ev(()=>ritter.mode==='play'&&ritter.G.modus==='rennen'));await ev(()=>ritter.show('pause'));await ev(()=>ritter.show('map'));await p.click('#modi [data-go=rennen]');
// Feldzug: 12 Etappen durchspringen
await p.click('#modi [data-go=endlos]');ok('Feldzug',await ev(()=>{for(let i=0;i<12;i++){const G=ritter.G;if(G.modus!=='endlos')return false;G.p.inv=9;G.L.en=G.L.en.filter(e=>e.boss);if(G.boss){G.p.x=G.L.arena[0]+90;G.p.y=G.L.ay;lauf(3.2);for(let j=0;j<9&&ritter.G===G&&!G.over;j++){G.p.hp=4;G.p.inv=9;lauf(1.7);ritter.schaden(G.boss,9e3,0,'zurueck')}G.p.inv=9;lauf(17)}else{G.p.x=G.L.goal-10;G.p.y=-9e2;lauf(5,{r:1})}if(ritter.G===G)return 'haengt '+i;}return ritter.G.v.id})==='e13'||console.log(await ev(()=>[ritter.mode,ritter.G.modus,ritter.G.boss?.hp,ritter.G.boss?.st,ritter.G.over,ritter.G.v.id,document.querySelector('#uhr').textContent])));
await ev(()=>{ritter.S.helm='eisen';const p=ritter.G.p;p.inv=0;p.hp=.5;ritter.G.L.sh.push({t:'pfeil',x:p.x,y:p.y-12,vx:0,vy:0,l:1,n:9});lauf(3)});ok('Feldzug Ende',await ev(()=>ritter.S.rek.endlos===12&&ritter.mode==='end'));await p.click('[data-go=raus]');
// Turnier mit zwei Bossen
await p.click('#modi [data-go=turnier]');ok('Turnier',await ev(()=>{const m=ritter.S.mu;for(let i=0;i<2;i++){const G=ritter.G;G.p.x=G.L.arena[0]+90;lauf(3.4);for(let j=0;j<9&&!G.over;j++){G.p.hp=4;G.p.inv=9;lauf(1.7);ritter.schaden(G.boss,9e3,0,'zurueck')}G.p.inv=9;lauf(17)}return ritter.mode==='end'&&document.querySelector('#box h2').textContent==='Turniersieger!'&&ritter.S.mu>=m+50||[ritter.mode,G_=ritter.G.boss.hp,ritter.G.boss.st,ritter.G.over,ritter.G.boss.an,ritter.S.mu-m]}).then(x=>x===true||console.log(x)));
await p.reload();await p.waitForTimeout(300);ok('Gespeichert',await ev(()=>ritter.S.rek.endlos===12&&ritter.S.key.dorf3===1&&ritter.S.up.wirbel===1));
// 200 erzeugte Etappen sind baubar, keine zu hohe Stufe
ok('Etappen baubar',await ev(()=>{for(let i=1;i<200;i++){const v=ritter.etappe(i),L=ritter.bau(v);let l=3;for(const[c,h]of L.h.entries())if(h!=null){if(h-l>4||h<1)return false;if(h-l>3&&!L.hz.some(z=>z.k==='feder'&&Math.abs(z.x/16-c)<3))return false;l=h}}return true}));
await ev(()=>{ritter.S.done={};for(const v of ritter.LV)ritter.S.done[v.id]=7;for(const h in ritter.HELME)ritter.S.helm=h;ritter.show('kammer')});ok('13 Helme',await p.locator('#helme .up').count()===13);
console.log(n-f+' von '+n+' in Ordnung');await b.close()})()
