(function () {
  "use strict";
  const W = 96, H = 60, N = W * H, Tc = 2 / Math.log(1 + Math.SQRT2);
  function sweep(a, T, h) {
    for (let i = 0; i < N; i++) {
      const q = Math.floor(Math.random() * N), x = q % W, y = (q - x) / W, n = a[y * W + (x + 1) % W] + a[y * W + (x + W - 1) % W] + a[((y + 1) % H) * W + x] + a[((y + H - 1) % H) * W + x], d = 2 * a[q] * (n + h);
      if (d <= 0 || Math.random() < Math.exp(-d / T)) a[q] = -a[q];
    }
  }
  const field = (s) => (s.how ? 1.2 * Math.sin(s.ph) : s.h);
  Lab("fig1", { h: 440, animate: true, warm: 0.6, label: "A sheet of tiny magnets that copy their neighbours",
    say: (s) => (s.how ? "The field is being swept back and forth." : "The field is " + s.h.toFixed(2) + ".") + " The temperature is " + s.T + " percent of the Curie temperature. On average the sheet is " + Math.round(100 * Math.abs(s.m)) + " percent " + (s.m >= 0 ? "up" : "down") + ". " + (s.T < 100 ? "Patches hold together." : s.T > 100 ? "There is no lasting order." : ""),
    find: [["Line up more than 90% and then keep it with the field at zero.", (s) => !s.how && Math.abs(s.h) < 0.01 && Math.abs(s.m) > 0.9], ["Sweep the field and draw an open loop.", (s) => s.how && s.T <= 85 && s.path.length > 600]],
   
    controls: [{ name: "how", options: ["Set the field by hand", "Sweep the field"], value: 0 },
      { name: "T", label: "Temperature", min: 40, max: 200, step: 5, value: 70, show: (v) => v + "%" }, { name: "h", label: "Field", min: -1, max: 1, step: 0.05, value: 0, show: (v) => v.toFixed(2), when: (s) => !s.how }],
    init(s) { s.a = Int8Array.from({ length: N }, () => (Math.random() < 0.5 ? 1 : -1)); s.path = []; s.ph = 0; s.m = 0; },
    change(s, name) { if (name === "how" || name === "T") { s.path = []; s.ph = 0; } },
    step(s, dt) {
      if (s.how) s.ph += dt * 0.7;
      for (let i = 0; i < 2; i++) sweep(s.a, s.T / 100 * Tc, field(s));
      s.m = s.a.reduce((p, q) => p + q, 0) / N; if (s.how) { s.path.push([field(s), s.m]); if (s.path.length > 1500) s.path.shift(); }
    },
    draw(k, s) {
      k.box(0, 0, 576, 360, k.wash); k.g.fillStyle = k.violet; for (let i = 0; i < N; i++) if (s.a[i] > 0) k.g.fillRect((i % W) * 6, Math.floor(i / W) * 6, 6, 6);
      const p = k.plot({ x: 640, y: 40, w: 230, h: 290, xr: [-1.25, 1.25], yr: [-1.05, 1.05], xl: "field", yl: "magnetism", xt: [-1, 0, 1], yt: [-1, 0, 1] });
      k.line([[p.X(0), 40], [p.X(0), 330]], k.line_, 1.5); if (s.path.length > 1) k.line(s.path.map(([h, m]) => [p.X(h), p.Y(m)]), k.violet, 2.5);
      k.dot(p.X(field(s)), p.Y(s.m), 8, k.red);
      k.text("Average: " + (100 * Math.abs(s.m)).toFixed(0) + "% " + (Math.abs(s.m) < 0.005 ? "" : s.m > 0 ? "up" : "down"), 0, 402, { bold: true, size: 22 }); k.text(s.T < 100 ? "below the Curie temperature: patches hold together" : s.T > 100 ? "above it: no lasting order" : "right at the Curie temperature", 896, 402, { c: k.soft, align: "right" });
    } });

  const exact = (t) => (t >= 1 ? 0 : (1 - Math.sinh(2 / (t * Tc)) ** -4) ** 0.125), mean = (t) => { if (t >= 1) return 0; let lo = 1e-6, hi = 1; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (Math.tanh(m / t) > m) lo = m; else hi = m; } return lo; };
  Lab("fig2", { h: 400, label: "Magnetism against temperature",
    say: (s) => "At " + s.t + " percent of the Curie temperature, the simple estimate leaves " + Math.round(100 * mean(s.t / 100)) + " percent of the magnetism and the exact answer for a flat sheet " + Math.round(100 * exact(s.t / 100)) + " percent.",
    find: [["Find where the simple estimate has half its magnetism left.", (s) => Math.abs(mean(s.t / 100) - 0.5) < 0.04]],
   
    controls: [{ name: "t", label: "Temperature", min: 20, max: 140, step: 1, value: 80, show: (v) => v + "%" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 560, h: 270, xr: [0.2, 1.4], yr: [0, 1.05], xl: "temperature / Curie temperature", yl: "magnetism with no field", xt: [0.2, 0.6, 1, 1.4], yt: [0, 0.5, 1] }), t = s.t / 100;
      p.curve(mean, k.red, 2, [8, 6], 900); p.curve(exact, k.violet, 3, [], 900); k.dot(p.X(t), p.Y(mean(t)), 6, k.red); k.dot(p.X(t), p.Y(exact(t)), 8, k.violet);
      k.line([[650, 120], [690, 120]], k.violet, 3); k.text("exact: " + (100 * exact(t)).toFixed(0) + "%", 702, 127); k.line([[650, 160], [690, 160]], k.red, 2, [8, 6]); k.text("estimate: " + (100 * mean(t)).toFixed(0) + "%", 702, 167);
    } });
})();
