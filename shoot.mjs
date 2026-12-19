// Headless-Chromium screenshot + smoke-test driver for Dusk Courier.
// Usage: node shoot.mjs <outDir> [shot ...]   (menu play ring routes howto results)
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CHROME = process.env.CHROME ||
  (process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell');
const GAME = 'file://' + process.env.HOME + '/workspace/makefun-flightgame-entry/game/index.html';
const outDir = process.argv[2] || '/tmp/dcshots';
const shots = process.argv.slice(3).length ? process.argv.slice(3) : ['menu', 'ring', 'routes', 'results'];
mkdirSync(outDir, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--window-size=1280,720', '--remote-debugging-port=0',
  '--user-data-dir=/tmp/dc-chrome-profile', 'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  let buf = '';
  chrome.stderr.on('data', d => {
    buf += d;
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) resolve(m[1]);
  });
  chrome.on('exit', () => reject(new Error('chrome exited: ' + buf.slice(-400))));
  setTimeout(() => reject(new Error('no DevTools line: ' + buf.slice(-400))), 20000);
});
const host = new URL(wsUrl).host;
const targets = await (await fetch(`http://${host}/json/list`)).json();
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));

let nextId = 1;
const pending = new Map();
const problems = [];
ws.addEventListener('message', evt => {
  const msg = JSON.parse(evt.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === 'Runtime.exceptionThrown')
    problems.push('exception: ' + (msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text));
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error')
    problems.push('console: ' + msg.params.args.map(a => a.value ?? a.description ?? '').join(' '));
});
const send = (method, params = {}) => new Promise(resolve => {
  const id = nextId++;
  pending.set(id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});
const sleep = ms => new Promise(r => setTimeout(r, ms));

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +(process.env.WIDTH||1280), height: +(process.env.HEIGHT||720), deviceScaleFactor: 1, mobile: false });

for (const shot of shots) {
  await send('Page.navigate', { url: GAME + '?shot=' + shot });
  await sleep(1600);
  const { result } = await send('Runtime.evaluate', {
    expression: `JSON.stringify({screen:__game.screen,dist:Math.round(__game.dist),alt:Math.round(__game.alt),speed:Math.round(__game.speed),timer:Math.round(__game.timer)})`,
    returnByValue: true,
  });
  const cap = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
  const file = join(outDir, shot + '.jpg');
  writeFileSync(file, Buffer.from(cap.result.data, 'base64'));
  console.log(shot, result.result.value, '->', file);
}

/* smoke test: actually fly with keys for a few seconds */
await send('Page.navigate', { url: GAME + '?shot=play' });
await sleep(900);
for (const [key, code, vk] of [['s', 'KeyS', 83], ['w', 'KeyW', 87]]) {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk });
  await sleep(1400);
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk });
}
const { result } = await send('Runtime.evaluate', {
  expression: `JSON.stringify({screen:__game.screen,dist:Math.round(__game.dist),alt:Math.round(__game.alt),speed:Math.round(__game.speed),pitch:Math.round(__game.pitch)})`,
  returnByValue: true,
});
console.log('smoke after dive+climb:', result.result.value);
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console errors');
ws.close();
chrome.kill();
process.exit(problems.length ? 1 : 0);
