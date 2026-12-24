(function () {
  "use strict";
  const LAM = 633;                                                     // nm, red light
  /* how much the two indices differ: quartz and calcite from tables, packing tape as measured by Slepkov */
  const MAT = [{ name: "quartz", dn: 0.009 }, { name: "calcite", dn: 0.172 }, { name: "packing tape", dn: 0.012 }];
  const waves = (s) => MAT[s.m].dn * s.d * 1000 / LAM;                  // how far the slower swing falls behind
  const toDet = (s) => Math.pow(Math.sin(2 * s.a * Math.PI / 180) * Math.sin(2 * Math.PI * waves(s)), 2);
  /* the field leaving a sheet whose own directions are turned by th, delayed by w waves, at phase p;
     [along the way it came in, across it] */
  const out = (th, w, p) => { const c = Math.cos(th), s = Math.sin(th), a = c * Math.cos(p), b = -s * Math.cos(p - 2 * Math.PI * w);
    return [a * c - b * s, a * s + b * c]; };
  const kind = (deg, w) => { const f = ((w % 1) + 1) % 1, half = Math.abs(f - 0.5) < 0.03, none = f < 0.03 || f > 0.97;
    if (none || deg < 2 || deg > 88) return "the same swing as before";
    if (half) return "a swing turned by " + Math.round(2 * deg) + "°";
    if (Math.abs(deg - 45) < 3 && (Math.abs(f - 0.25) < 0.03 || Math.abs(f - 0.75) < 0.03)) return "the tip goes in a circle";
    return "the tip goes in an oval"; };

  Lab("fig1", { h: 540, animate: true, label: "The reading head of a disc player: laser, sorting cube, crystal sheet, lens, disc and detector; and the two swings inside the sheet",
    say: (s) => "A " + MAT[s.m].name + " sheet " + (+s.d).toFixed(1) + " micrometres thick at " + s.a + " degrees: " + Math.round(100 * toDet(s)) + " percent of the returning light goes to the detector.",
    find: [["With the quartz sheet, send all the returning light to the detector.", (s) => s.m === 0 && toDet(s) > 0.98],
      ["Keep the angle at 45° and send it all back to the laser instead, with a sheet over 5 µm thick.", (s) => +s.a === 45 && +s.d > 5 && toDet(s) < 0.02]],
    controls: [{ name: "m", label: "Sheet of", options: ["Quartz", "Calcite", "Packing tape"], value: 0 },
      { name: "d", label: "Thickness", min: 0, max: 40, step: 0.1, value: 6, show: (v) => (+v).toFixed(1) + " µm" },
      { name: "a", label: "Turned by", min: 0, max: 90, step: 1, value: 45, show: (v) => v + "°" }],
    draw(k, s, t) {
      const P = toDet(s), w = waves(s), th = s.a * Math.PI / 180, x = 200;
      /* ---- the set-up ---- */
      k.box(x - 90, 62, 180, 18, k.ink, 0.8); for (let i = 0; i < 9; i++) k.box(x - 82 + i * 19, 80, 9, 5, k.ink, 0.8);
      k.text("disc", x - 100, 78, { align: "right", c: k.soft, size: 17 });
      const lens = []; for (let i = 0; i <= 40; i++) { const q = i / 40 * 2 * Math.PI; lens.push([x + 46 * Math.cos(q), 146 + 13 * Math.sin(q)]); }
      k.line(lens, k.cyan, 3); k.text("lens", x - 58, 152, { align: "right", c: k.soft, size: 17 });
      k.line([[x - 6, 436], [x - 6, 160], [x - 3, 86]], k.red, 4);
      k.line([[x + 3, 86], [x + 10, 160], [x + 10, 330]], k.red, 4, [8, 6]);
      k.box(x - 46, 232, 92, 16, k.cyan, 0.55); k.text("crystal sheet", x - 56, 246, { align: "right", c: k.soft, size: 17 });
      k.line([[x - 28, 302], [x + 28, 302], [x + 28, 358], [x - 28, 358], [x - 28, 302]], k.ink, 2);
      k.line([[x - 28, 358], [x + 28, 302]], k.cyan, 5); k.text("sorting cube", x + 36, 372, { c: k.soft, size: 17 });
      if (P > 0.005) k.arrow(x + 10, 330, 88, 330, k.red, 2 + 7 * P);
      if (P < 0.995) k.line([[x + 10, 330], [x + 4, 436]], k.red, 2 + 7 * (1 - P), [8, 6]);
      k.box(46, 300, 40, 60, "rgba(230, 40, 60, " + (0.15 + 0.85 * P) + ")"); k.line([[46, 300], [86, 300], [86, 360], [46, 360], [46, 300]], k.ink, 2);
      k.text("detector", 66, 386, { align: "center", c: k.soft, size: 17 });
      k.box(x - 26, 436, 52, 40, k.ink, 0.85); k.text("laser", x - 36, 462, { align: "right", c: k.soft, size: 17 });
      k.text("solid: going up", 20, 506, { c: k.soft, size: 16 }); k.text("dashed: coming back", 20, 528, { c: k.soft, size: 16 });
      Lab.parts.frame(k, [x + 14, 228, x + 40, 252], [420, 54], [420, 440]);
      /* ---- inside the sheet ---- */
      k.box(420, 54, 470, 386, k.paper); k.box(436, 70, 280, 290, k.cyan, 0.12);
      const wave = (yc, amp, lag, c, lw, dash) => { const q = []; for (let px = 0; px <= 270; px += 3) { const z = px / 270; q.push([441 + px, yc - amp * Math.cos(2 * Math.PI * (3 * z - t * 0.6 + lag * z))]); } k.line(q, c, lw, dash); };
      wave(146, 34 * Math.abs(Math.cos(th)), 0, k.red, 3);
      wave(276, 34 * Math.abs(Math.sin(th)), 0, k.soft, 1.5, [5, 5]);
      wave(276, 34 * Math.abs(Math.sin(th)), w, k.violet, 3);
      k.text("one swing", 446, 96, { size: 17, c: k.soft }); k.text("the other: a little slower", 446, 226, { size: 17, c: k.soft });
      k.line([[420, 54], [890, 54], [890, 440], [420, 440], [420, 54]], k.ink, 2);
      k.text("inside the crystal sheet, on the way up", 655, 36, { align: "center", bold: true, size: 20 });
      const cx = 803, cy = 208, r = 66, at = (e) => [cx + r * e[0], cy - r * e[1]];
      for (const q of [th, th + Math.PI / 2]) k.line([at([-1.15 * Math.cos(q), -1.15 * Math.sin(q)]), at([1.15 * Math.cos(q), 1.15 * Math.sin(q)])], k.cyan, 1.5, [4, 4]);
      k.line([at([-1, 0]), at([1, 0])], k.soft, 3);
      const path = []; for (let i = 0; i <= 90; i++) path.push(at(out(th, w, i / 90 * 2 * Math.PI)));
      k.line(path, k.red, 4);
      const tip = at(out(th, w, t * 3)); k.line([[cx, cy], tip], k.ink, 2); k.dot(tip[0], tip[1], 7, k.ink);
      k.text("leaving,", cx, 92, { align: "center", size: 17, c: k.soft }); k.text("seen head on", cx, 114, { align: "center", size: 17, c: k.soft });
      k.text("grey: coming in", cx, 310, { align: "center", size: 16, c: k.soft }); k.text("red: going out", cx, 332, { align: "center", size: 16, c: k.soft });
      k.text(kind(+s.a, w), 655, 394, { align: "center", bold: true, size: 22 });
      k.text("the slower swing is behind by " + w.toFixed(2) + " waves", 655, 424, { align: "center", size: 18 });
      /* ---- where the returning light goes ---- */
      k.box(420, 476, 470 * P, 18, k.red); k.box(420 + 470 * P, 476, 470 * (1 - P), 18, k.soft, 0.35);
      k.text("to the detector " + Math.round(100 * P) + "%", 420, 522, { bold: true, size: 19 });
      k.text("back to the laser " + Math.round(100 * (1 - P)) + "%", 890, 522, { align: "right", size: 19 });
    } });

  /* ---- fig2: the swing before and after a sheet, drawn in depth ---- */
  Lab("fig2", { h: 420, animate: true, label: "A light wave before and after a crystal sheet, its swing drawn as arrows, and seen head on",
    say: (s) => "Sheet turned by " + s.a + " degrees, delay " + (+s.w).toFixed(2) + " of a wave: " + kind(+s.a, +s.w) + ".",
    find: [["Turn the swing by a right angle.", (s) => Math.abs(s.w - 0.5) < 0.02 && Math.abs(s.a - 45) < 2],
      ["Make the tip of the arrow go round in a circle.", (s) => (Math.abs(s.w - 0.25) < 0.02 || Math.abs(s.w - 0.75) < 0.02) && Math.abs(s.a - 45) < 2]],
    controls: [{ name: "a", label: "Sheet turned by", min: 0, max: 90, step: 1, value: 20, show: (v) => v + "°" },
      { name: "w", label: "Delay", min: 0, max: 1, step: 0.01, value: 0.1, show: (v) => (+v).toFixed(2) + " wave" }],
    draw(k, s, t) {
      const th = s.a * Math.PI / 180, w = +s.w, y0 = 215, A = 72;
      /* up: the way the swing comes in; across: drawn slanting, to show depth */
      const at = (x, up, across) => [x + 0.62 * A * across, y0 - A * up + 0.42 * A * across];
      const wave = (x0, x1, f) => { const tips = [];
        for (let x = x0; x <= x1; x += 4) { const p = 2 * Math.PI * ((x - 40) / 100 - t * 0.5), e = f(p), q = at(x, e[0], e[1]); tips.push(q); if ((x - x0) % 12 === 0) k.line([[x, y0], q], k.red, 1.2); }
        k.line(tips, k.red, 3.5); };
      k.line([[30, y0], [590, y0]], k.soft, 1.5);
      wave(40, 228, (p) => [Math.cos(p), 0]);
      /* the sheet, with its two own directions drawn on it */
      const c = [at(290, 1.3, -1), at(290, 1.3, 1), at(290, -1.3, 1), at(290, -1.3, -1)];
      k.g.fillStyle = "rgba(0, 150, 200, 0.2)"; k.g.beginPath(); c.forEach((q, i) => (i ? k.g.lineTo(q[0], q[1]) : k.g.moveTo(q[0], q[1]))); k.g.closePath(); k.g.fill();
      k.line(c.concat([c[0]]), k.cyan, 2);
      for (const q of [th, th + Math.PI / 2]) k.line([at(290, -0.95 * Math.cos(q), -0.95 * Math.sin(q)), at(290, 0.95 * Math.cos(q), 0.95 * Math.sin(q))], k.cyan, 2, [5, 4]);
      wave(352, 560, (p) => out(th, -w, p));      // here p = kx - wt, so a delay has the other sign
      k.text("before", 130, 60, { align: "center", bold: true, size: 20 }); k.text("sheet", 290, 60, { align: "center", bold: true, size: 20 }); k.text("after", 470, 60, { align: "center", bold: true, size: 20 });
      k.text("light goes this way →", 130, 392, { align: "center", c: k.soft, size: 17 }); k.text("dashed: the sheet's own two directions", 420, 392, { align: "center", c: k.soft, size: 17 });
      /* head on */
      const cx = 750, cy = y0, r = 84, head = (e) => [cx + r * e[1], cy - r * e[0]];
      k.line([head([-1, 0]), head([1, 0])], k.soft, 3);
      const path = []; for (let i = 0; i <= 90; i++) path.push(head(out(th, -w, i / 90 * 2 * Math.PI)));
      k.line(path, k.red, 4);
      const tip = head(out(th, -w, -t * Math.PI)); k.line([[cx, cy], tip], k.ink, 2); k.dot(tip[0], tip[1], 7, k.ink);
      k.text("seen head on", cx, 60, { align: "center", bold: true, size: 20 });
      k.text(kind(+s.a, w), cx, 352, { align: "center", bold: true, size: 20 });
    } });
})();
