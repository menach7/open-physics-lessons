(function () {
  "use strict";
  const T = 2 * Math.PI, bands = [[1e-11, "gamma rays"], [1e-8, "X-rays"], [4e-7, "ultraviolet"], [7e-7, "visible light"], [1e-3, "infrared"], [0.3, "microwaves"], [1e9, "radio"]], name = (l) => bands.find((b) => l < b[0])[1];
  const unit = (v, u) => { const p = [["E", 1e18], ["P", 1e15], ["T", 1e12], ["G", 1e9], ["M", 1e6], ["k", 1e3], ["", 1], ["m", 1e-3], ["µ", 1e-6], ["n", 1e-9], ["p", 1e-12]].find((q) => v >= q[1] * 0.9995) || ["p", 1e-12], x = v / p[1]; return (x >= 1000 ? Math.round(x).toLocaleString("en") : Number(x.toPrecision(2))) + " " + p[0] + u; }, E0 = (I) => Math.sqrt(2 * I / 2.654419e-3);
  Lab("fig1", { h: 546, animate: true, turn: true, label: "The electric and magnetic field of a light wave",
    say: (s) => { const l = 10 ** s.l, I = 10 ** s.I; return (s.all ? "Fields shown on whole sheets: they are the same everywhere on a sheet." : "Fields shown at points on one line.") + " Wavelength " + unit(l, "m") + ", " + name(l) + ", frequency " + unit(2.997925e8 / l, "Hz") + ". Power " + unit(I, "W") + " per square metre, electric field up to " + unit(E0(I), "V") + " per metre."; },
    find: [["Look at the fields beside the line.", (s) => s.all === 1], ["Make visible light as strong as sunlight (1000 W/m²).", (s) => name(10 ** s.l) === "visible light" && Math.abs(s.I - 3) < 0.06], ["Find the wavelength of a radio station at 100 MHz.", (s) => Math.abs(s.l - Math.log10(2.998)) < 0.06]],
    controls: [{ name: "all", options: ["Along one line", "Everywhere"], value: 0 }, { name: "l", label: "Wavelength", min: -12, max: 3, step: 0.05, value: -6.25, show: (v) => unit(10 ** v, "m") }, { name: "I", label: "Power per m²", min: -3, max: 6, step: 0.1, value: 1, show: (v) => unit(10 ** v, "W") }],
    init(s) { s.yaw = 0.5; s.pitch = 0.3; s.t0 = 0; },
    draw(k, s, t) {
      const at = k.camera(450, 262, 128, s.yaw, s.pitch, 12), P = (x, y, z) => at(x, y, z).slice(0, 2), f = (x) => Math.cos(T * (x / 2.2 - 0.32 * t)), go = (x, y, z, dy, dz, c, w) => { const a = P(x, y, z), b = P(x, y + dy, z + dz); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 3) k.arrow(...a, ...b, c, w); else k.dot(...a, 1.5, c); };
      const a = P(-3.2, 0, 0), b = P(3.3, 0, 0); k.arrow(...a, ...b, k.soft, 2.5);
      if (s.all) for (let i = 0; i < 6; i++) { const x = -2.6 + i * 0.95, v = f(x); k.line([P(x, -1, -1), P(x, 1, -1), P(x, 1, 1), P(x, -1, 1), P(x, -1, -1)], k.line_, 2); for (const y of [-0.66, 0, 0.66]) for (const z of [-0.66, 0, 0.66]) { go(x, y, z, 0, 0.42 * v, k.violet, 3); go(x, y, z, -0.42 * v, 0, k.cyan, 3); } }
      else { const xs = Array.from({ length: 121 }, (_, i) => -3 + i * 0.05); k.line(xs.map((x) => P(x, 0, 1.1 * f(x))), k.violet, 2); k.line(xs.map((x) => P(x, -1.1 * f(x), 0)), k.cyan, 2); for (let x = -3; x < 3.01; x += 0.2) { go(x, 0, 0, 0, 1.1 * f(x), k.violet, 3); go(x, 0, 0, -1.1 * f(x), 0, k.cyan, 3); } }
      const l = 10 ** s.l, I = 10 ** s.I; k.dot(30, 32, 7, k.violet); k.text("electric field, up to " + unit(E0(I), "V/m"), 48, 38, { size: 18 }); k.dot(30, 60, 7, k.cyan); k.text("magnetic field, up to " + unit(E0(I) / 2.997925e8, "T"), 48, 66, { size: 18 });
      const vis = name(l) === "visible light"; k.box(0, 498, 900, 48, k.wash); if (vis) k.dot(36, 522, 12, Lab.colour(l * 1e9)); k.text(name(l), vis ? 60 : 24, 529, { bold: true }); k.text("frequency " + unit(2.997925e8 / l, "Hz"), 330, 529); k.text("speed: always c", 876, 529, { align: "right" });
    } });

  const C = 210, A = 13, ease = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * p * (p * (6 * p - 15) + 10); }, PUSH = 0.34, STEP = 34;
  const where = (s, t) => (s.k === 0 ? 0 : s.k === 2 ? A * Math.sin(T * s.f * t) : s.p.reduce((y, [t0, d]) => y + d * STEP * ease((t - t0) / PUSH), -STEP / 2 * s.p[0][1]));
  Lab("fig2", { h: 480, animate: true, label: "The electric field lines of one charge",
    say: (s) => (s.k === 0 ? "The charge is at rest. Its lines are straight and nothing runs outwards." : s.k === 1 ? "The charge got one push. A ring of kinks runs outwards at the speed of light. Outside it, the lines still point to the old place." : "The charge shakes up and down " + s.f.toFixed(2) + " times per second. Kinks follow each other outwards as a wave, strongest to the sides and absent straight up and down."),
    find: [["Send out one ring of kinks.", (s) => s.k === 1], ["Make the shortest wave you can.", (s) => s.k === 2 && s.f > 0.97]],
    controls: [{ name: "k", options: ["At rest", "One push", "Shaking"], value: 2 }, { name: "f", label: "Shakes per second", min: 0.3, max: 1, step: 0.05, value: 0.6, show: (v) => v.toFixed(2), when: (s) => s.k === 2 }, { label: "Push it", press: (s) => { if (s.k !== 1) { s.k = 1; s.p = [[s.t, 1]]; } else if (s.t - s.p[s.p.length - 1][0] > PUSH) s.p.push([s.t, -s.p[s.p.length - 1][1]]); if (s.p.length > 12) s.p.splice(0, 2); if (!s.clock || performance.now() - s.clock > 400) s.t += 0.9; } }],
    init(s) { s.t = 0; s.p = [[-0.6, 1]]; }, change(s) { this.init(s); }, step(s, dt) { s.clock = performance.now(); s.t += dt; },
    draw(k, s) {
      const cx = 330, cy = 240, N = 20, span = 2.4, now = where(s, s.t), M = 170;
      k.g.save(); k.g.beginPath(); k.g.rect(0, 0, 660, 480); k.g.clip();
      for (let i = 0; i < N; i++) { const th = T * (i + 0.5) / N, c0 = Math.cos(th), pts = []; for (let j = 0; j <= M; j++) { const q = span * j / M, t = s.t - q, y = where(s, t), b = (where(s, t + 0.004) - where(s, t - 0.004)) / 0.008 / C, c = (c0 + b) / (1 + b * c0), n = Math.sqrt(Math.max(0, 1 - c * c)) * Math.sign(Math.sin(th)); pts.push([cx + C * q * n, cy - y - C * q * c]); } k.line(pts, k.violet, 2.5); }
      if (s.k === 1) s.p.forEach(([t0]) => { const r = C * (s.t - t0); if (r > 0 && r < 520) k.ring(cx, cy, r, k.gold, 1.5, [6, 8]); });
      k.g.restore(); k.dot(cx, cy - now, 13, k.red); k.text("+", cx, cy - now + 7, { align: "center", bold: true, c: k.paper });
      k.box(660, 0, 240, 480, k.wash); k.text("light sent each way", 780, 60, { align: "center", size: 18, c: k.soft });
      const g = s.k ? 92 * (s.k === 2 ? 0.45 + 0.55 * s.f : 0.8) : 0; k.line([[780, 130], [780, 350]], k.line_, 2); k.area(Array.from({ length: 181 }, (_, i) => { const a = i * T / 180, r = g * Math.sin(a) ** 2; return [780 + r * Math.sin(a), 240 - r * Math.cos(a)]; }), k.gold, 0.5); k.text(s.k ? "none up or down," : "none", 780, 400, { align: "center" }); if (s.k) k.text("most to the sides", 780, 426, { align: "center" });
    } });
})();
