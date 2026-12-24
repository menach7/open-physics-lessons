(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const LEN = 4;      // metres of line; at 100 MHz a wave in it is 2 m long
  const ends = [{ name: "short", g: -1, back: ["all of it,", "turned over"] }, { name: "open", g: 1, back: ["all of it,", "the same way up"] },
    { name: "50 Ω", g: 0, back: ["nothing"] }, { name: "150 Ω", g: 0.5, back: ["half of it,", "the same way up"] }];
  /* the two waves at x metres from the source, at the moment w; a wave that runs right is cos(kx - wt), and k is pi for each metre */
  const out = (x, w) => Math.cos(Math.PI * x - w), echo = (g, x, w) => g * Math.cos(Math.PI * (2 * LEN - x) - w);
  const swing = (g, x) => Math.sqrt(Math.max(0, 1 + g * g + 2 * g * Math.cos(2 * Math.PI * (LEN - x))));      // how far the sum swings at x

  Lab("fig1", { h: 482, foot: true, animate: true, label: "A source, a line with a slot and a probe on a slide, and an end piece; the running wave, its echo and their sum at the probe; and the voltage all along the line",
    say: (s) => "The end is " + ends[+s.e].name + ". The probe, " + (+s.x).toFixed(2) + " metres along, reads " + swing(ends[+s.e].g, +s.x).toFixed(2) + " times the wave going out.",
    find: [["With a short or an open end, find two quiet places next to each other: put the probe on one, then on the other.", (s) => (s.found || []).some((a) => s.found.some((b) => Math.abs(Math.abs(a - b) - 1) < 0.06))],
      ["Make the meter read the same everywhere, and move the probe to see.", (s) => +s.e === 2 && Math.abs(s.x - s.from) >= 0.5]],
    controls: [{ name: "e", label: "The end", options: ends.map((x) => x.name), value: 0 },
      { name: "x", label: "Probe at", min: 0, max: LEN, step: 0.05, value: 2.3, show: (v) => (+v).toFixed(2) + " m" }],
    change: (s, name) => { if (name === "e" || name === "") { s.found = []; s.from = +s.x; } if (swing(ends[+s.e].g, +s.x) < 0.08) s.found.push(+s.x); },
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const e = +s.e, g = ends[e].g, x = +s.x, w = 2.4 * t, A = swing(g, x), Y = 130, X = (m) => 110 + 120 * m, P = X(x);
      /* ---- the set-up ---- */
      k.box(20, Y - 24, 70, 48, k.paper); k.line([[20, Y - 24], [90, Y - 24], [90, Y + 24], [20, Y + 24], [20, Y - 24]], k.ink, 2);
      k.text("100", 55, Y - 3, { align: "center", size: 15 }); k.text("MHz", 55, Y + 15, { align: "center", size: 15 });
      k.line([[90, Y], [110, Y]], GOLD, 3); for (const q of [-12, 12]) k.line([[90, Y + q], [110, Y + q]], k.soft, 3);
      Lab.parts.coax(k, 110, 590, Y, 12);
      for (let px = 122; px < 578; px += 14) k.line([[px, Y - 12], [px + 6, Y - 12]], k.paper, 4);      // the slot in the top of the shield
      k.text("source", 55, Y + 46, { align: "center", c: k.soft, size: 16 }); k.text("a line with a slot, and a probe on a slide", 320, 24, { align: "center", c: k.soft, size: 16 });
      if (e === 0) { k.line([[590, Y - 12], [604, Y - 12], [604, Y + 12], [590, Y + 12]], k.ink, 3); k.line([[590, Y], [604, Y]], k.ink, 3); }
      if (e >= 2) { k.line([[590, Y], [606, Y], [606, Y + 10]], k.ink, 2.5); k.line([[598, Y + 10], [614, Y + 10], [614, Y + 36], [598, Y + 36], [598, Y + 10]], k.ink, 2); k.line([[606, Y + 36], [606, Y + 44], [580, Y + 44], [580, Y + 12]], k.ink, 2.5); }
      k.text(ends[e].name, 624, Y + 5, { size: 17, bold: true });
      /* the probe and its meter */
      k.box(P - 16, Y - 24, 32, 12, k.ink); k.line([[P, Y - 12], [P, Y - 3]], k.ink, 2.5); k.line([[P, Y - 42], [P, Y - 24]], k.ink, 2);
      k.box(P - 28, Y - 86, 56, 44, k.paper); k.line([[P - 28, Y - 86], [P + 28, Y - 86], [P + 28, Y - 42], [P - 28, Y - 42], [P - 28, Y - 86]], k.ink, 2);
      const a = (-60 + 60 * A) * Math.PI / 180; k.line([[P, Y - 48], [P + 30 * Math.sin(a), Y - 48 - 30 * Math.cos(a)]], RED, 2.5);
      Lab.parts.frame(k, [P - 14, Y - 20, P + 14, Y + 8], [680, 20], [680, 205]);
      /* ---- at the probe ---- */
      k.box(680, 20, 205, 185, k.paper); k.line([[680, 20], [885, 20], [885, 205], [680, 205], [680, 20]], k.ink, 2);
      k.text("at the probe, now", 782, 42, { align: "center", bold: true, size: 17 });
      const rows = [["going out", out(x, w), RED], ["echo coming back", echo(g, x, w), CYAN], ["the two added", out(x, w) + echo(g, x, w), k.ink]];
      rows.forEach(([name, v, c], i) => { const y = 66 + 46 * i;
        k.text(name, 782, y, { align: "center", c: k.soft, size: 15 }); k.line([[692, y + 16], [872, y + 16]], k.line_, 1.5);
        k.box(782 + Math.min(0, 45 * v), y + 10, Math.abs(45 * v), 12, c); k.line([[782, y + 7], [782, y + 25]], k.soft, 2);
        if (i === 2) for (const q of [-45 * A, 45 * A]) k.line([[782 + q, y + 6], [782 + q, y + 26]], k.ink, 2); });
      /* ---- all along the line ---- */
      const p = k.plot({ x: 110, y: 254, w: 480, h: 164, xr: [0, LEN], yr: [-2.2, 2.2], xt: [0, 1, 2, 3, 4], yt: [-2, -1, 0, 1, 2], xl: "distance along the line (m)", yl: "voltage (1 = the wave going out)" });
      for (const q of [1, -1]) k.line(Array.from({ length: 241 }, (_, i) => { const m = LEN * i / 240; return [p.X(m), p.Y(q * swing(g, m))]; }), k.ink, 1.5, [6, 5]);
      k.line(Array.from({ length: 241 }, (_, i) => { const m = LEN * i / 240; return [p.X(m), p.Y(out(m, w) + echo(g, m, w))]; }), RED, 3);
      k.line([[p.X(x), p.Y(-2.2)], [p.X(x), p.Y(2.2)]], k.soft, 1.5); k.dot(p.X(x), p.Y(out(x, w) + echo(g, x, w)), 6, k.ink);
      k.text("red: now", 624, 282, { size: 16, c: k.soft }); k.text("dashed: how far", 624, 308, { size: 16, c: k.soft }); k.text("it ever swings", 624, 330, { size: 16, c: k.soft });
      k.text("what comes back:", 624, 370, { size: 16, c: k.soft }); ends[e].back.forEach((line, i) => k.text(line, 624, 394 + 22 * i, { size: 17, bold: true }));
      k.foot("the meter reads " + A.toFixed(2), "largest " + (1 + Math.abs(g)).toFixed(1) + ", smallest " + (1 - Math.abs(g)).toFixed(1));
    } });

  /* ---- fig2: any end: a resistance in series with a coil or a capacitor ---- */
  const bounce = (s) => { const R = +s.R, X = +s.X, a = R - 50, c = R + 50, d = c * c + X * X, re = (a * c + X * X) / d, im = 100 * X / d; return { m: Math.hypot(re, im), th: Math.atan2(im, re) }; };
  const quiet = (q) => (((q.th + Math.PI) / (2 * Math.PI)) % 1 + 1) % 1;      // metres from the end to the first quiet place
  Lab("fig2", { h: 405, foot: true, label: "A line ending in a resistance and a coil or capacitor, and how far the voltage and the current swing at each place",
    say: (s) => { const q = bounce(s); return q.m < 0.02 ? "The voltage swings the same everywhere." : "The echo is " + Math.round(100 * q.m) + " percent as high; the first quiet place is " + quiet(q).toFixed(2) + " metres from the end."; },
    find: [["Start from 150 Ω and no coil. Move the pattern sideways, but keep the echo at about 50%.", (s) => { const q = bounce(s); return Math.abs(q.m - 0.5) < 0.025 && Math.abs(quiet(q) - 0.5) > 0.08; }],
      ["With no resistance, use a coil or a capacitor to make zeros where a short would not.", (s) => +s.R === 0 && Math.abs(+s.X) >= 25]],
    controls: [{ name: "R", label: "Resistance", min: 0, max: 500, step: 5, value: 150, show: (v) => v + " Ω" },
      { name: "X", label: "Coil or capacitor", min: -100, max: 100, step: 5, value: 0, show: (v) => (+v === 0 ? "none" : +v > 0 ? "coil, " + v + " Ω" : "capacitor, " + -v + " Ω") }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const q = bounce(s), R = +s.R, X = +s.X, Y = 50;
      for (const d of [-10, 10]) k.line([[80, Y + d], [560, Y + d]], d < 0 ? GOLD : k.soft, 3);
      k.text("50 Ω line", 320, Y - 24, { align: "center", c: k.soft, size: 16 });
      k.line([[560, Y - 10], [600, Y - 10]], k.ink, 2.5); k.line([[600, Y - 20], [650, Y - 20], [650, Y], [600, Y], [600, Y - 20]], k.ink, 2);
      k.text(R + " Ω", 625, Y - 30, { align: "center", size: 16 });
      k.line([[650, Y - 10], [690, Y - 10]], k.ink, 2.5);
      if (X > 0) for (let j = 0; j < 4; j++) k.line(Array.from({ length: 13 }, (_, n) => [690 + 14 * j + 7 * (1 - Math.cos(Math.PI * n / 12)), Y - 10 - 10 * Math.sin(Math.PI * n / 12)]), k.ink, 2.5);
      else if (X < 0) { k.line([[690, Y - 10], [712, Y - 10]], k.ink, 2.5); for (const px of [712, 724]) k.line([[px, Y - 24], [px, Y + 4]], k.ink, 3); k.line([[724, Y - 10], [746, Y - 10]], k.ink, 2.5); }
      else k.line([[690, Y - 10], [746, Y - 10]], k.ink, 2.5);
      if (X !== 0) k.text(X > 0 ? "coil" : "capacitor", 718, Y - 34, { align: "center", size: 16 });
      k.line([[746, Y - 10], [780, Y - 10], [780, Y + 26], [540, Y + 26], [540, Y + 10]], k.ink, 2.5);
      const p = k.plot({ x: 80, y: 140, w: 780, h: 200, xr: [0, LEN], yr: [0, 2.2], xt: [0, 1, 2, 3, 4], yt: [0, 1, 2], xl: "distance along the line (m)", yl: "how far it swings" });
      const row = (sign) => Array.from({ length: 321 }, (_, i) => { const x = LEN * i / 320; return [p.X(x), p.Y(Math.sqrt(Math.max(0, 1 + q.m * q.m + sign * 2 * q.m * Math.cos(q.th - 2 * Math.PI * (LEN - x)))))]; });
      k.line(row(1), RED, 3.5); k.line(row(-1), CYAN, 2.5, [7, 5]);
      k.line([[520, 120], [550, 120]], RED, 3.5); k.text("voltage", 558, 126, { size: 16 }); k.line([[660, 120], [690, 120]], CYAN, 2.5, [7, 5]); k.text("current × 50 Ω", 698, 126, { size: 16 });
      if (q.m < 0.02) k.foot("the same everywhere", "nothing comes back");
      else k.foot("echo " + Math.round(100 * q.m) + "% as high", "largest ÷ smallest: " + (q.m > 0.999 ? "endless" : ((1 + q.m) / (1 - q.m)).toFixed(1)), "quiet " + quiet(q).toFixed(2) + " m from the end");
    } });
})();
