// Tablet check: iPad-sized touch screens in both orientations. Screenshots are tablet-<name>-title.png and -play.png.
const {chromium,devices}=require('playwright');const fs=require('fs');
const BR=fs.readFileSync(require('path').join(__dirname,'node_modules/@playgama/bridge/dist/playgama-bridge.js'),'utf8');
(async()=>{const b=await chromium.launch();
 for(const[name,d]of[['mini-port','iPad Mini'],['mini-land','iPad Mini landscape'],['pro11-port','iPad Pro 11'],['pro11-land','iPad Pro 11 landscape']]){
  const ctx=await b.newContext({...devices[d],deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/playgama-bridge.js',r=>r.fulfill({contentType:'text/javascript',body:BR}));
  await p.goto('http://localhost:8765/');await p.waitForSelector('#bSolo',{state:'visible'});await p.waitForTimeout(700);await p.screenshot({path:`tablet-${name}-title.png`});
  await p.tap('#bSolo');await p.waitForTimeout(2500);
  const s=await p.$('#stick'),bx=s&&await s.boundingBox();let moved=null;
  if(bx){const cx=bx.x+bx.width/2,cy=bx.y+bx.height/2;const c=await ctx.newCDPSession(p);const x0=await p.evaluate(()=>0);
   await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:cx,y:cy}]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:cx+35,y:cy-35}]});await p.waitForTimeout(2500);
   await p.screenshot({path:`tablet-${name}-play.png`});await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
  const info=await p.evaluate(()=>{const r=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return b.width?[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]:null};return{dev:bridge.device.type,tch:document.documentElement.classList.contains('tch')||document.body.classList.contains('tch'),vw:innerWidth,vh:innerHeight,stick:r('stick'),fire:r('fire'),st:r('st'),rt:r('rt'),coach:r('coach'),feed:r('feed'),mnu:r('mnu'),overflowX:document.documentElement.scrollWidth>innerWidth}});
  console.log(name,JSON.stringify({...info,errs}));await ctx.close()}
 await b.close()})();
