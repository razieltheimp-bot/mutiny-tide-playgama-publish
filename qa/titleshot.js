// Screenshots of the title screen at phone and desktop sizes.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();for(const [n,w,h,t] of [['phone',390,700,true],['phoneland',700,340,true],['desk',1280,720,false]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:t,isMobile:t});const p=await c.newPage();
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.waitForTimeout(2500);
 console.log(n,await p.evaluate(()=>JSON.stringify({focus:document.activeElement?.id,splash:[...document.body.children].filter(e=>getComputedStyle(e).position==='fixed'&&e.id!=='title').map(e=>e.id||e.className||e.tagName)})));
 await p.screenshot({path:`title-${n}.png`});await c.close()}await b.close()})();
