// Bridge first, then saved progress, then sounds and the game, then game_ready.
(async()=>{
 const bar=document.querySelector('#boot b'),pc=v=>{bar.style.width=v+'%';try{bridge.setGameLoadingProgress(Math.round(v))}catch{}},wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
 try{await bridge.initialize()}catch(e){console.warn('Bridge',e)}
 pc(8);window.__save={};
 try{let v=await wait(bridge.storage.get('mutiny-tide',false),8000);if(typeof v==='string')v=JSON.parse(v);if(v&&typeof v==='object')window.__save=v}catch{}
 pc(15);const S=['sail','battle','sea','cannon1','cannon2','cannon3','cannon4','cannon5','hit1','hit2','hit3','break1','break2','coin','bell','good','ok','win','bad','grim'];let n=0;window.__snd={};
 await wait(Promise.all([...S.map(async k=>{try{const q=await fetch('snd/'+k+'.mp3');if(q.ok)window.__snd[k]=await q.arrayBuffer()}catch{}pc(15+70*++n/S.length)}),document.fonts?.load('40px "Pirata One"'),document.fonts?.load('700 16px "Alegreya Sans"')]),20000);
 await new Promise((ok,no)=>{const s=document.createElement('script');s.src='game.js';s.onload=ok;s.onerror=no;document.body.append(s)});
 pc(100);document.getElementById('title').classList.remove('load');document.getElementById('boot').remove();
 requestAnimationFrame(()=>requestAnimationFrame(()=>bridge.platform.sendMessage('game_ready')));
})();
