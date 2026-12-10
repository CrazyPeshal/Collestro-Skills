// Demonstrates review.md BLOCK-2: the PR's raw-join CSV lets a spreadsheet formula through.
function toCsv(bookings) {
  const header = 'id,route,departure,passengers,price\n';
  const lines = bookings.map(b =>
    [b.id, b.route, b.departure, b.passengers, b.price].join(','));
  return header + lines.join('\n');
}
module.exports = { toCsv };
