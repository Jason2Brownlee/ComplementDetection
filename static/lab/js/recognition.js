// The recognition language knows nothing about class labels or physical space.
const Hue = (() => {
  const all = Object.freeze(Array.from({length: 360}, (_, i) => i));
  const wrap = h => (h % 360 + 360) % 360;
  function distance(a, b) {
    const d = Math.abs(a - b);
    return Math.min(d, 360 - d);
  }
  const matches = (center, radius, h) => distance(center, h) <= radius;
  function support(center, radius) {
    const size = Math.min(360, 2 * radius + 1);
    return Array.from({length: size}, (_, i) => wrap(center - radius + i));
  }
  function interval(c, r) {
    if (r >= 180) return '0–359°';
    if (!r) return c + '°';
    const a = wrap(c - r), b = wrap(c + r);
    return a > b ? a + '–359° and 0–' + b + '°' : a + '–' + b + '°';
  }
  return {all, wrap, distance, matches, support, interval};
})();

// Independent streams for proposals, placements and the initial population.
// Mulberry32 with rejection of the partial last block for integer ranks.
class Stream {
  constructor(seed) { this.state = seed >>> 0; }
  word() {
    let x = this.state = (this.state + 0x6D2B79F5) >>> 0;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return (x ^ (x >>> 14)) >>> 0;
  }
  unit() { return this.word() / 4294967296; }
  rank(n) {
    if (!n) throw new Error('Cannot sample an empty list');
    const end = 4294967296 - (4294967296 % n);
    let x;
    do { x = this.word(); } while (x >= end);
    return x % n;
  }
}
