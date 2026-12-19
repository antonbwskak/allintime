/* Shared inventory order for build output and every browser viewport. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AITWatchOrder = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const stamp = w => {
    const explicit = Date.parse(w.date_added || '');
    if (Number.isFinite(explicit) && explicit > 0) return explicit;
    return Number.isFinite(w.added) && w.added > 0 ? w.added : 0;
  };
  // Stable ties and undated records retain their existing relative order.
  const newestFirst = watches => watches.map((watch, index) => ({ watch, index }))
    .sort((a, b) => (stamp(b.watch) - stamp(a.watch)) || (a.index - b.index))
    .map(entry => entry.watch);
  return { stamp, newestFirst };
});
