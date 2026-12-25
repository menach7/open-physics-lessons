(function () {
  "use strict";
  /* barium borate: Eimerl et al. 1987; lithium niobate, extraordinary: Zelmon et al. 1997; wavelengths in micrometres */
  const sq = Math.sqrt, rad = Math.PI / 180;
  const nO = (l) => sq(2.7405 + 0.0184 / (l * l - 0.0179) - 0.0155 * l * l), nE = (l) => sq(2.3730 + 0.0128 / (l * l - 0.0156) - 0.0044 * l * l);
  const LN = (l) => sq(1 + 2.9804 * l * l / (l * l - 0.02047) + 0.5981 * l * l / (l * l - 0.0666) + 8.9543 * l * l / (l * l - 416.08));
  const N1 = nO(1.064), NO2 = nO(0.532), NE2 = nE(0.532), green = (a) => 1 / sq((Math.cos(a * rad) / NO2) ** 2 + (Math.sin(a * rad) / NE2) ** 2);
  const PEAK = Math.asin(sq((1 / N1 ** 2 - 1 / NO2 ** 2) / (1 / NE2 ** 2 - 1 / NO2 ** 2))) / rad;
  /* how much the index of the green differs from that of the infrared */
  const dn = (s) => (s.m ? LN(0.532) - LN(1.064) : green(+s.a) - N1);
  const DZ = 0.25, ZMAX = 100;
  /* add the arrows of all the slices: each points a little further round; a turned-over stripe points backwards */
  const chain = (s) => { const d = dn(s), pts = [[0, 0]], stripe = s.m ? +s.w : 0; let x = 0, y = 0;
    for (let z = DZ / 2; z < ZMAX; z += DZ) { const f = 4 * Math.PI * d * z / 1.064, q = stripe > 0.05 && Math.floor(z / stripe) % 2 ? -1 : 1;
      x += q * Math.cos(f) * DZ; y += q * Math.sin(f) * DZ; pts.push([x, y]); }
    return pts; };
  const power = (p) => p[0] * p[0] + p[1] * p[1];
  const at = (s) => { const c = chain(s), i = Math.round(+s.z / DZ), top = c.reduce((v, p) => Math.max(v, power(p)), 0);
    return { c, i, top, now: power(c[i]), of: +s.z > 0 ? power(c[i]) / (+s.z) ** 2 : 1 }; };
  const GREEN = "rgb(50, 190, 80)", IR = "rgb(150, 60, 90)";

  Lab("fig1", { h: 560, label: "An infrared laser, a crystal on a turning table, a screen and a meter; inside the crystal the arrows from each slice added up, and the green against depth",
    say: (s) => { const r = at(s); return (s.m ? "Lithium niobate, stripes " + (+s.w).toFixed(2) + " micrometres" : "Barium borate tilted " + (+s.a).toFixed(1) + " degrees") + ", depth " + s.z + " micrometres: " + Math.round(100 * r.of) + " percent of the green that waves in step would give."; },
    find: [["Without any tilt or stripes, find a depth where all the green has gone again.", (s) => +s.z > 5 && (s.m ? +s.w < 0.05 : +s.a < 0.05) && at(s).now < 0.03 * at(s).top],
      ["Make the green grow all the way to 80 µm or deeper.", (s) => +s.z >= 80 && at(s).of > 0.3]],
    controls: [{ name: "m", label: "Crystal", options: ["Barium borate, tilted", "Lithium niobate, striped"], value: 0 },
      { name: "a", label: "Tilt", min: 0, max: 30, step: 0.1, value: 0, when: (s) => s.m === 0, show: (v) => (+v).toFixed(1) + "°" },
      { name: "w", label: "Width of each stripe", min: 0, max: 8, step: 0.01, value: 0, when: (s) => s.m === 1, show: (v) => (+v < 0.05 ? "no stripes" : (+v).toFixed(2) + " µm") },
      { name: "z", label: "Depth of crystal", min: 0, max: ZMAX, step: 1, value: 10, show: (v) => v + " µm" }],
    draw(k, s) {
      const r = at(s), Y = 100, bright = Math.min(1, Math.pow(r.now / (ZMAX * ZMAX), 0.25));      // faint green still shows
      /* ---- the set-up ---- */
      k.box(20, Y - 24, 66, 48, k.ink, 0.85); k.text("infrared laser", 53, Y + 50, { align: "center", c: k.soft, size: 16 });
      k.line([[86, Y], [262, Y]], IR, 6, [10, 6]);
      k.ring(320, Y, 62, k.line_, 3);
      const g = k.g, tilt = s.m ? 0 : +s.a * rad, W = 26 + 0.6 * +s.z, H = 70;
      const corner = (u, v) => [320 + u * Math.cos(tilt) - v * Math.sin(tilt), Y + u * Math.sin(tilt) + v * Math.cos(tilt)];
      const quad = (u0, u1, col, a) => { g.fillStyle = col; const c = [corner(u0, -H / 2), corner(u1, -H / 2), corner(u1, H / 2), corner(u0, H / 2)]; g.beginPath(); c.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); return c; };
      const outline = quad(-W / 2, W / 2, k.see(k.glass, 0.25)); if (s.m && +s.w > 0.05) for (let z = +s.w; z < +s.z; z += 2 * +s.w) quad(-W / 2 + W * z / Math.max(1, +s.z), -W / 2 + W * Math.min(+s.z, z + +s.w) / Math.max(1, +s.z), k.see(k.glass, 0.55));
      k.line(outline.concat([outline[0]]), k.cyan, 2);
      if (!s.m) { k.line([corner(-W / 2 - 24, 0), corner(W / 2 + 24, 0)], k.ink, 1.5, [4, 4]); const e = corner(-W / 2 - 28, -10); k.text("axis", e[0], e[1], { align: "right", size: 15 }); }      // the crystal's own axis; the tilt is its angle to the beam
      k.text("crystal on a turning table", 320, Y + 90, { align: "center", c: k.soft, size: 16 });
      k.line([[378, Y], [610, Y]], IR, 6, [10, 6]); if (bright > 0.005) k.line([[378, Y - 9], [610, Y - 9]], GREEN, 2 + 7 * bright);
      k.box(610, Y - 56, 34, 112, "#12131a"); k.dot(627, Y - 9, 13, "rgba(60, 220, 100, " + bright + ")"); k.text("screen", 627, Y - 66, { align: "center", c: k.soft, size: 16 });
      k.line([[710, Y - 46], [860, Y - 46], [860, Y + 42], [710, Y + 42], [710, Y - 46]], k.ink, 2);
      const na = Math.PI * (0.9 - 0.8 * bright); k.line([[785, Y + 32], [785 + 62 * Math.cos(-na), Y + 32 + 62 * Math.sin(-na)]], GREEN, 4);
      k.text("meter: green", 785, Y + 76, { align: "center", c: k.soft, size: 16 });
      Lab.parts.frame(k, [306, Y - 14, 334, Y + 14], [20, 236], [880, 236]);
      /* ---- the arrows ---- */
      k.box(20, 236, 860, 318, k.paper); k.line([[20, 236], [880, 236], [880, 554], [20, 554], [20, 236]], k.ink, 2);
      const span = r.c.reduce((v, p) => Math.max(v, Math.abs(p[0]), Math.abs(p[1])), 1);
      const xs = r.c.map((p) => p[0]), ys = r.c.map((p) => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
      const q = 200 / Math.max(2 * Math.max(Math.max(...xs) - mx, Math.max(...ys) - my), 4), P = (p) => [190 + (p[0] - mx) * q, 408 - (p[1] - my) * q];
      k.line(r.c.map(P), k.line_, 2);
      if (r.i > 0) { k.line(r.c.slice(0, r.i + 1).map(P), GREEN, 1.5);
        const turn = s.m && +s.w > 0.05 ? r.i : Math.min(r.i, Math.round(1.064 / (2 * Math.abs(dn(s))) / DZ));      // past one full turn the arrows would only go round again
        for (let j = 0; j < 8; j++) { const u = P(r.c[Math.floor(turn * j / 8)]), v = P(r.c[Math.floor(turn * (j + 1) / 8)]); if (Math.hypot(v[0] - u[0], v[1] - u[1]) > 6) k.arrow(u[0], u[1], v[0], v[1], GREEN, 3); }      // the slices, eight groups head to tail
        const a = P([0, 0]), b = P(r.c[r.i]); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 8) k.arrow(a[0], a[1], b[0], b[1], k.ink, 3); }
      k.dot(P([0, 0])[0], P([0, 0])[1], 6, k.soft);
      k.text("each slice adds a small arrow", 200, 266, { align: "center", bold: true, size: 19 });
      k.text("black: all of them together", 200, 540, { align: "center", c: k.soft, size: 16 });
      /* ---- green against depth ---- */
      const top = Math.max(r.top, 1e-9);
      const pl = k.plot({ x: 470, y: 282, w: 390, h: 180, xr: [0, ZMAX], yr: [0, 1.05], xt: [0, 25, 50, 75, 100], yt: [], xl: "depth (µm)", yl: "green" });
      k.line(r.c.map((p, i) => [pl.X(i * DZ), pl.Y(power(p) / top)]), GREEN, 3);
      k.dot(pl.X(+s.z), pl.Y(r.now / top), 7, k.ink);
      k.text(+s.z > 0 ? Math.round(100 * r.of) + "% of what waves in step would give" : "no crystal yet", 660, 546, { align: "center", bold: true, size: 17 });
    } });

  /* ---- fig2: finding the tilt for a 5 mm crystal ---- */
  const L = 5000, angle = (s) => +s.c + +s.f;
  const out = (a) => { const x = 2 * Math.PI * (green(a) - N1) / 1.064 * L; return Math.abs(x) < 1e-6 ? 1 : (Math.sin(x) / x) ** 2; };
  Lab("fig2", { split: 451, h: 420, label: "The index of the infrared and of the green against the tilt, and the green from a 5 millimetre crystal near the crossing",
    say: (s) => "Tilt " + angle(s).toFixed(3) + " degrees: " + Math.round(100 * out(angle(s))) + " percent of the most green.",
    find: [["Hit the peak: more than 95% of the most green.", (s) => out(angle(s)) > 0.95],
      ["Just off the peak, find a tilt where the green is gone again.", (s) => Math.abs(angle(s) - PEAK) < 0.2 && Math.abs(angle(s) - PEAK) > 0.04 && out(angle(s)) < 0.01]],
    controls: [{ name: "c", label: "Tilt", min: 18, max: 28, step: 0.1, value: 20, show: (v) => (+v).toFixed(1) + "°" },
      { name: "f", label: "Fine screw", min: -0.15, max: 0.15, step: 0.002, value: 0, show: (v) => (+v >= 0 ? "+" : "−") + Math.abs(+v).toFixed(3) + "°" }],
    draw(k, s) {
      const a = angle(s);
      const n = k.plot({ x: 80, y: 50, w: 330, h: 260, xr: [0, 40], yr: [1.6, 1.68], xt: [0, 10, 20, 30, 40], yt: [1.6, 1.62, 1.64, 1.66, 1.68], xl: "tilt (degrees)", yl: "index" });
      k.line([[n.X(0), n.Y(N1)], [n.X(40), n.Y(N1)]], IR, 3); n.curve(green, GREEN, 3, null, 100);
      k.line([[n.X(a), n.Y(1.6)], [n.X(a), n.Y(1.68)]], k.ink, 1.5); k.dot(n.X(a), n.Y(green(a)), 6, GREEN);
      k.text("red: infrared    green: green", 245, 390, { align: "center", c: k.soft, size: 17 });
      const g = k.plot({ x: 510, y: 50, w: 360, h: 260, xr: [PEAK - 0.25, PEAK + 0.25], yr: [0, 1], xt: [22.7, 22.9, 23.1], yt: [0, 0.5, 1], xl: "tilt (degrees)", yl: "green from 5 mm of crystal" });
      g.curve(out, GREEN, 3, null, 600);
      if (Math.abs(a - PEAK) <= 0.25) { k.line([[g.X(a), g.Y(0)], [g.X(a), g.Y(1)]], k.ink, 1.5); k.dot(g.X(a), g.Y(out(a)), 7, k.ink); }
      else k.text(a < PEAK ? "← tilt is below this window" : "tilt is above this window →", 690, 414, { align: "center", size: 17, c: k.soft });
      k.text(Math.round(100 * out(a)) + "% of the most", 690, 390, { align: "center", bold: true, size: 24 });
    } });
})();
