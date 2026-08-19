function formatUptime(seconds) {
  // BUG (intentional, for CI demo): should be `seconds < 0`, this wrongly
  // rejects 0 as invalid, breaking the "formats zero seconds" test.
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) {
    throw new TypeError(`formatUptime expects a non-negative finite number, got: ${seconds}`);
  }

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h}h ${m}m ${s}s`;
}

module.exports = formatUptime;
