// Checks that sounds arriving after the first tap still get decoded and played (music loops start).
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const BR=fs.readFileSync(path.join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.__dec=0;window.__started=0;const d=AudioContext.prototype.decodeAudioData;AudioContext.prototype.decodeAudioData=function(a,ok,no){return d.call(this,a,x=>{window.__dec++;ok&&ok(x)},no)};const s=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){window.__started++;return s.apply(this,a)}});
 await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
 await p.route('**/snd/*.mp3',async r=>{await new Promise(x=>setTimeout(x,2500));r.continue()}); // sounds arrive late, after the player has started
 await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});const early=await p.evaluate(()=>Object.keys(window.__snd).length);await p.click('#bSolo');
 await p.waitForFunction(()=>window.__dec>=20,null,{timeout:60000});await p.waitForTimeout(500);
 console.log(JSON.stringify({soundsLoadedBeforeStart:early,decodedAfterStart:await p.evaluate(()=>window.__dec),loopsStarted:await p.evaluate(()=>window.__started),errs}));await b.close()})();
