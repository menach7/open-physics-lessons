(function () {
  "use strict";
  const VT = 0.02585, J0 = 1e-12, JL = 0.040, GAP = 1.12, EDGE = 1239.84 / GAP;               // amperes per cm², full sun
  const out = (V, light) => light - J0 * Math.expm1(V / VT);                                   // current leaving the cell
  const VOC = VT * Math.log(JL / J0 + 1);
  /* How silicon takes light in: the extinction coefficient k at 300 K for 400, 410, ... 1100 nm, from M. A. Green,
     "Self-consistent optical parameters of intrinsic silicon at 300 K including temperature coefficients", Solar Energy
     Materials and Solar Cells 92, 1305 (2008), as listed at https://refractiveindex.info/database/data/main/Si/nk/Green-2008.yml.
     The absorption coefficient is alpha = 4 pi k / wavelength, and half the light is taken in within ln 2 / alpha. */
  const KSI = [2.9600e-01, 2.2700e-01, 1.7600e-01, 1.3800e-01, 1.0700e-01, 8.6302e-02, 7.1381e-02, 6.2086e-02, 5.5004e-02, 4.9131e-02, 4.4165e-02, 3.9367e-02, 3.6415e-02, 3.3108e-02, 3.0295e-02, 2.7968e-02, 2.5758e-02, 2.4131e-02, 2.2524e-02, 2.1081e-02, 1.9934e-02, 1.8446e-02, 1.7367e-02, 1.6444e-02, 1.5432e-02, 1.4431e-02, 1.3498e-02, 1.2743e-02, 1.1905e-02, 1.1201e-02, 1.0528e-02, 1.0057e-02, 9.6257e-03, 8.9461e-03, 8.3620e-03, 7.8185e-03, 7.1970e-03, 6.7402e-03, 6.3933e-03, 5.8340e-03, 5.4113e-03, 4.9955e-03, 4.6134e-03, 4.2734e-03, 3.9439e-03, 3.6120e-03, 3.2781e-03, 2.9839e-03, 2.6821e-03, 2.4293e-03, 2.1701e-03, 1.9625e-03, 1.7571e-03, 1.5467e-03, 1.3689e-03, 1.1793e-03, 1.0237e-03, 8.7225e-04, 7.4866e-04, 6.2238e-04, 5.0930e-04, 4.1071e-04, 3.2386e-04, 2.4753e-04, 1.8704e-04, 1.3620e-04, 9.3631e-05, 6.8118e-05, 5.3285e-05, 4.0768e-05, 3.0637e-05];
  const THICK = 180;                                   // the cell the current is worked out for, in micrometres; the light crosses it once
  const alpha = (l) => (l < EDGE ? 4 * Math.PI * KSI[(l - 400) / 10] / (l / 1000) : 0);      // per micrometre
  const share = (l) => 1 - Math.exp(-alpha(l) * THICK), half = (l) => Math.LN2 / alpha(l);   // share taken in; depth for half of it
  const lit = (s) => JL * share(s.l);
  const milli = (s) => (s.wire ? Math.round(1000 * out(s.V, lit(s))) || 0 : 0);          // the current in the wire, never written as "-0"
  const full = (s) => VT * Math.log(lit(s) / J0 + 1);                                        // the open voltage it climbs to
  const back = (V) => J0 * Math.expm1(V / VT) / JL;                                          // electrons running back, as a share of those the slope sorts in full sun
  const deep = (um) => (um < 100 ? Number(um.toPrecision(2)) + " µm" : (um / 1000).toPrecision(2) + " mm");
  const percent = (v) => (v > 0.995 ? "all" : Math.round(100 * v) + "%");

  /* Depth is drawn on a stretched scale, so that both the front layer and the back layer have room: f runs from 0 at the front
     surface to 1 at the back, evenly in the logarithm of the depth. The slope is drawn at f = SLOPE (not to scale). */
  const SLOPE = 0.354, fOf = (um) => Math.max(0, Math.min(1, Math.log(um / 0.02) / Math.log(THICK / 0.02)));
  const depthAt = (f) => (f <= 0 ? 0 : 0.02 * (THICK / 0.02) ** f), still = (l, f) => Math.exp(-alpha(l) * depthAt(f));      // share of the light still going at f
  const uOf = (f) => (f < SLOPE ? 720 - 360 * f / SLOPE : 360 - 340 * (f - SLOPE) / (1 - SLOPE));      // place in the diagram, front at the right

  const E = 170, VB = 0.75, low = 420, g = GAP * E;
  const up = (u, V) => low - g - (VB - V) * E * (1 - 1 / (1 + Math.exp(-(u - 360) / 26))), dn = (u, V) => up(u, V) + g;
  const DX = 370, DW = 520, DT = 40, DB = 478, X = (u) => DX + (u - 20) * DW / 700;          // the diagram's rectangle
  const TOP = 178, BOT = 342;                                                                // the silicon in the set-up, front and back
  const BARS = [60, 120, 180, 240], GAPS = [98, 158, 218];                                    // the metal bars on both faces, and where light passes between them
  /* The colour of the light as drawn. On a dark page violet and deep blue are lifted, or they would hardly show. */
  const colour = (l, k) => {
    const c = l > 730 ? "#c4586a" : Lab.colour(l), lift = k.paper < "#8" ? Math.max(0, Math.min(1, (470 - l) / 70)) : 0;
    if (!lift) return c;
    const to = [199, 134, 255];
    return "rgb(" + c.match(/\d+/g).map((v, i) => Math.round(+v + (to[i] - v) * lift)).join() + ")";
  };

  function move(s, dt) {
    if (s.wire) s.V *= Math.exp(-4 * dt); else s.V = Math.max(0, s.V + dt * 0.2 * out(s.V, lit(s)) / JL);
    s.go += dt * (s.wire ? out(s.V, lit(s)) / JL : 0);
    s.due += 3.5 * dt;
    while (s.due > 1) {                                                                      // the same number of photons for every colour
      s.due--; const d = s.l < EDGE ? -Math.log(1 - Math.random()) / alpha(s.l) : Infinity, pass = d > THICK, f = pass ? 1 : fOf(d), u = Math.max(35, Math.min(705, uOf(f)));
      s.ph.push({ a: 0, x: GAPS[Math.floor(3 * Math.random())] + 26 * (Math.random() - 0.5), pass, f, u, meet: Math.abs(u - 360) > 130 && Math.random() < 0.3 });
    }
    s.ph.forEach((p) => { p.a += dt; }); s.ph = s.ph.filter((p) => p.a < 2.6);
    s.owed += s.wire ? 0 : 3.5 * 0.8 * back(s.V) * dt; while (s.owed >= 1) { s.owed--; s.ran.push({ to: 90 + 140 * Math.random(), a: 0 }); }
    s.ran.forEach((p) => { p.a += dt; }); s.ran = s.ran.filter((p) => p.a < (500 - p.to) / 260 + 0.4);
  }
  const wave = (k, x, y, c, dx, dy, w = 3) => k.line(Array.from({ length: 30 }, (_, i) => [x + dx * i + dy * 2 * Math.sin(i * 0.9), y + dy * i + dx * 2 * Math.sin(i * 0.9)]), c, w);

  /* The set-up: a lamp, a silicon cell lying flat and cut open, and its wire with a voltage meter across and a current meter in it. */
  function setUp(k, s) {
    const c = colour(s.l, k), T = 0.35;
    k.area([[128, 60], [212, 60], [296, TOP], [40, TOP]], c, 0.1);
    k.area([[142, 18], [198, 18], [214, 54], [126, 54]], k.ink, 1); k.area([[128, 54], [212, 54], [212, 61], [128, 61]], c, 1);
    k.text("lamp", 224, 34, { c: k.soft, size: 18 });
    const layer = (y0, y1, tint) => { const q = [[36, y0], [300, y0], [300, y1], [36, y1]]; k.area(q, k.paper); k.area(q, tint, 0.35); k.line([...q, q[0]], k.ink, 1.5); };
    layer(TOP, TOP + SLOPE * (BOT - TOP), k.cyan); layer(TOP + SLOPE * (BOT - TOP), BOT, k.gold);
    for (let i = 0; i < 26; i++) { const y0 = TOP + i * (BOT - TOP) / 26, y1 = y0 + (BOT - TOP) / 26; k.area([[200, y0], [236, y0], [236, y1], [200, y1]], c, 0.75 * still(s.l, (i + 0.5) / 26)); }      // the light, fading as it is taken in
    k.area([[200, BOT], [236, BOT], [236, BOT + 26], [200, BOT + 26]], c, 0.75 * still(s.l, 1));                  // what is left leaves at the back
    for (const x of BARS) for (const y of [TOP - 10, BOT]) k.area([[x, y], [x + 16, y], [x + 16, y + (y < BOT ? 10 : 14)], [x, y + (y < BOT ? 10 : 14)]], k.ink, 1);
    s.ph.forEach((p) => {
      const y = TOP + p.f * (BOT - TOP);
      if (p.a < T) wave(k, p.x, 62 + (TOP - 100) * p.a / T, c, 0, 1.3, 2.5);
      else if (p.a < 2 * T) { const u = (p.a - T) / T; wave(k, p.x, (p.pass ? TOP + (BOT + 26 - TOP) * u : TOP + (y - TOP) * u) - 38, c, 0, 1.3, 2.5); }
      else if (!p.pass && p.a < 2 * T + 0.5) k.dot(p.x, y, 4.5, k.violet);
    });
    const name = (str, x, y, o) => k.text(str, x, y, { size: 17, ...o });
    name("front layer", 44, TOP + 23); name("extra electrons", 44, TOP + 48); name("back layer", 44, BOT - 44); name("holes", 44, BOT - 19);
    name("metal", 8, 132, { c: k.soft }); name("fingers", 8, 150, { c: k.soft }); k.line([[44, 156], [62, TOP - 10]], k.soft, 1);      // two lines, clear of the light
    name("metal bars", 34, BOT + 34, { c: k.soft });
    if (s.l < EDGE && half(s.l) <= THICK) { const y = TOP + fOf(half(s.l)) * (BOT - TOP); k.line([[196, y], [306, y]], k.ink, 2, [6, 5]); name("half", 312, y + 6, { c: k.soft }); }

    const A = 20, B = 316, Vy = 412, Iy = 486, Wy = BOT + 30;                                                // the wires from the front and from the back
    k.line([[60, TOP - 5], [A, TOP - 5], [A, Iy]], k.soft, 3); k.line([[188, BOT + 14], [188, Wy], [B, Wy], [B, Iy]], k.soft, 3);
    k.line([[A, Vy], [B, Vy]], k.soft, 3); k.dot(A, Vy, 4.5, k.soft); k.dot(B, Vy, 4.5, k.soft);
    k.line([[A, Iy], [214, Iy]], k.soft, 3); k.line([[262, Iy], [B, Iy]], k.soft, 3);
    k.line([[214, Iy], s.wire ? [262, Iy] : [252, Iy - 30]], k.ink, 4); k.dot(214, Iy, 5, k.ink); k.dot(262, Iy, 5, k.ink);
    if (s.wire && lit(s)) {                                                                   // electrons: out at the front, round, in at the back
      const way = [[60, TOP - 5], [A, TOP - 5], [A, Iy], [B, Iy], [B, Wy], [188, Wy], [188, BOT + 14]], len = way.slice(1).map((q, i) => Math.hypot(q[0] - way[i][0], q[1] - way[i][1])), all = len.reduce((a, b) => a + b, 0);
      for (let i = 0; i < 12; i++) { let d = ((s.go * 0.25 + i / 12) % 1) * all, j = 0; while (d > len[j]) d -= len[j++]; k.dot(way[j][0] + (way[j + 1][0] - way[j][0]) * d / len[j], way[j][1] + (way[j + 1][1] - way[j][1]) * d / len[j], 5.5, k.violet); }
    }
    Lab.parts.battery(k, 168, Vy, s.V.toFixed(2) + " V"); name("voltage", 168, Vy + 40, { c: k.soft, align: "center" });      // the same box as a battery's
    Lab.parts.battery(k, 100, Iy, milli(s) + " mA"); name("current", 100, Iy + 40, { c: k.soft, align: "center" });
    name(s.wire ? "wire joined" : "wire open", 240, Iy + 40, { bold: true, align: "center" });
    Lab.parts.frame(k, [266, TOP - 4, 292, BOT + 18], [DX, DT], [DX, DB]);
  }

  /* The diagram: the energy from the back of the cell (left, holes) to the front (right, extra electrons). Light comes in from the right. */
  function diagram(k, s) {
    const V = s.V, c = colour(s.l, k), T = 0.35;
    k.box(DX, DT, DW, DB - DT, k.paper);
    for (const [from, to, tint] of [[20, 360, k.gold], [360, 720, k.cyan]]) {
      const us = Array.from({ length: 69 }, (_, i) => from + (to - from) * i / 68);
      k.area([...us.map((u) => [X(u), up(u, V)]), [X(to), DT], [X(from), DT]], tint, 0.14); k.area([...us.map((u) => [X(u), dn(u, V)]), [X(to), DB], [X(from), DB]], tint, 0.3);
    }
    const us = Array.from({ length: 141 }, (_, i) => 20 + 5 * i); k.line(us.map((u) => [X(u), up(u, V)]), k.ink, 3); k.line(us.map((u) => [X(u), dn(u, V)]), k.ink, 3);
    k.line([[DX, DT], [DX + DW, DT], [DX + DW, DB], [DX, DB], [DX, DT]], k.soft, 1.5);
    const bar = 437;                                                                          // the light still going, from the front (right) to the back
    for (let i = 0; i < 52; i++) { const x0 = X(uOf((i + 1) / 52)), x1 = X(uOf(i / 52)); k.area([[x0, bar], [x1, bar], [x1, bar + 17], [x0, bar + 17]], c, 0.85 * still(s.l, (i + 0.5) / 52)); }
    k.line([[X(20), bar], [X(720), bar], [X(720), bar + 17], [X(20), bar + 17], [X(20), bar]], k.soft, 1);
    if (s.l < EDGE && half(s.l) <= THICK) { const x = X(uOf(fOf(half(s.l)))); const end = x > X(600); k.line([[x, bar - 6], [x, bar + 17]], k.ink, 2.5); k.text("half", x + (end ? -6 : 6), bar + 13, { size: 15, bold: true, align: end ? "right" : "left" }); }
    const n = Math.round(14 * V / VOC);                                                       // the pile that makes the voltage
    for (let i = 0; i < 6 + n; i++) { const u = 705 - (i % 10) * 22, y = up(u, V) - 9 - 16 * Math.floor(i / 10); k.dot(X(u), y, 6, k.violet); const u2 = 35 + (i % 10) * 22; k.ring(X(u2), dn(u2, V) + 10 + 16 * Math.floor(i / 10), 6, k.violet, 2.5); }
    k.g.save(); k.g.beginPath(); k.g.rect(DX, DT, DW, DB - DT); k.g.clip();
    s.ph.forEach((p) => {
      if (p.a < T) return;                                                                    // still in the air
      const mid = p.pass ? dn(360, V) - g / 2 : dn(p.u, V) - g / 2;
      if (p.a < 2 * T) { const u = (p.a - T) / T, x = X(720) + (X(p.pass ? -60 : p.u) - X(720)) * u; wave(k, x, mid, c, 1.7, 0); return; }
      if (p.pass) { if (p.a < 3 * T) wave(k, X(-60) - 200 * (p.a - 2 * T), mid, c, 1.7, 0); return; }
      const a = p.a - 2 * T, x = p.u, high = Math.max(DT + 36, dn(x, V) - 1239.84 / s.l * E);
      if (a < 0.4) { const u = a / 0.4; k.dot(X(x), high + (up(x, V) - 9 - high) * u * u, 6, k.violet); k.ring(X(x), dn(x, V) + 10, 6, k.violet, 2.5); return; }
      const b = a - 0.4;
      if (!p.meet) { const ex = Math.min(690, x + 260 * b), hx = Math.max(50, x - 260 * b); if (ex < 690) k.dot(X(ex), up(ex, V) - 9, 6, k.violet); if (hx > 50) k.ring(X(hx), dn(hx, V) + 10, 6, k.violet, 2.5); }
      else { const u = Math.min(1, b / 0.7), y = up(x, V) - 9 + (dn(x, V) + 10 - up(x, V) + 9) * u * u; if (b < 0.8) { k.dot(X(x), y, 6, k.violet); k.ring(X(x), dn(x, V) + 10, 6, k.violet, 2.5); } }
    });
    k.g.restore();
    s.ran.forEach((p) => {                                                                    // left over the slope, then down into a hole
      const t0 = (500 - p.to) / 260, x = Math.max(p.to, 500 - 260 * p.a), u = Math.max(0, (p.a - t0) / 0.4), top = up(x, V) - 24, hole = dn(x, V) + 10;
      if (u > 0) k.ring(X(x), hole, 6, k.violet, 2.5); k.dot(X(x), top + (hole - top) * u * u, 6, k.gold);
    });
    if (s.ran.length) k.text("← running back", X(215), up(250, V) - 46, { align: "center", c: k.gold, size: 18 });
    const mid = DX + DW / 2;
    k.text("energy inside the cell", mid, 28, { bold: true, align: "center", size: 19 });
    k.text("back", DX + 14, DT + 26, { bold: true }); k.text("front", DX + DW - 14, DT + 26, { bold: true, align: "right" });
    k.text("photon " + (1239.84 / s.l).toFixed(2) + " eV, gap " + GAP + " eV", mid, DT + 26, { c: k.soft, align: "center", size: 18 });
    k.text("holes collect", DX + 14, DB - 6, { c: k.soft, size: 18 }); k.text("electrons collect", DX + DW - 14, DB - 6, { c: k.soft, align: "right", size: 18 }); k.text("slope", X(360), DB - 6, { c: k.soft, align: "center", size: 18 });
    if (s.l > EDGE) { k.text("too little energy: the light passes through", mid, 504, { bold: true, align: "center" }); return; }
    k.text("half of this light is taken in within " + deep(half(s.l)), mid, 504, { bold: true, align: "center" });
    k.text("this " + THICK / 1000 + " mm cell takes in " + percent(share(s.l)) + " of it", mid, 530, { c: k.soft, align: "center", size: 18 });
  }

  Lab("fig1", { h: 540, animate: true, warm: 4, label: "A silicon solar cell with its wire open or joined, and the energy inside it",
    say: (s) => "Light of " + s.l + " nanometres, wire " + (s.wire ? "joined" : "open") + ". " + (s.l > EDGE ? "Each photon has less energy than the gap and passes straight through. " : "Half of it is taken in within " + deep(half(s.l)).replace("µm", "micrometres").replace("mm", "millimetres") + " of the front, and the cell takes in " + percent(share(s.l)) + " of it. Photons lift electrons and leave holes. The slope sorts them. ") + "The voltage is " + s.V.toFixed(2) + " volts" + (!s.wire && back(s.V) > 0.05 ? ", with electrons running back over the slope," : "") + " and the current in the wire " + milli(s) + " milliamperes.",
    find: [["Find light that passes straight through.", (s) => s.l > EDGE], ["Let the voltage climb to its full value.", (s) => !s.wire && s.V > 0.62]],
    controls: [{ name: "l", label: "Colour of the light", min: 400, max: 1300, step: 10, value: 600, show: (v) => v + " nm" }, { name: "wire", label: "Wire", options: ["Open", "Joined"], value: 0 }],
    init(s) { s.V = 0; s.ph = []; s.due = 0; s.go = 0; s.ran = []; s.owed = 0; },
    change(s, name) {
      if (name === "wire") { s.ran = []; s.owed = 0; }
      if (performance.now() - s.moved < 200) return;                                         // playing: the picture follows by itself
      s.V = s.wire ? 0 : full(s); s.ph = []; s.ran = []; for (let i = 0; i < 75; i++) move(s, 1 / 30);      // standing still: work out a new picture
    },
    step(s, dt) { move(s, dt); s.moved = performance.now(); },
    draw(k, s) { setUp(k, s); diagram(k, s); } });

  const R = (s) => 10 ** s.u, J = (s) => JL * s.b / 100;
  const point = (s) => { let a = 0, b = 0.7; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (out(m, J(s)) > m / R(s)) a = m; else b = m; } return { V: a, I: a / R(s), P: a * a / R(s) }; };
  const ohms = (v) => (v < 10 ? v.toFixed(1) : v.toFixed(0));
  Lab("fig2", { h: 500, label: "Current and voltage of a solar cell with a load",
    say: (s) => { const q = point(s); return "Load " + ohms(R(s)) + " ohms, brightness " + s.b + " percent of full sun. The cell gives " + q.V.toFixed(3) + " volts and " + (1000 * q.I).toFixed(1) + " milliamperes, which is " + (1000 * q.P).toFixed(2) + " milliwatts."; },
    find: [["In full sun, get the most power.", (s) => s.b === 100 && 1000 * point(s).P >= 20.95], ["At a tenth of full sun, find the new best load.", (s) => s.b === 10 && 1000 * point(s).P >= 1.86]],
    controls: [{ name: "u", label: "Load", min: 0, max: 3, step: 0.01, value: 2, show: (v) => ohms(10 ** v) + " Ω" }, { name: "b", label: "Brightness", min: 10, max: 100, step: 5, value: 100, show: (v) => v + "% of full sun" }],
    draw(k, s) {
      const p = k.plot({ x: 80, y: 60, w: 560, h: 350, xr: [0, 0.7], yr: [0, 45], xl: "voltage (V)", yl: "current (mA)", xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7], yt: [0, 10, 20, 30, 40] }), q = point(s);
      k.box(p.X(0), p.Y(1000 * q.I), p.X(q.V) - p.X(0), p.Y(0) - p.Y(1000 * q.I), k.red, 0.25);
      p.curve((v) => 1000 * out(v, J(s)), k.gold); p.curve((v) => 1000 * v / R(s), k.soft, 2, [8, 7]); k.dot(p.X(q.V), p.Y(1000 * q.I), 9, k.red);
      [["load", ohms(R(s)) + " Ω"], ["voltage", q.V.toFixed(3) + " V"], ["current", (1000 * q.I).toFixed(1) + " mA"], ["power (red area)", (1000 * q.P).toFixed(2) + " mW"], ["share of the light", (100 * 1000 * q.P / s.b).toFixed(1) + "%"]].forEach(([n, v], i) => { const y = 80 + 74 * i; k.text(n, 680, y, { c: k.soft, size: 18 }); k.text(v, 680, y + 32, { bold: true, size: 27 }); });
      k.text("dashed: what the load takes.  gold: what the cell can give.", 80, 486, { c: k.soft, size: 18 });
    } });
})();
