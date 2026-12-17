// Rendering uses model time for effects. All drawing randomness is private.
const hueColor = (h, alpha = 1) => `hsla(${h},92%,65%,${alpha})`;

function sizeCanvas(canvas) {
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return {ctx, w, h};
}
function disk(g, x, y, r, fill, stroke, line = 1) {
  g.beginPath();
  g.arc(x, y, r, 0, 2 * Math.PI);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = line; g.strokeStyle = stroke; g.stroke(); }
}
function glow(g, x, y, r, color) {
  const gradient = g.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  disk(g, x, y, r, gradient);
}
function line(g, x, y, xx, yy, color, width = 1) {
  g.lineWidth = width;
  g.strokeStyle = color;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(xx, yy);
  g.stroke();
}
function label(g, text, x, y, color, size = 11) {
  g.font = '500 ' + size + 'px ui-monospace, monospace';
  g.textAlign = 'center';
  g.fillStyle = color;
  g.fillText(text, x, y);
}

class Field {
  constructor(canvas) {
    this.canvas = canvas;
    this.mask = document.createElement('canvas');
    this.options = {};
  }
  xy(p) {
    return [this.left + p.x * this.sx, this.top + p.y * this.sy];
  }
  point(x, y) {
    return {
      x: Math.min(800, Math.max(0, (x - this.left) / this.sx)),
      y: Math.min(440, Math.max(0, (y - this.top) / this.sy))
    };
  }
  pick(w, x, y) {
    let closest = null, distance = 17;
    for (const p of [...w.detectors, ...w.objects]) {
      const [px, py] = this.xy(p);
      const d = Math.hypot(x - px, y - py);
      if (d < distance) { closest = p; distance = d; }
    }
    return closest;
  }
  backdrop(g, width, height) {
    if (this.mask.width !== this.canvas.width || this.mask.height !== this.canvas.height) {
      this.mask.width = this.canvas.width;
      this.mask.height = this.canvas.height;
      const bg = this.mask.getContext('2d');
      bg.setTransform(g.getTransform());
      bg.fillStyle = '#08121e';
      bg.fillRect(0, 0, width, height);
      glow(bg, width * 0.62, height * 0.43, width * 0.62, '#122c42');
      glow(bg, 0, height * 0.4, width * 0.42, '#123f49');
      const rng = new Stream(4432);
      for (let x = 12; x < width; x += 24) {
        for (let y = 12; y < height; y += 24) disk(bg, x, y, 0.8, '#92c6f128');
      }
      for (let i = 0; i < width * height / 690; i++) {
        const x = rng.unit() * width, y = rng.unit() * height;
        disk(bg, x, y, 0.25 + rng.unit() ** 4 * 1.25, 'rgba(163,222,246,' + (0.06 + rng.unit() * 0.27) + ')');
        if (i % 14 === 0) glow(bg, x, y, 7, '#76d7f222');
      }
    }
    g.drawImage(this.mask, 0, 0, width, height);
  }

  // The education chamber is a time trace of real draws. Each result
  // animates after its logical test. Deployment positions are independent.
  education(g, w, height) {
    const edge = this.edge, t = w.time;
    const boundary = (y, i = 0) => edge + 6 * Math.sin(y / 43 + t * 0.4 + i * 0.32)
      + 4 * Math.sin(y / 87 - t * 0.29) + i * 3;
    for (let i = -5; i <= 5; i++) {
      g.beginPath();
      for (let y = -2; y < height + 3; y += 3) g.lineTo(boundary(y, i), y);
      if (i === 0) {
        g.shadowColor = '#4ff3d6';
        g.shadowBlur = 10;
        g.strokeStyle = '#79ffdfaa';
        g.lineWidth = 1.6;
      } else {
        g.strokeStyle = 'rgba(76,220,211,' + (0.18 - Math.abs(i) * 0.027) + ')';
        g.lineWidth = 0.85;
      }
      g.stroke();
      g.shadowBlur = 0;
    }
    for (let i = 0; i < 38; i++) {
      const y = (i * height / 38 + t * 5) % height;
      disk(g, boundary(y), y, 1.8 + Math.sin(i) * 0.6, '#9affed96');
    }
    // Four faint flow lines guide the eye from generation to the boundary.
    for (let i = 0; i < 4; i++) {
      const y = (0.24 + i * 0.166) * height;
      g.setLineDash([2, 6]);
      line(g, 10, y, edge - 12, y, '#90c4d63a');
      g.setLineDash([]);
    }
    for (const event of w.rep.last) {
      const age = (w.tick - event.tick) / Environment.hz;
      const progress = age / 2.45;
      if (progress > 1) continue;
      const lane = ((event.tick * 7 + event.h * 3) % 43 + 43) % 43 / 43;
      const y = height * (0.18 + lane * 0.58) + Math.sin(progress * 6 + event.h) * 8;
      const x = 12 + (edge - 12) * progress * (event.valid ? 1 : 0.75);
      g.globalAlpha = Math.min(1, progress * 8 + 0.2, (1 - progress) * 6);
      if (!event.valid && progress > 0.59) {
        glow(g, x, y, 17, '#ff746657');
        line(g, x - 4, y - 4, x + 4, y + 4, '#ff9487', 2);
        line(g, x - 4, y + 4, x + 4, y - 4, '#ff9487', 2);
      } else {
        g.setLineDash([2.5, 2.5]);
        disk(g, x, y, 8, hueColor(event.h, 0.08), hueColor(event.h, 0.88), 1.25);
        g.setLineDash([]);
        disk(g, x, y, 3.2, hueColor(event.h));
        if (progress > 0.67) line(g, x + 10, y, boundary(y), y, '#80ebce50');
      }
      g.globalAlpha = 1;
    }
  }

  entity(g, p, w, selected) {
    const [x, y] = this.xy(p);
    const detector = p.kind === 'detector', e = w.evaluation;
    const self = e.self.has(p.h), observed = e.observed.has(p.h);
    const col = hueColor(p.h), small = this.canvas.clientWidth < 600;
    const size = small ? 0.78 : 1;
    if (detector && this.options.ranges && !w.config.global) {
      g.beginPath();
      g.ellipse(x, y, this.sx * w.config.reach, this.sy * w.config.reach, 0, 0, 2 * Math.PI);
      g.fillStyle = hueColor(p.h, 0.028);
      g.fill();
      g.strokeStyle = hueColor(p.h, 0.22);
      g.lineWidth = 1;
      g.stroke();
    }
    if (this.options.trails && w.config.motion) {
      let [xx, yy] = [x, y];
      for (let i = p.trail.length - 1; i >= 0; i--) {
        const [px, py] = p.trail[i];
        const u = this.left + px * this.sx, v = this.top + py * this.sy;
        const k = (i + 1) / p.trail.length;
        line(g, xx, yy, u, v, hueColor(p.h, 0.4 * k * k), (detector ? 3 : 2) * k);
        xx = u; yy = v;
      }
    }
    g.save();
    g.translate(x, y);
    g.scale(size, size);
    glow(g, 0, 0, detector ? 24 : 19, hueColor(p.h, 0.29));
    if (detector) {
      disk(g, 0, 0, 10, '#0b1724', hueColor(p.h, 0.94), 1.55);
      disk(g, 0, 0, 8, hueColor(p.h, 0.16));
      disk(g, 0, 0, 4, col);
      disk(g, -1, -1, 1.65, '#ffffffa0');
      if (w.tick - p.born < 24) {
        const k = (w.tick - p.born) / 24;
        disk(g, 0, 0, 11 + 15 * k, null, hueColor(p.h, 1 - k));
      }
    } else {
      g.save();
      if (!this.options.truth) {
        disk(g, 0, 0, 6, col, '#fff9', 1);
      } else {
        if (!self) g.rotate(Math.PI / 4);
        g.strokeStyle = self && !observed ? col : '#ffffffa8';
        g.fillStyle = self && !observed ? '#0b1628' : col;
        g.lineWidth = self && !observed ? 2.6 : 1;
        g.beginPath();
        g.roundRect(-6, -6, 12, 12, 1.5);
        g.fill();
        g.stroke();
      }
      g.restore();
      if (p.decision?.alert && this.options.flashes) {
        g.setLineDash([3, 3]);
        disk(g, 0, 0, 13, null, '#f1fffcbd', 1.3);
        g.setLineDash([]);
      }
    }
    if (selected) {
      for (let i = 0; i < 4; i++) {
        g.rotate(Math.PI / 2);
        line(g, -17, -17, -17, -10, 'white', 2);
        line(g, -17, -17, -10, -17, 'white', 2);
      }
    }
    g.restore();
    if (this.options.labels) label(g, p.h + '°', x, y + 23, '#e2edff');
  }

  draw(w, selected) {
    const {ctx: g, w: width, h: height} = sizeCanvas(this.canvas);
    this.edge = width * 0.205 + 8;
    this.left = this.edge + 30;
    this.top = 61;
    this.sx = (width - this.left - 25) / 800;
    this.sy = (height - this.top - 55) / 440;
    this.backdrop(g, width, height);
    this.education(g, w, height);
    if (selected?.kind === 'object' && selected.end == null && this.options.flashes) {
      const {matching} = Deployment.inspect(w.detectors, selected, w.config);
      g.setLineDash([3, 6]);
      for (const d of matching) line(g, ...this.xy(d), ...this.xy(selected), '#ecfffc82');
      g.setLineDash([]);
    }
    for (const p of [...w.detectors, ...w.objects]) this.entity(g, p, w, p === selected);
    for (const e of w.effects) {
      if (e.type === 'match' && !this.options.flashes) continue;
      const [x, y] = this.xy(e), a = (w.tick - e.tick) / (Environment.hz * 1.65);
      g.globalAlpha = (1 - a) ** 1.7;
      if (e.type === 'match') {
        line(g, x, y, ...this.xy(e.other), '#f4fff8', 1.5);
        disk(g, x, y, 14 + a * 48, hueColor(e.h, 0.13), '#e9fffc', 1.5);
        disk(g, x, y, 10 + a * 35, null, hueColor(e.h), 2);
      } else if (e.type === 'expired') {
        disk(g, x, y, 13 * (1 - a), null, hueColor(e.h), 2);
      } else {
        disk(g, x, y, 17 + a * 60, null, '#b5fff0', 2);
      }
      g.globalAlpha = 1;
    }
  }
}

// One column per identity. Different tracks encode truth and actual support.
function drawStrip(canvas, e, selected, cursor) {
  const {ctx: g, w, h} = sizeCanvas(canvas), unit = w / 360;
  g.clearRect(0, 0, w, h);
  for (const i of Hue.all) {
    const x = i * unit, known = e.self.has(i);
    g.fillStyle = hueColor(i);
    g.fillRect(x, 1, unit + 0.4, 12);
    g.fillStyle = known ? '#7588a1' : '#253448';
    g.fillRect(x, 17, unit + 0.35, 10);
    if (known && !e.observed.has(i) && i % 2) {
      g.fillStyle = '#162432';
      g.fillRect(x, 18, unit, 8);
    }
    if (!known && !e.sound.has(i) && i % 2 === 0) line(g, x, 27, x + 4, 17, '#ffc490', 1.6);
    g.fillStyle = e.current.has(i) ? '#54ddc6' : '#253448';
    g.fillRect(x, 31, unit + 0.35, 8);
  }
  if (selected?.kind === 'detector') {
    for (const i of Hue.support(selected.h, selected.r)) {
      g.fillStyle = 'white';
      g.fillRect(i * unit, 41, unit + 0.5, 2);
    }
  }
  for (const i of [0, 60, 120, 180, 240, 300, 359]) {
    const x = i * unit;
    line(g, x, 44, x, 49, '#617088');
    label(g, i + '°', Math.min(w - 15, Math.max(8, x)), h - 2, '#9daec1', 11);
  }
  const at = cursor ?? selected?.h;
  if (at != null) {
    const x = (at + 0.5) * unit;
    line(g, x, 0, x, 44, '#07111b', 4);
    line(g, x, 0, x, 44, 'white', 2);
  }
}
