// Safety net: every script the app ships must at least compile, and every <script src> must exist.
// Catches a typo before it reaches a lab. Run: node --test tests/syntax.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const nodeFiles = ['main.js', 'license.js', 'storage.js', 'qvnet.js', 'preload.js', 'preload-act.js'];
for (const f of nodeFiles) test(`${f} compiles (CommonJS)`, () => { new vm.Script('(function(exports,require,module,__filename,__dirname){' + read(f) + '\n})', { filename: f }); });

const browserFiles = fs.readdirSync(path.join(ROOT, 'src')).filter(n => n.endsWith('.js'));
for (const f of browserFiles) test(`src/${f} compiles (browser script)`, () => { new vm.Script(read('src/' + f), { filename: f }); });

for (const page of ['src/index.html', 'src/activate.html']) {
  const html = read(page);
  const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  blocks.forEach((m, i) => {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) {
      const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/)[1];
      test(`${page}: <script src="${src}"> exists`, () => assert.ok(fs.existsSync(path.join(ROOT, 'src', src)), src));
    } else if (!/type\s*=\s*["'](?!text\/javascript|module)/i.test(attrs)) {
      test(`${page}: inline script #${i + 1} compiles`, () => { new vm.Script(m[2], { filename: `${page}#${i + 1}` }); });
    }
  });
}
test('package.json is valid and its build.files list points at real files', () => {
  const p = JSON.parse(read('package.json'));
  for (const f of p.build.files.filter(x => !x.includes('*'))) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  assert.ok(!p.build.files.some(x => /tests/.test(x)), 'tests must not be packaged');
});

// The dagger symbol must never appear anywhere in the program (screen, print, texts).
test('no dagger (U+2020) character or entity in any shipped source file', () => {
  const files = ['main.js', 'license.js', 'storage.js', 'qvnet.js', 'preload.js', 'preload-act.js'].concat(fs.readdirSync(path.join(ROOT, 'src')).filter(n => /\.(js|html|css)$/.test(n)).map(n => 'src/' + n));
  for (const f of files) assert.ok(!/\u2020|&dagger;|&#8224;|&#x2020;/i.test(read(f)), f + ' contains a dagger');
});

test('result-entry window keeps parameter names and result values bold', () => {
  const h = read('src/index.html');
  assert.ok(/id="qlsBoldEntry"/.test(h) && /td\.nm1\{font-weight:700!important\}/.test(h));
});
