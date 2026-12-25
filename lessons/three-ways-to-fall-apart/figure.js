(function () {
  "use strict";
  const red = (k) => (parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230");
  const CM = 45, X0 = 80, Y0 = 190, MAG = 2, SHEET = 4, END = 10;      // pixels to a centimetre; lengths in cm from the source
  /* radius at 0.1 T in cm (0: no bending), which way (+1 up), speed as a share of light's */
  const RAYS = [
    { name: "alpha", r: 322, up: 1, v: 0.052, size: 6.5, gap: 46, before: ["americium-241: 95 p, 146 n", 95, 146], after: ["neptunium-237: 93 p, 144 n", 93, 144], out: "+ an alpha particle" },
    { name: "beta", r: 4.74, up: -1, v: 0.94, size: 4, gap: 90, before: ["bismuth-210: 83 p, 127 n", 83, 127], after: ["polonium-210: 84 p, 126 n", 84, 126], out: "+ electron, neutrino" },
    { name: "gamma", r: 0, up: 0, v: 1, size: 3.5, gap: 90, before: ["barium-137m: 56 p, 81 n", 56, 81], after: ["barium-137: 56 p, 81 n", 56, 81], out: "+ a gamma ray" }];
  const THICK = [0, 0.02, 0.3, 5];      // cm
  /* share of a ray that gets through a sheet: [alpha, beta, gamma] for none, paper, aluminium, lead */
  const PASS = [[1, 1, 1], [0, 1, 1], [0, 0, 0.94], [0, 0, 0.002]];

  /* where the ray goes, in cm: x forward, y up */
  function path(s) {
    const R = RAYS[s.ray], B = +s.B, rad = R.r && B > 0 ? R.r * 0.1 / B : 0, pts = [[0, 0]];
    let th = 0, back = false;
    if (!rad) pts.push([MAG, 0]);
    else {
      back = rad <= MAG;
      th = back ? Math.PI : Math.asin(MAG / rad);
      for (let i = 1; i <= 40; i++) { const a = th * i / 40; pts.push([rad * Math.sin(a), R.up * rad * (1 - Math.cos(a))]); }
    }
    let end = null;
    if (!back) {
      const y1 = pts[pts.length - 1][1], at = (x) => y1 + R.up * (x - MAG) * Math.tan(th);
      let x = END; const top = (Y0 - 34) / CM, bottom = -(392 - Y0) / CM;
      if (rad && at(END) < bottom) x = MAG + (bottom - y1) / (R.up * Math.tan(th));
      if (rad && at(END) > top) x = MAG + (top - y1) / (R.up * Math.tan(th));
      pts.push([x, at(x)]); end = { x, y: at(x), whole: x === END };
    }
    return { pts, rad, back, end };
  }
  const share = (s) => { const p = path(s); return p.back || !p.end.whole ? 0 : PASS[s.sheet][s.ray]; };
  const count = (s) => { const q = share(s); return !q ? "silent" : q === 1 ? "counts them" : q > 0.5 ? "counts " + Math.round(q * 100) + " in 100" : "about 2 in 1000"; };
  const mm = (v) => (Math.abs(v) < 0.995 ? Math.abs(v * 10).toFixed(1) : Math.round(Math.abs(v * 10))) + " mm";
  const moved = (s) => { const p = path(s); return p.back ? "turns back" : !p.end.whole ? "misses the counter" : !p.rad ? "goes straight" : "moved " + mm(p.end.y) + (p.end.y > 0 ? " up" : " down"); };

  Lab("fig1", { h: 420, foot: true, animate: true,
    label: "A radioactive source in lead, a magnet, a place for a sheet and a counter; enlarged, one nucleus before and after it throws out the ray",
    say: (s) => RAYS[s.ray].name + " rays: " + moved(s) + ", and the counter " + (share(s) ? count(s) : "is silent") + ".",
    find: [["Find a sheet that stops beta but not gamma. Try both rays.", (s) => s.tried && s.tried["1:2"] && s.tried["2:2"]],
      ["Tell the three apart by the magnet alone: send each through it.", (s) => s.mag && Object.keys(s.mag).length === 3]],
    controls: [{ name: "ray", label: "Ray", options: ["alpha", "beta", "gamma"], value: 0 },
      { name: "sheet", label: "Sheet", options: ["none", "paper", "3 mm aluminium", "5 cm lead"], value: 0 },
      { name: "B", label: "Magnet", min: 0, max: 1, step: 0.05, value: 0, show: (v) => (+v).toFixed(2) + " T" }],
    change(s, name) {
      s.tried = s.tried || {}; s.mag = s.mag || {};
      if (name) { s.tried[s.ray + ":" + s.sheet] = 1; if (+s.B >= 0.1 && +s.sheet === 0) s.mag[s.ray] = 1; }
    },
    draw(k, s, t) {
      const R = RAYS[s.ray], p = path(s), X = (x) => X0 + CM * x, Y = (y) => Y0 - CM * y, T = THICK[s.sheet], q = PASS[s.sheet][s.ray];
      /* the field */
      const on = +s.B > 0;
      k.box(X(0), 34, CM * MAG, 358, k.wash);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) {
        const x = X(0) + 16 + 29 * i, y = 56 + 52 * j, c = on ? k.ink : k.line_;
        k.ring(x, y, 6, c, 1.2); k.line([[x - 4, y - 4], [x + 4, y + 4]], c, 1.2); k.line([[x - 4, y + 4], [x + 4, y - 4]], c, 1.2);
      }
      k.text("magnet: field into the page", X(0), 24, { c: k.soft, size: 16 });
      /* the source in its lead */
      k.box(10, 148, 70, 84, k.line_); k.line([[10, 148], [80, 148], [80, 232], [10, 232], [10, 148]], k.ink, 1.5);
      k.box(46, 182, 35, 16, k.paper); k.dot(54, 190, 6, red(k));
      k.text("source,", 10, 254, { size: 16 }); k.text("in lead", 10, 273, { size: 16 });
      /* the sheet */
      if (s.sheet > 0) {
        const w = Math.max(3, CM * T), x = X(SHEET);
        k.box(x, 66, w, 326, s.sheet === 1 ? k.paper : k.line_); k.line([[x, 66], [x + w, 66], [x + w, 392], [x, 392], [x, 66]], k.ink, 1.3);
        k.text(["", "paper", "3 mm aluminium", "5 cm of lead"][s.sheet], x, 56, { size: 16 });
      }
      /* the counter */
      k.box(X(END), 34, 24, 358, k.wash); k.line([[X(END), 34], [X(END) + 24, 34], [X(END) + 24, 392], [X(END), 392], [X(END), 34]], k.ink, 1.5);
      k.text("counter", X(END) + 24, 24, { size: 16, align: "right" });
      if (+s.B > 0) k.line([[X(0), Y0], [X(END), Y0]], k.line_, 1.2, [4, 5]);
      /* the ray's way: cut at the sheet if it stops there */
      const way = [], after = [];
      for (let i = 0; i < p.pts.length; i++) {
        const [x, y] = p.pts[i], prev = p.pts[i - 1];
        const cut = prev && s.sheet > 0 && !p.back && prev[0] <= SHEET && x > SHEET;
        if (cut) {
          const f = (SHEET - prev[0]) / (x - prev[0]), at = [X(SHEET), Y(prev[1] + f * (y - prev[1]))];
          way.push(at); after.push(at);
        }
        (after.length ? after : way).push([X(x), Y(y)]);
      }
      const stream = (pts, weak) => {
        const L = []; let n = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); n += d; }
        k.line(pts, weak ? k.line_ : k.soft, weak ? 1 : 1.5, weak ? [3, 6] : undefined);
        if (weak || n < 1) return;
        for (let d = (t * 500 * R.v) % R.gap; d < n; d += R.gap) {
          let i = 0, e = d; while (i < L.length - 1 && e > L[i]) e -= L[i++];
          const f = e / (L[i] || 1), a = pts[i], b = pts[i + 1], x = a[0] + f * (b[0] - a[0]), y = a[1] + f * (b[1] - a[1]);
          if (s.ray == 2) { const wave = []; for (let u = -14; u <= 14; u += 2) wave.push([x + u, y + 5 * Math.sin(u * Math.PI / 7)]); k.line(wave, red(k), 2.5); }
          else k.dot(x, y, R.size, red(k));
        }
      };
      stream(way, false);
      if (after.length > 1 && q > 0) stream(after, q < 0.5);
      if (share(s) > 0.5) k.dot(X(END), Y(p.end.y), 7, k.gold);
      /* one nucleus, before and after */
      const C = [737, 212];
      k.ring(C[0], C[1], 158, k.soft, 1.5);
      k.text("one nucleus of the source", C[0], 24, { size: 17, bold: true, align: "center" });
      k.text("before, and after", C[0], 46, { size: 17, align: "center" });
      Lab.parts.nucleus(k, C[0], 122, R.before[1], R.before[2], 4);
      k.text(R.before[0], C[0], 176, { size: 16, align: "center" });
      k.arrow(C[0], 186, C[0], 212, k.ink, 2);
      Lab.parts.nucleus(k, C[0] - 26, 252, R.after[1], R.after[2], 4);
      if (s.ray == 0) Lab.parts.nucleus(k, C[0] + 68, 244, 2, 2, 5.5);
      else if (s.ray == 1) { k.dot(C[0] + 56, 238, 6, red(k)); k.ring(C[0] + 74, 268, 4.5, k.soft, 1.5); }
      else { const wave = []; for (let u = 0; u <= 56; u += 2) wave.push([C[0] + 34 + u, 248 + 7 * Math.sin(u * Math.PI / 9)]); k.line(wave, red(k), 2.5); k.arrow(C[0] + 88, 248, C[0] + 106, 248, red(k), 2.5); }
      k.text(R.after[0], C[0], 296, { size: 16, align: "center" });
      k.text(R.out, C[0], 320, { size: 16, align: "center" });
      k.text("enlarged about a million", C[0], 388, { c: k.soft, size: 16, align: "center" });
      k.text("million times", C[0], 408, { c: k.soft, size: 16, align: "center" });
      k.foot(!p.rad ? (s.ray == 2 && +s.B > 0 ? "no charge: no bending" : "magnet off") : "curve radius: " + (p.rad < 100 ? (p.rad < 10 ? p.rad.toFixed(1) : Math.round(p.rad)) + " cm" : (p.rad / 100).toFixed(1) + " m"),
        "at the counter: " + moved(s), "counter: " + count(s));
    } });

  /* ---- fig2: what gets through of gamma ---- */
  const MAT = [["lead", 0.55], ["water", 8.1]];      // half-thickness in cm at 0.662 MeV
  const through = (s) => 2 ** (-s.x / MAT[s.mat][1]);
  const pc = (v) => (v >= 0.1 ? (100 * v).toFixed(1) : v >= 0.001 ? (100 * v).toFixed(2) : "under 0.1") + " of 100";
  Lab("fig2", { h: 420, foot: true, label: "Gamma rays through a slab of lead or water, a graph of the share that gets through against thickness, and a hundred dots",
    say: (s) => "Behind " + (+s.x).toFixed(2) + " cm of " + MAT[s.mat][0] + ", " + pc(through(s)) + " gamma rays get through untouched.",
    find: [["Let just one eighth through the lead.", (s) => s.mat == 0 && Math.abs(through(s) - 0.125) < 0.004],
      ["Now let one eighth through water.", (s) => s.mat == 1 && Math.abs(through(s) - 0.125) < 0.004]],
    controls: [{ name: "mat", label: "Behind", options: ["lead", "water"], value: 0 },
      { name: "x", label: "Thickness", min: 0, max: 30, step: 0.05, value: 0.55, show: (v) => (+v).toFixed(2) + " cm" }],
    draw(k, s) {
      const q = through(s), w = 20 * s.x;
      k.text("the slab, to scale", 70, 28, { bold: true });
      for (const y of [56, 76, 96]) { k.arrow(16, y, 66, y, red(k), 2); }
      if (w > 0) { k.box(70, 42, w, 68, s.mat ? k.wash : k.line_); k.line([[70, 42], [70 + w, 42], [70 + w, 110], [70, 110], [70, 42]], k.ink, 1.3); }
      [56, 76, 96].forEach((y, i) => { if (q > (i + 0.5) / 3) k.arrow(74 + w, y, 124 + w, y, red(k), 2); else if (q > 0.02 && i === 1) k.arrow(74 + w, y, 104 + w, y, red(k), 1.2); });
      k.text("gamma in", 16, 132, { c: k.soft, size: 16 });
      const P = k.plot({ x: 80, y: 178, w: 500, h: 176, xr: [0, 30], yr: [0, 1], xl: "thickness, cm", yl: "share that gets through", xt: [0, 5, 10, 15, 20, 25, 30], yt: [0.125, 0.25, 0.5, 1] });
      for (let m = 0; m < 2; m++) P.curve((x) => 2 ** (-x / MAT[m][1]), m === +s.mat ? red(k) : k.line_, m === +s.mat ? 3 : 2);
      k.text("lead", P.X(1.6), P.Y(0.62), { size: 16 }); k.text("water", P.X(9), P.Y(0.52), { size: 16 });
      k.dot(P.X(s.x), P.Y(q), 7, red(k));
      k.text("of 100 gamma rays", 760, 132, { size: 17, align: "center" });
      for (let i = 0; i < 100; i++) {
        const x = 670 + 20 * (i % 10), y = 156 + 20 * Math.floor(i / 10);
        if (i < Math.round(100 * q)) k.dot(x, y, 6.5, red(k)); else k.ring(x, y, 5.5, k.line_, 1.3);
      }
      k.foot("through: " + pc(q), (+s.x).toFixed(2) + " cm of " + MAT[s.mat][0], "half goes in " + (s.mat ? "8.1 cm" : "5.5 mm"));
    } });
})();
