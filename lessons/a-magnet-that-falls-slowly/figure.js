(function () {
  "use strict";
  const mu = 4e-7 * Math.PI, m = 0.8125, Mg = 5.89e-3 * 9.81, a = 0.007, kinds = [["Copper", 1.68e-8, "copper"], ["Aluminium", 2.65e-8, "aluminium"], ["Copper at −196 °C", 0.2e-8, "copper"]];
  const drag = (s) => 45 / 1024 * (mu * m) ** 2 * s.w * 1e-3 / (kinds[s.m][1] * a ** 4), speed = (s) => Mg / drag(s);
  /* The magnet's own field, outside it: a few lines of a small magnet's field, up from its N end to its S end. They cross any
     wall, plastic or metal. */
  function field(k, x, y) {
    for (const L of [46, 76, 118]) for (const side of [-1, 1]) {
      const first = Math.asin(Math.sqrt(17 / L)), at = (t) => { const r = L * Math.sin(t) ** 2; return [x + side * r * Math.sin(t), y - r * Math.cos(t)]; };
      k.g.globalAlpha = 0.5; k.line(Array.from({ length: 41 }, (_, i) => at(first + (Math.PI - 2 * first) * i / 40)), k.soft, 1.5);
      k.arrow(x + side * L, y + 5, x + side * L, y - 6, k.soft, 1.5); k.g.globalAlpha = 1;
    }
  }
  /* Frost on a pipe that stands in liquid nitrogen's cold: white grains on both walls, the same at every frame. */
  function frost(k, x, r, w) {
    for (const [l, out] of [[x - r - w, -1], [x + r, 1]]) {
      k.box(l, 50, w, 430, "#ffffff", 0.3);
      for (let i = 0; i < 150; i++) { const u = (i * 0.618034) % 1, v = (i * 0.754877 + (out > 0 ? 0.4 : 0)) % 1; k.dot(l + u * (w + 4) - (out < 0 ? 4 : 0), 52 + 426 * v, 1 + 1.8 * ((i * 0.569840) % 1), "#ffffff", 0.9); }
    }
  }
  Lab("fig1", { h: 610, animate: true, label: "Two magnets falling through two pipes",
    say: (s) => kinds[s.m][0].replace(/^(\w+)/, "$1 pipe") + " with a wall of " + s.w.toFixed(1) + " millimetres. The magnet falls at " + (100 * speed(s)).toFixed(1) + " centimetres per second and needs " + (1 / speed(s)).toFixed(0) + " seconds for one metre. In plastic it needs less than half a second.",
    find: [["Make the fall take 40 seconds or more.", (s) => 1 / speed(s) >= 40], ["Slow it to half of its speed in 1 mm copper, without cooling.", (s) => s.m < 2 && speed(s) <= 0.0256]],
    controls: [{ name: "m", label: "Right pipe", options: kinds.map((q) => q[0]), value: 0 }, { name: "w", label: "Wall", min: 0.5, max: 3, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " mm" }],
    again: "Drop again",
    init(s) { s.z = 0; s.T = 0; s.ph = 0; }, change(s) { s.z = 0; s.T = 0; },
    step(s, dt) { s.T += dt; s.ph += dt; s.z = Math.min(1.08, s.z + speed(s) * dt); },
    draw(k, s) {
      const Y = (z) => 60 + 420 * z, magnet = (x, y) => Lab.parts.magnet(k, x, y, 32, 30, 90), free = Math.min(1.08, 4.905 * s.T * s.T), w = 6 + 4 * s.w;
      for (const [x, c, ww, edge] of [[200, k.line_, 9, k.soft], [470, k[kinds[s.m][2]], w, k[kinds[s.m][2] + "Edge"]]]) Lab.parts.pipe(k, x, 50, 480, 22, ww, c, edge);
      if (s.m === 2) frost(k, 470, 22, w);
      const y = Y(s.z) + 4;
      if (free < 1) { field(k, 200, Y(free) + 4); magnet(200, Y(free) + 4); } if (s.z < 1) { field(k, 470, y); magnet(470, y); }
      if (s.z < 1) for (const [d, dir] of [[-34, -1], [34, 1]]) for (const j of [0, 1]) { const yy = y + d + j * Math.sign(d) * 16; if (yy < 54 || yy > 476) continue; const g = k.g; g.globalAlpha = j ? 0.45 : 1; g.strokeStyle = k.violet; g.lineWidth = 4; g.beginPath(); g.ellipse(470, yy, 24 + w / 2, 8, 0, 0, Math.PI); g.stroke(); const u = ((s.ph * 0.8 * dir) % 1 + 1) % 1, q = Math.PI * (0.15 + 0.7 * u), X = 470 - (24 + w / 2) * Math.cos(q), V = yy + 8 * Math.sin(q); k.arrow(X - 9 * dir, V, X + 9 * dir, V, k.violet, 4); g.globalAlpha = 1; }
      k.text("plastic", 200, 516, { align: "center" }); k.text(kinds[s.m][0].toLowerCase(), 470, 516, { align: "center" }); k.text(free < 1.08 ? "falling" : "through in 0.45 s", 200, 544, { align: "center", c: k.soft, size: 18 }); k.text(s.z < 1 ? s.T.toFixed(1) + " s so far" : "through in " + (1 / speed(s)).toFixed(1) + " s", 470, 544, { align: "center", c: k.soft, size: 18 });
      k.box(0, 562, 900, 48, k.wash); k.text("speed in the metal pipe: " + (100 * speed(s)).toFixed(1) + " cm/s", 24, 593, { bold: true }); k.text("time for one metre: " + (1 / speed(s)).toFixed(0) + " s", 876, 593, { align: "right" });
      k.line([[610, 240], [650, 240]], k.violet, 5); k.text("currents in the wall", 662, 246, { size: 18 }); ["They run opposite", "ways above and below", "the magnet."].forEach((l, i) => k.text(l, 610, 280 + 26 * i, { size: 18, c: k.soft }));
      k.g.globalAlpha = 0.5; k.line([[610, 376], [650, 376]], k.soft, 2); k.g.globalAlpha = 1; k.text("field of the magnet", 662, 382, { size: 18 }); ["It goes through", "either wall."].forEach((l, i) => k.text(l, 610, 416 + 26 * i, { size: 18, c: k.soft }));
    } });

  const flux = (u) => (1 + u * u) ** -1.5, emf = (u) => u * (1 + u * u) ** -2.5 / 0.2862;         // u: distance of the magnet below the ring, in ring radii
  Lab("fig2", { h: 500, label: "A magnet passing through one ring",
    say: (s) => "The magnet is " + Math.abs(s.u).toFixed(2) + " ring radii " + (s.u < 0 ? "above" : "below") + " the ring. The field through the ring is at " + (100 * flux(s.u)).toFixed(0) + " percent of its peak. The push on the charges is " + (Math.abs(emf(s.u)) < 0.03 ? "zero." : (100 * Math.abs(emf(s.u))).toFixed(0) + " percent of its peak" + (s.u < 0 ? "." : ", the other way round.")),
    find: [["Find where the field through the ring is strongest and the push is zero.", (s) => Math.abs(s.u) < 0.03], ["Find where the push is strongest.", (s) => Math.abs(emf(s.u)) > 0.995]],
    controls: [{ name: "u", label: "Magnet, above or below the ring", min: -3, max: 3, step: 0.05, value: -1.2, show: (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) + " radii" }],
    draw(k, s) {
      const x = 170, y = 240, R = 62, g = k.g, e = emf(s.u), my = y + R * s.u, half = (front) => Lab.parts.turn(k, x, y, R, 17, front, 10);
      half(false); Lab.parts.magnet(k, x, my, 40, 34, 90); half(true);
      if (Math.abs(e) > 0.03) { const d = s.u < 0 ? 1 : -1, L = 34 + 34 * Math.abs(e); k.arrow(x - d * L / 2, y + 40, x + d * L / 2, y + 40, k.violet, 6); k.arrow(x + 112, my + 10 + 22 * Math.abs(e), x + 112, my - 10 - 22 * Math.abs(e), k.ink, 4); k.text("force", x + 126, my + 6, { size: 18 }); } else k.text("no current now", x, y + 50, { align: "center", size: 18 });
      const p = k.plot({ x: 420, y: 50, w: 450, h: 150, xr: [-3, 3], yr: [0, 1.05], yl: "field through the ring" }), q = k.plot({ x: 420, y: 260, w: 450, h: 170, xr: [-3, 3], yr: [-1.05, 1.05], yl: "push on the charges", xl: "place of the magnet (ring radii, falling to the right)", xt: [-3, -2, -1, 0, 1, 2, 3] });
      p.curve(flux, k.cyan); k.dot(p.X(s.u), p.Y(flux(s.u)), 8, k.cyan); k.line([[420, q.Y(0)], [870, q.Y(0)]], k.line_, 1.5); q.curve((u) => -emf(u), k.violet); k.dot(q.X(s.u), q.Y(-e), 8, k.violet);
    } });
})();
