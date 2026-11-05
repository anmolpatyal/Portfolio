const { spawnSync } = require('node:child_process');
const path = require('node:path');
const cli = path.join(process.env.LOCALAPPDATA, 'npm-cache/_npx/67eb4586ca667318/node_modules/vercel/dist/index.js');
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], { stdio: 'inherit', env: { ...process.env, NODE_USE_SYSTEM_CA: '1' }, windowsHide: true });
process.exit(result.status ?? 1);
