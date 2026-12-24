(function () {
  "use strict";
  /* C: the stress-optic coefficient, per pascal (size only): polycarbonate (DoITPoMS), the soda-lime glass B 270 (SCHOTT).
     The ruler is h = 30 mm high and t = 3 mm thick, bent by a twist M (N m) at each end. */
  const STUFF = [{ name: "polycarbonate", C: 78e-12 }, { name: "glass", C: 2.75e-12 }];
  const T = 0.003, H = 0.030, GREEN = 550;
  const edge = (M) => 6 * M / (T * H * H);                                       // Pa, at the top and bottom edges
  const stress = (s, y) => edge(s.M) * y / 15;                                   // y in mm from the middle, up; plus is stretch
  const late = (C, sigma) => C * Math.abs(sigma) * T * 1e9;                      // nm
  const share = (R, l) => Math.sin(Math.PI * R / l) ** 2;
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), enc = (x) => Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
  const dim = (l, q) => `rgb(${Lab.colour(l).match(/\d+/g).map((v) => enc(lin(v / 255) * q))})`;
  /* What the eye sees where the two swings are R nm apart. At 45° to the stretch the filters pass the most; along it, nothing. */
  const seen = (s, R) => (s.a === 1 ? "#000" : s.l === 1 ? dim(GREEN, share(R, GREEN)) : Lab.parts.mix((l) => share(R, l)));

  const BX = 30, BW = 360, BY = 262, BH = 100;                                   // the bar as seen, in the picture
  const sag = (s, x) => s.M * 3 * ((2 * (x - BX) / BW - 1) ** 2);                // the ends are pushed down
  function setup(k, s) {
    /* the parts, in the order the light meets them */
    k.line([[46, 62], [366, 62]], k.gold, 4); k.arrow(58, 62, 92, 62, k.gold, 4);
    k.dot(36, 62, 14, k.gold);
    for (const x of [118, 282]) { k.box(x - 6, 34, 12, 56, k.cyan, 0.6); k.line([[x - 6, 34], [x + 6, 34], [x + 6, 90], [x - 6, 90], [x - 6, 34]], k.ink, 1.5); }
    k.box(192, 38, 16, 48, k.violet, 0.4); k.line([[192, 38], [208, 38], [208, 86], [192, 86], [192, 38]], k.ink, 2);
    const eye = [[366, 62], [380, 50], [398, 46], [412, 52]]; k.line(eye, k.ink, 2.5); k.line(eye.map(([x, y]) => [x, 124 - y]), k.ink, 2.5); k.dot(388, 62, 8, k.ink);
    [["lamp", 36], ["filter", 118], ["ruler", 200], ["filter", 282]].forEach(([t, x]) => k.text(t, x, 114, { align: "center", c: k.soft, size: 18 })); k.text("eye", 388, 30, { align: "center", c: k.soft, size: 18 });
    k.text("what the eye sees", 210, 168, { align: "center", bold: true, size: 20 });
    /* the ruler, face on, in the colours the eye would see; each thin strip has its own stress */
    const N = 90;
    for (let i = 0; i < N; i++) {
      const y = 15 - 30 * (i + 0.5) / N, col = seen(s, late(STUFF[s.m].C, stress(s, y)));
      const side = (d) => Array.from({ length: 20 }, (_, j) => { const x = BX + BW * j / 19; return [x, BY - BH / 2 + d + sag(s, x)]; });      // 40 points in all: more, and the kit shades an area
      k.area([...side(BH * i / N), ...side(BH * (i + 1) / N + 0.8).reverse()], col, 1);
    }
    for (const d of [-BH / 2, BH / 2]) k.line(Array.from({ length: 25 }, (_, j) => { const x = BX + BW * j / 24; return [x, BY + d + sag(s, x)]; }), k.ink, 2);
    for (const x of [BX - 14, BX + BW]) { const y = BY + sag(s, x + 7); k.box(x, y - 62, 14, 124, k.ink, 0.85); if (s.M) { const dir = x < 200 ? -1 : 1; k.arrow(x + 7, y - 72, x + 7 + 12 * dir, y - 52, k.red, 3.5); } }
    k.text(s.m ? "glass ruler" : "polycarbonate ruler", 210, 366, { align: "center", c: k.soft, size: 18 });
    k.text("30 mm high, 3 mm thick", 210, 390, { align: "center", c: k.soft, size: 18 });
    const px = 215, py = BY - s.y * BH / 30 + sag(s, px);
    k.ring(px, py, 7, k.soft, 3);
    Lab.parts.frame(k, [px - 12, py - 12, px + 12, py + 12], [470, 56], [470, 416]);
  }

  /* ---- a small block at the spot: what it is made of, and the two swings of light going through it ---- */
  const scatter = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
  function block(k, s) {
    const sigma = stress(s, s.y), R = late(STUFF[s.m].C, sigma), e = sigma / 12e6, cx = 680, cy = 160;
    k.box(470, 56, 420, 360, k.paper); k.line([[470, 56], [890, 56], [890, 416], [470, 416], [470, 56]], k.ink, 2);
    k.text("a small block at the spot, as a sketch", 680, 38, { align: "center", bold: true, size: 21 });
    const W = 130 * (1 + 0.28 * e), Ht = 66 * (1 - 0.14 * e), P = (u, v) => [cx + u * W, cy + v * Ht];
    const box = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), P(-1, -1)]; k.area(box, k.violet, 0.12); k.line(box, k.ink, 2.5);
    k.line([[cx - 130, cy - 66], [cx + 130, cy - 66], [cx + 130, cy + 66], [cx - 130, cy + 66], [cx - 130, cy - 66]], k.soft, 1.5, [6, 6]);
    if (s.m === 0) {
      /* long chain molecules: a stretch pulls them straighter along it, a squeeze crumples them */
      const straight = 1 - 0.5 * e;
      for (let c = 0; c < 6; c++) k.line(Array.from({ length: 41 }, (_, i) => { const u = -0.94 + 1.88 * i / 40; return P(u, -0.78 + 0.31 * c + straight * (0.11 * Math.sin(7 * u + 2.4 * c) + 0.06 * Math.sin(17 * u + 5 * c))); }), k.ink, 2.5);
    } else {
      /* a network: small units each joined to their neighbours, in no regular order */
      const node = (i, j) => P(-0.9 + 0.3 * i + 0.16 * (scatter(7 * i + j + 1) - 0.5), -0.75 + 0.375 * j + 0.2 * (scatter(i + 13 * j + 40) - 0.5));
      for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { if (i < 6) k.line([node(i, j), node(i + 1, j)], k.ink, 2); if (j < 4 && (i + j) % 2 === 0) k.line([node(i, j), node(i, j + 1)], k.ink, 2); }
      for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) k.dot(...node(i, j), 5, k.cyan);
    }
    if (Math.abs(sigma) > 1) { const out = sigma > 0, x0 = cx + W + 8, x1 = cx + W + 42; for (const g of [1, -1]) { const a = cx + g * (x0 - cx), b = cx + g * (x1 - cx); if (out) k.arrow(a, cy, b, cy, k.red, 4); else k.arrow(b, cy, a, cy, k.red, 4); } }
    k.text(Math.abs(sigma) < 1 ? "not stretched or squeezed" : sigma > 0 ? "stretched" : "squeezed", 680, 82, { align: "center", bold: true, size: 20 });
    /* two swings of one colour: together before the block, apart after it by R/550 of a wave */
    k.text("swinging along", 484, 270, { c: k.red, size: 17, bold: true }); k.text("swinging across", 876, 270, { align: "right", c: k.cyan, size: 17, bold: true });
    k.box(590, 280, 180, 112, k.violet, 0.14); k.text("block", 680, 408, { align: "center", c: k.soft, size: 16 });
    const wave = (lag) => Array.from({ length: 201 }, (_, i) => { const x = 482 + 396 * i / 200, through = Math.max(0, Math.min(1, (x - 590) / 180)); return [x, 336 - 40 * Math.sin(2 * Math.PI * ((x - 482) / 66 - lag * through))]; });
    const waves = R / GREEN, lag = sigma >= 0 ? waves : -waves;                       // stretched: the swing along the stretch is the slower, with more waves in the block; squeezed: the other way
    k.line(wave(-lag / 2), k.red, 6); k.line(wave(lag / 2), k.cyan, 2.5);
    k.foot("stress here: " + (Math.abs(sigma) / 1e6).toFixed(1) + " MPa", "green comes out " + waves.toFixed(2) + " of a wave apart");

  }

  Lab("fig1", { h: 436, foot: true, label: "A bent clear ruler between two crossed filters, and a small block of it drawn large",
    say: (s) => { const sig = stress(s, s.y); return "A " + STUFF[s.m].name + " ruler bent with " + s.M.toFixed(1) + " newton metres, filters " + (s.a ? "along the ruler: all dark." : "at 45 degrees, " + (s.l ? "green light." : "white light.")) + " At the spot the stress is " + (Math.abs(sig) / 1e6).toFixed(1) + " megapascals, " + (sig > 0 ? "stretched." : sig < 0 ? "squeezed." : "neither."); },
    find: [["Get four dark lines on each side of the middle in green light.", (s) => s.a === 0 && s.l === 1 && late(STUFF[s.m].C, edge(s.M)) >= 4 * GREEN], ["Make all the light vanish by turning the filters.", (s) => s.a === 1 && s.M > 0]],
    controls: [{ name: "m", label: "Ruler", options: ["Plastic", "Glass"], value: 0 }, { name: "l", label: "Light", options: ["White", "Green"], value: 0 }, { name: "a", label: "Filters", options: ["At 45°", "Along"], value: 0 },
      { name: "M", label: "Bend", min: 0, max: 5, step: 0.1, value: 2.5, show: (v) => (+v).toFixed(1) + " N m" },
      { name: "y", label: "Spot", min: -14, max: 14, step: 1, value: 10, show: (v) => (v === 0 ? "middle" : Math.abs(v) + " mm " + (v > 0 ? "above" : "below") + " the middle") }],
    draw(k, s) { setup(k, s); block(k, s); } });

  /* ---- fig2: one spot of the plastic ruler, three colours ---- */
  const COL = [450, 550, 650], C = STUFF[0].C;
  Lab("fig2", { h: 460, label: "How much of blue, green and red light gets through one spot as the stress grows",
    say: (s) => { const R = late(C, s.p * 1e6); return "At " + (+s.p).toFixed(2) + " megapascals the share that gets through is " + COL.map((l, i) => ["blue ", "green ", "red "][i] + Math.round(100 * share(R, l)) + " percent").join(", ") + "."; },
    find: [["Find a stress where green is stopped but blue and red get through.", (s) => { const R = late(C, s.p * 1e6); return share(R, 550) < 0.02 && share(R, 450) > 0.15 && share(R, 650) > 0.15; }]],
    controls: [{ name: "p", label: "Stress", min: 0, max: 10, step: 0.05, value: 1, show: (v) => (+v).toFixed(2) + " MPa" }],
    draw(k, s) {
      const p = k.plot({ x: 70, y: 50, w: 560, h: 340, xr: [0, 10], yr: [0, 1.04], xt: [0, 2, 4, 6, 8, 10], yt: [0, 0.5, 1], xl: "stress (MPa)", yl: "share that gets through" }), R = late(C, s.p * 1e6);
      COL.forEach((l) => p.curve((v) => share(late(C, v * 1e6), l), Lab.colour(l), 3.5));
      k.line([[p.X(s.p), p.Y(0)], [p.X(s.p), p.Y(1.04)]], k.soft, 2, [6, 5]);
      COL.forEach((l) => k.dot(p.X(s.p), p.Y(share(R, l)), 9, Lab.colour(l)));
      COL.forEach((l, i) => { const y = 90 + 46 * i; k.dot(670, y - 6, 9, Lab.colour(l)); k.text(["blue", "green", "red"][i] + "  " + Math.round(100 * share(R, l)) + "%", 690, y, { size: 21 }); });
      const sw = [[665, 250], [865, 250], [865, 370], [665, 370]]; k.area(sw, Lab.parts.mix((l) => share(R, l)), 1); k.line([...sw, sw[0]], k.ink, 2);
      k.text("white light comes out", 765, 236, { align: "center", bold: true, size: 19 });
    } });
})();
