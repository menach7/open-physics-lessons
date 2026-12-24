(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const PI = Math.PI;
  /* ---- fig1: a string pulled aside at p (a share of its length), height 1, taken apart into sin(n pi x) ---- */
  const size = (n, p) => 2 * Math.sin(n * PI * p) / (n * n * PI * PI * p * (1 - p));
  const pulled = (x, p) => (x < p ? x / p : (1 - x) / (1 - p));
  const sum = (x, p, N) => { let v = 0; for (let n = 1; n <= N; n++) v += size(n, p) * Math.sin(n * PI * x); return v; };
  const worst = (p, N) => { let m = 0; for (let i = 0; i <= 200; i++) { const x = i / 200; m = Math.max(m, Math.abs(sum(x, p, N) - pulled(x, p))); } return Math.max(m, Math.abs(sum(p, p, N) - 1)); };
  const near0 = (v) => Math.abs(v) < 5e-4;

  Lab("fig1", { h: 562, foot: true, label: "A guitar with a finger pulling a string aside; the sizes of the simple waves; and the string taken apart into simple waves and added up again",
    say: (s) => "The string is pulled " + Math.round(100 * s.p) + " percent of the way along. The second simple wave has size " + size(2, +s.p).toFixed(2) + ". The first " + s.N + " waves together are within " + (100 * worst(+s.p, +s.N)).toFixed(1) + " percent of the shape.",
    find: [["Pull where the second simple wave is left out.", (s) => near0(size(2, +s.p))],
      ["With the finger in the middle, add waves until the sum is less than 2 percent off everywhere.", (s) => Math.abs(s.p - 0.5) < 0.01 && worst(+s.p, +s.N) < 0.02]],
    controls: [{ name: "p", label: "Pull here", min: 0.05, max: 0.95, step: 0.05, value: 0.2, show: (v) => Math.round(100 * v) + "% along" },
      { name: "N", label: "Waves added", min: 1, max: 30, step: 1, value: 4, show: (v) => "1 to " + v }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const p = +s.p, N = +s.N, Y = 110, X = (u) => 120 + 500 * u;
      /* ---- the guitar ---- */
      const oval = (cx, rx, ry) => Array.from({ length: 49 }, (_, i) => [cx + rx * Math.cos(PI * i / 24), Y + ry * Math.sin(PI * i / 24)]);
      k.area(oval(470, 70, 62), k.wash); k.line(oval(470, 70, 62), k.soft, 2); k.area(oval(590, 90, 82), k.wash); k.line(oval(590, 90, 82), k.soft, 2); k.area(oval(520, 80, 58), k.wash);
      k.box(96, Y - 12, 320, 24, k.wash); k.line([[96, Y - 12], [406, Y - 12]], k.soft, 2); k.line([[96, Y + 12], [406, Y + 12]], k.soft, 2);
      k.ring(490, Y, 26, k.soft, 2);
      for (const u of [0, 1]) k.line([[X(u), Y - 14], [X(u), Y + 14]], k.ink, 5);
      k.line([[X(0), Y], [X(p), Y - 40], [X(1), Y]], GOLD, 3.5); k.line([[X(0), Y], [X(1), Y]], k.soft, 1.5, [4, 5]);
      k.dot(X(p), Y - 46, 9, RED); k.text("finger", X(p), Y - 62, { align: "center", size: 16 });
      /* ---- the sizes ---- */
      k.text("size of each simple wave", 790, 34, { align: "center", bold: true, size: 16 });
      k.line([[700, 118], [884, 118]], k.soft, 1.5);
      for (let n = 1; n <= 8; n++) { const x = 690 + 22 * n, v = size(n, p);
        k.box(x, 118 - Math.max(0, 70 * v), 14, Math.abs(70 * v), v < 0 ? CYAN : RED); k.text(n, x + 7, 170, { align: "center", c: k.soft, size: 15 }); }
      k.text("below the line: upside down", 790, 196, { align: "center", c: k.soft, size: 15 });
      /* ---- the string taken apart ---- */
      k.line([[108, Y - 84], [632, Y - 84], [632, Y + 18], [108, Y + 18], [108, Y - 84]], k.ink, 1.5); k.line([[108, Y + 18], [20, 262]], k.soft, 1.5); k.line([[632, Y + 18], [660, 262]], k.soft, 1.5);
      k.box(20, 262, 865, 290, k.paper); k.line([[20, 262], [885, 262], [885, 552], [20, 552], [20, 262]], k.ink, 2);
      k.text("the string, taken apart", 452, 286, { align: "center", bold: true, size: 17 });
      for (let n = 1; n <= 5; n++) { const y = 318 + 52 * (n - 1), v = size(n, p);
        k.text("wave " + n, 34, y + 5, { size: 16 }); k.line([[120, y], [360, y]], k.line_, 1.5);
        k.line(Array.from({ length: 121 }, (_, i) => [120 + 2 * i, y - 26 * v * Math.sin(n * PI * i / 120)]), n <= N ? k.ink : k.soft, n <= N ? 2.5 : 1, n <= N ? [] : [3, 4]);
        k.text(near0(v) ? "none" : v.toFixed(v > 0.1 || v < -0.1 ? 2 : 3), 438, y + 5, { align: "right", size: 16, bold: near0(v) }); }
      const bx = (u) => 480 + 380 * u, by = (v) => 500 - 150 * v;
      k.line([[480, 500], [860, 500]], k.soft, 1.5);
      k.line([[bx(0), by(0)], [bx(p), by(1)], [bx(1), by(0)]], GOLD, 7);
      k.line(Array.from({ length: 191 }, (_, i) => [bx(i / 190), by(sum(i / 190, p, N))]), k.ink, 2.5);
      k.text(N === 1 ? "wave 1 alone" : "waves 1 to " + N + " added", 670, 532, { align: "center", size: 16 });
      k.text("gold: the pulled string", 670, 312, { align: "center", c: k.soft, size: 15 });
      const off = 100 * worst(p, N); k.foot("the sum is within " + off.toFixed(off > 1.9 && off < 2.1 ? 2 : 1) + "% of the shape", "wave 2: " + (near0(size(2, p)) ? "none" : size(2, p).toFixed(2)));
    } });

  /* ---- fig2: a copper rod of 10 cm, warm in its middle half, its ends held cold ---- */
  const TAU = 0.01 / (PI * PI * 1.11e-4);      // seconds for the first wave to fall to 1/e
  const part = (n) => 2 / (n * PI) * (Math.cos(n * PI / 4) - Math.cos(3 * n * PI / 4));
  const now = (n, t) => part(n) * Math.exp(-n * n * t / TAU);
  const temp = (x, t) => { if (t === 0) return x >= 0.25 && x <= 0.75 ? 1 : 0; let v = 0; for (let n = 1; n < 200; n++) v += now(n, t) * Math.sin(n * PI * x); return v; };
  const rest = (t) => Math.max(...[3, 5, 7, 9].map((n) => Math.abs(now(n, t)))) / now(1, t);
  Lab("fig2", { h: 427, foot: true, label: "The temperature along a copper rod warm in the middle, and the size left of each simple wave",
    say: (s) => "After " + (+s.t).toFixed(1) + " seconds the middle of the rod is at " + temp(0.5, +s.t).toFixed(2) + " of its first temperature; the largest other wave is " + (100 * rest(+s.t)).toFixed(1) + " percent of the first.",
    find: [["Wait until only one wave is left: all the others under 1 percent of it.", (s) => rest(+s.t) < 0.01]],
    controls: [{ name: "t", label: "Time", min: 0, max: 20, step: 0.1, value: 0, show: (v) => (+v).toFixed(1) + " s" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const t = +s.t;
      k.box(80, 24, 500, 22, k.wash); for (let i = 0; i < 50; i++) k.box(80 + 10 * i, 24, 10, 22, RED, Math.max(0, Math.min(1, temp((i + 0.5) / 50, t)))); k.line([[80, 24], [580, 24], [580, 46], [80, 46], [80, 24]], k.ink, 2);
      for (const x of [56, 580]) { k.box(x, 18, 24, 34, CYAN, 0.6); k.text("ice", x + 12, 72, { align: "center", c: k.soft, size: 15 }); }
      k.text("copper rod, 10 cm", 330, 72, { align: "center", c: k.soft, size: 15 });
      const p = k.plot({ x: 80, y: 120, w: 500, h: 230, xr: [0, 10], yr: [-0.45, 1.3], xt: [0, 2.5, 5, 7.5, 10], yt: [0, 0.5, 1], xl: "along the rod (cm)", yl: "temperature (1 = at the start)" });
      k.line([[p.X(0), p.Y(0)], [p.X(10), p.Y(0)]], k.soft, 1);
      [[1, GOLD], [3, CYAN]].forEach(([n, c]) => k.line(Array.from({ length: 161 }, (_, i) => [p.X(i / 16), p.Y(now(n, t) * Math.sin(n * PI * i / 160))]), c, 2, [6, 5]));
      k.line(Array.from({ length: 401 }, (_, i) => [p.X(i / 40), p.Y(temp(i / 400, t))]), RED, 3.5);
      k.text("left of each wave", 750, 108, { align: "center", bold: true, size: 17 });
      [1, 3, 5, 7].forEach((n, j) => { const y = 140 + 52 * j, v = now(n, t);
        k.text("wave " + n, 624, y + 5, { size: 16 }); k.line([[760, y - 16], [760, y + 16]], k.soft, 1.5);
        k.box(760 + Math.min(0, 100 * v), y - 9, Math.abs(100 * v), 18, n === 1 ? GOLD : n === 3 ? CYAN : k.ink);
        k.text(Math.abs(v) < 0.0005 ? "gone" : v.toFixed(3), 760, y + 30, { align: "center", c: k.soft, size: 15 }); });
      k.foot("middle: " + temp(0.5, t).toFixed(2), "largest other wave: " + (100 * rest(t)).toFixed(1) + "% of wave 1");
    } });
})();
