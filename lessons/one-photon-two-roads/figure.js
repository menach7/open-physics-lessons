(function () {
  "use strict";
  const T = 2 * Math.PI, L = 633, A = [220, 350], B = [220, 130], C = [620, 130], D = [620, 350], up = [[80, 350], A, B, C], low = [[80, 350], A, D, C];
  const chance = (s) => { const c = Math.cos(Math.PI * s.d / L) ** 2; return s.set === 0 ? [c, 1 - c, 0] : s.set === 1 ? [0.5, 0.5, 0] : [0.25, 0.25, 0.5]; };      // right, top, block
  const place = (P, q) => { for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], n = Math.hypot(b[0] - a[0], b[1] - a[1]); if (q <= n || i === P.length - 2) return [a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n, (b[0] - a[0]) / n, (b[1] - a[1]) / n]; q -= n; } };
  const draw1 = (s) => { const p = chance(s), u = Math.random(); return u < p[0] ? 0 : u < p[0] + p[1] ? 1 : 2; }, END = 770, OUT = 150;
  Lab("fig1", { h: 480, animate: true, warm: 1.2, label: "Single photons in a device with two roads",
    say: (s) => { const p = chance(s).map((v) => Math.round(100 * v)), n = s.n[0] + s.n[1] + s.n[2]; return ["Both half-mirrors in place, upper road " + s.d + " nanometres longer.", "Second half-mirror taken out.", "Lower road blocked."][s.set] + " Expected: " + p[0] + " percent at the right, " + p[1] + " percent at the top" + (s.set === 2 ? ", 50 percent lost at the block" : "") + ". So far " + n + " photons: " + s.n[0] + " right, " + s.n[1] + " top" + (s.set === 2 ? ", " + s.n[2] + " lost." : "."); },
    find: [["Send every photon to the top.", (s) => !s.set && Math.abs(s.d - L / 2) < 8], ["Block a road and get clicks at the top.", (s) => s.set === 2 && s.n[1] > 0], ["With both mirrors in, share the clicks equally.", (s) => !s.set && (Math.abs(s.d - 158) < 8 || Math.abs(s.d - 475) < 8)]],
    controls: [{ name: "set", options: ["Both half-mirrors", "Second one taken out", "Lower road blocked"], value: 0 }, { name: "d", label: "Upper road longer by", min: 0, max: 633, step: 1, value: 0, show: (v) => v + " nm", when: (s) => !s.set }, { label: "Send 200 at once", press: (s) => { for (let i = 0; i < 200; i++) s.n[draw1(s)]++; } }],
    init(s) { s.n = [0, 0, 0]; s.q = 0; s.to = draw1(s); s.lit = 0; }, change(s) { this.init(s); },
    step(s, dt) { s.q += 420 * dt; s.lit = Math.max(0, s.lit - 1.6 * dt); const last = s.to === 2 ? 130 + 220 + 0 : END + OUT; if (s.q > (s.to === 2 ? 130 + 200 : last)) { s.n[s.to]++; s.hit = s.to; s.lit = 1; s.q = 0; s.to = draw1(s); } },
    draw(k, s) {
      k.line(up, k.line_, 3); k.line(s.set === 2 ? [A, [420, 350]] : low.slice(1), k.line_, 3); k.line([C, [800, 130]], k.line_, 3); k.line([C, [620, 50]], k.line_, 3);
      Lab.parts.halfMirror(k, ...A, 86, -45); Lab.parts.mirror(k, ...B, 86, -45); Lab.parts.mirror(k, ...D, 86, -45, -1); if (s.set !== 1) Lab.parts.halfMirror(k, ...C, 86, -45);
      k.text("half-mirror", 236, 396, { size: 17, c: k.soft }); k.text("mirror", 150, 100, { size: 17, c: k.soft }); k.text("mirror", 652, 396, { size: 17, c: k.soft }); if (s.set !== 1) k.text("half-mirror", 636, 180, { size: 17, c: k.soft }); k.text("one photon", 30, 400, { size: 17, c: k.soft }); k.text("at a time", 40, 416, { size: 17, c: k.soft });
      if (!s.set && s.d > 0) { const w = 10 + s.d / 9; k.box(420 - w / 2, 108, w, 44, k.cyan, 0.35); k.text("extra way", 420, 92, { size: 17, c: k.soft, align: "center" }); }
      if (s.set === 2) k.box(420, 322, 22, 56, k.red);
      const det = (x, y, i, from) => { const on = s.lit > 0 && s.hit === i; if (on) k.dot(x, y, 30 + 26 * s.lit, k.gold, 0.35 * s.lit); Lab.parts.detector(k, x, y, from, on); };
      det(815, 130, 0, 180); det(620, 40, 1, 90); if (s.lit > 0 && s.hit === 2) k.dot(420, 350, 14 + 26 * s.lit, k.gold, 0.4 * s.lit);
      const lump = (P, q, a, c) => { if (a > 0.03) k.line(Array.from({ length: 61 }, (_, i) => { const u = (i - 30) * 1.5, [x, y, dx, dy] = place(P, Math.max(0, q + u)), z = 26 * a * Math.exp(-((u / 22) ** 2)) * Math.sin(0.42 * u); return [x - dy * z, y + dx * z]; }), c, 3); };
      const q = s.q, h = Math.SQRT1_2, p = chance(s), out = END - 10;
      if (q < 130) lump(up, q, 1, k.violet); else if (q < out) { lump(up, q, h, k.violet); if (s.set !== 2 || q < 330) lump(low, q, h, k.violet); }
      else { const u = q - out; lump([...up, [800, 130]], out + u, Math.sqrt(s.set === 2 ? 0.25 : p[0]), k.violet); lump([...up, [620, 50]], out + u * 0.5, Math.sqrt(s.set === 2 ? 0.25 : p[1]), k.violet); }
      const n = s.n[0] + s.n[1] + s.n[2], pc = (i) => (n ? Math.round(100 * s.n[i] / n) + "%" : "–"); k.box(0, 432, 900, 48, k.wash);
      k.text("right: " + s.n[0] + (s.n[0] === 1 ? " click, " : " clicks, ") + pc(0), 24, 463, { bold: true }); k.text("top: " + s.n[1] + (s.n[1] === 1 ? " click, " : " clicks, ") + pc(1), 300, 463); k.text(s.set === 2 ? "lost at the block: " + s.n[2] : n + (n === 1 ? " photon sent" : " photons sent"), 610, 463, { c: s.set === 2 ? k.ink : k.soft });
      k.text("right", 856, 137, { size: 18 }); k.text("top", 662, 47, { size: 18 }); Lab.parts.laser(k, 62, 350, k.violet);
    } });

  const P = (s, sign) => (1 + sign * 2 * Math.sqrt(s.R * (1 - s.R)) * Math.cos(T * s.d / L)) / 2;
  Lab("fig2", { h: 468, label: "Two arrows for each detector, added head to tail",
    say: (s) => "Upper road " + s.d + " nanometres longer, first mirror reflects " + Math.round(100 * s.R) + " percent. Chance at the right " + Math.round(100 * P(s, 1)) + " percent, at the top " + Math.round(100 * P(s, -1)) + " percent.",
    find: [["Make the arrows for the right cancel.", (s) => P(s, 1) < 0.002], ["With a mirror that reflects 10%, find the largest chance at the top.", (s) => Math.abs(s.R - 0.1) < 0.011 && P(s, -1) > 0.795]],
    controls: [{ name: "d", label: "Upper road longer by", min: 0, max: 633, step: 1, value: 100, show: (v) => v + " nm" }, { name: "R", label: "First mirror reflects", min: 0, max: 1, step: 0.01, value: 0.5, show: (v) => Math.round(100 * v) + "%" }],
    draw(k, s) {
      const f = T * s.d / L, a = Math.sqrt(1 - s.R) / Math.SQRT2, b = Math.sqrt(s.R) / Math.SQRT2, Z = 235;
      [["right", 1, 90], ["top", -1, 530]].forEach(([n, sign, x]) => {
        const y = 235, p1 = [x + Z * a, y], p2 = [p1[0] + sign * Z * b * Math.cos(f), p1[1] - sign * Z * b * Math.sin(f)], p = P(s, sign);
        k.ring(p1[0], p1[1], Z * b, k.line_, 1.5, [6, 6]); k.arrow(x, y, p1[0], p1[1], k.cyan, 5); k.arrow(p1[0], p1[1], p2[0], p2[1], k.violet, 5); if (p > 0.002) k.arrow(x, y, p2[0], p2[1], k.ink, 4);
        k.text("detector at the " + n, x - 60, 44, { bold: true }); k.box(x - 60, 390, 360, 16, k.wash); k.box(x - 60, 390, 360 * p, 16, k.gold);
      });
      k.box(0, 420, 900, 48, k.wash); k.text("chance at the right: " + Math.round(100 * P(s, 1)) + "%", 30, 451, { bold: true }); k.text("at the top: " + Math.round(100 * P(s, -1)) + "%", 470, 451, { bold: true });
    } });
})();
