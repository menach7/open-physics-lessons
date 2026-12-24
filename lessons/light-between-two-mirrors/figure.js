(function () {
  "use strict";
  const coef = (r) => 4 * r / (1 - r) ** 2;                                        // F' of the formula for T
  const through = (s) => { const r = s.r / 100; return s.two ? 1 / (1 + coef(r) * Math.sin(Math.PI * s.w) ** 2) : 1 - r; };
  const inside = (s) => (s.two ? through(s) / (1 - s.r / 100) : 1 - s.r / 100);       // forward-running light, compared with what comes in
  const pct = (v) => (v < 5e-6 ? "0" : (100 * v).toFixed(v < 0.0995 ? (v < 0.00095 ? 3 : 1) : 0)) + "%";

  Lab("fig1", { h: 500, animate: true, label: "Light and two mirrors",
    say: (s) => (s.two ? "Two mirrors, each reflecting " + s.r + " percent. " + s.w.toFixed(2) + " waves fit in a round trip. " : "One mirror reflecting " + s.r + " percent. ") + pct(through(s)) + " of the light is sent through and " + pct(1 - through(s)) + " is sent back." + (s.two ? " The light moving forward inside is " + inside(s).toFixed(1) + " times what comes in." : ""),
    find: [["Let all the light through.", (s) => s.two === 1 && through(s) > 0.999], ["Build up the light inside at least 20 times.", (s) => s.two === 1 && inside(s) >= 20]],
    controls: [{ name: "two", label: "Second mirror", options: ["Away", "In place"], value: 0 },
      { name: "r", label: "Each mirror reflects", min: 50, max: 99, step: 1, value: 90, show: (v) => v + "%" },
      { name: "w", label: "Waves in a round trip", min: 20, max: 22, step: 0.01, value: 20.4, show: (v) => v.toFixed(2), when: (s) => s.two === 1 }],
    draw(k, s, t) {
      const r = s.r / 100, rho = Math.sqrt(r), tau = Math.sqrt(1 - r), A = 6.5, y = 170, x1 = 230, x2 = 690, L = x2 - x1;
      const q = Math.PI * s.w / L, wt = 4 * t;                                        // wave number on the stage, and the slowed clock
      /* 1 / (1 - r e^(i phi)) as a size and an angle */
      const phi = 2 * Math.PI * s.w, re = 1 - r * Math.cos(phi), im = -r * Math.sin(phi), D = Math.hypot(re, im), ang = -Math.atan2(im, re);
      const run = (from, to, yy, f, c, w = 3) => k.line(Array.from({ length: 401 }, (_, i) => { const x = from + (to - from) * i / 400; return [x, yy - A * f(x)]; }), c, w);
      const mirror = (x, name, face) => { Lab.parts.halfMirror(k, x, 170, 284, 90, face); k.text(name, x, 20, { align: "center", c: k.soft, size: 18 }); };
      const back = Math.sqrt(Math.max(0, 1 - through(s))), on = Math.sqrt(through(s));
      run(82, x1, y - 75, (x) => Math.cos(q * (x - x1) - wt), k.red);
      // the set-up: a laser whose light comes in, a detector where what gets through arrives
      Lab.parts.laser(k, 51, y - 75, k.red); k.text("laser", 51, y - 30, { align: "center", c: k.soft, size: 18 });
      Lab.parts.detector(k, 849, y); k.text("detector", 849, y + 46, { align: "center", c: k.soft, size: 18 });
      run(20, x1, y + 85, (x) => back * Math.cos(-q * (x - x1) - wt), k.cyan);
      k.text("comes in →", 96, y - 100, { c: k.soft, size: 18 }); k.text("← sent back", 20, y + 118, { c: k.soft, size: 18 });
      mirror(x1, "mirror 1", -1);
      if (s.two) {
        /* all trips added: forward wave e^(iqx) and backward wave -rho e^(iq(2L-x)), both divided by 1 - r e^(i phi) */
        const amp = tau / D, part = (x) => { const u = q * (x - x1), v = 2 * q * L - u; return [amp * (Math.cos(u + ang) - rho * Math.cos(v + ang)), amp * (Math.sin(u + ang) - rho * Math.sin(v + ang))]; };
        const size = (x) => Math.hypot(...part(x));
        /* how bright it is inside: dark at the still places, stronger the more light has built up */
        const glow = Math.min(0.75, 0.13 * Math.sqrt(inside(s))), peak = amp * (1 + rho);
        k.shade(x1, y - 62, L, 124, k.violet, (u) => glow * (size(x1 + u * L) / peak) ** 2, 230);
        for (const sign of [1, -1]) run(x1, x2, y, (x) => sign * size(x), k.line_, 1.5);
        run(x1, x2, y, (x) => { const [a, b] = part(x); return a * Math.cos(wt) + b * Math.sin(wt); }, k.violet, 3.5);
        mirror(x2, "mirror 2", 1);
        run(x2, 818, y, (x) => on * Math.cos(q * (x - x1) - wt), k.gold);
      } else {
        run(x1, 818, y, (x) => on * Math.cos(q * (x - x1) - wt), k.gold);
      }
      k.text("sent through →", 892, y - 38, { c: k.soft, size: 17, align: "right" });
      const bar = (yy, name, part, text, col) => { k.text(name, 30, yy + 18, { size: 19 }); k.box(400, yy, 380, 24, k.wash); k.box(400, yy, 380 * Math.max(0, Math.min(1, part)), 24, col); k.text(text, 880, yy + 19, { align: "right", bold: true }); };
      bar(350, "sent through", through(s), pct(through(s)), k.gold);
      bar(390, "sent back", 1 - through(s), pct(1 - through(s)), k.cyan);
      bar(440, "forward inside (full bar: × 100)", inside(s) / 100, "× " + (inside(s) < 0.095 ? inside(s).toFixed(4) : inside(s) < 9.95 ? inside(s).toFixed(2) : inside(s).toFixed(0)), k.violet);
    } });

  /* fig2: two mirrors 5 mm apart, light near 633 nm. Wavelengths in picometres measured from 633 nm. */
  const LAM = 633000, GAP = 5e9, SPAN = 60;                                          // picometres
  const finesse = (r) => Math.PI * Math.sqrt(r) / (1 - r);
  Lab("fig2", { h: 502, label: "Light sent through, against colour",
    say: (s) => { const L = GAP + 1000 * s.d, f = finesse(s.r / 100); return "Each mirror reflects " + s.r.toFixed(1) + " percent and one mirror is moved " + s.d + " nanometres. The lines are " + (LAM * LAM / (2 * L)).toFixed(0) + " picometres apart, and " + f.toFixed(0) + " times narrower than that."; },
    find: [["Make the lines at least 300 times narrower than their spacing.", (s) => finesse(s.r / 100) >= 300], ["Move the mirror until the comb looks the same again.", (s) => Math.abs(s.d - 316.5) <= 2.6]],
    controls: [{ name: "r", label: "Each mirror reflects", min: 50, max: 99.9, step: 0.1, value: 90, show: (v) => v.toFixed(1) + "%" },
      { name: "d", label: "Move one mirror", min: 0, max: 400, step: 1, value: 0, show: (v) => "+" + v + " nm" }],
    draw(k, s) {
      const r = s.r / 100, f = finesse(r), L = GAP + 1000 * s.d, F = coef(r);
      const T = (x) => 1 / (1 + F * Math.sin(Math.PI * ((2 * L / (LAM + x)) % 1)) ** 2);
      const peaks = (len) => { const out = []; for (let m = Math.ceil(2 * len / (LAM + SPAN)); m <= Math.floor(2 * len / (LAM - SPAN)); m++) out.push(2 * len / m - LAM); return out; };
      /* even points, and many more around every line, so that a narrow line is never missed */
      const xs = Array.from({ length: 601 }, (_, i) => -SPAN + 2 * SPAN * i / 600);
      for (const p of peaks(L)) { const half = LAM * LAM / (2 * L) / f / 2; for (const u of [-40, -20, -10, -6, -4, -3, -2, -1.4, -1, -0.6, -0.3, 0, 0.3, 0.6, 1, 1.4, 2, 3, 4, 6, 10, 20, 40]) { const x = p + u * half; if (x > -SPAN && x < SPAN) xs.push(x); } }
      xs.sort((a, b) => a - b);
      const p = k.plot({ x: 80, y: 90, w: 790, h: 300, xr: [-SPAN, SPAN], yr: [0, 1.04], xl: "colour: picometres away from 633 nm", xt: [-60, -40, -20, 0, 20, 40, 60], yt: [0, 0.5, 1] });
      k.line(xs.map((x) => [p.X(x), p.Y(T(x))]), k.gold, 2.5);
      for (const x of peaks(GAP)) k.line([[p.X(x), 66], [p.X(x), 86]], k.ink, 2);
      k.text("share sent through", 80, 28, { c: k.soft, size: 18 });
      k.text("marks: the lines before the move", 80, 54, { c: k.soft, size: 18 });
      const w = LAM * LAM / (2 * L) / f;
      k.box(0, 454, 900, 48, k.wash); k.text("spacing / width = " + f.toFixed(0), 30, 485, { bold: true });
      k.text("each line " + w.toFixed(w < 0.1 ? 3 : w < 1 ? 2 : 1) + " pm wide", 470, 483);
    } });
})();
