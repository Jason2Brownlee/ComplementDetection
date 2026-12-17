const Deployment = (() => {
  const matches = (d, o) => Hue.matches(d.h, d.r, o.h);
  function available(d, o, config) {
    return config.global || (d.x - o.x) ** 2 + (d.y - o.y) ** 2 <= config.reach ** 2;
  }
  function inspect(detectors, o, config) {
    const matching = detectors.filter(d => matches(d, o));
    return {matching, local: matching.filter(d => available(d, o, config))};
  }

  // An encounter starts when the pair becomes available. A long contact
  // counts once. Re-entry counts again, even for an already handled object.
  function contacts(detectors, o, config) {
    const now = new Set(), entered = [];
    let matchAnywhere = false, matchHere = false;
    for (const d of detectors) {
      const hit = matches(d, o);
      if (hit) matchAnywhere = true;
      if (!available(d, o, config)) continue;
      now.add(d.id);
      if (hit) matchHere = true;
      if (!o.contacts.has(d.id)) entered.push({d, hit});
    }
    o.contacts = now;
    return {entered, matchAnywhere, matchHere};
  }
  return {available, matches, inspect, contacts};
})();

// A decision is made once, on the object's first recognition. No true labels.
function decide(policy) {
  return {alert: policy !== 'record', remove: policy === 'remove'};
}

class Repertoire {
  constructor(scenario, config, observations, domain, method) {
    this.educator = new Educator(observations, config.radius, domain, method,
      new Stream(scenario.seed));
    this.placements = new Stream(scenario.seed + 1000);
    this.detectors = [];
    this.expired = 0;
    this.retired = 0;
    this.credit = 0;
    this.last = [];
    this.index = scenario.compare ? new GlobalComparison() : null;
  }
  state(c) {
    if (this.educator.empty) return 'Empty valid list';
    if (this.detectors.length >= c.capacity) return 'At capacity';
    if (c.budget && this.educator.draws >= c.budget) return 'Budget spent';
    return c.rate ? 'Constructing' : 'Generation off';
  }
  drop(d, tick, reason) {
    d.end = tick;
    d.reason = reason;
    this.index?.update(d, -1);
    if (reason === 'Expired') this.expired++;
    else this.retired++;
  }
  trim(c, tick) {
    if (c.life) {
      this.detectors = this.detectors.filter(d => {
        if (tick - d.born < c.life * Environment.hz) return true;
        this.drop(d, tick, 'Expired');
        return false;
      });
    }
    while (this.detectors.length > c.capacity) this.drop(this.detectors.shift(), tick, 'Retired');
  }
  step(c, tick) {
    this.trim(c, tick);
    for (const d of this.detectors) Environment.move(d, c.motion, tick);
    this.last = this.last.filter(event => tick - event.tick < Environment.hz * 3);
    if (this.state(c) !== 'Constructing') {
      this.credit = 0;
      return;
    }
    this.credit += c.rate;
    if (this.credit < Environment.hz) return;
    this.credit -= Environment.hz;
    const result = this.educator.draw();
    const event = {...result, tick};
    if (result.valid) {
      const id = 'D' + (++this.educator.work.releases);
      const d = Environment.particle('detector', id, result.h, tick, this.placements);
      // Retained specificity never depends on motion or later UI state.
      d.r = c.radius;
      this.detectors.push(d);
      this.index?.update(d, 1);
      event.detector = d;
    }
    this.last.push(event);
  }
}
