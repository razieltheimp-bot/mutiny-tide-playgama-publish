// Docks at the home port, leaves, and checks the port_departure ad is requested after the tap and the game keeps running.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://localhost:8765'))return r.continue();if(u.includes('playgama-bridge.js'))return r.fulfill({contentType:'text/javascript',body:BR});r.abort()});
 await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.click('#bSolo');await p.waitForTimeout(1200);
 await p.evaluate(()=>{window.__sup=bridge.advertisement.isInterstitialSupported;try{Object.defineProperty(bridge.advertisement,'isInterstitialSupported',{get:()=>true,configurable:true})}catch(e){window.__sup='ERR '+e.message}window.__ads=[];bridge.advertisement.showInterstitial=w=>{window.__ads.push([w,Math.round(performance.now())])}});
 await p.keyboard.press('f');await p.waitForTimeout(800);const inPort=await p.isVisible('#px');
 const t0=await p.evaluate(()=>Math.round(performance.now()));if(inPort)await p.click('#px');
 const atTap=await p.evaluate(()=>window.__ads.length);await p.waitForTimeout(1500);const ads=await p.evaluate(()=>window.__ads);
 const moving=await p.evaluate(()=>new Promise(r=>{const c=document.getElementById('c'),a=c.toDataURL();setTimeout(()=>r(c.toDataURL()!==a),700)}));
 console.log(JSON.stringify({mockSupportsInterstitial:await p.evaluate(()=>window.__sup),inPort,adsRequestedDuringTap:atTap,ads:ads.map(a=>[a[0],a[1]-t0+'ms after tap']),gameRunningAfter:moving,errs}));await b.close()})();
