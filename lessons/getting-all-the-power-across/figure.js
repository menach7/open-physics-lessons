(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  /* a 50 Ω cable, a piece of Z ohms and a 200 Ω end. th is the length of the piece as an angle: 2π for each wavelength.
     r1 and r2 are what the two joints send back; the echo from the far joint is late by 2·th. All echoes together: exactly. */
  function joint(Z, th) {
    const r1 = (Z - 50) / (Z + 50), r2 = (200 - Z) / (200 + Z), c = Math.cos(2 * th), n = Math.sin(2 * th);
    const a = r1 + r2 * c, b = -r2 * n, p = 1 + r1 * r2 * c, q = -r1 * r2 * n, d = p * p + q * q;
    const re = (a * p + b * q) / d, im = (b * p - a * q) / d;
    return { r1, second: (1 - r1 * r1) * r2, m: Math.hypot(re, im), ph: Math.atan2(im, re) };
  }
  const share = (q) => Math.round(100 * q.m * q.m);
  function meter(k, x, y, v, label) {      // a dial whose needle shows v, from 0 to 0.4
    k.box(x - 62, y - 64, 124, 84, k.paper); k.line([[x - 62, y - 64], [x + 62, y - 64], [x + 62, y + 20], [x - 62, y + 20], [x - 62, y - 64]], k.ink, 2);
    k.line(Array.from({ length: 33 }, (_, i) => { const a = (-55 + 110 * i / 32) * Math.PI / 180; return [x + 52 * Math.sin(a), y + 10 - 52 * Math.cos(a)]; }), k.soft, 1.5);
    const a = (-55 + 110 * Math.min(1, v / 0.4)) * Math.PI / 180; k.line([[x, y + 10], [x + 56 * Math.sin(a), y + 10 - 56 * Math.cos(a)]], RED, 3); k.dot(x, y + 10, 4, k.ink);
    k.text(label, x, y + 44, { align: "center", c: k.soft, size: 16 });
  }

  Lab("fig1", { h: 392, foot: true, label: "A transmitter, a 50 ohm cable, an added piece and a 200 ohm antenna, with a meter for the power that comes back; and the echoes from the two joints against time",
    say: (s) => (+s.L === 0 ? "No added piece: " : "A piece of " + s.Z + " ohms, " + (+s.L).toFixed(2) + " metres long: ") + share(joint(+s.Z, Math.PI * s.L)) + " percent of the power comes back.",
    find: [["Make nothing come back.", (s) => joint(+s.Z, Math.PI * s.L).m < 0.03],
      ["Find a length at which a 100 ohm piece changes nothing at all.", (s) => +s.L >= 0.999 && +s.Z === 100]],
    controls: [{ name: "Z", label: "Piece impedance", min: 50, max: 200, step: 5, value: 100, show: (v) => v + " Ω" },
      { name: "L", label: "Piece length", min: 0, max: 1, step: 0.05, value: 0, show: (v) => (+v === 0 ? "none" : (+v).toFixed(2) + " m") }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const Z = +s.Z, L = +s.L, q = joint(Z, Math.PI * L), Y = 108, A = 330, B = A + 240 * L, M = B + 70;
      const cable = (x0, x1, w) => { k.line([[x0, Y - 14], [x1, Y - 14]], k.soft, 3); k.line([[x0, Y + 14], [x1, Y + 14]], k.soft, 3); k.line([[x0, Y], [x1, Y]], GOLD, w); };
      k.box(20, Y - 26, 92, 52, k.paper); k.line([[20, Y - 26], [112, Y - 26], [112, Y + 26], [20, Y + 26], [20, Y - 26]], k.ink, 2);
      k.text("100 MHz", 66, Y + 6, { align: "center", size: 16 }); k.text("transmitter", 66, Y + 48, { align: "center", c: k.soft, size: 16 });
      cable(112, A, 9); k.text("50 Ω cable", 200, Y - 28, { align: "center", c: k.soft, size: 16 });
      if (L > 0) { const w = 9 - 7 * (Z - 50) / 150; k.box(A, Y - 14, B - A, 28, k.wash); cable(A, B, w); for (const x of [A, B]) k.line([[x, Y - 18], [x, Y + 18]], k.ink, 2);
        k.text("added piece", (A + B) / 2, Y - 28, { align: "center", size: 16, bold: true }); }
      /* the antenna: the core goes up, the shield is earthed */
      k.line([[B, Y], [M, Y], [M, 34]], GOLD, 3); k.line([[M - 20, 20], [M, 40], [M + 20, 20]], k.ink, 2.5); k.line([[M, 40], [M, 20]], k.ink, 2.5);
      k.line([[B, Y + 14], [M, Y + 14], [M, Y + 28]], k.soft, 3); for (const [w, d] of [[14, 28], [9, 34], [4, 40]]) k.line([[M - w, Y + d], [M + w, Y + d]], k.ink, 2);
      k.text("antenna,", M + 28, 36, { size: 16 }); k.text("200 Ω", M + 28, 56, { size: 16 });
      /* the box shows the 50 ohm cable just before the first joint */
      k.line([[A - 42, Y - 20], [A - 10, Y - 20], [A - 10, Y + 20], [A - 42, Y + 20], [A - 42, Y - 20]], k.ink, 1.5); k.line([[A - 10, Y + 20], [500, 186]], k.soft, 1.5); k.line([[A - 42, Y + 20], [500, 382]], k.soft, 1.5);
      meter(k, 150, 268, q.m * q.m, "power that comes back");
      /* ---- the echoes against time ---- */
      k.box(500, 186, 385, 196, k.paper); k.line([[500, 186], [885, 186], [885, 382], [500, 382], [500, 186]], k.ink, 2);
      k.text("back in the cable, against time", 692, 208, { align: "center", bold: true, size: 17 });
      const rows = L === 0 ? [["the echo", (u) => q.m * Math.cos(u + q.ph), RED]] : [["1st echo", (u) => q.r1 * Math.cos(u), RED], ["2nd echo", (u) => q.second * Math.cos(u - 2 * Math.PI * L), CYAN], ["all echoes", (u) => q.m * Math.cos(u + q.ph), k.ink]];
      rows.forEach(([name, f, c], i) => { const y = 242 + 54 * i;
        k.text(name, 514, y + 5, { c: k.soft, size: 16 }); k.line([[620, y], [870, y]], k.line_, 1.5);
        k.line(Array.from({ length: 151 }, (_, j) => [620 + 250 * j / 150, y - 38 * f(4 * Math.PI * j / 150)]), c, 3); });
      k.foot(share(q) + "% of the power comes back", (100 - share(q)) + "% goes on to the antenna");
    } });

  /* ---- fig2: the same piece, 100 Ω and 0.50 m, at other frequencies ---- */
  const at = (f) => { const q = joint(100, Math.PI * 0.5 * f / 100); return q.m * q.m; };
  Lab("fig2", { h: 387, foot: true, label: "The share of power that comes back from a piece of 100 ohms, half a metre long, at frequencies from 30 to 200 megahertz",
    say: (s) => "At " + s.f + " megahertz, " + (100 * at(+s.f)).toFixed(1) + " percent of the power comes back.",
    find: [["Find a frequency at which the piece is no help at all.", (s) => +s.f === 200],
      ["Find the lowest frequency at which less than 10 percent comes back.", (s) => +s.f === 71]],
    controls: [{ name: "f", label: "Frequency", min: 30, max: 200, step: 1, value: 100, show: (v) => v + " MHz" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const f = +s.f, p = k.plot({ x: 80, y: 56, w: 780, h: 260, xr: [30, 200], yr: [0, 45], xt: [50, 100, 150, 200], yt: [0, 10, 20, 30, 40], xl: "frequency (MHz)", yl: "power that comes back (%)" });
      k.line([[p.X(30), p.Y(36)], [p.X(200), p.Y(36)]], k.soft, 2, [8, 6]); k.text("with no piece: 36%", p.X(115), p.Y(36) - 10, { align: "center", c: k.soft, size: 17 });
      k.line([[p.X(30), p.Y(10)], [p.X(200), p.Y(10)]], CYAN, 1.5, [3, 5]);
      p.curve((v) => 100 * at(v), RED, 3.5);
      k.line([[p.X(f), p.Y(0)], [p.X(f), p.Y(100 * at(f))]], k.soft, 1.5); k.dot(p.X(f), p.Y(100 * at(f)), 7, k.ink);
      k.foot((100 * at(f)).toFixed(1) + "% comes back", "100 Ω, 0.50 m long");
    } });
})();
