(function () {
  "use strict";
  /* a drop in water, 20 mm from the microphone. mu: how much light it swallows, per cm, near 800 nm */
  const CS = 1500, GAMMA = 0.2, R = 0.02, RHOC = 4.18e6;
  const MAT = [{ name: "blood", mu: 4.4 }, { name: "water", mu: 0.02 }, { name: "dilute ink", mu: 15 }];
  const p0 = (mu, F) => GAMMA * mu * 100 * F * 10;                                  // pascal; F in mJ/cm^2
  const atMic = (s) => p0(MAT[s.m].mu, +s.F) * (s.a / 1000) / (2 * R);
  const lasts = (s) => 2 * (s.a / 1000) / CS * 1e6;                                  // microseconds
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")", BLUE = (a) => "rgba(40, 110, 220, " + a.toFixed(3) + ")";
  const sig = (x) => x >= 100 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x >= 0.1 ? x.toFixed(2) : String(+x.toPrecision(1));
  const nice = (x) => { const e = Math.pow(10, Math.floor(Math.log10(x))); return [1, 2, 5, 10].map((v) => v * e).find((v) => v >= 1.15 * x); };
  const seeded = (seed) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const BITS = (() => { const r = seeded(3); return Array.from({ length: 220 }, () => { const q = Math.sqrt(r()), a = 2 * Math.PI * r(); return [q * Math.cos(a), q * Math.sin(a), r()]; }); })();
  const circle = (cx, cy, rad) => Array.from({ length: 49 }, (_, i) => [cx + rad * Math.cos(i * Math.PI / 24), cy + rad * Math.sin(i * Math.PI / 24)]);

  Lab("fig1", { h: 520, animate: true, warm: 1.6, label: "A flash warms a drop in a dish of water; a push and a pull run out to a microphone, and a screen draws them",
    say: (s) => "A drop of " + MAT[s.m].name + " " + (2 * s.a).toFixed(1) + " millimetres across, flashed with " + (+s.F).toFixed(1) + " millijoules on each square centimetre: the microphone feels " + sig(atMic(s)) + " pascals for " + lasts(s).toFixed(2) + " microseconds.",
    find: [["Make the sound last 1 µs or longer.", (s) => lasts(s) >= 1 - 1e-9], ["Make a drop of blood sound 50 Pa or more.", (s) => s.m === 0 && atMic(s) >= 50]],
    controls: [{ name: "m", label: "The drop", options: ["Blood", "Water", "Dilute ink"], value: 0 },
      { name: "a", label: "Its radius", min: 0.1, max: 1, step: 0.05, value: 0.5, show: (v) => (+v).toFixed(2) + " mm" },
      { name: "F", label: "Strength of the flash", min: 0.2, max: 5, step: 0.1, value: 1, show: (v) => (+v).toFixed(1) + " mJ/cm²" }],
    draw(k, s, t) {
      const q = (t % 3) / 3, flash = q < 0.12, run = Math.max(0, (q - 0.08) / 0.62);  // the sound reaches the microphone when run = 1
      const dx = 150, dy = 205, mx = 370, rd = 5 + 9 * s.a, col = [k.red, k.cyan, k.ink][s.m], al = [0.95, 0.45, 0.95][s.m];
      /* ---- the set-up ---- */
      k.box(30, 130, 400, 140, k.cyan, 0.13); k.line([[30, 120], [30, 270], [430, 270], [430, 120]], k.ink, 2.5); k.line([[30, 130], [430, 130]], k.cyan, 1.5);
      k.box(124, 40, 52, 28, k.gold, flash ? 1 : 0.6); k.line([[124, 40], [176, 40], [176, 68], [124, 68], [124, 40]], k.ink, 2);
      k.text("flash lamp", 184, 60, { c: k.soft, size: 16 });
      if (flash) for (const u of [-10, 0, 10]) k.line([[dx + u, 70], [dx + u * 0.3, dy - rd]], RED(0.4 + 0.12 * +s.F), 2.5);
      k.dot(dx, dy, rd, col);
      k.text("drop", dx, dy + rd + 22, { align: "center", c: k.soft, size: 16 });
      if (run > 0 && run < 1.25) { const rr = rd + run * (mx - dx - 14 - rd), lim = Math.min(Math.PI, rr > 62 ? Math.asin(62 / rr) : Math.PI); for (const side of [0, Math.PI]) if (side === 0 || rr < 62) k.line(Array.from({ length: 25 }, (_, i) => { const a = side - lim + i * lim / 12; return [dx + rr * Math.cos(a), dy + rr * Math.sin(a)]; }).filter(([x, y]) => x > 32 && x < 428 && y > 132 && y < 268), k.soft, 2); }
      k.box(mx - 8, dy - 12, 16, 24, k.ink); k.line([[mx, dy - 12], [mx, 112], [446, 112], [446, 327]], k.ink, 2);
      k.text("microphone", mx, dy + 40, { align: "center", c: k.soft, size: 16 }); k.text("for water", mx, dy + 58, { align: "center", c: k.soft, size: 16 });
      k.line([[dx, 252], [mx, 252]], k.soft, 1.5); for (const x of [dx, mx]) k.line([[x, 245], [x, 259]], k.soft, 1.5);
      k.text("20 mm of water", (dx + mx) / 2, 292, { align: "center", c: k.soft, size: 16 });
      Lab.parts.frame(k, [dx - rd - 4, dy - rd - 4, dx + rd + 4, dy + rd + 4], [466, 56], [466, 300]);
      /* ---- the drop, enlarged ---- */
      const zx = 678, zy = 180, base = 26 + 62 * s.a, big = base * (1 + 0.05 * Math.max(0, Math.min(1, q / 0.1)) * (q < 0.75 ? 1 : Math.max(0, 1 - (q - 0.75) / 0.25)));
      k.box(466, 56, 424, 244, k.paper); k.box(468, 58, 420, 240, k.cyan, 0.08);
      k.dot(zx, zy, big, s.m === 1 ? "rgba(120, 190, 230, 0.35)" : s.m === 0 ? "rgba(190, 40, 50, 0.32)" : "rgba(90, 90, 100, 0.3)");
      k.line(circle(zx, zy, big), col, 2);
      if (s.m === 0) for (let i = 0; i < 70; i++) { const [u, v] = BITS[i]; k.dot(zx + u * (big - 7), zy + v * (big - 7), 6.5, RED(0.85)); k.dot(zx + u * (big - 7), zy + v * (big - 7), 2.5, RED(0.45)); }
      if (s.m === 2) for (let i = 0; i < 220; i++) { const [u, v, w] = BITS[i]; k.dot(zx + u * (big - 3), zy + v * (big - 3), 1.2 + 1.6 * w, k.ink); }
      if (flash) k.line([[zx, 60], [zx, zy - big]], RED(0.9), 5);
      /* the pulse leaving: the push (red) runs ahead of the pull (blue), as thick as the drop is across; fainter for a weaker sound */
      const loud = Math.max(0.12, Math.min(1, (Math.log10(atMic(s)) + 2) / 4.5));
      if (run > 0 && run < 1.1) { const r1 = base + run * 150; k.g.save(); k.g.beginPath(); k.g.rect(468, 90, 420, 186); k.g.clip(); for (let i = 0; i < 10; i++) { const rr = r1 - (i / 10) * 2 * base; if (rr > big + 2 && rr < 250) k.line(circle(zx, zy, rr), i < 5 ? RED(loud * (1 - i / 6)) : BLUE(loud * ((i - 4) / 6)), 2); } k.g.restore(); }
      k.line([[466, 56], [890, 56], [890, 300], [466, 300], [466, 56]], k.ink, 2);
      k.text("the drop of " + MAT[s.m].name, zx, 38, { align: "center", bold: true, size: 20 });
      k.text("warms " + sig(MAT[s.m].mu * 100 * s.F * 10 / RHOC * 1000) + " thousandths of a degree", 478, 80, { size: 16 });
      k.text("push: red. pull: blue", 878, 290, { align: "right", c: k.soft, size: 15 });
      /* ---- the screen ---- */
      const peak = atMic(s), top = nice(peak), w = s.a / 1000 / CS * 1e6, T0 = R / CS * 1e6;
      k.box(30, 327, 860, 190, k.paper, 1); k.line([[30, 327], [890, 327], [890, 517], [30, 517], [30, 327]], k.ink, 2);
      const p = k.plot({ x: 110, y: 362, w: 690, h: 104, xr: [12, 15], yr: [-top, top], xt: [12, 13, 14, 15], yt: [-top, 0, top], yl: "screen: pressure at the microphone (Pa)" });
      const N = (x) => Math.abs(x - T0) < w ? peak * (T0 - x) / w : 0;
      k.line([[p.X(12), p.Y(0)], [p.X(15), p.Y(0)]], k.soft, 1, [5, 5]);
      p.curve(N, k.violet, 3, [], 900);
      k.text("µs after the flash", p.X(15), p.Y(-top) + 44, { align: "right", size: 15, c: k.soft });
      k.text("peak " + sig(peak) + " Pa", 880, 352, { align: "right", bold: true, size: 20 });
      k.text("lasts " + lasts(s).toFixed(2) + " µs", 880, 378, { align: "right", bold: true, size: 20 });
    } });

  /* ---- fig2: the same drop of blood, 1 mm across, with longer and longer flashes ---- */
  const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
  const H = 0.5e-3 / CS * 1e6;                                                      // half the pulse's length, µs
  const blurred = (t, sd) => { const phi = (z) => Math.exp(-z * z / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)), Phi = (z) => 0.5 * (1 + erf(z / (sd * Math.SQRT2))), lo = -H - t, hi = H - t; return -(sd * sd * (phi(lo) - phi(hi)) + t * (Phi(hi) - Phi(lo))) / H; };
  const ns = (v) => Math.pow(10, v), sdOf = (v) => ns(v) / 1000 / 2.3548;          // flash length (width at half height) to standard deviation, µs
  const kept = (v) => { const sd = sdOf(v); let m = 0; for (let i = 0; i <= 600; i++) m = Math.max(m, blurred(-H - 3 * sd + i * (H + 3 * sd) / 600, sd)); return Math.min(1, m); };
  const say = (v) => ns(v) < 10 ? ns(v).toFixed(1) + " ns" : ns(v) < 1000 ? ns(v).toFixed(0) + " ns" : (ns(v) / 1000).toFixed(1) + " µs";
  Lab("fig2", { h: 440, label: "The pulse from the same drop for longer and longer flashes: it is smeared out and grows fainter",
    say: (s) => "A flash " + say(s.v) + " long gives " + Math.round(100 * kept(s.v)) + " percent of the loudest peak.",
    find: [["Find the longest flash that still gives 90% of the peak.", (s) => kept(s.v) >= 0.9 && kept(+s.v + 0.05) < 0.9]],
    controls: [{ name: "v", label: "Length of the flash", min: 0, max: 4, step: 0.05, value: 1, show: (v) => say(v) }],
    draw(k, s) {
      const sd = sdOf(s.v), f = kept(s.v);
      const p = k.plot({ x: 90, y: 120, w: 760, h: 250, xr: [-2, 2], yr: [-1.15, 1.15], xt: [-2, -1, 0, 1, 2], yt: [-1, 0, 1], yl: "pressure, as a share of the sharpest" });
      k.line([[p.X(-2), p.Y(0)], [p.X(2), p.Y(0)]], k.soft, 1, [5, 5]);
      p.curve((t) => Math.abs(t) < H ? -t / H : 0, k.soft, 1.5, [5, 5], 900);
      p.curve((t) => blurred(t, sd), k.violet, 3.5, [], 600);
      k.text("µs from the middle of the pulse", p.X(2), p.Y(-1.15) + 48, { align: "right", size: 17, c: k.soft });
      /* the flash itself, drawn on the same time scale */
      const bar = (p.X(ns(s.v) / 1000) - p.X(0));
      k.box(p.X(0) - Math.min(760, bar) / 2, 52, Math.max(2, Math.min(760, bar)), 14, RED(0.8));
      k.text("the flash, on the same time scale: " + say(s.v), p.X(0), 36, { align: "center", bold: true, size: 20 });
      k.text("peak: " + (f < 0.01 ? "under 1" : Math.round(100 * f)) + "%", p.X(2), 100, { align: "right", bold: true, size: 22 });
    } });
})();
