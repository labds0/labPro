// Mandatory reception fields: name, age, sex always; phone when the admin setting reqPhone is on.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
const m = html.match(/function ptMissing\(d,reqPhone\)\{[^\n]*\}\n/);
assert.ok(m, 'ptMissing must exist');
const sb = {}; vm.createContext(sb); vm.runInContext(m[0] + ';this.f=ptMissing', sb);
const ok = { name: 'سارة', age: '34', sex: 'F', phone: '0100' };
const miss = (o, r) => Array.from(sb.f(Object.assign({}, ok, o), r));

test('complete record passes with and without phone rule', () => { assert.deepEqual(miss({}, true), []); assert.deepEqual(miss({ phone: '' }, false), []); });
test('empty phone blocks only when the setting is on', () => { assert.deepEqual(miss({ phone: ' ' }, true), ['رقم الهاتف']); assert.deepEqual(miss({ phone: '' }, false), []); });
test('name, age and sex are always required', () => {
  assert.deepEqual(miss({ name: ' ' }, false), ['الاسم']);
  assert.deepEqual(miss({ age: '' }, false), ['السن']);
  assert.deepEqual(miss({ age: 'abc' }, false), ['السن']);
  assert.deepEqual(miss({ sex: '' }, false), ['النوع']);
  assert.deepEqual(miss({ name: '', age: '', sex: '', phone: '' }, true), ['الاسم', 'السن', 'النوع', 'رقم الهاتف']);
});
test('age 0 (newborn) is accepted', () => assert.deepEqual(miss({ age: '0' }, false), []));
test('saveVisit uses the check, and the phone toggle is admin-only', () => {
  assert.match(html, /ptMissing\(d,opt\('reqPhone',true\)\)/);
  assert.match(html, /\(!CU\|\|CU\.admin\)\?sCk\('s_rp'/);
  assert.match(html, /if\(e&&\(!CU\|\|CU\.admin\)\)S_\.reqPhone=e\.checked/);
});
test('sex select has an empty choice so it cannot be left on a silent default', () => assert.match(html, /<option value="" [^>]*>— اختر —<\/option>/));

test('catalog: type+grade parameters use the lab grade list Few, +, ++, +++, ++++', () => {
  const cat = fs.readFileSync(path.join(__dirname, '..', 'src', 'catalog.js'), 'utf8');
  assert.match(cat, /QTY:'Few\/\+\/\+\+\/\+\+\+\/\+\+\+\+'/);
  assert.ok(!/Loaded|\+1\/\+2/.test(cat.match(/QTY:'[^']*'/)[0]));
});

test('report preview tightens notes/comment/footer so a panel fits one page, and only then', () => {
  assert.match(html, /fitCss=\(l,g,G\)=>/);
  assert.match(html, /for\(let lv=1;lv<=3;lv\+\+\)\{FL\[g\]=lv;if\(await measure\(g,G\)===1\)\{n=1;break\}\}if\(n>1\)FL\[g\]=0/);
});

// Result-window jitter: each table's columns must have exactly one owner.
test('column fitters do not fight (no layout jitter in result window)', () => {
  const fs = require('fs'), path = require('path');
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.match(h, /id="qlsSettle"/);
  assert.match(h, /t\.dataset\.nmw='1'/);
  assert.match(h, /t\.dataset\.nmw\)return/);
  assert.match(h, /classList\.contains\('mfxfix'\)/);
  assert.match(h, /cbcx table\.cmp\.dn td:nth-child\(2\) > input\.rn\{width:100% !important/);
});

test('typing a result never rewrites the box inline style or grows columns', () => {
  const fs = require('fs'), path = require('path');
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.ok(!/rc\.style\.cssText=f=='A'/.test(h), 'onRes must not reset cssText');
  assert.match(h, /text width only: scrollWidth/);
  assert.match(h, /getAttribute|dataset\.nmw\)return/);
});

test('layout engine: one owner for result-window geometry', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  for (const k of ['id="qlsSettle"', 'function qown', 'function qreapply', 'data-qo', 'function qcult', 'MutationObserver']) assert.ok(h.includes(k), k);
});
test('reception: separate patient-title input beside the name, no scroll in the alerts card', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.match(h, /id="r_pt"/);
  assert.match(h, /class="nmf"/);
  assert.match(h, /\.reg \.rgR>\.rc2\{overflow:hidden!important/);
});

test('themes: berry and sky skins, switchable from the theme button', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  for (const k of ['id="qlsSkin"', "berry", "sky", 'qls_skin', 'window.thmToggle']) assert.ok(h.includes(k), k);
  assert.ok(h.includes('#prevov'), 'print preview must stay excluded from skinning');
});
test('reception: header chips never wrap over the result tabs', () => {
  const h = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.match(h, /#mbox \.ptbar\{flex-wrap:nowrap!important/);
});

test('reception: cycle-phase field removed and grid is 4 aligned columns', () => {
  const h = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.ok(!/id="r_ph"/.test(h), 'cycle phase select must be gone');
  assert.ok(/\.reg \.rgR \.g6\{display:grid!important;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)!important/.test(h));
});
test('result validation: urine default text values do not block saving other panels', () => {
  const h = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.ok(/_nd=\(window\.NORM_DEF\|\|\{\}\)\[l\.name\]/.test(h));
});

test('urine Amorphous: Nil/Urate/Phosphate with a grade box', () => {
  const c = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'catalog.js'), 'utf8');
  assert.ok(/@Amorphous\tAmorphous;;m:Nil\/Urate\/Phosphate~\$QTY@1/.test(c));
});

test('graded multi-type findings use the type select + grade box everywhere', () => {
  const c = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'catalog.js'), 'utf8');
  assert.ok(!/;n=1;p=/.test(c), 'no free-text type+grade definitions left');
  assert.ok(/@Crystal\tCrystal;;m:Nil\/Calcium oxalate monohydrate/.test(c));
  assert.ok(/@Casts\tCasts;;m:Nil\/Hyaline\/Granular/.test(c));
});

test('layout engine: row planning reserves the comment strip and owns column mode', () => {
  const h = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.ok(/data-qown/.test(h));
  assert.ok(/hcbhost'\)\?70:0/.test(h));
});
test('all normal values of graded findings are Nil', () => {
  const c = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'catalog.js'), 'utf8');
  assert.ok(/PARA:'Nil\//.test(c));
  assert.ok(!/@Mucus \[m:Absent\/Prese\]\tMucus;;m:Absent/.test(c));
});

test('per-section report toggles (hide / solo) exist and are honored by the report builder', () => {
  const html = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'index.html'), 'utf8');
  assert.ok(/function grpRep\(/.test(html));
  assert.ok(/class="grh/.test(html) && /class="gro/.test(html));
  assert.ok(/const SOLO=v\.items\.some/.test(html) && /!x\.rh&&\(!SOLO\|\|x\.ro\)/.test(html));
});
