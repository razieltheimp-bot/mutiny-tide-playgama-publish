// iPads report themselves as a Mac by default. Checks the game still gives touch controls there.
const {chromium,devices}=require('playwright');const fs=require('fs');
const BR=fs.readFileSync(require('path').join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();
 const UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15';
 for(const[name,o]of[['ipad-as-mac',{viewport:{width:1024,height:768},hasTouch:true,isMobile:true,userAgent:UA}],['real-desktop',{viewport:{width:1280,height:720}}]]){
  const ctx=await b.newContext(o);const p=await ctx.newPage();await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
  await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});if(o.hasTouch)await p.tap('#bSolo');else await p.click('#bSolo');await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>{const v=id=>{const e=document.getElementById(id);return!!e&&e.getBoundingClientRect().width>0};return{bridgeSays:bridge.device.type,coarse:matchMedia('(pointer:coarse)').matches,anyFine:matchMedia('(any-pointer:fine)').matches,touchPoints:navigator.maxTouchPoints,joystick:v('stick'),fireButton:v('fire'),tip:document.getElementById('coach')?.innerText.slice(0,70)}});
  console.log(name,JSON.stringify(r));await ctx.close()}
 await b.close()})();
