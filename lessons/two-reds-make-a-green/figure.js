(function () {
  "use strict";
  const ETA = 0.02;                                                    // share turned green per watt, when weak
  const share = (P) => Math.pow(Math.tanh(Math.sqrt(ETA * P)), 2);
  const GREEN = "rgb(50, 190, 80)", IR = "rgb(150, 60, 90)";
  const lop = (s) => (s.m ? 0 : +s.L);
  /* push E = A cos, swing x = E + lop E^2 = steady + once + twice */
  const parts = (s) => { const A = +s.A, q = lop(s) * A * A / 2; return [q, A, q]; };
  const ratio = (s) => parts(s)[2] / parts(s)[1];

  Lab("fig1", { h: 560, animate: true, label: "A green laser pointer opened: a chip laser, a laser crystal, a doubling crystal and a filter; inside the doubling crystal an electron in a bowl, its swing in time and the parts of the swing",
    say: (s) => (s.m ? "Salt or glass" : "KTP") + ": the part that swings twice as fast is " + Math.round(100 * ratio(s)) + " percent of the part that keeps time with the light.",
    find: [["In KTP, make the doubled part at least 10% of the part that keeps time with the light.", (s) => s.m === 0 && ratio(s) >= 0.1],
      ["With salt or glass, turn the light up full, and look for a doubled part.", (s) => s.m === 1 && +s.A > 0.95]],
    controls: [{ name: "m", label: "Doubling crystal", options: ["KTP", "Salt or glass"], value: 0 },
      { name: "A", label: "Strength of the light", min: 0.1, max: 1, step: 0.01, value: 0.4, show: (v) => Math.round(100 * v) + "%" },
      { name: "L", label: "Lopsidedness of the bowl", min: 0, max: 0.5, step: 0.01, value: 0.25, when: (s) => s.m === 0, show: (v) => (+v).toFixed(2) },
      { name: "f", label: "Filter", options: ["In place", "Missing"], value: 0 }],
    draw(k, s, t) {
      const A = +s.A, c = lop(s), r = ratio(s), Y = 110, green = Math.min(1, r / 0.2);
      /* ---- the pointer, opened ---- */
      k.line([[20, Y - 62], [700, Y - 62], [700, Y + 62], [20, Y + 62], [20, Y - 62]], k.line_, 3);
      k.box(36, Y - 26, 80, 52, k.ink, 0.5); k.text("battery", 76, Y - 40, { align: "center", c: k.soft, size: 16 });
      k.box(150, Y - 18, 34, 36, k.ink, 0.85); k.line([[116, Y], [150, Y]], k.gold, 3); k.text("chip laser", 167, Y - 40, { align: "center", c: k.soft, size: 16 });
      k.line([[184, Y], [262, Y]], IR, 4 + 4 * A, [10, 6]); k.text("808 nm", 223, Y - 14, { align: "center", c: k.soft, size: 15 });
      k.box(262, Y - 30, 56, 60, k.violet, 0.35); k.text("laser crystal", 290, Y - 40, { align: "center", c: k.soft, size: 16 });
      k.line([[318, Y], [420, Y]], IR, 4 + 4 * A, [10, 6]); k.text("1064 nm", 369, Y - 14, { align: "center", c: k.soft, size: 15 });
      k.box(420, Y - 30, 84, 60, s.m ? k.soft : k.cyan, 0.4); k.text("doubling crystal", 462, Y - 40, { align: "center", c: k.soft, size: 16 });
      k.line([[504, Y], [620, Y]], IR, 3 + 3 * A, [10, 6]); if (green > 0.01) k.line([[504, Y - 7], [620, Y - 7]], GREEN, 1 + 7 * green);
      k.box(620, Y - 34, 12, 68, s.f ? "rgba(128,128,128,0.15)" : k.gold, s.f ? 1 : 0.7); k.text(s.f ? "no filter" : "filter", 626, Y - 40, { align: "center", c: k.soft, size: 16 });
      if (green > 0.01) k.line([[632, Y - 7], [800, Y - 7]], GREEN, 1 + 7 * green);
      if (s.f) { k.line([[632, Y], [800, Y]], IR, 3 + 3 * A, [10, 6]); k.text("infrared gets out:", 800, Y + 26, { align: "center", c: k.soft, size: 16 }); k.text("unseen, and harmful", 800, Y + 46, { align: "center", bold: true, size: 17 }); }
      k.text(green > 0.01 ? "green, 532 nm" : "no green", 800, Y - 28, { align: "center", bold: true, size: 19 });
      k.text("dashed: infrared, which you cannot see", 20, 30, { c: k.soft, size: 16 });
      k.line([[448, Y + 14], [20, 236]], k.soft, 1.5); k.line([[476, Y + 14], [880, 236]], k.soft, 1.5); k.line([[448, Y - 14], [476, Y - 14], [476, Y + 14], [448, Y + 14], [448, Y - 14]], k.ink, 2);
      /* ---- an electron in its bowl ---- */
      k.box(20, 236, 860, 318, k.paper); k.line([[20, 236], [880, 236], [880, 554], [20, 554], [20, 236]], k.ink, 2);
      const w = t * 3, E = A * Math.cos(w), x = E + c * E * E;
      const U = (u) => u * u / 2 - c * u * u * u / 3, BX = (u) => 150 + 78 * u, BY = (u) => 470 - 118 * U(u);
      const q = []; for (let u = -1.4; u <= 1.41; u += 0.05) q.push([BX(u), BY(u)]); k.line(q, k.ink, 3);
      k.dot(BX(x), BY(x) - 11, 11, k.cyan); if (Math.abs(E) > 0.05) k.arrow(150, 508, 150 + 78 * E, 508, k.red, 4);
      k.text(s.m ? "a bowl with equal sides" : c < 0.005 ? "equal sides" : "a lopsided bowl", 150, 272, { align: "center", bold: true, size: 19 });
      k.text("one electron", 150, 296, { align: "center", c: k.soft, size: 16 }); k.text("red: the light's push", 150, 538, { align: "center", c: k.soft, size: 16 });
      /* ---- push and swing in time ---- */
      const tr = (f, col, lw, dash) => { const p = []; for (let i = 0; i <= 120; i++) { const ph = w - (120 - i) / 120 * 4 * Math.PI; p.push([300 + i * 2.4, 390 - 62 * f(ph)]); } k.line(p, col, lw, dash); };
      k.line([[300, 390], [588, 390]], k.line_, 1.5);
      tr((p) => A * Math.cos(p), k.soft, 2, [6, 5]);
      tr((p) => A * Math.cos(p) + c * A * A * Math.cos(p) * Math.cos(p), k.red, 3.5);
      k.dot(588, 390 - 62 * x, 6, k.red);
      k.text("in time", 444, 272, { align: "center", bold: true, size: 19 }); k.text("dashed: the push    red: the swing", 444, 538, { align: "center", c: k.soft, size: 16 });
      /* ---- the parts of the swing ---- */
      const P = parts(s);
      k.text("the swing is made of", 740, 272, { align: "center", bold: true, size: 19 });
      [["a steady shift", P[0], k.soft], ["once", P[1], IR], ["twice as fast", P[2], GREEN]].forEach(([name, v, col], i) => {
        const y = 316 + 62 * i; k.text(name, 640, y - 6, { c: k.soft, size: 16 }); k.box(640, y, 200, 18, k.line_, 0.6); k.box(640, y, 200 * Math.min(1, v), 18, col); });
      k.text("twice / once: " + Math.round(100 * r) + "%", 740, 516, { align: "center", bold: true, size: 20 });
    } });

  /* ---- fig2: how much comes out green ---- */
  const Pof = (s) => Math.pow(10, +s.u), G = (P) => P * share(P), gain = (s) => G(2 * Pof(s)) / G(Pof(s));
  const watts = (P) => (P < 9.95 ? P.toFixed(1) : P.toFixed(0)) + " W";
  Lab("fig2", { h: 440, animate: true, label: "Photons going into the crystal, two infrared for each green; the share turned green, and the green power, against the infrared power",
    say: (s) => watts(Pof(s)) + " of infrared in, " + Math.round(100 * share(Pof(s))) + " percent comes out green. Twice the power gives " + gain(s).toFixed(1) + " times the green.",
    find: [["Turn at least half of the infrared into green.", (s) => share(Pof(s)) >= 0.5],
      ["Find a power where twice as much gives nearly four times the green: 3.8 or more.", (s) => gain(s) >= 3.8]],
    controls: [{ name: "u", label: "Infrared power", min: -1, max: 2.3, step: 0.01, value: 1, show: (v) => watts(Math.pow(10, v)) }],
    draw(k, s, t) {
      const P = Pof(s), f = share(P);
      /* photons: pairs of 1064 nm in; a pair either joins into one 532 nm or goes on */
      k.box(150, 40, 130, 92, k.cyan, 0.35); k.text("crystal", 215, 150, { align: "center", c: k.soft, size: 17 });
      const n = Math.max(2, Math.round(3 + 4 * (+s.u + 1)));
      for (let i = 0; i < n; i++) { const run = t * 0.25 + i / n, ph = run % 1, x = 30 + 440 * ph, y = 58 + (i % 3) * 28;
        const nth = Math.floor(run) * n - i, joins = (((nth * 0.618034 + 0.3) % 1) + 1) % 1 < f;      // a new draw for each pair that enters, so the share comes right
        if (x < 215 || !joins) { k.dot(x, y - 6, 5, IR); k.dot(x, y + 6, 5, IR); } else k.dot(x, y, 9, GREEN); }
      k.text("two photons of 1064 nm in", 30, 28, { size: 17, c: k.soft }); k.text("one of 532 nm out", 478, 28, { align: "right", size: 17, c: k.soft });
      k.text((100 * f).toFixed(f < 0.01 ? 1 : 0) + "% turned green", 240, 196, { align: "center", bold: true, size: 26 });
      k.text("twice the power: " + gain(s).toFixed(1) + " times the green", 240, 232, { align: "center", size: 20 });
      const a = k.plot({ x: 70, y: 282, w: 350, h: 96, xr: [-1, 2.3], yr: [0, 1], xt: [], yt: [0, 0.5, 1], xl: "", yl: "share turned green" });
      a.curve((u) => share(10 ** u), GREEN, 3, null, 200); k.dot(a.X(+s.u), a.Y(f), 7, k.ink);
      const b = k.plot({ x: 560, y: 60, w: 310, h: 318, xr: [-1, 2.61], yr: [-4, 2.6], xt: [], yt: [], xl: "", yl: "green out" });
      k.text("infrared in →", 420, a.Y(0) + 48, { align: "right", c: k.soft, size: 16 }); k.text("infrared in →", 870, b.Y(-4) + 48, { align: "right", c: k.soft, size: 16 });
      b.curve((u) => Math.log10(G(10 ** u)), GREEN, 3, null, 200);
      for (const q of [P, 2 * P]) { const u = Math.log10(q); k.line([[b.X(u), b.Y(-4)], [b.X(u), b.Y(Math.log10(G(q)))]], k.soft, 1.5, [4, 4]); k.dot(b.X(u), b.Y(Math.log10(G(q))), 6, q === P ? k.ink : k.violet); }
      for (const [u, name] of [[-1, "0.1 W"], [0, "1 W"], [1, "10 W"], [2, "100 W"]]) { for (const g of [a, b]) k.line([[g.X(u), g.Y(g === a ? 0 : -4)], [g.X(u), g.Y(g === a ? 0 : -4) + 6]], k.soft, 1.5);
        k.text(name, a.X(u), a.Y(0) + 24, { align: "center", c: k.soft, size: 15 }); k.text(name, b.X(u), b.Y(-4) + 24, { align: "center", c: k.soft, size: 15 }); }
      for (const [v, name] of [[-3, "1 mW"], [-1, "0.1 W"], [1, "10 W"]]) k.text(name, b.X(-1) - 8, b.Y(v) + 5, { align: "right", c: k.soft, size: 15 });
    } });
})();
