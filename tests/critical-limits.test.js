// "Golden" table of every critical-value limit. If a limit in src/cds.js changes, one of these tests fails on purpose:
// a limit may only change together with a deliberate edit of this file (and the lab's sign-off).
// Rule today: a result is critical when it is STRICTLY below the low limit or STRICTLY above the high limit.
// Run: node --test tests/critical-limits.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const sb = { window: {}, console }; vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'cds.js'), 'utf8'), sb);
const CDS = sb.window.CDS;

const ctx = { flag: () => '', range: () => null, hist: () => null };
const crit = (name, unit, value, age) => CDS.analyze({ items: [{ name, res: String(value), unit }] }, { age, unit: 'سنة', sex: 'M' }, ctx).crit
  .filter(c => c.id === name);
const EPS = 0.001;

// [test name, unit, critical low, critical high]  (null = no limit on that side)
const ADULT = [
  ['Hemoglobin', 'g/dL', 7, 20], ['HCT', '%', 20, 60], ['WBC', '10^3/uL', 2, 30], ['Platelets', '10^3/uL', 20, 1000],
  ['Glucose Random', 'mg/dL', 40, 500], ['Potassium', 'mmol/L', 2.5, 6.5], ['Sodium', 'mmol/L', 120, 160],
  ['Calcium Total', 'mg/dL', 6, 13], ['Calcium Ionized', 'mmol/L', 0.8, 1.6], ['Magnesium', 'mg/dL', 1, 4.9],
  ['Phosphorus', 'mg/dL', 1, null], ['Creatinine', 'mg/dL', null, 5], ['BUN', 'mg/dL', null, 100],
  ['Bicarbonate', 'mmol/L', 10, 40], ['Lactate', 'mmol/L', null, 4], ['INR', '', null, 5], ['aPTT', 'sec', null, 100],
  ['Fibrinogen', 'mg/dL', 100, null], ['Troponin I (hs)', 'ng/L', null, 100]
];
const CHILD5 = [   // age 5 years (not an infant)
  ['Hemoglobin', 'g/dL', 7, 24], ['WBC', '10^3/uL', 2, 40], ['Platelets', '10^3/uL', 20, 1000], ['Glucose Random', 'mg/dL', 40, 400],
  ['Potassium', 'mmol/L', 2.5, 6.5], ['Sodium', 'mmol/L', 120, 160], ['Calcium Total', 'mg/dL', 7, 12.5],
  ['Creatinine', 'mg/dL', null, 2], ['Lactate', 'mmol/L', null, 4], ['INR', '', null, 4]
];

function table(rows, age, label) {
  for (const [name, unit, lo, hi] of rows) {
    test(`${label}: ${name} critical limits ${lo == null ? '-' : lo} / ${hi == null ? '-' : hi}`, () => {
      const mid = lo != null && hi != null ? (lo + hi) / 2 : lo != null ? lo + 1 : hi - 1;
      assert.equal(crit(name, unit, mid, age).length, 0, 'a mid-range value is never critical');
      if (lo != null) {
        assert.equal(crit(name, unit, lo, age).length, 0, 'exactly at the low limit is NOT critical');
        const r = crit(name, unit, +(lo - EPS).toFixed(4), age); assert.equal(r.length, 1, 'just below the low limit is critical'); assert.equal(r[0].dir, 'L');
      }
      if (hi != null) {
        assert.equal(crit(name, unit, hi, age).length, 0, 'exactly at the high limit is NOT critical');
        const r = crit(name, unit, +(hi + EPS).toFixed(4), age); assert.equal(r.length, 1, 'just above the high limit is critical'); assert.equal(r[0].dir, 'H');
      }
    });
  }
}
table(ADULT, 40, 'adult');
table(CHILD5, 5, 'child 5y');

test('the adult table is complete: no critical limit exists in cds.js that this file does not pin', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'cds.js'), 'utf8');
  const block = src.slice(src.indexOf('const CR = ['), src.indexOf('];', src.indexOf('const CR = [')));
  const rows = (block.match(/^\s*\[\//gm) || []).length;
  assert.equal(rows, ADULT.length, 'a limit was added/removed in CR: update ADULT above');
});
