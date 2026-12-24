(function () {
  "use strict";
  /* a helium-neon laser: the neon line is a bell about 1.5 GHz wide; gain and loss are counted in units of the loss */
  const W = 1.51, LAM = 633e-9, C = 299792458;
  const spacing = (L) => C / (2 * L / 100) / 1e9;                                        // GHz, L in cm
  const bell = (f) => Math.exp(-4 * Math.LN2 * (f / W) ** 2);
  /* the colours that fit: a mirror moved outwards makes the way longer, so every tooth slides to a lower frequency */
  const teeth = (L, move, span) => { const sp = spacing(L), out = []; for (let m = -60; m <= 60; m++) { const f = m * sp - move / 316 * sp; if (Math.abs(f) <= span) out.push(f); } return out; };
  const lasing = (s, L) => teeth(L, +s.move, 3).filter((f) => +s.r * bell(f) > 1.001);
  const colour = (f) => (f > 0.02 ? "rgb(110, 90, 230)" : f < -0.02 ? "rgb(225, 60, 80)" : "rgb(140, 140, 170)");
  const words = (n) => (n === 0 ? "no colour: the laser is dark" : n === 1 ? "1 colour" : n + " colours");

  Lab("fig1", { h: 560, animate: true, label: "A gas tube between two mirrors and a colour meter; the waves that fit between the mirrors; and the gain, the loss and the colours that fit",
    say: (s) => "Mirrors " + s.L + " centimetres apart, gain " + (+s.r).toFixed(2) + " times the loss: " + words(lasing(s, +s.L).length) + ".",
    find: [["Make the laser shine in exactly one colour.", (s) => lasing(s, +s.L).length === 1],
      ["Make it shine in exactly four colours.", (s) => lasing(s, +s.L).length === 4]],
    controls: [{ name: "L", label: "Mirrors apart", min: 5, max: 60, step: 1, value: 30, show: (v) => v + " cm" },
      { name: "move", label: "Mirror moved out", min: 0, max: 316, step: 2, value: 0, show: (v) => v + " nm" },
      { name: "r", label: "Gain ÷ loss", min: 0.5, max: 3, step: 0.05, value: 2, show: (v) => (+v).toFixed(2) }],
    draw(k, s, t) {
      const L = +s.L, run = lasing(s, L), Y = 110, len = 90 + 8.5 * L, x0 = 56, x1 = x0 + len, sp = spacing(L), on = run.length > 0;
      /* ---- the set-up ---- */
      k.box(x0 + 8, Y - 20, len - 16, 40, "rgba(240, 90, 60, " + (+s.r > 0.6 ? 0.35 : 0.12) + ")"); k.line([[x0 + 8, Y - 20], [x1 - 8, Y - 20], [x1 - 8, Y + 20], [x0 + 8, Y + 20], [x0 + 8, Y - 20]], k.ink, 1.5);
      k.text("gas tube", x0 + len / 2 + 30, Y - 46, { align: "center", c: k.soft, size: 16 });
      k.box(x0 - 14, Y - 34, 12, 68, k.ink); k.text("mirror", x0 - 8, Y - 46, { align: "center", c: k.soft, size: 16 });
      const mx = x1 + 2 + 6 * +s.move / 316; k.box(mx, Y - 34, 12, 68, k.ink); k.line([[mx + 12, Y], [mx + 34, Y]], k.soft, 5); k.ring(mx + 41, Y, 8, k.soft, 3);
      k.text("mirror on a fine screw", Math.max(240, Math.min(mx + 6, 610)), Y - 70, { align: "center", c: k.soft, size: 16 });
      if (on) { k.line([[x0, Y], [x1, Y]], k.red, 4); k.line([[mx + 14, Y - 9], [720, Y - 9]], k.red, 2.5); }
      k.box(720, Y - 60, 156, 100, "#12131a");
      for (const f of run) { const h = 8 + 80 * Math.min(1, (+s.r * bell(f) - 1) / 2); k.box(798 + 34 * f - 2, Y + 36 - h, 4, h, colour(f)); }
      k.text("colour meter", 798, Y + 62, { align: "center", c: k.soft, size: 16 });
      const fl = x0 - 16, fr = mx + 14;      // the panel shows the whole way from mirror to mirror, so the frame holds both mirrors
      k.line([[fl, Y - 38], [fr, Y - 38], [fr, Y + 38], [fl, Y + 38], [fl, Y - 38]], k.ink, 2); k.line([[fl, Y + 38], [20, 236]], k.soft, 1.5); k.line([[fr, Y + 38], [330, 236]], k.soft, 1.5);
      /* ---- the waves that fit ---- */
      k.box(20, 236, 310, 306, k.paper); k.line([[20, 236], [330, 236], [330, 542], [20, 542], [20, 236]], k.ink, 2);
      k.text("the waves that fit", 175, 262, { align: "center", bold: true, size: 17 });
      k.box(38, 278, 6, 210, k.ink); k.box(306, 278, 6, 210, k.ink);
      const show = run.slice().sort((a, b) => Math.abs(a) - Math.abs(b)).slice(0, 4).sort((a, b) => a - b);
      show.forEach((f, i) => { const y = 304 + 52 * i, n = 6 + Math.round((f - show[0]) / sp), pts = [], beat = Math.cos(t * 5 + i);
        for (let q = 0; q <= 262; q += 3) pts.push([44 + q, y - 19 * beat * Math.sin(Math.PI * n * q / 262)]); k.line(pts, colour(f), 2.5); });
      if (!on) k.text("none grows", 175, 386, { align: "center", c: k.soft, size: 17 });
      if (run.length > 4) k.text("(four of them are drawn)", 175, 508, { align: "center", c: k.soft, size: 15 });
      k.text("really " + (Math.round(2 * L / 100 / LAM / 1000) * 1000).toLocaleString("en-US").replace(/,/g, " ") + " loops, not a handful", 175, 532, { align: "center", c: k.soft, size: 14 });
      /* ---- gain, loss and the comb ---- */
      const g = k.plot({ x: 410, y: 268, w: 460, h: 196, xr: [-2.5, 2.5], yr: [0, 3.2], xt: [-2, -1, 0, 1, 2], yt: [0, 1, 2, 3], xl: "frequency, GHz from the middle of the line", yl: "gain ÷ loss" });
      for (const f of teeth(L, +s.move, 2.5)) k.line([[g.X(f), g.Y(0)], [g.X(f), g.Y(0.35)]], k.soft, 2);
      g.curve((f) => +s.r * bell(f), "rgb(235, 130, 40)", 3, null, 300);
      k.line([[g.X(-2.5), g.Y(1)], [g.X(2.5), g.Y(1)]], k.ink, 2, [7, 5]); k.text("loss", g.X(2.45), g.Y(1) - 8, { align: "right", size: 16 });
      k.text("gas gain", g.X(-2.4), g.Y(2.85), { size: 16, c: k.soft });
      for (const f of run) { k.line([[g.X(f), g.Y(0)], [g.X(f), g.Y(+s.r * bell(f))]], colour(f), 4); k.dot(g.X(f), g.Y(+s.r * bell(f)), 5, colour(f)); }
      k.text(words(run.length), 640, 550, { align: "center", bold: true, size: 21 });
    } });

  /* ---- fig2: what the light does to the gain ---- */
  const L2 = 30, hole = (x) => 1 / (1 + (2 * x / 0.12) ** 2);
  const state = (s) => { const all = teeth(L2, +s.move, 3), r = +s.r, above = all.filter((f) => r * bell(f) > 1.001);
    if (!above.length) return { run: [], gain: (f) => r * bell(f) };
    if (s.kind === 0) { const best = above.reduce((a, b) => (bell(b) > bell(a) ? b : a)); return { run: [best], gain: (f) => bell(f) / bell(best) }; }
    const d = above.map((f) => r * bell(f) - 1);
    for (let n = 0; n < 30; n++) above.forEach((f, i) => { d[i] = Math.max(0, r * bell(f) - 1 - above.reduce((v, q, j) => v + (j === i ? 0 : d[j] * hole(f - q)), 0)); });
    return { run: above, gain: (f) => r * bell(f) - above.reduce((v, q, j) => v + d[j] * hole(f - q), 0) }; };
  Lab("fig2", { h: 420, label: "The gain before and after the laser light has used it, for atoms that are all alike and for a gas",
    say: (s) => (s.kind ? "A gas" : "All atoms alike") + ", pumping " + (+s.r).toFixed(2) + ": " + words(state(s).run.length) + ".",
    find: [["With all atoms alike, pump to 2.5 or more, and count the colours.", (s) => s.kind === 0 && +s.r >= 2.5],
      ["In the gas, burn exactly three holes.", (s) => s.kind === 1 && state(s).run.length === 3]],
    controls: [{ name: "kind", label: "The atoms", options: ["All alike", "A gas: each its own speed"], value: 0 },
      { name: "r", label: "Pumping", min: 0.5, max: 3, step: 0.05, value: 1, show: (v) => (+v).toFixed(2) },
      { name: "move", label: "Mirror moved out", min: 0, max: 316, step: 2, value: 40, show: (v) => v + " nm" }],
    draw(k, s) {
      const r = +s.r, st = state(s);
      const g = k.plot({ x: 80, y: 44, w: 780, h: 248, xr: [-2, 2], yr: [0, 3.2], xt: [-2, -1, 0, 1, 2], yt: [0, 1, 2, 3], xl: "frequency, GHz from the middle of the line", yl: "gain ÷ loss" });
      for (const f of teeth(L2, +s.move, 2)) k.line([[g.X(f), g.Y(0)], [g.X(f), g.Y(0.25)]], k.soft, 2);
      g.curve((f) => r * bell(f), k.soft, 2, [6, 5], 400);
      g.curve(st.gain, "rgb(235, 130, 40)", 3.5, null, 800);
      k.line([[g.X(-2), g.Y(1)], [g.X(2), g.Y(1)]], k.ink, 2, [7, 5]); k.text("loss", g.X(1.96), g.Y(1) - 8, { align: "right", size: 16 });
      for (const f of st.run) { k.line([[g.X(f), g.Y(0)], [g.X(f), g.Y(1)]], colour(f), 4); k.dot(g.X(f), g.Y(1), 6, colour(f)); }
      k.text(words(st.run.length), 450, 382, { align: "center", bold: true, size: 22 });
      k.text("grey dashes: the gain with no laser light. orange: what is left while it shines", 450, 408, { align: "center", c: k.soft, size: 16 });
    } });
})();
