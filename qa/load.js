// Times how long the title screen takes to appear on a slow phone connection (1.6 Mbit/s, 150 ms latency), then checks the sounds still all arrive.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
 const c=await p.context().newCDPSession(p);await c.send('Network.enable');await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:750e3/8});
 const t0=Date.now();await p.goto('http://localhost:8765/',{waitUntil:'commit'});await p.waitForSelector('#bSolo',{state:'visible',timeout:60000});const title=Date.now()-t0;
 await p.click('#bSolo');await p.waitForFunction(()=>Object.keys(window.__snd||{}).length>=20,null,{timeout:60000});const sounds=Date.now()-t0;
 await p.waitForTimeout(1500);const moving=await p.evaluate(()=>new Promise(r=>{const c=document.getElementById('c'),a=c.toDataURL();setTimeout(()=>r(c.toDataURL()!==a),700)}));
 console.log(JSON.stringify({titleScreenMs:title,allSoundsLoadedMs:sounds,soundsLoaded:await p.evaluate(()=>Object.keys(window.__snd).length),gameRunning:moving,errs}));await b.close()})();
