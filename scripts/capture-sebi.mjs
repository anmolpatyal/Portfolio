import fs from 'node:fs/promises';
const targets = await (await fetch('http://127.0.0.1:9238/json')).json();
const socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
let id = 0;
const pending = new Map();
socket.addEventListener('message', ({ data }) => { const message = JSON.parse(data); if (pending.has(message.id)) { const task = pending.get(message.id); pending.delete(message.id); message.error ? task.reject(message.error) : task.resolve(message.result); } });
function send(method, params = {}) { return new Promise((resolve, reject) => { const request = ++id; pending.set(request, { resolve, reject }); socket.send(JSON.stringify({ id: request, method, params })); }); }
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
for (const [name, url] of [['sebis-daughters','https://sebisdaughters.com/']]) {
 await send('Page.navigate', { url });
 await pause(15000);
 const result = await send('Runtime.evaluate', { expression: `(() => { const elements = [...document.querySelectorAll('button,a,[role="button"]')]; for (const el of elements) { const label = (el.innerText || el.getAttribute('aria-label') || '').trim(); if (/^(no thanks|no, thanks|close|close popup|dismiss|accept all|accept cookies)$/i.test(label)) el.click(); } return {title:document.title,shopify:!!window.Shopify,dialogs:[...document.querySelectorAll('iframe')].map(x=>({src:x.src,id:x.id})).slice(0,10)}; })()`, returnByValue: true });
 console.log(name, JSON.stringify(result.result.value));
 if(name==='stadium') {
  await send('Runtime.evaluate',{expression:`(() => { document.querySelectorAll('[id*="wheelio"],[class*="wheelio"],[id*="spin"],[class*="spin-win"]').forEach(el => {if(el.offsetWidth>300 && el.offsetHeight>300) el.style.display='none';}); document.body.style.overflow='auto'; })()`});
 }
 await pause(600);
 await send('Runtime.evaluate', {expression: "document.querySelectorAll('[class*=preloader],[id*=preloader],.page-loader,#loading').forEach(el=>el.style.setProperty('display','none','important')); document.body.style.overflow='auto';"}); const shot = await send('Page.captureScreenshot', { format:'png', captureBeyondViewport:false });
 await fs.writeFile(`public/images/${name}.png`, Buffer.from(shot.data, 'base64'));
}
await send('Browser.close');
socket.close();

