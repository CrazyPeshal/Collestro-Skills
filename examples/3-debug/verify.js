// verify.js — the regression test from the debug workflow, run against BOTH versions.
// Usage: node verify.js
// Expectation: buggy.js fails 3 of 4 checks; fixed.js passes all 4.
const assert = require('node:assert');
const buggy = require('./buggy.js').pageItems;
const fixed = require('./fixed.js').pageItems;

const items = ['inv-01','inv-02','inv-03','inv-04','inv-05','inv-06','inv-07','inv-08','inv-09','inv-10','inv-11','inv-12'];

function check(name, fn, impl) {
  try { fn(impl); return { name, pass: true }; }
  catch (e) { return { name, pass: false, msg: e.message.split('\n')[0] }; }
}

const checks = [
  ['page size is exact (5 requested, 5 returned, 12-item list)', f =>
    assert.equal(f(items, 1, 5).length, 5)],
  ['adjacent pages never overlap', f => {
    const p1 = f(items, 1, 5), p2 = f(items, 2, 5);
    assert.ok(!p1.some(x => p2.includes(x)), 'overlap between page 1 and 2');
  }],
  ['all pages together cover every item exactly once', f => {
    const seen = new Set();
    for (let page = 1; page <= Math.ceil(items.length / 5); page++)
      f(items, page, 5).forEach(x => seen.add(x));
    assert.equal(seen.size, items.length, `covered ${seen.size} of ${items.length}`);
  }],
  ['boundary inputs are safe (page 0, huge page, size 0)', f => {
    assert.deepEqual(f(items, 0, 5), []);
    assert.deepEqual(f(items, 99, 5), []);
    assert.deepEqual(f(items, 1, 0), []);
  }],
];

for (const [label, impl] of [['buggy.js', buggy], ['fixed.js', fixed]]) {
  console.log(`\n== ${label}`);
  let fails = 0;
  for (const [name, fn] of checks) {
    const r = check(name, fn, impl);
    if (!r.pass) fails++;
    console.log(` ${r.pass ? 'PASS' : 'FAIL'}  ${name}${r.pass ? '' : '\n        -> ' + r.msg}`);
  }
  console.log(`${label}: ${checks.length - fails}/${checks.length} checks pass`);
}
