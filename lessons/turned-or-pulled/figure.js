(function () {
  "use strict";
  const half = 62, B = (s, x) => (s.kind ? Math.max(0.15, 0.35 + x / 900 * 1.5) : 1);
  Lab("fig1", { h: 440, animate: true, label: "A small magnet let go in a magnetic field",
    say: (s) => (s.kind ? "Uneven field, stronger on the right." : "Even field.") + " Let go at " + s.start + " degrees. It now points " + Math.round(Math.abs(s.th * 180 / Math.PI)) + " degrees away from the field and is " + (s.x > 790 ? "at the right edge." : s.x < 110 ? "at the left edge." : s.kind ? "being pulled along." : "staying in place."),
    find: [["Pull the magnet all the way to the right.", (s) => s.kind && s.x > 795], ["In the even field, find a start where it does not turn at all.", (s) => !s.kind && s.start % 180 === 0]],
   
    controls: [{ name: "kind", label: "Field", options: ["Even", "Uneven"], value: 0 }, { name: "start", label: "Starting angle", min: 0, max: 180, step: 5, value: 120, show: (v) => v + "°" }],
    init(s) { s.th = s.start * Math.PI / 180; s.w = 0; s.x = 380; s.v = 0; },
    change(s) { this.init(s); },
    step(s, dt) {
      const c = Math.cos(s.th), up = B(s, s.x + half * c), dn = B(s, s.x - half * c);
      s.w += (-5 * (up + dn) / 2 * Math.sin(s.th) - 1.3 * s.w) * dt; s.th += s.w * dt;
      s.v += (260 * (up - dn) - 0.5 * s.v) * dt; s.x += s.v * dt;
      if (s.x > 800 || s.x < 100) { s.x = Math.min(800, Math.max(100, s.x)); s.v = 0; }
    },
    draw(k, s) {
      for (let x = 60; x < 880; x += 95) for (let y = 50; y < 370; y += 76) { const L = 46 * B(s, x); k.arrow(x - L / 2, y, x + L / 2, y, k.soft, 2.5); }
      const c = Math.cos(s.th), d = Math.sin(s.th), y = 220, g = k.g, N = [s.x + half * c, y - half * d], P = [s.x - half * c, y + half * d];
      Lab.parts.magnet(k, s.x, y, 2 * half, 34, -s.th * 180 / Math.PI, Math.cos(s.th) > -0.9);      // turned right round, the forces run over the letters
      const f = 95; k.arrow(N[0], N[1], N[0] + f * B(s, N[0]), N[1], k.ink, 4); k.arrow(P[0], P[1], P[0] - f * B(s, P[0]), P[1], k.ink, 4);
      const net = B(s, N[0]) - B(s, P[0]);
      k.box(0, 392, 900, 48, k.wash); k.text("turning push: " + Math.abs(B(s, s.x) * d).toFixed(2), 24, 423, { bold: true }); k.text("net pull: " + (Math.abs(net) < 0.005 ? "none" : Math.abs(net).toFixed(2) + (net > 0 ? " to the right" : " to the left")), 450, 423);
    } });

  Lab("fig2", { h: 400, label: "Turning and pulling against distance",
    say: (s) => "At " + s.z.toFixed(2) + " times the starting distance, the turning is " + (s.z ** 3).toFixed(1) + " times weaker and the pull is " + (s.z ** 4).toFixed(1) + " times weaker.",
    find: [["Find where the pull is ten times weaker.", (s) => s.z > 1.74 && s.z < 1.81]],
   
    controls: [{ name: "z", label: "Distance", min: 1, max: 4, step: 0.05, value: 1, show: (v) => v.toFixed(2) + " ×" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 500, h: 270, xr: [1, 4], yr: [0, 1], xl: "distance (starting distance = 1)", yl: "strength (starting strength = 1)", xt: [1, 2, 3, 4], yt: [0, 0.5, 1] });
      [[(z) => z ** -3, k.violet, "Turning"], [(z) => z ** -4, k.red, "Pull"]].forEach(([f, c, n], i) => { p.curve(f, c); k.dot(p.X(s.z), p.Y(f(s.z)), 7, c); k.dot(610, 124 + 80 * i, 8, c); k.text(n, 630, 130 + 80 * i, { bold: true }); k.text((1 / f(s.z)).toFixed(1) + " times weaker", 630, 156 + 80 * i); });
    } });
})();
