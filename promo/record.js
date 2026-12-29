// Records one staged take of the game for the promo video. Needs the debug copy served on port 8765 (see README).
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'../qa/node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
const OUT=process.argv[2];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:540,height:960},recordVideo:{dir:OUT,size:{width:1080,height:1920}}});
 const t0=Date.now(),marks={},mark=k=>marks[k]=(Date.now()-t0)/1000;const p=await ctx.newPage();
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
 await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.waitForTimeout(1500);mark('title');await p.waitForTimeout(2200);
 await p.click('#bSolo');await p.waitForTimeout(1200);await p.evaluate(()=>{[...document.querySelectorAll('a,button,u,span')].find(e=>/skip tips/i.test(e.textContent)&&e.children.length===0)?.click();window.__dbg.me.gold=900});
 const near=(pred,dx=95)=>p.evaluate(({src,dx})=>{const d=window.__dbg,f=eval(src),e=d.ents.find(e=>f(e,d));if(!e)return null;const m=d.me;m.inv=999;m.hull=9999;e.v=0;e.s=20;m.a=e.a;m.x=e.x-Math.sin(e.a)*dx;m.y=e.y+Math.cos(e.a)*dx;m.v=0;return e.id},{src:pred.toString(),dx});
 const fireFor=async ms=>{for(let t=0;t<ms;t+=450){await p.keyboard.press(' ');await p.keyboard.press('q');await p.keyboard.press('e');await p.waitForTimeout(450)}};
 await p.keyboard.down('w');mark('sail');await p.waitForTimeout(2600);await p.keyboard.up('w');
 for(const[f,name]of[[1,'north'],[2,'east'],[3,'south']]){let id=null;for(let i=0;i<40&&id==null;i++){id=await near(eval(`(e,d)=>e.f===${f}&&!d.KINDS[e.k].t`));if(id==null)await p.waitForTimeout(1500)}
  await p.waitForTimeout(500);mark(name);if(id!=null)await fireFor(2700)}
 const id=await near((e,d)=>!d.KINDS[e.k].t&&e.k>0,70);await p.waitForTimeout(400);mark('board');
 await p.evaluate(id=>{const d=window.__dbg;d.startBoard(d.ents.find(e=>e.id===id)||d.ents.find(e=>!d.KINDS[e.k].t))},id);await p.waitForTimeout(2300);
 await p.evaluate(()=>window.__dbg.fight.done(true,'',1));mark('loot');await p.waitForTimeout(2600);await p.evaluate(()=>window.__dbg.closeDlg());
 await p.evaluate(()=>{const d=window.__dbg,m=d.me;const e=d.ents.find(e=>d.KINDS[e.k].t>0&&d.KINDS[e.k].t<5&&!d.KINDS[e.k].p&&e.home==null&&e.k<7)||d.ents.find(e=>d.KINDS[e.k].t>0&&d.KINDS[e.k].t<5);m.x=e.x+110;m.y=e.y;m.inv=0;m.hull=5});mark('sunk');
 await p.waitForTimeout(600);await p.evaluate(()=>window.__dbg.hitMe(1e6,0));await p.waitForTimeout(3800);
 for(let i=0;i<30;i++){if(await p.evaluate(()=>!window.__dbg.me.sunk))break;await p.waitForTimeout(400)}await p.waitForTimeout(2500);
 await p.evaluate(()=>{document.querySelectorAll('#db button').forEach(b=>/close|continue|no thanks|sail/i.test(b.textContent)&&b.click());const d=window.__dbg;if(d.modal)d.closeDlg()});
 const sq=await p.evaluate(()=>{const d=window.__dbg,m=d.me;for(let i=0;i<3000;i++){const x=400+Math.random()*6800,y=400+Math.random()*6800;if(d.clear(x,y,260)&&!d.towns().some(t=>Math.hypot(t.dx-x,t.dy-y)<1300)){m.x=x;m.y=y;break}}m.inv=999;m.hull=9999;d.nemT=0;d.nemCome();const s=d.ents.filter(e=>e.nm||e.nl);s.forEach((e,i)=>{e.x=m.x+150+i*70;e.y=m.y-260-i*40});return s.length});
 mark('nemesis');await fireFor(4200);mark('end');
 await ctx.close();const v=await p.video().path();fs.writeFileSync(path.join(OUT,'marks.json'),JSON.stringify({marks,video:v,squad:sq}));console.log(JSON.stringify({marks,video:v,squad:sq}));await b.close()})();
