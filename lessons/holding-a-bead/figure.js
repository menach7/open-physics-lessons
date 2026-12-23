(function () {
  "use strict";      // the frame and lines of figure 1 are Lab.parts.frame
  const nw = 1.33, kinds = [["Plastic bead", 1.59], ["Glass bead", 1.45], ["Air bubble", 1]], beam = (x) => Math.exp(-2 * (x / 1.5) ** 2);       // lengths in bead radii
  function bend(b, nb) { const m = b * nw / nb, A = Math.asin(b); return Math.abs(m) >= 1 ? -Math.sign(b) * (Math.PI - 2 * Math.abs(A)) : 2 * (A - Math.asin(m)); }
  function push(X, nb) { let f = 0, all = 0; for (let i = 0; i < 400; i++) { const b = (i + 0.5) / 200 - 1, w = beam(X + b); f += w * Math.sin(bend(b, nb)); all += w; } return f / 400 * 2; }
  Lab("fig1", { h: 540, label: "A laser, a lens and a bead in water between two glasses, and the rays through the bead enlarged",
    say: (s) => { const f = push(s.x, kinds[s.n][1]); return kinds[s.n][0] + ", " + (Math.abs(s.x) < 0.05 ? "in the middle of the beam. There is no sideways push." : Math.abs(s.x).toFixed(1) + " radii to the " + (s.x > 0 ? "right" : "left") + " of the middle. The light pushes it " + (f * s.x < 0 ? "back towards the brightest place." : "out of the beam.")); },
    find: [["Find the place where the sideways push is zero.", (s) => Math.abs(s.x) < 0.05], ["Push something out of the beam.", (s) => push(s.x, kinds[s.n][1]) * s.x > 0.01]],
   
    controls: [{ name: "n", options: kinds.map((q) => q[0]), value: 0 }, { name: "x", label: "Bead moved by", min: -1.8, max: 1.8, step: 0.1, value: 0.8, show: (v) => v.toFixed(1).replace("-", "−") + " radii" }],
    draw(k, s) {
      const nb = kinds[s.n][1], g = k.g;
      const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
      /* the set-up, from the side: a laser from below, a gentle lens, water between two glasses, the bead up against the upper one */
      const BX = 150, bx = BX + 14 * s.x, by = 181, beam3 = (wide, y) => [[BX - wide, 476], [BX - wide, 392], [BX - wide * 0.7, y], [BX + wide * 0.7, y], [BX + wide, 392], [BX + wide, 476]];
      for (const wide of [46, 30, 15]) k.area(beam3(wide, 150), k.violet, 0.14);
      k.box(16, 163, 288, 70, k.cyan, 0.16); for (const y of [151, 233]) { k.box(16, y, 288, 12, k.cyan, 0.38); k.line([[16, y], [304, y], [304, y + 12], [16, y + 12], [16, y]], k.soft, 1.5); }
      const lens = [...Array.from({ length: 21 }, (_, i) => [BX - 76 + 7.6 * i, 392 - 15 * Math.sin(Math.PI * i / 20)]), ...Array.from({ length: 21 }, (_, i) => [BX + 76 - 7.6 * i, 392 + 15 * Math.sin(Math.PI * i / 20)])];
      k.area(lens, k.cyan, 0.3); k.line([...lens, lens[0]], k.soft, 2);
      const box = [[BX - 44, 476], [BX + 44, 476], [BX + 44, 516], [BX - 44, 516]]; k.area(box, k.paper); k.line([...box, box[0]], k.ink, 2.5); name("laser", BX, 503, { c: k.ink });
      k.dot(bx, by, 18, k.paper); k.ring(bx, by, 18, k.ink, 2.5);
      name("upper glass", 16, 142, { align: "left" }); name("water", 22, 204, { align: "left" }); name("lower glass", 16, 266, { align: "left" }); name("gentle lens", 240, 398, { align: "left" }); name(s.n === 2 ? "bubble" : "bead", bx, 296, { c: k.ink }); k.line([[bx, 278], [bx, 202]], k.soft, 1.5);
      /* the circle: the bead enlarged, with the rays through it */
      const cx = 620, cy = 236, r = 222, R = 74, X = cx + R * s.x, Y = cy + 6;
      Lab.parts.frame(k, [bx - 23, by - 23, bx + 23, by + 23], [cx - r * 0.87, cy - r * 0.5], [cx - r * 0.87, cy + r * 0.5]);
      const disc = Array.from({ length: 65 }, (_, i) => [cx + r * Math.cos(i * Math.PI / 32), cy + r * Math.sin(i * Math.PI / 32)]); k.area(disc, k.paper);
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip();
      k.shade(cx - r, cy - r, 2 * r, 2 * r, k.violet, (u) => 0.28 * beam((2 * r * u - r) / R), 450);
      k.dot(X, Y, R, k.wash, 0.9); k.ring(X, Y, R, k.soft, 3);
      for (let u = -2.4; u <= 2.41; u += 0.24) {
        const x = cx + R * u, b = (x - X) / R, w = 1 + 5 * beam(u);
        if (Math.abs(b) >= 0.995) { k.line([[x, cy + r], [x, cy - r]], k.violet, w); continue; }
        const y1 = Y + R * Math.sqrt(1 - b * b), d = bend(b, nb), m = b * nw / nb, e = [-Math.sin(d), -Math.cos(d)]; k.line([[x, cy + r], [x, y1]], k.violet, w);
        let Q = [x, y1]; if (Math.abs(m) < 1) { const h = d / 2, L = 2 * R * Math.sqrt(1 - m * m); Q = [x - L * Math.sin(h), y1 - L * Math.cos(h)]; k.line([[x, y1], Q], k.violet, w); }
        k.line([Q, [Q[0] + 500 * e[0], Q[1] + 500 * e[1]]], k.violet, w);
      }
      g.restore(); k.ring(cx, cy, r, k.ink, 2);
      const f = push(s.x, nb), L = 370 * f; if (Math.abs(f) > 0.01) k.arrow(X, Y, X + L, Y, k.red, 9); else k.dot(X, Y, 8, k.red);
      k.box(398, 478, 444, 48, k.wash); k.text(Math.abs(f) < 0.01 ? "No sideways push" : f * s.x < 0 ? "Pulled back to the bright middle" : "Pushed out of the light", cx, 510, { align: "center", bold: true, size: 22 });
    } });

  /* The tight focus of the text: a drawing only. */
  Lab("fig3", { h: 270, label: "A strong lens brings the light to a point, and a bead there is pushed back from every side",
    say: () => "A strong lens brings the light to a point. A bead that strays from it is pushed back from any side.",
    draw(k) {
      const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
      for (const wide of [130, 86, 42]) k.area([[450 - wide, 222], [450, 112], [450 - wide, 2], [450 + wide, 2], [450, 112], [450 + wide, 222]], k.violet, 0.14);
      const lens = [...Array.from({ length: 21 }, (_, i) => [300 + 15 * i, 228 - 24 * Math.sin(Math.PI * i / 20)]), ...Array.from({ length: 21 }, (_, i) => [600 - 15 * i, 228 + 24 * Math.sin(Math.PI * i / 20)])];
      k.area(lens, k.cyan, 0.3); k.line([...lens, lens[0]], k.soft, 2);
      k.dot(450, 104, 24, k.wash, 0.9); k.ring(450, 104, 24, k.ink, 2.5);
      for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) k.arrow(450 + 82 * x, 104 + 66 * y, 450 + 38 * x, 104 + 34 * y, k.red, 5);
      name("strong lens", 632, 234, { align: "left" }); name("pushed back from every side", 632, 110, { align: "left", c: k.ink }); name("the light comes to a point", 268, 110, { align: "right" });
    } });

  const kT = 4.05, gam = 9.42;                                       // kT in pN nm at 20 °C; drag in pN s / mm, so rate = stiffness / drag per ms
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  Lab("fig2", { h: 400, animate: true, warm: 4, label: "The jitter of a bead held by light",
    say: (s) => "Light at " + s.p + " times. The stiffness is " + 5 * s.p + " piconewtons per micrometre and the bead jitters by about " + Math.sqrt(kT / (0.005 * s.p)).toFixed(0) + " nanometres.",
    find: [["Hold the bead to within 10 nm.", (s) => Math.sqrt(kT / (0.005 * s.p)) < 10]],
   
    controls: [{ name: "p", label: "Strength of the light", min: 1, max: 16, step: 1, value: 2, show: (v) => v + " ×" }],
    init(s) { s.x = 0; s.tr = []; s.bins = new Array(61).fill(0); s.n = 0; },
    change(s) { s.bins.fill(0); s.n = 0; },
    step(s, dt) {
      const sd = Math.sqrt(kT / (0.005 * s.p)), rate = 5 * s.p / gam, h = dt * 5 / 10, q = Math.exp(-rate * h);        // one second on screen is 5 ms; exact step for a spring in water
      for (let i = 0; i < 10; i++) { s.x = s.x * q + sd * Math.sqrt(1 - q * q) * gauss(); s.tr.push([h, s.x]); const b = Math.round(s.x / 3) + 30; if (b >= 0 && b < 61) s.bins[b]++; s.n++; }
      let sum = 0, i = s.tr.length; while (i && sum < 10) sum += s.tr[--i][0]; s.tr.splice(0, i);
    },
    draw(k, s) {
      const p = k.plot({ x: 70, y: 40, w: 520, h: 290, xr: [0, 10], yr: [-90, 90], xl: "time (ms)", yl: "position (nm)", xt: [0, 5, 10], yt: [-80, -40, 0, 40, 80] }), sd = Math.sqrt(kT / (0.005 * s.p)); let t = 0;
      k.g.save(); k.g.beginPath(); k.g.rect(70, 40, 820, 290); k.g.clip(); k.line(s.tr.map(([h, x]) => [p.X(t += h), p.Y(x)]), k.violet, 1.5);
      const top = 1 / (sd * Math.sqrt(2 * Math.PI)), w = 200 / 0.057; s.bins.forEach((c, i) => { const x = (i - 30) * 3; if (s.n) k.box(630, p.Y(x + 1.5), c / s.n / 3 * w, p.Y(0) - p.Y(3) - 1, k.violet, 0.6); });
      k.line(Array.from({ length: 121 }, (_, i) => { const x = -90 + 1.5 * i; return [630 + w * top * Math.exp(-x * x / 2 / sd / sd), p.Y(x)]; }), k.red, 2.5); k.g.restore();
      k.text("calculated", 640, 28, { size: 17, c: k.soft }); k.text("spread " + sd.toFixed(0) + " nm", 640, 362, { bold: true }); k.text("stiffness " + 5 * s.p + " pN/µm", 640, 388, { c: k.soft, size: 18 });
    } });
})();
