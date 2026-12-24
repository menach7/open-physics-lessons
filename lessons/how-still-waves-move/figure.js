(function () {
  "use strict";
  const E1 = 0.376030, psi = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x), W = 2 * Math.PI / 4 / 3;     // W: screen rate of step 1, so that 1 and 2 beat in 4 s
  const share = (s) => (s.a === s.b ? 0 : s.p / 100), step = (s) => [s.a + 1, s.b + 1], lean = (s) => { const [a, b] = step(s); return a !== b && (a + b) % 2 ? -8 * a * b / (Math.PI * (a * a - b * b)) ** 2 : 0; };
  const period = (s) => { const [a, b] = step(s); return 4.135668 / (E1 * Math.abs(a * a - b * b)); };            // of the pattern, in fs
  const swing = (s) => 2 * Math.sqrt(share(s) * (1 - share(s))) * lean(s);
  Lab("fig1", { h: 550, animate: true, warm: 0.3, turn: true, label: "An electron in a box with one or two energies",
    say: (s) => { const same = s.a === s.b || !share(s) || share(s) === 1; return same ? "One energy only. The chance stands still." : "Step " + step(s).join(" mixed with step ") + ". The pattern repeats every " + period(s).toFixed(2) + " femtoseconds. The average place " + (lean(s) ? "swings by " + Math.abs(swing(s)).toFixed(2) + " nanometres to each side." : "stays in the middle."); },
    find: [["Find two different steps that move without swinging.", (s) => (s.a - s.b) % 2 === 0 && s.a !== s.b && s.p > 0 && s.p < 100], ["Make the pattern repeat in less than a femtosecond.", (s) => s.p > 0 && s.p < 100 && s.a !== s.b && period(s) < 1]],
    controls: [{ name: "v", options: ["The chance", "The wave itself"], value: 0 }, { name: "a", label: "First step", options: ["1", "2", "3", "4"], value: 0 }, { name: "b", label: "Second step", options: ["1", "2", "3", "4"], value: 1 }, { name: "p", label: "Share of the second", min: 0, max: 100, step: 1, value: 50, show: (v) => v + "%" }],
    draw(k, s, t) {
      const A = Math.sqrt(1 - share(s)), B = Math.sqrt(share(s)), [a, b] = step(s), w = W * (b * b - a * a), C = Math.cos(w * t), X = (x) => 150 + 600 * x, y = 270;
      if (s.v) {                                                     // height: real part, sideways: imaginary part
        const cam = k.camera(455, 244, 205, 0.42 + 0.35 * (s.yaw - 0.6), 0.1 + 0.8 * s.pitch, 12), P = Array.from({ length: 161 }, (_, i) => { const x = i / 160, u = 0.42 * A * psi(a, x), v = 0.42 * B * psi(b, x), p = W * a * a * t, q = W * b * b * t; return [2 * x - 1, -(u * Math.sin(p) + v * Math.sin(q)), u * Math.cos(p) + v * Math.cos(q)]; });
        for (const e of [-1, 1]) { const r = [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]].map(([y, z]) => cam(e, y, z)); k.area(r, k.ink, 0.07); k.line([...r, r[0]], k.soft, 1.5); }
        k.line([cam(-1, 0, 0), cam(1, 0, 0)], k.soft, 2); P.forEach((p, i) => { if (i % 4 === 0) { k.g.globalAlpha = 0.45; k.line([cam(p[0], 0, 0), cam(...p)], k.cyan, 1.5); k.g.globalAlpha = 1; } }); k.line(P.map((p) => cam(...p)), k.violet, 4.5);
        k.arrow(...cam(-1, 0, 0).slice(0, 2), ...cam(-1, 0, 0.75).slice(0, 2), k.ink, 2); k.arrow(...cam(-1, 0, 0).slice(0, 2), ...cam(-1, -0.75, 0).slice(0, 2), k.ink, 2); const r = cam(-1, 0, 0.88), q = cam(-1, -0.98, 0); k.text("real part", r[0], r[1] - 6, { align: "center", size: 18 }); k.text("imaginary part", q[0] + 30, Math.min(q[1] + 26, 484), { align: "center", size: 18 });
        k.box(0, 502, 900, 48, k.wash); k.text(s.a === s.b || !share(s) || share(s) === 1 ? "One energy: the whole shape turns, and keeps its size" : "Two energies: the parts turn at different rates, so the size changes", 24, 533, { bold: true }); return;
      }
      const pts = Array.from({ length: 401 }, (_, i) => { const x = i / 400, u = A * psi(a, x), v = B * psi(b, x); return [X(x), y - 52 * (u * u + v * v + 2 * u * v * C)]; });
      k.area([[X(0), y], ...pts, [X(1), y]], k.violet, 0.35); k.line(pts, k.violet, 3); k.line([[X(0), 48], [X(0), y], [X(1), y], [X(1), 48]], k.ink, 5);
      // a molecule about as long as this box: 1 nm, 7 bonds of about 0.14 nm
      k.text("chain", 118, 18, { align: "right", size: 18, c: k.soft }); k.text("molecule", 118, 40, { align: "right", size: 18, c: k.soft }); Lab.parts.chain(k, X(0), X(1), 22, 7);
      const at = (time) => X(0.5 + swing(s) * Math.cos(w * time)); k.dot(at(t), y, 10, k.red);
      k.line(Array.from({ length: 200 }, (_, i) => [at(t - i / 200 * 8), y + 14 + i]), k.red, 2.5); k.text("now", 100, y + 22, { c: k.soft, size: 18, align: "right" }); k.text("earlier", 100, y + 212, { c: k.soft, size: 18, align: "right" }); k.arrow(82, y + 185, 82, y + 40, k.line_, 3);
      for (const [n, p, x] of [[a, 1 - share(s), 800], [b, share(s), 850]]) { if (!p && s.a === s.b) continue; const u = W * n * n * t; k.ring(x, 60 + (x - 800) * 1.4, 26, k.soft, 2); k.arrow(x, 60 + (x - 800) * 1.4, x + 24 * Math.sin(u), 60 + (x - 800) * 1.4 - 24 * Math.cos(u), k.cyan, 4); }
      k.text("the two", 846, 190, { c: k.soft, size: 17, align: "center" }); k.text("clocks", 846, 212, { c: k.soft, size: 17, align: "center" });
      const still = s.a === s.b || !share(s) || share(s) === 1; k.box(0, 502, 900, 48, k.wash); k.text(still ? "One energy: it stands still" : "Repeats every " + period(s).toFixed(2) + " fs", 24, 533, { bold: true });
    } });

  /* ammonia: one energy, and the nitrogen is on both sides of the hydrogens at once, still; both, and it swings, 24 billion times a second */
  Lab("fig3", { h: 372, animate: true, label: "An ammonia molecule: three hydrogen atoms, and the nitrogen above or below them",
    say: (s) => (s.e ? "Both energies: the chance of finding the nitrogen swings from one side to the other and back." : "One energy: the nitrogen is on both sides at once, half and half, and nothing changes."),
    controls: [{ name: "e", options: ["One energy", "Both energies"], value: 1 }],
    draw(k, s, t) {
      const p = s.e ? (1 + Math.cos(Math.PI * t)) / 2 : 0.5, H = [[302, 146], [598, 146], [450, 200]], N = [[450, 56, p], [450, 268, 1 - p]];
      k.line([H[0], H[1], H[2], H[0]], k.line_, 2, [6, 6]);
      for (const [x, y, q] of N) { k.g.globalAlpha = 0.12 + 0.88 * q; for (const h of H) k.line([[x, y], h], k.soft, 3); k.g.globalAlpha = 1; }
      for (const [x, y] of H) { k.dot(x, y, 21, k.soft); k.text("H", x, y + 7, { align: "center", bold: true, size: 20, c: k.paper }); }
      for (const [x, y, q] of N) { k.dot(x, y, 34, k.paper); k.dot(x, y, 34, k.violet, 0.1 + 0.9 * q); if (q > 0.3) k.text("N", x, y + 8, { align: "center", bold: true, size: 22, c: k.paper }); }
      k.text("above: " + Math.round(100 * p) + "%", 660, 62, { size: 20 }); k.text("below: " + (100 - Math.round(100 * p)) + "%", 660, 274, { size: 20 });
      k.box(0, 324, 900, 48, k.wash); k.text(s.e ? "Both energies: it swings" : "One energy: both sides at once, and still", 24, 355, { bold: true, size: 20 });
    } });

  const n0 = 15, w1 = 2 * Math.PI / 4 / (2 * n0), M = 300;
  Lab("fig2", { h: 326, foot: true, animate: true, label: "A lump made of many steps bouncing in a box",
    say: (s) => (s.n < 0.4 ? "Hardly more than one step is in the mix. " : "About " + Math.round(4 * s.n) + " steps are mixed. ") + (s.n < 0.6 ? "The electron is a blur over the whole box." : "A lump about " + (100 / (2 * Math.PI * s.n) * 2).toFixed(0) + " percent of the box wide runs to and fro, spreads, and much later comes together again."),
    find: [["Make a lump you can follow with your eyes.", (s) => s.n >= 2], ["Let it blur, and wait a minute for a lump to come back.", (s) => s.n >= 1.5 && s.time > 58]],
    controls: [{ name: "n", label: "Spread of steps", min: 0, max: 4, step: 0.1, value: 0, show: (v) => "± " + v.toFixed(1) }],
    init(s) { s.time = 0; }, step(s, dt) { s.time += dt; }, change(s) { s.time = 0; const c = []; let sum = 0; for (let n = 1; n <= 32; n++) { const g = s.n < 0.05 ? +(n === n0) : Math.exp(-(((n - n0) / 2 / s.n) ** 2)); c.push(g); sum += g * g; } s.c = c.map((g) => g / Math.sqrt(sum)); },
    draw(k, s) {
      const X = (x) => 60 + 780 * x, y = 300, P = []; let top = 0;
      for (let i = 0; i <= M; i++) { const x = i / M; let re = 0, im = 0; s.c.forEach((g, j) => { if (g < 1e-3) return; const n = j + 1, a = -w1 * n * n * s.time - n * Math.PI * 0.2, q = g * psi(n, x); re += q * Math.cos(a); im += q * Math.sin(a); }); P.push(re * re + im * im); }
      top = 4.4 * Math.max(0.6, s.n) + 0.6; const pts = P.map((p, i) => [X(i / M), y - 240 * Math.min(1.05, p / top)]);
      k.area([[X(0), y], ...pts, [X(1), y]], k.violet, 0.4); k.line(pts, k.violet, 2.5); k.line([[X(0), 40], [X(0), y], [X(1), y], [X(1), 40]], k.ink, 5);
      k.foot("trips there and back: " + (s.time / 4).toFixed(1), ["the whole pattern returns after 30, and a mirror image after 15", k.soft]);
    } });
})();
