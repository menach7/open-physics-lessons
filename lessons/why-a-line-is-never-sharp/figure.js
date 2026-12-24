(function () {
  "use strict";
  const KB = 1.380649e-23, U = 1.66053907e-27, C = 299792458;
  const GAS = [{ name: "helium", mass: 4.0026, nm: 587.6, tau: 14e-9, rgb: "255, 205, 60" }, { name: "neon", mass: 20.18, nm: 632.8, tau: 20e-9, rgb: "240, 60, 50" },
    { name: "sodium", mass: 22.99, nm: 589.2, tau: 16.25e-9, rgb: "255, 180, 30" }, { name: "mercury", mass: 200.59, nm: 546.1, tau: 8e-9, rgb: "90, 220, 90" }];
  /* widths are full widths at half height, in GHz */
  const knockTime = (d) => Math.pow(10, -6 - 5 * d);                            // s: from 1 µs in thin gas to 10 ps in dense
  const sharp = (s) => (1 / (2 * Math.PI * GAS[s.m].tau) + 1 / (Math.PI * knockTime(+s.d))) / 1e9;      // the same for every atom
  const speed = (s) => Math.sqrt(KB * +s.T / (GAS[s.m].mass * U));                                        // spread of speed along one direction
  const bell = (s) => 2 * Math.sqrt(2 * Math.LN2) * speed(s) / (GAS[s.m].nm * 1e-9) / 1e9;             // a different shift for each atom
  const total = (s) => 0.5346 * sharp(s) + Math.sqrt(0.2166 * sharp(s) ** 2 + bell(s) ** 2);
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const gauss = (i) => Math.sqrt(-2 * Math.log(0.001 + 0.998 * hash(i))) * Math.cos(2 * Math.PI * hash(i + 71));
  const size = (g) => (g < 0.095 ? (g * 1000).toFixed(0) + " MHz" : g < 9.95 ? g.toFixed(g < 1 ? 2 : 1) + " GHz" : g.toFixed(0) + " GHz");
  /* the line of the whole gas: a sharp line of each atom, shifted by its speed */
  const line = (s, f) => { const w = sharp(s) / 2, sg = bell(s) / 2.3548; let v = 0, n = 0;
    for (let i = -40; i <= 40; i++) { const x = i / 10 * sg, p = Math.exp(-i * i / 200); v += p * w * w / ((f - x) ** 2 + w * w); n += p; } return v / n; };
  const profile = (s, span) => { const pts = []; let top = 0;
    if (sharp(s) < bell(s) / 15) for (let i = 0; i <= 240; i++) { const f = (i / 120 - 1) * span; pts.push([f, Math.exp(-4 * Math.LN2 * (f / bell(s)) ** 2)]); }
    else { for (let i = 0; i <= 240; i++) { const f = (i / 120 - 1) * span, v = line(s, f); top = Math.max(top, v); pts.push([f, v]); } for (const p of pts) p[1] /= top; }
    return pts; };

  Lab("fig1", { h: 560, animate: true, label: "A gas lamp, a slit, a grating and a screen with one bright line; atoms flying and knocking in the lamp; the line of the whole gas",
    say: (s) => "A " + GAS[s.m].name + " lamp at " + s.T + " kelvin. The line is " + size(total(s)) + " wide.",
    find: [["Which gas gives the narrowest line? Choose it, at 300 K, with few atoms in it: a thin gas.", (s) => s.m === 3 && Math.abs(s.T - 300) <= 20 && +s.d < 0.15],
      ["A thin gas of sodium at 800 K gives a line about 2.2 GHz wide. Cool it until the line is half as wide.", (s) => s.m === 2 && +s.d < 0.15 && Math.abs(s.T - 200) <= 10]],
    controls: [{ name: "m", label: "Gas", options: ["Helium", "Neon", "Sodium", "Mercury"], value: 2 },
      { name: "T", label: "Temperature", min: 100, max: 1000, step: 10, value: 500, show: (v) => v + " K" },
      { name: "d", label: "Crowding", min: 0, max: 1, step: 0.01, value: 0, show: (v) => { const x = knockTime(+v) * 1e9; return "a knock every " + (x >= 995 ? "1 µs" : x >= 1 ? x.toFixed(0) + " ns" : (x * 1000).toFixed(0) + " ps"); } }],
    draw(k, s, t) {
      const G = GAS[s.m], W = total(s), Y = 110, col = (a) => "rgba(" + G.rgb + ", " + a + ")";
      /* ---- the set-up ---- */
      k.box(24, Y - 50, 56, 100, col(0.85)); k.line([[24, Y - 50], [80, Y - 50], [80, Y + 50], [24, Y + 50], [24, Y - 50]], k.ink, 2);
      k.text(G.name + " lamp", 62, Y - 62, { align: "center", c: k.soft, size: 16 });
      k.box(170, Y - 60, 8, 55, k.ink); k.box(170, Y + 5, 8, 55, k.ink); k.text("slit", 174, Y + 78, { align: "center", c: k.soft, size: 16 });
      k.line([[80, Y], [360, Y]], col(1), 4);
      k.line([[340, Y + 44], [380, Y - 44]], k.cyan, 8); k.text("grating: it sorts colours", 360, Y - 58, { align: "center", c: k.soft, size: 16 });
      k.line([[360, Y], [640, Y - 30]], col(1), 4);
      k.box(640, Y - 76, 230, 132, "#12131a");
      for (const [f, v] of profile(s, 22)) k.box(755 + f * 5, Y - 72, 1.4, 124, col(v));      // 5 px for each GHz
      k.text("the line on the screen, magnified", 755, Y + 78, { align: "center", c: k.soft, size: 16 });
      Lab.parts.frame(k, [38, Y - 14, 66, Y + 14], [20, 238], [430, 238]);
      /* ---- the atoms ---- */
      k.box(20, 238, 410, 300, k.paper);
      const v = speed(s) / 110, fold = (x, a, b) => { const L = b - a, q = (((x - a) % (2 * L)) + 2 * L) % (2 * L); return a + (q < L ? q : 2 * L - q); };
      const dense = Math.round(14 + 22 * +s.d), rad = 4 + Math.cbrt(G.mass) * 1.1;
      for (let i = 0; i < dense; i++) {
        const vx = gauss(i * 3) * v * 14, vy = gauss(i * 3 + 1) * v * 14, x = fold(40 + 370 * hash(i + 5) + vx * t, 34, 416), y = fold(290 + 220 * hash(i + 9) + vy * t, 282, 524);
        const dir = vx * (Math.floor((((40 + 370 * hash(i + 5) + vx * t - 34) % 764) + 764) % 764 / 382) ? -1 : 1);
        const shade = dir > 2 ? k.violet : dir < -2 ? k.red : k.soft;      // violet: moving right, to the slit
        k.dot(x, y, rad, shade);
        if (+s.d > 0.05 && ((t * (0.4 + 2 * +s.d) + hash(i + 33)) % 1) < 0.12 * +s.d) k.ring(x, y, rad + 7, k.ink, 2);
      }
      k.line([[20, 238], [430, 238], [430, 538], [20, 538], [20, 238]], k.ink, 2);
      k.text("towards the slit →", 416, 262, { align: "right", c: k.soft, size: 16 }); k.text("inside the lamp", 225, 556, { align: "center", bold: true, size: 18 });
      /* ---- the line ---- */
      const span = Math.max(3, 1.6 * W);
      const g = k.plot({ x: 500, y: 262, w: 370, h: 204, xr: [-span, span], yr: [0, 1.1], xt: [-Math.round(span * 0.66), 0, Math.round(span * 0.66)], yt: [], xl: "frequency, GHz from the middle", yl: "light" });
      for (let i = 0; i < 9; i++) { const f = (i - 4) / 4 * 0.9 * bell(s), h = Math.exp(-4 * Math.LN2 * (f / bell(s)) ** 2), w = sharp(s) / 2;
        const xs = Array.from({ length: 501 }, (_, n) => -span + 2 * span * n / 500).concat(Math.abs(f) <= span ? [f] : []).sort((a, b) => a - b);
        k.line(xs.map((x) => [g.X(x), g.Y(h * 0.45 * w * w / ((x - f) ** 2 + w * w))]), i > 4 ? k.violet : i < 4 ? k.red : k.soft, 1.2); }
      k.line(profile(s, span).map(([f, val]) => [g.X(f), g.Y(val)]), col(1), 4);
      k.text("the line is " + size(W) + " wide", 685, 550, { align: "center", bold: true, size: 21 });
    } });

  /* ---- fig2: one atom's wave, dying and knocked ---- */
  const tau = (s) => +s.tau, Tk = (s) => Math.pow(10, +s.T), life = (s) => 1000 / (2 * Math.PI * tau(s)), knocks = (s) => 1000 / (Math.PI * Tk(s));   // MHz
  const ns = (x) => (x < 9.95 ? x.toFixed(1) : x.toFixed(0)) + " ns";
  Lab("fig2", { h: 430, label: "The wave from one atom, dying out and broken by knocks, and the spread of its colour",
    say: (s) => "Life " + ns(tau(s)) + ", a knock every " + ns(Tk(s)) + ": the line is " + (life(s) + knocks(s)).toFixed(1) + " megahertz wide.",
    find: [["Make the line twice as wide as the atom's life alone would make it.", (s) => Math.abs((life(s) + knocks(s)) / life(s) - 2) < 0.1],
      ["Make the knocks widen the line ten times more than the short life does.", (s) => knocks(s) >= 10 * life(s)]],
    controls: [{ name: "tau", label: "Atom's life", min: 2, max: 40, step: 0.5, value: 16, show: (v) => (+v).toFixed(1) + " ns" },
      { name: "T", label: "Between knocks", min: 0, max: 3, step: 0.02, value: 2.6, show: (v) => ns(Math.pow(10, v)) }],
    draw(k, s) {
      /* 100 ns of the wave, drawn with far fewer beats than real */
      let knock = -Math.log(1 - hash(3)) * Tk(s), phase = 0, n = 0; const pts = [], marks = [];
      for (let i = 0; i <= 800; i++) { const t = i / 8;
        while (t > knock && n < 2000) { marks.push(knock); n++; phase += 2 * Math.PI * hash(n * 7 + 1); knock += Math.max(0.02, -Math.log(1 - 0.999 * hash(n + 3)) * Tk(s)); }
        pts.push([60 + i, 100 - 62 * Math.exp(-t / (2 * tau(s))) * Math.cos(2 * Math.PI * t / 6 + phase)]); }
      for (const m of marks) k.line([[60 + m * 8, 36], [60 + m * 8, 164]], k.gold, 1.5);
      k.line([[60, 100], [860, 100]], k.line_, 1.5); k.line(pts, k.red, 2.5);
      k.text("the wave one atom sends out, over 100 ns (gold: a knock)", 450, 24, { align: "center", c: k.soft, size: 17 });
      const W = life(s) + knocks(s), span = Math.max(60, 2.5 * W);
      const g = k.plot({ x: 80, y: 208, w: 520, h: 150, xr: [-span, span], yr: [0, 1.05], xt: [-Math.round(span / 2), 0, Math.round(span / 2)], yt: [], xl: "colour, MHz from the middle", yl: "light" });
      g.curve((f) => (W / 2) ** 2 / (f * f + (W / 2) ** 2), k.violet, 3.5, null, 600);
      g.curve((f) => (life(s) / 2) ** 2 / (f * f + (life(s) / 2) ** 2), k.soft, 1.5, [5, 5], 600);
      k.text("width", 640, 240, { c: k.soft, size: 17 }); k.text(W.toFixed(W < 100 ? 1 : 0) + " MHz", 640, 270, { bold: true, size: 28 });
      k.text("from its life: " + life(s).toFixed(1), 640, 310, { size: 17 }); k.text("from the knocks: " + knocks(s).toFixed(knocks(s) < 100 ? 1 : 0), 640, 336, { size: 17 });
      k.text("dashed: life alone", 640, 366, { c: k.soft, size: 16 });
    } });
})();
