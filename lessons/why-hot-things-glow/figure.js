(function () {
  "use strict";
  const C2 = 1.438777e7, kB = 8.617333e-5, HC = 1239.84;             // nm K, eV per K, eV nm
  const lob = (l, m, a, b) => Math.exp(-0.5 * ((l - m) * (l < m ? a : b)) ** 2);                          // fits of the eye's response, see Sources
  const eye = Array.from({ length: 81 }, (_, i) => { const l = 380 + 5 * i; return [l, 0.362 * lob(l, 442, 0.0624, 0.0374) + 1.056 * lob(l, 599.8, 0.0264, 0.0323) - 0.065 * lob(l, 501.1, 0.049, 0.0382), 0.821 * lob(l, 568.8, 0.0213, 0.0247) + 0.286 * lob(l, 530.9, 0.0613, 0.0322), 1.217 * lob(l, 437, 0.0845, 0.0278) + 0.681 * lob(l, 459, 0.0385, 0.0725)]; });
  const planck = (l, T) => (l < 20 ? 0 : (1000 / l) ** 5 / Math.expm1(C2 / (l * T))), old = (l, T) => (1000 / l) ** 5 * l * T / C2;
  function look(T) { const s = eye.reduce((q, [l, x, y, z]) => { const r = planck(l, T); return [q[0] + r * x, q[1] + r * y, q[2] + r * z]; }, [0, 0, 0]), [X, Y, Z] = s, m = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v)), top = Math.max(...m); return "rgb(" + m.map((v) => { v /= top; return Math.round(255 * (v < 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(",") + ")"; }
  const seen = (T) => { let q = 0; for (let l = 400.5; l < 700; l++) q += planck(l, T); return q / ((T / C2) ** 4 * 1e15 * Math.PI ** 4 / 15); }, peak = (T) => 2.89777e6 / T;
  const power = (T) => { const P = 5.670374e-8 * T ** 4; const mw = P / 1e6; return P > 9.95e8 ? (P / 1e9).toFixed(1) + " GW" : P > 1e6 ? (mw < 99.5 ? mw.toPrecision(2) : Math.round(mw / 10) * 10) + " MW" : (P / 1e3).toFixed(0) + " kW"; }, part = (v) => (v < 0.001 ? "less than 0.1%" : v < 0.1 ? (100 * v).toFixed(1) + "%" : Math.round(100 * v) + "%");
  /* Figure 1: the hot thing, a slit, a prism and detectors (left), and the light it sends out against wavelength (right).
     Melting points, from PubChem (NCBI): iron 1811 K, https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/element/26/JSON
     and tungsten 3695 K, https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/element/74/JSON
     The Sun's effective temperature, 5772 K: NASA's Sun Fact Sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html
     (all three read on 24 December 2026).
     IRON and TUNGSTEN: where they melt, in kelvin. WIRE: up to here the thing is drawn as a lamp wire, above it as a star. */
  const IRON = 1811, TUNGSTEN = 3695, WIRE = 3600, SUN = 5772;
  const thing = (T) => (T <= IRON ? ["an iron", "nail"] : T <= WIRE ? ["a tungsten", "lamp wire"] : ["a star", ""]);
  const DET = [2000, 1000, 660, 590, 530, 470, 420, 250];          // nm, from the top: the prism bends the shortest waves most
  const EXIT = [254, 219], DY = (i) => 240 + 25 * i;               // where the light leaves the prism; the height of detector i

  function bench(k, s, f) {
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.ink, size: 18, align: "center", ...o }), c = look(s.T), [n1, n2] = thing(s.T);
    // the hot thing, in the dark so that its glow shows
    k.box(20, 130, 100, 170, "#0b0d1c");
    if (s.T <= IRON) { k.area([[48, 160], [92, 160], [92, 172], [79, 172], [79, 250], [70, 282], [61, 250], [61, 172], [48, 172]], c); }
    else if (s.T <= WIRE) { for (const x of [42, 98]) k.line([[x, 290], [x, 215]], "#8a8fa8", 3); k.line(Array.from({ length: 141 }, (_, i) => { const u = i / 140; return [42 + 56 * u - 5 * Math.sin(14 * Math.PI * u), 215 - 11 * (1 - Math.cos(14 * Math.PI * u)) / 2]; }), c, 3.5); }
    else { k.dot(70, 215, 45, c, 0.3); k.dot(70, 215, 36, c); }
    name(n1, 70, 326); name(n2, 70, 348);
    // light through the slit into the prism
    k.line([[108, 215], [217, 215], EXIT], c, 7);
    k.box(137, 150, 9, 59, k.ink); k.box(137, 221, 9, 59, k.ink); name("slit", 141, 300);
    const glass = [[200, 262], [235, 172], [270, 262]];
    k.area(glass, k.cyan, 0.2); k.line([...glass, glass[0]], k.ink, 2); name("prism", 232, 288);
    // the fan and the detectors: each bar is what that detector reads, next to the brightest wavelength
    DET.forEach((l, i) => {
      const y = DY(i), col = Lab.colour(l), v = f(l), unseen = l < 390 || l > 730;
      k.g.globalAlpha = 0.25 + 0.75 * Math.sqrt(v); k.line([EXIT, [345, y]], col, unseen ? 2 : 3.5, unseen ? [6, 4] : []); k.g.globalAlpha = 1;
      k.box(345, y - 9, 16, 18, col); k.box(366, y - 7, 46, 14, k.wash); k.box(366, y - 7, 46 * v, 14, col);
    });
    name("detectors", 366, 120); k.line([[372, 128], [372, 190]], k.soft, 1.2); name("infrared", 370, 222, { c: k.soft }); name("ultraviolet", 368, 446, { c: k.soft });
  }

  /* How hot, on a scale that gives the low temperatures room, with the places that matter. */
  function scale(k, s) {
    const X = (T) => 40 + 355 * Math.log(T / 1000) / Math.log(12), y = 490;
    k.line([[X(1000), y], [X(12000), y]], k.soft, 3);
    for (const [T, label, dy] of [[IRON, "iron melts", -14], [TUNGSTEN, "tungsten melts", 27], [SUN, "Sun " + SUN + " K", -14]]) { k.line([[X(T), y - 8], [X(T), y + 8]], k.ink, 2); k.text(label, X(T), y + dy, { size: 17, align: "center" }); }
    k.text("1000 K", 22, y + 27, { size: 17, c: k.soft }); k.text("12000 K", 412, y + 27, { size: 17, c: k.soft, align: "right" });
    k.dot(X(s.T), y, 8, k.red);
  }

  Lab("fig1", { h: 540, label: "A glowing thing, its light spread out by a prism onto detectors, and how much light there is at each wavelength",
    say: (s) => { const [n1, n2] = thing(s.T); return n1.replace("a", "A") + (n2 ? " " + n2 : "") + " at " + s.T + " kelvin. The peak is at " + Math.round(peak(s.T)) + " nanometres, " + (peak(s.T) > 700 ? "in the infrared" : peak(s.T) < 400 ? "in the ultraviolet" : "in the visible part") + ". The eye can see " + part(seen(s.T)) + " of the light. One square metre sends out " + power(s.T) + "." + (s.old ? " The old theory fits long waves and grows without end for short ones." : ""); },
    find: [["Put the peak in the middle of what the eye sees.", (s) => Math.abs(peak(s.T) - 550) < 12], ["Find how much of the light of a lamp wire (2800 K) you can see.", (s) => s.T === 2800], ["Find a temperature with less than a third of the light visible, but the peak in the ultraviolet.", (s) => s.T > 7300 && seen(s.T) < 0.333]],
    controls: [{ name: "old", options: ["With lumps", "Old theory, no lumps"], value: 0 }, { name: "T", label: "Temperature", min: 1000, max: 12000, step: 50, value: 1000, show: (v) => v + " K" }],
    draw(k, s) {
      const top = planck(peak(s.T), s.T), f = (l) => planck(l, s.T) / top;
      bench(k, s, f); scale(k, s);
      k.line([[430, 6], [892, 6], [892, 534], [430, 534], [430, 6]], k.soft, 1.5);
      k.text("the light it sends out", 446, 34, { bold: true, size: 19 });
      const p = k.plot({ x: 462, y: 84, w: 408, h: 250, xr: [0, 3000], yr: [0, 1.28], xl: "wavelength (nm)", yl: "light (drawn to the same height)", xt: [0, 1000, 2000, 3000] });
      for (let l = 400; l < 700; l += 5) k.area([[p.X(l), p.Y(0)], [p.X(l), p.Y(f(l))], [p.X(l + 5), p.Y(f(l + 5))], [p.X(l + 5), p.Y(0)]], Lab.colour(l));
      p.curve((l) => (s.old ? Math.min(9, old(Math.max(l, 30), s.T) / top) : 9), k.gold, s.old ? 3 : 0.01, [9, 7]); p.curve(f, k.ink, 3);
      for (const l of DET) { k.dot(p.X(l), p.Y(f(l)), 5.5, Lab.colour(l)); k.ring(p.X(l), p.Y(f(l)), 5.5, k.ink, 1.2); }
      const m = peak(s.T); k.line([[p.X(m), p.Y(1.02)], [p.X(m), p.Y(1.09)]], k.red, 3); k.text(Math.round(m) + " nm", Math.min(830, Math.max(505, p.X(m))), p.Y(1.105), { align: "center", size: 18 });
      if (s.old) k.text("old theory", 866, 140, { c: k.gold, size: 18, align: "right" });
      k.dot(500, 448, 38, look(s.T)); k.text("its colour", 500, 512, { align: "center", c: k.soft, size: 18 });
      k.text("you can see " + part(seen(s.T)) + " of it", 572, 430); k.text("each square metre", 572, 474, { c: k.soft, size: 18 }); k.text("sends out " + power(s.T), 572, 500);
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
