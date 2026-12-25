(function () {
  "use strict";
  /* A block 2 mm long, squeezed along the vertical with its sides held, so the strain is all along the press.
     Infrared light, 1150 nm, goes through it between two crossed filters set at 45 degrees to the press.
     p: photoelastic constants. n: refractive index at 1150 nm. */
  const STUFF = [
    { name: "gallium arsenide", p11: -0.165, p12: -0.140, p44: -0.072, n: 3.44 },
    { name: "glass", p11: 0.121, p12: 0.270, p44: (0.121 - 0.270) / 2, n: 1.45 }];
  const LAM = 1150, L = 2e-3, RAD = Math.PI / 180;
  /* t: the turn of the block, degrees. e: the squeeze (a fraction). Returns how far one swing falls behind (nm),
     the angle of the answer's main direction from the press (rad), and the share of light reaching the detector. */
  function answer(m, t, e) {
    const c = STUFF[m], A = (c.p11 - c.p12) * -e * Math.cos(2 * t * RAD), B = 2 * c.p44 * -e * Math.sin(2 * t * RAD);
    const lag = 0.5 * c.n ** 3 * Math.hypot(A, B) * L * 1e9;
    const tilt = e ? 0.5 * Math.atan2(B, A) - t * RAD : 0;
    return { lag, tilt, share: (Math.cos(2 * tilt) * Math.sin(Math.PI * lag / LAM)) ** 2 };
  }
  const scatter = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
  /* Glass: units in no order, none closer than 30, each pair joined when no third unit is nearer to both. */
  const UNITS = [], LINKS = [], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  for (let n = 1; n < 6000; n++) { const p = [500 * scatter(2 * n) - 250, 500 * scatter(2 * n + 1) - 250]; if (Math.hypot(p[0], p[1]) < 250 && UNITS.every((q) => far(p, q) > 30)) UNITS.push(p); }
  UNITS.forEach((p, i) => UNITS.forEach((q, j) => { if (j > i && far(p, q) < 75 && !UNITS.some((w) => w !== p && w !== q && Math.max(far(w, p), far(w, q)) < far(p, q))) LINKS.push([i, j]); }));

  function setup(k, s, a) {
    /* from the side */
    k.line([[60, 62], [382, 62]], k.red, 3); k.arrow(84, 62, 108, 62, k.red, 3);
    k.box(18, 46, 56, 32, k.ink, 0.85);
    for (const x of [128, 300]) { k.box(x - 6, 34, 12, 56, k.cyan, 0.6); k.line([[x - 6, 34], [x + 6, 34], [x + 6, 90], [x - 6, 90], [x - 6, 34]], k.ink, 1.5); }
    k.box(190, 42, 48, 40, k.violet, 0.45); k.line([[190, 42], [238, 42], [238, 82], [190, 82], [190, 42]], k.ink, 2);
    k.box(184, 28, 60, 12, k.ink, 0.85); k.box(184, 84, 60, 12, k.ink, 0.85);
    k.box(382, 40, 30, 44, k.ink, 0.25 + 0.6 * a.share); k.line([[382, 40], [412, 40], [412, 84], [382, 84], [382, 40]], k.ink, 2);
    [["laser", 46], ["filter", 128], ["block", 214], ["filter", 300]].forEach(([t, x]) => k.text(t, x, 118, { align: "center", c: k.soft, size: 18 })); k.text("detector", 414, 26, { align: "right", c: k.soft, size: 18 });
    /* along the beam: the block in its press */
    k.text("the block, seen along the beam", 24, 158, { bold: true, size: 20 });
    const cx = 214, cy = 274, h = 62, e = s.e * 1e-4, sq = e * 1000 * h;
    const sq1 = [[cx - h, cy - h + sq], [cx + h, cy - h + sq], [cx + h, cy + h - sq], [cx - h, cy + h - sq]];
    k.area(sq1, k.violet, 0.25); k.line([...sq1, sq1[0]], k.ink, 2);
    for (const x of [cx - h - 16, cx + h]) { k.box(x, cy - h, 16, 2 * h, k.soft, 0.45); }
    for (const [y, d] of [[cy - h + sq - 14, 1], [cy + h - sq, -1]]) { k.box(cx - h - 6, y, 2 * h + 12, 14, k.ink, 0.85); if (e) k.arrow(cx, y + (d > 0 ? -22 : 36), cx, y + (d > 0 ? -2 : 16), k.ink, 4); }
    if (s.m === 0) {
      const u = [Math.sin(s.t * RAD), -Math.cos(s.t * RAD)], v = [-u[1], u[0]];
      for (const w of [u, v]) k.line([[cx - 44 * w[0], cy - 44 * w[1]], [cx + 44 * w[0], cy + 44 * w[1]]], k.ink, 2.5, [7, 5]);
      k.text("dashed: the cube's edges", 214, 388, { align: "center", c: k.soft, size: 17 });
    } else k.text("glass: no edges inside", 214, 388, { align: "center", c: k.soft, size: 17 });
    k.text("held", cx - h - 24, cy + 6, { align: "right", c: k.soft, size: 17 }); k.text("held", cx + h + 24, cy + 6, { c: k.soft, size: 17 });
    /* what the detector reads */
    k.text("detector reads " + Math.round(100 * a.share) + "% of the light", 214, 428, { align: "center", bold: true, size: 20 });
    k.box(84, 442, 260, 16, k.soft, 0.25); if (a.share > 0.002) k.box(84, 442, 260 * a.share, 16, k.red, 0.9);
    k.ring(cx, cy, 8, k.soft, 3);
    Lab.parts.frame(k, [cx - 13, cy - 13, cx + 13, cy + 13], [466, 56], [466, 470]);
  }

  /* ---- the atoms at the middle of the block, and what the light meets ---- */
  function atoms(k, s, a) {
    const L0 = 466, R0 = 890, cx = 678, cy = 198, W = 196, H = 108, e = s.e * 1e-4, c = e * 1000;
    k.box(L0, 56, R0 - L0, 414, k.paper); k.line([[L0, 56], [R0, 56], [R0, 470], [L0, 470], [L0, 56]], k.ink, 2);
    k.text("atoms at the middle, as a sketch", cx, 38, { align: "center", bold: true, size: 21 });
    const co = Math.cos(s.t * RAD), si = Math.sin(s.t * RAD);
    const P = (x, y) => [cx + x * co + y * si, cy + (-x * si + y * co) * (1 - c)];        // turn by t, then squeeze
    const inside = (p) => Math.abs(p[0] - cx) <= W && Math.abs(p[1] - cy) <= H - 6;
    const bond = (p, q) => { if (inside(p) && inside(q)) k.line([p, q], k.soft, 2); };
    const N = 9;
    if (s.m === 0) {
      const d = 37;                                                                        // half the cube edge, 0.28 nm
      for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
        const As = P((i + 0.5) * d, (j + 0.5) * d);
        for (const [a1, b1] of [[0, 0], [1, 0], [0, 1], [1, 1]]) bond(As, P((i + a1) * d, (j + b1) * d));
      }
      for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
        const Ga = P(i * d, j * d), As = P((i + 0.5) * d, (j + 0.5) * d);
        if (inside(Ga)) k.dot(...Ga, 8, k.violet); if (inside(As)) k.dot(...As, 7, k.cyan);
      }
    } else {
      const at = UNITS.map((p) => P(p[0], p[1]));
      LINKS.forEach(([i, j]) => bond(at[i], at[j]));
      LINKS.forEach(([i, j]) => { const m = [(at[i][0] + at[j][0]) / 2, (at[i][1] + at[j][1]) / 2]; if (inside(m)) k.dot(...m, 4, k.red); });
      at.forEach((p) => { if (inside(p)) k.dot(...p, 7, k.gold); });
    }
    const names = s.m === 0 ? [["gallium", k.violet], ["arsenic", k.cyan]] : [["silicon", k.gold], ["oxygen", k.red]];
    names.forEach(([t, col], i) => { k.dot(496 + 110 * i, 78, 7, col); k.text(t, 508 + 110 * i, 84, { size: 17 }); });
    k.text("about 2 nm wide", 874, 84, { align: "right", c: k.soft, size: 17 });
    k.line([[L0, 312], [R0, 312]], k.ink, 1.5);
    /* the two main directions of the change, and how strong it is */
    k.text("what the light meets", cx, 336, { align: "center", bold: true, size: 19 });
    /* tilt: where the change of 1/n^2 is largest, so the index smallest; the long side of the cut, the slower swing, is at right angles to it */
    const ox = 540, oy = 402, r = 40, q = 0.42 * Math.min(1, a.lag / 600), long = a.tilt + Math.PI / 2, u = [-Math.sin(long), -Math.cos(long)], v = [-u[1], u[0]];
    const oval = (ra, rb) => Array.from({ length: 49 }, (_, i) => { const w = 2 * Math.PI * i / 48; return [ox + ra * Math.cos(w) * u[0] + rb * Math.sin(w) * v[0], oy + ra * Math.cos(w) * u[1] + rb * Math.sin(w) * v[1]]; });
    k.line(oval(r, r), k.soft, 1.5, [5, 5]); k.line(oval(r * (1 + q), r * (1 - q)), k.red, 3.5);
    if (a.lag > 0.5) k.line([[ox - 58 * u[0], oy - 58 * u[1]], [ox + 58 * u[0], oy + 58 * u[1]]], k.red, 2);
    k.text("one swing falls behind", 625, 362, { size: 19 });
    k.text("by " + a.lag.toFixed(0) + " nm", 625, 391, { size: 24, bold: true });
    if (a.lag > 0.5) { k.text("long side: the slower swing,", 625, 424, { size: 17, c: k.soft }); k.text((90 - Math.abs(a.tilt / RAD)).toFixed(0) + "° from the press", 625, 448, { size: 17, c: k.soft }); }
    k.text("squeeze drawn 1000 times too large", cx, 494, { align: "center", c: k.soft, size: 17 });
  }

  Lab("fig1", { h: 504, label: "A block squeezed in a press between two crossed filters, and a sketch of its atoms",
    say: (s) => { const a = answer(s.m, s.t, s.e * 1e-4); return "A block of " + STUFF[s.m].name + " turned " + s.t + " degrees. One swing falls behind by " + a.lag.toFixed(0) + " nanometres, and the detector reads " + Math.round(100 * a.share) + " percent."; },
    find: [["Turn the crystal until the detector reads over 95%.", (s) => s.m === 0 && answer(s.m, s.t, s.e * 1e-4).share > 0.95], ["Turn the glass by 45° or more, and watch the detector.", (s) => s.m === 1 && s.t >= 45 && s.e > 0]],
    controls: [{ name: "m", label: "Block", options: ["Gallium arsenide", "Glass"], value: 0 },
      { name: "t", label: "Turn", min: 0, max: 90, step: 1, value: 0, show: (v) => v + "°" },
      { name: "e", label: "Squeeze", min: 0, max: 1.5, step: 0.05, value: 1, show: (v) => (+v).toFixed(2) + " in 10 000" }],
    draw(k, s) { const a = answer(s.m, s.t, s.e * 1e-4); setup(k, s, a); atoms(k, s, a); } });

  /* ---- fig2: the table of 36 ---- */
  const NAME = ["xx", "yy", "zz", "yz", "zx", "xy"];
  /* for each kind of material: the name of the entry in row i, column j (0 means the entry is zero) */
  const KIND = [
    { count: 36, title: "no symmetry at all", like: "a crystal with no turn that leaves it the same", id: (i, j) => "p" + (i + 1) + (j + 1) },
    { count: 12, title: "three unlike axes", like: "like aragonite: half turns leave it the same", id: (i, j) => (i < 3 && j < 3) || i === j ? "p" + (i + 1) + (j + 1) : 0 },
    { count: 3, title: "a cube crystal", like: "like gallium arsenide: its three axes are alike", id: (i, j) => (i < 3 && j < 3 ? (i === j ? "p11" : "p12") : i === j ? "p44" : 0) },
    { count: 2, title: "glass", like: "the same after any turn at all", id: (i, j) => (i < 3 && j < 3 ? (i === j ? "p11" : "p12") : i === j ? "p44" : 0) }];
  const X = 92, Y = 74, S = 56;
  Lab("fig2", { split: 451, h: 440, label: "The table of 36 numbers, for materials with more and less symmetry",
    say: (s) => "For " + KIND[s.m].title + " the table needs " + KIND[s.m].count + " different numbers.",
    find: [["Find the material that needs three different numbers.", (s) => s.m === 2]],
    controls: [{ name: "m", label: "Material", options: ["No symmetry", "Three axes", "Cube", "Glass"], value: 0 }],
    draw(k, s) {
      const K = KIND[s.m], glass = s.m === 3;
      k.text("kind of strain", X + 3 * S, 26, { align: "center", bold: true, size: 19 });
      k.text("part of", 8, 40, { size: 17, bold: true }); k.text("the egg", 8, 62, { size: 17, bold: true });
      NAME.forEach((n, i) => { k.text(n, X + S * i + S / 2, 62, { align: "center", size: 18, c: k.soft }); k.text(n, X - 12, Y + S * i + S / 2 + 6, { align: "right", size: 18, c: k.soft }); });
      const ids = [...new Set([].concat(...NAME.map((_, i) => NAME.map((__, j) => K.id(i, j)))).filter(Boolean))];
      const tint = (id) => (ids.length > 12 ? Lab.colour(400 + 7.5 * ids.indexOf(id)) : ids.length > 3 ? Lab.colour(420 + 24 * ids.indexOf(id)) : [k.violet, k.cyan, k.gold][ids.indexOf(id)]);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
        const x = X + S * j, y = Y + S * i, id = K.id(i, j), sq = [[x + 2, y + 2], [x + S - 2, y + 2], [x + S - 2, y + S - 2], [x + 2, y + S - 2]];
        if (id) { k.area(sq, tint(id), 0.34); k.line([...sq, sq[0]], glass && id === "p44" ? k.ink : tint(id), glass && id === "p44" ? 2.5 : 1.5, glass && id === "p44" ? [5, 4] : undefined); k.text(id, x + S / 2, y + S / 2 + 6, { align: "center", size: 17 }); }
        else { k.line([...sq, sq[0]], k.soft, 1); k.text("0", x + S / 2, y + S / 2 + 6, { align: "center", c: k.soft, size: 16 }); }
      }
      k.text(K.title, 660, 110, { align: "center", bold: true, size: 24 });
      k.text(String(K.count), 660, 210, { align: "center", bold: true, size: 84 });
      k.text("different numbers", 660, 246, { align: "center", size: 21 });
      k.text(K.like, 660, 296, { align: "center", c: k.soft, size: 18 });
      if (glass) { k.text("The dashed one is not new:", 660, 340, { align: "center", size: 19 }); k.text("p44 = (p11 − p12) / 2", 660, 370, { align: "center", bold: true, size: 21 }); }
    } });
})();
