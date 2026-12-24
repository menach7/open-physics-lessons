(function () {
  "use strict";
  const TAU = 2 * Math.PI, MHZ = TAU * 1e6;
  const KI = 1.934 * MHZ, REACH = 117.5, FSR = 658e9;          // own loss, reach of the leak (nm, power), trips a second
  const leak = (g) => 100 * KI * Math.exp(-g / REACH);
  /* The ring at gap g (nm) and colour d (MHz from its own colour). t: the wave left in the fibre, compared with what arrives.
     held: energy stored for each watt arriving, in seconds. */
  const state = (g, d) => {
    const ke = leak(g), k = KI + ke, D = d * MHZ, den = (k / 2) ** 2 + D ** 2;
    const tr = 1 - ke * (k / 2) / den, ti = ke * D / den;                        // 1 - ke / (k/2 + iD)
    return { ke, k, tr, ti, T: tr * tr + ti * ti, held: ke / den };
  };
  const MOST = 1 / KI;                                                           // the largest held, at the best gap
  const pct = (v) => (100 * v).toFixed(v < 0.0995 ? 1 : 0) + "%";
  const times = (v) => Number(v.toPrecision(2)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const word = (ke) => (Math.abs(ke / KI - 1) < 0.07 ? "just right" : ke < KI ? "too far" : "too close");

  Lab("fig1", { h: 500, animate: true, label: "A thin fibre beside a glass ball",
    say: (s) => { const q = state(s.g, s.d); return "Gap " + s.g + " nanometres, colour " + s.d.toFixed(1) + " megahertz from the ring's own. " + pct(q.T) + " of the light leaves by the fibre and " + pct(1 - q.T) + " is lost in the ring. The light going round is " + times(q.held * FSR) + " times what arrives."; },
    find: [["Make the light at the end of the fibre vanish.", (s) => state(s.g, s.d).T < 0.001], ["Closer than that, find a gap where half of the light gets through again.", (s) => Math.abs(s.d) < 0.05 && s.g < 541 && Math.abs(state(s.g, 0).T - 0.5) < 0.03]],
    controls: [{ name: "g", label: "Gap", min: 0, max: 1200, step: 1, value: 900, show: (v) => v + " nm" },
      { name: "d", label: "Colour, from the ring's own", min: -10, max: 10, step: 0.1, value: 0, show: (v) => (v > 0.05 ? "+" : "") + v.toFixed(1).replace("-", "−") + " MHz" }],
    draw(k, s, t) {
      const q = state(s.g, s.d), full = q.held / MOST, cx = 450, cy = 165, R = 140, wt = 4 * t;
      const gp = s.g / 1200 * 100, top = cy + R + gp, mid = top + 12, reach = 235 / 1200 * 100;   // drawn gap, fibre, and the field's reach outside glass
      for (let i = 0; i < 8; i++) { k.g.globalAlpha = Math.min(1, 0.55 * Math.sqrt(full)) * Math.exp(-(i + 0.5) * 0.4); k.ring(cx, cy, R + (i + 0.5) * 0.4 * reach, k.violet, 0.4 * reach); }
      k.g.globalAlpha = 1;
      k.dot(cx, cy, R, k.cyan, 0.1); k.dot(cx, cy, R, k.violet, 0.22 * full); k.ring(cx, cy, R, k.line_, 2);
      const amp = 15 * Math.sqrt(full);
      k.line(Array.from({ length: 361 }, (_, i) => { const a = i * Math.PI / 180, rr = R - 20 + amp * Math.cos(22 * a + wt); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; }), k.violet, 3);
      k.text("going round", cx, cy - 28, { align: "center", c: k.soft, size: 19 });
      k.text("× " + times(q.held * FSR), cx, cy + 10, { align: "center", bold: true, size: 34 });
      k.text(word(q.ke), cx, cy + 46, { align: "center", size: 19 });
      /* the fibre: light arrives from the left; past the ball it is what is left */
      k.box(20, top, 860, 24, k.cyan, 0.16); k.line([[20, top], [880, top]], k.line_, 1.5); k.line([[20, top + 24], [880, top + 24]], k.line_, 1.5);
      const run = (from, to, size, turn, c) => k.line(Array.from({ length: 201 }, (_, i) => { const x = from + (to - from) * i / 200; return [x, mid - 9 * size * Math.cos((x - cx) / 7 - wt + turn)]; }), c, 3);
      run(82, cx, 1, 0, k.red); run(cx, 818, Math.sqrt(q.T), Math.atan2(q.ti, q.tr), k.gold);
      Lab.parts.laser(k, 51, mid, k.red); Lab.parts.detector(k, 849, mid);
      k.text("laser", 20, mid - 32, { c: k.soft, size: 18 }); k.text("detector", 880, mid - 32, { align: "right", c: k.soft, size: 18 });
      k.text("gap " + s.g + " nm", cx + R + 40, cy + 70, { c: k.soft, size: 18 });
      /* where the arriving light ends up */
      k.text("leaves by the fibre: " + pct(q.T), 30, 462, { bold: true, size: 19 }); k.text("lost in the ring: " + pct(1 - q.T), 870, 462, { align: "right", bold: true, size: 19 });
      k.box(30, 472, 840, 22, k.violet); k.box(30, 472, 840 * Math.max(0, Math.min(1, q.T)), 22, k.gold);
    } });

  Lab("fig2", { h: 482, label: "The dip in the light left in the fibre",
    say: (s) => { const q = state(s.g, 0); return "Gap " + s.g + " nanometres. On the ring's own colour " + pct(q.T) + " of the light is left in the fibre. The dip is " + (q.k / MHZ).toFixed(1) + " megahertz wide, and the ring holds " + (100 * q.held / MOST).toFixed(0) + " percent of the most it can."; },
    find: [["Find a dip that touches zero.", (s) => state(s.g, 0).T < 0.001], ["Make a dip at least 5 times wider than the ring's own line.", (s) => state(s.g, 0).k / KI >= 5]],
    controls: [{ name: "g", label: "Gap", min: 0, max: 1200, step: 1, value: 800, show: (v) => v + " nm" }],
    draw(k, s) {
      const q = state(s.g, 0);
      const a = k.plot({ x: 60, y: 60, w: 500, h: 310, xr: [-30, 30], yr: [0, 1.04], xl: "colour (MHz from the ring's own)", yl: "left in the fibre", xt: [-30, -15, 0, 15, 30], yt: [0, 0.5, 1] });
      a.curve((d) => state(s.g, d).T, k.gold, 3.5, [], 600);
      const b = k.plot({ x: 640, y: 60, w: 230, h: 310, xr: [0, 1200], yr: [0, 1.04], xl: "gap (nm)", yl: "held in the ring", xt: [0, 541, 1200], yt: [0, 0.5, 1] });
      b.curve((g) => state(g, 0).held / MOST, k.violet);
      k.dot(b.X(s.g), b.Y(q.held / MOST), 9, k.violet);
      k.box(0, 434, 900, 48, k.wash); k.text("dip " + (q.k / MHZ).toFixed(1) + " MHz wide", 30, 465, { bold: true });
      k.text("the ring's own line: 1.9 MHz", 330, 463); k.text(word(q.ke), 870, 463, { align: "right" });
    } });
})();
