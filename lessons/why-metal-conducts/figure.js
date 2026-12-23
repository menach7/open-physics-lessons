(function () {
  "use strict";
  const A = [-5, 2], beta = (i, a) => [1.5 * Math.exp(-(a - 0.3) / 0.09), 2 * Math.exp(-(a - 0.3) / 0.11)][i];
  const level = (i, q, N, a) => A[i] + 2 * beta(i, a) * Math.cos(Math.PI * q / (N + 1));
  Lab("fig1", { h: 520, label: "Levels of a row of atoms spread into bands",
    say: (s) => { const gap = A[1] - 2 * beta(1, s.a) - A[0] - 2 * beta(0, s.a); return s.N + (s.N === 1 ? " atom" : " atoms " + s.a.toFixed(3) + " nanometres apart") + ", " + (s.e ? "two electrons" : "one electron") + " from each. " + (s.N === 1 ? "Two sharp levels. " : "Each sharp level has become " + s.N + ". ") + (s.N < 8 ? "Too few atoms to call it a solid." : !s.e ? "The lower band is half full, so it conducts." : gap > 0 ? "The lower band is full, with a gap of " + gap.toFixed(1) + " electronvolts above it. It does not conduct." : "The two bands overlap, so it conducts."); },
    find: [["Build an insulator with a gap of more than 5 eV.", (s) => s.N >= 8 && s.e && A[1] - 2 * beta(1, s.a) - A[0] - 2 * beta(0, s.a) > 5], ["Make a solid conduct with two electrons from each atom.", (s) => s.N >= 8 && s.e && A[1] - 2 * beta(1, s.a) < A[0] + 2 * beta(0, s.a)]],
   
    controls: [{ name: "e", label: "Electrons from each atom", options: ["One", "Two"], value: 0 },
      { name: "N", label: "Atoms", min: 1, max: 40, step: 1, value: 1 }, { name: "a", label: "Spacing", min: 0.24, max: 0.7, step: 0.005, value: 0.4, show: (v) => v.toFixed(3) + " nm" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 480, h: 380, xr: [0.24, 0.7], yr: [-12, 10], xl: "distance between atoms (nm)", yl: "energy (eV)", xt: [0.3, 0.4, 0.5, 0.6, 0.7], yt: [-10, -5, 0, 5, 10] });
      for (const i of [0, 1]) for (let q = 1; q <= s.N; q++) p.curve((a) => level(i, q, s.N, a), i ? k.cyan : k.violet, s.N > 12 ? 1 : 2, [], 120);
      k.line([[p.X(s.a), 50], [p.X(s.a), 430]], k.ink, 2, [6, 5]);
      const all = [0, 1].flatMap((i) => Array.from({ length: s.N }, (_, q) => level(i, q + 1, s.N, s.a))).sort((a, b) => a - b), full = s.N * (s.e + 1);
      all.forEach((E, i) => { const n = Math.max(0, Math.min(2, full - 2 * i)); k.line([[620, p.Y(E)], [820, p.Y(E)]], n ? k.red : k.soft, n ? (s.N > 12 ? 3 : 5) : 1.5); });
      k.text("filled", 830, p.Y(all[0]) + 6, { size: 17 }); k.text("empty", 830, p.Y(all[all.length - 1]) + 6, { size: 17, c: k.soft });
      const bottom2 = A[1] - 2 * beta(1, s.a), top1 = A[0] + 2 * beta(0, s.a), metal = s.e === 0 || bottom2 < top1;
      k.text(s.N < 8 ? "Too few atoms to call it a solid" : metal ? "Free places right above: it conducts" : "Full band, gap of " + (bottom2 - top1).toFixed(1) + " eV: it does not", 450, 508, { align: "center", bold: true, size: 22 });
    } });

  Lab("fig2", { h: 430, label: "Share of electrons that heat lifts across a gap",
    say: (s) => "At " + s.T + " kelvin, heat lifts one electron in ten to the power " + [["germanium", 0.66], ["silicon", 1.12], ["diamond", 5.5]].map(([n, g]) => (g / (2 * 8.61733e-5 * s.T) / Math.LN10).toFixed(1) + " in " + n).join(", ") + ".",
    find: [["Find the temperature at which silicon lifts one electron in a million.", (s) => Math.abs(1.12 / (2 * 8.61733e-5 * s.T) / Math.LN10 - 6) < 0.15]],
   
    controls: [{ name: "T", label: "Temperature", min: 100, max: 1000, step: 10, value: 300, show: (v) => v + " K" }],
    draw(k, s) {
      const lg = (g) => -g / (2 * 8.61733e-5 * s.T) / Math.LN10, p = k.plot({ x: 80, y: 50, w: 560, h: 300, xr: [0, 10], yr: [-80, 0], xl: "gap (eV)", yl: "share lifted across, as a power of ten", xt: [0, 2, 4, 6, 8, 10], yt: [-80, -60, -40, -20, 0] });
      p.curve(lg);
      [["Germanium", 0.66], ["Silicon", 1.12], ["Diamond", 5.5], ["Silica glass", 9]].forEach(([n, g], i) => {
        if (lg(g) > -80) k.dot(p.X(g), p.Y(lg(g)), 7); k.text(n, 670, 90 + 62 * i, { bold: true }); k.text("1 in 10 to the " + (-lg(g)).toFixed(lg(g) > -20 ? 1 : 0), 670, 114 + 62 * i, { c: k.soft, size: 18 });
      });
    } });
})();
