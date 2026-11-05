import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';

const browser = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--remote-debugging-port=9238',
  '--user-data-dir=C:/Anmol potfolio/.browser-check-projects', 'about:blank',
], { detached: true, stdio: 'ignore', windowsHide: true });
browser.unref();
await new Promise(resolve => setTimeout(resolve, 2500));
const source = await fs.readFile(new URL('./capture-sebi.mjs', import.meta.url), 'utf8');
const capture = source.replace(
  "[['sebis-daughters','https://sebisdaughters.com/']]",
  "[['sacred-archive','https://sacred-archive.webflow.io/'],['brandfy','https://brandfy.ai/']]",
).replace('title:document.title,shopify:', 'title:document.title,text:document.body.innerText.slice(0,2500),shopify:');
await import(`data:text/javascript;base64,${Buffer.from(capture).toString('base64')}`);
