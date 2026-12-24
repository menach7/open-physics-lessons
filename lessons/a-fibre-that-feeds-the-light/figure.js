(function () {
  "use strict";
  const PI = Math.PI, SEA = 6600, LOSS = 0.2, F = 5;      // km of ocean, dB for each km, noise figure of a box in dB
  /* a simple picture: the share of erbium atoms raised grows with the pump, half of them at 10 mW */
  const raised = (pump) => pump / (pump + 10);
  const band = (nm) => 1 / (1 + Math.pow((nm - 1545) / 24, 8));
  const gain = (pump, nm) => 25 * band(nm) * (2 * raised(pump) - 1);      // dB
  const times = (db) => Math.pow(10, db / 10);
  const watts = (mw) => (mw >= 0.9995 ? mw.toFixed(1) + " mW" : mw >= 0.001 ? (1000 * mw >= 10 ? Math.round(1000 * mw) : (1000 * mw).toFixed(1)) + " µW" : "almost nothing");
  const db = (v) => (Math.abs(v) < 0.5 ? "0" : (v > 0 ? "+" : "−") + Math.abs(Math.round(v))) + " dB";
  const SIN = 0.025;      // mW arriving after 80 km of fibre
  const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };

  Lab("fig1", { h: 520, foot: true, animate: true, label: "An amplifier box on a cable under the sea, opened: a pump laser and some metres of fibre with erbium in it; below, the atoms in that fibre and the gain for each colour",
    say: (s) => "Pump " + s.p + " milliwatts, colour " + s.c + " nanometres: the gain is " + Math.round(gain(+s.p, +s.c)) + " decibels.",
    find: [["Set the pump so the fibre neither takes nor gives.", (s) => Math.abs(gain(+s.p, +s.c)) < 0.5 && band(+s.c) > 0.5],
      ["Make up for 80 km of fibre: 16 dB, forty times.", (s) => Math.abs(gain(+s.p, +s.c) - 16) <= 0.6]],
    controls: [{ name: "p", label: "Pump", min: 0, max: 100, step: 1, value: 25, show: (v) => v + " mW" },
      { name: "c", label: "Colour", min: 1500, max: 1600, step: 5, value: 1550, show: (v) => v + " nm" }],
    draw(k, s, t) {
      const pump = +s.p, nm = +s.c, G = gain(pump, nm), n = raised(pump), y = 86, light = "#c4586a", out = SIN * times(G);
      const thick = (mw) => Math.max(1, Math.min(14, 2 + 3.4 * Math.log10(mw / SIN)));
      /* ---- the box on the sea floor ---- */
      k.box(10, 24, 880, 150, k.cyan, 0.1); k.text("under the sea", 22, 44, { c: k.soft, size: 15 });
      k.line([[200, 28], [700, 28], [700, 162], [200, 162], [200, 28]], k.ink, 2); k.text("amplifier box", 214, 58, { c: k.soft, size: 16 });
      k.line([[20, y], [420, y]], light, thick(SIN)); k.text("in: " + watts(SIN), 100, y - 16, { align: "center", size: 16 });
      k.line([[580, y], [880, y]], light, out < 1e-4 ? 1 : thick(out)); k.text("out: " + watts(out), 795, y - 16, { align: "center", size: 16, bold: true });
      k.line([[420, y], [580, y]], k.soft, 4); for (const d of [0, 16, 32]) k.ring(484 + d, y, 30, k.soft, 3.5);
      k.text("erbium fibre", 500, 46, { align: "center", c: k.soft, size: 16 });
      k.line([[206, 116], [338, 116], [338, 154], [206, 154], [206, 116]], k.ink, 2); k.text("pump: 980 nm", 272, 141, { align: "center", size: 15 });
      if (pump > 0) k.line([[338, 135], [372, 135], [400, y + 2]], k.violet, 1 + pump / 16);
      k.dot(400, y, 7, k.ink); k.text("joint", 400, y - 16, { align: "center", c: k.soft, size: 15 });
      /* ---- inside the fibre ---- */
      const cx = 190, cy = 350, R = 130;
      k.ring(466, y, 11, k.ink, 1.5); k.line([[457, y + 7], [cx + 42, cy - R + 6]], k.soft, 1.5); k.line([[472, y + 10], [cx + R - 2, cy - 26]], k.soft, 1.5);
      k.g.save(); k.g.beginPath(); k.g.arc(cx, cy, R, 0, 7); k.g.clip();
      k.box(cx - R, cy - R, 2 * R, 2 * R, k.wash);
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const q = (j + 5) * 11 + i + 5; k.dot(cx + 27 * i + 14 * (rnd(q) - 0.5), cy + 27 * j + 14 * (rnd(q + 100) - 0.5), 3, k.line_); }
      /* the wave: its height follows the square root of the power as it crosses */
      const wave = Array.from({ length: 261 }, (_, i) => { const x = cx - R + i, u = i / 260; return [x, cy + Math.min(105, 7 * Math.pow(10, G * u / 20)) * Math.sin(2 * PI * i / 40 - 5 * t)]; });
      k.line(wave, light, 3);
      for (let q = 0; q < 16; q++) {
        const x = cx - 96 + 64 * (q % 4) + 18 * (rnd(q + 7) - 0.5), yy = cy - 90 + 60 * Math.floor(q / 4) + 18 * (rnd(q + 27) - 0.5), up = rnd(q * 3 + 1) < n;
        k.dot(x, yy, 9, up ? k.gold : k.soft); if (up) k.ring(x, yy, 14, k.gold, 2);
      }
      k.g.restore();
      k.ring(cx, cy, R, k.ink, 2);
      k.text("erbium atoms: large dots, raised ones ringed", cx, cy + R + 20, { align: "center", c: k.soft, size: 15 });
      /* ---- the gain for each colour ---- */
      const P = k.plot({ x: 430, y: 236, w: 440, h: 208, xr: [1500, 1600], yr: [-27, 27], xt: [1500, 1525, 1550, 1575, 1600], yt: [-20, 0, 20], xl: "colour (nm)", yl: "gain (dB)" });
      k.line([[P.X(1500), P.Y(0)], [P.X(1600), P.Y(0)]], k.soft, 1.5, [6, 5]);
      k.line(Array.from({ length: 101 }, (_, i) => [P.X(1500 + i), P.Y(gain(pump, 1500 + i))]), k.violet, 3.5);
      k.dot(P.X(nm), P.Y(G), 7, k.ink);
      k.foot("gain " + db(G), Math.round(100 * n) + "% of the erbium atoms raised", G > 0.5 ? (times(G) < 10 ? times(G).toFixed(1) : Math.round(times(G))) + " times stronger" : G < -0.5 ? "weaker than it came" : "as it came");
    } });

  /* ---- fig2: across the ocean ---- */
  const boxes = (L) => Math.floor(SEA / L);
  const noise = (L, n) => -58 + F + LOSS * L + 10 * Math.log10(n);      // dBm in 0.1 nm, just after box number n
  const snr = (L) => 0 - noise(L, SEA / L);

  Lab("fig2", { h: 377, foot: true, label: "The power of one colour along 6600 kilometres of cable, falling in each stretch and lifted at each box, with the noise below it growing",
    say: (s) => "With a box every " + s.L + " kilometres the signal ends " + Math.round(snr(+s.L)) + " decibels above the noise.",
    find: [["Use the fewest boxes that keep the signal 15 dB above the noise.", (s) => Math.round(snr(+s.L)) >= 15 && Math.round(snr(+s.L + 2)) < 15]],
    controls: [{ name: "L", label: "Spacing", min: 40, max: 160, step: 2, value: 60, show: (v) => v + " km" }],
    draw(k, s) {
      const L = +s.L, P = k.plot({ x: 90, y: 40, w: 770, h: 268, xr: [0, SEA], yr: [-60, 8], xt: [0, 2000, 4000, 6000], yt: [-50, -40, -30, -20, -10, 0], xl: "distance across the ocean (km)", yl: "power of one colour (dBm: 0 is 1 mW)" });
      const sig = [], dirt = [];
      for (let n = 0; n * L < SEA; n++) {
        const a = n * L, b = Math.min(SEA, a + L), fall = LOSS * (b - a);
        sig.push([P.X(a), P.Y(0)], [P.X(b), P.Y(-fall)]);
        if (n > 0) dirt.push([P.X(a), P.Y(noise(L, n))], [P.X(b), P.Y(noise(L, n) - fall)]);
      }
      k.line(sig, k.gold, 2); k.line(dirt, k.red, 2);
      k.text("signal", P.X(SEA) - 6, P.Y(0) - 8, { align: "right", c: k.gold, size: 16, bold: true });
      k.text("noise", P.X(SEA / 2), P.Y(noise(L, SEA / 2 / L) - LOSS * L) + 22, { align: "center", c: k.red, size: 16, bold: true });
      k.foot(boxes(L) + " boxes, each " + Math.round(LOSS * L) + " dB", "", "at the end: signal " + Math.round(snr(L)) + " dB above the noise");
    } });
})();
