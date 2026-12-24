(function () {
  "use strict";
  /* Verdet constants at 633 nm (size only), rad per tesla per metre; sugar water: 500 g of sucrose a litre, 66.47 degrees for 1 g/mL over 100 mm */
  const MAT = [{ name: "TGG crystal", V: 134 }, { name: "terbium glass", V: 20 }, { name: "sugar water", V: 0 }];
  const turn = (m, B, L) => (m === 2 ? 66.47 * 0.5 * L / 100 : MAT[m].V * B * L / 1000 * 180 / Math.PI);        // degrees
  const cos2 = (deg) => Math.pow(Math.cos(deg * Math.PI / 180), 2);
  const th = (s) => turn(s.m, +s.B, 20);
  const fwd = (s) => cos2(th(s) - 45);
  const back = (s) => cos2(s.m === 2 ? 45 - th(s) : 45 + th(s));          // a magnet turns the same way both ways; sugar turns back

  Lab("fig1", { h: 560, animate: true, label: "A laser, a filter, a crystal inside a ring magnet, a second filter turned by 45 degrees and a mirror; the direction of swing at each place; inside the crystal the swing turns step by step",
    say: (s) => MAT[s.m].name + ", " + (+s.B).toFixed(2) + " tesla. Going, " + Math.round(100 * fwd(s)) + " percent passes the second filter; coming back, " + Math.round(100 * back(s)) + " percent passes the first.",
    find: [["Let the light go forward, but stop it on its way back.", (s) => s.dir === 1 && s.m === 0 && fwd(s) > 0.97 && back(s) < 0.03],
      ["Try sugar water, and watch the light come back through the first filter.", (s) => s.dir === 1 && s.m === 2 && back(s) > 0.5]],
    controls: [{ name: "m", label: "In the middle", options: ["TGG crystal", "Terbium glass", "Sugar water"], value: 0 },
      { name: "B", label: "Magnetic field", min: -0.6, max: 0.6, step: 0.005, value: 0.1, show: (v) => (+v).toFixed(2) + " T" },
      { name: "dir", label: "Light", options: ["Going", "Coming back"], value: 0 }],
    draw(k, s, t) {
      const home = s.dir === 1, a = th(s), Y = 160;
      /* the swing, seen by someone facing the laser: phi clockwise from straight up */
      const swing = (x, y, r, phi, share) => { const p = phi * Math.PI / 180, u = Math.sin(p) * (r - 4), v = -Math.cos(p) * (r - 4);
        k.ring(x, y, r, k.line_, 1.5); if (share < 0.02) { k.text("none", x, y + 6, { align: "center", size: 16, c: k.soft }); return; }
        k.arrow(x, y, x + u, y + v, k.red, 1.5 + 3 * share); k.arrow(x, y, x - u, y - v, k.red, 1.5 + 3 * share); };
      const beam = (x0, x1, share) => { k.line([[x0, Y], [x1, Y]], k.red, 0.8 + 5 * share, share < 0.02 ? [4, 6] : []); if (share < 0.02) return;
        for (let i = 0; i < 4; i++) { const f = ((t * 0.5 + i / 4) % 1), x = home ? x1 - (x1 - x0) * f : x0 + (x1 - x0) * f; k.dot(x, Y, 2 + 3 * share, k.red); } };
      const share0 = home ? back(s) : 1, share1 = 1, share2 = home ? 1 : fwd(s);
      /* ---- the set-up ---- */
      k.box(16, Y - 22, 56, 44, k.ink, 0.85); k.text("laser", 44, Y + 48, { align: "center", c: k.soft, size: 17 });
      beam(72, 170, share0); beam(170, 620, share1); beam(620, 800, share2);
      for (const [x, ang, name] of [[170, 0, "filter"], [620, 45, "filter at 45°"]]) {
        k.ring(x, Y, 34, k.ink, 3); const p = ang * Math.PI / 180;
        for (const q of [-16, 0, 16]) { const h = Math.sqrt(30 * 30 - q * q), cx = x + q * Math.cos(p), cy = Y + q * Math.sin(p); k.line([[cx - h * Math.sin(p), cy + h * Math.cos(p)], [cx + h * Math.sin(p), cy - h * Math.cos(p)]], k.cyan, 2.5); }
        k.text(name, x, Y - 44, { align: "center", c: k.soft, size: 17 }); }
      k.box(300, Y - 46, 200, 28, s.B > 0.004 ? k.red : s.B < -0.004 ? k.cyan : k.soft, 0.75); k.box(300, Y + 18, 200, 28, s.B > 0.004 ? k.red : s.B < -0.004 ? k.cyan : k.soft, 0.75);
      k.box(316, Y - 16, 168, 32, k.gold, 0.25);
      k.text("ring magnet, cut open", 400, Y + 68, { align: "center", c: k.soft, size: 17 });
      if (Math.abs(s.B) > 0.004) { k.arrow(400 - 70 * Math.sign(s.B), Y + 11, 400 + 70 * Math.sign(s.B), Y + 11, k.ink, 3); k.text("arrow: the field in the crystal", 400, Y + 90, { align: "center", c: k.soft, size: 17 }); }     // in the hole of the magnet
      k.box(800, Y - 40, 14, 80, k.ink); k.text("mirror", 807, Y + 58, { align: "center", c: k.soft, size: 17 });
      /* ---- the swing at each place ---- */
      const after = home ? (s.m === 2 ? 45 - a : 45 + a) : a;
      if (home) { swing(720, 62, 28, 45, 1); swing(560, 62, 28, 45, 1); swing(240, 62, 28, after, 1); swing(110, 62, 28, 0, back(s)); }
      else { swing(110, 62, 28, 0, 1); swing(240, 62, 28, 0, 1); swing(560, 62, 28, after, 1); swing(720, 62, 28, 45, fwd(s)); }
      k.text(home ? "← coming back: the swing at each place" : "going →  the swing at each place", 420, 26, { align: "center", bold: true, size: 20 });
      Lab.parts.frame(k, [386, Y - 14, 414, Y + 14], [40, 262], [860, 262]);
      /* ---- inside ---- */
      k.box(40, 262, 820, 190, k.paper); k.box(60, 310, 780, 90, k.gold, s.m === 2 ? 0.1 : 0.22);
      for (let i = 0; i <= 6; i++) { const f = i / 6, x = 100 + 117 * i, phi = home ? 45 + (s.m === 2 ? -a : a) * (1 - f) : a * f; swing(x, 355, 36, phi, 1); }
      k.text(home ? "← the light goes this way" : "the light goes this way →", 450, 290, { align: "center", size: 17, c: k.soft });
      k.text("turned by " + Math.abs(a).toFixed(0) + "° inside the " + MAT[s.m].name, 450, 432, { align: "center", bold: true, size: 20 });
      k.line([[40, 262], [860, 262], [860, 452], [40, 452], [40, 262]], k.ink, 2);
      /* ---- what gets through ---- */
      [["going, past the second filter", fwd(s), 478, !home], ["coming back, past the first filter", back(s), 522, home]].forEach(([name, P, y, on]) => {
        k.text(name, 396, y + 17, { align: "right", size: 18, bold: on }); k.box(410, y, 380, 22, k.line_, 0.6); k.box(410, y, 380 * P, 22, k.red);
        k.text(Math.round(100 * P) + "%", 800, y + 18, { size: 19, bold: on }); });
    } });

  /* ---- fig2: angle against field, and what leaks back (TGG) ---- */
  const ang = (s) => turn(0, +s.B, +s.L);
  Lab("fig2", { h: 420, label: "The turn against the field, and the share of light passing forward and leaking back",
    say: (s) => "Field " + (+s.B).toFixed(3) + " tesla, length " + s.L + " millimetres: turn " + ang(s).toFixed(1) + " degrees, leak back " + (100 * cos2(45 + ang(s))).toFixed(2) + " percent.",
    find: [["Let less than 0.1% of the light leak back.", (s) => cos2(45 + ang(s)) < 0.001],
      ["Do the same with a crystal 40 mm long.", (s) => +s.L === 40 && cos2(45 + ang(s)) < 0.001]],
    controls: [{ name: "B", label: "Magnetic field", min: 0, max: 0.6, step: 0.001, value: 0.12, show: (v) => (+v).toFixed(3) + " T" },
      { name: "L", label: "Length of the crystal", min: 5, max: 40, step: 1, value: 20, show: (v) => v + " mm" }],
    draw(k, s) {
      const a = k.plot({ x: 70, y: 50, w: 320, h: 250, xr: [0, 0.6], yr: [0, 180], xt: [0, 0.2, 0.4, 0.6], yt: [0, 45, 90, 135, 180], xl: "magnetic field (T)", yl: "turn (degrees)" });
      k.line([[a.X(0), a.Y(45)], [a.X(0.6), a.Y(45)]], k.soft, 1.5, [5, 5]);
      a.curve((B) => turn(0, B, +s.L), k.violet, 3, null, 100); k.dot(a.X(+s.B), a.Y(Math.min(180, ang(s))), 7, k.ink);
      const b = k.plot({ x: 500, y: 50, w: 370, h: 250, xr: [0, 0.6], yr: [0, 1], xt: [0, 0.2, 0.4, 0.6], yt: [0, 0.5, 1], xl: "magnetic field (T)", yl: "share that passes" });
      b.curve((B) => cos2(turn(0, B, +s.L) - 45), k.red, 3, null, 300); b.curve((B) => cos2(turn(0, B, +s.L) + 45), k.cyan, 3, null, 300);
      k.line([[b.X(+s.B), b.Y(0)], [b.X(+s.B), b.Y(1)]], k.ink, 1.5);
      k.text("red: going", 70, 368, { size: 18, c: k.red }); k.text("blue: leaking back", 70, 394, { size: 18, c: k.cyan });
      k.text("turn " + ang(s).toFixed(1) + "°", 500, 368, { bold: true, size: 22 });
      k.text("leak back " + (100 * cos2(45 + ang(s))).toFixed(cos2(45 + ang(s)) < 0.01 ? 2 : 0) + "%", 500, 398, { bold: true, size: 22 });
    } });
})();
