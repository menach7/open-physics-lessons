/* The home page: wave at a charge and light runs out from it.
   Each field line is made of points that left the charge earlier. A point leaves along a direction that is fixed for an observer
   moving with the charge, and then runs straight on at the speed of light. When the charge swerves, its own frame also turns a
   little (Thomas rotation, `turn`). With that the line is exact for any motion slower than light (check.py tests it against the
   textbook field of a moving charge): straight where the charge moved evenly, with a kink, the light, where it changed speed. */
(function () {
  "use strict";
  const C = 210, FAST = 0.5 * C, LINES = 28, HOME = [690, 98], STEP = 1 / 60, KEEP = 200;      // C: units a second on the picture; KEEP: steps remembered
  const LEVELS = 7, LEFT = 480, FLOOR = 192, T0 = KEEP * STEP + 0.3;      // below FLOOR the caption has a clear strip; T0: first wave
  /* Where a point that left the charge along rest-frame angle a, at [x, y] with velocity [vx, vy], is after the time q. */
  const out = (a, x, y, vx, vy, q) => {
    const b = Math.hypot(vx, vy) / C, ex = b > 1e-9 ? vx / (b * C) : 1, ey = b > 1e-9 ? vy / (b * C) : 0, c = Math.cos(a) * ex + Math.sin(a) * ey, d = Math.sin(a) * ex - Math.cos(a) * ey;
    const m = 1 + b * c, u = (c + b) / m, w = d * Math.sqrt(1 - b * b) / m; return [x + C * q * (u * ex - w * ey), y + C * q * (u * ey + w * ex)]; };
  if (typeof module !== "undefined") { module.exports = { out, C }; return; }
  const host = document.getElementById("hero"), box = host.closest(".hero"), words = box.querySelector(".welcome");
  /* Where the words end, in the picture's units: the lines stop there, and the charge keeps clear of it. */
  const reach = () => { const w = words.getBoundingClientRect(), h = host.getBoundingClientRect(); return w.bottom <= h.top + 20 ? LEFT : Math.max(LEFT, (w.right - h.right) / Math.max(h.width / 900, h.height / 226) + 900); };
  let left = LEFT; const stand = () => { left = reach(); HOME[0] = Math.min(800, Math.max(690, left + 110)); }; stand();
  addEventListener("resize", stand);
  const at = HOME.slice(), v = [0, 0], past = []; let clock = 0, turn = 0, hand = null, last = -9;
  /* When nobody waves, it waves by itself: gently for 2.6 s, then a rest. */
  const own = (t) => { const u = (t - T0) % 6; return t > T0 && u < 2.6 ? 15 * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u / 2.6) ** 2 : 0; };
  const move = () => {
    const free = !hand || clock - last > 1.5, goal = free ? [HOME[0], HOME[1] + own(clock)] : hand, w = free ? 24 : 16, was = v.slice(); clock += STEP;
    for (const i of [0, 1]) v[i] += STEP * (w * w * (goal[i] - at[i]) - 2 * w * v[i]);
    const sp = Math.hypot(...v); if (sp > FAST) for (const i of [0, 1]) v[i] *= FAST / sp;
    const gg = 1 / (1 - (v[0] * v[0] + v[1] * v[1]) / (C * C)); turn += gg / (Math.sqrt(gg) + 1) * ((v[0] - was[0]) * (v[1] + was[1]) - (v[1] - was[1]) * (v[0] + was[0])) / (2 * C * C);
    for (const i of [0, 1]) at[i] += STEP * v[i];
    past.push([clock, at[0], at[1], v[0], v[1], Math.hypot(v[0] - was[0], v[1] - was[1]) / STEP, turn]); if (past.length > KEEP) past.shift(); };
  /* With reduced motion the picture stands still, so it starts with one wave on its way. */
  for (let i = 0, n = KEEP + (matchMedia("(prefers-reduced-motion: reduce)").matches ? 140 : 0); i < n; i++) move();
  const clear = (c) => { const [r, g, b] = c[0] === "#" ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g); return `rgba(${r},${g},${b},0)`; };
  Lab("hero", { h: 226, animate: true, label: "An electric charge with its field lines. When it is shaken, waves of light run outwards along the lines",
    step(s, dt) { for (let left = Math.min(dt, 0.1) + (s.rest || 0); ; left -= STEP) { if (left < STEP) { s.rest = left; break; } move(); } },
    draw(k) {
      /* One path for each strength, so that no see-through pieces lie on top of each other and look like dots. */
      const g = k.g, e = past.length - 1, paths = Array.from({ length: LEVELS }, () => new Path2D());
      for (let i = 0; i < LINES; i++) {
        const a = 2 * Math.PI * (i + 0.5) / LINES; let old = null, on = -1;
        for (let j = e; j >= 0; j--) {
          const [t, x, y, vx, vy, acc, turned] = past[j], p = out(a + turned, x, y, vx, vy, clock - t);
          if (old && p[0] > left && p[0] < 930 && p[1] > -30 && p[1] < FLOOR && old[1] < FLOOR) {
            const level = Math.round(Math.min(1, acc / 800) * (LEVELS - 1));
            if (level !== on) { paths[level].moveTo(old[0], old[1]); on = level; }
            paths[level].lineTo(p[0], p[1]);
          } else on = -1;
          old = p;
        }
      }
      g.lineCap = "butt"; g.lineJoin = "round";
      paths.forEach((path, n) => {
        const hot = n / (LEVELS - 1), c = hot > 0.1 ? k.violet : k.soft, fade = g.createLinearGradient(left, 0, left + Math.max(60, Math.min(160, HOME[0] - left)), 0);
        fade.addColorStop(0, clear(c)); fade.addColorStop(1, c);      // the lines fade out before the words on the left
        g.globalAlpha = 0.32 + 0.68 * hot; g.strokeStyle = fade; g.lineWidth = 1.1 + 2 * hot; g.stroke(path);
      });
      g.globalAlpha = 1; k.dot(at[0], at[1], 9, k.red);
      const q = host.querySelector("canvas").getBoundingClientRect();      // the words under the picture keep their size when the picture grows
      k.text("Wave at the charge. Light runs out.", 886, 215, { align: "right", c: k.soft, size: Math.max(8, 14 * (q.width / 900) / (Math.max(q.width / 900, q.height / 226) || 1)) });
    } });
  const picture = host.querySelector("canvas");
  picture.style.touchAction = "pan-y";      // a finger can still scroll the page up and down
  const see = (ev) => { if (ev.target.closest("button")) return; const q = picture.getBoundingClientRect(), z = Math.max(q.width / 900, q.height / 226), x = (ev.clientX - q.right) / z + 900, y = (ev.clientY - q.bottom) / z + 226;      /* the picture is held at its lower right corner */ if (x < 500) return; hand = [Math.max(560, left + 40, Math.min(850, x)), Math.max(24, Math.min(168, y))]; last = clock; };
  box.addEventListener("pointermove", see); box.addEventListener("pointerdown", see);
})();
