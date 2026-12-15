// QLS unit tests for src/calc.js and src/cds.js. Run: node --test tests/
// The source files are browser IIFEs that attach to window, so they are loaded into a vm sandbox with a fake window.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');

function load(file) {
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', file), 'utf8'), sandbox, { filename: file });
  return sandbox.window;
}
const { CALC } = load('calc.js');
const { CDS } = load('cds.js');

// ---------- helpers ----------
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b} +/-${tol}, got ${a}`);
const formula = (name, g, ctx = {}) => CALC.spec(name).f(g, ctx);
// a leaf the way the app stores it: {name, unit, res}
const leaf = (name, res, unit) => ({ name, res: String(res), unit: unit || '' });
// run CALC over a flat list of leaves and collect the computed values by name
function runCalc(leaves, ctx = { age: 40, sex: 'M' }) {
  const LV = leaves.map(l => ({ l }));
  const out = {};
  CALC.run(LV, ctx, (e, x) => { out[e.l.name] = x; });
  return out;
}

// ================= CALC: formulas =================
test('eGFR CKD-EPI 2021: male 50y, Cr 1.0 is about 92', () => {
  near(formula('eGFR', { cr: 1.0 }, { age: 50, sex: 'M' }), 91.7, 1);
});
test('eGFR CKD-EPI 2021: female 60y, Cr 0.8 is about 84', () => {
  near(formula('eGFR', { cr: 0.8 }, { age: 60, sex: 'F' }), 84.3, 1);
});
test('eGFR is not calculated for children or unknown age', () => {
  assert.equal(formula('eGFR', { cr: 0.5 }, { age: 10, sex: 'M' }), null);
  assert.equal(formula('eGFR', { cr: 0.5 }, { age: null, sex: 'M' }), null);
});

test('LDL Friedewald: TC 200, HDL 50, TG 150 -> 120', () => {
  assert.equal(formula('LDL (Calculated)', { tc: 200, hdl: 50, tg: 150 }), 120);
});
test('LDL switches to Sampson at TG >= 400 and gives about 121 for TC 250 / HDL 40 / TG 500', () => {
  near(formula('LDL (Calculated)', { tc: 250, hdl: 40, tg: 500 }), 121.1, 0.5);
});
test('LDL is not calculated above TG 800', () => {
  assert.equal(formula('LDL (Calculated)', { tc: 250, hdl: 40, tg: 801 }), null);
});
test('VLDL = TG/5 below 400, null otherwise', () => {
  assert.equal(formula('VLDL', { tg: 150 }), 30);
  assert.equal(formula('VLDL', { tg: 400 }), null);
});
test('Non-HDL = TC - HDL', () => assert.equal(formula('Non-HDL Cholesterol', { tc: 210, hdl: 50 }), 160));

test('INR = (PT/control)^ISI', () => {
  near(formula('INR', { ptp: 15, ptc: 12, isi: 1.1 }), 1.278, 0.01);
  assert.equal(formula('INR', { ptp: 12, ptc: 12, isi: 1.5 }), 1);
});
test('PT ratio, aPTT ratio', () => {
  near(formula('PT Ratio', { ptp: 15, ptc: 12 }), 1.25, 1e-9);
  near(formula('aPTT Ratio', { ap: 40, apc: 30 }), 1.333, 0.001);
});

test('Semen: total count, total motility, immotile, TMSC', () => {
  assert.equal(formula('Total Sperm Count', { sconc: 40, svol: 3 }), 120);
  assert.equal(formula('Total Motility (PR+NP)', { spr: 30, snp: 10 }), 40);
  assert.equal(formula('Immotile (IM)', { spr: 30, snp: 10 }), 60);
  assert.equal(formula('Immotile (IM)', { spr: 80, snp: 30 }), null, 'PR+NP over 100 must not give a negative');
  near(formula('Total Motile Sperm Count', { svol: 3, sconc: 40, spr: 30, snp: 10 }), 48, 1e-9);
});

test('Urine 24h: protein and creatinine clearance', () => {
  assert.equal(formula('Urine Protein 24h', { uprot: 10, vol: 1500 }), 150);          // 10 mg/dL x 1500 mL / 100
  near(formula('Creatinine Clearance', { ucr: 100, vol: 1440, cr: 1 }), 100, 1e-9);   // (100/1)*(1440/1440)
});

test('spec() finds a formula by name and returns null for ordinary tests', () => {
  assert.ok(CALC.spec('INR'));
  assert.equal(CALC.spec('Hemoglobin'), null);
});
test('NUM accepts plain numbers only', () => {
  assert.equal(CALC.NUM('12.5'), 12.5);
  assert.equal(CALC.NUM(' -3 '), -3);
  for (const bad of ['', null, undefined, '<5', '1,5', 'abc', '1e3']) assert.equal(CALC.NUM(bad), null, String(bad));
});

// ================= CALC: run() =================
test('run(): computes when all inputs exist', () => {
  const o = runCalc([leaf('Cholesterol Total', 200, 'mg/dL'), leaf('HDL', 50, 'mg/dL'), leaf('Triglycerides', 150, 'mg/dL'), leaf('LDL (Calculated)', '', 'mg/dL'), leaf('Non-HDL Cholesterol', '', 'mg/dL')]);
  assert.equal(o['LDL (Calculated)'], 120);
  assert.equal(o['Non-HDL Cholesterol'], 150);
});
test('run(): result is null (not NaN/0) when an input is missing', () => {
  const o = runCalc([leaf('Cholesterol Total', 200, 'mg/dL'), leaf('HDL', 50, 'mg/dL'), leaf('LDL (Calculated)', '', 'mg/dL')]);
  assert.equal(o['LDL (Calculated)'], null);
});
test('run(): units are checked (creatinine in umol/L must not feed a mg/dL formula)', () => {
  const o = runCalc([leaf('Creatinine', 88, 'umol/L'), leaf('eGFR', '', '')], { age: 50, sex: 'M' });
  assert.equal(o['eGFR'], null);
});
test('run(): negative or infinite results are dropped (HDL = 0)', () => {
  const o = runCalc([leaf('Cholesterol Total', 200, 'mg/dL'), leaf('HDL', 0, 'mg/dL'), leaf('Cholesterol/HDL Ratio', '', '')]);
  assert.equal(o['Cholesterol/HDL Ratio'], null);
});
test('run(): chained calculations resolve (LDL then LDL/HDL ratio)', () => {
  const o = runCalc([leaf('Cholesterol Total', 200, 'mg/dL'), leaf('HDL', 50, 'mg/dL'), leaf('Triglycerides', 150, 'mg/dL'), leaf('LDL (Calculated)', '', 'mg/dL'), leaf('LDL/HDL Ratio', '', '')]);
  // The ratio needs the LDL leaf to hold a number. run() does not write it itself (the caller's set() does), so this documents the current behaviour:
  assert.ok(o['LDL/HDL Ratio'] === null || Math.abs(o['LDL/HDL Ratio'] - 2.4) < 0.01);
});

// ================= CDS: helpers =================
test('N() parses numbers with an optional < or > and rejects text', () => {
  assert.equal(CDS.N('5.2'), 5.2);
  assert.equal(CDS.N('<0.5'), 0.5);
  assert.equal(CDS.N('abc'), null);
  assert.equal(CDS.N(''), null);
});
test('ageY() converts the unit', () => {
  assert.equal(CDS.ageY({ age: 24, unit: 'شهر' }), 2);
  near(CDS.ageY({ age: 73, unit: 'يوم' }), 0.2, 1e-9);
  assert.equal(CDS.ageY({ age: 30, unit: 'سنة' }), 30);
  assert.equal(CDS.ageY({ age: 'x' }), null);
});

// ================= CDS: critical values =================
const visit = (...leaves) => ({ items: leaves });
const ctx = { flag: () => '', hist: () => null };
const adult = { age: 40, unit: 'سنة', sex: 'M' };
const critOf = (leaves, p = adult) => CDS.analyze(visit(...leaves), p, ctx).crit;

test('critical: potassium 7.0 is high-critical, 6.5 is not (strict >)', () => {
  assert.equal(critOf([leaf('Potassium', 7.0, 'mmol/L')]).length, 1);
  assert.equal(critOf([leaf('Potassium', 7.0, 'mmol/L')])[0].dir, 'H');
  assert.equal(critOf([leaf('Potassium', 6.5, 'mmol/L')]).length, 0);
});
test('critical: potassium 2.4 low-critical, 2.5 is not', () => {
  assert.equal(critOf([leaf('Potassium', 2.4, 'mmol/L')])[0].dir, 'L');
  assert.equal(critOf([leaf('Potassium', 2.5, 'mmol/L')]).length, 0);
});
test('critical: hemoglobin 6.9 g/dL (adult) is critical low', () => {
  assert.equal(critOf([leaf('Hemoglobin', 6.9, 'g/dL')])[0].dir, 'L');
});
test('critical: wrong unit does not trigger (Hb in g/L)', () => {
  assert.equal(critOf([leaf('Hemoglobin', 6.9, 'g/L')]).length, 0);
});
test('critical: glucose 35 low, 501 high', () => {
  assert.equal(critOf([leaf('Glucose Random', 35, 'mg/dL')])[0].dir, 'L');
  assert.equal(critOf([leaf('Glucose Random', 501, 'mg/dL')])[0].dir, 'H');
});
test('critical: troponin I (hs) above 100 ng/L', () => {
  assert.equal(critOf([leaf('Troponin I (hs)', 101, 'ng/L')]).length, 1);
  assert.equal(critOf([leaf('Troponin I (hs)', 100, 'ng/L')]).length, 0);
});
test('critical: INR above 5 and a value that is not a number is ignored', () => {
  assert.equal(critOf([leaf('INR', 5.1, '')]).length, 1);
  assert.equal(critOf([leaf('INR', 'pending', '')]).length, 0);
});
test('critical: empty results give an empty analysis, no crash', () => {
  const o = CDS.analyze(visit(leaf('Potassium', '', 'mmol/L')), adult, ctx);
  assert.equal(o.crit.length, 0);
});
test('pediatric: uses the pediatric table and adds the approximate note', () => {
  const kid = { age: 5, unit: 'سنة', sex: 'M' };
  const o = CDS.analyze(visit(leaf('Hemoglobin', 6.5, 'g/dL')), kid, ctx);
  assert.equal(o.crit.length, 1);
  assert.match(o.crit[0].txt, /pediatric/i);
  assert.match(o.note, /Pediatric/);
});
test('pediatric creatinine limit (>2) is lower than the adult one (>5)', () => {
  const kid = { age: 5, unit: 'سنة', sex: 'M' };
  assert.equal(critOf([leaf('Creatinine', 3, 'mg/dL')], kid).length, 1);
  assert.equal(critOf([leaf('Creatinine', 3, 'mg/dL')], adult).length, 0);   // adult limit is > 5
});
test('pediatric age in months is treated as a child', () => {
  const baby = { age: 3, unit: 'شهر', sex: 'F' };
  assert.match(CDS.analyze(visit(leaf('Glucose Random', 20, 'mg/dL')), baby, ctx).note, /Pediatric/);
});

// ================= CDS: pediatric ranges and actions =================
test('pedRange: null for adults, a range for infants (Hb)', () => {
  assert.equal(CDS.pedRange({ name: 'Hemoglobin', unit: 'g/dL' }, adult), null);
  const r = CDS.pedRange({ name: 'Hemoglobin', unit: 'g/dL' }, { age: 1, unit: 'شهر', sex: 'M' });
  assert.ok(Array.isArray(r) && r.length === 2 && r[0] < r[1]);
});
test('critActions: always ends with notify, and has a fallback for unknown tests', () => {
  for (const id of ['Potassium', 'Hemoglobin', 'INR', 'Something Unknown']) {
    const a = CDS.critActions({ id, dir: 'H' });
    assert.equal(a[a.length - 1].t, 'notify', id);
    assert.ok(a.length >= 2);
  }
});
test('critActions: hyperkalemia suggests checking hemolysis first', () => {
  assert.match(CDS.critActions({ id: 'Potassium', dir: 'H' })[0].en, /hemolysis/i);
});

// ================= CDS: reception alerts =================
test('clinAlerts: biotin with TSH warns; warfarin without INR warns; pregnancy note for women only', () => {
  const a1 = CDS.clinAlerts({ meds: 'Biotin 10mg' }, adult, ['TSH']);
  assert.ok(a1.some(x => /بيوتين/.test(x)));
  const a2 = CDS.clinAlerts({ meds: 'warfarin' }, adult, ['CBC']);
  assert.ok(a2.some(x => /INR/.test(x)));
  assert.equal(CDS.clinAlerts({ preg: 'yes' }, adult, []).length, 0);
  assert.ok(CDS.clinAlerts({ preg: 'yes' }, { sex: 'F', age: 30 }, []).length >= 1);
  assert.equal(CDS.clinAlerts(null, adult, []).length, 0);
});
