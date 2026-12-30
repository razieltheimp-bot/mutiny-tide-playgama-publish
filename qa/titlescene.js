// Title-screen battle: screenshots at several moments and sizes with motion on, plus the analytics events sent.
const {chromium,devices}=require('playwright');const fs=require('fs');
const BR=fs.readFileSync(require('path').join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();
 for(const[name,o]of[['desk',{viewport:{width:1280,height:720}}],['phone',{...devices['iPhone 13']}],['phoneland',{...devices['iPhone 13 landscape']}],['tablet',{...devices['iPad Mini'],deviceScaleFactor:1}],['square',{viewport:{width:700,height:700}}],['phoneland-se',{...devices['iPhone SE landscape']}]]){
  const ctx=await b.newContext({...o,deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
  await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});
  await p.evaluate(()=>{window.__ev=[];const P=Object.getPrototypeOf(bridge.analytics),s=P.send;P.send=function(n,d){window.__ev.push([n,d]);try{return s.call(this,n,d)}catch{}}});
  const T=()=>p.evaluate(()=>performance.now()/1000);
  for(const[i,w]of[[1,2600],[2,1700],[3,1400],[4,1300]]){await p.waitForTimeout(w);await p.screenshot({path:`titlescene-${name}-${i}.png`})}
  await p.waitForTimeout(1500);await p.evaluate(()=>document.getElementById('bHow').click());await p.waitForTimeout(400);await p.evaluate(()=>{document.querySelector('#dl button, #db button')?.click()});
  await p.waitForTimeout(300);await p.evaluate(()=>document.getElementById('bSolo').click());await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>({ev:window.__ev,hud:!document.getElementById('hud').classList.contains('hide')}));console.log(name,JSON.stringify({...r,errs}));await ctx.close()}
 await b.close()})();
