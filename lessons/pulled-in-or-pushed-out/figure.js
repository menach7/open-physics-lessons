(function () {
  "use strict";
  const mu0 = 4e-7 * Math.PI, M = [["Water", -9.0e-6, 1000, "water"], ["Graphite", -4.5e-4, 2200, "#55596b"], ["Copper", -9.6e-6, 8960, "copper"], ["Aluminium", 2.1e-5, 2700, "aluminium"], ["Liquid oxygen", 3.5e-3, 1141, "#7fb2e8"]];
  const ratio = (s) => -M[s.m][1] * s.G / (mu0 * M[s.m][2] * 9.81);                 // magnetic push upwards, in units of the weight
  Lab("fig1", { h: 546, animate: true, label: "A small piece of material above a strong coil",
    say: (s) => { const r = ratio(s); return M[s.m][0] + ", field times change " + s.G + " tesla squared per metre. The coil " + (!s.G ? "does nothing yet. " : (r > 0 ? "pushes it up with " : "pulls it down with ") + Math.abs(r).toFixed(2) + " times its weight. ") + (r >= 1 ? "It floats." : "It rests on the shelf."); },
    find: [["Make water float.", (s) => s.m === 0 && ratio(s) >= 1], ["Find what floats with less than 100 T²/m.", (s) => s.G < 100 && ratio(s) >= 1]],
    controls: [{ name: "m", options: M.map((q) => q[0]), value: 0 }, { name: "G", label: "Field × its change", min: 0, max: 2000, step: 10, value: 400, show: (v) => v + " T²/m" }],
    init(s) { s.y = 0; }, step(s, dt) { s.y += (((ratio(s) >= 1 ? 1 : 0)) - s.y) * Math.min(1, 2.5 * dt); },
    draw(k, s, t) {
      const x = 300, r = ratio(s), y = 268 - 78 * s.y + (s.y > 0.5 ? 4 * Math.sin(1.7 * t) : 0), a = Math.min(1, 0.15 + s.G / 1500);
      for (const q of [-3, -2, -1, 0, 1, 2, 3]) { k.g.globalAlpha = a; k.line(Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [x + q * (24 + 46 * u * u), 400 - 350 * u]; }), k.violet, 3.5 - 0.3 * Math.abs(q)); k.g.globalAlpha = 1; }
      Lab.parts.winding(k, x, 404, 220, 4, 22); k.text("strong coil", x + 126, 452, { c: k.soft, size: 18 }); k.line([[x - 120, 300], [x + 120, 300]], k.soft, 3);
      k.dot(x, y, 32, k[M[s.m][3]] || M[s.m][3]); k.ring(x, y, 32, k[M[s.m][3] + "Edge"] || k.soft, 2); const L = 95, fr = Math.max(-1.6, Math.min(1.6, r)); k.arrow(x + 56, y, x + 56, y + L, k.ink, 5); k.text("weight", x + 70, y + 60, { size: 18 }); if (Math.abs(fr) > 0.03) { k.arrow(x - 56, y, x - 56, y - L * fr, k.red, 5); k.text("magnet", x - 70, y - L * fr / 2 + 6, { size: 18, align: "right" }); }
      k.text(M[s.m][0], 560, 110, { bold: true, size: 26 }); k.text(M[s.m][1] < 0 ? "pushed out of strong fields" : "pulled into strong fields", 560, 142, { c: k.soft }); k.box(0, 498, 900, 48, k.wash); k.text("push of the coil: " + (r < 0 ? "−" : "") + (Math.abs(r) < 10 ? Math.abs(r).toFixed(2) : Math.abs(r).toFixed(0)) + " × its weight", 24, 529, { bold: true });
      k.text(r >= 1 ? "It floats" : M[s.m][1] > 0 ? "It cannot float here" : "Not enough yet", 876, 529, { bold: true, align: "right", c: r >= 1 ? k.violet : k.ink }); if (M[s.m][1] < 0) k.text("floats from " + (mu0 * M[s.m][2] * 9.81 / -M[s.m][1]).toPrecision(2).replace(/e\+?(\d+)/, (_, e) => "×10^" + e).replace("1.4×10^3", "1400").replace("1.2×10^4", "12 000") + " T²/m", 560, 190, { c: k.soft });
    } });

  const x = (s) => 0.671714 * s.B / s.T;                                       // Bohr magneton / Boltzmann constant, in K per T
  Lab("fig2", { split: 451, h: 452, label: "A hundred small magnets between field and heat",
    say: (s) => "Field " + s.B.toFixed(1) + " tesla, " + s.T + " kelvin. " + (50 * (1 + Math.tanh(x(s)))).toFixed(1) + " percent point along the field and the rest against it. The material has " + (100 * Math.tanh(x(s))).toFixed(1) + " percent of its greatest magnetism.",
    find: [["Get nine in ten to follow the field.", (s) => 50 * (1 + Math.tanh(x(s))) >= 90], ["See how little happens at 300 K, even at 10 T.", (s) => s.T >= 295 && s.B === 10]],
    controls: [{ name: "B", label: "Field", min: 0, max: 10, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " T" }, { name: "T", label: "Temperature", min: 1, max: 300, step: 1, value: 20, show: (v) => v + " K" }],
    draw(k, s) {
      const m = Math.tanh(x(s)), up = Math.round(50 * (1 + m)); for (let i = 0; i < 100; i++) { const X = 50 + 38 * (i % 10), Y = 56 + 33 * Math.floor(i / 10), u = (i * 37) % 100 < up ? 1 : -1; k.arrow(X, Y + 11 * u, X, Y - 11 * u, u > 0 ? k.violet : k.cyan, 3); }
      k.box(0, 404, 900, 48, k.wash); k.text((50 * (1 + m)).toFixed(1) + "% along the field", 24, 435, { bold: true });
      const p = k.plot({ x: 520, y: 60, w: 350, h: 270, xr: [0, 6], yr: [0, 1.03], xl: "field / temperature (T/K)", yl: "magnetism (greatest = 1)", xt: [0, 2, 4, 6], yt: [0, 0.5, 1] }); p.curve((q) => Math.tanh(0.671714 * q)); k.dot(p.X(Math.min(6, s.B / s.T)), p.Y(m), 8, k.red);
    } });
})();
