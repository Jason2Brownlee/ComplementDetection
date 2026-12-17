// Coordinates the domains. Rendering and wall-clock scheduling are external.
class World {
  constructor(scenario, settings = {}) {
    this.scenario = scenario;
    this.config = {...Scenarios.defaults, ...scenario.settings, ...settings};
    const c = this.config;
    const {self, observations} = Environment.classes(c);
    const domain = c.law === 'all' ? Hue.all : Hue.all.slice(0, 180);
    this.evaluation = new Evaluator(self, observations, c.radius, domain);
    this.builders = {};
    for (const method of scenario.compare ? ['screen', 'direct'] : [c.method]) {
      this.builders[method] = new Repertoire(scenario, c, observations, domain, method);
    }
    this.initial = new Stream(scenario.seed + 2000);
    this.manual = new Stream(scenario.seed + 3000);
    this.objects = [];
    this.effects = [];
    this.stats = {
      added: 0, contacts: 0, opportunities: 0, unavailable: 0,
      hits: 0, recognized: 0, targetAlerts: 0, selfAlerts: 0, removed: 0, delay: 0
    };
    // A short, counted lead-in for selected lessons. No objects encounter
    // detectors until the reader's clock starts at zero.
    const lead = scenario.lead || 0;
    this.initialRate = scenario.stockRate ?? c.rate;
    for (this.tick = 1 - lead * Environment.hz; this.tick <= 0; this.tick++) {
      for (const b of Object.values(this.builders)) {
        b.step({...c, rate: this.initialRate}, this.tick);
      }
    }
    this.tick = 0;
    this.evaluation.refresh(this.detectors);
    // Deliberately varied identities. These objects are illustrations, not
    // independent samples used to estimate object-space probabilities.
    const hues = [184, 205, 224, 248, 257, 193, 218, 237, 200, 252,
      13, 48, 96, 133, 165, 333, 352, 63, 147, 316];
    if (scenario.id !== 'unseen-self') hues.push(284, 297);
    for (const h of hues) this.add(h, null, this.initial);
    // Scenario 7 keeps both operational histories so a view switch cannot
    // mix alerts or contacts. Both decks see the same injected objects.
    if (scenario.compare) {
      this.decks = {};
      for (const method of Object.keys(this.builders)) {
        this.decks[method] = {
          objects: structuredClone(this.objects), stats: {...this.stats}, effects: [],
          manual: new Stream(scenario.seed + 3000)
        };
      }
      this.show(c.method);
    }
  }
  show(method) {
    this.config.method = method;
    Object.assign(this, this.decks[method]);
    this.evaluation.refresh(this.detectors);
  }

  get rep() { return this.builders[this.config.method]; }
  get detectors() { return this.rep.detectors; }
  get time() { return this.tick / Environment.hz; }

  add(h, point, rng = this.manual) {
    const o = Environment.particle('object', 'O' + (++this.stats.added), h, this.tick, rng, point);
    o.contacts = new Set();
    this.objects.push(o);
    return o;
  }
  inject(h, count, location) {
    const {width, height} = Environment;
    if (!Number.isInteger(h) || h < 0 || h > 359 || !Number.isInteger(count)
        || count < 1 || count > 12 || this.objects.length + count > 100) {
      throw new RangeError('Choose 1–12 objects, up to 100 in the field.');
    }
    const match = this.detectors.find(d => Hue.matches(d.h, d.r, h));
    const center = {x: width / 2, y: height / 2};
    const positions = {
      center, left: {x: 50, y: height / 2}, right: {x: width - 50, y: height / 2},
      near: match ? {x: match.x + (match.x < 400 ? 22 : -22), y: match.y} : center
    };
    const point = typeof location === 'object' ? location : positions[location];
    if (this.decks) {
      // Resolve "near" once relative to the visible builder.
      const other = c => c === 'screen' ? 'direct' : 'screen';
      const original = this.config.method;
      this.show(other(original));
      this.placeGroup(h, count, point);
      this.show(original);
    }
    return this.placeGroup(h, count, point);
  }
  placeGroup(h, count, point) {
    const {width, height} = Environment;
    let first;
    for (let i = 0; i < count; i++) {
      const p = point && {
        x: Math.max(0, Math.min(width, point.x + 32 * Math.cos(i * 2.4) * Math.sqrt(i))),
        y: Math.max(0, Math.min(height, point.y + 32 * Math.sin(i * 2.4) * Math.sqrt(i)))
      };
      const o = this.add(h, p);
      if (!first) first = o;
      this.effect('injected', o);
    }
    return first;
  }

  effect(type, p, other) {
    this.effects.push({type, x: p.x, y: p.y, h: p.h, other, tick: this.tick});
    if (this.effects.length > 96) this.effects.shift();
  }
  record(p, other, hit) {
    p.encounters++;
    if (hit) p.recognitions++;
    p.recent.unshift({id: other.id, h: other.h, tick: this.tick, hit});
    p.recent.length = Math.min(3, p.recent.length);
  }
  evaluateEncounter(o) {
    const {entered, matchAnywhere, matchHere} = Deployment.contacts(this.detectors, o, this.config);
    const s = this.stats;
    if (entered.length && matchAnywhere) {
      s.opportunities++;
      if (!matchHere) s.unavailable++;
    }
    for (const {d, hit} of entered) {
      s.contacts++;
      this.record(o, d, hit);
      this.record(d, o, hit);
      if (!hit) continue;
      s.hits++;
      this.effect('match', o, d);
      if (!o.decision) {
        const action = decide(this.config.policy);
        o.decision = {...action, tick: this.tick, by: d.id};
        s.recognized++;
        s.delay += (this.tick - o.born) / Environment.hz;
        if (action.alert) {
          if (this.evaluation.self.has(o.h)) s.selfAlerts++;
          else s.targetAlerts++;
        }
        if (action.remove) {
          o.end = this.tick;
          o.reason = 'Removed';
          s.removed++;
        }
      }
    }
  }
  step() {
    this.tick++;
    if (this.decks) {
      const original = this.config.method;
      for (const [method, b] of Object.entries(this.builders)) {
        b.step(this.config, this.tick);
        this.show(method);
        this.operate();
        this.decks[method].effects = this.effects;
        this.decks[method].objects = this.objects;
      }
      this.show(original);
      return;
    }
    const previous = this.detectors.slice();
    for (const b of Object.values(this.builders)) b.step(this.config, this.tick);
    for (const d of previous) if (d.end === this.tick) this.effect('expired', d);
    if (previous.length !== this.detectors.length || previous.some(d => d.end)) {
      this.evaluation.refresh(this.detectors);
    }
    this.operate();
  }
  operate() {
    this.effects = this.effects.filter(e => this.tick - e.tick < Environment.hz * 1.65);
    for (const o of this.objects) {
      Environment.move(o, this.config.motion, this.tick);
      this.rep.index?.check(this.detectors, o.h);
      this.evaluateEncounter(o);
    }
    if (this.stats.removed) this.objects = this.objects.filter(o => !o.end);
  }
}
