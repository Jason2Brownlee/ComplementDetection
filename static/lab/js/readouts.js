// Explanations refer to the current state unless explicitly dated.
const Readouts = (() => {
  const rows = entries => '<dl>' + entries.map(([name, value]) =>
    `<div class="value-row"><dt>${name}</dt><dd>${value}</dd></div>`).join('') + '</dl>';
  const table = (labels, data) => '<table><thead><tr>' + labels.map(x =>
    '<th scope="col">' + x + '</th>').join('') + '</tr></thead><tbody>' +
    data.map(([label, ...items]) => '<tr><th scope="row">' + label + '</th>' +
      items.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  const seconds = t => (t / Environment.hz).toFixed(2) + ' s';
  const effort = e => e.p ? e.effort.toFixed(2) : '∞';
  const ratio = (a, b) => b ? a + ' / ' + b : '—';
  const swatch = h => `<span class="swatch" style="background:${hueColor(h)}"></span>${h}°`;

  function explainObject(w, o) {
    const e = w.evaluation, h = o.h;
    const {matching, local} = Deployment.inspect(w.detectors, o, w.config);
    const a = o.decision;
    let reason;
    if (e.observed.has(h)) reason = 'Every matching candidate fails education.';
    else if (e.self.has(h)) reason = 'Withheld from the educator. A match would violate true tolerance.';
    else if (!e.sound.has(h)) reason = 'Every matching support intersects self. No truly tolerant detector can cover this target.';
    else if (!e.accessible.has(h)) reason = 'Sound matches exist outside the generator’s allowed centers only.';
    else if (!matching.length) reason = 'A sound center can be drawn. The current repertoire lacks a match.';
    else reason = e.retainedSound.has(h) ? 'A truly tolerant detector covers this hue.' : 'Only detectors that also match self cover this hue.';
    let now;
    if (o.end != null) now = 'Removed from the field.';
    else if (!matching.length) now = 'No matching detector is active.';
    else if (!local.length) now = 'Out of range now. A future encounter is still possible.';
    else if (!a) now = 'A match is in range. The next tick will test contact after motion.';
    else now = local.length + ' matching in reach now.';
    const action = a ? (a.alert ? 'Alerted' : 'Recorded without alert') + ' by ' + a.by +
      ' after ' + seconds(a.tick - o.born) + '. ' : 'No decision yet. ';
    return `<p><b>${e.cause(h)}</b> · ${reason}</p><p>${now}</p><p>${action}${a?.remove ? 'Removal policy applied.' : ''}</p>` +
      (o.end == null ? rows([['Matching / active', ratio(matching.length, w.detectors.length)]]) : '');
  }
  function inspect(w, p) {
    if (!p) return '<p>Select a square or diamond to trace an object, or a ring to inspect a detector. The simulation can be paused while you look.</p>';
    const e = w.evaluation, age = (p.end ?? w.tick) - p.born;
    let text = `<h3>${swatch(p.h)} · ${p.kind === 'object' ? 'Object' : 'Detector'} ${p.id}${p.reason ? ' · ' + p.reason : ''}</h3>`;
    if (p.kind === 'object') text += explainObject(w, p);
    else {
      const life = w.config.life;
      text += rows([
        ['Support (±' + p.r + '°)', Hue.interval(p.h, p.r)],
        ['Education', e.empirical.has(p.h) ? 'Sample-valid' : 'Invalid'],
        ['True tolerance', e.valid.has(p.h) ? 'Valid' : 'Violates self'],
        ['Life left', p.reason ? 'Ended' : life ? seconds(Math.max(0, life * Environment.hz - age)) : 'Unlimited']
      ]);
      if (!e.valid.has(p.h)) text += '<p>It passed the sample but also matches ' +
        Hue.support(p.h, p.r).filter(h => e.self.has(h)).length + ' unseen self identities.</p>';
    }
    text += rows([['Age', seconds(age)], ['Encounters', p.encounters], ['Recognitions', p.recognitions]]);
    if (p.recent.length) text += '<b>Recent contacts</b>' + rows(p.recent.map(r =>
      [r.id + ' · ' + r.h + '°', (r.hit ? 'Match' : 'Miss') + ' · ' + seconds(r.tick)]));
    return text;
  }

  function exact(w) {
    const e = w.evaluation, c = w.config;
    const coverage = [
      ['All truly valid', e.sound], ['All sample-valid', e.sample],
      ['Proposal-accessible, truly valid', e.accessible], ['Proposal-accessible, sample-valid', e.sampleAccess],
      ['Active repertoire', e.current], ['Truly valid entries in it', e.retainedSound]
    ].map(([label, mask]) => {
      const {target, self} = e.coverage(mask);
      return [label, ratio(target, e.targets.length), ratio(self, e.self.size)];
    });
    return `<p>One vote per identity. Each row counts the union of supports over 360 hues, regardless of physical position. Self coverage counts unwanted matches.</p>
      ${table(['Recognition region', 'Targets', 'Self'], coverage)}
      <div class="grid"><div><h3>Detector space</h3>${rows([
        ['Support size', Math.min(360, 2 * c.radius + 1) + ' hues'],
        ['Truly valid centers', ratio(e.valid.size, 360)],
        ['Sample-valid centers', ratio(e.empirical.size, 360)],
        ['Uniform proposal survival', ratio(e.survivors, e.total) + ' (' + (100 * e.p).toFixed(2) + '%)'],
        ['Expected proposals per survivor', effort(e)]
      ])}<p>Survival is for the base proposal law. The expected waiting time is 1/p for independent draws with unlimited retries. A direct rank draw skips rejection.</p></div>
      <div><h3>Target holes</h3>${rows([
        ['Structural', ratio(e.structural.length, e.targets.length)],
        ['Proposal', ratio(e.proposal.length, e.targets.length)],
        ['Finite repertoire', ratio(e.finite.length, e.targets.length)],
        ['Unsound entries', ratio(w.detectors.filter(d => !e.valid.has(d.h)).length, w.detectors.length)]
      ])}<p>Structural and proposal holes concern sound recognition. Finite holes count sound-accessible targets without any active match. Unsound entries can match even a structural hole. Deployment depends on encounters.</p></div></div>`;
  }

  function events(w) {
    const s = w.stats, b = w.rep, a = b.educator.work, c = w.config;
    const lead = w.scenario.lead;
    return `<p>Counts from this run only. ${lead ? 'Construction includes ' + lead + ' seconds of initial generation at ' + w.initialRate + ' draws/s.' : 'The initial repertoire is empty.'} Clock time starts when the objects enter.</p>
    <div class="grid"><div><h3>Construction and renewal</h3>${rows([
      ['State', b.state(c)], ['Random proposals', a.proposals], ['Rejected', a.rejected],
      ['Sample comparisons', a.tests], ['Preprocessing slots / marks', a.tableSlots + ' / ' + a.marks],
      ['Preprocessing reads', a.reads], ['Centers checked / listed', a.centers + ' / ' + a.entries],
      ['Direct rank draws', a.ranks], ['Released', a.releases],
      ['Active / capacity', ratio(w.detectors.length, c.capacity)],
      ['Expired / retired', b.expired + ' / ' + b.retired]
    ])}</div><div><h3>Deployment and decisions</h3>${rows([
      ['Objects introduced', s.added], ['Pair encounters', s.contacts], ['Recognitions', s.hits],
      ['Locally unavailable / opportunities', ratio(s.unavailable, s.opportunities)],
      ['First recognitions', s.recognized], ['Target alerts', s.targetAlerts], ['Self alerts', s.selfAlerts],
      ['Removed', s.removed], ['Still unrecognized', s.added - s.recognized],
      ['Mean first delay', s.recognized ? (s.delay / s.recognized).toFixed(2) + ' s' : '—']
    ])}</div></div>
    <p>Each pair entering range counts once until it separates. An opportunity is an object-tick with a new contact and a matching detector somewhere. Unavailability counts those opportunities with no match in reach. An object waiting without contact has no recorded miss.</p>
    <p>Only the first recognition triggers a handling decision. Mean delay excludes objects still waiting. These events depend on placements, motion and injections. They do not estimate identity coverage.</p>`;
  }

  function comparison(w) {
    const a = w.builders.screen, b = w.builders.direct;
    const ops = (label, fn) => [label, fn(a), fn(b)];
    return `<p>Both routes use identical observations, uniform access, replacement, capacity, global deployment, and up to ${w.config.budget || 'unlimited'} draws each. A draw is a proposal or a valid-list rank. The animation clock is not a CPU benchmark.</p>
    ${table(['Work or output', 'Screen', 'Direct'], [
      ops('State', b => b.state(w.config)),
      ops('Entries released', b => b.educator.work.releases),
      ...[['Table slots initialized', 'tableSlots'], ['Observation marks', 'marks'], ['Sliding window reads', 'reads'],
        ['Centers checked', 'centers'], ['Valid list entries', 'entries'], ['Random proposals', 'proposals'],
        ['Observation comparisons', 'tests'], ['Uniform rank draws', 'ranks']].map(([label,key]) => ops(label, b => b.educator.work[key]))
    ])}
    <p>The direct builder slides a circular window across an observation table, lists centers with zero conflicts and draws uniform ranks. Successful screening draws have the same conditional law. A finite budget can leave a partial repertoire. The streams are deterministic illustrations, not paired samples of identical centers.</p>
    <h3>Compiled recognition · global Boolean queries</h3>
    <p>For each builder, query its own active repertoire both by an ordered scan stopping on the first match and by one table lookup per object per tick. Each table starts with 360 zeroed counters. Every support membership is updated on insertion or deletion.</p>
    ${table(['Matching the same predicate', 'Screen', 'Direct'], [
      ops('Scan tests', b => b.index.tests), ops('Table slots initialized', b => b.index.counts.length),
      ops('Membership updates', b => b.index.writes), ops('Queries / table reads', b => b.index.queries),
      ops('Disagreements', b => b.index.differences)
    ])}
    <p>A global Boolean cannot identify a detector or establish proximity. The animation still tracks actual pairs. Logical operation counts exclude random-number internals, rendering, evaluator work and machine costs. Do not add these unlike operations to rank efficiency.</p>`;
  }
  function assessment(w) {
    const e = w.evaluation, c = w.config;
    const missing = e.self.size - e.observed.size;
    const supply = c.method === 'screen' ? c.rate * e.p : (e.p ? c.rate : 0);
    return `<div class="grid">
      <div><h3>Information and tolerance</h3>${e.observed.size} of ${e.self.size} self identities are exposed. ${missing ? missing + ' are withheld. Test success alone leaves true tolerance unresolved.' : 'Here passing all tests establishes true validity because the sample is complete.'} The environment and evaluator know the partition.</div>
      <div><h3>Representation</h3>${e.structural.length ? e.structural.length + ' targets have no sound support. Change the language to reach them.' : 'Every target has a sound support.'} A direct membership table is also feasible in this small universe. Compare storage and query work for the required output.</div>
      <div><h3>Construction</h3>${e.proposal.length} sound targets are lost to proposal restrictions. ${e.p ? 'Screening needs ' + effort(e) + ' draws per survivor in expectation. Direct sampling can reuse its preparation.' : 'No accessible center passes the sample. More draws cannot help.'} ${e.finite.length} accessible targets lack an active match.</div>
      <div><h3>Deployment</h3>${c.global ? 'Global access removes the distance requirement. It assumes every observation reaches the repertoire.' : 'Local detectors need both a hue match and proximity within ' + c.reach + ' units. Compare the cost of moving observations with the cost of distributing detectors.'}</div>
      <div><h3>Lifetime</h3>${c.life ? 'Filling ' + c.capacity + ' places every ' + c.life + ' s requires ' + (c.capacity / c.life).toFixed(2) + ' releases/s on average. At the current settings the unconstrained mean supply is ' + supply.toFixed(2) + '/s before capacity and budget limits.' : 'No age expiry. Once full, the repertoire stops drawing until space opens.'} A finite budget can stop renewal.</div>
      <div><h3>Decision policy</h3>${({record:'Record recognition only.',alert:'Alert once per object.',remove:'Alert once and remove the recognized object.'})[c.policy]} Nonself describes class membership. It says nothing about harm. Silence leaves classification unresolved.</div>
    </div><p>Feasibility, affordability and preference are separate questions. A decision between methods also needs matched requirements, measured costs and consequences of errors.</p>`;
  }
  return {exact, events, assessment, comparison, inspect, effort, swatch};
})();
