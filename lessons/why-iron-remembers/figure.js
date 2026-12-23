(function () {
  "use strict";      // meter, glow colour and frame of figure 1 are in Lab.parts
  const CURIE = 1043;      // kelvin, as in the text. The slider stops at 170 %, 1773 K, under iron's melting point, 1811 K (PubChem, element 26)
  const W = 96, H = 60, N = W * H, Tc = 2 / Math.log(1 + Math.SQRT2);
  function sweep(a, T, h) {
    for (let i = 0; i < N; i++) {
      const q = Math.floor(Math.random() * N), x = q % W, y = (q - x) / W, n = a[y * W + (x + 1) % W] + a[y * W + (x + W - 1) % W] + a[((y + 1) % H) * W + x] + a[((y + H - 1) % H) * W + x], d = 2 * a[q] * (n + h);
      if (d <= 0 || Math.random() < Math.exp(-d / T)) a[q] = -a[q];
    }
  }
  const field = (s) => (s.how ? 1.2 * Math.sin(s.ph) : s.h);
  Lab("fig1", { h: 420, animate: true, warm: 0.6, label: "An iron bar in a coil over a flame, and a model of the patches inside it",
    say: (s) => (s.how ? "The field is being swept back and forth." : "The field is " + s.h.toFixed(2) + ".") + " The temperature is " + s.T + " percent of the Curie temperature. On average the sheet is " + Math.round(100 * Math.abs(s.m)) + " percent " + (s.m >= 0 ? "up" : "down") + ". " + (s.T < 100 ? "Patches hold together." : s.T > 100 ? "There is no lasting order." : ""),
    find: [["Line up more than 90% and then keep it with the field at zero.", (s) => !s.how && Math.abs(s.h) < 0.01 && Math.abs(s.m) > 0.9], ["Sweep the field and draw an open loop.", (s) => s.how && s.T <= 85 && s.path.length > 600]],
   
    controls: [{ name: "how", options: ["Set the field by hand", "Sweep the field"], value: 0 },
      { name: "T", label: "Temperature", min: 40, max: 170, step: 5, value: 70, show: (v) => v + "%" }, { name: "h", label: "Field", min: -1, max: 1, step: 0.05, value: 0, show: (v) => v.toFixed(2).replace("-", "−"), when: (s) => !s.how }],
    init(s) { s.a = Int8Array.from({ length: N }, () => (Math.random() < 0.5 ? 1 : -1)); s.path = []; s.ph = 0; s.m = 0; },
    change(s, name) { if (name === "how" || name === "T") { s.path = []; s.ph = 0; } },
    step(s, dt) {
      if (s.how) s.ph += dt * 0.7;
      for (let i = 0; i < 2; i++) sweep(s.a, s.T / 100 * Tc, field(s));
      s.m = s.a.reduce((p, q) => p + q, 0) / N; if (s.how) { s.path.push([field(s), s.m]); if (s.path.length > 1500) s.path.shift(); }
    },
    draw(k, s) {
      /* the set-up: the bar in its coil, the supply and the meter, the flame. Field up: the current climbs the coil and runs to the
         right across its front, so anticlockwise seen from above, which puts the field up (the right-hand rule). */
      const BX = 175, h = field(s), K = s.T / 100 * CURIE, way = h > 0.005 ? 1 : h < -0.005 ? -1 : 0, steel = "#8a8f9e";
      const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
      const front = (y0) => Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [BX - 40 * Math.cos(Math.PI * u), y0 - 13 * u + 10 * Math.sin(Math.PI * u)]; });
      const rear = (y0) => Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [BX + 40 * Math.cos(Math.PI * u), y0 - 13 - 13 * u - 10 * Math.sin(Math.PI * u)]; });
      const turns = [270, 244, 218, 192, 166, 140];
      for (const y of turns) k.line(rear(y), k.soft, 3);
      const bar = [[BX - 19, 72], [BX + 19, 72], [BX + 19, 308], [BX - 19, 308]];
      k.area(bar, steel); if (K > 800) k.area(bar, Lab.parts.blackbody(K), Math.min(0.95, (K - 800) / 500)); k.line([...bar, bar[0]], k.ink, 2);
      for (const y of [...turns, 114]) { const q = front(y); k.line(y === 114 ? q.slice(0, 17) : q, k.gold, 5); }
      if (way) for (const y of [244, 192, 140]) k.arrow(BX - 9 * way, y + 3.6 - 1.2 * way, BX + 9 * way, y + 3.6 - 8.4 * (way > 0 ? 1 : -0.1), k.ink, 3);
      k.line([[BX + 40, 101], [BX + 40, 92], [134, 92], [134, 62], [86, 62]], k.gold, 3); k.line([[26, 62], [10, 62], [10, 290], [23, 290]], k.gold, 3); k.line([[117, 290], [126, 290], [126, 270], [BX - 40, 270]], k.gold, 3);
      Lab.parts.meter(k, 56, 62, 30, 0.5 + h / 2.4); Lab.parts.battery(k, 70, 290, way > 0 ? "−   +" : way < 0 ? "+   −" : "off");
      name("current meter", 56, 22); name("battery", 70, 332); name("coil", 126, 186, { align: "right" }); name("iron bar", BX, 52, { c: k.ink });
      const show = Math.min(1, Math.abs(s.m) * 1.5);
      if (show > 0.05) { k.g.globalAlpha = show; for (const [str, y] of [[s.m > 0 ? "N" : "S", 92], [s.m > 0 ? "S" : "N", 301]]) { k.dot(BX, y - 6, 12, k.paper); k.text(str, BX, y, { align: "center", bold: true, size: 19 }); } k.g.globalAlpha = 1; }
      // the flame: taller and wider when hotter. Its own colours, outlined, so it reads on both pages
      const hot = Math.min(1, Math.max(0, (K - 400) / 1370)), tall = 26 + 36 * hot, wide = 11 + 8 * hot;
      const flame = (w, h) => Array.from({ length: 33 }, (_, i) => { const u = i / 32 * 2 * Math.PI, up = (1 - Math.cos(u)) / 2; return [BX + w * Math.sin(u) * (1 - up) ** 0.6 * 1.6, 372 - h * up]; });
      k.area(flame(wide, tall), "#f2661b"); k.line([...flame(wide, tall), flame(wide, tall)[0]], "#b83c0a", 1.5);
      k.area(flame(wide * 0.62, tall * 0.66), "#ffb21e"); k.area(flame(wide * 0.3, tall * 0.34), "#4f8ff7");
      k.box(BX - 24, 373, 48, 7, k.soft); k.box(BX - 7, 380, 14, 8, k.soft);
      name("flame", BX - 36, 370, { align: "right" }); name(Math.round(K) + " K", BX, 406, { bold: true, c: k.ink, size: 20 });
      /* the model: the sheet of tiny magnets, and its average against the field */
      Lab.parts.frame(k, [BX - 24, 176, BX + 24, 214], [268, 8], [268, 412]);
      k.line([[268, 8], [896, 8], [896, 412], [268, 412], [268, 8]], k.soft, 1.5);
      k.text("a model of the patches inside", 282, 36, { bold: true });
      k.box(282, 52, 384, 240, k.wash); k.g.fillStyle = k.violet; for (let i = 0; i < N; i++) if (s.a[i] > 0) k.g.fillRect(282 + (i % W) * 4, 52 + Math.floor(i / W) * 4, 4, 4);
      const p = k.plot({ x: 718, y: 62, w: 160, h: 230, xr: [-1.25, 1.25], yr: [-1.05, 1.05], xl: "field", yl: "magnetism", xt: [-1, 0, 1], yt: [-1, 0, 1] });
      k.line([[p.X(0), 62], [p.X(0), 292]], k.line_, 1.5); if (s.path.length > 1) k.line(s.path.map(([h, m]) => [p.X(h), p.Y(m)]), k.violet, 2.5);
      k.dot(p.X(h), p.Y(s.m), 8, k.red);
      k.text("Average: " + (100 * Math.abs(s.m)).toFixed(0) + "% " + (Math.abs(s.m) < 0.005 ? "" : s.m > 0 ? "up" : "down"), 282, 366, { bold: true, size: 22 }); k.text(s.T < 100 ? "below the Curie temperature: patches hold together" : s.T > 100 ? "above it: no lasting order" : "right at the Curie temperature", 282, 394, { c: k.soft, size: 18 });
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
