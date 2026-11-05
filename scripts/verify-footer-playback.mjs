import assert from 'node:assert/strict';
const targets = await (await fetch('http://127.0.0.1:9238/json')).json();
const socket = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
let id = 0;
const pending = new Map();
socket.addEventListener('message', ({data}) => {
  const message = JSON.parse(data);
  if (pending.has(message.id)) {
    const {resolve, reject} = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(message.error) : resolve(message.result);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  pending.set(++id, {resolve, reject});
  socket.send(JSON.stringify({id, method, params}));
});
const evaluate = async expression => (await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true})).result.value;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  await send('Page.navigate', {url: process.argv[2] || 'http://localhost:5173/'});
  await wait(4000);
  await evaluate("document.querySelector('#footer').scrollIntoView({behavior:'instant'})");
  await wait(5000);
  const state = () => evaluate("JSON.stringify({time:document.querySelector('video')?.currentTime,paused:document.querySelector('video')?.paused,error:document.querySelector('video')?.error?.message,button:document.querySelector('.film-footer-bottom button').textContent})");
  const first = JSON.parse(await state());
  await wait(1500);
  const second = JSON.parse(await state());
  console.log({first, second});
  assert.equal(second.paused, false);
  assert.ok(second.time > first.time, 'Video must advance');
  await evaluate("document.querySelector('.film-footer-bottom button').click()");
  await wait(300);
  assert.equal(JSON.parse(await state()).paused, true);
  await evaluate("document.querySelector('.film-footer-bottom button').click()");
  await wait(1000);
  assert.equal(JSON.parse(await state()).paused, false);
  console.log('Video advances; pause and resume pass.');
} finally { socket.close(); }
