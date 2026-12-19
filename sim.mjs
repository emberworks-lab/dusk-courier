// Autopilot balance simulation: a competent pilot flies each route in-page.
import { spawn } from 'node:child_process';
const CHROME = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell';
const GAME = 'file://' + process.env.HOME + '/workspace/makefun-flightgame-entry/game/index.html';
const chrome = spawn(CHROME, ['--headless','--disable-gpu','--no-sandbox','--window-size=1280,720',
  '--remote-debugging-port=0','--user-data-dir=/tmp/dc-sim-profile','about:blank'],
  { stdio: ['ignore','pipe','pipe'] });
const wsUrl = await new Promise((res, rej) => {
  let buf=''; chrome.stderr.on('data', d => { buf+=d;
    const m=buf.match(/DevTools listening on (ws:\/\/\S+)/); if(m) res(m[1]); });
  setTimeout(()=>rej(new Error('no devtools')),20000);
});
const host=new URL(wsUrl).host;
const targets=await (await fetch(`http://${host}/json/list`)).json();
const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let id=0; const pending=new Map();
ws.addEventListener('message',e=>{const m=JSON.parse(e.data);
  if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}});
const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);
  ws.send(JSON.stringify({id:i,method,params}));});
await send('Page.enable'); await send('Runtime.enable');
await send('Page.navigate',{url:GAME});
await new Promise(r=>setTimeout(r,900));
const expr = process.env.DEBUG ? `
(function(){__start(2);let t=0;const rows=[];
while(__game.screen==='play'&&t<220){const S=__game;const next=S.rings.find(r=>!r.hit&&!r.missed);
let targetAlt=next?next.alt:240;let want;if(S.speed<52)want=-22;else if(S.alt<targetAlt-12)want=S.speed>74?20:9;else if(S.alt>targetAlt+16)want=-15;else want=2;
S.pitch+=Math.max(-3.75,Math.min(3.75,want-S.pitch));__update(0.05);t+=0.05;
if(Math.abs(t%10)<0.03)rows.push([Math.round(t),Math.round(S.dist),Math.round(S.alt),Math.round(S.speed),Math.round(S.pitch),next?Math.round(next.d)+'/'+Math.round(next.alt):'-',S.ringsHit,Math.round(S.timer)].join(' '));}
return rows.join('\\n')+'\\n'+JSON.stringify(__game.result);})()` : `
(function(){
  const out=[];
  for(let route=0;route<3;route++){
    for(const skill of ['good','sloppy']){
      __start(route);
      let t=0;
      while(__game.screen==='play' && t<220){
        const S=__game;
        const next=S.rings.find(r=>!r.hit&&!r.missed);
        let targetAlt = next? next.alt : 240;
        if(skill==='sloppy') targetAlt += Math.sin(t*0.9)*55;
        // energy management: dive if slow, climb if fast and below target
        let want;
        if(S.speed<52) want=-22;
        else if(S.alt<targetAlt-12) want=S.speed>74?20:9;
        else if(S.alt>targetAlt+16) want=-15;
        else want=2;
        if(skill==='sloppy') want+=Math.sin(t*1.7)*7;
        S.pitch += Math.max(-75*0.05,Math.min(75*0.05,want-S.pitch));
        __update(0.05); t+=0.05;
      }
      const S=__game;
      out.push({route,skill,result:S.result?S.result.kind:S.screen,
        time:Math.round(t),timerLeft:S.result?+S.result.timeLeft.toFixed(1):null,
        rings:S.ringsHit+'/'+S.ringsTotal,score:S.score,grade:S.grade});
    }
  }
  return JSON.stringify(out,null,1);
})()`;
const {result}=await send('Runtime.evaluate',{expression:expr,returnByValue:true});
console.log(result.result.value || JSON.stringify(result));
ws.close(); chrome.kill();
