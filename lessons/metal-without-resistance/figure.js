(function () {
  "use strict";
  const TC = 92, TOP = 25.5, SIT = 5, PX = 6.2, Y0 = 380, X0 = 360;                                           // mm; the plate starts at Y0
  const dip = (x, y, m) => { const r2 = x * x + y * y, r5 = r2 ** 2.5; return [m * 3 * x * y / r5, m * (2 * y * y - x * x) / r5]; };
  function lines(h, on) {
    const field = (x, y) => { const a = dip(x, y - h, 1); if (on) { const b = dip(x, y + h, -1); return [a[0] + b[0], a[1] + b[1]]; } return a; }, all = [];
    for (let i = 0; i < 9; i++) for (const side of [-1, 1]) {
      const u = side * (6 + i * 9.5) * Math.PI / 180, R = 5.6; let x = R * Math.sin(u), y = h + R * Math.cos(u); const p = [[x, y]];
      for (let n = 0; n < 420; n++) { const f = field(x, y), L = Math.hypot(...f), q = Math.min(0.9, 0.06 * Math.hypot(x, y - h)), g = field(x + f[0] / L * q / 2, y + f[1] / L * q / 2), G = Math.hypot(...g); x += g[0] / G * q; y += g[1] / G * q; if (on && y < 0) { y = 0; } p.push([x, y]); if (Math.hypot(x, y - h) < 5 || Math.abs(x) > 72 || y > 66 || y < -14) break; }
      all.push(p);
    }
    return all;
  }
  const cold = (s) => s.T < TC;
  Lab("fig1", { h: 500, animate: true, label: "A magnet on a plate that is being cooled",
    say: (s) => "Plate at " + s.T + " kelvin. " + (cold(s) ? "Superconducting: no resistance, no field inside. The magnet floats, its middle 26 millimetres up." : "An ordinary conductor. The field goes through it and the magnet lies on it."),
    find: [["Make the magnet float.", (s) => cold(s)], ["Find the warmest temperature at which it still floats.", (s) => s.T === 91]],
    controls: [{ name: "T", label: "Temperature of the plate", min: 77, max: 110, step: 1, value: 104, show: (v) => v + " K" }],
    init(s) { s.y = SIT; s.v = 0; s.near = cold(s) ? 1 : 0; }, step(s, dt) { const goal = cold(s) ? TOP : SIT; s.v += (22 * (goal - s.y) - 5 * s.v) * dt; s.y = Math.max(SIT, s.y + s.v * dt); if (s.y === SIT && s.v < 0) s.v = 0; },
    draw(k, s) {
      const on = cold(s), y = matchMedia("(prefers-reduced-motion: reduce)").matches ? (on ? TOP : SIT) : s.y, X = (x) => X0 + PX * x, Y = (v) => Y0 - PX * v, g = k.g;
      k.box(0, Y0, 720, 86, on ? k.cyan : k.soft, on ? 0.35 : 0.2);
      lines(y, on).forEach((p) => k.line(p.map(([a, b]) => [X(a), Y(b)]), k.violet, 2)); if (on) k.line([[0, Y0], [720, Y0]], k.cyan, 6);
      k.box(X(-5), Y(y + 5), 10 * PX, 5 * PX, k.red); k.box(X(-5), Y(y), 10 * PX, 5 * PX, k.cyan); k.text("N", X(0), Y(y + 2.5) + 7, { align: "center", bold: true, c: k.paper }); k.text("S", X(0), Y(y - 2.5) + 7, { align: "center", bold: true, c: k.paper });
      if (y > SIT + 2) { k.arrow(X(12), Y(y / 2), X(12), Y(y), k.gold, 3); k.arrow(X(12), Y(y / 2), X(12), Y(0), k.gold, 3); k.text("z = " + y.toFixed(0) + " mm", X(14), Y(y / 2) + 6, { bold: true }); }
      k.text(on ? "superconducting plate" : "warm plate", 20, 452, { size: 18 }); k.box(735, 60, 24, 360, k.wash); const q = (v) => 420 - 360 * (v - 77) / 33; k.box(735, q(s.T), 24, 420 - q(s.T), on ? k.cyan : k.red, 0.9); k.line([[728, q(TC)], [768, q(TC)]], k.gold, 3); k.text("92 K", 776, q(TC) + 6, { size: 18 }); k.text(s.T + " K", 747, 46, { align: "center", bold: true });
      k.text("resistance", 776, 340, { size: 17, c: k.soft }); k.text(on ? "zero" : "normal", 776, 364, { bold: true });
    } });

  const ONE = 26.33, held = (s) => Math.round(s.B / ONE);
  Lab("fig2", { h: 450, animate: true, label: "A superconducting ring cooled in a field",
    say: (s) => { const x = s.B / ONE, n = held(s); return "Cooled in " + s.B + " microtesla, which is " + x.toFixed(2) + " lumps. The ring holds " + n + ". " + (Math.abs(n - x) < 0.03 ? "It needs no current." : "It makes a current that " + (n > x ? "adds " : "removes ") + Math.abs(n - x).toFixed(2) + " of a lump."); },
    find: [["Catch exactly 3 lumps.", (s) => held(s) === 3], ["Find a field other than zero at which the ring needs no current.", (s) => s.B > 0 && Math.abs(held(s) - s.B / ONE) < 0.03]],
    controls: [{ name: "B", label: "Field while it cools", min: 0, max: 130, step: 0.5, value: 40, show: (v) => v + " µT" }],
    draw(k, s, t) {
      const x = s.B / ONE, n = held(s), cx = 215, cy = 215, R = 118, d = n - x;
      k.ring(cx, cy, R, k.line_, 34); for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / Math.max(1, n) + 0.5, r = n > 1 ? 44 : 0; k.dot(cx + r * Math.cos(a), cy + r * Math.sin(a), 13, k.cyan); k.dot(cx + r * Math.cos(a), cy + r * Math.sin(a), 4, k.paper); }
      k.line(Array.from({ length: 361 }, (_, i) => { const a = i * Math.PI / 180, r = R + 15 * Math.cos(n * a - 1.5 * t * (n ? 1 : 0)); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }), k.violet, 4);
      if (Math.abs(d) > 0.03) { const sg = d > 0 ? -1 : 1, span = 0.5 + 3 * Math.abs(d), r = R + 44, p = Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + sg * span * (i / 40 - 0.5); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }); k.line(p.slice(0, 39), k.red, 4); const a = p[36], b = p[40]; k.arrow(a[0], a[1], b[0], b[1], k.red, 4); }
      k.text(n === 1 ? "1 lump, 1 wave round the ring" : n + " lumps, " + n + " waves round the ring", cx, 420, { align: "center" });
      const p = k.plot({ x: 480, y: 60, w: 380, h: 280, xr: [0, 130], yr: [0, 5], xl: "field while it cools (µT)", yl: "lumps of field in the ring", xt: [0, 26, 53, 79, 105], yt: [0, 1, 2, 3, 4, 5] }); p.curve((b) => b / ONE, k.soft, 2, [7, 6]); p.curve((b) => Math.round(b / ONE), k.violet, 3.5, [], 1300); k.dot(p.X(s.B), p.Y(n), 9, k.violet);
      k.text("dashed: an ordinary ring", 480, 420, { size: 18, c: k.soft });
    } });
})();
