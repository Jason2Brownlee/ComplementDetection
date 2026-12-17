// Both constructors receive only observations, the recognition rule, and
// proposal access. Neither receives the environment or evaluator's mask.
class Educator {
  constructor(observations, radius, domain, method, rng) {
    this.sample = [...observations];
    this.radius = radius;
    this.domain = domain;
    this.method = method;
    this.rng = rng;
    this.work = {
      proposals: 0, rejected: 0, tests: 0, tableSlots: 0, marks: 0,
      reads: 0, centers: 0, entries: 0, ranks: 0, releases: 0
    };
    if (method === 'direct') this.list = this.indexValidCenters();
  }

  // Maintain the number of observed hues inside a sliding circular window.
  // The proposal domain is an ascending prefix starting at 0 (180 or 360).
  indexValidCenters() {
    const seen = new Uint8Array(360);
    const w = this.work, r = this.radius;
    w.tableSlots = seen.length;
    for (const h of this.sample) {
      seen[h] = 1;
      w.marks++;
    }
    let hits = 0;
    for (const h of Hue.support(0, r)) {
      hits += seen[h];
      w.reads++;
    }
    const list = [];
    for (const c of this.domain) {
      if (c && r < 180) {
        hits += seen[Hue.wrap(c + r)] - seen[Hue.wrap(c - r - 1)];
        w.reads += 2;
      }
      w.centers++;
      if (hits === 0) list.push(c);
    }
    w.entries = list.length;
    return list;
  }

  get empty() { return this.method === 'direct' && !this.list.length; }
  get draws() { return this.work.proposals + this.work.ranks; }
  draw() {
    const w = this.work;
    if (this.method === 'direct') {
      if (this.empty) return null;
      w.ranks++;
      return {h: this.list[this.rng.rank(this.list.length)], valid: true};
    }
    const h = this.domain[this.rng.rank(this.domain.length)];
    w.proposals++;
    for (const observation of this.sample) {
      w.tests++;
      if (Hue.matches(h, this.radius, observation)) {
        w.rejected++;
        return {h, valid: false, conflict: observation};
      }
    }
    return {h, valid: true};
  }
}

// A separate comparison for global Boolean queries only. Neither representation
// supplies pair identities, motion, or local access to the operational world.
class GlobalComparison {
  constructor() {
    this.counts = new Uint16Array(360);
    this.writes = 0;
    this.queries = 0;
    this.tests = 0;
    this.differences = 0;
  }
  update(d, delta) {
    for (const h of Hue.support(d.h, d.r)) {
      this.counts[h] += delta;
      this.writes++;
    }
  }
  check(detectors, h) {
    this.queries++;
    const scan = detectors.some(d => {
      this.tests++;
      return Hue.matches(d.h, d.r, h);
    });
    if (scan !== (this.counts[h] > 0)) this.differences++;
  }
}
