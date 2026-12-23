(function () {
  "use strict";
  const C2 = 1.438777e7, kB = 8.617333e-5, HC = 1239.84;             // nm K, eV per K, eV nm
  const lob = (l, m, a, b) => Math.exp(-0.5 * ((l - m) * (l < m ? a : b)) ** 2);                          // fits of the eye's response, see Sources
  const eye = Array.from({ length: 81 }, (_, i) => { const l = 380 + 5 * i; return [l, 0.362 * lob(l, 442, 0.0624, 0.0374) + 1.056 * lob(l, 599.8, 0.0264, 0.0323) - 0.065 * lob(l, 501.1, 0.049, 0.0382), 0.821 * lob(l, 568.8, 0.0213, 0.0247) + 0.286 * lob(l, 530.9, 0.0613, 0.0322), 1.217 * lob(l, 437, 0.0845, 0.0278) + 0.681 * lob(l, 459, 0.0385, 0.0725)]; });
  const planck = (l, T) => (l < 20 ? 0 : (1000 / l) ** 5 / Math.expm1(C2 / (l * T))), old = (l, T) => (1000 / l) ** 5 * l * T / C2;
  function look(T) { const s = eye.reduce((q, [l, x, y, z]) => { const r = planck(l, T); return [q[0] + r * x, q[1] + r * y, q[2] + r * z]; }, [0, 0, 0]), [X, Y, Z] = s, m = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v)), top = Math.max(...m); return "rgb(" + m.map((v) => { v /= top; return Math.round(255 * (v < 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(",") + ")"; }
  const seen = (T) => { let q = 0; for (let l = 400.5; l < 700; l++) q += planck(l, T); return q / ((T / C2) ** 4 * 1e15 * Math.PI ** 4 / 15); }, peak = (T) => 2.89777e6 / T;
  const power = (T) => { const P = 5.670374e-8 * T ** 4; return P > 9.95e8 ? (P / 1e9).toFixed(1) + " GW" : P > 1e6 ? (P / 1e6).toPrecision(2) + " MW" : (P / 1e3).toFixed(0) + " kW"; }, part = (v) => (v < 0.001 ? "less than 0.1%" : v < 0.1 ? (100 * v).toFixed(1) + "%" : Math.round(100 * v) + "%");
  Lab("fig1", { h: 500, label: "The light of a glowing body against wavelength",
    say: (s) => s.T + " kelvin. The peak is at " + Math.round(peak(s.T)) + " nanometres, " + (peak(s.T) > 700 ? "in the infrared" : peak(s.T) < 400 ? "in the ultraviolet" : "in the visible part") + ". The eye can see " + part(seen(s.T)) + " of the light. One square metre sends out " + power(s.T) + "." + (s.old ? " The old theory fits long waves and grows without end for short ones." : ""),
    find: [["Put the peak in the middle of what the eye sees.", (s) => Math.abs(peak(s.T) - 550) < 12], ["Find how much of the light of a lamp wire (2800 K) you can see.", (s) => s.T === 2800], ["Find a temperature with less than a third of the light visible, but the peak in the ultraviolet.", (s) => s.T > 7300 && seen(s.T) < 0.333]],
    controls: [{ name: "old", options: ["With lumps", "Old theory, no lumps"], value: 0 }, { name: "T", label: "Temperature", min: 1000, max: 12000, step: 50, value: 1000, show: (v) => v + " K" }],
    draw(k, s) {
      const top = planck(peak(s.T), s.T), f = (l) => planck(l, s.T) / top, p = k.plot({ x: 60, y: 50, w: 570, h: 370, xr: [0, 3000], yr: [0, 1.15], xl: "wavelength (nm)", yl: "light (always drawn to the same height)", xt: [0, 500, 1000, 1500, 2000, 2500, 3000] });
      for (let l = 400; l < 700; l += 5) k.area([[p.X(l), p.Y(0)], [p.X(l), p.Y(f(l))], [p.X(l + 5.6), p.Y(f(l + 5))], [p.X(l + 5.6), p.Y(0)]], Lab.colour(l), 0.85);
      p.curve((l) => (s.old ? Math.min(9, old(Math.max(l, 30), s.T) / top) : 9), k.gold, s.old ? 3 : 0.01, [9, 7]); p.curve(f, k.ink, 3); const m = peak(s.T); k.line([[p.X(m), p.Y(1)], [p.X(m), p.Y(1.1)]], k.red, 3); k.text(Math.round(m) + " nm", Math.min(560, Math.max(100, p.X(m))), p.Y(1.115), { align: "center", size: 18 });
      k.text("ultraviolet", p.X(190), 408, { align: "center", size: 15, c: k.soft }); k.text("infrared", p.X(900), 408, { align: "center", size: 15, c: k.soft });
      if (s.old) k.text("old theory", 520, 100, { c: k.gold, size: 18 });
      const c = look(s.T); k.dot(765, 160, 74, c); k.text("its colour", 765, 268, { align: "center", c: k.soft, size: 18 });
      k.text("you can see", 765, 314, { align: "center" }); k.text(part(seen(s.T)), 765, 340, { align: "center" }); k.text("each square metre", 765, 376, { align: "center", c: k.soft, size: 18 }); k.text("sends out " + power(s.T), 765, 402, { align: "center" });
    } });

  const g = (x) => (x < 1e-6 ? 1 : x / Math.expm1(x));
  Lab("fig2", { h: 480, label: "The energy steps of one swing of light and how often each is found",
    say: (s) => { const hf = HC / (1000 * 10 ** s.l), x = hf / (kB * s.T); return "Wavelength " + (10 ** s.l).toPrecision(2) + " micrometres, " + s.T + " kelvin. One step is " + x.toPrecision(2) + " times k T. The mean energy is " + (g(x) < 0.001 ? "less than 0.1" : (100 * g(x)).toFixed(g(x) < 0.1 ? 1 : 0)) + " percent of what the old theory says."; },
    find: [["Put a swing to sleep: less than 1% of the old value.", (s) => g(HC / (1000 * 10 ** s.l) / (kB * s.T)) < 0.01], ["Make the old theory right to within a tenth.", (s) => g(HC / (1000 * 10 ** s.l) / (kB * s.T)) > 0.9]],
    controls: [{ name: "l", label: "Wavelength", min: -0.5, max: 1.5, step: 0.01, value: 0.3, show: (v) => (10 ** v).toPrecision(2) + " µm" }, { name: "T", label: "Temperature", min: 1000, max: 12000, step: 50, value: 5750, show: (v) => v + " K" }],
    draw(k, s) {
      const hf = HC / (1000 * 10 ** s.l), kT = kB * s.T, x = hf / kT, Y = (E) => 410 - 100 * E, q = 1 - Math.exp(-x);
      k.line([[80, 40], [80, 410]], k.soft, 2); [0, 1, 2, 3].forEach((v) => k.text(v, 66, Y(v) + 6, { align: "right", size: 17, c: k.soft })); k.text("energy (eV)", 40, 26, { size: 17, c: k.soft });
      for (let n = 0; n * hf < 3.65; n++) { const y = Y(n * hf), P = q * Math.exp(-n * x); k.line([[90, y], [400, y]], k.line_, hf < 0.12 ? 1 : 2); if (P > 0.0015) k.line([[92, y], [92 + 300 * P / Math.max(q, 0.0001) * Math.min(1, 0.35 + q), y]], k.violet, Math.max(2, Math.min(12, 60 * hf))); }
      k.line([[90, Y(kT)], [400, Y(kT)]], k.red, 2.5, [9, 7]); k.box(208, Y(kT) - 28, 192, 25, k.paper); k.text("old theory: mean = kT", 396, Y(kT) - 9, { align: "right", size: 17, c: k.red });
      k.text("one step: " + (hf < 0.1 ? hf.toFixed(3) : hf.toFixed(2)) + " eV", 90, 450, { size: 19 });
      const p = k.plot({ x: 500, y: 70, w: 360, h: 270, xr: [0, 8], yr: [0, 1.05], xl: "one step ÷ kT", yl: "mean energy ÷ kT", xt: [0, 2, 4, 6, 8], yt: [0, 0.5, 1] }); k.line([[500, p.Y(1)], [860, p.Y(1)]], k.red, 2, [9, 7]); p.curve(g, k.violet); k.dot(p.X(Math.min(8, x)), p.Y(g(x)), 9, k.violet);
      k.text("the lumps leave " + (g(x) < 0.001 ? "less than 0.1%" : (100 * g(x)).toFixed(g(x) < 0.1 ? 1 : 0) + "%"), 680, 450, { align: "center", bold: true });
    } });
})();
