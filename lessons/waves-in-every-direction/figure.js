(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const PI = Math.PI, RAD = PI / 180;
  /* the wave at the phone: it travels to the right and down, at the height of the satellite h. e1 is across it in the upright
     plane, e2 is level. E swings at the angle q from e1; B is k x E. */
  function axes(h, q) {
    const c = Math.cos(h * RAD), s = Math.sin(h * RAD), a = Math.cos(q * RAD), b = Math.sin(q * RAD);
    const k = [c, 0, -s], e1 = [s, 0, c], E = [a * e1[0], b, a * e1[2]];
    return { k, E, B: [k[1] * E[2] - k[2] * E[1], k[2] * E[0] - k[0] * E[2], k[0] * E[1] - k[1] * E[0]] };
  }
  const tilt = (s) => Math.asin(Math.min(1, Math.abs(axes(+s.h, +s.q).E[2]))) / RAD;

  Lab("fig1", { h: 504, foot: true, animate: true, turn: true, label: "A satellite sending ball-shaped waves to a phone on the Earth, and the flat wave at the phone in three dimensions with its electric field, magnetic field and direction",
    say: (s) => "The satellite stands " + s.h + " degrees above the level. The electric field at the phone swings " + Math.round(tilt(s)) + " degrees from level.",
    find: [["Make the waves come from straight above.", (s) => +s.h === 90],
      ["With the satellite at 45° or lower, make the electric field swing level with the ground.", (s) => +s.h <= 45 && tilt(s) < 1]],
    controls: [{ name: "h", label: "Height in the sky", min: 5, max: 90, step: 5, value: 35, show: (v) => v + "°" },
      { name: "q", label: "Swing direction", min: 0, max: 180, step: 15, value: 0, show: (v) => v + "°" }],
    init(s) { s.yaw = 0.55; s.pitch = 0.3; },
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const h = +s.h * RAD, px = 325, py = 396, R = 270, sx = px - R * Math.cos(h), sy = py - R * Math.sin(h);
      /* ---- the set-up, not to scale ---- */
      k.area(Array.from({ length: 61 }, (_, i) => { const u = 20 + 430 * i / 60; return [u, 410 + (u - px) * (u - px) / 1900]; }).concat([[450, 480], [20, 480]]), k.wash);
      k.line(Array.from({ length: 61 }, (_, i) => { const u = 20 + 430 * i / 60; return [u, 410 + (u - px) * (u - px) / 1900]; }), k.soft, 2);
      k.text("Earth", 150, 468, { c: k.soft, size: 16 });
      const aim = Math.atan2(py - sy, px - sx);
      for (let i = 0; i < 8; i++) { const r = 34 * (i + (t * 0.8) % 1) + 16; if (r > R - 6) continue;
        k.line(Array.from({ length: 25 }, (_, j) => { const a = aim + (j / 24 - 0.5) * 0.8; return [sx + r * Math.cos(a), sy + r * Math.sin(a)]; }), RED, 1.8); }
      k.box(sx - 9, sy - 7, 18, 14, k.ink); for (const d of [-1, 1]) k.box(sx + d * 25 - 13, sy - 5, 26, 10, CYAN);
      k.text("satellite", sx, sy - 18, { align: sx < 70 ? "left" : "center", size: 16 });
      k.box(px - 7, py - 12, 14, 26, k.ink); k.text("phone", px + 38, py + 6, { size: 16 });
      Lab.parts.frame(k, [px - 16, py - 20, px + 16, py + 20], [470, 20], [470, 480]);
      /* ---- the flat wave at the phone ---- */
      k.box(470, 20, 415, 460, k.paper); k.line([[470, 20], [885, 20], [885, 480], [470, 480], [470, 20]], k.ink, 2);
      k.text("at the phone: a flat wave", 678, 44, { align: "center", bold: true, size: 17 });
      const at = k.camera(678, 262, 108, s.yaw, s.pitch, 12), P = (v) => at(...v).slice(0, 2), ax = axes(+s.h, +s.q);
      const add = (a, b, m) => [a[0] + m * b[0], a[1] + m * b[1], a[2] + m * b[2]];
      k.g.save(); k.g.beginPath(); k.g.rect(470, 20, 415, 460); k.g.clip();
      for (let i = -5; i <= 5; i++) { k.line([P([i / 3.5, -1.43, -1.5]), P([i / 3.5, 1.43, -1.5])], k.line_, 1); k.line([P([-1.43, i / 3.5, -1.5]), P([1.43, i / 3.5, -1.5])], k.line_, 1); }
      k.g.restore();
      /* crests: sheets at right angles to k, one wavelength (1.1) apart, moving along k */
      const shift = (t * 0.35) % 1.1, u = [Math.sin(h), 0, Math.cos(h)], v = [0, 1, 0];
      for (const d of [-1.1, 0, 1.1]) { const c = add([0, 0, 0], ax.k, d + shift); if (d + shift > 1.45) continue;
        const sheet = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => P(add(add(c, u, 0.62 * a), v, 0.62 * b)));
        k.area(sheet, RED, 0.1); k.line([...sheet, sheet[0]], RED, 1.2); }
      for (let i = -12; i <= 12; i++) { const x = i * 0.12, c = add([0, 0, 0], ax.k, x), w = Math.cos(2 * PI * (x - shift) / 1.1);
        for (const [vec, col, len] of [[ax.E, GOLD, 0.62], [ax.B, CYAN, 0.62]]) { const a = P(c), b = P(add(c, vec, len * w)); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 3) k.arrow(...a, ...b, col, 2.2); } }
      k.arrow(...P(add([0, 0, 0], ax.k, -1.5)), ...P(add([0, 0, 0], ax.k, 1.6)), k.ink, 2.5);
      k.text("k", P(add([0, 0, 0], ax.k, 1.75))[0], P(add([0, 0, 0], ax.k, 1.75))[1] + 6, { align: "center", bold: true, size: 19, math: true });
      k.line([[488, 66], [512, 66]], GOLD, 4); k.text("electric field E", 520, 72, { size: 15 }); k.line([[488, 88], [512, 88]], CYAN, 4); k.text("magnetic field B", 520, 94, { size: 15 });
      k.text("level ground", 678, 468, { align: "center", c: k.soft, size: 15 });
      k.foot("satellite " + s.h + "° up", "E swings " + Math.round(tilt(s)) + "° from level");
    } });

  /* ---- fig2: flat crests crossing a level line ---- */
  const along = (a, l) => (a === 0 ? Infinity : l / Math.sin(a * RAD));
  Lab("fig2", { h: 400, foot: true, animate: true, label: "Flat wave crests crossing a level line at an angle, and the distance between crests along the line",
    say: (s) => s.a === 0 || +s.a === 0 ? "The crests are level: they reach every point of the line at the same moment." : "Crests " + s.l + " centimetres apart meet the line " + along(+s.a, +s.l).toFixed(1) + " centimetres apart.",
    find: [["Make the crests along the line twice as far apart as the wavelength.", (s) => Math.abs(+s.a - 30) < 1],
      ["Make each crest reach the whole line at the same moment.", (s) => +s.a === 0]],
    controls: [{ name: "a", label: "Angle from above", min: 0, max: 80, step: 5, value: 55, show: (v) => v + "°" },
      { name: "l", label: "Wavelength", min: 10, max: 30, step: 1, value: 19, show: (v) => v + " cm" }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const a = +s.a * RAD, l = +s.l, U = 5, Y = 262, n = [Math.sin(a), Math.cos(a)];      // 5 units for one centimetre; n: the way the wave goes (down and right)
      const step = l * U, ph = (t * 40) % step;
      k.g.save(); k.g.beginPath(); k.g.rect(20, 30, 860, Y - 30); k.g.clip();      // the crests end at the line, clear of the words below it
      for (let i = -14; i <= 14; i++) { const d = i * step + ph, cx = 450 + d * n[0], cy = Y - 70 + d * n[1], tx = n[1], ty = -n[0];
        k.line([[cx - 900 * tx, cy - 900 * ty], [cx + 900 * tx, cy + 900 * ty]], RED, 2.5); }
      k.g.restore();
      k.line([[20, Y], [880, Y]], k.ink, 4); k.text("a level line", 876, Y + 24, { align: "right", size: 16 });
      k.box(28, 36, 120, 108, k.paper); k.arrow(56, 62, 56 + 62 * n[0], 62 + 62 * n[1], k.ink, 4); k.text("the wave goes", 88, 52, { align: "center", size: 15 });
      if (+s.a === 0) k.text("every point of the line at once", 450, Y + 52, { align: "center", bold: true, size: 17 });
      else {      // where the crests cross the line: n . (p - c) = d gives x
        const xs = []; for (let i = -40; i <= 40; i++) { const x = 450 + (i * step + ph - 70 * n[1]) / n[0]; if (x > 30 && x < 870) xs.push(x); }
        for (const x of xs) k.dot(x, Y, 6, k.ink);
        const gap = step / n[0];
        const fit = xs.filter((x) => x + gap < 870);      // a bracket only when both its ends are on the line
        if (fit.length) { const x0 = fit.reduce((a, x) => (Math.abs(x - 450 + gap / 2) < Math.abs(a - 450 + gap / 2) ? x : a)), y = Y + 34; k.line([[x0, y], [x0 + gap, y]], k.ink, 2); for (const x of [x0, x0 + gap]) k.line([[x, y - 7], [x, y + 7]], k.ink, 2);
          }
        k.text("crest to crest along the line: " + along(+s.a, l).toFixed(0) + " cm" + (gap < 840 ? "" : ", wider than the picture"), 450, Y + 62, { align: "center", size: 16 }); }
      k.foot("wavelength " + l + " cm", +s.a === 0 ? "along the line: no crests to count" : "along the line: " + along(+s.a, l).toFixed(1) + " cm");
    } });
})();
