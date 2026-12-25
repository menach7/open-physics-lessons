(function () {
  "use strict";
  const kick = (R, g) => 4 * 1.7e6 / (g * 8.794e10 * 7870 * (R * 1e-3) ** 2) * 180 / Math.PI;       // degrees per second, radius in mm
  Lab("fig1", { h: 560, split: 512, animate: true, label: "An iron rod turns when its magnetism is reversed",
    say: (s) => "Rod of radius " + s.R.toFixed(1) + " millimetres, " + ["magnetised down", "magnetised up", "flipped in step with its swing"][s.how] + ". It is turned by " + Math.round(s.f) + " degrees on screen, sixty times more than in life. Whatever angular momentum the electrons lose, the rod and its thread gain.",
    find: [["Flip in step until the rod swings past 60°.", (s) => s.how === 2 && Math.abs(s.f) > 60]],
   
    controls: [{ name: "how", label: "Magnetise", options: ["Down", "Up", "In step with the swing"], value: 0 }, { name: "R", label: "Radius of the rod", min: 0.4, max: 2, step: 0.1, value: 0.6, show: (v) => v.toFixed(1) + " mm" }],
    init(s) { s.M = -1; s.to = s.how === 1 ? 1 : -1; s.w = 0; s.f = 0; if (s.how === 2) s.to = 1; },
    change(s, name) { if (name === "R") { s.w = s.f = 0; s.M = -1; s.to = s.how ? 1 : -1; } else s.to = s.how === 1 ? 1 : s.how === 0 ? -1 : -s.to; },
    step(s, dt) {
      const d = Math.max(-dt * 12, Math.min(dt * 12, s.to - s.M)); s.M += d; s.w += 60 * kick(s.R, 1.92) * d / 2;
      const f0 = s.f; s.w += (-s.f * 1.4 - 0.22 * s.w) * dt; s.f += s.w * dt;
      if (s.how === 2 && f0 * s.f < 0) s.to = s.w > 0 ? 1 : -1;
    },
    draw(k, s) {
      const x = 150, top = 110, bot = 440, r = 18 + 30 * s.R, g = k.g, el = (y, from, to, c, w) => { g.beginPath(); g.ellipse(x, y, r, r * 0.3, 0, from, to); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
      k.line([[x, 0], [x, top]], k.soft, 2);
      for (let i = 0; i < 8; i++) Lab.parts.turn(k, x, 135 + 40 * i, 120, 26, false, 7);
      k.box(x - r, top, 2 * r, bot - top, k.wash); g.fillStyle = k.wash; g.beginPath(); g.ellipse(x, bot, r, r * 0.3, 0, 0, Math.PI); g.fill(); g.beginPath(); g.ellipse(x, top, r, r * 0.3, 0, 0, 2 * Math.PI); g.fill();
      k.line([[x - r, top], [x - r, bot]], k.soft, 2); k.line([[x + r, top], [x + r, bot]], k.soft, 2); el(top, 0, 2 * Math.PI, k.soft, 2); el(bot, 0, Math.PI, k.soft, 2);
      for (let j = 0; j < 6; j++) { const a = (s.f + 60 * j) * Math.PI / 180 - Math.PI / 2, X = x + r * Math.cos(a), dy = -r * 0.3 * Math.sin(a); if (Math.sin(a) < 0) k.line([[X, top + dy], [X, bot + dy]], j ? k.line_ : k.red, j ? 2 : 6); k.line([[x, top], [X, top + dy]], j ? k.line_ : k.red, j ? 1.5 : 5); }
      for (let i = 0; i < 8; i++) Lab.parts.turn(k, x, 135 + 40 * i, 120, 26, true, 7);
      /* A small piece of the rod, enlarged: each electron's spin, up or down. As the current turns round they turn over one after
         another, so that at every moment their sum is the electrons' arrow beside them. */
      const cx = 398, cy = 258, R = 84;
      k.ring(x, cy, 12, k.ink, 2); k.line([[x, cy - 12], [cx - 8, cy - R]], k.soft, 1.5); k.line([[x, cy + 12], [cx - 8, cy + R]], k.soft, 1.5);
      k.dot(cx, cy, R, k.wash); k.ring(cx, cy, R, k.soft, 2);
      [5, 11, 2, 8, 0, 6, 9, 3, 10, 4, 1, 7].forEach((turnAt, i) => {
        const col = [1, 2, 0, 1, 2, 3, 0, 1, 2, 3, 1, 2][i], row = [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3][i], X = cx - 54 + 36 * col, Y = cy - 54 + 36 * row, up = s.M < -1 + (turnAt + 0.5) / 6 ? 1 : -1;
        k.arrow(X, Y + 14 * up, X, Y - 14 * up, k.cyan, 4);
      });
      k.text("a small piece, enlarged:", cx - 10, 374, { align: "center", c: k.soft, size: 18 }); k.text("its electrons' spins", cx - 10, 398, { align: "center", c: k.soft, size: 18 });
      const one = 60 * kick(s.R, 1.92), S = -s.M, J = 70;
      k.text("angular momentum, up or down", 520, 70, { c: k.soft });
      [["electrons", S * J, k.cyan], ["rod and thread", (s.M + 1) * J, k.red]].forEach(([n, v, c], i) => { const X = 580 + 170 * i; k.text(n, X, 400, { align: "center" }); if (Math.abs(v) > 6) k.arrow(X, 230, X, 230 - v, c, 8); else k.dot(X, 230, 5, c); });
      k.line([[520, 230], [850, 230]], k.line_, 1.5); k.text("The sum stays the same.", 520, 440, { c: k.soft });
      k.box(0, 500, 900, 56, k.wash); k.text("one reversal: " + kick(s.R, 1.92).toFixed(2) + "° per second", 24, 535, { bold: true }); k.text("turned by " + Math.round(s.f) + "° on screen", 520, 535);
    } });

  Lab("fig2", { h: 440, label: "Size of the kick against the origin of the magnetism",
    say: (s) => "If " + s.x + " percent of the magnetism came from electrons going round, the kick would be " + (1 + s.x / 100).toFixed(2) + " times that of pure spin. Iron measures 1.04.",
    find: [["Find the kick for magnetism that is half spin, half going round.", (s) => s.x === 50]],
   
    controls: [{ name: "x", label: "Share from going round", min: 0, max: 100, step: 1, value: 4, show: (v) => v + "%" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 540, h: 270, xr: [0, 100], yr: [0, 2.1], xl: "share of the magnetism from electrons going round (%)", yl: "kick (pure spin = 1)", xt: [0, 50, 100], yt: [0, 1, 2] });
      p.curve((x) => 1 + x / 100); k.dot(p.X(4), p.Y(1.04), 9, k.red); k.text("iron, measured", p.X(4) + 16, p.Y(1.04) + 30); k.dot(p.X(s.x), p.Y(1 + s.x / 100), 8, k.violet);
      k.box(0, 392, 900, 48, k.wash); k.text("kick: " + (1 + s.x / 100).toFixed(2), 24, 423, { bold: true }); k.text("g′ = " + (2 / (1 + s.x / 100)).toFixed(2), 300, 423);
    } });
})();
