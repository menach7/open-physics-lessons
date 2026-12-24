(function () {
  "use strict";
  let HE, NE, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  /* A simple rate model with chosen rates, not measured ones. x: share of helium; I: current (mA); w: tube width (mm).
     He atoms struck by electrons hand their energy to neon's upper level; electrons hitting neon mostly fill the lower one;
     used atoms wait in a last level until they reach the wall, and electrons can lift them back to the lower one. */
  const rates = (x, I, w) => { const passed = I * x * (1 - x) / (1 - x + 0.03), up = passed + 0.05 * I * (1 - x), direct = 2 * I * (1 - x);
    const waiting = (up + direct) * w / 10, low = 0.1 * (up + direct + 0.3 * I * waiting); return { passed, up, low, waiting, nUp: Math.round(2 * up), nLow: Math.round(2 * low) }; };   // nUp, nLow: the dots drawn and counted
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const share = (s) => +s.x / 100;

  Lab("fig1", { h: 613, foot: true, animate: true, warm: 2, label: "A helium-neon laser tube with its mirrors and power supply; atoms and electrons inside; and the energy steps of helium and neon with the atoms on them",
    say: (s) => { const r = rates(share(s), +s.I, +s.w); return s.x + " percent helium, " + s.I + " milliamps: " + r.nUp + " neon atoms on the upper step and " + r.nLow + " on the lower."; },
    find: [["Get more neon atoms on the upper step than on the lower one.", (s) => { const r = rates(share(s), +s.I, +s.w); return r.nUp > r.nLow; }],
      ["With no helium at all, push the current to 19 mA or more. Which step still holds more?", (s) => +s.x === 0 && +s.I >= 19]],
    controls: [{ name: "x", label: "Share of helium", min: 0, max: 95, step: 5, value: 0, show: (v) => v + "%" },
      { name: "I", label: "Current", min: 3, max: 20, step: 1, value: 10, show: (v) => v + " mA" },
      { name: "w", label: "Width of the tube", min: 1, max: 10, step: 0.5, value: 2, show: (v) => (+v).toFixed(1) + " mm" }],
    draw(k, s, t) {
      ({ gold: HE, cyan: NE, red: RED } = k);
      const x = share(s), r = rates(x, +s.I, +s.w), more = r.nUp > r.nLow, Y = 108, half = 9 + 2.2 * +s.w;
      /* ---- the set-up ---- */
      k.box(52, Y - half, 280, 2 * half, "rgba(240, 90, 60, " + (0.12 + +s.I / 60) + ")"); k.line([[52, Y - half], [332, Y - half], [332, Y + half], [52, Y + half], [52, Y - half]], k.ink, 1.5);
      k.box(30, Y - 34, 10, 68, k.ink); k.box(342, Y - 34, 10, 68, k.ink);
      k.text("mirror", 35, Y + 54, { align: "center", c: k.soft, size: 16 }); k.text("mirror", 368, Y + 54, { align: "center", c: k.soft, size: 16 });
      k.text("glass tube: helium and neon", 192, Y - 44, { align: "center", c: k.soft, size: 16 });
      k.line([[90, Y + half], [90, 186], [144, 186]], k.ink, 2); k.line([[300, Y + half], [300, 186], [276, 186]], k.ink, 2);
      k.line([[144, 168], [276, 168], [276, 204], [144, 204], [144, 168]], k.ink, 2); k.text("power supply", 210, 192, { align: "center", size: 16 });
      if (more) { k.line([[40, Y], [342, Y]], RED, 3); k.line([[352, Y], [440, Y]], RED, 4); }
      k.text(more ? "beam out" : "no beam", 408, Y + 26, { align: "center", bold: true, size: 16 });
      Lab.parts.frame(k, [222, Y - 9, 240, Y + 9], [470, 40], [470, 250]);
      /* ---- inside the tube ---- */
      k.box(470, 40, 410, 210, k.paper); k.line([[470, 40], [880, 40], [880, 250], [470, 250], [470, 40]], k.ink, 2);
      k.text("inside the tube (not to scale)", 675, 30, { align: "center", bold: true, size: 18 });
      k.box(862, 41, 17, 208, k.ink, 0.35); k.text("wall", 852, 62, { align: "right", c: k.soft, size: 16 });
      const nHe = Math.round(24 * x);
      for (let i = 0; i < 24; i++) { const px = 496 + 63 * (i % 6) + 26 * hash(i) + 5 * Math.sin(t * 1.7 + i), py = 76 + 44 * Math.floor(i / 6) + 22 * hash(i + 40) + 5 * Math.cos(t * 1.3 + 2 * i);
        const he = Math.floor((i + 1) * nHe / 24) > Math.floor(i * nHe / 24), up = hash(i + 80) < (he ? 0.4 : 0.35 * Math.min(1, r.up / 8)) * +s.I / 20 + (!he && more ? 0.12 : 0);
        k.dot(px, py, he ? 7 : 11, he ? HE : NE); if (up) k.ring(px, py, (he ? 12 : 16), he ? HE : RED, 2.5); }
      for (let i = 0; i < Math.round(3 + +s.I / 2); i++) { const px = 480 + ((hash(i + 7) * 374 + t * (90 + 60 * hash(i))) % 390), py = 60 + 175 * hash(i + 19); k.dot(px, py, 3.5, k.ink); }
      k.dot(466, 266, 7, HE); k.text("helium", 478, 272, { size: 16 }); k.dot(560, 266, 10, NE); k.text("neon", 576, 272, { size: 16 }); k.dot(636, 266, 3.5, k.ink); k.text("electron", 646, 272, { size: 16 }); k.ring(742, 266, 8, k.ink, 2.5); k.text("lifted", 756, 272, { size: 16 });
      /* ---- the energy steps ---- */
      k.box(20, 300, 860, 300, k.paper); k.line([[20, 300], [880, 300], [880, 600], [20, 600], [20, 300]], k.ink, 2);
      k.text("energy steps (a diagram)", 450, 326, { align: "center", bold: true, size: 18 });
      const G = 566, UP = 366, LO = 446, W8 = 512;
      const step = (x0, x1, y, label, c) => { k.line([[x0, y], [x1, y]], c, 4); k.text(label, x0, y - 9, { size: 16 }); };
      step(50, 250, G, "helium at rest", HE); step(50, 250, UP + 6, "lifted: 20.62 eV", HE);
      step(460, 660, G, "neon at rest", NE); step(460, 660, UP, "upper: 20.66 eV", NE); step(460, 660, LO, "lower: 18.70 eV", NE); step(460, 660, W8, "waiting", NE);
      k.arrow(110, G - 26, 110, UP + 16, k.soft, 3); k.text("electron hits", 120, 500, { size: 16, c: k.soft });
      if (x > 0) { k.arrow(262, UP + 6, 448, UP, HE, 2 + 4 * Math.min(1, r.passed / 8)); k.text("a knock passes it on", 355, UP + 36, { align: "center", size: 16 }); }
      k.arrow(674, UP + 4, 674, LO - 6, RED, more ? 6 : 2); k.text("red light, 633 nm", 688, (UP + LO) / 2 + 6, { size: 17, bold: more });
      k.arrow(690, W8 + 2, 830, W8 + 2, k.soft, 2); k.text("to the wall", 700, W8 - 8, { size: 16, c: k.soft });
      const pile = (n, y, c) => { for (let i = 0; i < Math.min(60, n); i++) k.dot(476 + 8.6 * (i % 20), y + 11 + 10 * Math.floor(i / 20), 4, c); };
      pile(r.nUp, UP, NE); pile(r.nLow, LO, NE); pile(Math.min(40, Math.round(2 * r.waiting)), W8, k.soft);
      k.foot(r.nUp + " up, " + r.nLow + " down: " + (more ? "light grows" : "light is swallowed"));
    } });

  /* ---- fig2: a sketch of gain against the width of the tube ---- */
  const gain = (w) => 2 / w;                                  // in units of the gain of a tube 2 mm wide
  Lab("fig2", { h: 372, foot: true, label: "A sketch of the gain of the gas against the width of the tube, with the loss of the mirrors as a line",
    say: (s) => "A tube " + (+s.w).toFixed(1) + " millimetres wide: it " + (gain(+s.w) >= +s.loss ? "lasers." : "does not laser."),
    find: [["Find the widest tube that still lasers with these mirrors.", (s) => +s.loss === 0.5 && +s.w >= 3.8 && gain(+s.w) >= +s.loss],
      ["Choose better mirrors, so that a tube 6 mm wide or more lasers.", (s) => +s.w >= 6 && gain(+s.w) >= +s.loss]],
    controls: [{ name: "w", label: "Width of the tube", min: 1, max: 10, step: 0.1, value: 2, show: (v) => (+v).toFixed(1) + " mm" },
      { name: "loss", label: "What the mirrors lose", min: 0.2, max: 1, step: 0.05, value: 0.5, show: (v) => (+v).toFixed(2) }],
    draw(k, s) {
      ({ gold: HE, cyan: NE, red: RED } = k);
      const w = +s.w, on = gain(w) >= +s.loss;
      const g = k.plot({ x: 80, y: 46, w: 780, h: 250, xr: [1, 10], yr: [0, 2], xt: [1, 2, 4, 6, 8, 10], yt: [0, 0.5, 1, 1.5, 2], xl: "width of the tube (mm)", yl: "gain (1 = a 2 mm tube)" });
      g.curve(gain, RED, 3.5, null, 300);
      k.line([[g.X(1), g.Y(+s.loss)], [g.X(10), g.Y(+s.loss)]], k.ink, 2, [7, 5]); k.text("mirror loss", g.X(10) - 18, g.Y(+s.loss) - 9, { align: "right", size: 16 });
      k.dot(g.X(w), g.Y(gain(w)), 8, on ? RED : k.soft);
      k.foot(on ? "gain above loss: it lasers" : "gain below loss: dark");
    } });
})();
