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
await send('Page.navigate',{url:'http://127.0.0.1:5173/'});for(let i=0;i<24;i++){await pause(500);const r=await send('Runtime.evaluate',{expression:"!!document.querySelector('.reference-hero-name')&&!document.querySelector('.portfolio-loader')",returnByValue:true});if(r.result.value)break;}
const samples=[];for(const x of [100,1300,100]){await send('Input.dispatchMouseEvent',{type:'mouseMoved',x,y:620});await pause(700);const r=await send('Runtime.evaluate',{expression:"JSON.stringify({first:document.querySelector('.name-first').getBoundingClientRect().width,preview:document.querySelector('.hero-inline-preview').getBoundingClientRect().width,last:document.querySelector('.name-last').getBoundingClientRect().width,image:document.querySelector('.hero-inline-slides .is-current').getAttribute('src'),overflow:document.documentElement.scrollWidth>innerWidth})",returnByValue:true});samples.push(JSON.parse(r.result.value));}console.log(JSON.stringify(samples));if(!(samples[1].first>samples[0].first&&samples[1].last<samples[0].last&&samples[1].preview<samples[0].preview))throw new Error('Elastic heading did not respond correctly');if(samples.some(x=>x.overflow))throw new Error('Horizontal overflow');console.log('Pointer response passed');await send('Browser.close');socket.close();
