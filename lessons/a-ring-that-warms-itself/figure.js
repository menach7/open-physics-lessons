(function () {
  "use strict";      // the set-up of figure 1 is in Lab.parts
  /* Colour x and warming are in half-widths of the line. y: light held in the ring, 1 at most. p: how far the line moves when y = 1.
     The steady state is y = 1 / (1 + (x - p y)^2). Longer waves are to the right. */
  const roots = (x, p) => {                                   // every steady y, smallest first
    const f = (y) => y * (1 + (x - p * y) ** 2) - 1, N = 600, out = [];
    for (let i = 0; i < N; i++) {
      let a = i / N, b = (i + 1) / N; if ((f(a) < 0) === (f(b) < 0)) continue;
      for (let j = 0; j < 40; j++) { const m = (a + b) / 2; if ((f(m) < 0) === (f(a) < 0)) a = m; else b = m; }
      out.push((a + b) / 2);
    }
    return out;
  };
  const LO = -4, HI = 12;
  const start = (s) => { s.x = s.way ? HI : LO; s.y = roots(s.x, s.p)[0]; s.tr[s.way] = [[s.x, s.y]]; s.jump[s.way] = null; };

  Lab("fig1", { h: 500, animate: true, label: "Light held in the ring while the laser's colour is swept",
    say: (s) => "Power " + s.p.toFixed(1) + ". Sweeping towards " + (s.way ? "shorter" : "longer") + " waves." + [0, 1].map((w) => (s.jump[w] === null ? "" : " Going to " + (w ? "shorter" : "longer") + " waves, it jumped at " + s.jump[w].toFixed(1) + ".")).join(""),
    find: [["Make a line that leans but does not jump.", (s) => s.p >= 1 && s.p < 1.54 && s.tr.some((t) => t.length > 1 && Math.abs(t[t.length - 1][0] - t[0][0]) > 15.9)], ["Get two jumps at two different places.", (s) => s.jump[0] !== null && s.jump[1] !== null && Math.abs(s.jump[0] - s.jump[1]) > 0.3]],
    controls: [{ name: "way", options: ["Sweep to longer waves", "Sweep to shorter waves"], value: 0 },
      { name: "p", label: "Power", min: 0, max: 10, step: 0.1, value: 4, show: (v) => v.toFixed(1) },
      { label: "Sweep again", press: (s) => start(s) }],
    change(s, name) { if (name !== "way") { s.tr = [[], []]; s.jump = [null, null]; } start(s); },
    step(s, dt) {
      const w = s.way, dir = w ? -1 : 1;
      for (let left = dt * 2.6; left > 1e-9 && (w ? s.x > LO : s.x < HI); ) {      // small steps, staying on the branch we are on
        const d = Math.min(0.02, left, w ? s.x - LO : HI - s.x); left -= d; s.x += dir * d;
        const all = roots(s.x, s.p), held = all.length === 3 ? [all[0], all[2]] : all;
        const y = held.reduce((best, v) => (Math.abs(v - s.y) < Math.abs(best - s.y) ? v : best));
        if (s.p > 1.54 && Math.abs(y - s.y) > 0.15) { s.jump[w] = s.x; s.tr[w].push([s.x, s.y]); }      // below 1.54 the curve never breaks, however steep
        s.y = y; s.tr[w].push([s.x, y]);
      }
    },
    draw(k, s, t) {
      Lab.parts.ringSetup(k, { x: 185, y: 228, R: 88, x0: 12, x1: 358, held: s.y, left: 1 - s.y, warm: Math.min(1, s.p * s.y / 5), wt: 4 * t });
      k.text("the ring's own line has moved", 185, 440, { align: "center", size: 19 }); k.text((s.p * s.y).toFixed(1) + " half-widths", 185, 466, { align: "center", bold: true });
      Lab.parts.frame(k, [91, 134, 279, 322], [392, 8], [392, 300]);
      k.line([[392, 8], [894, 8], [894, 492], [392, 492], [392, 8]], k.soft, 1.5);
      const a = k.plot({ x: 440, y: 112, w: 430, h: 292, xr: [LO, HI], yr: [0, 1.06], xl: "laser colour (half-widths from the cold line) →", xt: [-4, 0, 4, 8, 12], yt: [0, 0.5, 1] });
      a.curve((x) => 1 / (1 + x * x), k.line_, 2, [], 400);
      /* the whole steady curve, the part that cannot hold drawn dashed */
      const parts = []; let last = null;
      for (let i = 1; i <= 1200; i++) {                        // up the left side to the top, down the right side
        const u = i <= 600 ? (i / 600) ** 2 : ((1201 - i) / 600) ** 2, y = Math.max(1e-4, Math.min(1, u)), side = i <= 600 ? -1 : 1;
        const x = s.p * y + side * Math.sqrt(1 / y - 1), unstable = side > 0 && y < 1 && s.p > 1 / (2 * y * y * Math.sqrt(1 / y - 1));
        if (x < LO || x > HI) { last = null; continue; }
        const q = [a.X(x), a.Y(y)];
        if (!last || last.u !== unstable) { const from = last ? [last.q] : []; last = { u: unstable, p: from, q }; parts.push(last); }
        last.p.push(q); last.q = q;
      }
      for (const c of parts) if (c.p.length > 1) k.line(c.p, k.soft, 2, c.u ? [7, 7] : []);
      [0, 1].forEach((w) => { if (s.tr[w].length > 1) { k.g.globalAlpha = w === s.way ? 1 : 0.55; k.line(s.tr[w].map(([x, y]) => [a.X(x), a.Y(y)]), w ? k.cyan : k.violet, 4.5); k.g.globalAlpha = 1; } });
      k.line([[a.X(s.x), a.Y(0)], [a.X(s.x), a.Y(1.06)]], k.red, 1.5, [3, 5]);
      k.dot(a.X(s.x), a.Y(s.y), 10, k.red);
      k.text("light in the ring", 410, 36, { bold: true });
      k.text("to longer waves", 878, 36, { align: "right", c: k.violet, bold: true, size: 18 });
      k.text("to shorter waves", 878, 62, { align: "right", c: k.cyan, bold: true, size: 18 });
      k.text("thin grey: a cold ring", 410, 62, { c: k.soft, size: 18 });
    } });

  /* fig2: at one colour of the laser, the heat coming in and the heat going out, against how far the line has moved (u).
     du/dt = p / (1 + (x - u)^2) - u, in units of the time the ring takes to warm. */
  const P = 4, inHeat = (x, u) => P / (1 + (x - u) ** 2);
  const crossings = (x) => roots(x, P).map((y) => P * y);
  const holds = (x, u) => 2 * P * (x - u) / (1 + (x - u) ** 2) ** 2 < 1;          // heat in rises more slowly than heat out
  const settle = (s) => { const c = crossings(s.x), i = c.length === 3 ? s.at : 0; s.u = c[i]; s.from = c[i]; s.moving = false; };
  const nudge = (s, way) => {
    const c = crossings(s.x), near = Math.min(0.3, ...c.filter((v) => Math.abs(v - s.from) > 1e-3).map((v) => 0.45 * Math.abs(v - s.from)));
    s.u = s.from + way * near; s.moving = true; s.end = ""; s.loose = !holds(s.x, s.from);      // did it start where it cannot hold?
  };
  Lab("fig2", { h: 440, animate: true, label: "Heat coming in and heat going out",
    say: (s) => { const c = crossings(s.x); return (c.length === 3 ? "Three crossings. The lowest and the highest hold, the middle one does not." : "One crossing. It holds.") + (s.end ? " " + s.end : ""); },
    find: [["Nudge the ring from the crossing that does not hold, and watch it run away.", (s) => s.loose && s.end === "It ran away to another crossing."], ["Nudge the ring and watch it come back.", (s) => s.end === "It came back."]],
    controls: [{ name: "x", label: "Laser colour", min: -1, max: 6, step: 0.05, value: 3.2, show: (v) => v.toFixed(2).replace("-", "−") + " half-widths" },
      { name: "at", label: "Start at", options: ["lowest", "middle", "highest"], value: 0, when: (s) => crossings(s.x).length === 3 },
      { label: "Nudge warmer", press: (s) => nudge(s, 1) }, { label: "Nudge colder", press: (s) => nudge(s, -1) }],
    change(s) { s.end = ""; settle(s); },
    step(s, dt) {
      if (!s.moving) return;
      for (let i = 0; i < 20; i++) s.u += (inHeat(s.x, s.u) - s.u) * dt * 3 / 20;
      const rate = inHeat(s.x, s.u) - s.u, c = crossings(s.x), to = c.find((v) => Math.abs(v - s.u) < 0.004);
      if (to !== undefined && Math.abs(rate) < 0.02 && holds(s.x, to)) { s.moving = false; s.u = to; s.end = Math.abs(to - s.from) < 0.01 ? "It came back." : "It ran away to another crossing."; s.from = to; if (c.length === 3) s.at = c.indexOf(to); }
    },
    draw(k, s) {
      const a = k.plot({ x: 70, y: 84, w: 800, h: 284, xr: [0, 4.4], yr: [0, 4.4], xl: "how far the line has moved (half-widths): warmer →", yl: "heat per second", xt: [0, 1, 2, 3, 4], yt: [0, 2, 4] });
      a.curve((u) => inHeat(s.x, u), k.violet, 3.5, [], 400);
      a.curve((u) => u, k.gold, 3.5);
      const c = crossings(s.x);
      for (const u of c) { if (holds(s.x, u)) k.dot(a.X(u), a.Y(u), 9, k.ink); else { k.dot(a.X(u), a.Y(u), 9, k.paper); k.ring(a.X(u), a.Y(u), 9, k.ink, 3); } }
      const rate = inHeat(s.x, s.u) - s.u;
      k.line([[a.X(s.u), a.Y(s.u)], [a.X(s.u), a.Y(inHeat(s.x, s.u))]], k.red, 3);
      k.dot(a.X(s.u), a.Y(s.u), 6, k.red);
      if (s.moving && Math.abs(rate) > 0.02) k.arrow(a.X(s.u), a.Y(0) - 14, a.X(s.u) + (rate > 0 ? 46 : -46), a.Y(0) - 14, k.red, 3);
      k.text("heat in (from the light)", 70, 34, { c: k.violet, bold: true });
      k.text("heat out", 340, 34, { c: k.gold, bold: true });
      k.text("● holds    ○ does not", 870, 34, { align: "right" });
      k.text(s.moving ? (rate > 0 ? "more in than out: warming" : "more out than in: cooling") : s.end || (c.length === 3 ? "three crossings" : "one crossing"), 870, 62, { align: "right", c: k.soft, size: 18 });
    } });
})();
