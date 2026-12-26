// Simulates a platform that never un-pauses after an ad: the game must offer "Tap to continue" and resume on tap.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://localhost:8765'))return r.continue();if(u.includes('playgama-bridge.js'))return r.fulfill({contentType:'text/javascript',body:BR});r.abort()});
 await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.click('#bSolo');await p.waitForTimeout(1000);
 const frames=()=>p.evaluate(()=>new Promise(r=>{const c=document.getElementById('c'),a=c.toDataURL();setTimeout(()=>r(c.toDataURL()!==a),700)}));
 await p.keyboard.down('w');await p.waitForTimeout(800);
 const before=await frames();
 await p.evaluate(()=>{try{bridge.advertisement.showInterstitial('port_departure')}catch{}Object.defineProperty(bridge.platform,'isPaused',{get:()=>true,configurable:true})});
 await p.waitForTimeout(1500);const frozen=!(await frames());
 await p.waitForTimeout(4000);const shown=await p.isVisible('#resume');
 if(shown)await p.click('#resume');await p.waitForTimeout(600);const after=await frames();
 console.log(JSON.stringify({movingBefore:before,frozenWhilePaused:frozen,resumeButtonShown:shown,movingAfterTap:after}));await b.close()})();
