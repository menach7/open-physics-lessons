(function () {
  "use strict";
  const PI = Math.PI;
  /* loss of very clean silica glass in dB for each km: scattering and the shaking of its atoms; l in micrometres */
  const scat = (l) => 0.8 / (l * l * l * l), shake = (l) => 7.81e11 * Math.exp(-48.48 / l), loss = (l) => scat(l) + shake(l);
  const leftAfter = (l, L) => Math.pow(10, -loss(l) * L / 10);
  const tint = (nm) => (nm <= 700 ? Lab.colour(nm) : "#c4586a");
  const pct = (v) => (v >= 0.095 ? Math.round(100 * v) + "%" : v >= 0.0095 ? (100 * v).toFixed(1) + "%" : v >= 0.00095 ? (100 * v).toFixed(2) + "%" : v > 1e-7 ? (100 * v).toPrecision(1) + "%" : "almost 0%");
  const km = (v) => (v < 10 ? v.toFixed(1) : Math.round(v)) + " km";
  const length = (s) => { const v = Math.pow(10, -1 + +s.z / 100); return v < 10 ? Math.round(v * 10) / 10 : Math.round(v); };      // 0.1 to 200 km
  const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };

  Lab("fig1", { h: 486, foot: true, animate: true, label: "A lamp, a drum of fibre and a meter; inside the glass, light thrown aside by unevenness and taken up by shaking atoms; and the share left along the fibre",
    say: (s) => { const l = +s.c / 1000, L = length(s); return s.c + " nanometres: after " + km(L) + " of fibre " + pct(leftAfter(l, L)) + " of the light is left."; },
    find: [["Find the colour that goes furthest.", (s) => Math.abs(+s.c - 1540) <= 30],
      ["With 100 km of fibre, find a colour that leaves about 1% of the light.", (s) => Math.abs(length(s) - 100) <= 2 && Math.abs(leftAfter(+s.c / 1000, length(s)) - 0.01) <= 0.0025]],
    controls: [{ name: "c", label: "Colour", min: 450, max: 1700, step: 10, value: 850, show: (v) => v + " nm" },
      { name: "z", label: "Length", min: 0, max: 330, step: 1, value: 200, show: (v, s) => km(length(s)) }],
    draw(k, s, t) {
      const nm = +s.c, l = nm / 1000, L = length(s), c = tint(nm), got = leftAfter(l, L), y = 86;
      /* ---- the set-up ---- */
      k.line([[30, y - 24], [120, y - 24], [120, y + 24], [30, y + 24], [30, y - 24]], k.ink, 2); k.dot(75, y, 13, c);
      k.text("lamp: 1 mW", 75, y + 46, { align: "center", c: k.soft, size: 16 });
      k.line([[120, y], [250, y]], c, 5); for (const d of [0, 14, 28]) k.ring(300 + d, y, 40, k.soft, 4); k.line([[378, y], [640, y]], k.soft, 5);
      k.g.globalAlpha = Math.max(0.06, Math.min(1, 1 + Math.log10(got + 1e-12) / 4)); k.line([[378, y], [640, y]], c, 5); k.g.globalAlpha = 1;
      k.text(km(L) + " of fibre on a drum", 314, y - 52, { align: "center", c: k.soft, size: 16 });
      k.line([[640, y - 30], [860, y - 30], [860, y + 30], [640, y + 30], [640, y - 30]], k.ink, 2);
      k.text("meter: " + pct(got), 750, y + 7, { align: "center", bold: true, size: 19 });
      /* ---- inside the glass ---- */
      const cx = 205, cy = 318, R = 130;
      k.ring(445, y, 11, k.ink, 1.5); k.line([[436, y + 7], [cx - 60, cy - R + 14]], k.soft, 1.5); k.line([[454, y + 7], [cx + R - 6, cy - 34]], k.soft, 1.5);
      k.g.save(); k.g.beginPath(); k.g.arc(cx, cy, R, 0, 7); k.g.clip();
      k.box(cx - R, cy - R, 2 * R, 2 * R, k.wash);
      const amp = 7 * Math.sqrt(Math.min(1, shake(l) / 0.5));
      const atoms = [];
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) {
        const n = (j + 5) * 11 + i + 5, x = cx + 30 * i + 17 * (rnd(n) - 0.5) + amp * Math.sin(5 * t + 6 * rnd(n + 200)) * (n % 2 ? 1 : -1), yy = cy + 30 * j + 17 * (rnd(n + 100) - 0.5);
        atoms.push([x, yy, n % 3 === 0]);
      }
      atoms.forEach(([x, yy], i) => { if (i % 11 < 10) k.line([[x, yy], [atoms[i + 1][0], atoms[i + 1][1]]], k.line_, 2); });
      for (const [x, yy, si] of atoms) k.dot(x, yy, si ? 5 : 3.5, si ? k.soft : k.line_);
      k.g.globalAlpha = 0.85; k.line(Array.from({ length: 141 }, (_, i) => { const x = cx - R + 2 * i; return [x, cy + 13 * Math.sin(2 * PI * (x - cx) / (l * 46) - 5 * t)]; }), c, 3.5); k.g.globalAlpha = 1;
      /* thrown aside: more arrows the stronger the scattering (one at 0.2 dB/km or less) */
      const many = Math.max(1, Math.min(16, Math.round(16 * Math.sqrt(scat(l) / 13))));
      for (let i = 0; i < many; i++) { const x = cx - 100 + 200 * ((i * 0.618) % 1), up = i % 2 ? -1 : 1, a = 0.5 + 2.1 * rnd(i + 7), go = ((t * 0.7 + rnd(i + 30)) % 1), r = 20 + 70 * go;
        k.arrow(x + 14 * Math.cos(a), cy + up * 14 * Math.sin(a), x + r * Math.cos(a), cy + up * r * Math.sin(a), c, 2); }
      k.g.restore();
      k.ring(cx, cy, R, k.ink, 2);
      k.text("inside the glass", cx, cy + R + 22, { align: "center", c: k.soft, size: 16 });
      /* ---- the share left along the fibre ---- */
      const P = k.plot({ x: 440, y: 222, w: 420, h: 196, xr: [0, 200], yr: [0, 1.04], xt: [0, 50, 100, 150, 200], yt: [0, 0.5, 1], xl: "distance along the fibre (km)", yl: "share of the light left" });
      k.line(Array.from({ length: 401 }, (_, i) => [P.X(i / 2), P.Y(leftAfter(l, i / 2))]), c, 3.5);
      k.dot(P.X(L), P.Y(got), 7, k.ink);
      k.foot(pct(got) + " left", "thrown aside " + (scat(l) < 1 ? scat(l).toFixed(2) : scat(l).toFixed(1)) + " dB/km", "atoms shaking " + (shake(l) < 0.005 ? "0" : shake(l).toFixed(2)) + " dB/km");
    } });

  Lab("fig2", { h: 370, foot: true, label: "Loss in dB per kilometre against colour: the scattering part, the shaking part and their sum, with a lowest point near 1540 nanometres",
    say: (s) => "At " + s.c + " nanometres the glass loses " + loss(+s.c / 1000).toFixed(2) + " decibels in each kilometre.",
    find: [["Find the colour at the bottom of the curve.", (s) => Math.abs(+s.c - 1540) <= 30]],
    controls: [{ name: "c", label: "Colour", min: 500, max: 1700, step: 10, value: 1000, show: (v) => v + " nm" }],
    draw(k, s) {
      const nm = +s.c, lg = (v) => Math.log10(v), { gold: GOLD, cyan: CYAN, red: RED } = k;
      const P = k.plot({ x: 90, y: 40, w: 770, h: 262, xr: [500, 1700], yr: [-1.3, 1.2], xt: [600, 850, 1100, 1310, 1550], yt: [], xl: "wavelength (nm)", yl: "loss (dB in each km; each line is ten times the one below)" });
      for (const [v, name] of [[0.1, "0.1"], [1, "1"], [10, "10"]]) { k.line([[P.X(500), P.Y(lg(v))], [P.X(1700), P.Y(lg(v))]], k.line_, 1); k.text(name, P.X(500) - 10, P.Y(lg(v)) + 5, { align: "right", c: k.soft, size: 15 }); }
      for (let x = 500; x < 700; x += 4) k.box(P.X(x), P.Y(-1.3) - 10, P.X(x + 4) - P.X(x) + 0.5, 10, Lab.colour(x + 2), 0.8);
      k.text("visible", P.X(600), P.Y(-1.3) - 16, { align: "center", c: k.soft, size: 15 });
      const curve = (f, c, w, dash) => { const pts = []; for (let x = 500; x <= 1700; x += 5) { const v = f(x / 1000); if (v >= 0.05) pts.push([P.X(x), P.Y(lg(v))]); } k.line(pts, c, w, dash); };
      curve(loss, k.ink, 3.5); curve(scat, CYAN, 2.5, [8, 5]); curve(shake, RED, 2.5, [8, 5]);
      k.text("thrown aside", P.X(760), P.Y(lg(scat(0.76))) - 12, { c: CYAN, size: 16, bold: true });
      k.text("atoms shaking", P.X(1700), P.Y(lg(1.1)), { align: "right", c: RED, size: 16, bold: true });
      k.text("both together", P.X(1000), P.Y(lg(loss(1))) - 14, { size: 16, bold: true });
      k.line([[P.X(nm), P.Y(-1.3) - (Math.abs(nm - 600) < 60 ? 32 : 0)], [P.X(nm), P.Y(lg(loss(nm / 1000)))]], k.soft, 1.5); k.dot(P.X(nm), P.Y(lg(loss(nm / 1000))), 7, GOLD);      // the line stops short of the word "visible"
      k.foot("loss " + loss(nm / 1000).toFixed(2) + " dB in each km", "half is left after " + km(10 * Math.log10(2) / loss(nm / 1000)), "");
    } });
})();
