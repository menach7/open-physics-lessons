(function () {
  "use strict";
  const D = Math.PI / 180, no = 1.6584, ne = 1.4864, idx = (t, a, b) => 1 / Math.sqrt((Math.cos(t) / a) ** 2 + (Math.sin(t) / b) ** 2);
  /* The same block lying on a printed page, seen at a slant: the print under it is seen twice, the word too, with the same
     shift as from above, turned with the crystal. A sketch of the view, not a traced one. */
  function onPage(k, a, ex, ey, strength, block) {
    const g = k.g, X = 672, Y = 318, m = 0.6, H = 92, on = (u, v, z = 0) => [X + u, Y + 0.52 * v - 0.85 * z];
    const turn = (u, v) => [u * Math.cos(a) + v * Math.sin(a), -u * Math.sin(a) + v * Math.cos(a)];
    const top = block.map(([u, v]) => on(...turn(u * m, v * m), H)), foot = block.map(([u, v]) => on(...turn(u * m + 22, v * m + 10)));
    k.text("on a page, seen at a slant", X, 36, { align: "center", c: k.soft, size: 18 });
    const page = [on(-205, -300), on(205, -300), on(215, 270), on(-215, 270)]; k.area(page, k.wash); k.line([...page, page[0]], k.line_, 1.5);
    /* rows of small print, the same at every frame: words as short strokes */
    const print = (dx, dy, z) => { for (let row = 0; row < 12; row++) { const v = -270 + 47 * row; if (Math.abs(v) < 24) continue; let u = -180; for (let w = 0; u < 160; w++) { const len = 22 + ((row * 5 + w * 7) % 4) * 13; k.line([on(u + dx, v + dy, z), on(Math.min(180, u + len) + dx, v + dy, z)], k.soft, 3.5); u += len + 14; } } };
    const word = (dx, dy, z, q) => { const [x, y] = on(dx - 34, dy, z); g.save(); g.translate(x, y); g.scale(1, 0.72); k.dot(0, 0, 7, k.ink, q); k.text("light", 14, 9, { bold: true, size: 32, c: k.see(k.ink, q) }); g.restore(); };
    g.globalAlpha = 0.55; print(0, 0, 0); g.globalAlpha = 1;
    // the block: its under face on the page, its sides, its top
    for (let i = 0; i < 4; i++) { const side = [top[i], top[(i + 1) % 4], foot[(i + 1) % 4], foot[i]]; k.area(side, k.glass, 0.12); k.line([...side, side[0]], k.glassEdge, 1.2); }
    g.save(); g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip();
    k.area(top, k.wash); k.area(top, k.glass, 0.14);
    for (const [dx, dy, i] of [[0, 0, 0], [ex * m, ey * m, 1]]) { const q = strength(i); g.globalAlpha = 0.4 * q; print(dx, dy, H); g.globalAlpha = 1; word(dx, dy, H, Math.min(1, q)); }      // the print under the block, as it is seen in the top face
    g.restore();
    Lab.parts.glass(k, top);
  }
  Lab("fig1", { split: 455, h: 520, label: "A word seen twice through calcite",
    say: (s) => { const a = Math.sin((s.p - s.c) * D) ** 2; return "The crystal is turned to " + s.c + " degrees. One image stays and the other sits on a circle around it. " + (s.f ? "Through the filter at " + s.p + " degrees, the image that stays has " + Math.round(100 * a) + " percent of its light and the other " + Math.round(100 - 100 * a) + " percent." : "Both are equally bright."); },
    find: [["Make one of the two images vanish.", (s) => s.f && Math.abs(Math.sin(2 * (s.p - s.c) * D)) < 0.01], ["Put the moving image exactly below the other.", (s) => s.c === 270]],
   
    controls: [{ name: "c", label: "Turn the crystal", min: 0, max: 360, step: 5, value: 30, show: (v) => v + "°" }, { name: "f", options: ["No filter", "Filter"], value: 0 }, { name: "p", label: "Turn the filter", min: 0, max: 180, step: 5, value: 0, show: (v) => v + "°", when: (s) => s.f }],
    draw(k, s) {
      const g = k.g, a = s.c * D, d = 62, ex = d * Math.cos(a), ey = -d * Math.sin(a), I = [Math.sin((s.p - s.c) * D) ** 2, Math.cos((s.p - s.c) * D) ** 2], see = s.f ? I : [0.5, 0.5];
      const strength = (i) => Math.max(0.02, see[i] * (s.f ? 0.95 : 1.3)), block = [[-205, -107], [139, -107], [205, 107], [-139, 107]];
      /* left: from straight above */
      k.text("from straight above", 232, 36, { align: "center", c: k.soft, size: 18 });
      g.save(); g.translate(232, 250); g.scale(0.74, 0.74);
      g.save(); g.rotate(-a); Lab.parts.glass(k, block); g.restore();
      [[0, 0, 0, s.c + 90], [ex, ey, 1, s.c]].forEach(([x, y, i, sw]) => {
        const q = Math.min(1, strength(i)); k.dot(x, y, 9, k.ink, q); k.text("light", x + 16, y + 9, { bold: true, size: 34, c: k.see(k.ink, q) }); g.globalAlpha = q;      // a dot and a word take no strength from globalAlpha, so each gets its own
        const b = sw * D, X = x - 40, col = i ? k.red : k.violet; k.arrow(X, y, X + 28 * Math.cos(b), y - 28 * Math.sin(b), col, 4); k.arrow(X, y, X - 28 * Math.cos(b), y + 28 * Math.sin(b), col, 4); g.globalAlpha = 1;
      });
      g.restore();
      onPage(k, a, ex, ey, strength, block);
      if (s.f) { g.save(); g.translate(80, 100); g.rotate(-s.p * D); k.ring(0, 0, 38, k.soft, 2); for (let y = -24; y <= 24; y += 12) k.line([[-Math.sqrt(1300 - y * y), y], [Math.sqrt(1300 - y * y), y]], k.soft, 1.5); g.restore(); k.text("filter", 80, 164, { align: "center", c: k.soft, size: 18 }); }
      k.box(0, 472, 900, 48, k.wash); k.dot(34, 496, 8, k.violet); k.text("stays: " + (100 * (s.f ? I[0] : 1)).toFixed(0) + "%", 52, 503, { bold: true }); k.dot(268, 496, 8, k.red); k.text("walks: " + (100 * (s.f ? I[1] : 1)).toFixed(0) + "%", 286, 503, { bold: true });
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
