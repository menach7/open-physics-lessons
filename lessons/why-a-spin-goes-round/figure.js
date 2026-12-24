(function () {
  "use strict";
  const slow = 1.4, w1 = 0.45;                                       // screen rates: rad/s for each tesla; the turning push
  /* The two particles. GHz: turns a second for each tesla, in thousand millions (NIST, the gyromagnetic ratio over 2 pi).
     sense: seen from above, 1 counter-clockwise, -1 clockwise. A moment m = gamma S goes round with w = -gamma B: gamma is
     negative for the electron and positive for the proton. */
  const kinds = [{ name: "electron", GHz: 28.025, sense: 1 }, { name: "proton", GHz: 0.042577, sense: -1 }];
  const turns = (s) => (s.p ? (1000 * kinds[1].GHz * s.B).toFixed(1) + " million" : (kinds[0].GHz * s.B).toFixed(1) + " billion");
  const way = (s) => (kinds[s.p].sense > 0 ? "counter-clockwise" : "clockwise") + " seen from above";
  function spin(v, w, dt) {                                          // turn v about the vector w for a time dt
    const W = Math.hypot(...w); if (!W) return v;
    const u = w.map((q) => q / W), c = Math.cos(W * dt), s = Math.sin(W * dt), d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    return v.map((q, i) => q * c + x[i] * s + u[i] * d * (1 - c));
  }
  const view = ([x, y, z], cx, cy, R) => [cx + R * x, cy - R * (z * 0.94 + y * 0.34)];

  /* Figure 1: the sample between the poles of a magnet (left), and the average spin of one of its particles, enlarged (right).
     SX, SY: the middle of the sample. */
  const SX = 230, SY = 236;
  const oval = (x, rx, ry, a0, a1) => Array.from({ length: 25 }, (_, i) => { const a = a0 + (a1 - a0) * i / 24; return [x + rx * Math.cos(a), SY + ry * Math.sin(a)]; });

  function magnet(k, s) {
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.ink, size: 18, align: "center", ...o }), copper = Lab.parts.copper.c;
    // the iron, with the poles above and below the sample: the field points from N to S, so up
    k.box(30, 50, 45, 396, k.soft); k.box(30, 50, 280, 52, k.soft); k.box(30, 394, 280, 52, k.soft);
    for (const [y, pole] of [[102, "S"], [352, "N"]]) { k.box(150, y, 160, 42, k.ink, 1); name(pole, SX, y + 29, { c: k.paper, bold: true, size: 22 }); }
    k.arrow(162, 346, 162, 150, k.soft, 3); k.line([[298, 346], [298, 260]], k.soft, 3); k.arrow(298, 214, 298, 150, k.soft, 3);      // the field, where it is: between the pole faces
    name("field", 129, 242, { c: k.soft });
    name("magnet", 40, 476, { align: "left" });
    if (s.p) name("(an MRI scanner has a far larger one)", 118, 476, { align: "left", c: k.soft, size: 17 });
    // the coil, behind the sample
    const turnsAt = s.p ? [196, 210, 224, 238, 252, 266] : [SX], wide = s.p ? 4 : 13, half = (x, front) => k.line(oval(x, s.p ? 8 : 16, 40, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : 1.5 * Math.PI), copper, wide);
    if (s.on) { k.g.globalAlpha = 0.45; for (const x of turnsAt) half(x, false); k.g.globalAlpha = 1; }
    // the sample: the particles in it are the dots, and one of them is ringed
    const dots = [[-34, -7], [-16, 9], [-6, -10], [16, -5], [30, 8], [40, -9], [-40, 10], [12, 11]];
    if (s.p) { const tube = [...oval(SX - 40, 14, 19, Math.PI / 2, 1.5 * Math.PI), ...oval(SX + 40, 14, 19, -Math.PI / 2, Math.PI / 2)]; k.area(tube, k.cyan, 0.25); k.line([...tube, tube[0]], k.ink, 2); }
    else { const gem = [[SX - 52, SY], [SX - 32, SY - 22], [SX + 32, SY - 22], [SX + 52, SY], [SX + 32, SY + 22], [SX - 32, SY + 22]]; k.area(gem, k.violet, 0.2); k.line([...gem, gem[0]], k.ink, 2); }
    for (const [x, y] of dots) k.dot(SX + x, SY + y, 3.5, k.ink);
    k.dot(SX, SY, 6, k.violet);
    if (s.on) {
      for (const x of turnsAt) half(x, true);
      k.dot(SX, SY, 6, k.violet);                                            // the particle we follow, not hidden by the coil
      // the wave from its source to the coil
      k.line(Array.from({ length: 67 }, (_, i) => { const x = 280 + i; return [x, SY + 11 * Math.sin((x - 280) / 6 + 3 * Math.abs(s.ph))]; }), k.red, 2.5);
      k.box(346, SY - 30, 108, 60, k.wash); k.line([[346, SY - 30], [454, SY - 30], [454, SY + 30], [346, SY + 30], [346, SY - 30]], k.ink, 2);
      name(s.p ? "radio" : "micro-", 400, SY - 5); name("waves", 400, SY + 18);
      name(s.p ? "coil" : "one-turn coil", SX, SY - 62);
    }
    (s.p ? ["water in", "a tube"] : ["crystal with", "unpaired", "electrons"]).forEach((str, i) => name(str, SX, (s.p ? 304 : 298) + 18 * i));
  }

  Lab("fig1", { h: 540, animate: true, warm: 2.5, label: "A spin goes round a magnetic field: the sample between the poles of a magnet, and the average spin of one particle enlarged",
    say: (s) => (s.p ? "Proton" : "Electron") + (s.on ? " in a steady field of " + s.B.toFixed(1) + " tesla with a turning push, " + (s.off ? s.off + " percent out of step." : "in step.") : " in a steady field of " + s.B.toFixed(1) + " tesla.") + " The spin goes round " + turns(s) + " times a second, " + way(s) + ". It is tilted by " + Math.round(Math.acos(Math.max(-1, Math.min(1, s.v[2]))) * 180 / Math.PI) + " degrees, and the chance of the answer down is " + Math.round(50 * (1 - s.v[2])) + " percent.",
    find: [["Make it go round more than 75 billion times a second.", (s) => !s.p && kinds[0].GHz * s.B > 75], ["Turn the spin all the way over.", (s) => s.on && s.v[2] < -0.98]],
    controls: [{ name: "p", label: "Particle", options: ["Electron", "Proton"], value: 0 },
      { name: "on", options: ["Steady field", "With a turning push"], value: 0 },
      { name: "B", label: "Field", min: 0.5, max: 3, step: 0.1, value: 1.5, show: (v) => v.toFixed(1) + " T" },
      { name: "tilt", label: "Tilt", min: 5, max: 175, step: 5, value: 50, show: (v) => v + "°", when: (s) => !s.on },
      { name: "off", label: "Out of step by", min: 0, max: 30, step: 1, value: 0, show: (v) => v + "%", when: (s) => s.on }],
    init(s) { const a = s.on ? 0 : s.tilt * Math.PI / 180; s.v = [Math.sin(a), 0, Math.cos(a)]; s.path = []; s.ph = 0; },
    change(s) { this.init(s); },
    step(s, dt) {
      const w0 = kinds[s.p].sense * slow * s.B, w = w0 * (1 + s.off / 100);
      for (let i = 0; i < 6; i++) { s.v = spin(s.v, s.on ? [kinds[s.p].sense * w1 * Math.cos(s.ph), kinds[s.p].sense * w1 * Math.sin(s.ph), w0] : [0, 0, w0], dt / 6); s.ph += w * dt / 6; }
      s.path.push(s.v); if (s.path.length > 700) s.path.shift();
    },
    draw(k, s) {
      const cx = 670, cy = 220, R = 126, big = 168, P = (v) => view(v, cx, cy, R);
      magnet(k, s);
      // two lines from the ringed particle to the circle
      const dx = cx - SX, dy = cy - SY, d = Math.hypot(dx, dy), mid = Math.atan2(dy, dx), r1 = 12, open = Math.acos((r1 - big) / d);
      for (const q of [-1, 1]) { const a = mid + q * open; k.line([[SX + r1 * Math.cos(a), SY + r1 * Math.sin(a)], [cx + big * Math.cos(a), cy + big * Math.sin(a)]], k.soft, 1.2); }
      k.ring(SX, SY, r1, k.ink, 1.5);
      k.text("the average spin, enlarged", cx, 34, { bold: true, size: 19, align: "center" });
      k.dot(cx, cy, big, k.wash); k.ring(cx, cy, big, k.ink, 2.5);
      k.ring(cx, cy, R, k.line_, 2); k.line(Array.from({ length: 81 }, (_, i) => P([Math.cos(i * Math.PI / 40), Math.sin(i * Math.PI / 40), 0])), k.line_, 2);
      k.arrow(cx, cy + 150, cx, cy - 150, k.soft, 3); k.text("field", cx + 12, cy - 136, { c: k.soft, size: 18 });
      k.line(s.path.map(P), k.cyan, 2);
      if (s.on) { const a = P([0.45 * Math.cos(s.ph), 0.45 * Math.sin(s.ph), 0]); k.arrow(cx, cy, a[0], a[1], k.red, 4); k.text("the turning", 892, 66, { size: 17, align: "right" }); k.text("push", 892, 88, { size: 17, align: "right" }); k.dot(778, 61, 7, k.red); }
      const tip = P(s.v); k.arrow(cx, cy, tip[0], tip[1], k.violet, 7);
      const down = (1 - s.v[2]) / 2;
      k.text("chance of each answer", cx + 10, 414, { c: k.soft, align: "center", size: 18 });
      [["up", 1 - down, k.violet], ["down", down, k.cyan]].forEach(([n, p, c], i) => { k.text(n, 588, 444 + 32 * i, { align: "right", size: 19 }); k.box(600, 428 + 32 * i, 190, 20, k.wash); k.box(600, 428 + 32 * i, 190 * p, 20, c); k.text((100 * p).toFixed(0) + "%", 800, 444 + 32 * i, { size: 19 }); });
      k.box(0, 492, 900, 48, k.wash); k.text("goes round " + turns(s) + " times a second, " + way(s), 450, 523, { align: "center", bold: true });
    } });

  Lab("fig2", { h: 400, label: "Chance of turning over against the rhythm of the push",
    say: (s) => "A push " + s.len.toFixed(1) + " times as long and as much weaker. The chance of turning over is 100 percent in step and falls to zero either side. The middle peak is " + (s.len > 1 ? s.len.toFixed(1) + " times narrower than at the start." : "at its widest."),
    find: [["Make the middle peak three times narrower.", (s) => s.len >= 3]],
   
    controls: [{ name: "len", label: "Length of the push", min: 1, max: 8, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " ×" }],
    draw(k, s) {
      const T = Math.PI * s.len, w = 1 / s.len, p = k.plot({ x: 60, y: 50, w: 800, h: 270, xr: [-5, 5], yr: [0, 1.02], xl: "push too slow  |  in step  |  push too fast", yl: "chance of turning over", yt: [0, 0.5, 1] });
      p.curve((d) => { const O = Math.hypot(w, d); return (w / O * Math.sin(O * T / 2)) ** 2; }, k.violet, 3, [], 900);
      k.line([[p.X(0), 50], [p.X(0), 320]], k.soft, 1.5, [4, 5]);
      k.text("strength of the push: " + (1 / s.len).toFixed(2) + " ×", 860, 80, { align: "right" }); k.text("(just enough to turn it once)", 860, 106, { align: "right", c: k.soft, size: 18 });
    } });
})();
