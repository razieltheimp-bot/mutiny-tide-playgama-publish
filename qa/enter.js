// Enter on the title screen (and from the name box) starts a voyage; the typed name is kept.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const out={};for(const how of ['body','name']){const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});
 if(how==='name'){await p.click('#nm');await p.keyboard.type('Anne')}await p.keyboard.press('Enter');await p.waitForTimeout(1200);
 out[how]={started:!(await p.isVisible('#title')),feed:(await p.textContent('#feed')).slice(0,40),errs};await p.close()}console.log(JSON.stringify(out));await b.close()})();
