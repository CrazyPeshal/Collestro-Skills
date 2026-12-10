// AFTER — the fixed version, produced by the debug workflow in after.md.

function pageItems(items, page, size) {
  if (!Number.isInteger(page) || page < 1) return [];
  if (!Number.isInteger(size) || size < 1) return [];
  const start = (page - 1) * size;
  return items.slice(start, start + size);
}

module.exports = { pageItems };
