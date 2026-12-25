(function () {
  "use strict";
  const sell = (B, C) => (l) => { const q = (l / 1000) ** 2; return Math.sqrt(1 + B.reduce((s, b, i) => s + b * q / (q - C[i]), 0)); };
  const M = [["Acrylic", (l) => 1.47875 + 4502 / (l * l)], ["Water", (l) => 1.3199 + 6878 / l ** 2 - 1.132e9 / l ** 4 + 1.11e14 / l ** 6],
    ["Common glass (BK7)", sell([1.03961212, 0.231792344, 1.01046945], [0.00600069867, 0.0200179144, 103.560653])], ["Dense glass (SF10)", sell([1.62153902, 0.256287842, 1.64447552], [0.0122241457, 0.0595736775, 147.468793])]];
  const white = Array.from({ length: 61 }, (_, i) => 400 + 5 * i), lamp = [404.7, 435.8, 546.1, 577, 579.1], D = Math.PI / 180;
  const colour = Lab.colour;
  function through(i, n) { const r1 = Math.asin(Math.sin(i) / n), q = n * Math.sin(60 * D - r1); return { r1, i2: Math.abs(q) < 1 ? Math.asin(q) : null }; }
  Lab("fig1", { h: 560, label: "Light through a prism",
    say: (s) => { const y = through(s.i * D, M[s.m][1](587.6)); return M[s.m][0] + " prism, " + (s.src ? "mercury lamp" : "white light") + ", coming in at " + s.i.toFixed(1) + " degrees. " + (y.i2 === null ? "Yellow light is trapped inside." : "Yellow light is bent by " + (s.i + y.i2 / D - 60).toFixed(1) + " degrees. Violet is bent more than red." + (s.src ? " The strip shows a few separate lines." : " The strip shows a full rainbow.")); },
    find: [["Find the angle of least bend for acrylic.", (s) => s.m === 0 && Math.abs(s.i - 48.25) <= 1], ["Trap yellow light inside a prism.", (s) => through(s.i * D, M[s.m][1](587.6)).i2 === null]],
   
    controls: [{ name: "m", label: "Prism", options: M.map((q) => q[0]), value: 0 }, { name: "src", label: "Light", options: ["White", "Mercury lamp"], value: 0 }, { name: "i", label: "Angle coming in", min: 30, max: 85, step: 0.5, value: 50, show: (v) => v.toFixed(1) + "°" }],
    draw(k, s) {
      const n = M[s.m][1], T = [400, 40], H = 290, h = H / Math.tan(60 * D), i = s.i * D, P = [400 - h / 2, 40 + H / 2], g = k.g;
      Lab.parts.glass(k, [T, [400 + h, 330], [400 - h, 330]]);
      const a = -30 * D + i, mid = through(i, n(550)), D0 = mid.i2 === null ? null : i + mid.i2 - 60 * D, mm = (d) => 1000 * Math.tan(d - D0), seen = s.src ? lamp : white;
      /* where one colour leaves the second face, and a point far along its way out; nothing if it cannot get out */
      const way = (l, even) => { const { r1, i2 } = through(i, n(l)); if (i2 === null && !even) return null;
        const b = -30 * D + r1, ux = Math.cos(b), uy = -Math.sin(b), q = (Math.sqrt(3) * (P[0] - T[0]) - (P[1] - T[1])) / (uy - Math.sqrt(3) * ux), Q = [P[0] + q * ux, P[1] + q * uy], e = 30 * D - i2; return [Q, [Q[0] + 700 * Math.cos(e), Q[1] - 700 * Math.sin(e)]]; };
      const lost = seen.filter((l) => !way(l)).length, inside = (way(550) || seen.map((l) => way(l)).find(Boolean) || way(550, true))[0];
      /* light that is still all together: white, with a thin grey edge so that it shows on a light page too */
      const together = (from, to) => { for (const [c, w] of [["#8a8fa8", 8], [s.src ? "#e6efff" : "#ffffff", 5]]) { g.beginPath(); g.moveTo(...from); g.lineTo(...to); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } };
      g.save(); g.beginPath(); g.rect(0, 0, 900, 385); g.clip();      // a steep ray must not run over the screen below
      together([P[0] - 420 * Math.cos(a), P[1] + 420 * Math.sin(a)], P); together(P, inside);
      if (s.src) for (const l of lamp) { const w = way(l); if (w) k.line([P, ...w], colour(l), 2.5); }
      else for (let l = 400; l < 700; l += 2.5) { const u = way(l), v = way(Math.min(700, l + 4)); if (u && v) k.area([u[0], u[1], v[1], v[0]], colour(l)); }
      g.restore();
      k.box(40, 420, 820, 50, "#000");
      const at = (l) => { const { i2 } = through(i, n(l)); return i2 === null ? null : 330 + 4.5 * mm(i + i2 - 60 * D); };
      g.save(); g.beginPath(); g.rect(40, 420, 820, 50); g.clip();
      if (D0 !== null) for (let q = 0; q < (s.src ? lamp.length : 300); q++) { const l = s.src ? lamp[q] : 400 + q, x = at(l), y = s.src ? x + 3 : at(l + 1); if (x === null || y === null) continue; g.fillStyle = colour(l); g.fillRect(Math.min(x, y) - 0.5, 420, Math.abs(y - x) + 1, 50); }
      g.restore();
      k.line([[770, 484], [860, 484]], k.ink, 2); k.text("20 mm", 815, 508, { align: "center", size: 17 }); k.text("on a screen 1 m away", 40, 500, { c: k.soft, size: 17 });
      const nd = n(587.6), least = 2 * Math.asin(nd / 2) / D - 60, yellow = through(i, nd);
      k.box(0, 518, 900, 42, k.wash); k.text(yellow.i2 === null ? "Yellow light cannot get out of the second face" : "Yellow light is bent by " + (s.i + yellow.i2 / D - 60).toFixed(1) + "°. The least possible is " + least.toFixed(1) + "°.", 40, 545, { bold: true }); if (lost && D0 !== null) k.text("Some colours are trapped inside.", 860, 30, { align: "right", c: k.soft });
    } });

  const S = 1.263, L0 = 100, idx = (l) => Math.sqrt(1 + S * l * l / (l * l - L0 * L0));
  Lab("fig2", { split: 406, h: 460, animate: true, label: "An electron on a spring and the index it gives",
    say: (s) => "Light of " + s.l + " nanometres pushes the charge. The index is " + idx(s.l).toFixed(3) + ". It rises as the wavelength comes down towards the charge's own rhythm at 100 nanometres.",
    find: [["Push close enough to the charge's own rhythm to get an index above 2.", (s) => idx(s.l) > 2]],
   
    controls: [{ name: "l", label: "Wavelength", min: 125, max: 700, step: 5, value: 600, show: (v) => v + " nm" }],
    draw(k, s, t) {
      const amp = 34 / (1 - (L0 / s.l) ** 2), c = Math.cos(t * 1300 / s.l), y = 200, x = 200 + amp * c, pts = [[20, y]];
      for (let i = 0; i <= 24; i++) pts.push([40 + (x - 60) * i / 24, y + (i % 2 ? 14 : -14) * (i > 0 && i < 24)]);
      k.box(8, 130, 12, 140, k.soft); k.line([...pts, [x, y]], k.soft, 3); k.dot(x, y, 16, k.violet); k.text("electron", 200, 270, { align: "center" });
      if (Math.abs(c) > 0.12) k.arrow(200 - 45 * c, 90, 200 + 45 * c, 90, k.red, 5); k.text("push of the light", 200, 60, { align: "center" });
      const p = k.plot({ x: 450, y: 50, w: 420, h: 290, xr: [125, 700], yr: [1.4, 2.3], xl: "wavelength (nm)", yl: "index", xt: [200, 400, 700], yt: [1.4, 1.6, 1.8, 2, 2.2] });
      for (let l = 400; l < 700; l += 5) k.box(p.X(l), 336, p.X(l + 5) - p.X(l) + 0.5, 8, colour(l)); p.curve(idx); k.dot(p.X(s.l), p.Y(idx(s.l)), 8, k.violet); k.box(0, 412, 900, 48, k.wash); k.text("index of the glass: " + idx(s.l).toFixed(3), 24, 443, { bold: true });
    } });
})();
