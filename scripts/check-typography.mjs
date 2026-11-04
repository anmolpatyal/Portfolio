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
for(let attempt=0;attempt<20;attempt++){await pause(500);const ready=await send('Runtime.evaluate',{expression:"!!document.querySelector('.hero') && !document.querySelector('.portfolio-loader') && document.fonts.status==='loaded'",returnByValue:true});if(ready.result.value)break;}
for(const width of [1440,390]){await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});await pause(800);const r=await send('Runtime.evaluate',{expression:"JSON.stringify({title:document.title,font:getComputedStyle(document.body).fontFamily,goga:document.fonts.check('16px Goga'),overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelector('main').children].map(x=>x.id),heroNameWidth:Math.round(document.querySelector('.hero-name').getBoundingClientRect().width)})",returnByValue:true});console.log(width,r.result.value);if(width===1440){const shot=await send('Page.captureScreenshot',{format:'png'});await fs.writeFile(process.env.TEMP+'/anmol-goga-preview.png',Buffer.from(shot.data,'base64'));}}
await send('Browser.close');socket.close();
