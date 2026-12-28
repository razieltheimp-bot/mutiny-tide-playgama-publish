// Needs a debug copy of the game (see README): checks the four companies spawn, look different, and pay out their own cargo.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
 await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.click('#bSolo');await p.waitForTimeout(4000);
 const census=await p.evaluate(()=>{const d=window.__dbg,o={};for(const e of d.ents){const K=d.KINDS[e.k],key=(K.p?'pirate':d.FIRMS[e.f||0].s)+(K.t&&!K.p?' navy':K.p?'':' trader');o[key]=(o[key]||0)+1}return o});
 const loot={};
 for(const f of [1,2,3,0]){const r=await p.evaluate(f=>{const d=window.__dbg,e=d.ents.find(e=>(e.f||0)===f&&!d.KINDS[e.k].t);if(!e)return null;const m=d.me;m.x=e.x-150;m.y=e.y;m.inv=30;const before={...m.cargo},mor=m.mor,spd=e.fs,hull=Math.round(e.mh);return{k:e.k,id:e.id,before,mor,spd,hull,kind:d.KINDS[e.k].n}},f);
  if(!r){loot[f]='no trader found';continue}await p.waitForTimeout(700);await p.screenshot({path:`firm-${f}.png`});
  const got=await p.evaluate(({id,before})=>{const d=window.__dbg,e=d.ents.find(e=>e.id===id);if(!e)return'gone';d.startBoard(e);const intro=document.getElementById('db').innerText.slice(0,260);d.fight.done(true,'',1);const text=document.getElementById('db').innerText.slice(0,200);const c={};for(const k in d.me.cargo)if(d.me.cargo[k]!==before[k])c[k]=d.me.cargo[k]-before[k];d.closeDlg();return{intro,text,c}},r);
  loot[f]={kind:r.kind,spd:r.spd,hull:r.hull,...got};await p.waitForTimeout(300)}
 console.log(JSON.stringify({census,loot,feed:await p.textContent('#feed'),errs},null,1));await b.close()})();
