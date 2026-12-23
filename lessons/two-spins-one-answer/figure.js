(function () {
  "use strict";
  const D = Math.PI / 180, same = (s, th) => (s.k ? th / 180 : Math.sin(th * D / 2) ** 2);
  Lab("fig1", { h: 560, animate: true, warm: 5, label: "Pairs of particles measured by two magnets",
    say: (s) => (s.k ? "Planned pairs" : "Quantum pairs") + ", magnets " + s.th + " degrees apart. " + (s.n ? "Of " + s.n + " pairs, " + Math.round(100 * s.eq / s.n) + " percent gave the same answer." : "No pairs yet.") + " Expected: " + (100 * same(s, s.th)).toFixed(0) + " percent. On each side alone, about half say up.",
    find: [["Find the angle where both sides always say the same.", (s) => s.th === 180], ["Measure 300 quantum pairs at 45°, where a plan fails.", (s) => !s.k && s.th === 45 && s.n >= 300]],
    controls: [{ name: "k", options: ["Quantum pairs", "Planned pairs"], value: 0 }, { name: "th", label: "Right magnet turned by", min: 0, max: 180, step: 5, value: 0, show: (v) => v + "°" }],
    init(s) { s.at = []; s.n = s.eq = s.u1 = s.u2 = 0; s.due = 0; }, change(s) { this.init(s); },
    step(s, dt) {
      s.due += dt * 16; while (s.due > 1) { s.due--; const a = Math.random() < 0.5, e = Math.random() < same(s, s.th); s.at.push({ x: 0, a, b: e ? a : !a }); }
      s.at.forEach((p) => { p.x += 340 * dt; if (p.x > 330 && !p.done) { p.done = true; s.n++; s.eq += p.a === p.b; s.u1 += p.a; s.u2 += p.b; } }); s.at = s.at.filter((p) => p.x < 415);
    },
    draw(k, s) {
      const y = 130, magnet = (x, deg) => { k.box(x - 32, y - 46, 64, 92, k.wash); k.g.strokeStyle = k.soft; k.g.lineWidth = 2; k.g.strokeRect(x - 32, y - 46, 64, 92); const a = deg * D; k.arrow(x - 26 * Math.sin(a), y + 26 * Math.cos(a), x + 26 * Math.sin(a), y - 26 * Math.cos(a), k.violet, 4); };
      s.at.forEach((p) => { const out = p.x > 330 ? (p.x - 330) / 85 * 60 : 0; k.dot(450 - p.x, y + (p.a ? -out : out), 6, p.x > 330 ? (p.a ? k.red : k.cyan) : k.ink); k.dot(450 + p.x, y + (p.b ? -out : out), 6, p.x > 330 ? (p.b ? k.red : k.cyan) : k.ink); });
      k.ring(450, y, 20, k.ink, 3); magnet(120, 0); magnet(780, s.th); k.text("pairs start here", 450, y + 50, { align: "center", c: k.soft, size: 18 });
      const pc = (u) => (s.n ? Math.round(100 * u / s.n) : 0) + "% up"; k.text(pc(s.u1), 130, 210, { align: "center" }); k.text(pc(s.u2), 780, 210, { align: "center" }); k.text("up", 24, y - 76, { c: k.red, size: 18, bold: true }); k.text("down", 4, y + 96, { c: k.cyan, size: 18, bold: true });
      const p = k.plot({ x: 60, y: 290, w: 520, h: 200, xr: [0, 180], yr: [0, 1], xl: "angle between the magnets (degrees)", yl: "share of pairs with the same answer", xt: [0, 45, 90, 135, 180], yt: [0, 0.5, 1] });
      p.curve((a) => a / 180, k.soft, 2, [8, 6]); p.curve((a) => Math.sin(a * D / 2) ** 2, k.violet); if (s.n) k.dot(p.X(s.th), p.Y(s.eq / s.n), 9, k.red);
      k.text("same answer", 640, 330, { c: k.soft }); k.text(s.n ? (100 * s.eq / s.n).toFixed(0) + "%" : "–", 640, 372, { bold: true, size: 34 }); k.text("of " + s.n + " pairs", 640, 400, { c: k.soft }); k.line([[640, 440], [680, 440]], k.violet, 3); k.text("quantum theory", 692, 446, { size: 18 }); k.line([[640, 470], [680, 470]], k.soft, 2, [8, 6]); k.text("simple plan", 692, 476, { size: 18 });
    } });

  const S = (f) => Math.abs(-3 * Math.cos(f * D) + Math.cos(3 * f * D));
  Lab("fig2", { h: 420, label: "The Bell sum against the angle between directions",
    say: (s) => "Directions " + s.f + " degrees apart give S = " + S(s.f).toFixed(2) + ". " + (S(s.f) > 2.005 ? "That is above 2, the limit for any plan." : "A plan could do this too."),
    find: [["Get past the limit for plans.", (s) => s.f > 0 && S(s.f) > 2.05], ["Find the largest possible S.", (s) => s.f === 45]],
    controls: [{ name: "f", label: "Angle between neighbours", min: 0, max: 90, step: 1, value: 80, show: (v) => v + "°" }],
    draw(k, s) {
      const p = k.plot({ x: 50, y: 50, w: 500, h: 290, xr: [0, 90], yr: [0, 3], xl: "angle between neighbouring directions (degrees)", yl: "S", xt: [0, 30, 45, 60, 90], yt: [0, 1, 2, 3] });
      k.box(50, p.Y(3), 500, p.Y(2) - p.Y(3), k.red, 0.12); k.line([[50, p.Y(2)], [550, p.Y(2)]], k.red, 2.5); k.text("no plan gets above this line", 300, p.Y(2) + 24, { size: 18, align: "center" }); p.curve(S); k.dot(p.X(s.f), p.Y(S(s.f)), 9, k.violet); k.text("S = " + S(s.f).toFixed(2), 725, 50, { bold: true, size: 28, align: "center" });
      [["first, a", 0, k.violet], ["second, b", 1, k.cyan], ["first, a′", 2, k.violet], ["second, b′", 3, k.cyan]].forEach(([n, i, c]) => { const a = i * s.f * D, x = 725 + 95 * Math.sin(a), y = 215 - 95 * Math.cos(a); k.arrow(725, 215, x, y, c, 4); if (s.f >= 16) k.text(n.split(", ")[1], 725 + 118 * Math.sin(a), 221 - 118 * Math.cos(a), { align: "center", bold: true }); }); if (s.f < 16) k.text("a, b, a′, b′", 725, 103, { align: "center", bold: true });
      k.dot(640, 372, 7, k.violet); k.text("first side", 654, 378, { size: 18 }); k.dot(760, 372, 7, k.cyan); k.text("second side", 774, 378, { size: 18 });
    } });
})();
