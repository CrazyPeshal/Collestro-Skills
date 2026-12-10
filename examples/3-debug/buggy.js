// BEFORE — the buggy version. Do not fix this file; that is the point of the exercise.
// Symptom as reported by support: "sometimes the same invoice shows on two pages,
// and page 3 is missing rows."
//
// This is examples/3-debug/buggy.js — run `node verify.js` in this folder to see it fail.

function pageItems(items, page, size) {
  const start = (page - 1) * size;
  return items.slice(start, page * size + 1); // <- the bug
}

module.exports = { pageItems };
