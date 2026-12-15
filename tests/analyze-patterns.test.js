// QLS tests for CDS.analyze pattern/consistency rules, plus regression tests for esc() and eGFR with unknown sex.
// Run: node --test tests/analyze-patterns.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');

const SRC = f => path.join(__dirname, '..', 'src', f);
function load(file) {
  const sb = { window: {}, console }; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(SRC(file), 'utf8'), sb, { filename: file });
  return sb.window;
}
const { CDS } = load('cds.js');
const { CALC } = load('calc.js');

// ---- a tiny reference-range table so flag() and range() behave like the app for the tests
const RANGES = [
  [/^hemoglobin$/i, [12, 16]], [/^mcv$/i, [80, 100]], [/^mch$/i, [27, 33]], [/^mchc$/i, [32, 36]], [/^rbc/i, [4.0, 5.5]],
  [/^hct$/i, [36, 46]], [/^rdw/i, [11.5, 14.5]], [/^wbc/i, [4, 11]], [/^platelets?/i, [150, 450]], [/^troponin/i, [0, 14]]
];
const rangeOf = l => { const r = RANGES.find(x => x[0].test(l.name)); return r ? r[1] : null; };
const flag = l => { const r = rangeOf(l), n = CDS.N(l.res); if (!r || n == null) return ''; return n < r[0] ? 'L' : n > r[1] ? 'H' : ''; };
const ctx = { flag, range: rangeOf, hist: () => null };
const leaf = (name, res, unit) => ({ name, res: String(res), unit: unit || '' });
const run = (leaves, p = { age: 40, unit: 'سنة', sex: 'M' }) => CDS.analyze({ items: leaves }, p, ctx);
const ids = o => Array.from(o.interp, x => x.id);
const hasAlert = (o, re) => Array.from(o.alerts).some(a => re.test(a.txt));

// ================= CBC patterns =================
const HB = (v) => leaf('Hemoglobin', v, 'g/dL'), MCV = v => leaf('MCV', v, 'fL'), MCH = v => leaf('MCH', v, 'pg'), RBC = v => leaf('RBC Count', v, '10^6/uL');
const WBC = v => leaf('WBC', v, '10^3/uL'), PLT = v => leaf('Platelets', v, '10^3/uL');

test('microcytic anemia with high RBC: Mentzer < 13 favors thalassemia trait', () => {
  const o = run([HB(9.5), MCV(62), MCH(19), RBC(5.4)]);          // 62/5.4 = 11.5
  assert.ok(ids(o).includes('cbc-micro'));
  assert.match(o.interp.find(x => x.id == 'cbc-micro').text, /thalassemia trait/);
});
test('microcytic anemia with low RBC: Mentzer > 13 favors iron deficiency', () => {
  const o = run([HB(9.0), MCV(68), MCH(20), RBC(3.8)]);          // 17.9
  assert.match(o.interp.find(x => x.id == 'cbc-micro').text, /iron deficiency/);
});
test('microcytosis with raised RBC and normal Hb is its own pattern', () => {
  const ii = ids(run([HB(13.5), MCV(70), RBC(5.9)]));
  assert.ok(ii.includes('cbc-micro-poly'));
  assert.ok(!ii.includes('cbc-micro'));
});
test('macrocytic anemia vs macrocytosis without anemia', () => {
  assert.ok(ids(run([HB(9), MCV(110)])).includes('cbc-macro'));
  const ii = ids(run([HB(14), MCV(110)]));
  assert.ok(ii.includes('cbc-macro-only') && !ii.includes('cbc-macro'));
});
test('normocytic anemia', () => assert.ok(ids(run([HB(9), MCV(90)])).includes('cbc-normo')));
test('normal CBC produces no patterns and no critical results', () => {
  const o = run([HB(14), MCV(90), MCH(29), RBC(4.8), WBC(7), PLT(250)]);
  assert.equal(o.interp.length, 0);
  assert.equal(o.crit.length, 0);
});
test('pancytopenia (3 lines low) and bicytopenia (2 lines low)', () => {
  assert.ok(ids(run([HB(8), WBC(2.5), PLT(80)])).includes('cbc-pancyto'));
  const ii = ids(run([HB(8), WBC(2.5), PLT(250)]));
  assert.ok(ii.includes('cbc-bicyto') && !ii.includes('cbc-pancyto'));
});
test('leukocytosis without a differential asks for one; thrombocytosis flagged', () => {
  const o = run([WBC(16), PLT(600)]);
  assert.ok(o.interp.find(x => x.id == 'cbc-leuko').title.includes('no differential'));
  assert.ok(ids(o).includes('cbc-thrombocytosis'));
});
test('neutrophilia is classified from the percentage and the WBC (absolute count computed)', () => {
  const o = run([WBC(16), leaf('Neutrophils', 80, '%')]);         // 12.8 x10^3
  assert.match(o.interp.find(x => x.id == 'cbc-leuko').text, /neutrophilia/);
});

// ================= consistency / plausibility =================
test('rule of three: Hb 12 with HCT 45 is flagged, Hb 12 with HCT 36 is not', () => {
  assert.ok(hasAlert(run([HB(12), leaf('HCT', 45, '%')]), /rule of three/i));
  assert.ok(!hasAlert(run([HB(12), leaf('HCT', 36, '%')]), /rule of three/i));
});
test('MCHC above 36.5 is flagged', () => assert.ok(hasAlert(run([leaf('MCHC', 38, 'g/dL')]), /MCHC 38/)));
test('MCV recalculated from HCT/RBC must agree within 5 fL', () => {
  assert.ok(hasAlert(run([leaf('HCT', 40, '%'), RBC(5), MCV(100)]), /Reported MCV/));       // calc 80
  assert.ok(!hasAlert(run([leaf('HCT', 40, '%'), RBC(5), MCV(82)]), /Reported MCV/));
});
test('differential that does not add up to 100 is flagged (catalog names are capitalized: regression)', () => {
  const bad = ['Neutrophils', 'Lymphocytes', 'Monocytes', 'Eosinophils'].map((n, i) => leaf(n, [50, 30, 8, 2][i], '%'));   // 90
  assert.ok(hasAlert(run(bad), /add up to 90/));
  const ok = ['Neutrophils', 'Lymphocytes', 'Monocytes', 'Eosinophils'].map((n, i) => leaf(n, [55, 33, 9, 3][i], '%'));    // 100
  assert.ok(!hasAlert(run(ok), /add up/));
});
test('NRBC: corrected WBC = WBC x 100/(100+NRBC)', () => {
  const o = run([WBC(11), leaf('NRBC', 10, '/100 WBC')]);
  assert.ok(hasAlert(o, /Corrected WBC = .* = 10 10\^3/), JSON.stringify(Array.from(o.alerts, a => a.txt)));
});
test('absolute neutrophil count below 0.5 is critical (computed)', () => {
  const o = run([WBC(2.0), leaf('Neutrophils', 20, '%')]);        // 0.4
  assert.ok(Array.from(o.crit).some(c => c.id == 'ANC'));
});
test('implausible hemoglobin (1.9 or 23) is flagged for verification', () => {
  assert.ok(hasAlert(run([HB(1.9)]), /implausibly|incompatible/i));
  assert.ok(hasAlert(run([HB(23)]), /implausibly|incompatible/i));
});

// ================= serology =================
test('HBsAg reactive; HIV reactive; HCV reactive', () => {
  assert.ok(ids(run([leaf('HBsAg', 'Reactive')])).includes('ser-hbv'));
  assert.ok(ids(run([leaf('HIV 1/2 Ag/Ab', 'Positive')])).includes('ser-hiv'));
  assert.ok(ids(run([leaf('HCV Ab', 'Reactive')])).includes('ser-hcv'));
  assert.ok(!ids(run([leaf('HBsAg', 'Non-reactive')])).includes('ser-hbv'));
});
test('VDRL alone asks for confirmation; VDRL + TPHA together is the syphilis pattern', () => {
  assert.ok(ids(run([leaf('VDRL', 'Reactive')])).includes('ser-vdrl'));
  const ii = ids(run([leaf('VDRL', 'Reactive'), leaf('TPHA', 'Reactive')]));
  assert.ok(ii.includes('ser-syph') && !ii.includes('ser-vdrl'));
});
test('Widal titer 1:160 triggers, 1:80 does not', () => {
  assert.ok(ids(run([leaf('Salmonella typhi O', '1:160')])).includes('ser-widal'));
  assert.ok(!ids(run([leaf('Salmonella typhi O', '1:80')])).includes('ser-widal'));
});

// ================= cardiac =================
test('hs-troponin >= 5x ULN is escalated to a critical result', () => {
  const o = run([leaf('Troponin I (hs)', 80, 'ng/L')]);            // ULN 14 -> 5x = 70
  assert.ok(Array.from(o.crit).some(c => /troponin/i.test(c.id)));
});

// ================= pediatric guard =================
test('children do not get adult leukocytosis wording (neutrophilia/lymphocytosis rules are adult-only)', () => {
  const o = run([WBC(16), leaf('Lymphocytes', 70, '%')], { age: 4, unit: 'سنة', sex: 'M' });
  const t = o.interp.find(x => x.id == 'cbc-leuko');
  assert.ok(!t || !/lymphocytosis/.test(t.text));
});

// ================= regression: eGFR with unknown sex (fixed in the patch) =================
test('eGFR is NOT calculated when sex is unknown', () => {
  const f = CALC.spec('eGFR').f;
  assert.equal(f({ cr: 1.0 }, { age: 50, sex: null }), null);
  assert.equal(f({ cr: 1.0 }, { age: 50, sex: undefined }), null);
  assert.ok(f({ cr: 1.0 }, { age: 50, sex: 'M' }) > 80);
});

// ================= regression: esc() must escape the single quote (fixed in the patch) =================
test("esc() escapes & < > \" and '", () => {
  const html = fs.readFileSync(SRC('index.html'), 'utf8');
  const i = html.indexOf('const esc='), j = html.indexOf('\n', i);
  const esc = vm.runInNewContext('(function(){' + html.slice(i, j) + ';return esc})()');
  assert.equal(esc(`<a href="x" onclick='y'>&`), '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;');
  assert.equal(esc(null), '');
  assert.equal(esc(0), '0');
});
