const UNIT_MS = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };

function parseDuration(value) {
  const match = /^(\d+)(s|m|h|d)$/.exec(String(value).trim());
  if (!match) return Number(value) || 0;
  return Number(match[1]) * UNIT_MS[match[2]];
}

module.exports = parseDuration;
