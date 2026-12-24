(function () {
  "use strict";
  /* How strongly each takes in light, per unit of its depth, for red (630 nm) and blue (450 nm).
     Water: Pope and Fry, per metre. Blood: Prahl's table for haemoglobin full of oxygen, 150 g in a litre, per mm.
     Grey glass: chosen so that 2 mm lets half through, per mm. deep: the most the depth slider reaches. */
  const M = [
    { name: "water", a: [0.29, 0.0092], deep: 20, unit: "m", slab: "one metre of water", tint: "rgba(0, 150, 200, 0.14)" },
    { name: "blood", a: [0.327, 33.6], deep: 8, unit: "mm", slab: "one millimetre of blood", tint: "rgba(200, 40, 50, 0.16)" },
    { name: "grey glass", a: [Math.LN2 / 2, Math.LN2 / 2], deep: 8, unit: "mm", slab: "one millimetre of the glass", tint: "rgba(120, 125, 140, 0.25)" }];
  const COL = [[230, 40, 50], [40, 90, 230]], NAME = ["red", "blue"];
  const rgba = (c, a) => "rgba(" + COL[c].join(", ") + ", " + Math.max(0, Math.min(1, a)).toFixed(3) + ")";
  const left = (m, c, z) => Math.exp(-M[m].a[c] * z);
  const depth = (s) => +s.d / 100 * M[s.m].deep;
  const few = (v) => (v >= 9.95 ? v.toFixed(0) : v >= 0.05 || v === 0 ? v.toFixed(1) : "under 0.1");
  const where = (s) => depth(s).toFixed(1) + " " + M[s.m].unit;
  const seeded = (seed) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const MOTES = (() => { const r = seeded(5); return Array.from({ length: 90 }, () => [r(), r()]); })();
  const PATH = (() => { const r = seeded(9); return Array.from({ length: 100 }, () => [r(), r(), r()]); })();   // place across, start, where it would stop

  Lab("fig1", { h: 540, animate: true, warm: 2, label: "A lamp, a depth of material and two plates under it, one red and one blue, and one slice of the material enlarged, taking in photons",
    say: (s) => { const q = left(s.m, s.c, depth(s)); return M[s.m].name + ", " + NAME[s.c] + " light, " + where(s) + " down: " + few(100 * q) + " of each 100 photons are left."; },
    find: [["In water, go down until only 5 of 100 red photons are left.", (s) => s.m === 0 && s.c === 0 && Math.abs(100 * left(0, 0, depth(s)) - 5) < 0.35], ["Find the depth of blood that lets half of the red light through.", (s) => s.m === 1 && s.c === 0 && Math.abs(left(1, 0, depth(s)) - 0.5) < 0.04]],
    controls: [{ name: "m", label: "Material", options: ["Water", "Blood", "Grey glass"], value: 0 },
      { name: "c", label: "Light followed", options: ["Red", "Blue"], value: 0 },
      { name: "d", label: "Depth", min: 0, max: 100, step: 1, value: 15, show: (v, s) => (v / 100 * M[s.m].deep).toFixed(1) + " " + M[s.m].unit }],
    draw(k, s, t) {
      const m = M[s.m], z = depth(s), q = left(s.m, s.c, z);
      /* ---- the set-up ---- */
      const x0 = 110, x1 = 330, top = 84, bot = top + 30 + 2.9 * +s.d;
      k.box(x0 + 80, 26, 60, 34, k.gold, 0.95); k.text("lamp", x0 + 152, 49, { c: k.soft, size: 17 });
      k.box(x0, top, x1 - x0, bot - top, m.tint);
      for (let y = top; y < bot; y += 4) { const here = z * (y - top) / (bot - top); k.box(x0 + 86, y, 48, Math.min(4.6, bot - y), rgba(0, 0.55 * left(s.m, 0, here))); k.box(x0 + 134, y, 48, Math.min(4.6, bot - y), rgba(1, 0.55 * left(s.m, 1, here))); }
      k.line([[x0, top], [x0, bot + 56], [x1, bot + 56], [x1, top]], k.ink, 2);
      k.text(m.name, x0, top - 10, { c: k.soft, size: 17 });
      k.line([[x0 - 16, top], [x0 - 16, bot]], k.ink, 2); k.line([[x0 - 24, top], [x0 - 8, top]], k.ink, 2); k.line([[x0 - 24, bot], [x0 - 8, bot]], k.ink, 2);
      k.text(where(s), x0 - 28, (top + bot) / 2 + 6, { align: "right", bold: true, size: 20 });
      [0, 1].forEach((c) => { const x = x0 + 30 + 100 * c, y = bot + 14, share = left(s.m, c, z); k.box(x, y, 60, 30, "#55586a"); k.box(x, y, 60, 30, rgba(c, share));
        k.line([[x, y], [x + 60, y], [x + 60, y + 30], [x, y + 30], [x, y]], k.ink, 1.5); k.text(NAME[c] + " plate", x + 30, bot + 82, { align: "center", c: k.soft, size: 16 });
        k.text((100 * share < 0.05 ? "0" : few(100 * share)) + " of 100", x + 30, bot + 104, { align: "center", size: 16 }); });
      if (s.m === 0) {                                             // the diver beside the plates
        const dx = x1 + 46, dy = bot + 22;
        k.dot(dx, dy - 2, 11, k.ink); k.line([[dx + 8, dy + 6], [dx + 46, dy + 22]], k.ink, 7); k.line([[dx + 46, dy + 22], [dx + 74, dy + 12]], k.ink, 4); k.line([[dx + 46, dy + 22], [dx + 70, dy + 36]], k.ink, 4);
        k.line([[dx + 16, dy + 10], [x1 - 34, dy + 14]], k.ink, 4);
        k.text("diver", dx + 40, dy + 60, { align: "center", c: k.soft, size: 16 });
      }
      Lab.parts.frame(k, [x0 + 154, bot - 26, x0 + 182, bot + 2], [466, 56], [466, Math.min(320, bot + 2)]);     // the lower line stays above the plates
      /* ---- one slice, enlarged ---- */
      const L0 = 466, R0 = 890, a = 100 * q, p = 1 - left(s.m, s.c, 1), taken = a * p, y0 = 122, y1 = 254;
      k.box(L0, 56, R0 - L0, 264, k.paper); k.box(L0 + 2, y0, R0 - L0 - 4, y1 - y0, m.tint);
      for (const [u, v] of MOTES) k.dot(L0 + 14 + u * (R0 - L0 - 28), y0 + 8 + v * (y1 - y0 - 16), s.m === 1 ? 7 : 4, s.m === 1 ? "rgba(190, 50, 60, 0.35)" : "rgba(110, 115, 135, 0.35)");
      const count = Math.round(a);
      for (let i = 0; i < count; i++) {
        const [u, v, w] = PATH[i], x = L0 + 16 + u * (R0 - L0 - 32), run = (v + t * 0.36) % 1, y = y0 + 6 + run * (y1 - y0 - 12);
        const stops = ((i + 0.5) * 0.618034) % 1 < p, at = y0 + 6 + w * (y1 - y0 - 12);
        if (stops && y >= at) { k.dot(x, at, 5, rgba(s.c, 0.9)); k.dot(x, at, 10, rgba(s.c, 0.25)); } else k.dot(x, y, 5, rgba(s.c, 1));
      }
      k.line([[L0, y0], [R0, y0]], k.ink, 1.5); k.line([[L0, y1], [R0, y1]], k.ink, 1.5);
      k.line([[L0, 56], [R0, 56], [R0, 320], [L0, 320], [L0, 56]], k.ink, 2);
      k.text(m.slab + ", at that depth", 678, 38, { align: "center", bold: true, size: 20 });
      k.text(few(a) + " arrive", L0 + 10, 112, { bold: true, size: 19 });
      k.text(few(taken) + " taken", R0 - 10, 112, { align: "right", bold: true, size: 19 });
      k.text(few(a - taken) + " go on", L0 + 10, 284, { bold: true, size: 19 });
      k.text("of each 100 sent in", R0 - 10, 284, { align: "right", c: k.soft, size: 16 });
      k.text("the share taken: " + (p > 0.999 ? "all" : (100 * p).toFixed(p < 0.095 ? 1 : 0) + "%"), 678, 312, { align: "center", bold: true, size: 20 });
      /* ---- what is left, against depth ---- */
      const g = k.plot({ x: 520, y: 358, w: 340, h: 120, xr: [0, m.deep], yr: [0, 100], xt: [0, m.deep / 2, m.deep], yt: [0, 50, 100], xl: "depth (" + m.unit + ")", yl: NAME[s.c] + " photons left" });
      g.curve((x) => 100 * left(s.m, s.c, x), rgba(s.c, 1), 3, null, 200);
      k.dot(g.X(z), g.Y(a), 7, k.ink);
    } });

  /* one dark line: the share through at x widths from its middle, for the amount a of material */
  const through = (a, x) => Math.exp(-a / (1 + x * x));
  const half = (a) => Math.sqrt(Math.max(0, a / -Math.log((1 + Math.exp(-a)) / 2) - 1));       // half the width at half the depth; 1 for a thin layer
  Lab("fig2", { h: 420, label: "One dark line in the colours that get through, for more and more material",
    say: (s) => { const a = 10 ** s.u; return "Amount " + a.toFixed(a < 10 ? 1 : 0) + ". In the middle " + (100 * through(a, 0)).toFixed(0) + " percent gets through, and the line is " + half(a).toFixed(1) + " times as wide as that of a thin layer."; },
    find: [["Make the line black in the middle and three times as wide as a thin layer's.", (s) => through(10 ** s.u, 0) < 0.01 && Math.abs(half(10 ** s.u) - 3) < 0.15]],
    controls: [{ name: "u", label: "Amount of material", min: -1, max: 2, step: 0.01, value: -0.3, show: (v) => (10 ** v).toFixed(10 ** v < 10 ? 1 : 0) }],
    draw(k, s) {
      const a = 10 ** s.u, T0 = through(a, 0), w = half(a), mid = (1 + T0) / 2;
      const g = k.plot({ x: 70, y: 40, w: 780, h: 250, xr: [-12, 12], yr: [0, 1.1], xt: [-12, -9, -6, -3, 0, 3, 6, 9, 12], yt: [0, 0.5, 1], xl: "colour: steps from the middle of the line", yl: "share that gets through" });
      g.curve((x) => through(a, x), k.violet, 3.5, null, 480);
      k.line([[g.X(-w), g.Y(mid)], [g.X(w), g.Y(mid)]], k.red, 3); for (const x of [-w, w]) k.line([[g.X(x), g.Y(mid) - 8], [g.X(x), g.Y(mid) + 8]], k.red, 3);
      k.text("middle: " + (100 * T0 >= 0.5 ? (100 * T0).toFixed(0) : "under 1") + "% gets through", 260, 362, { align: "center", bold: true, size: 22 });
      k.text("width: " + w.toFixed(1) + " × a thin layer's", 660, 362, { align: "center", bold: true, size: 22 });
      k.text("red bar: the width of the line, halfway down", 460, 400, { align: "center", c: k.soft, size: 17 });
    } });
})();
