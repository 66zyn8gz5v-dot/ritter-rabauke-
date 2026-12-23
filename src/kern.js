{
const{min,max,abs,sin,cos,floor,round,ceil,random,PI,sign,sqrt,hypot}=Math,$=i=>document.getElementById(i);
const clamp=(v,a,b)=>max(a,min(b,v)),hash=(a,b=0)=>{const n=sin(a*127.1+b*311.7)*43758.5453;return n-floor(n)},T=16;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Leinwand ---------- */
const cv=$('c');let X=cv.getContext('2d'),VW=400,VH=230,time=0,shake=0;
function size(){const w=innerWidth||800,h=innerHeight||450,a=w/h;if(a>=1){VH=230;VW=min(520,round(230*a));if(VW===520)VH=round(520/a)}else{VW=250;VH=round(250/a)}cv.width=VW;cv.height=VH;X.imageSmoothingEnabled=false}
const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(round(x),round(y),round(w),round(h))},N='#2b1b34';
const B=(c,x,y,w,h,hell,dunkel)=>{R(N,x-1,y-1,w+2,h+2);R(c,x,y,w,h);if(hell)R(hell,x,y,w,min(2,h));if(dunkel)R(dunkel,x,y+h-2,w,2)};
const E=(c,cx,cy,rx,ry,o=1)=>{for(let j=-ry-o;j<=ry+o;j++){const q=1-(j/(ry+o+.5))**2;if(q>0){const w=(rx+o)*sqrt(q);if(o)R(N,cx-w,cy+j,w*2+1,1)}}for(let j=-ry;j<=ry;j++){const q=1-(j/(ry+.5))**2;if(q>0){const w=rx*sqrt(q);R(c,cx-w,cy+j,w*2+1,1)}}};
const mitX=(x,f)=>{const o=X;X=x;try{f()}finally{X=o}};
const dreh=(x,y,a,f)=>{X.save();X.translate(x,y);X.rotate(a);f();X.restore()};
const PAL={k:'#16141c',n:N,o:'#cd7d62',p:'#b0624e',W:'#ffffff',m:'#e8eef4',M:'#c3cedb',s:'#8b99ad',S:'#5d6a80',y:'#f2b93b',c:'#c9822a',r:'#cf4636',R:'#96291f',b:'#6f95dc',d:'#3d63ad',D:'#274480',g:'#58a84a',G:'#357538',t:'#8a5a34',u:'#5c3a22',e:'#f8ecca',v:'#7a5aa8',V:'#a98ad0',x:'#33283f',X:'#52435f'};
const art=rows=>{const c=document.createElement('canvas');c.width=max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(PAL[k]){x.fillStyle=PAL[k];x.fillRect(i,j,1,1)}}));return c};
const svg=(rows,px=3)=>{const w=max(...rows.map(r=>r.length));return `<svg width="${w*px}" height="${rows.length*px}" viewBox="0 0 ${w} ${rows.length}" aria-hidden="true">`+rows.map((r,j)=>[...r].map((k,i)=>PAL[k]?`<rect x="${i}" y="${j}" width="1" height="1" fill="${PAL[k]}"/>`:'').join('')).join('')+'</svg>'};

/* ---------- Bilder ---------- */
const HERZ=h=>h>.75?['.nn..nn.','nrrnnrrn','nrWrrrrn','nrrrrrrn','.nrrrrn.','..nrrn..','...nn...']:h>.25?['.nn..nn.','nrrnnxxn','nrWrxxxn','nrrrxxxn','.nrrxxn.','..nrxn..','...nn...']:['.nn..nn.','nxxnnxxn','nxxxxxxn','nxxxxxxn','.nxxxxn.','..nxxn..','...nn...'];
const MUENZE=['..nnnn..','.nyyyyn.','nyWyyycn','nyyccycn','nyyccycn','nyyyyycn','.ncyycn.','..nnnn..'],STERN=a=>['....n....','...nyn...','nnnnynnnn','nyyyyyyyn','.nyyyyyn.','..nyyyn..','.nyynyyn.','.nyn.nyn.','.nn...nn.'].map(r=>a?r:r.replace(/y/g,'e'));
const IC={links:['....nn','...nnn','..nnnn','.nnnnn','..nnnn','...nnn','....nn'],rechts:['nn....','nnn...','nnnn..','nnnnn.','nnnn..','nnn...','nn....'],sprung:['...nn...','..nnnn..','.nnnnnn.','nnnnnnnn','...nn...','...nn...','...nn...'],
 schwert:['.........nn','........nWn','.......nWn.','......nWn..','.....nWn...','n...nWn....','nn.nWn.....','.nnnn......','..nnn......','.nn.nn.....','nn...n.....'],schild:['nnnnnnnnn','nbbbybbbn','nbbbybbbn','nyyyyyyyn','nbbbybbdn','nbbbybbdn','.nbbybdn.','..nbydn..','...nnn...'],
 wirbel:['..nnnnn...','.n.....n..','n..nnn..n.','n.n...n.n.','n.n.n.n.n.','n.n.nnn.n.','n..n...n..','.n...nn...','..nnn.....'],armbrust:['...nn.....','..n..n....','.n....n...','n......n..','nnnnnnnnnn','n......n..','.n....n...','..n..n....','...nn.....'],
 wurf:['..nnnn...','.nbbyyn..','nbbbyyyn.','nbbbyyyn.','.nbbyyn.n','..nnnn..n','.......nn','..n...nn.','...nnnn..'],pferd:['........................','....................nn..','..................nnWWn.','.................nWWWsn.','.................nWWsn..','................nrWssn..','...............nrrenn...','.............nnWrRn.....','............nrWWRn......','..........nnrrWen.......','.........nWWrreen.......','........nrWWrRen........','......nnrrWWrRn.........','....nnWWrrWWRRn.........','...nWWyWrrWeRn..........','....nyyyrreen...........','.....nyyyRen............','....nttyycen............','...nttunccn.............','.nnttun.ncn.............','nyttun...n..............','nyyun...................','.nccn...................','..nn....................'],mut:['....n....','...nyn...','...nyn...','...nyn...','...nyn...','...nyn...','.nnnynnn.','.nyyyyyn.','.nnntnnn.','...ntn...','...nnn...'],
 ton:['...n....','..nn..n.','nnnn...n','nnnn.n.n','nnnn...n','..nn..n.','...n....'],stumm:['...n....','..nn....','nnnnn..n','nnnn.nn.','nnnn.nn.','..nnn..n','...n....'],pause:['nn..nn','nn..nn','nn..nn','nn..nn','nn..nn','nn..nn'],herz:HERZ(1),stiefel:['.nnnn...','.nttn...','.nttn...','.nttn...','.ntttnn.','.ntttttn','.nuuuuun','.nnnnnnn'],freund:['.n..n.....','.nn.nn....','.nrrrrn...','nrrWnrrnn.','nrrnnrrrrn','.nrrrrnnn.','nyrrrn....','nyyrrn..n.','.nrrrrnnrn','..nnnnrrn.'],magnet:['nnn..nnn','nrn..nrn','nWn..nWn','nrn..nrn','nrrnnrrn','.nrrrrn.','..nnnn..']};
const muenzB=[art(MUENZE),art(['..nnn..','.nyycn.','nyWyycn','nyyccn'.padEnd(7,'n'),'nyyccnn','nyyyycn','.nyycn.','..nnn..']),art(['.nn.','nyyn','nWyn','nyyn','nyyn','nyyn','nycn','.nn.'])],herzB=art(HERZ(1));
// Der Rabauke aus dem Eis-Spiel: Koerper mit Augen, darueber der Ritterhelm
const KOERPER=a=>art(['.....ppoo'+a+'oooooooo'+a+'....'.slice(1),'.....ppoo'+a+'oooooooo'+a+'...',...Array(8).fill('.....ppoooooooooooooo....')]);
const FACE=KOERPER('kk'),BLINK=KOERPER('pp');
// Helme: 12 Farben-Zeichen werden je Helm ausgetauscht. M=hell, m=Glanz, s=Schatten, y=Zierband
const HELM=['..........nnnnnnnn.......','........nnmmMMMMMMnn.....','......nnmmmMMMMMMMMMnn...','.....nmmmMMMMyyMMMMMMsn..','....nmmmMMMMMyyMMMMMMssn.','....nmmMMMMMMyyMMMMMMssn.','....nmmMMMMMMyyMMMMMMssn.','....nmmMMMMMMyyMMMMMMssn.','....nyyyyyyyyyyyyyyyyccn.','....nnnnnnnnnyynnnnnnnnn.','....nM.......yy.......sn.','....nM.......yy.......sn.','....nnnnnnnnnyynnnnnnnnn.','....nmMMnMnMMyyMMnMnMssn.','....nmMMnMnMMyyMMnMnMssn.','.....nmMMMMMMyyMMMMMssn..','......nnnnnnnnnnnnnnnn...'];
const faerb=(m)=>art(HELM.map(r=>[...r].map(c=>m[c]||c).join('')));
// l: Level, dessen Boss den Helm fallen laesst; z: Schmuck obendrauf
const HELME={
 eisen:{n:'Eisenhelm',b:faerb({}),f:['#cf4636','#96291f'],t:'Dein treuer erster Helm.'},
 kobold:{n:'Koboldkrone',l:'dorfB',b:faerb({m:'g',M:'g',s:'G'}),f:['#f2b93b','#c9822a'],z:'krone',t:'Besiegte Gegner lassen doppelt so viele Münzen fallen.'},
 spinne:{n:'Spinnenhelm',l:'waldB',b:faerb({m:'X',M:'x',s:'k',y:'r',c:'R'}),f:['#cf4636','#33283f'],z:'augen',t:'Deine Armbrustbolzen fesseln Gegner mit Spinnweben.'},
 schleim:{n:'Schleimhelm',l:'moorB',b:faerb({m:'W',M:'g',s:'G',y:'e',c:'g'}),f:['#7ad05a','#357538'],t:'Du kannst Gegnern auf den Kopf springen und prallst ab.'},
 turnier:{n:'Turnierhelm',l:'turB',b:faerb({m:'W',M:'b',s:'d',y:'e',c:'M'}),f:['#f8ecca','#cf4636'],z:'fluegel',t:'Dein Lanzenritt dauert länger und lädt viel schneller.'},
 rabe:{n:'Rabenhelm',l:'burgB',b:faerb({m:'X',M:'x',s:'k',y:'v',c:'v'}),f:['#7a5aa8','#33283f'],t:'Du hast mehr Zeit für den perfekten Konter.'},
 knochen:{n:'Knochenhelm',l:'verB',b:faerb({m:'W',M:'e',s:'M',y:'s',c:'S'}),f:['#a98ad0','#7a5aa8'],z:'horn',t:'Einmal pro Level stehst du nach einem K.o. sofort wieder auf.'},
 glut:{n:'Gluthelm',l:'schB',b:faerb({m:'S',M:'X',s:'x',y:'y',c:'r'}),f:['#ffa83a','#e8562a'],z:'glut',t:'Schwere Treffer tun nur halb so weh.'},
 schwinge:{n:'Schwingenhelm',l:'dachB',b:faerb({m:'M',M:'s',s:'S',y:'b',c:'d'}),f:['#6f95dc','#3d63ad'],z:'fluegel',t:'Halte Springen gedrückt, um sanft zu gleiten.'},
 geist:{n:'Geisterhelm',l:'him3',b:faerb({m:'W',M:'m',s:'b',y:'W',c:'M'}),f:['#e8eef4','#a9c4f0'],t:'Nach einem Treffer bist du doppelt so lange geschützt.'},
 zauber:{n:'Sternenhelm',l:'himB',b:faerb({m:'V',M:'v',s:'x',y:'y',c:'c'}),f:['#f2b93b','#7a5aa8'],z:'hut',t:'Dein Heldenmut lädt sich ganz von allein auf.'},
 drache:{n:'Drachenhelm',l:'pfadB',b:faerb({m:'y',M:'r',s:'R',y:'y',c:'c'}),f:['#f2b93b','#cf4636'],z:'horn',t:'Dein dritter Schwertschlag schießt eine Feuerwelle.'},
 schatten:{n:'Schattenhelm',l:'geh3',b:faerb({m:'x',M:'k',s:'k',y:'r',c:'R'}),f:['#cf4636','#16141c'],t:'Dein Schatten schlägt jeden Schwerthieb noch einmal mit.'}};

/* ---------- Spielstand ---------- */
let S={mu:0,up:{},done:{},helm:'eisen',mute:false,quiet:false,key:{},zeit:{},rek:{},geist:{}};
try{const o=JSON.parse(localStorage.getItem('ritter-rabauke')||'null');if(o)S={...S,...o}}catch(e){}
const save=()=>{try{localStorage.setItem('ritter-rabauke',JSON.stringify(S))}catch(e){}},U=k=>S.up[k]||0,maxHp=()=>4+U('herz');
const UP=[
 {k:'wirbel',i:'wirbel',n:'Schwertwirbel',d:'Taste Q. Du drehst dich unverwundbar durch alle Gegner. Stufe 2 lädt schneller.',c:[30,90]},
 {k:'armbrust',i:'armbrust',n:'Armbrust',d:'Taste E. Schießt Bolzen auf weit entfernte Gegner. Stufe 2: Der Bolzen durchbohrt mehrere. Stufe 3: drei auf einmal.',c:[50,110,200]},
 {k:'schwert',i:'schwert',n:'Schärfere Klinge',d:'Dein Schwert macht mehr Schaden.',c:[40,90,170]},
 {k:'herz',i:'herz',n:'Dickeres Fell',d:'Ein ganzes Herz mehr.',c:[40,80,140,220]},
 {k:'wurf',i:'wurf',n:'Schildwurf',d:'Taste F. Dein Schild fliegt wie ein Bumerang und kommt zurück. Stufe 2: weiter und stärker.',c:[90,180]},
 {k:'stiefel',i:'stiefel',n:'Federstiefel',d:'Du kannst in der Luft noch einmal springen.',c:[120]},
 {k:'magnet',i:'magnet',n:'Münzmagnet',d:'Münzen fliegen von allein zu dir.',c:[45,100]},
 {k:'freund',i:'freund',n:'Flämmchen',d:'Ein Babydrache fliegt mit und spuckt Feuer auf Gegner. Stufe 2 schießt schneller. Stufe 3 lässt beim Riesenschwert Feuer regnen.',c:[150,260,420],w:()=>S.done.moorB,z:'Besiege zuerst Blubberbert im Nebelmoor.'},
 {k:'pferd',i:'pferd',n:'Lanzenritt',d:'Taste C. Du steigst auf ein fliegendes Pferd und rammst mit der langen Lanze alles um. Steuere mit Springen nach oben. Stufe 2: länger und schneller bereit.',c:[260,420],w:()=>S.done.turB,z:'Besiege zuerst Sir Blech beim Turnier.'}];

/* ---------- Ton ---------- */
let AC,MG,MU,NB,vol=1;
function audio(){try{if(!AC){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 AC=new(window.AudioContext||window.webkitAudioContext)();const cp=AC.createDynamicsCompressor();cp.connect(AC.destination);MG=AC.createGain();MG.connect(cp);MU=AC.createGain();MU.connect(MG);NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1}
 MG.gain.value=S.mute?0:.9;MU.gain.value=S.quiet?0:.55;if(AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}}
function beep(f,d=.1,type='square',to=f,v=.12,at=0,out){if(!AC||S.mute||!vol)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(max(20,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out||MG);o.start(t);o.stop(t+d)}
function noise(d,f,to=f,v=.2,at=0,type='bandpass',q=.8){if(!AC||S.mute||!vol)return;const t=AC.currentTime+at,n=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();n.buffer=NB;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(max(30,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(b).connect(g).connect(MG);n.start(t,random()*.4,d+.02)}
const seq=(a,st,d,type,v)=>a.forEach((f,i)=>beep(f,d,type,f,v,i*st)),vary=()=>.94+random()*.12;let mT=0,mN=0;
const FX={
 hieb:i=>{noise(.13,1400+i*500,4200+i*700,.26);beep(300+i*60,.07,'triangle',180,.08)},treff:()=>{noise(.07,1800,500,.35);beep(210*vary(),.1,'square',90,.13)},
 kling:()=>{beep(1900*vary(),.1,'square',2300,.06);beep(2900,.16,'triangle',2600,.12,.01);noise(.05,5000,7000,.12)},
 konter:()=>{seq([1175,1760,2349],.05,.3,'triangle',.2);noise(.2,6000,2500,.3);beep(130,.3,'sine',60,.4)},
 block:()=>{noise(.1,700,300,.4);beep(170,.12,'square',110,.12)},sprung:()=>{beep(230,.16,'square',520,.08);noise(.1,900,2200,.1)},sprung2:()=>{beep(420,.18,'square',900,.08);noise(.2,1500,5000,.14)},land:()=>noise(.07,300,140,.2,0,'lowpass'),schritt:()=>{noise(.03,2600*vary(),1800,.05);beep(1300*vary(),.02,'triangle',900,.025)},
 muenze:()=>{const t=performance.now();mN=t-mT<450?min(mN+1,9):0;mT=t;beep(988*1.06**mN,.05,'square',988*1.06**mN,.06);beep(1319*1.06**mN,.16,'square',1319*1.06**mN,.06,.05)},
 aua:()=>{beep(330,.24,'sawtooth',110,.18);noise(.12,900,300,.3)},ko:()=>seq([392,330,262,196],.13,.22,'square',.12),plopp:()=>{beep(300,.12,'square',760,.1);noise(.1,1500,3500,.2)},
 pfeil:()=>{noise(.12,3000,1200,.2);beep(700,.08,'triangle',300,.1)},bolzen:()=>{beep(180,.06,'square',90,.18);noise(.14,2200,5000,.24)},wirbel:()=>{for(let i=0;i<4;i++)noise(.14,900,3800,.24,i*.1)},wurf:()=>{for(let i=0;i<3;i++)noise(.1,700,1900,.2,i*.09);beep(500,.3,'triangle',900,.07)},
 kiste:()=>{noise(.16,700,250,.45);beep(150,.1,'square',70,.14)},truhe:()=>seq([523,659,784,1047],.07,.2,'square',.09),herz:()=>seq([659,880,1175],.07,.2,'triangle',.2),fahne:()=>seq([392,523,659,784],.09,.26,'square',.09),
 wiehern:()=>{for(let i=0;i<7;i++)beep(1050-i*75+(i%2)*160,.09,'sawtooth',900-i*80,.09,i*.055)},huf:()=>{beep(190*vary(),.05,'square',90,.14);noise(.04,1100,500,.16)},
 bereit:()=>seq([784,988,1319],.07,.22,'triangle',.16),ult:()=>{seq([196,294,392,587],.06,.5,'sawtooth',.1);noise(.7,300,3500,.3)},wumms:()=>{beep(110,.5,'sine',34,.6);noise(.45,500,80,.55,0,'lowpass')},
 bruell:()=>{beep(130,.9,'sawtooth',62,.24);beep(97,.9,'square',50,.14,.03);noise(.9,500,180,.4)},feuer:()=>noise(.5,500,1100,.28,0,'lowpass'),alarm:()=>{beep(880,.09,'square',880,.1);beep(880,.09,'square',880,.1,.13)},lachen:()=>{for(let i=0;i<4;i++)beep(190-i*13,.13,'sawtooth',120-i*8,.18,i*.16)},
 sieg:()=>{seq([523,523,523,659,784,659,784,1047],.13,.3,'square',.1);seq([262,330,392,523],.26,.4,'triangle',.18)},klick:()=>beep(620,.05,'square',780,.06),kauf:()=>{FX.kling();seq([523,784,1047],.08,.2,'square',.08)}};
// Musik: Laute mit Bordun und Trommel. Zahlen sind Tonstufen, Punkte Pausen
const LIED={d:[60,'0.42.4 7.54.2 0.42.4 5.32.. 4.75.4 9.75.4 2.45.3 2.10..'.replace(/ /g,''),.15,[0,2,4,5,7,9,10]],w:[57,'0..3.4 7..5.3 4..2.0 -..... 0..3.4 7..9.7 5..4.2 3.....'.replace(/ /g,''),.19,[0,2,3,5,7,9,10]],k:[50,'0.0.70.0.80.7.5.0.0.70.0.98.7.5.'.replace(/ /g,''),.14,[0,2,3,5,7,8,11]],v:[52,'0...3...2...-...0...5...4...3...'.replace(/ /g,''),.21,[0,1,3,5,7,8,10]]};
let nN=0,nT=0;function musik(){if(!AC||S.mute||S.quiet||AC.state!=='running')return;const l=LIED[mode==='play'?(G.boss&&G.boss.an?'k':TH[G.L.th].lied):'d'],[g,m,st,sk]=l;if(nT<AC.currentTime-.4)nT=AC.currentTime+.05;while(nT<AC.currentTime+.18){const at=nT-AC.currentTime,c=m[nN%m.length],f=n=>440*2**((n-69)/12);if(c>='0'){const q=+c,n=g+12+sk[q%7]+12*floor(q/7);beep(f(n),.32,'triangle',f(n),.13,at,MU);beep(f(n)*2,.12,'square',f(n)*2,.018,at,MU)}if(nN%6===0){beep(f(g-12),.8,'triangle',f(g-12),.14,at,MU);beep(f(g-5),.8,'sine',f(g-5),.08,at,MU)}if(nN%6===3||l===LIED.k&&nN%2===0)beep(95,.09,'sine',45,.2,at,MU);nN++;nT+=st}}
