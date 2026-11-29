// Prints an API key (once) and the wrangler commands that register a lab in Cloudflare KV.
// Usage: node make-key.js "Lab name"
const crypto = require('crypto'), core = require('./core');
const name = (process.argv[2] || 'Laboratory').slice(0, 120), key = 'lk_' + crypto.randomBytes(24).toString('hex'), id = crypto.randomBytes(6).toString('hex');
core.sha(key).then(h => {
  require('fs').writeFileSync('kv-key.json', JSON.stringify({ id, name }));
  require('fs').writeFileSync('kv-lab.json', JSON.stringify({ name, profile: null }));
  console.log('API key (shown once; enter it in LabPro > Settings > Online verification):\n' + key + '\n');
  console.log('Then run these two commands (they upload the two small JSON files just created; delete the files afterwards):');
  console.log('npx wrangler kv key put --binding=LABPRO_KV --remote "k:' + h + '" --path kv-key.json');
  console.log('npx wrangler kv key put --binding=LABPRO_KV --remote "l:' + id + '" --path kv-lab.json');
});
