(function () {
  "use strict";
  const M = [["Infrared", 1.42], ["Red", 1.9], ["Green", 2.4], ["Blue", 2.7]], VT = 0.09;       // VT: softness of the turn-on in the drawing
  const top = (s) => M[s.m][1] - 0.2, rate = (s) => 9 * Math.min(1, Math.exp((s.V - top(s)) / VT)), nm = (s) => 1239.84 / M[s.m][1];
  Lab("fig1", { h: 540, animate: true, warm: 3, label: "Energy bands at a junction with a voltage across it",
    say: (s) => M[s.m][0] + " crystal with a gap of " + M[s.m][1].toFixed(2) + " electronvolts, at " + s.V.toFixed(2) + " volts. " + (rate(s) < 0.05 ? "The slope keeps electrons and holes apart. No light." : rate(s) < 3 ? "A few electrons cross and fall into holes. Faint light." : "The slope is almost gone. Electrons pour across, fall into holes and give light of " + nm(s).toFixed(0) + " nanometres."),
    find: [["Make bright blue light.", (s) => s.m === 3 && rate(s) > 4], ["Find a voltage that lights red but not blue.", (s) => s.V > 1.6 && s.V < 2.15 && s.m < 2 && rate(s) > 3]],
    controls: [{ name: "m", label: "Crystal", options: M.map((q) => q[0]), value: 1 }, { name: "V", label: "Voltage", min: -1, max: 2.7, step: 0.05, value: 0, show: (v) => v.toFixed(2) + " V" }],
    init(s) { s.e = []; s.ph = []; s.due = 0; s.wob = Array.from({ length: 24 }, () => [Math.random(), Math.random()]); },
    change(s) { s.e = []; s.ph = []; },
    step(s, dt) {
      s.due += dt * rate(s); while (s.due > 1) { s.due--; s.e.push({ x: 640 + 60 * Math.random(), to: 270 + 330 * Math.random() ** 1.0, f: 0 }); }
      s.e.forEach((p) => { if (p.x > p.to) p.x -= 190 * dt; else { p.f += 3 * dt; if (p.f >= 1 && !p.gone) { p.gone = true; s.ph.push({ x: p.x, a: 0 }); } } });
      s.ph.forEach((p) => { p.a += dt; }); s.e = s.e.filter((p) => !p.gone); s.ph = s.ph.filter((p) => p.a < 1.6);
    },
    draw(k, s, t) {
      const E = 62, g = M[s.m][1] * E, h = Math.max(0, (top(s) - s.V)) * E, low = 440, c = Lab.colour(nm(s));       // px for one eV
      const up = (x) => low - g - h * (1 - 1 / (1 + Math.exp(-(x - 450) / 28))), dn = (x) => up(x) + g, xs = Array.from({ length: 181 }, (_, i) => 5 * i);
      k.area([...xs.map((x) => [x, up(x)]), [900, 0], [0, 0]], k.cyan, 0.1); k.area([...xs.map((x) => [x, dn(x)]), [900, 540], [0, 540]], k.cyan, 0.24); k.line(xs.map((x) => [x, up(x)]), k.ink, 3); k.line(xs.map((x) => [x, dn(x)]), k.ink, 3);
      s.wob.forEach(([a, b], i) => { const x = i % 2 ? 640 + 240 * a : 20 + 240 * a, j = 5 * Math.sin(2 * t + 9 * b); if (i % 2) k.dot(x + j, up(x) - 9 - 12 * b, 7, k.violet); else k.ring(x + j, dn(x) + 10 + 12 * b, 7, k.violet, 2.5); });
      s.e.forEach((p) => k.dot(p.x, up(p.x) - 10 + p.f * (g + 20), 7, k.violet));
      s.ph.forEach((p) => k.line(Array.from({ length: 30 }, (_, i) => [p.x + p.a * 160 + i * 1.6, (up(p.x) + dn(p.x)) / 2 - p.a * 130 - i * 1.4 + 6 * Math.sin(i * 0.9)]), c, 3));
      k.text("holes", 20, 526, { c: k.soft }); k.text("extra electrons", 880, 526, { c: k.soft, align: "right" });
      k.arrow(872, low - g / 2 + 14, 872, low - g + 6, k.soft, 2); k.arrow(872, low - g / 2 - 14, 872, low - 6, k.soft, 2); k.text("gap " + M[s.m][1].toFixed(2) + " eV", 862, low - g / 2 + 6, { align: "right", size: 18 });
      k.text(rate(s) < 0.05 ? "dark" : (rate(s) < 3 ? "faint" : "bright") + ", " + nm(s).toFixed(0) + " nm", 450, 526, { bold: true, align: "center", size: 22 });
    } });

  const kTs = 8.617333e-5 * 5772, all = Math.PI ** 4 / 15, part = (g, n) => { let sum = 0; for (let x = g + 0.01; x < 30; x += 0.02) sum += x ** n / (Math.exp(x) - 1) * 0.02; return sum; };
  const split = (gap) => { const g = gap / kTs, use = g * part(g, 2) / all, above = part(g, 3) / all; return { use, weak: 1 - above, heat: above - use }; };
  Lab("fig2", { h: 460, label: "What a single gap can do with sunlight",
    say: (s) => { const q = split(s.g), p = (x) => Math.round(100 * x) + " percent"; return "Gap " + s.g.toFixed(2) + " electronvolts. " + p(q.weak) + " of the sunlight passes through, " + p(q.heat) + " turns into heat, and " + p(q.use) + " can become electricity."; },
    find: [["Find the best gap.", (s) => Math.abs(s.g - 1.08) < 0.05], ["Let more than half the sunlight pass straight through.", (s) => split(s.g).weak > 0.5]],
    controls: [{ name: "g", label: "Gap", min: 0.3, max: 3.5, step: 0.02, value: 0.6, show: (v) => v.toFixed(2) + " eV" }],
    draw(k, s) {
      const p = k.plot({ x: 40, y: 50, w: 540, h: 310, xr: [0, 4], yr: [0, 1.5], xl: "energy of the photon (eV)", yl: "power in sunlight", xt: [0, 1, 2, 3, 4] }), f = (E) => { const x = E / kTs; return x < 1e-6 ? 0 : x ** 3 / (Math.exp(x) - 1); }, q = split(s.g);
      const fill = (a, b, y0, y1, c, al) => { const xs = Array.from({ length: 121 }, (_, i) => a + (b - a) * i / 120); if (b > a) k.area([...xs.map((x) => [p.X(x), p.Y(y1(x))]), ...xs.reverse().map((x) => [p.X(x), p.Y(y0(x))])], c, al); }, zero = () => 0, used = (E) => f(E) * s.g / E;
      fill(0, s.g, zero, f, k.soft, 0.35); fill(s.g, 4, zero, used, k.violet, 0.6); fill(s.g, 4, used, f, k.red, 0.5); p.curve(f, k.ink, 2);
      [["can become electricity", q.use, k.violet, 0.6], ["turns into heat", q.heat, k.red, 0.5], ["passes straight through", q.weak, k.soft, 0.35]].forEach(([n, v, c, a], i) => { const y = 100 + 90 * i; k.box(620, y - 18, 24, 24, c, a); k.text((100 * v).toFixed(0) + "%", 656, y + 2, { bold: true, size: 26 }); k.text(n, 656, y + 28, { c: k.soft, size: 18 }); });
    } });
})();
