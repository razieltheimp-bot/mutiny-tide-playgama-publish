// Needs a debug copy of the game (see README). Walks one nemesis through its life: made, comes back, promoted, remembered after a reload, killed.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
 const start=async()=>{await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});const m=await p.textContent('#msg');await p.click('#bSolo');await p.waitForTimeout(3500);return m};
 const out={};await start();
 const sink=()=>p.evaluate(()=>{const d=window.__dbg,m=d.me;let e=d.ents.find(e=>e.nm)||d.ents.find(e=>d.KINDS[e.k].t>0&&d.KINDS[e.k].t<5&&!d.KINDS[e.k].p&&e.home==null);if(!e)return'no navy ship';m.inv=0;m.x=e.x+120;m.y=e.y;const who=d.kn(e);d.hitMe(1e6,0);return who});
 const open=()=>p.evaluate(()=>{const d=window.__dbg,m=d.me;let ok=0;for(let i=0;i<3000&&!ok;i++){const x=400+Math.random()*6800,y=400+Math.random()*6800;if(d.clear(x,y,260)&&!d.towns().some(t=>Math.hypot(t.dx-x,t.dy-y)<1300)){m.x=x;m.y=y;m.inv=60;ok=1}}d.nemT=0;d.nemCome();return{moved:ok,sunk:m.sunk,modal:!!d.modal,ships:d.ents.filter(e=>e.nm||e.nl).map(e=>({flag:!!e.nm,ship:d.KINDS[e.k].n,hull:Math.round(e.mh),firm:d.FIRMS[e.f||0].s}))}});
 const list=()=>p.evaluate(()=>window.__dbg.nemL.map(n=>({n:n.n,r:n.r,k:window.__dbg.KINDS[n.k].n,w:n.w})));
 out.sunkBy=await sink();await p.waitForTimeout(3000);out.afterFirst=await list();out.feed1=await p.textContent('#feed');await p.waitForTimeout(3500);
 out.squad1=await open();await p.waitForTimeout(900);await p.screenshot({path:'nemesis-1.png'});out.feed2=await p.textContent('#feed');
 out.sunkAgainBy=await sink();await p.waitForTimeout(3000);out.afterSecond=await list();out.squadGone=await p.evaluate(()=>window.__dbg.ents.filter(e=>e.nm||e.nl).length);await p.waitForTimeout(3500);
 await p.evaluate(()=>{});await p.waitForTimeout(11000); // let the save reach storage
 out.titleLine=await start();out.afterReload=await list();
 out.squad2=await open();await p.waitForTimeout(900);await p.screenshot({path:'nemesis-2.png'});
 console.log(JSON.stringify(out,null,1));out.kill=await p.evaluate(()=>{const d=window.__dbg,e=d.ents.find(e=>e.nm),g=d.me.gold;if(!e)return'no flagship';d.hurt(e,{dmg:1e7,am:0,own:'me'});return{goldBefore:g}});await p.waitForTimeout(1500);
 out.afterKill=await list();out.goldAfter=await p.evaluate(()=>window.__dbg.me.gold);out.feed3=await p.textContent('#feed');out.errs=errs;
 console.log(JSON.stringify(out,null,1));await b.close()})();
