(function () {
  "use strict";
  const need = (s) => (100 - s.R) / 10, seed = 0.0004;                     // lifted atoms needed for growth, and the share of light that starts by itself
  const steady = (p, a) => { const b = p / a - 1 + seed * p, d = b * b + 4 * seed * p; return Math.max(0, (b + Math.sqrt(d)) / 2); };    // photons, for pump p and threshold a
  Lab("fig1", { h: 560, animate: true, warm: 3, label: "A lamp pumps a rod of atoms between two mirrors, and the beam falls on a screen",
    say: (s) => "Pump " + s.p.toFixed(2) + ", right mirror sends back " + s.R + " percent. The threshold is " + need(s).toFixed(2) + ". " + (s.p < need(s) ? "Below it: only a faint glow." : "Above it: a beam comes out, and the number of lifted atoms no longer grows."),
    find: [["Find the smallest pump that gives a beam with a 90% mirror.", (s) => s.R === 90 && s.p >= 1.04 && s.p <= 1.2], ["Get a beam with half that pump.", (s) => s.p <= 0.55 && s.p > need(s) * 1.08]],
    controls: [{ name: "p", label: "Pump", min: 0, max: 3, step: 0.02, value: 0.6, show: (v) => v.toFixed(2) }, { name: "R", label: "Right mirror sends back", min: 75, max: 98, step: 1, value: 90, show: (v) => v + "%" }],
    init(s) { s.n = 0; s.q = 0; s.at = Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]); },
    step(s, dt) { for (let i = 0; i < 30; i++) { const h = dt / 30 * 2; s.n += h * (s.p - s.n - s.n * s.q); s.q += h * 12 * ((s.n / need(s) - 1) * s.q + seed * s.n); s.q = Math.max(0, s.q); } },
    draw(k, s, t) {
      const x0 = 122, x1 = 618, y = 146, a = Math.min(1, Math.sqrt(s.q / 2)), out = Math.min(1, Math.sqrt(s.q * (100 - s.R) / 40)), share = Math.min(1, s.n / 3), on = Math.min(1, s.p / 3);
      const name = (str, x, yy, o) => k.text(str, x, yy, { c: k.soft, size: 18, align: "center", ...o });
      /* the pump: a lamp beside the rod and its supply */
      const tube = (l, t, r, b, c, al) => { const h = (b - t) / 2, side = (cx, from) => Array.from({ length: 13 }, (_, i) => { const u = from + Math.PI * i / 12; return [cx + h * Math.cos(u), t + h + h * Math.sin(u)]; }), e = [...side(r - h, -Math.PI / 2), ...side(l + h, Math.PI / 2)]; if (c) k.area(e, c, al); k.line([...e, e[0]], k.ink, 2); };
      const box = [[10, 14], [156, 14], [156, 66], [10, 66]]; k.area(box, k.paper); k.line([...box, box[0]], k.ink, 2.5); name("power supply", 83, 46, { c: k.ink });
      k.line([[156, 30], [222, 30]], k.ink, 2); k.line([[156, 50], [222, 50]], k.ink, 2);
      if (s.p > 0) { k.g.save(); k.g.shadowColor = "#ffe27a"; k.g.shadowBlur = 6 + 24 * on; tube(222, 24, 520, 56, "#fffef8", 0.75 + 0.25 * on); k.g.restore(); } else tube(222, 24, 520, 56); name("lamp", 556, 46, { c: k.ink });
      for (const x of [250, 330, 410, 490]) if (s.p > 0) { const head = [[x - 8, 80], [x + 8, 80], [x, 93]]; k.g.globalAlpha = 0.35 + 0.65 * on; k.line([[x, 62], [x, 82]], k.ink, 7); k.line([[x, 62], [x, 82]], "#ffffff", 4); k.area(head, "#ffffff"); k.line([...head, head[0]], k.ink, 1.5); k.g.globalAlpha = 1; }
      /* the glow: lifted atoms give light in every direction, as much as there are of them */
      k.g.globalAlpha = Math.min(1, 1.2 * share); for (const x of [190, 280, 370, 460, 550]) for (const [dy, up] of [[96, -1], [196, 1]]) for (const q of [-1, 1]) k.line([[x + 6 * q, dy + 3 * up], [x + 22 * q, dy + 17 * up]], k.red, 1.5, [3, 3]); k.g.globalAlpha = 1;
      /* the rod of atoms between its two mirrors */
      tube(150, 96, 590, 196, k.cyan, 0.14);
      s.at.forEach(([u, v, w]) => k.dot(182 + u * 376, 107 + v * 78, 5.5, w < share ? k.violet : k.line_));
      for (let j = -1; j <= 1; j++) if (a > 0.05) { k.g.globalAlpha = Math.min(1, 1.3 * a); k.line(Array.from({ length: 301 }, (_, i) => [x0 + i * (x1 - x0) / 300, y + 24 * j + 8 * Math.sin(i * 0.42) * Math.cos(7 * t)]), k.red, 1 + 3 * a); k.g.globalAlpha = 1; }
      k.box(108, 80, 14, 132, k.ink); k.box(618, 80, 14, 132, k.ink, 0.35 + 0.6 * (s.R - 75) / 23);
      name("mirror: all back", 115, 236); name("mirror: lets a little out", 625, 236); name("rod of atoms", 370, 236);
      /* what comes out, and where it lands */
      for (let j = -1; j <= 1; j++) if (out > 0.05) { k.g.globalAlpha = Math.min(1, 1.3 * out); k.line(Array.from({ length: 101 }, (_, i) => [634 + i * 2.28, y + 14 * j + 6 * Math.sin(i * 0.5 - 7 * t)]), k.red, 1 + 3 * out); k.g.globalAlpha = 1; }
      const card = [[842, 90], [886, 74], [886, 204], [842, 220]]; k.area(card, k.paper); k.line([...card, card[0]], k.ink, 2);
      if (out > 0.05) { const spot = (r) => Array.from({ length: 33 }, (_, i) => [864 + 9 * r * Math.cos(i * Math.PI / 16), y + 22 * r * Math.sin(i * Math.PI / 16)]); k.area(spot(0.4 + 0.6 * out), k.red, Math.min(1, 0.3 + out)); }
      name("screen", 862, 244);
      k.dot(300, 270, 6, k.violet); k.text("lifted atom", 314, 276, { c: k.soft, size: 18 }); k.dot(460, 270, 6, k.line_); k.text("low atom", 474, 276, { c: k.soft, size: 18 });
      const T = need(s), p = k.plot({ x: 60, y: 300, w: 470, h: 190, xr: [0, 3], yr: [0, 3], xl: "pump", yl: "light coming out", xt: [0, 1, 2, 3] }), f = (v) => steady(v, T) * T;
      p.curve(f, k.violet); k.dot(p.X(s.p), p.Y(Math.min(3, f(s.p))), 8, k.red); if (T <= 3) { k.line([[p.X(T), 300], [p.X(T), 490]], k.soft, 1.5, [6, 6]); k.text("threshold " + T.toFixed(2), p.X(T) + (T > 1.8 ? -8 : 8), 316, { size: 18, align: T > 1.8 ? "right" : "left" }); }
      k.text("lifted atoms", 600, 330, { c: k.soft }); k.box(600, 344, 260, 26, k.wash); k.box(600, 344, 260 * Math.min(1, s.n / 3), 26, k.violet); k.line([[600 + 260 * T / 3, 338], [600 + 260 * T / 3, 376]], k.ink, 3);
      k.text("the mark: enough", 600, 402, { c: k.soft, size: 18 }); k.text("to beat the losses", 600, 426, { c: k.soft, size: 18 }); k.text(s.p < T ? "Only a faint glow" : "A laser beam", 600, 460, { bold: true, size: 24 });
    } });

  const G = 3, grow = (f, z) => Math.exp(G * (2 * f - 1) * z);
  Lab("fig2", { h: 400, label: "Light passing through a row of atoms",
    say: (s) => s.f + " percent of the atoms are high. " + (s.f === 50 ? "The light comes out as strong as it went in." : "The light comes out " + grow(s.f / 100, 1).toFixed(2) + " times as strong as it went in."),
    find: [["Let the light through unchanged.", (s) => s.f === 50], ["Make it ten times stronger.", (s) => Math.abs(grow(s.f / 100, 1) - 10) < 0.8]],
    controls: [{ name: "f", label: "Atoms that are high", min: 0, max: 100, step: 1, value: 10, show: (v) => v + "%" }],
    draw(k, s) {
      const f = s.f / 100, w = (z) => 3 + 9 * Math.sqrt(grow(f, z)), X = (z) => 150 + 600 * z; k.box(150, 60, 600, 180, k.wash);
      for (let i = 0; i < 72; i++) { const c = i % 18, r = Math.floor(i / 18), up = (i * 29) % 72 < 72 * f; k.dot(166 + 33.4 * c, 84 + 44 * r, 7, up ? k.violet : k.line_); }
      const e = (y) => [[20, 150 + y * w(0)], ...Array.from({ length: 61 }, (_, i) => [X(i / 60), 150 + y * w(i / 60)]), [880, 150 + y * w(1)]]; k.area([...e(-1), ...e(1).reverse()], k.red, 0.6);
      k.text("light in: 1", 20, 280, { size: 20 }); k.text("light out: " + (grow(f, 1) < 0.1 ? grow(f, 1).toFixed(2) : grow(f, 1).toFixed(1)), 880, 280, { bold: true, size: 24, align: "right" });
      k.box(150, 320, 600, 18, k.wash); k.box(150, 320, 300, 18, k.cyan, 0.45); k.text("what heat alone can reach", 160, 364, { c: k.soft, size: 18 }); k.text("only a pump gets here", 740, 364, { c: k.soft, size: 18, align: "right" }); k.dot(150 + 6 * s.f, 329, 11, k.violet);
    } });
})();
