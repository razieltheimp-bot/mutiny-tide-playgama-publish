// Bridge first, then saved progress, then fonts and the game, then game_ready. Sounds load in the background.
(async()=>{
 const bar=document.querySelector('#boot b'),pc=v=>{bar.style.width=v+'%';try{bridge.setGameLoadingProgress(Math.round(v))}catch{}},wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
 try{bridge.gameVersion='1.3.0'}catch{}
 try{await bridge.initialize()}catch(e){console.warn('Bridge',e)}
 pc(8);window.__save={};
 try{let v=await wait(bridge.storage.get('mutiny-tide',false),8000);if(typeof v==='string')v=JSON.parse(v);if(v&&typeof v==='object')window.__save=v}catch{}
 pc(15);
 // Only the fonts and the game itself hold up the title screen. Sounds (1.3 MB) load behind it, smallest first, and the game picks each one up as it arrives.
 const S=['hit1','hit2','hit3','break1','break2','coin','ok','cannon3','cannon4','cannon5','cannon1','good','bell','cannon2','grim','bad','win','sea','battle','sail'];window.__snd={};
 const snd=async k=>{for(let i=0;i<3;i++){try{const q=await fetch('snd/'+k+'.mp3');if(q.ok){window.__snd[k]=await q.arrayBuffer();try{window.__sndIn?.(k)}catch{}return}}catch{}await new Promise(r=>setTimeout(r,1500*(i+1)))}};
 const game=new Promise((ok,no)=>{const s=document.createElement('script');s.src='game.js';s.onload=ok;s.onerror=no;document.body.append(s)});
 await wait(Promise.all([document.fonts?.load('40px "Pirata One"'),document.fonts?.load('700 16px "Alegreya Sans"')]).catch(()=>{}),4000);pc(60);
 await game;
 (async()=>{for(let i=0;i<S.length;i+=4)await Promise.all(S.slice(i,i+4).map(snd))})();
 pc(100);document.getElementById('title').classList.remove('load');document.getElementById('boot').remove();
 requestAnimationFrame(()=>requestAnimationFrame(()=>bridge.platform.sendMessage('game_ready')));
})();
