const {chromium,devices}=require('playwright');const fs=require('fs');
const BR=fs.readFileSync(require('path').join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 async function run(name,opts,touch){const ctx=await b.newContext(opts);const p=await ctx.newPage();const errs=[],ext=[];
  p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text().slice(0,200))});
  await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://localhost:8765'))return r.continue();if(u.includes('bridge.playgama.com/v2/stable/playgama-bridge.js'))return r.fulfill({contentType:'text/javascript',body:BR});ext.push(u.slice(0,120));r.abort()});
  await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible',timeout:40000});await p.waitForTimeout(800);
  await p.screenshot({path:name+'-1title.png'});
  const info=await p.evaluate(()=>({platform:bridge.platform.id,dev:bridge.device.type,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight,ch:document.documentElement.clientHeight}));
  if(touch)await p.tap('#bSolo');else await p.click('#bSolo');await p.waitForTimeout(1500);await p.screenshot({path:name+'-2start.png'});
  // dismiss any dialogs/coach by clicking visible primary buttons in dialog
  for(let i=0;i<4;i++){const d=await p.$('#dl:not(.hide) button');if(!d)break;if(touch)await d.tap();else await d.click();await p.waitForTimeout(500)}
  if(!touch){await p.keyboard.down('w');await p.waitForTimeout(2500);await p.keyboard.down('d');await p.waitForTimeout(1200);await p.keyboard.up('d');await p.keyboard.press(' ');await p.waitForTimeout(1500);await p.keyboard.up('w')}
  else{const s=await p.$('#stick');const bx=s&&await s.boundingBox();if(bx){await p.touchscreen.tap(bx.x+bx.width/2+30,bx.y+bx.height/2-30)}const f=await p.$('#fire');if(f)await f.tap();await p.waitForTimeout(2500)}
  await p.screenshot({path:name+'-3play.png'});
  const st=await p.evaluate(()=>({hud:!document.getElementById('hud').classList.contains('hide'),stick:!!document.getElementById('stick')&&!document.getElementById('stick').classList.contains('hide'),txt:document.getElementById('st')?.innerText.slice(0,160)}));
  await p.reload();await p.waitForSelector('#bSolo',{state:'visible',timeout:40000});const cont=await p.textContent('#bSolo');
  console.log(name,JSON.stringify({info,st,afterReloadButton:cont,errs:errs.slice(0,8),ext:[...new Set(ext)].slice(0,8)}));await ctx.close()}
 await run('desk',{viewport:{width:1280,height:720}},false);
 await run('square',{viewport:{width:700,height:700}},false);
 await run('phone',{...devices['iPhone SE']},true);
 await run('phoneland',{...devices['iPhone SE landscape']},true);
 await b.close()})();
