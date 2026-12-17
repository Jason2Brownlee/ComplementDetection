// Physical dimensions are fixed model units, independent of CSS and zoom.
const Environment = (() => {
  const width = 800, height = 440, hz = 30;
  function classes({second, education}) {
    const primary = Hue.all.slice(180, 261);
    const self = second ? primary.concat(Hue.all.slice(281, 301)) : primary;
    const observations = education === 'complete' ? [...self] : primary;
    return {self: new Set(self), observations};
  }

  function particle(kind, id, h, tick, rng, point) {
    const angle = rng.unit() * 2 * Math.PI;
    const speed = (kind === 'detector' ? 38 : 17) * (0.75 + rng.unit() * 0.5);
    return {
      kind, id, h, born: tick, x: point?.x ?? 12 + rng.unit() * (width - 24),
      y: point?.y ?? 12 + rng.unit() * (height - 24),
      vx: speed * Math.cos(angle), vy: speed * Math.sin(angle),
      encounters: 0, recognitions: 0, recent: [], trail: []
    };
  }

  function move(p, scale, tick) {
    if (!scale) return;
    if (tick % 3 === 0) {
      p.trail.push([p.x, p.y]);
      if (p.trail.length > 14) p.trail.shift();
    }
    p.x += p.vx * scale / hz;
    p.y += p.vy * scale / hz;
    if (p.x < 0 || p.x > width) {
      p.vx *= -1;
      p.x = p.x < 0 ? -p.x : 2 * width - p.x;
    }
    if (p.y < 0 || p.y > height) {
      p.vy *= -1;
      p.y = p.y < 0 ? -p.y : 2 * height - p.y;
    }
  }
  return {width, height, hz, classes, particle, move};
})();
