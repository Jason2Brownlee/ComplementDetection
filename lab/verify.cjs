// Run with node --test lab/verify.cjs. No npm install or experiments.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load the same classic scripts as index.html without a renderer or DOM.
const js = path.join(__dirname, '../static/lab/js');
const sources = ['recognition','education','environment','evaluator','deployment','scenarios','world'];
const api = 'Hue, Stream, Educator, GlobalComparison, Environment, Evaluator, Deployment, decide, Repertoire, Scenarios, World';
const code = sources.map(name => fs.readFileSync(path.join(js, name + '.js'), 'utf8')).join('\n');
const {Hue, Stream, Educator, GlobalComparison, Environment, Evaluator, Deployment, decide, Scenarios, World} =
  vm.runInNewContext(code + '\n;({' + api + '})', {structuredClone});
const cases = Scenarios.list;
const run = (w, ticks) => { for (let i = 0; i < ticks; i++) w.step(); };
const sorted = xs => [...xs].sort((a, b) => a - b);
const all = Array.from({length:360}, (_,i) => i);
const truth = h => (h >= 180 && h <= 260) || (h >= 281 && h <= 300);
const sample = all.filter(truth);
const evaluate = (r, observations = sample, domain = all) =>
  new Evaluator(new Set(sample), observations, r, domain);

// Independent reference: walk both ways along the integer cycle, marking
// reached identities. Never call the implementation's distance or support.
function walk(c, r) {
  const seen = new Set([c]);
  let left = c, right = c;
  for (let j = 0; j < r; j++) {
    left = left === 0 ? 359 : left - 1;
    right = right === 359 ? 0 : right + 1;
    seen.add(left);
    seen.add(right);
  }
  return seen;
}
test('all pairs have circular distance, including wrap and antipodes', () => {
  for (const a of all) {
    const distances = new Map();
    for (let d = 0; d <= 180; d++) {
      distances.set((a + d) % 360, d);
      distances.set((360 + a - d) % 360, d);
    }
    for (const b of all) assert.equal(Hue.distance(a,b), distances.get(b));
  }
  assert.equal(Hue.distance(359,0),1);
  assert.equal(Hue.distance(0,180),180);
  assert.equal(Hue.interval(1, 3),'358–359° and 0–4°');
});
test('inclusive support, singleton, wrapped arcs and the saturated circle', () => {
  for (const r of [0,1,9,10,15,119,179,180]) for (const c of all) {
    const expected = walk(c,r);
    assert.deepEqual(sorted(Hue.support(c,r)), sorted(expected));
    for (const h of all) assert.equal(Hue.matches(c,r,h),expected.has(h));
  }
});
test('canonical partition and full enumeration for every integer radius', () => {
  const {self,observations} = Environment.classes(Scenarios.defaults);
  assert.deepEqual(sorted(self),sample);
  assert.deepEqual([...observations],sample);
  assert.equal(self.size,101);
  for (let r = 0; r <= 180; r++) {
    const e = evaluate(r);
    const centers = [], region = new Set();
    for (const c of all) {
      const mask = walk(c,r);
      if (sample.some(h => mask.has(h))) continue;
      centers.push(c);
      for (const h of mask) region.add(h);
    }
    assert.equal(e.targets.length,259);
    assert.deepEqual(sorted(e.valid),centers);
    assert.deepEqual(sorted(e.sound),sorted(region));
    assert.deepEqual(sorted(e.sample),sorted(region));
    assert.equal(e.survivors, Math.max(0,239-2*r) + Math.max(0,20-2*r));
    assert.equal(e.p,centers.length / 360);
    assert.equal(e.effort,360 / centers.length);
    assert.deepEqual([...e.structural],all.filter(h => !truth(h) && !region.has(h)));
  }
});
test('tight hole boundaries and extreme survival probabilities', () => {
  const nine = evaluate(9);
  assert.equal(nine.survivors,223);
  assert.deepEqual([...nine.valid].filter(c => c >= 261 && c <= 280),[270,271]);
  assert.equal(nine.sound.size,259);
  for (const r of [10,15,118,119]) assert.deepEqual([...evaluate(r).structural], all.slice(261,281));
  assert.equal(evaluate(15).survivors,209);
  assert.equal(evaluate(118).survivors,3);
  assert.equal(evaluate(119).effort,360);
  assert.equal(evaluate(120).effort,Infinity);
  assert.equal(evaluate(120).sound.size,0);
});
test('strict screening, early rejection, no evaluator input', () => {
  const fake = {rank:() => 290};
  const full = new Educator(sample,9,all,'screen',fake);
  const part = new Educator(sample.slice(0,81),9,all,'screen',fake);
  assert.equal(full.draw().conflict,281);
  assert.equal(full.work.tests,82);
  assert.equal(part.draw().valid,true);
  assert.equal(part.work.tests,81);
  const e = evaluate(9,sample.slice(0,81));
  assert.equal(e.valid.has(290),false);
  assert.equal(e.empirical.has(290),true);
  assert.equal(e.survivors,261);
  assert.equal(e.coverage(e.sample).self,20);
  assert.equal(e.coverage(e.sound).self,0);
});
test('direct list agrees with every possible screening outcome and rank, including restricted proposals', () => {
  for (const sampleSet of [sample, sample.slice(0,81), [0,0,359,5], [], all]) {
    for (const domain of [all,all.slice(0,180)]) for (const r of [0,9,10,15,119,120,179,180]) {
      let rank = 0;
      const rng = {rank: n => { assert.ok(rank < n); return rank; }};
      const screen = new Educator(sampleSet, r, domain,'screen',rng);
      const direct = new Educator(sampleSet, r, domain,'direct',rng);
      const good = [];
      for (const c of domain) {
        rank = c;
        const item = screen.draw();
        const mask = walk(c,r);
        const expected = !sampleSet.some(h => mask.has(h));
        assert.equal(item.valid,expected);
        if (expected) good.push(c);
      }
      assert.deepEqual([...direct.list],good);
      assert.equal(direct.work.centers,domain.length);
      assert.equal(direct.work.tableSlots,360);
      assert.equal(direct.work.marks,sampleSet.length);
      assert.equal(direct.work.entries,good.length);
      assert.equal(direct.work.reads, Math.min(2*r+1,360) + (r === 180 ? 0 : 2*(domain.length-1)));
      if (!good.length) assert.equal(direct.draw(),null);
      for (rank = 0; rank < good.length; rank++) {
        assert.equal(direct.draw().h,good[rank]);
        assert.equal(direct.draw().h,good[rank]); // repeats are retained
      }
    }
  }
});
test('two truths with identical observations yield identical education and placements', () => {
  for (const method of ['screen','direct']) {
    const pair = [false,true].map(second => new World(cases[7],{education:'partial',second,method}));
    for (const w of pair) run(w,240);
    const [a,b] = pair;
    assert.notEqual(a.evaluation.self.has(290),b.evaluation.self.has(290));
    assert.deepEqual(a.rep.educator,b.rep.educator);
    assert.deepEqual(a.detectors,b.detectors);
    assert.deepEqual(a.objects,b.objects);
  }
});
test('exact union, proposal and finite holes, including an unsound structural match', () => {
  const e = evaluate(9,sample,all.slice(0,180));
  e.refresh([{h:0,r:9},{h:0,r:9},{h:6,r:9}]);
  assert.deepEqual(sorted(e.current),sorted(new Set([...walk(0,9),...walk(6,9)])));
  assert.equal(e.counts.target,25);
  assert.equal(e.counts.self,0);
  assert.equal(e.cause(270),'Proposal hole');
  assert.equal(e.cause(90),'Finite-repertoire hole');
  assert.equal(e.proposal.length + e.finite.length + e.counts.target,259);
  const partial = evaluate(15,sample.slice(0,81));
  partial.refresh([{h:280,r:15}]);
  assert.equal(partial.cause(270),'Structural hole');
  assert.equal(partial.current.has(270),true);
  assert.equal(partial.retainedSound.size,0);
  assert.equal(partial.counts.self,15);
});
test('physical availability and hue matching are independent, contact starts counted once', () => {
  const d = {id:'D',h:0,r:9,x:0,y:0}, o = {h:351,x:3,y:4,contacts:new Set()};
  const c = {reach:5,global:false};
  assert.equal(Deployment.contacts([d],o,c).entered[0].hit,true);
  assert.equal(Deployment.contacts([d],o,c).entered.length,0);
  o.y = 5;
  const remote = Deployment.contacts([d],o,c);
  assert.ok(remote.matchAnywhere && !remote.matchHere);
  o.y = 4;
  assert.equal(Deployment.contacts([d],o,c).entered.length,1);
  o.h = 350;
  assert.equal(Deployment.contacts([d],o,c).matchHere,false);
  const h = d.h, r = d.r;
  d.vx = -1; d.vy = 1; d.trail = [];
  Environment.move(d,1,1);
  assert.equal(d.h,h);
  assert.equal(d.r,r);
  assert.ok(d.x > 0 && d.vx > 0);
});
test('capacity backpressure, exact lifetime, retirement and empty direct list', () => {
  const w = new World(cases[7],{method:'direct',capacity:2,rate:30,life:1});
  run(w,30);
  assert.equal(w.detectors.length,2);
  assert.equal(w.rep.educator.draws,2);
  const oldest = w.detectors[0];
  w.step();
  assert.equal(oldest.end - oldest.born,30);
  assert.equal(w.rep.expired,1);
  assert.equal(w.detectors.length,2);
  assert.equal(w.rep.educator.draws,3);
  w.config.capacity = 1;
  w.rep.trim(w.config,w.tick);
  assert.equal(w.rep.retired,1);
  const empty = new World(cases[7],{method:'direct',radius:120});
  run(empty,60);
  assert.equal(empty.rep.educator.draws,0);
  assert.equal(empty.rep.state(empty.config),'Empty valid list');
});
test('all scenarios reset and replay deterministic state including injection', () => {
  for (const sc of cases) {
    function trace() {
      const w = new World(sc);
      run(w,6);
      w.inject(5,3,'random');
      run(w,100);
      assert.deepEqual(sorted(w.evaluation.current),sorted(new Set(w.detectors.flatMap(d => [...walk(d.h,d.r)]))));
      return w;
    }
    assert.deepEqual(trace(),trace(),sc.id);
  }
});
test('1 and 3 · target alert and held-out self alert, with decision policies separated', () => {
  for (const i of [0,2]) for (const policy of ['record','alert','remove']) {
    const w = new World(cases[i],{policy});
    const [h,place] = cases[i].injection;
    const o = w.inject(h,1,place);
    w.step();
    assert.ok(o.recognitions >= 1);
    assert.equal(o.decision.alert,policy !== 'record');
    assert.equal(w.objects.includes(o),policy !== 'remove');
    assert.equal(w.stats.selfAlerts,Number(i === 2 && policy !== 'record'));
  }
  const full = new World(cases[2],{education:'complete',global:true});
  const o = full.inject(290,1,'near');
  run(full,30);
  assert.equal(o.recognitions,0);
});
test('2 and 4 · hard limits survive more effort and a timeout is recorded', () => {
  const w = new World(cases[1],{capacity:80,rate:30,global:true});
  const o = w.inject(270,1,'center');
  run(w,30);
  assert.equal(w.detectors.length,80);
  assert.equal(o.recognitions,0);
  const rebuilt = new World(cases[1],{radius:9});
  assert.equal(rebuilt.evaluation.structural.length,0);
  const nowPossible = rebuilt.inject(270,1,'near');
  rebuilt.step();
  assert.equal(nowPossible.decision.alert,true);
  const rare = new World(cases[3]);
  run(rare,360);
  assert.equal(rare.rep.educator.draws,60);
  assert.equal(rare.rep.state(rare.config),'Budget spent');
  assert.ok(rare.evaluation.p > 0);
});
test('5 · initially inaccessible, then global, with no new detector', () => {
  const w = new World(cases[4]);
  const o = w.inject(35,1,'right');
  const before = Deployment.inspect(w.detectors,o,w.config);
  assert.equal(before.matching.length,2);
  assert.equal(before.local.length,0);
  run(w,60);
  assert.equal(o.recognitions,0);
  const n = w.rep.educator.draws;
  w.config.global = true;
  w.step();
  assert.equal(w.rep.educator.draws,n);
  assert.equal(o.recognitions,2);
  assert.equal(o.decision.tick,61);
});
test('6 · renewal loss and recovery under a fixed teaching trace', () => {
  const w = new World(cases[5]);
  assert.equal(w.detectors.length,36);
  const initial = w.evaluation.counts.target;
  run(w,360);
  assert.equal(w.rep.expired,36);
  assert.ok(w.evaluation.counts.target < initial);
  const low = w.detectors.length;
  w.config.rate = 8;
  run(w,240);
  assert.ok(w.detectors.length > low);
});
test('7 · matched placements, retained partial output, preprocessing and global scan agreement', () => {
  const w = new World(cases[6]);
  run(w,90);
  w.inject(75,3,'random');
  run(w,300);
  const {screen,direct} = w.builders;
  assert.equal(screen.educator.draws,48);
  assert.ok(screen.detectors.length < 12);
  assert.equal(direct.educator.work.ranks,12);
  assert.equal(direct.educator.work.entries,59);
  assert.equal(screen.index.differences + direct.index.differences,0);
  assert.equal(screen.index.queries,90*22+300*25);
  assert.equal(screen.index.queries,direct.index.queries);
  const state = w.objects.map(o => [o.h,o.x,o.y]);
  w.show('direct');
  assert.deepEqual(w.objects.map(o => [o.h,o.x,o.y]),state);
  assert.equal(w.stats.added,25);
  w.show('screen');
  assert.equal(w.rep,screen);
});
test('compiled counts handle repeated entries, removal and an empty repertoire', () => {
  const index = new GlobalComparison();
  const d = {h:2,r:9};
  for (const count of [1,2,1,0]) {
    index.update(d, count === 2 || index.writes === 0 ? 1 : -1);
    for (const h of all) index.check(Array(count).fill(d),h);
  }
  assert.equal(index.differences,0);
  assert.equal(index.writes,76);
  assert.equal(index.queries,1440);
});
