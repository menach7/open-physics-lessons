(function () {
  "use strict";
  let GOLD, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  /* The laser with its shutter just opened. n: lifted atoms, in units of what an open laser can hold; q: light between the
     mirrors, in the same units; time in units of the photon's stay. dn/dt = -nq, dq/dt = (n-1)q. */
  const STAY = 2.9, cache = {};                                    // STAY: the photon's stay in ns, 30 cm laser with one 50% mirror
  function flash(r) {
    const key = (+r).toFixed(2); if (cache[key]) return cache[key];
    let n = +r, q = 0.001, t = 0, top = 0; const path = [[0, n, q]], h = 0.005;
    while (t < 200 && !(n < 1 && q < 0.02 * top)) {
      const n1 = n - h / 2 * n * q, q1 = q + h / 2 * (n - 1) * q;
      n -= h * n1 * q1; q += h * (n1 - 1) * q1; t += h; if (q > top) top = q; path.push([t, n, q]);
    }
    const first = path.findIndex((p) => p[2] > 0.02 * top), cut = path.slice(first);
    const used = 1 - n / r, peak = r - 1 - Math.log(r);
    return (cache[key] = { path: cut.filter((_, i) => i % 4 === 0 || i === cut.length - 1), t0: cut[0][0], used, peak, length: r * used / peak, top });
  }
  const rods = [{ name: "Nd:YAG", hold: 0.23, c: "#b9a7e8", beam: "rgb(150, 30, 60)", light: "infrared, 1064 nm" }, { name: "ruby", hold: 3, c: "#e2597a", beam: "rgb(230, 30, 40)", light: "red, 694 nm" }];
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const order = Array.from({ length: 50 }, (_, i) => i).sort((a, b) => hash(a) - hash(b));
  /* What the figure shows at the moment u (0 to 1) of its time axis. mode 0: closed, filling; 1: opens; 2: always open. */
  const at = (s, u) => {
    const r = +s.r;
    if (+s.sh === 1) { const f = flash(r), i = Math.min(f.path.length - 1, Math.floor(u * (f.path.length - 1))); return { n: f.path[i][1], q: f.path[i][2], f }; }
    const fill = r * (1 - Math.exp(-3 * u)) / (1 - Math.exp(-3));
    return { n: +s.sh === 2 ? Math.min(1, fill) : fill, q: 0 };
  };

  Lab("fig1", { h: 620, foot: true, animate: true, warm: 2.3, label: "A laser with a shutter between its mirrors; the atoms in its rod; and a graph in time of the lifted atoms and the light",
    say: (s) => { const f = flash(+s.r); return rods[+s.m].name + " rod, " + ["shutter closed: the lamp lifts atoms up to " + Math.round(10 * s.r), "shutter opening: the flash uses " + Math.round(100 * f.used) + " percent of the lifted atoms", "shutter always open: never more than 10 atoms stay lifted"][+s.sh] + "."; },
    find: [["Fill the store, open the shutter, and use at least 90% of it.", (s) => +s.sh === 1 && flash(+s.r).used >= 0.9],
      ["Fill to 30 or more with the shutter always open. How many stay lifted?", (s) => +s.sh === 2 && +s.r >= 3]],
    controls: [{ name: "m", label: "Rod", options: rods.map((x) => x.name), value: 0 },
      { name: "r", label: "Store filled to", min: 1.2, max: 5, step: 0.1, value: 2, show: (v) => Math.round(10 * v) + " atoms" },
      { name: "sh", label: "Shutter", options: ["Closed: filling", "Opens", "Always open"], value: 1 }],
    draw(k, s, t) {
      ({ gold: GOLD, red: RED } = k);
      const rod = rods[+s.m], sh = +s.sh, u = Math.min(1, (t % 6) / 4.5), now = at(s, u), Y = 130;
      /* ---- the set-up ---- */
      k.box(90, 82, 140, 14, GOLD, sh === 1 ? 0.35 : 1); k.box(90, 164, 140, 14, GOLD, sh === 1 ? 0.35 : 1);
      k.box(80, Y - 12, 160, 24, rod.c, 0.75); k.line([[80, Y - 12], [240, Y - 12], [240, Y + 12], [80, Y + 12], [80, Y - 12]], k.ink, 1.5);
      k.box(40, Y - 34, 10, 68, k.ink); k.box(350, Y - 34, 10, 68, k.ink); k.box(420, Y - 28, 18, 56, k.soft);
      if (sh === 0) k.box(286, Y - 28, 9, 56, k.ink); else { k.box(286, Y - 78, 9, 56, k.ink); }
      const out = sh === 1 ? now.q / now.f.top : 0;
      if (sh === 1 && out > 0.03) { k.line([[50, Y], [350, Y]], rod.beam, 2 + 8 * out); k.line([[360, Y], [420, Y]], rod.beam, 2 + 8 * out); k.dot(420, Y, 4 + 16 * out, rod.beam); }
      if (sh === 2 && now.n > 0.999) { k.line([[50, Y], [350, Y]], rod.beam, 1.5); k.line([[360, Y], [420, Y]], rod.beam, 1.5); }
      k.text("lamp", 160, 72, { align: "center", c: k.soft, size: 16 }); k.text("crystal rod", 160, 200, { align: "center", c: k.soft, size: 16 });
      k.text("mirror", 45, 228, { align: "center", c: k.soft, size: 16 }); k.text("mirror", 355, 228, { align: "center", c: k.soft, size: 16 });
      k.text("shutter", 278, 200, { align: "center", c: k.soft, size: 16 }); k.text("target", 432, Y - 40, { align: "center", c: k.soft, size: 16 });
      Lab.parts.frame(k, [222, Y - 9, 240, Y + 9], [470, 40], [470, 250]);
      /* ---- atoms in the rod ---- */
      k.box(470, 40, 410, 210, k.paper); k.line([[470, 40], [880, 40], [880, 250], [470, 250], [470, 40]], k.ink, 2);
      k.text("atoms in the rod (not to scale)", 675, 30, { align: "center", bold: true, size: 18 });
      const lifted = Math.round(10 * now.n);
      order.forEach((place, i) => { const x = 502 + 38 * (place % 10), y = 70 + 36 * Math.floor(place / 10); if (i < lifted) { k.dot(x, y, 10, GOLD); k.ring(x, y, 14, GOLD, 1.5); } else k.ring(x, y, 8, k.soft, 2); });
      for (let i = 0; i < Math.min(30, Math.round(10 * now.q)); i++) { const x = 486 + 372 * hash(i + 30), y = 58 + 172 * hash(i + 60); k.line(Array.from({ length: 13 }, (_, j) => [x + 2 * j, y + 4 * Math.sin(j * 1.4 + 9 * t)]), RED, 2.5); }
      k.dot(486, 270, 8, GOLD); k.text("lifted", 499, 276, { size: 16 }); k.ring(580, 270, 7, k.soft, 2); k.text("at rest", 593, 276, { size: 16 }); k.line(Array.from({ length: 13 }, (_, j) => [682 + 2 * j, 270 + 4 * Math.sin(j * 1.4)]), RED, 2.5); k.text("light", 712, 276, { size: 16 });
      /* ---- in time ---- */
      const hold = rod.hold, T = sh === 1 ? (now.f.path[now.f.path.length - 1][0] - now.f.t0) * STAY : 3 * hold;
      const step = sh === 1 ? (T > 80 ? 40 : T > 40 ? 10 : T > 16 ? 5 : 2) : hold === 3 ? 3 : 0.2;
      const g = k.plot({ x: 80, y: 332, w: 780, h: 200, xr: [0, T], yr: [0, 50], xt: Array.from({ length: Math.floor(T / step) + 1 }, (_, i) => +(i * step).toFixed(1)), yt: [0, 10, 20, 30, 40, 50], xl: sh === 1 ? "time (ns)" : "time (thousandths of a second)", yl: "number" });
      const n = 200, N = [], Q = []; for (let i = 0; i <= n; i++) { const p = at(s, i / n); N.push([g.X(T * i / n), g.Y(10 * p.n)]); Q.push([g.X(T * i / n), g.Y(10 * p.q)]); }
      k.line([[g.X(0), g.Y(10)], [g.X(T), g.Y(10)]], k.soft, 1.5, [6, 5]); k.text("all an open laser can hold", g.X(T), g.Y(10) - 7, { align: "right", c: k.soft, size: 15 });
      k.line(N, GOLD, 3.5); if (sh === 1) k.line(Q, RED, 3.5);
      if (u < 0.999) k.line([[g.X(T * u), g.Y(0)], [g.X(T * u), g.Y(50)]], k.ink, 1.5);
      k.line([[636, 322], [660, 322]], GOLD, 3.5); k.text("lifted atoms", 668, 328, { size: 16 }); k.line([[784, 322], [808, 322]], RED, 3.5); k.text("light", 816, 328, { size: 16 });
      k.foot([lifted + " of them lifted, and saved: about " + (hold === 3 ? "3 ms" : "0.23 ms") + " before they give up", "flash: " + Math.round(flash(+s.r).length * STAY) + " ns long, uses " + Math.round(100 * flash(+s.r).used) + "% of the store", "never more than 10 lifted: a weak, steady beam"][sh]);
    } });

  Lab("fig2", { h: 370, foot: true, label: "The share of the store used, the length of the flash and its height, against how full the store is",
    say: (s) => { const f = flash(+s.r); return "Filled to " + (+s.r).toFixed(1) + " times the open limit: the flash uses " + Math.round(100 * f.used) + " percent and lasts " + f.length.toFixed(1) + " photon stays."; },
    find: [["Make a flash shorter than three times the photon's stay.", (s) => flash(+s.r).length < 3]],
    controls: [{ name: "r", label: "Store filled to", min: 1.2, max: 5, step: 0.1, value: 2, show: (v) => (+v).toFixed(1) + " × the limit" }],
    draw(k, s) {
      ({ gold: GOLD, red: RED } = k);
      const f = flash(+s.r);
      const panel = (x, title, yr, yt, fn, val) => {
        const g = k.plot({ x, y: 66, w: 220, h: 200, xr: [1, 5], yr, xt: [1, 2, 3, 4, 5], yt, xl: "× the limit" });
        k.text(title, x + 110, 40, { align: "center", bold: true, size: 17 });
        k.line(Array.from({ length: 77 }, (_, i) => 1.2 + 3.8 * i / 76).map((r) => [g.X(r), g.Y(Math.min(yr[1], fn(flash(r))))]), RED, 3);
        k.dot(g.X(+s.r), g.Y(Math.min(yr[1], val)), 7, k.ink);
      };
      panel(56, "share used (%)", [0, 100], [0, 25, 50, 75, 100], (p) => 100 * p.used, 100 * f.used);
      panel(356, "length (photon stays)", [0, 20], [0, 5, 10, 15, 20], (p) => p.length, f.length);
      panel(656, "height of the flash", [0, 2.5], [0, 0.5, 1, 1.5, 2, 2.5], (p) => p.peak, f.peak);
      k.foot(Math.round(100 * f.used) + "% used, " + f.length.toFixed(1) + " stays long (about " + Math.round(f.length * STAY) + " ns), height " + f.peak.toFixed(2));
    } });
})();
