(function () {
  "use strict";
  const D = Math.PI / 180, c2 = (a) => Math.cos(a * D) ** 2, out = (s) => (s.k ? c2(s.m) * c2(s.l - s.m) : c2(s.l)) / 2;
  const pc = (v) => (100 * v < 0.05 ? "0" : (100 * v).toFixed(v > 0.9995 ? 0 : 1)) + "%";
  Lab("fig1", { h: 468, animate: true, turn: true, label: "Light passing through two or three filters",
    say: (s) => (s.k ? "Three filters at 0, " + s.m + " and " + s.l + " degrees. " : "Two filters at 0 and " + s.l + " degrees. ") + pc(out(s)) + " of the light comes through.",
    find: [["Turn the last filter so that three filters let the most light through.", (s) => s.k && out(s) > 0.45], ["With the first and last crossed, get as much light through as you can.", (s) => s.k && s.l === 90 && s.m === 45]],
    controls: [{ name: "k", options: ["Two filters", "Three filters"], value: 0 }, { name: "m", label: "Middle filter", min: 0, max: 180, step: 5, value: 20, show: (v) => v + "°", when: (s) => s.k }, { name: "l", label: "Last filter", min: 0, max: 180, step: 5, value: 90, show: (v) => v + "°" }],
    draw(k, s, t) {
      const cam = k.camera(450, 200, 118, 0.5 * (s.yaw - 0.6) - 0.42, 0.16 + 0.6 * (s.pitch - 0.35), 13), R = 0.95, put = (x, a, r) => cam(x, -r * Math.sin(a), r * Math.cos(a));
      const F = s.k ? [[-1.9, 0], [0, s.m], [1.9, s.l]] : [[-1.9, 0], [1.9, s.l]], wander = (u) => 1.6 * Math.sin(0.45 * u) + 1.9 * Math.sin(0.21 * u + 1);     // the direction of ordinary light keeps changing
      const ends = [-3.6, ...F.map((f) => f[0]), 3.6];
      for (let i = 0; i < ends.length - 1; i++) {                       // each stretch of light, then the filter at its end
        const P = [], n = Math.round((ends[i + 1] - ends[i]) * 34);
        for (let j = 0; j <= n; j++) { const x = ends[i] + (ends[i + 1] - ends[i]) * j / n, u = 1.6 * x - 2.2 * t; let a = wander(u), E = 0.85; for (let q = 0; q < i; q++) { E *= Math.cos(a - F[q][1] * D); a = F[q][1] * D; } P.push([x, a, E * Math.sin(5.2 * u)]); }
        k.line([cam(ends[i], 0, 0), cam(ends[i + 1], 0, 0)], k.line_, 2); P.forEach(([x, a, r], j) => { if (j % 2 === 0 && Math.abs(r) > 0.02) { k.g.globalAlpha = 0.4; k.line([cam(x, 0, 0), put(x, a, r)], k.gold, 1.6); k.g.globalAlpha = 1; } }); k.line(P.map((p) => put(...p)), k.gold, 3.5);
        if (i < F.length) { const [x, a] = F[i], ring = Array.from({ length: 49 }, (_, q) => put(x, q * Math.PI / 24, R)); k.area(ring, k.violet, 0.2); for (let q = -4; q <= 4; q++) { const e = q * 0.21, h = Math.sqrt(R * R - e * e), c = Math.cos(a * D), d = Math.sin(a * D); k.g.globalAlpha = 0.7; k.line([cam(x, -(d * h + c * e), c * h - d * e), cam(x, -(-d * h + c * e), -c * h - d * e)], k.violet, 2); k.g.globalAlpha = 1; } k.line(ring, k.ink, 2.5);
          const top = cam(x, 0, 1.2); k.text(["first", F.length > 2 && i === 1 ? "middle" : "last"][+(i > 0)] + ", " + a + "°", top[0], top[1], { align: "center", c: k.soft }); }
      }
      let I = 1, was = null; for (let i = 0; i < ends.length - 1; i++) { const p = cam((ends[i] + ends[i + 1]) / 2, 0, -1.3); k.text(pc(I), p[0], p[1] + 12, { align: "center", bold: true }); if (i < F.length) { I *= was === null ? 0.5 : c2(F[i][1] - was); was = F[i][1]; } }
      k.box(0, 424, 900, 44, k.wash); k.text(pc(out(s)) + " comes through", 450, 453, { align: "center", bold: true }); k.text("drag, or use the arrow keys", 884, 453, { c: k.soft, size: 17, align: "right" });
    } });

  const pass = (N) => Math.cos(Math.PI / 2 / N) ** (2 * N);
  Lab("fig2", { h: 462, label: "Turning light by a right angle in many steps",
    say: (s) => s.N + (s.N === 1 ? " filter, turned by 90 degrees." : " filters, each turned by " + (90 / s.N).toFixed(1) + " degrees more than the last.") + " " + pc(pass(s.N)) + " of the light comes through.",
    find: [["Turn the light by 90° and keep nine tenths of it.", (s) => pass(s.N) >= 0.9]],
    controls: [{ name: "N", label: "Filters", min: 1, max: 50, step: 1, value: 2 }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 480, h: 290, xr: [0, 50], yr: [0, 1.02], xl: "number of filters", yl: "share of the light that comes through", xt: [0, 10, 20, 30, 40, 50], yt: [0, 0.5, 1] }); for (let n = 1; n <= 50; n++) k.dot(p.X(n), p.Y(pass(n)), n === s.N ? 9 : 3.5, n === s.N ? k.red : k.violet);
      const cx = 725, cy = 215, R = 125; for (let i = 0; i <= s.N; i++) { const a = i * 90 / s.N * D, L = R * Math.cos(Math.PI / 2 / s.N) ** i; k.arrow(cx, cy, cx + L * Math.sin(a), cy - L * Math.cos(a), i === 0 ? k.soft : i === s.N ? k.red : k.violet, i === 0 || i === s.N ? 5 : 2); }
      k.text("in", cx, cy - R - 14, { align: "center", c: k.soft }); k.text("out", cx + 14 + R * Math.sqrt(pass(s.N)), cy + 6, { c: k.red }); k.box(0, 414, 900, 48, k.wash); k.text(pc(pass(s.N)) + " comes through", 24, 445, { bold: true });
    } });
})();
