(function () {
  "use strict";
  /* v: speed of the sound (m/s). n: refractive index. M2: figure of merit (s^3/kg). Red laser, 633 nm;
     the sound beam is 20 mm long along the light and 2 mm high. Angles outside the crystal, in radians. */
  const STUFF = [{ name: "tellurium dioxide", v: 4200, n: 2.26, M2: 34.5e-15 }, { name: "glass", v: 5965, n: 1.457, M2: 1.5e-15 }];
  const LAM = 633e-9, L = 0.020, H = 0.002, BIG = 20;
  const pitch = (c, f) => c.v / (f * 1e6);                                       // stripe spacing, m
  const full = (c) => LAM * LAM * H / (2 * c.M2 * L);                            // watts that bend everything
  /* share bent into the new beam; off: tilt of the beam from the best angle, outside, in radians */
  function share(c, f, P, off) {
    const X = (Math.PI / 2) * Math.sqrt(P / full(c)), Y = Math.PI * L * (off / c.n) / pitch(c, f), r = Math.hypot(X, Y);
    return r ? (X * Math.sin(r) / r) ** 2 : 0;
  }
  const angle = (c, f) => LAM / pitch(c, f);                                     // between the two beams, outside
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")";

  Lab("fig1", { h: 504, animate: true, label: "A crystal with sound running up through it, bending part of a laser beam into a second spot",
    say: (s) => { const c = STUFF[s.m]; return "In " + c.name + " with sound of " + s.f + " megahertz, the stripes are " + (1e6 * pitch(c, s.f)).toFixed(0) + " micrometres apart and " + Math.round(100 * share(c, s.f, s.p, s.o / 1000)) + " percent of the light goes into the new beam."; },
    find: [["Send at least 99% of the light into the new beam.", (s) => share(STUFF[s.m], s.f, s.p, s.o / 1000) >= 0.99],
      ["Keep the sound on, and lose the new beam by tilting only: under 5%.", (s) => s.p >= 0.3 && s.o !== 0 && share(STUFF[s.m], s.f, s.p, s.o / 1000) < 0.05]],
    controls: [{ name: "m", label: "Crystal", options: ["Tellurium dioxide", "Glass"], value: 0 },
      { name: "f", label: "Sound pitch", min: 40, max: 120, step: 1, value: 80, show: (v) => v + " MHz" },
      { name: "p", label: "Sound power", min: 0, max: 1, step: 0.01, value: 0.3, show: (v) => (+v).toFixed(2) + " W" },
      { name: "o", label: "Tilt", min: -10, max: 10, step: 0.1, value: 0, show: (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1) + " mrad" }],
    draw(k, s, t) {
      const c = STUFF[s.m], e = share(c, s.f, s.p, s.o / 1000), lam = pitch(c, s.f) * 1e6, two = angle(c, s.f);
      const down = (two / 2 + s.o / 1000) * BIG, up = down - two * BIG;             // screen slopes: downwards is positive
      /* stripes of denser and thinner stuff, moving up */
      const stripes = (x0, y0, w, h, px, speed) => { if (!s.p) return; for (let y = y0; y < y0 + h; y += 3) k.box(x0, y, w, Math.min(3.6, y0 + h - y), k.violet, 0.05 + 0.5 * Math.sqrt(s.p) * (0.5 + 0.5 * Math.sin(2 * Math.PI * (y + speed * t) / px)) ** 2); };
      /* ---- the set-up ---- */
      const cx = 205, cy = 170, x1 = 150, x2 = 260, sx = 352;
      stripes(x1, 90, x2 - x1, 160, lam * 0.25, 18);
      k.line([[x1, 90], [x2, 90], [x2, 250], [x1, 250], [x1, 90]], k.ink, 2);
      k.box(x1, 252, x2 - x1, 14, k.gold, 0.9);
      k.box(146, 330, 118, 52, k.paper); k.line([[146, 330], [264, 330], [264, 382], [146, 382], [146, 330]], k.ink, 2);
      k.line([[205, 266], [205, 330]], k.ink, 2);
      k.text(s.f + " MHz", 205, 363, { align: "center", bold: true, size: 20 }); k.text("radio-frequency source", 205, 406, { align: "center", c: k.soft, size: 17 });
      k.text("sound maker", 196, 294, { align: "right", c: k.soft, size: 17 }); k.text("crystal", 205, 78, { align: "center", c: k.soft, size: 18 });
      const yIn = cy - Math.tan(down) * (cx - 66);
      k.box(12, yIn - 16, 54, 32, k.ink, 0.85); k.text("laser", 39, yIn + 36, { align: "center", c: k.soft, size: 17 });
      k.line([[66, yIn], [cx, cy]], RED(1), 4);
      const yS = cy + Math.tan(down) * (sx - cx), yB = cy + Math.tan(up) * (sx - cx);
      k.line([[cx, cy], [sx, yS]], RED(0.12 + 0.88 * (1 - e)), 4); k.line([[cx, cy], [sx, yB]], RED(0.12 + 0.88 * e), 4);
      k.box(sx, 40, 10, 270, k.soft, 0.6); k.text("screen", sx + 5, 30, { align: "center", c: k.soft, size: 18 });
      k.dot(sx - 2, yS, 9, RED(0.15 + 0.85 * (1 - e))); k.dot(sx - 2, yB, 9, RED(0.15 + 0.85 * e));
      k.text("new spot", sx + 17, yB + 6, { size: 16 }); if (yS - yB > 20) k.text("straight", sx + 17, yS + 6, { size: 16 });
      k.ring(cx, cy, 9, "#8a8fa8", 3);
      Lab.parts.frame(k, [cx - 14, cy - 14, cx + 14, cy + 14], [466, 56], [466, 444]);
      /* ---- inside: a small piece of the crystal ---- */
      const L0 = 466, R0 = 890, zx = 678, zy = 232;
      k.box(L0, 56, R0 - L0, 388, k.paper);
      stripes(L0 + 2, 58, R0 - L0 - 4, 344, lam * 0.8, 40);
      k.text("inside the crystal, 0.5 mm across", 678, 38, { align: "center", bold: true, size: 21 });
      const at = (x, slope) => [x, zy + Math.tan(slope) * (x - zx)];
      for (const d of [-150, -95, -40]) k.line([at(zx + d, down), [zx + d + 110, at(zx + d, down)[1] + Math.tan(up) * 110]], RED(0.1 + 0.35 * e), 1.5);
      k.line([at(L0 + 8, down), [zx, zy]], RED(1), 5);
      k.line([[zx, zy], at(R0 - 8, down)], RED(0.1 + 0.9 * (1 - e)), 1 + 4 * (1 - e)); k.line([[zx, zy], at(R0 - 8, up)], RED(0.1 + 0.9 * e), 1 + 4 * e);
      k.arrow(492, 392, 492, 340, k.ink, 3); k.text("sound", 502, 388, { size: 17 });
      k.line([[L0, 402], [R0, 402]], k.ink, 1.5);
      k.line([[L0, 56], [R0, 56], [R0, 444], [L0, 444], [L0, 56]], k.ink, 2);
      k.text("stripes " + lam.toFixed(0) + " µm apart, beams " + (two * 180 / Math.PI).toFixed(2) + "° apart", 678, 429, { align: "center", size: 18 });
      k.text(Math.round(100 * e) + "% of the light goes into the new beam", 678, 468, { align: "center", bold: true, size: 20 });
      k.text("angles drawn " + BIG + " times too large", 678, 492, { align: "center", c: k.soft, size: 17 });
    } });

  /* ---- fig2: why one angle. Tellurium dioxide at 80 MHz, a weak sound ---- */
  const C = STUFF[0], F = 80, WEAK = 0.1 * full(C), N = 24;
  Lab("fig2", { h: 440, label: "The share of light bent against the tilt of the beam, and the little reflections added as arrows",
    say: (s) => "At a tilt of " + (+s.o).toFixed(1) + " milliradians, " + (100 * share(C, F, WEAK, s.o / 1000)).toFixed(1) + " percent of the light is bent.",
    find: [["Find the first tilt where the arrows close up into a ring.", (s) => Math.abs(s.o) <= 8 && share(C, F, WEAK, s.o / 1000) < 0.0004]],
    controls: [{ name: "o", label: "Tilt", min: -12, max: 12, step: 0.1, value: 1.5, show: (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1) + " mrad" }],
    draw(k, s) {
      const e = share(C, F, WEAK, s.o / 1000);
      const p = k.plot({ x: 70, y: 56, w: 390, h: 310, xr: [-12, 12], yr: [0, 0.25], xt: [-12, -6, 0, 6, 12], yt: [0, 0.1, 0.2], xl: "tilt (mrad)", yl: "share bent" });
      p.curve((v) => share(C, F, WEAK, v / 1000), k.red, 3.5);
      k.dot(p.X(s.o), p.Y(e), 9, k.red);
      /* one little arrow for each slice of the sound beam, each turned a bit further than the one before */
      const Y = Math.PI * L * (s.o / 1000 / C.n) / pitch(C, F), len = 250 / N;
      const pts = [[0, 0]];
      for (let j = 0; j < N; j++) { const a = Y * (2 * (j + 0.5) / N - 1); pts.push([pts[j][0] + len * Math.cos(a), pts[j][1] - len * Math.sin(a)]); }
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      const ox = 690 - (Math.min(...xs) + Math.max(...xs)) / 2, oy = 225 - (Math.min(...ys) + Math.max(...ys)) / 2;
      const Q = pts.map(([x, y]) => [x + ox, y + oy]);
      k.text("the little reflections, head to tail", 690, 36, { align: "center", bold: true, size: 20 });
      for (let j = 0; j < N; j++) k.arrow(...Q[j], ...Q[j + 1], k.cyan, 3);
      const sum = Math.hypot(Q[N][0] - Q[0][0], Q[N][1] - Q[0][1]);
      if (sum > 6) k.arrow(Q[0][0], Q[0][1] + 16, Q[N][0], Q[N][1] + 16, k.red, 5);
      k.dot(...Q[0], 5, k.ink);
      k.text("red: what they add up to", 690, 388, { align: "center", size: 19 });
      k.text((100 * e).toFixed(1) + "% of the light is bent", 690, 416, { align: "center", bold: true, size: 20 });
    } });
})();
