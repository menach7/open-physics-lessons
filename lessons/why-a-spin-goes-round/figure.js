(function () {
  "use strict";
  const slow = 1.4, w1 = 0.45;                                       // screen rates: rad/s for each tesla; the turning push
  function spin(v, w, dt) {                                          // turn v about the vector w for a time dt
    const W = Math.hypot(...w); if (!W) return v;
    const u = w.map((q) => q / W), c = Math.cos(W * dt), s = Math.sin(W * dt), d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    return v.map((q, i) => q * c + x[i] * s + u[i] * d * (1 - c));
  }
  const view = ([x, y, z], cx, cy, R) => [cx + R * x, cy - R * (z * 0.94 + y * 0.34)];

  Lab("fig1", { h: 500, animate: true, warm: 2.5, label: "A spin goes round a magnetic field",
    say: (s) => (s.on ? "A steady field of " + s.B.toFixed(1) + " tesla with a turning push, " + (s.off ? s.off + " percent out of step." : "in step.") : "A steady field of " + s.B.toFixed(1) + " tesla.") + " The spin goes round " + (28.025 * s.B).toFixed(1) + " billion times a second. It is tilted by " + Math.round(Math.acos(Math.max(-1, Math.min(1, s.v[2]))) * 180 / Math.PI) + " degrees, and the chance of the answer down is " + Math.round(50 * (1 - s.v[2])) + " percent.",
    find: [["Make it go round more than 75 billion times a second.", (s) => 28.025 * s.B > 75], ["Turn the spin all the way over.", (s) => s.on && s.v[2] < -0.98]],
   
    controls: [{ name: "on", options: ["Steady field", "With a turning push"], value: 0 },
      { name: "B", label: "Field", min: 0.5, max: 3, step: 0.1, value: 1.5, show: (v) => v.toFixed(1) + " T" },
      { name: "tilt", label: "Tilt", min: 5, max: 175, step: 5, value: 50, show: (v) => v + "°", when: (s) => !s.on },
      { name: "off", label: "Out of step by", min: 0, max: 30, step: 1, value: 0, show: (v) => v + "%", when: (s) => s.on }],
    init(s) { const a = s.on ? 0 : s.tilt * Math.PI / 180; s.v = [Math.sin(a), 0, Math.cos(a)]; s.path = []; s.ph = 0; },
    change(s) { this.init(s); },
    step(s, dt) {
      const w0 = slow * s.B, w = w0 * (1 + s.off / 100);
      for (let i = 0; i < 6; i++) { s.v = spin(s.v, s.on ? [w1 * Math.cos(s.ph), w1 * Math.sin(s.ph), w0] : [0, 0, w0], dt / 6); s.ph += w * dt / 6; }
      s.path.push(s.v); if (s.path.length > 700) s.path.shift();
    },
    draw(k, s) {
      const cx = 290, cy = 255, R = 190, P = (v) => view(v, cx, cy, R);
      k.ring(cx, cy, R, k.line_, 2); k.line(Array.from({ length: 81 }, (_, i) => P([Math.cos(i * Math.PI / 40), Math.sin(i * Math.PI / 40), 0])), k.line_, 2);
      k.arrow(cx, cy + 215, cx, cy - 235, k.soft, 3); k.text("field", cx + 14, 30, { c: k.soft });
      k.line(s.path.map(P), k.cyan, 2);
      if (s.on) { const a = P([0.45 * Math.cos(s.ph), 0.45 * Math.sin(s.ph), 0]); k.arrow(cx, cy, a[0], a[1], k.red, 4); }
      const tip = P(s.v); k.arrow(cx, cy, tip[0], tip[1], k.violet, 7);
      const down = (1 - s.v[2]) / 2;
      k.text("goes round " + (28.025 * s.B).toFixed(1) + " billion", 540, 90, { size: 19 }); k.text("times a second", 540, 118, { size: 19 });
      k.text("chance of each answer", 540, 170, { c: k.soft });
      [["up", 1 - down, k.violet], ["down", down, k.cyan]].forEach(([n, p, c], i) => { k.text(n, 540, 212 + 44 * i); k.box(610, 194 + 44 * i, 200, 24, k.wash); k.box(610, 194 + 44 * i, 200 * p, 24, c); k.text((100 * p).toFixed(0) + "%", 820, 212 + 44 * i); });
      if (s.on) { k.dot(552, 320, 8, k.red); k.text("the turning push", 572, 327); }
    } });

  Lab("fig2", { h: 400, label: "Chance of turning over against the rhythm of the push",
    say: (s) => "A push " + s.len.toFixed(1) + " times as long and as much weaker. The chance of turning over is 100 percent in step and falls to zero either side. The middle peak is " + (s.len > 1 ? s.len.toFixed(1) + " times narrower than at the start." : "at its widest."),
    find: [["Make the middle peak three times narrower.", (s) => s.len >= 3]],
   
    controls: [{ name: "len", label: "Length of the push", min: 1, max: 8, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " ×" }],
    draw(k, s) {
      const T = Math.PI * s.len, w = 1 / s.len, p = k.plot({ x: 60, y: 50, w: 800, h: 270, xr: [-5, 5], yr: [0, 1.02], xl: "push too slow  |  in step  |  push too fast", yl: "chance of turning over", yt: [0, 0.5, 1] });
      p.curve((d) => { const O = Math.hypot(w, d); return (w / O * Math.sin(O * T / 2)) ** 2; }, k.violet, 3, [], 900);
      k.line([[p.X(0), 50], [p.X(0), 320]], k.soft, 1.5, [4, 5]);
      k.text("strength of the push: " + (1 / s.len).toFixed(2) + " ×", 860, 80, { align: "right" }); k.text("(just enough to turn it once)", 860, 106, { align: "right", c: k.soft, size: 18 });
    } });
})();
