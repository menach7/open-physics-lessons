(function () {
  "use strict";
  const D = Math.PI / 180, no = 1.6584, ne = 1.4864, idx = (t, a, b) => 1 / Math.sqrt((Math.cos(t) / a) ** 2 + (Math.sin(t) / b) ** 2);
  Lab("fig1", { h: 520, label: "A word seen twice through calcite",
    say: (s) => { const a = Math.sin((s.p - s.c) * D) ** 2; return "The crystal is turned to " + s.c + " degrees. One image stays and the other sits on a circle around it. " + (s.f ? "Through the filter at " + s.p + " degrees, the image that stays has " + Math.round(100 * a) + " percent of its light and the other " + Math.round(100 - 100 * a) + " percent." : "Both are equally bright."); },
    find: [["Make one of the two images vanish.", (s) => s.f && Math.abs(Math.sin(2 * (s.p - s.c) * D)) < 0.01], ["Put the moving image exactly below the other.", (s) => s.c === 270]],
   
    controls: [{ name: "c", label: "Turn the crystal", min: 0, max: 360, step: 5, value: 30, show: (v) => v + "°" }, { name: "f", options: ["No filter", "Filter"], value: 0 }, { name: "p", label: "Turn the filter", min: 0, max: 180, step: 5, value: 0, show: (v) => v + "°", when: (s) => s.f }],
    draw(k, s) {
      const g = k.g, a = s.c * D, d = 62, cx = 420, cy = 236, ex = d * Math.cos(a), ey = -d * Math.sin(a), I = [Math.sin((s.p - s.c) * D) ** 2, Math.cos((s.p - s.c) * D) ** 2], see = s.f ? I : [0.5, 0.5];
      g.save(); g.translate(cx, cy); g.rotate(-a); Lab.parts.glass(k, [[-205, -107], [139, -107], [205, 107], [-139, 107]]); g.restore();
      [[0, 0, 0, s.c + 90], [ex, ey, 1, s.c]].forEach(([x, y, i, sw]) => {
        g.globalAlpha = Math.max(0.02, see[i] * (s.f ? 0.95 : 1.3)); k.dot(cx + x, cy + y, 9, k.ink); k.text("light", cx + x + 16, cy + y + 9, { bold: true, size: 34 });
        const b = sw * D, X = cx + x - 34, Y = cy + y; k.arrow(X, Y, X + 24 * Math.cos(b), Y - 24 * Math.sin(b), i ? k.red : k.violet, 3); k.arrow(X, Y, X - 24 * Math.cos(b), Y + 24 * Math.sin(b), i ? k.red : k.violet, 3); g.globalAlpha = 1;
      });
      if (s.f) { g.save(); g.translate(790, 90); g.rotate(-s.p * D); k.ring(0, 0, 52, k.soft, 2); for (let y = -36; y <= 36; y += 12) k.line([[-Math.sqrt(2500 - y * y), y], [Math.sqrt(2500 - y * y), y]], k.soft, 1.5); g.restore(); k.text("filter", 790, 170, { align: "center", c: k.soft }); }
      k.box(0, 472, 900, 48, k.wash); k.dot(34, 496, 8, k.violet); k.text("stays: " + (100 * (s.f ? I[0] : 1)).toFixed(0) + "%", 52, 503, { bold: true }); k.dot(334, 496, 8, k.red); k.text("walks: " + (100 * (s.f ? I[1] : 1)).toFixed(0) + "%", 352, 503, { bold: true });
    } });

  Lab("fig2", { h: 500, label: "The oval that gives the two indices",
    say: (s) => "Light at " + s.t + " degrees from the axis. One kind has the index " + no.toFixed(3) + ", the other " + idx(s.t * D, no, ne).toFixed(3) + ".",
    find: [["Find the direction in which both kinds go equally fast.", (s) => s.t === 0]],
   
    controls: [{ name: "t", label: "Direction of the light", min: 0, max: 90, step: 1, value: 45, show: (v) => v + "° from the axis" }],
    draw(k, s) {
      const cx = 450, cy = 236, A = 240, B = 144, t = s.t * D, r = idx(t, A, B), e = (q) => [cx + A * Math.cos(q), cy - B * Math.sin(q)];
      const O = Array.from({ length: 121 }, (_, i) => e(i * Math.PI / 60)); k.area(O, k.cyan, 0.12); k.line(O, k.soft, 2.5);
      k.line([[cx, 30], [cx, 440]], k.line_, 2, [7, 6]); k.text("axis", cx + 10, 40, { c: k.soft });
      k.arrow(cx, cy, cx + 228 * Math.sin(t), cy - 228 * Math.cos(t), k.soft, 5);
      k.line([[cx - r * Math.cos(t), cy - r * Math.sin(t)], [cx + r * Math.cos(t), cy + r * Math.sin(t)]], k.red, 7); k.dot(cx, cy, 11, k.red); k.dot(cx, cy, 4, k.paper);
      const n = idx(t, no, ne), w = Math.atan(n * n / 2 * (1 / ne ** 2 - 1 / no ** 2) * Math.sin(2 * t)) / D;
      k.box(0, 452, 900, 48, k.wash); k.text("in the picture: n = " + n.toFixed(3), 24, 483, { bold: true }); k.text("out of it (red dot): n = " + no.toFixed(3), 360, 483); k.text("walks off " + w.toFixed(1) + "°", 876, 483, { align: "right", bold: true });
    } });
})();
