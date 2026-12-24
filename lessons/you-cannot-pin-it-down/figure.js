(function () {
  "use strict";
  const HM = 0.1157676;                                              // hbar / electron mass, in nm^2 per fs; 1 nm/fs is 1000 km/s
  function look(s) {                                                  // the wave on a grid, its two spreads, and the chance of each wave number
    const c = s.two ? 0.35 : 0, f = (x) => Math.exp(-(((x - c) / 2 / s.w) ** 2)) + (c ? Math.exp(-(((x + c) / 2 / s.w) ** 2)) : 0), h = 0.005; let n = 0, xx = 0, kk = 0;
    for (let x = -3; x < 3; x += h) { const p = f(x), q = (f(x + h) - f(x - h)) / 2 / h; n += p * p; xx += x * x * p * p; kk += q * q; }
    return { f, dx: Math.sqrt(xx / n), dk: Math.sqrt(kk / n), speed: (k) => Math.exp(-2 * (s.w * k) ** 2) * (c ? Math.cos(k * c) ** 2 : 1) };
  }
  Lab("fig1", { h: 537, foot: true, label: "A wave in one place, and the speeds it is made of",
    say: (s) => { const q = look(s); return (s.two ? "Two lumps, each " : "One bell, ") + s.w.toFixed(2) + " nanometres wide. The place is uncertain by " + q.dx.toFixed(2) + " nanometres and the speed by " + (1000 * HM * q.dk).toFixed(0) + " kilometres per second. The product is " + (2 * q.dx * q.dk).toFixed(2) + " times the smallest possible."; },
    find: [["Settle the speed to within 200 km/s.", (s) => 1000 * HM * look(s).dk < 200], ["Make a product more than three times the smallest.", (s) => { const q = look(s); return 2 * q.dx * q.dk > 3; }]],
    controls: [{ name: "two", options: ["One bell", "Two lumps"], value: 0 }, { name: "w", label: "Width", min: 0.05, max: 0.4, step: 0.01, value: 0.15, show: (v) => v.toFixed(2) + " nm" }],
    draw(k, s) {
      const q = look(s), X = (x) => 450 + x * 270, y = 150, top = q.f(s.two ? 0.35 : 0), xs = Array.from({ length: 1201 }, (_, i) => -1.6 + i * 3.2 / 1200);
      k.area([[X(-1.6), y], ...xs.map((x) => [X(x), y - 100 * (q.f(x) / top) ** 2]), [X(1.6), y]], k.violet, 0.28);
      k.line(xs.map((x) => [X(x), y - 100 * q.f(x) / top]), k.violet, 2.5);
      k.line([[X(-1.6), y], [X(1.6), y]], k.soft, 1.5); for (const v of [-1, 0, 1]) { k.line([[X(v), 254], [X(v), 262]], k.soft, 1.5); k.text(String(v), X(v), 282, { c: k.soft, size: 17, align: "center" }); } k.line([[X(-1.6), 254], [X(1.6), 254]], k.soft, 1.5);
      // a hydrogen atom to the same scale: its cloud fades as exp(-2r / a0), with a0 = 0.0529 nm, 270 units to the nanometre
      const ax = X(-1.3), ay = 206; for (let r = 30; r > 0; r -= 2) k.dot(ax, ay, r, k.violet, 0.02 + 0.2 * (Math.exp(-r / 7.15) - Math.exp(-(r + 2) / 7.15)) * 2); k.dot(ax, ay, 2.5, k.red);
      k.text("a hydrogen atom, same scale", ax + 40, ay + 6, { c: k.soft, size: 18 });
      k.text("place (nm)", X(1.6), 282, { c: k.soft, size: 18, align: "right" }); k.text("uncertain by " + q.dx.toFixed(2) + " nm", 18, 34, { bold: true });
      // a bar across each spread: one uncertainty to either side of the middle
      const span = (a, c, y) => { k.line([[a, y], [c, y]], k.ink, 4); for (const x of [a, c]) k.line([[x, y - 9], [x, y + 9]], k.ink, 3); };
      span(X(-q.dx), X(q.dx), 176);
      const V = (v) => 450 + v * 432 / 3, vs = Array.from({ length: 601 }, (_, i) => -3 + i / 100), b = 470;
      k.area([[V(-3), b], ...vs.map((v) => [V(v), b - 120 * q.speed(v / HM)]), [V(3), b]], k.cyan, 0.5); k.line([[V(-3), b], [V(3), b]], k.soft, 1.5);
      for (const v of [-2, 0, 2]) { k.line([[V(v), b], [V(v), b + 7]], k.soft, 1.5); k.text(String(v), V(v), b + 26, { c: k.soft, size: 17, align: "center" }); }
      // the electron of that atom: its speed, root mean square, is c / 137 = 2190 km/s
      span(V(-HM * q.dk), V(HM * q.dk), 430);
      const vh = V(2.19); k.line([[vh, 412], [vh, b]], k.red, 2, [5, 5]); k.text("hydrogen's electron:", vh, 380, { align: "center", size: 18 }); k.text("about 2200 km/s", vh, 403, { align: "center", size: 18 });
      k.text("speed (1000 km/s)", 882, b + 50, { c: k.soft, size: 18, align: "right" }); k.text("uncertain by " + (1000 * HM * q.dk).toFixed(0) + " km/s", 18, 350, { bold: true });
      k.foot("product: " + (2 * q.dx * q.dk).toFixed(2) + " × the smallest possible");
    } });

  const wide = (s) => Math.hypot(s.w, HM * s.t / 2 / s.w);
  Lab("fig2", { h: 400, foot: true, label: "A wave spreading as time goes by",
    say: (s) => "It starts " + s.w.toFixed(2) + " nanometres wide. After " + s.t.toFixed(1) + " femtoseconds it is " + wide(s).toFixed(2) + " nanometres wide.",
    find: [["Find the start that is narrowest after 5 fs.", (s) => Math.abs(s.t - 5) < 0.06 && Math.abs(s.w - 0.54) < 0.035]],
    controls: [{ name: "w", label: "Width at the start", min: 0.1, max: 1.5, step: 0.02, value: 0.2, show: (v) => v.toFixed(2) + " nm" }, { name: "t", label: "Time", min: 0, max: 10, step: 0.1, value: 5, show: (v) => v.toFixed(1) + " fs" }],
    draw(k, s) {
      const p = k.plot({ x: 30, y: 60, w: 840, h: 250, xr: [-6, 6], yr: [0, 1.05], xl: "place (nm)", yl: "chance of finding the electron (each curve drawn to the same height)", xt: [-6, -4, -2, 0, 2, 4, 6] }), f = (w) => (x) => Math.exp(-x * x / 2 / w / w), w = wide(s);
      const pts = Array.from({ length: 401 }, (_, i) => { const x = -6 + i * 0.03; return [p.X(x), p.Y(f(w)(x))]; }); k.area([[30, p.Y(0)], ...pts, [870, p.Y(0)]], k.violet, 0.3); k.line(pts, k.violet, 3);
      p.curve(f(s.w), k.soft, 2, [8, 6], 800); k.foot("now " + w.toFixed(2) + " nm wide");
    } });
})();
