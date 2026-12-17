// Exact enumeration. Nothing produced here feeds back into construction.
class Evaluator {
  constructor(self, observations, radius, domain) {
    this.self = self;
    this.observed = new Set(observations);
    this.targets = Hue.all.filter(h => !self.has(h));
    this.valid = new Set();
    this.empirical = new Set();
    this.sound = new Set();
    this.sample = new Set();
    this.accessible = new Set();
    this.sampleAccess = new Set();
    const allowed = new Set(domain);
    const add = (dest, support) => { for (const h of support) dest.add(h); };
    let survivors = 0;
    for (const c of Hue.all) {
      const support = Hue.support(c, radius);
      if (support.every(h => !self.has(h))) {
        this.valid.add(c);
        add(this.sound, support);
        if (allowed.has(c)) add(this.accessible, support);
      }
      if (support.every(h => !this.observed.has(h))) {
        this.empirical.add(c);
        add(this.sample, support);
        if (allowed.has(c)) {
          survivors++;
          add(this.sampleAccess, support);
        }
      }
    }
    this.survivors = survivors;
    this.total = domain.length;
    this.p = survivors / domain.length;
    this.effort = survivors ? domain.length / survivors : Infinity;
    this.structural = this.targets.filter(h => !this.sound.has(h));
    this.proposal = this.targets.filter(h => this.sound.has(h) && !this.accessible.has(h));
  }

  coverage(mask) {
    const target = this.targets.filter(h => mask.has(h)).length;
    return {target, self: mask.size - target};
  }

  refresh(detectors) {
    this.current = new Set();
    this.retainedSound = new Set();
    for (const d of detectors) {
      for (const h of Hue.support(d.h, d.r)) {
        this.current.add(h);
        if (this.valid.has(d.h)) this.retainedSound.add(h);
      }
    }
    this.finite = this.targets.filter(h => this.accessible.has(h) && !this.current.has(h));
    this.counts = this.coverage(this.current);
  }

  // Label the limitation on SOUND recognition even if a sample-valid
  // detector happens to cover the identity by violating true tolerance.
  cause(h) {
    if (this.self.has(h)) return this.observed.has(h) ? 'Observed self' : 'Unseen self';
    if (!this.sound.has(h)) return 'Structural hole';
    if (!this.accessible.has(h)) return 'Proposal hole';
    if (!this.current.has(h)) return 'Finite-repertoire hole';
    return this.retainedSound.has(h) ? 'Covered target' : 'Only unsound matches';
  }
}
