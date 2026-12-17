'use strict';
const $ = id => document.getElementById(id);
const paths = {
  help:'M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20 M9 9a3 3 0 1 1 4.5 2.59Q12 12.5 12 14 M12 17v.1',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  out:'M5 19 19 5M6 5h13v13', down:'M6 9l6 6 6-6', right:'M9 6l6 6-6 6',
  flask:'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
  radar:'M21.7 10a10 10 0 1 1-7.7-7.7M18 12a6 6 0 1 1-6-6m0 6L21 3M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5', shrink:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
  check:'M4 12l5 5L20 6', cross:'M5 5l14 14M5 19 19 5',
  pause:'M6 4h4v16H6zM14 4h4v16h-4z', play:'M6 4l13 8-13 8z', step:'M5 5l10 7-10 7zM19 5v14',
  reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7', plus:'M12 4v16M4 12h16',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2 6-6 2 2-6z',
  focus:'M9 3H4v5m11-5h5v5M4 16v5h5m6 0h5v-5m-4-4a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  pointer:'M4 3l16 8-7 2-2 7zM14 14l6 6',
  tune:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z',
  bulb:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.2',
  math:'M19 7V4H5l7 8-7 8h14v-3', activity:'M2 12h5l3-9 4 18 3-9h5',
  list:'M3 6l1 1 3-3m-4 8 1 1 3-3m-4 8 1 1 3-3M10 6h11m-11 6h11m-11 6h11',
  compare:'M3 7h17l-4-4m5 14H4l4 4'
};
function icon(key) {
  const fill = ['play','pause'].includes(key) ? 'currentColor' : 'none';
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(i => i.innerHTML = icon(i.dataset.icon));
const field = new Field($('world'));
let world, scene, selected, inspectMode = false, cursor = null, pendingPlacement;
let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let speed = 1, credit = 0, last = performance.now(), notified;
const two = n => String(n).padStart(2, '0');
const modal = $('modal');
const bookRoot = location.protocol === 'file:' || document.body.hasAttribute('data-portable')
  ? 'https://jasonbrownlee.me/ComplementDetection/docs/' : '../docs/';
function chapterLink(sc) {
  const [number, slug] = sc.chapter;
  return bookRoot + slug + '/#sec-' + number.replace('.', '-');
}
document.querySelector('header a').href = bookRoot;
function showDialog(title, html) {
  $('dialog-title').textContent = title;
  $('modal-body').innerHTML = html;
  modal.showModal();
  modal.scrollTop = 0;
}
$('close').onclick = () => modal.close();
modal.onclick = e => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
};
function notice(text, ms = 3300) {
  clearTimeout(notified);
  $('notice').textContent = text;
  $('notice').hidden = !text;
  if (ms) notified = setTimeout(() => $('notice').hidden = true, ms);
}

function switchTab(inspect) {
  inspectMode = inspect;
  $('guide-tab').setAttribute('aria-pressed', !inspect);
  $('inspect-tab').setAttribute('aria-pressed', inspect);
  $('guide').hidden = inspect;
  $('inspector').hidden = !inspect;
  if (inspect) updateInspector();
}
function updateInspector() {
  const entities = [...world.objects, ...world.detectors];
  if (selected && selected.end != null) entities.unshift(selected);
  const options = '<option value="">Choose an entity…</option>' + entities.map(p =>
    `<option value="${p.id}">${p.id} · ${p.kind === 'detector' ? 'Detector' : world.evaluation.self.has(p.h) ? 'Self' : 'Nonself'} · ${p.h}°${p.reason ? ' · ' + p.reason : ''}</option>`).join('');
  if ($('entity').dataset.content !== options && document.activeElement !== $('entity')) {
    $('entity').innerHTML = options;
    $('entity').dataset.content = options;
    $('entity').value = selected?.id || '';
  }
  $('inspection').innerHTML = Readouts.inspect(world, selected);
}
function chooseEntity(p) {
  selected = p;
  $('entity').dataset.content = '';
  switchTab(!!p);
  refresh();
}
$('guide-tab').onclick = () => switchTab(false);
$('inspect-tab').onclick = () => switchTab(true);
$('entity').onchange = ev => {
  const p = [...world.objects, ...world.detectors, selected].find(x => x?.id === ev.target.value);
  selected = p;
  refresh();
};
function configureLegend() {
  const {truth, flashes} = field.options;
  const mark = (key, name) => `<span><em class="mark ${key}"></em>${name}</span>`;
  $('legend').innerHTML = (truth ? mark('', 'Self') +
    (world.evaluation.observed.size < world.evaluation.self.size ? mark('hollow', 'Unseen') : '') +
    mark('diamond', 'Nonself') : mark('neutral', 'Object')) + mark('detector', 'Detector') +
    (flashes ? mark('alert', 'Alert') : '');
}
const layerInputs = [...$('overlays').querySelectorAll('input')];
function layers() {
  for (const input of layerInputs) field.options[input.id] = input.checked;
  configureLegend();
}
layerInputs.forEach(i => i.onchange = () => { layers(); refresh(); });
function overlay(open) {
  $('overlays').hidden = !open;
  $('layers').setAttribute('aria-expanded', open);
}
$('layers').onclick = () => overlay($('overlays').hidden);
document.addEventListener('click', e => { if (!e.target.closest('#layers, #overlays')) overlay(false); });
function expand(on) {
  $('stage').classList.toggle('expanded', on);
  const b = $('expand');
  b.title = on ? 'Restore field' : 'Expand field';
  b.setAttribute('aria-label', b.title);
  b.innerHTML = '<i>' + icon(on ? 'shrink' : 'expand') + '</i>';
}
$('expand').onclick = () => expand(!$('stage').classList.contains('expanded'));
function play(on) {
  running = on;
  const b = $('play');
  b.title = running ? 'Pause' : 'Play';
  b.setAttribute('aria-label', b.title);
  b.innerHTML = '<i>' + icon(running ? 'pause' : 'play') + '</i>';
  document.querySelector('.clock').classList.toggle('paused', !running);
  last = performance.now();
  if (!running) refresh();
}
$('play').onclick = () => play(!running);
$('step').onclick = () => { play(false); world.step(); refresh(); };
$('reset').onclick = () => { start(scene); notice('Scenario reset'); };
$('speed').onchange = ev => speed = Number(ev.target.value);
document.addEventListener('keydown', e => {
  if (modal.open) return;
  if (e.key === 'Escape') {
    overlay(false);
    if (pendingPlacement) { cancelPlacement(); notice('Placement canceled'); }
    else if ($('stage').classList.contains('expanded')) expand(false);
    else chooseEntity(null);
  }
  if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); play(!running); }
});

const specs = {
  radius: ['Recognition radius', 0, 180, 1, '°'],
  rate: ['Draw rate', 0, 30, 1, ' / s'],
  capacity: ['Capacity', 1, 80, 1, ''],
  life: ['Lifetime', 0, 60, 1, ' s'],
  budget: ['Draw budget', 0, 360, 1, ''],
  reach: ['Encounter radius', 1, 220, 1, ' units'],
  motion: ['Movement', 0, 3, 0.25, '×'],
  education: ['Education', {complete:'Complete', partial:'Withhold 281–300°'}],
  second: ['Class of 281–300°', {true:'Self', false:'Nonself'}],
  law: ['Proposal centers', {all:'0–359°', half:'0–179°'}],
  method: ['Builder', {screen:'Random screening', direct:'Direct sampling'}],
  global: ['Access', {false:'Local', true:'Global'}],
  policy: ['On first match', {alert:'Alert only', record:'Record only', remove:'Alert and remove'}]
};
const rebuildKeys = ['radius', 'education', 'second', 'law', 'method', 'budget'];
function needsRebuild(key) { return rebuildKeys.includes(key) && !(scene.compare && key === 'method'); }
function controlHTML(key, prefix) {
  const [label, min, max, step] = specs[key], v = world.config[key], id = prefix + key;
  const name = label + (needsRebuild(key) ? ' ↻' : '');
  if (typeof min === 'object') {
    const options = Object.entries(min).map(([value, text]) =>
      `<option value="${value}" ${String(v) === value ? 'selected' : ''}>${text}</option>`).join('');
    return `<div class="control select"><label for="${id}">${name}</label><select id="${id}" data-key="${key}">${options}</select></div>`;
  }
  return `<div class="control"><label for="${id}">${name}<output for="${id}"></output></label>
    <input id="${id}" data-key="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
}
function syncInput(input) {
  if (input.type !== 'range') return;
  const key = input.dataset.key, v = Number(input.value);
  const value = !v && ['life','budget'].includes(key) ? 'Unlimited' : v + specs[key][4];
  input.parentElement.querySelector('output').textContent = value;
  input.style.setProperty('--fill', ((v - input.min) / (input.max - input.min) * 100) + '%');
  input.setAttribute('aria-valuetext', value);
}
function value(input) {
  const raw = input.value;
  if (input.type === 'range') return Number(raw);
  return raw === 'true' ? true : raw === 'false' ? false : raw;
}
function apply(changes) {
  if (Object.keys(changes).some(needsRebuild)) {
    const c = {...world.config, ...changes};
    restart(c);
    notice('Rebuilt from the seed · injections cleared');
  } else {
    if (scene.compare && changes.method) {
      world.show(changes.method);
      selected = null;
    }
    Object.assign(world.config, changes);
    for (const b of Object.values(world.builders)) b.trim(world.config, world.tick);
    world.evaluation.refresh(world.detectors);
    refresh();
  }
}
function controls() {
  $('controls').innerHTML = scene.controls.map(k => controlHTML(k, 'main-')).join('');
  const jumps = {'structural-hole':[9,15], 'expensive-repertoire':[118,119,120]}[scene.id];
  if (jumps) {
    const group = document.createElement('div');
    group.className = 'presets';
    group.innerHTML = jumps.map(r => `<button data-radius="${r}" aria-pressed="${r === world.config.radius}" title="Rebuild at ${r}°">${r}°</button>`).join('');
    $('main-radius').parentElement.appendChild(group);
    for (const btn of group.querySelectorAll('button')) {
      btn.onclick = () => apply({radius: Number(btn.dataset.radius)});
    }
  }
  for (const input of $('controls').querySelectorAll('[data-key]')) {
    const key = input.dataset.key;
    syncInput(input);
    input.oninput = () => syncInput(input);
    input.onchange = () => {
      apply({[key]: value(input)});
      if (needsRebuild(key)) $('main-' + key).focus({preventScroll: true});
    };
    if (needsRebuild(key)) input.title = 'Rebuilds the world from the same seed';
  }
}
$('settings').onclick = () => {
  const keys = [...scene.controls, ...scene.extra];
  const pinned = Object.keys(specs).filter(k => !keys.includes(k)).map(k => {
    const [name, choices,,, suffix] = specs[k], v = world.config[k];
    const display = typeof choices === 'object' ? choices[String(v)] : (!v && ['life','budget'].includes(k) ? 'Unlimited' : v + suffix);
    return name + ' · ' + display;
  });
  showDialog('Simulation settings', `<div class="settings">${keys.map(k => controlHTML(k,'more-')).join('')}</div>
    <p>↻ Rebuilds the scene from its seed and clears injections. Other settings apply to the current world. Capacity cuts retire the oldest first. Lifetime applies to existing ages.</p>
    ${pinned.length ? '<p><b>Fixed for this lesson</b><br>' + pinned.join('<br>') + '</p>' : '<p>Withholding has no effect if 281–300° are nonself. A zero lifetime or budget means unlimited.</p>'}
    <button class="primary" id="apply">Apply settings</button>`);
  const inputs = [...$('modal-body').querySelectorAll('[data-key]')];
  inputs.forEach(i => { syncInput(i); i.oninput = () => syncInput(i); });
  $('apply').onclick = () => {
    const changes = {};
    for (const i of inputs) if (value(i) !== world.config[i.dataset.key]) changes[i.dataset.key] = value(i);
    modal.close();
    apply(changes);
    controls();
  };
};
function cancelPlacement() {
  pendingPlacement = null;
  $('world').style.cursor = '';
  notice('');
}
function inject(h, count, location) {
  const fallback = location === 'near' && !world.detectors.some(d => Hue.matches(d.h, d.r, h));
  cancelPlacement();
  try {
    const object = world.inject(h, count, location);
    chooseEntity(object);
    notice(`${count} × ${h}° · ${world.evaluation.cause(h)}${fallback ? ' · no active match, placed at center' : ''}${running ? '' : ' · paused'}`);
  } catch (err) { notice(err.message); }
}
$('inject').onclick = () => inject(scene.injection[0], 1, scene.injection[1]);
function configureInjection(initial) {
  showDialog('Inject objects', `<form id="injection">
    <div class="settings">
      <div class="control"><label for="hue">Antigenic identity (°)<input required type="number" id="hue" min="0" max="359" value="${initial}"></label>
      <input type="range" min="0" max="359" value="${initial}" id="hue-range" aria-label="Hue">
      <p id="inject-info"></p></div>
      <div class="control"><label for="population">Number of objects<input id="population" required type="number" min="1" max="12" value="1"></label></div>
      <div class="control select"><label for="location">Placement</label><select id="location">
        <option value="center">Center</option><option value="left">Left edge</option><option value="right">Right edge</option>
        <option value="near">Near a match</option><option value="random">Random</option><option value="point">Pick in field</option>
      </select></div>
    </div>
    <p>The hue determines the class. “Near a match” uses the center if no matching detector is active. Up to 100 objects can occupy the field.</p>
    <div id="inject-error" role="alert"></div><button class="primary" id="confirm-inject">Inject now</button></form>`);
  function describe() {
    const h = $('hue').valueAsNumber;
    $('inject-info').innerHTML = $('hue').validity.valid ? Readouts.swatch(h) + ' · ' + world.evaluation.cause(h) : 'Enter an integer from 0 to 359.';
  }
  $('location').value = scene.injection[1];
  $('location').onchange = () => $('confirm-inject').textContent = $('location').value === 'point' ? 'Choose a point' : 'Inject now';
  $('hue-range').oninput = () => { $('hue').value = $('hue-range').value; describe(); };
  $('hue').oninput = () => { $('hue-range').value = $('hue').value; describe(); };
  describe();
  $('injection').onsubmit = ev => {
    ev.preventDefault();
    const h = $('hue').valueAsNumber, count = $('population').valueAsNumber, place = $('location').value;
    if (world.objects.length + count > 100) {
      $('inject-error').textContent = 'Only ' + (100 - world.objects.length) + ' places left. Reset to clear injections.';
      return;
    }
    modal.close();
    if (place === 'point') {
      pendingPlacement = {h, count};
      $('world').style.cursor = 'crosshair';
      notice('Select a point in deployment · Esc cancels', 0);
      $('stage').scrollIntoView({block:'nearest'});
    } else inject(h, count, place);
  };
}
$('custom').onclick = () => configureInjection(scene.injection[0]);
$('world').onclick = ev => {
  const x = ev.offsetX, y = ev.offsetY;
  if (pendingPlacement) {
    if (x > field.edge) inject(pendingPlacement.h, pendingPlacement.count, field.point(x, y));
    return;
  }
  const p = field.pick(world, x, y);
  if (p && $('stage').classList.contains('expanded')) expand(false);
  chooseEntity(p);
};
function tooltip(el, html, x, y) {
  el.hidden = false;
  el.innerHTML = html;
  el.style.left = Math.max(4, Math.min(el.parentElement.clientWidth - el.offsetWidth - 4, x - el.offsetWidth / 2)) + 'px';
  if (y !== undefined) el.style.top = (y < 60 ? y + 19 : y - el.offsetHeight - 19) + 'px';
}
$('world').onpointermove = ev => {
  if (pendingPlacement || ev.pointerType === 'touch') return;
  const p = field.pick(world, ev.offsetX, ev.offsetY);
  $('world').style.cursor = p ? 'pointer' : '';
  $('tip').hidden = !p;
  if (p) tooltip($('tip'), p.id + ' · ' + Readouts.swatch(p.h) + ' · ' +
    (p.kind === 'detector' ? 'Detector' : field.options.truth ? world.evaluation.cause(p.h) : 'Object'), ev.offsetX, ev.offsetY);
};
$('world').onpointerleave = () => $('tip').hidden = true;

function atStrip(ev) { return Math.max(0, Math.min(359, Math.floor(ev.offsetX / $('strip').clientWidth * 360))); }
function strip() {
  const el = $('strip'), e = world.evaluation, h = cursor ?? selected?.h ?? 0;
  const text = h + '° · ' + e.cause(h) + (e.current.has(h) ? ' · Covered' : ' · Uncovered');
  el.setAttribute('aria-valuenow', h);
  el.setAttribute('aria-valuetext', text);
  drawStrip(el, e, selected, cursor);
  $('strip-tip').hidden = cursor == null;
  if (cursor != null) tooltip($('strip-tip'), text, (h + 0.5) / 360 * el.clientWidth);
}
$('strip').onpointermove = ev => { cursor = atStrip(ev); strip(); };
$('strip').onpointerleave = $('strip').onblur = () => { cursor = null; strip(); };
$('strip').onclick = ev => configureInjection(atStrip(ev));
$('strip').onkeydown = ev => {
  const h = cursor ?? selected?.h ?? 0;
  if (ev.key === 'Enter') return configureInjection(h);
  const k = ev.shiftKey ? 10 : 1;
  const next = {ArrowRight:h+k, ArrowLeft:h-k, ArrowUp:h+k, ArrowDown:h-k, Home:0, End:359}[ev.key];
  if (next != null) { ev.preventDefault(); cursor = Hue.wrap(next); strip(); }
};

$('why').onclick = () => {
  const e = world.evaluation;
  showDialog(scene.title, `<p>${scene.why}</p>
    <p>In this world the educator sees ${e.observed.size} of ${e.self.size} self identities. At ±${world.config.radius}°, ${e.valid.size} truly valid centers can cover ${e.sound.size} of ${e.targets.length} targets.</p>
    <a href="${chapterLink(scene)}" target="_blank" rel="noopener">§${scene.chapter[0]} · ${scene.chapter[2]} ↗</a>`);
};
$('coverage-help').onclick = () => showDialog('Reading the strip', `
  <p><b>Top · identity</b><br>Each column is one hue. The ends meet, so 359° and 0° are neighbors.</p>
  <p><b>Middle · truth</b><br>Slate bands are self. Fine stripes show withheld self. Diagonal hatching marks targets outside every truly valid support.</p>
  <p><b>Bottom · repertoire</b><br>Solid mint segments are covered by active detectors, even if those detectors are too far away to meet an object. A selected detector’s support appears in white below.</p>
  <p>Hover or use arrow keys to inspect an identity. Click or press Enter to set up an injection.</p>`);
$('help').onclick = () => showDialog('Lab guide', `
  <p>Pick a numbered lesson or open Free play. Select the scenario title to see all seven names. The simulation pauses while a dialog is open.</p>
  <p><b>Read the field.</b> Squares are self, hollow squares are unseen self, and diamonds are nonself. Rings are educated detectors. Color encodes identity only. Nonself need not be harmful.</p>
  <p><b>Follow education.</b> Dashed rings replay recent draws. A cross marks a rejected candidate. Survivors are deployed immediately at independent positions. Drawing stops at capacity and resumes when a slot opens, subject to the budget.</p>
  <p><b>Watch a recognition.</b> A detector centered at c matches hue h if min(|c − h|, 360 − |c − h|) ≤ its radius. Local recognition also requires physical proximity. A flash marks a match and a dashed halo marks an alert. Dotted lines from a selected object show potential matches at any distance.</p>
  <p><b>Try an injection.</b> The main button uses the lesson’s example. The arrow sets hue, count and position. Click an entity to inspect it, or use the Inspector list. Display layers change the view only.</p>
  <p><b>Control time.</b> Space toggles playback outside controls. Step advances 1/30 second. Reset restores the lesson defaults. ↻ settings rebuild the scene, clearing past injections. Speed changes playback only.</p>
  <p>This artificial world is a worked example for the book. It makes no claim about biological behavior or comparative efficiency.</p>`);

function navigate(sc) {
  const url = new URL(location.href);
  url.searchParams.set('scenario', sc.id);
  try { history.pushState(null, '', url); } catch { location.hash = sc.id; }
  start(sc);
}
function fromURL() {
  const id = new URLSearchParams(location.search).get('scenario') || location.hash.slice(1);
  return Scenarios.list.find(s => s.id === id) || Scenarios.list[0];
}
window.onpopstate = () => start(fromURL());
$('choose').onclick = () => {
  showDialog('Choose a scenario', Scenarios.list.map((sc, i) =>
    `<button class="option ${sc === scene ? 'active' : ''}" data-index="${i}"><span>${i < 7 ? two(i + 1) : '∞'}</span>${sc.title}</button>`).join(''));
  $('modal-body').querySelectorAll('button').forEach(b => b.onclick = () => {
    modal.close();
    navigate(Scenarios.list[b.dataset.index]);
  });
};
function start(sc) {
  scene = sc;
  const index = Scenarios.list.indexOf(sc);
  $('title').textContent = sc.title;
  $('choose').setAttribute('aria-label', 'Choose scenario, current ' + sc.title);
  document.title = sc.title + ' · Complement Detection Laboratory';
  $('kicker').textContent = index === 7 ? 'OPEN EXPLORATION' : 'SCENARIO ' + two(index + 1) + ' / 07';
  $('scenarios').innerHTML = Scenarios.list.map((s, i) => {
    const tag = i === 7 ? 'id="free"' : 'class="num"';
    const current = s === sc ? 'aria-current="step"' : '';
    const label = i === 7 ? '<i>' + icon('tune') + '</i>Free play' : i + 1;
    return (i && i < 7 ? '<div class="connector"></div>' : '') +
      `<button ${tag} ${current} aria-label="${s.title}" title="${s.title}">${label}</button>`;
  }).join('');
  $('scenarios').querySelectorAll('button').forEach((b,i) => b.onclick = () => navigate(Scenarios.list[i]));
  $('intro').textContent = sc.intro;
  $('task').textContent = sc.task;
  $('inject').title = 'Inject ' + sc.injection[0] + '° · ' + sc.injection[1];
  $('comparison').hidden = !sc.compare;
  $('comparison').open = !!sc.compare;
  $('reference').href = chapterLink(sc);
  $('reference').innerHTML = '§' + sc.chapter[0] + ' · ' + sc.chapter[2] + '<i>' + icon('out') + '</i>';
  restart();
}
function restart(config) {
  world = new World(scene, config);
  credit = 0;
  selected = null;
  cursor = null;
  $('tip').hidden = true;
  cancelPlacement();
  switchTab(false);
  controls();
  layers();
  play(running);
  refresh();
}
function refresh() {
  const w = world, e = w.evaluation, c = w.config, b = w.rep, work = b.educator.work;
  $('released').textContent = work.releases;
  $('rejected').textContent = work.rejected;
  const state = b.state(c);
  $('build-state').textContent = !b.last.length && state !== 'Constructing' ? state : '';
  $('targets').textContent = e.counts.target + ' / ' + e.targets.length;
  $('self').textContent = e.counts.self + ' / ' + e.self.size;
  $('active').textContent = w.detectors.length + ' / ' + c.capacity + ' detectors active';
  $('clock').textContent = two(Math.floor(w.time / 60)) + ':' + two(Math.floor(w.time % 60)) + (running ? '' : '.' + two(Math.floor((w.tick % 30) * 100 / 30)));
  $('exact-mini').textContent = e.structural.length + ' structural holes';
  const alertCount = (n, name) => n + ' ' + name + (n === 1 ? ' alert' : ' alerts');
  $('events-mini').textContent = alertCount(w.stats.targetAlerts, 'target') + ' · ' + alertCount(w.stats.selfAlerts, 'self');
  const note = {
    'structural-hole': `Sound ceiling <b>${e.sound.size} / ${e.targets.length}</b> targets`,
    'unseen-self': `Self alerts <b>${w.stats.selfAlerts}</b> · Exposed <b>${e.observed.size} / ${e.self.size}</b>`,
    'expensive-repertoire': `Draws <b>${work.proposals} / ${c.budget || '∞'}</b> · E[draws] <b>${Readouts.effort(e)}</b>`,
    'nobody-there': `Matches for 35° <b>${w.detectors.filter(d => Hue.matches(d.h,d.r,35)).length}</b> · ${c.global ? 'Global' : 'Local'}`,
    'renewal': `Active <b>${w.detectors.length}</b> · Expired <b>${b.expired}</b>`,
    'construction': scene.compare ? `Built · Screen <b>${w.builders.screen.detectors.length}</b> · Direct <b>${w.builders.direct.detectors.length}</b>` : ''
  }[scene.id];
  $('lesson-stat').hidden = !note;
  $('lesson-stat').innerHTML = note || '';
  if (inspectMode) updateInspector();
  strip();
  for (const id of ['comparison','exact','events','assessment']) {
    if ($(id).open) $(id + '-body').innerHTML = Readouts[id](w);
  }
  field.draw(w, selected);
}
document.querySelectorAll('details').forEach(d => d.ontoggle = () => refresh());
let lastReadout = 0;
function frame(now) {
  const elapsed = Math.max(0, Math.min(250, now - last));
  last = now;
  if (running && !modal.open && !document.hidden) {
    credit += elapsed * speed * Environment.hz;
    let changed = false;
    while (credit >= 1000) { world.step(); credit -= 1000; changed = true; }
    if (now - lastReadout > 140) { refresh(); lastReadout = now; }
    else if (changed) field.draw(world, selected);
  }
  requestAnimationFrame(frame);
}
start(fromURL());
new ResizeObserver(() => refresh()).observe($('field'));
window.addEventListener('resize', refresh);
document.addEventListener('visibilitychange', () => { last = performance.now(); });
requestAnimationFrame(frame);
