(function () {
  "use strict";
  const chance = (s) => Math.cos(s.th * Math.PI / 360) ** 2;
  /* A magnet seen along the beam, turned by deg: one pointed pole and one hollow one, so that the field is strongest at the
     point. That unevenness is what pulls the atoms apart. */
  function poles(k, x, y, deg) {
    const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), at = ([u, v]) => [x + 0.98 * (u * c - v * s), y + 0.98 * (u * s + v * c)];
    for (const t of [-1, -0.5, 0, 0.5, 1]) k.line(Array.from({ length: 9 }, (_, i) => { const q = i / 8; return at([t * (3 + 18 * q * q), -6 + q * (28 - 15 * t * t)]); }), k.soft, 1.2);
    for (const [shape, col, name, mid] of [[[[-27, -44], [27, -44], [27, -26], [0, -6], [-27, -26]], k.red, "N", -30], [[[-30, 44], [-30, 6], [-21, 6], [-13, 18], [0, 23], [13, 18], [21, 6], [30, 6], [30, 44]], k.cyan, "S", 34]]) {
      const p = shape.map(at); k.area(p, col); k.line([...p, p[0]], k.ink, 1.2); const [u, v] = at([0, mid]); k.text(name, u, v + 6, { align: "center", bold: true, size: 17, c: k.paper });
    }
  }
  function oven(k) {
    k.box(2, 230, 40, 60, k.wash); k.line([[42, 252], [42, 230], [2, 230], [2, 290], [42, 290], [42, 268]], k.ink, 2);
    for (const y of [240, 280]) k.line(Array.from({ length: 9 }, (_, i) => [8 + 3.6 * i, y + (i % 2 ? -5 : 5)]), k.red, 2);
    k.text("oven", 22, 312, { align: "center", c: k.soft, size: 17 });
  }
  Lab("fig1", { h: 470, animate: true, warm: 6, label: "A beam of atoms passes two or three magnets",
    say: (s) => { const n = s.n[0] + s.n[1]; return (s.k ? "Three magnets: upright, turned by " + s.th + " degrees, upright." : "Two magnets, the second turned by " + s.th + " degrees.") + (n ? " Of " + n + " atoms, " + Math.round(100 * s.n[0] / n) + " percent said up at the end and the rest down." : " Atoms are on their way."); },
    find: [["Find the angle where one atom in four says “up”.", (s) => !s.k && s.th === 120], ["Send in only “up” atoms and still get “down” from the same question.", (s) => s.k === 1 && s.n[1] > 0]],
   
    controls: [{ name: "k", options: ["Two magnets", "Three magnets"], value: 0 }, { name: "th", label: "Second magnet turned by", min: 0, max: 180, step: 5, value: 0, show: (v) => v + "°" }],
    init(s) { s.at = []; s.n = [0, 0]; s.due = 0; },
    change(s) { this.init(s); },
    step(s, dt) {
      const p = chance(s), three = s.k;
      s.due += dt * 14;
      while (s.due > 1) {
        s.due--; const a = { u: 0, pts: [[34, 260], [190, 260]], end: -1 };
        if (Math.random() < 0.5) a.pts.push([330, 350]);
        else {
          a.pts.push([330, 170], [440, 170]);
          const up = Math.random() < p;
          if (!three) { a.pts.push([760, up ? 80 : 260]); a.end = up ? 0 : 1; }
          else if (!up) a.pts.push([540, 260]);
          else { const up3 = Math.random() < p; a.pts.push([540, 100], [650, 100], [800, up3 ? 40 : 190]); a.end = up3 ? 0 : 1; }
        }
        s.at.push(a);
      }
      s.at.forEach((a) => { a.u += 300 * dt; let u = a.u; a.xy = null;
        for (let i = 1; i < a.pts.length; i++) { const [p0, p1] = [a.pts[i - 1], a.pts[i]], L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); if (u < L) { a.xy = [p0[0] + (p1[0] - p0[0]) * u / L, p0[1] + (p1[1] - p0[1]) * u / L]; break; } u -= L; }
        if (!a.xy && a.end >= 0) s.n[a.end]++; });
      s.at = s.at.filter((a) => a.xy);
    },
    draw(k, s) {
      const magnet = (x, y, deg, name) => { const g = k.g; k.box(x - 19, y - 54, 108, 108, k.wash); g.strokeStyle = k.soft; g.lineWidth = 2; g.strokeRect(x - 19, y - 54, 108, 108);
        poles(k, x + 35, y, deg); k.text(name, x + 35, y + 76, { align: "center", c: k.soft, size: 17 }); };
      s.at.forEach((a) => a.xy && k.dot(a.xy[0], a.xy[1], 5, k.ink));
      oven(k);
      k.box(330, 326, 10, 48, k.soft); k.text("stopped", 350, 356, { c: k.soft, size: 17 });
      magnet(155, 260, 0, "upright"); magnet(405, 170, s.th, s.th + "°");
      const x = s.k ? 800 : 760, y = s.k ? [40, 190] : [80, 260], n = s.n[0] + s.n[1], pc = (i) => (n ? (100 * s.n[i] / n).toFixed(0) : 0) + "%";
      if (s.k) { magnet(615, 100, 0, "upright"); k.box(540, 236, 10, 48, k.soft); k.text("stopped", 560, 266, { c: k.soft, size: 17 }); }
      ["up", "down"].forEach((w, i) => { k.box(x, y[i] - 26, 8, 52, i ? k.cyan : k.red); k.text(w, x + 18, y[i] - 2, { bold: true }); k.text(pc(i), x + 18, y[i] + 22); });
      k.box(0, 412, 900, 58, k.wash); k.text("calculated: " + (100 * chance(s)).toFixed(0) + "% up, " + (100 - 100 * chance(s)).toFixed(0) + "% down", 24, 448, { bold: true }); k.text(n + (n === 1 ? " atom counted" : " atoms counted"), 876, 448, { align: "right" });
    } });

  Lab("fig2", { h: 420, label: "The chance of each answer against the angle",
    say: (s) => "At " + s.th + " degrees, " + (100 * chance(s)).toFixed(0) + " percent say up and " + (100 - 100 * chance(s)).toFixed(0) + " percent say down. The average is " + Math.cos(s.th * Math.PI / 180).toFixed(2) + ".",
    find: [["Find the angle where the average is zero.", (s) => s.th === 90], ["Find where nine in ten say “up”.", (s) => Math.abs(chance(s) - 0.9) < 0.012]],
    controls: [{ name: "th", label: "Second magnet turned by", min: 0, max: 180, step: 1, value: 60, show: (v) => v + "°" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 540, h: 290, xr: [0, 180], yr: [-1, 1], xl: "angle (degrees)", yl: "average of many answers, up = 1, down = −1", xt: [0, 45, 90, 135, 180], yt: [-1, 0, 1] }), c = Math.cos(s.th * Math.PI / 180), u = chance(s);
      p.curve((a) => Math.cos(a * Math.PI / 180)); k.dot(p.X(s.th), p.Y(c), 8, k.violet);
      k.text("what 100 atoms say", 650, 80, { c: k.soft });
      for (let i = 0; i < 100; i++) k.dot(660 + 22 * (i % 10), 110 + 22 * Math.floor(i / 10), 8, i < Math.round(100 * u) ? k.red : k.cyan);
      k.dot(660, 352, 8, k.red); k.text("up " + (100 * u).toFixed(0), 676, 358); k.dot(766, 352, 8, k.cyan); k.text("down " + (100 - 100 * u).toFixed(0), 780, 358);
    } });
})();
