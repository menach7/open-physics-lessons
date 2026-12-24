(function () {
  "use strict";
  /* blood in water, seen in cross section. Prahl's table, per cm per M: [with oxygen, without] at 750 and 850 nm */
  const EPS = [[518, 1405], [1058, 691]], NM = [750, 850];
  const loud = (oxy, c) => (oxy * EPS[c][0] + (1 - oxy) * EPS[c][1]) / 1500;     // share of the loudest it could be
  const ratio = (oxy) => loud(oxy, 0) / loud(oxy, 1);
  /* three vessels, mm from the middle of the arm: artery, vein, a small one by a lump */
  const V = [{ x: -12, y: -6, oxy: 0.97, r: 1.9 }, { x: 10, y: -9, oxy: 0.72, r: 2.4 }, { x: 3, y: 13, oxy: 0.55, r: 1.1 }];
  const ring = (n) => Array.from({ length: n }, (_, i) => { const a = 0.5 + 2 * Math.PI * i / n; return [50 * Math.cos(a), 50 * Math.sin(a)]; });
  /* every detector knows only a distance to each vessel: add its arcs, 0.9 mm wide, over 50 x 50 squares of 1 mm */
  let last = "", kept;
  const picture = (n, c) => {
    const key = n + " " + c; if (key === last) return kept;
    const det = ring(n), L = V.map((v) => loud(v.oxy, c)), D = det.map((d) => V.map((v) => Math.hypot(d[0] - v.x, d[1] - v.y)));
    const val = (x, y) => { let t = 0; for (let i = 0; i < n; i++) { const q = Math.hypot(det[i][0] - x, det[i][1] - y); for (let j = 0; j < 3; j++) { const u = (q - D[i][j]) / 0.9; if (u > -3 && u < 3) t += L[j] * Math.exp(-u * u); } } return t / n; };
    const src = V.map((v) => val(v.x, v.y)), cells = []; let ghost = 0;
    for (let i = 0; i < 50; i++) for (let j = 0; j < 50; j++) { const x = i - 24.5, y = j - 24.5, z = val(x, y); cells.push(z); if (V.every((v) => Math.hypot(x - v.x, y - v.y) > 3.5)) ghost = Math.max(ghost, z); }
    last = key; kept = { cells, top: Math.max(...src), clear: Math.min(...src) / ghost }; return kept;
  };
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")", DARK = (a) => "rgba(135, 25, 85, " + a.toFixed(3) + ")";
  const seeded = (seed) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const CELLS = (() => { const r = seeded(9); return Array.from({ length: 90 }, () => { const q = Math.sqrt(r()), a = 2 * Math.PI * r(); return [q * Math.cos(a), q * Math.sin(a), r()]; }); })();
  const circle = (cx, cy, rad) => Array.from({ length: 73 }, (_, i) => [cx + rad * Math.cos(i * Math.PI / 36), cy + rad * Math.sin(i * Math.PI / 36)]);
  const WHAT = ["artery", "vein", "skin without blood"];

  Lab("fig1", { h: 520, animate: true, warm: 1.2, label: "An arm in water inside a ring of sound detectors: each detector's arcs are added until the blood vessels show",
    say: (s) => s.n + (s.n === 1 ? " detector" : " detectors") + " around the arm, light of " + NM[s.c] + " nanometres. " + (picture(s.n, s.c).clear >= 2 ? "The three vessels stand clear." : "False spots are still as strong as half a true one."),
    find: [["Use a single detector. What can it tell?", (s) => s.n === 1], ["Add detectors until the three vessels stand clear of false spots.", (s) => s.n > 1 && picture(s.n, s.c).clear >= 2]],
    controls: [{ name: "n", label: "Detectors", min: 1, max: 64, step: 1, value: 3, show: (v) => String(v) },
      { name: "p", label: "Look closely at", options: ["Artery", "Vein", "Skin without blood"], value: 0 },
      { name: "c", label: "Colour of light", options: ["750 nm", "850 nm"], value: 0 }],
    draw(k, s, t) {
      const cx = 220, cy = 268, S = 3.5, X = (m) => cx + m * S, Y = (m) => cy + m * S, q = (t % 2.4) / 2.4;
      /* ---- the set-up ---- */
      k.box(16, 24, 410, 482, k.cyan, 0.1); k.line([[16, 24], [426, 24], [426, 506], [16, 506], [16, 24]], k.ink, 2);
      k.dot(cx, cy, 34 * S, "rgba(214, 150, 120, 0.45)"); k.line(circle(cx, cy, 34 * S), k.ink, 1.5);
      k.dot(X(5), Y(14), 6 * S, "rgba(110, 100, 110, 0.4)"); k.line(circle(X(5), Y(14), 6 * S), k.ink, 1.5, [4, 3]);      // ringed, so it shows on the dark page
      for (const u of [-34, 0, 34]) k.arrow(cx + u, 106, cx + u, 142, q < 0.18 ? RED(1) : DARK(0.55), 3);
      k.text("light", cx + 50, 134, { size: 17, c: k.soft });
      const det = ring(s.n), sz = s.n > 32 ? 7 : 10;
      if (s.n <= 8) for (const d of det) V.forEach((v) => { const R = Math.hypot(d[0] - v.x, d[1] - v.y), a = Math.atan2(v.y - d[1], v.x - d[0]); k.line(Array.from({ length: 21 }, (_, i) => { const b = a - 0.28 + i * 0.028; return [X(d[0] + R * Math.cos(b)), Y(d[1] + R * Math.sin(b))]; }), k.violet, 1.3); });
      V.forEach((v) => k.dot(X(v.x), Y(v.y), v.r * S, v.oxy > 0.9 ? RED(1) : DARK(1)));
      for (const d of det) k.box(X(d[0]) - sz / 2, Y(d[1]) - sz / 2, sz, sz, k.ink);
      k.text("arm in water", 30, 48, { size: 17, c: k.soft }); k.text("ring of " + s.n + (s.n === 1 ? " detector" : " detectors"), 30, 496, { size: 17, c: k.soft });
      k.text("lump", X(13), Y(20), { size: 15, c: k.soft });
      /* ---- one place, enlarged ---- */
      const zx = 678, zy = 164, at = s.p < 2 ? [X(V[s.p].x), Y(V[s.p].y), V[s.p].r * S + 4] : [X(20), Y(4), 10];
      Lab.parts.frame(k, [at[0] - at[2], at[1] - at[2], at[0] + at[2], at[1] + at[2]], [466, 56], [466, 270]);
      k.box(466, 56, 424, 214, k.paper); k.box(468, 58, 420, 210, "rgba(214, 150, 120, 0.3)");
      for (const u of [70, 100, 130]) k.line([[zx + u, 60], [zx + u, 88]], q < 0.18 ? RED(1) : DARK(0.7), 4);
      k.text(NM[s.c] + " nm, near infrared", 478, 80, { size: 16 });
      if (s.p < 2) {
        const v = V[s.p], rad = 62, L = loud(v.oxy, s.c);
        k.dot(zx, zy, rad, RED(0.22)); k.line(circle(zx, zy, rad), v.oxy > 0.9 ? RED(1) : DARK(1), 4);
        for (let i = 0; i < CELLS.length; i++) { const [u, w, r] = CELLS[i]; k.dot(zx + u * (rad - 9), zy + w * (rad - 9), 7, r < v.oxy ? RED(0.95) : DARK(0.95)); }
        k.g.save(); k.g.beginPath(); k.g.rect(468, 90, 420, 176); k.g.clip();
        for (let i = 0; i < 3; i++) { const rr = rad + 8 + ((q + i / 3) % 1) * 130; k.line(circle(zx, zy, rr), "rgba(75, 70, 200, " + (L * (1 - (rr - rad) / 150)).toFixed(3) + ")", 3); }
        k.g.restore();
        k.text("oxygen " + Math.round(100 * v.oxy) + "%", 878, 236, { align: "right", size: 17, bold: true });
        k.text("loudness " + Math.round(100 * L), 878, 260, { align: "right", size: 17, bold: true });
      } else {
        const r = seeded(4); for (let i = 0; i < 60; i++) k.dot(482 + r() * 392, 100 + r() * 130, 2 + 4 * r(), "rgba(170, 110, 90, 0.35)");
        k.text("hardly a sound", 878, 260, { align: "right", size: 17, bold: true });
      }
      k.line([[466, 56], [890, 56], [890, 270], [466, 270], [466, 56]], k.ink, 2);
      k.text(WHAT[s.p] + ", enlarged", zx, 38, { align: "center", bold: true, size: 20 });
      /* ---- the screen: all the arcs added ---- */
      const pic = picture(s.n, s.c), x0 = 578, y0 = 300;
      k.box(x0, y0, 200, 200, k.paper);
      pic.cells.forEach((z, i) => { const a = Math.pow(Math.min(1, z / pic.top), 1.7); if (a > 0.03) k.box(x0 + Math.floor(i / 50) * 4, y0 + (i % 50) * 4, 4.3, 4.3, k.violet, a); });
      k.line([[x0, y0], [x0 + 200, y0], [x0 + 200, y0 + 200], [x0, y0 + 200], [x0, y0]], k.ink, 2);
      k.text("the screen: all the arcs added", 678, 292, { align: "center", bold: true, size: 18 });
      k.text("5 cm across", 678, 516, { align: "center", c: k.soft, size: 15 });
    } });

  /* ---- fig2: two colours on one vessel ---- */
  Lab("fig2", { h: 440, label: "The loudness of a vessel in two colours of light, and their ratio against the oxygen in its blood",
    say: (s) => "Blood with " + s.o + " percent of its oxygen sounds " + ratio(s.o / 100).toFixed(2) + " times as loud at 750 nanometres as at 850.",
    find: [["Set the blood of an artery: about 97%.", (s) => s.o >= 96 && s.o <= 98], ["Set the blood of a vein: 70 to 75%.", (s) => s.o >= 70 && s.o <= 75]],
    controls: [{ name: "o", label: "Oxygen in the blood", min: 0, max: 100, step: 1, value: 40, show: (v) => v + "%" }],
    draw(k, s) {
      const oxy = s.o / 100, L = [loud(oxy, 0), loud(oxy, 1)];
      k.dot(200, 74, 40, RED(0.25));
      for (let i = 0; i < 40; i++) { const [u, w, r] = CELLS[i]; k.dot(200 + u * 32, 74 + w * 32, 6, r < oxy ? RED(0.95) : DARK(0.95)); }
      k.text("with oxygen: bright. without: dark", 200, 140, { align: "center", c: k.soft, size: 16 });
      [0, 1].forEach((c) => { const x = 100 + c * 140, h = 210 * L[c]; k.box(x, 380 - h, 60, h, k.violet, 0.85); k.text(Math.round(100 * L[c]), x + 30, 372 - h, { align: "center", bold: true, size: 18 }); k.text(NM[c] + " nm", x + 30, 404, { align: "center", size: 18 }); });
      k.line([[70, 380], [330, 380]], k.ink, 2);
      k.text("loudness of the sound", 200, 430, { align: "center", c: k.soft, size: 17 });
      const p = k.plot({ x: 450, y: 70, w: 400, h: 270, xr: [0, 100], yr: [0, 2.2], xt: [0, 25, 50, 75, 100], yt: [0, 1, 2], xl: "oxygen (%)", yl: "loudness at 750 ÷ loudness at 850" });
      p.curve((x) => ratio(x / 100), k.violet, 3.5);
      k.line([[p.X(0), p.Y(ratio(oxy))], [p.X(s.o), p.Y(ratio(oxy))], [p.X(s.o), p.Y(0)]], k.soft, 1.5, [5, 5]);
      k.dot(p.X(s.o), p.Y(ratio(oxy)), 8, k.red);
      k.text("ratio " + ratio(oxy).toFixed(2), 650, 424, { align: "center", bold: true, size: 24 });
    } });
})();
