(function () {
  "use strict";
  let GOLD, CYAN, RED, VIO;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  /* For each chip: the current where it starts, ith (mA), and the light for each mA above that, slope (mW per mA, all of it).
     Gallium arsenide: from the numbers in the lesson. Gallium nitride: the typical values of a small 405 nm chip, see Sources. */
  const power = (I, c) => (I <= c.ith ? 0.004 * I : 0.004 * c.ith + c.slope * (I - c.ith));
  const mw = (I, c) => power(I, c).toFixed(I > 0 && power(I, c) < 0.1 ? 2 : 1);      // a weak glow is not "0.0 mW"
  /* Atoms seen from the side, to scale. a: distance along the row before it repeats (nm); step: height of one double layer;
     bond: height of the upright bond; shift: sideways position of each double layer, in thirds of a. */
  const chips = [{ name: "gallium arsenide", ith: 26.4, slope: 1.04, nm: 870, beam: "red", other: "arsenic", c: "cyan", a: 0.692, step: 0.326, bond: 0.245, shift: [0, 1, 2], kind: "layers repeat every third" },
    { name: "gallium nitride", ith: 26, slope: 1.1, nm: 405, beam: "violet", other: "nitrogen", c: "red", a: 0.552, step: 0.259, bond: 0.196, shift: [0, 1], kind: "layers repeat every second" }];

  Lab("fig1", { h: 642, foot: true, animate: true, warm: 1.5, label: "A laser chip on a metal block; its junction seen from the side, with its atoms; the light given out against the current; and its colours",
    say: (s) => chips[+s.m].name + ", " + s.I + " milliamps: " + mw(+s.I, chips[+s.m]) + " milliwatts, " + (+s.I === 0 ? "dark." : +s.I > chips[+s.m].ith ? "a beam of one narrow colour." : "a weak glow of many colours."),
    find: [["Find the current where the laser starts.", (s) => +s.I >= 27 && +s.I <= 28], ["Get 30 mW of light or more.", (s) => power(+s.I, chips[+s.m]) >= 30]],
    controls: [{ name: "I", label: "Current", min: 0, max: 60, step: 1, value: 10, show: (v) => v + " mA" }, { name: "m", label: "Crystal", options: ["Gallium arsenide", "Gallium nitride"], value: 0 }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED, violet: VIO } = k);
      const I = +s.I, c = chips[+s.m], ITH = c.ith, on = I > ITH, strong = on ? Math.min(1, (I - ITH) / 30) : 0;
      /* ---- the set-up ---- */
      k.box(40, 140, 120, 60, k.soft, 0.55); k.line([[40, 140], [160, 140], [160, 200], [40, 200], [40, 140]], k.ink, 1.5);
      k.box(92, 124, 58, 16, k.ink); if (I > 0) k.box(92, 131, 58, 3, k[c.beam], 0.3 + 0.7 * I / 60);
      k.line([[112, 124], [104, 90], [70, 76], [36, 76]], GOLD, 3);
      k.line(Array.from({ length: 41 }, (_, i) => { const u = i / 40 * 2 * Math.PI; return [262 + 12 * Math.cos(u), 132 + 46 * Math.sin(u)]; }), CYAN, 2.5);
      if (on) { k.area([[150, 130], [262, 98], [262, 166], [150, 134]], k[c.beam], 0.15 + 0.35 * strong); k.area([[262, 98], [420, 98], [420, 166], [262, 166]], k[c.beam], 0.15 + 0.35 * strong); }
      else if (I > 0) for (let i = 0; i < 6; i++) { const q = -1.2 + 0.48 * i; k.line([[154, 132], [154 + 30 * Math.cos(q), 132 + 30 * Math.sin(q)]], k[c.beam], 1.5); }
      k.text("wire", 36, 64, { c: k.soft, size: 16 }); k.text("metal block", 100, 222, { align: "center", c: k.soft, size: 16 });
      k.text("chip on top, 0.3 mm long", 120, 244, { align: "center", c: k.soft, size: 16 }); k.text("lens", 262, 74, { align: "center", c: k.soft, size: 16 });
      if (on) k.text("beam", 388, 88, { align: "center", bold: true, size: 17 });
      Lab.parts.frame(k, [92, 123, 150, 141], [470, 40], [470, 300]);
      /* ---- the junction from the side ---- */
      k.box(470, 40, 410, 260, k.paper); k.line([[470, 40], [880, 40], [880, 300], [470, 300], [470, 40]], k.ink, 2);
      k.text("the junction, from the side", 675, 30, { align: "center", bold: true, size: 18 });
      const L = 500, R = 850, J = 118;
      k.box(L, 56, R - L, 50, CYAN, 0.12); k.box(L, 130, R - L, 50, GOLD, 0.12); k.box(L, 106, R - L, 24, k[c.beam], on ? 0.25 + 0.3 * strong : 0.1);
      k.line([[L, 56], [L, 180]], k.ink, 5); k.line([[R, 56], [R, 180]], k.ink, 5);
      const many = Math.round(4 + Math.min(I, ITH) / 3);      // above the start the number held stays put: every extra pair becomes light
      for (let i = 0; i < many; i++) { const x = L + 14 + (R - L - 28) * hash(i), f = (t * (0.3 + 0.2 * hash(i + 5)) * (1 + 3 * strong) + hash(i + 9)) % 1; k.dot(x, 85 + 27 * f, 5, k.ink); k.ring(L + 14 + (R - L - 28) * hash(i + 50), 151 - 27 * f, 5, k.ink, 2); }
      if (on) for (let row = 0; row < 3; row++) k.line(Array.from({ length: 141 }, (_, i) => { const x = L + 6 + (R - L - 12) * i / 140; return [x, J - 6 + 6 * row + (2 + 3 * strong) * Math.sin(i * 0.5 - 9 * t + 2 * row)]; }), k[c.beam], 1.8);
      else for (let i = 0; i < Math.round(I / 4); i++) { const x = L + 30 + (R - L - 60) * hash(i + 20), q = 2 * Math.PI * hash(i + 40), r = 8 + 26 * ((t * 0.8 + hash(i)) % 1); k.arrow(x, J, x + r * Math.cos(q), J + r * Math.sin(q), k[c.beam], 1.8); }
      if (on) k.arrow(R + 3, J, R + 26, J, k[c.beam], 5);
      k.text("electrons come from above", L + 6, 74, { size: 15 }); k.text("holes from below", L + 6, 172, { size: 15 });
      k.text("cut face: mirror", L - 4, 198, { c: k.soft, size: 15 }); k.text("cut face: mirror", R + 4, 198, { align: "right", c: k.soft, size: 15 });
      /* the atoms, to scale: 1 nm is 80 units */
      const U = 80, x0 = 600, y0 = 290, place = (row) => c.shift[row % c.shift.length] / 3;
      for (let row = 0; row < 3; row++) for (let n = 0; n < 4; n++) { const x = x0 + U * c.a * (n + place(row) - (place(row) > 0.5 ? 1 : 0)), y = y0 - U * c.step * row;
        if (x > 760) continue; k.line([[x, y], [x, y - U * c.bond]], k.soft, 2);
        if (row < 2) { const nx = x0 + U * c.a * (n + place(row + 1) - (place(row + 1) > 0.5 ? 1 : 0)); for (const to of [nx, nx - U * c.a, nx + U * c.a]) if (Math.abs(to - x) < U * c.a * 0.45) k.line([[x, y - U * c.bond], [to, y - U * c.step]], k.soft, 2); }
        k.dot(x, y, 7, GOLD); k.dot(x, y - U * c.bond, 5.5, k[c.c]); }
      k.line([[492, 288], [492 + U * 0.5, 288]], k.ink, 2); k.text("0.5 nm", 512, 280, { align: "center", size: 15 });
      k.dot(782, 228, 7, GOLD); k.text("gallium", 796, 234, { size: 15 }); k.dot(782, 252, 5.5, k[c.c]); k.text(c.other, 796, 258, { size: 15 });
      /* ---- light against current ---- */
      const g = k.plot({ x: 70, y: 376, w: 350, h: 200, xr: [0, 60], yr: [0, 40], xt: [0, 20, 40, 60], yt: [0, 10, 20, 30, 40], xl: "current (mA)", yl: "light out (mW)" });
      k.line(Array.from({ length: 121 }, (_, i) => [g.X(i / 2), g.Y(power(i / 2, c))]), k[c.beam], 3); k.dot(g.X(I), g.Y(power(I, c)), 7, k.ink);
      /* ---- its colours ---- */
      const wide = c.nm === 870 ? 40 : 20;
      const h = k.plot({ x: 530, y: 376, w: 330, h: 200, xr: [c.nm - wide, c.nm + wide], yr: [0, 1.1], xt: [c.nm - wide, c.nm, c.nm + wide], yt: [0, 1], xl: "wavelength (nm)", yl: "strength (each at its own scale)" });
      k.line(Array.from({ length: 331 }, (_, i) => { const nm = c.nm - wide + 2 * wide * i / 330, w = on ? wide * 0.02 : wide * 0.45; return [h.X(nm), h.Y(I === 0 ? 0 : Math.exp(-(((nm - c.nm) / w) ** 2)))]; }), k[c.beam], 3);
      k.foot(mw(I, c) + " mW: " + (I === 0 ? "dark" : on ? "a beam of one narrow colour" : "a weak glow, every way, many colours"));
    } });

  /* ---- fig2: what the chip does to each colour, for so many electrons ---- */
  const KT = 0.025852, EG = 1.424, NC = 4.7e17, NV = 9.0e18, MR = 0.063 * 0.51 / (0.063 + 0.51);
  const fermi = (x) => { let s = 0; const top = Math.max(x, 0) + 30, n = 600, d = top / n; for (let i = 0; i < n; i++) { const e = (i + 0.5) * d; s += Math.sqrt(e) / (1 + Math.exp(e - x)); } return s * d * 2 / Math.sqrt(Math.PI); };
  const level = (ratio) => { let a = -12, b = 40; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (fermi(m) < ratio) a = m; else b = m; } return (a + b) / 2; };
  const cache = {};
  const gain = (n) => {
    const key = n.toFixed(3); if (cache[key]) return cache[key];
    const ec = level(n * 1e18 / NC), ev = level(n * 1e18 / NV);
    const at = (E) => { const d = E - EG; if (d <= 0) return 0; const fc = 1 / (1 + Math.exp(d * MR / 0.063 / KT - ec)), fv = 1 / (1 + Math.exp(d * MR / 0.51 / KT - ev)); return Math.sqrt(d) * (fc + fv - 1); };
    return (cache[key] = { at, edge: ec + ev });
  };
  Lab("fig2", { h: 372, foot: true, label: "What gallium arsenide does to light of each photon energy, for a chosen number of electrons in each cubic centimetre",
    say: (s) => { const g = gain(+s.n); return (+s.n).toFixed(1) + " times ten to the eighteenth electrons in each cubic centimetre: " + (g.edge > 0.15 ? "light just above the gap grows." : g.edge < -0.15 ? "every colour above the gap is swallowed." : "light just above the gap is neither swallowed nor grown."); },
    find: [["Find the number of electrons where light just above the gap is neither swallowed nor grown.", (s) => Math.abs(+s.n - 1.3) < 0.05]],
    controls: [{ name: "n", label: "Electrons in each cm³", min: 0.5, max: 4, step: 0.1, value: 0.5, show: (v) => (+v).toFixed(1) + " × 10¹⁸" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED, violet: VIO } = k);
      const g = gain(+s.n), p = k.plot({ x: 80, y: 46, w: 780, h: 256, xr: [1.38, 1.6], yr: [-0.45, 0.25], xt: [1.38, 1.42, 1.46, 1.5, 1.54, 1.58], yt: [-0.4, -0.2, 0, 0.2], xl: "energy of one photon (eV)", yl: "grows ↑ swallowed ↓" });
      k.line([[p.X(1.38), p.Y(0)], [p.X(1.6), p.Y(0)]], k.ink, 1.5, [6, 5]); k.line([[p.X(EG), p.Y(-0.45)], [p.X(EG), p.Y(0.25)]], k.soft, 1.5, [3, 4]);
      k.text("the gap, 1.42 eV", p.X(EG) + 8, p.Y(0.22), { c: k.soft, size: 16 });
      k.line(Array.from({ length: 441 }, (_, i) => { const E = 1.38 + 0.22 * i / 440; return [p.X(E), p.Y(Math.max(-0.45, Math.min(0.25, g.at(E))))]; }), RED, 3.5);
      k.foot(g.edge > 0.15 ? "light just above the gap grows" : g.edge < -0.15 ? "every colour above the gap is swallowed" : "at the gap: neither swallowed nor grown");
    } });
})();
