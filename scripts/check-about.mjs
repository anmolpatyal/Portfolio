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
for (const width of [1440,390]) {
 await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
 await send('Page.navigate',{url:'http://127.0.0.1:5173/about'});
 await pause(3500);
 const result=await send('Runtime.evaluate',{expression:"JSON.stringify({title:document.title,heading:document.querySelector('h1')?.innerText,overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.querySelectorAll('.about-page img')].filter(img=>img.complete&&!img.naturalWidth).length,loader:!!document.querySelector('.portfolio-loader'),aboutLink:document.querySelector('[aria-current=page]')?.getAttribute('href')})",returnByValue:true});
 console.log(width,result.result.value);
 if(width===1440){const shot=await send('Page.captureScreenshot',{format:'png'});await fs.writeFile(process.env.TEMP+'/anmol-about-preview.png',Buffer.from(shot.data,'base64'));}
}
await send('Browser.close');socket.close();
