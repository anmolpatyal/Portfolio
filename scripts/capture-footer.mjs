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
await send('Page.navigate',{url:'http://127.0.0.1:5173/'});
await pause(2500);
await send('Runtime.evaluate',{expression:"document.body.innerHTML='<video src=\"/videos/desk-animation.mp4\" muted preload=\"auto\"></video>'; document.querySelector('video').load();"});
await pause(2000);
await send('Runtime.evaluate',{expression:"document.querySelector('video').pause(); document.querySelector('video').currentTime = 1;"});
await pause(900);
const capture=await send('Runtime.evaluate',{expression:"(() => { const v=document.querySelector('video'); const c=document.createElement('canvas'); c.width=1280; c.height=Math.round(1280*v.videoHeight/v.videoWidth); c.getContext('2d').drawImage(v,0,0,c.width,c.height); return c.toDataURL('image/jpeg',.85); })()",returnByValue:true});
if(!capture.result.value?.startsWith('data:image/jpeg')) { console.log(JSON.stringify(capture)); throw new Error('Could not capture video poster'); }
await fs.writeFile('public/images/footer-poster.jpg',Buffer.from(capture.result.value.split(',')[1],'base64'));
await send('Browser.close');socket.close();
