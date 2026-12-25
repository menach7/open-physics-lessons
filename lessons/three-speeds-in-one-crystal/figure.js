(function () {
  "use strict";
  const D = Math.PI / 180;
  /* Three indices of each crystal (yellow light), and which way their axes point when the table is flat: x right, y away, z up.
     Aragonite: the lowest index upright. Calcite: the odd index 20 degrees off upright. */
  const lean = (a) => [Math.sin(a * D), 0, Math.cos(a * D)];          // a direction a degrees from upright, towards the right
  const CRYSTAL = [
    { name: "glass", n: [1.52, 1.52, 1.52], axes: [lean(0), [0, 1, 0], lean(90)] },
    { name: "calcite", n: [1.486, 1.658, 1.658], axes: [lean(-20), [0, 1, 0], lean(70)] },
    { name: "aragonite", n: [1.530, 1.680, 1.685], axes: [lean(0), [0, 1, 0], lean(90)] },
  ];
  const turnY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
  const tilted = (m, t) => CRYSTAL[m].axes.map((e) => turnY(e, t * D));
  const B = (m) => CRYSTAL[m].n.map((n) => 1 / (n * n));
  /* The six numbers of the egg in the microscope's frame: [xx, yy, zz, xy, xz, yz]. */
  const six = (E, b) => [[0, 0], [1, 1], [2, 2], [0, 1], [0, 2], [1, 2]].map(([i, j]) => E.reduce((s, e, a) => s + b[a] * e[i] * e[j], 0));
  /* The light goes straight up and the tilt is about y, so the cut's axes are x and y. */
  const cut = (s) => { const q = six(tilted(s.m, s.t), B(s.m)); return { x: 1 / Math.sqrt(q[0]), y: 1 / Math.sqrt(q[1]) }; };
  const apart = (s) => { const c = cut(s); return Math.abs(c.x - c.y); };
  const round = (s) => apart(s) < 5e-4;
  /* A slice 0.03 mm thick between crossed filters, the table turned to the grain's brightest. */
  const grain = (s) => { const late = apart(s) * 30000; return Lab.parts.mix((l) => Math.sin(Math.PI * late / l) ** 2); };

  function microscope(k, s) {
    const X = 290, Y = 262, a = s.t * D, at = (u, v) => [X + u * Math.cos(a) - v * Math.sin(a), Y - u * Math.sin(a) - v * Math.cos(a)];
    /* the light, from the lamp to the eye */
    k.line([[X, 420], [X, 96]], k.gold, 5); k.arrow(X, 402, X, 372, k.gold, 5);
    k.dot(X, 430, 16, k.gold); k.text("lamp", X + 28, 437, { c: k.soft, size: 18 });
    const filter = (y, name) => { k.box(X - 66, y - 7, 132, 14, k.cyan, 0.55); k.line([[X - 66, y - 7], [X + 66, y - 7], [X + 66, y + 7], [X - 66, y + 7], [X - 66, y - 7]], k.ink, 1.5); k.text(name, X - 76, y + 6, { align: "right", c: k.soft, size: 18 }); };
    filter(346, "first filter"); filter(166, "crossed filter");
    k.box(X - 20, 76, 40, 44, k.ink, 0.8); k.box(X - 30, 62, 60, 14, k.ink, 0.8); k.text("eyepiece", X + 40, 98, { c: k.soft, size: 18 });
    /* the tilting table and the slice on it */
    k.line([at(-104, -9), at(104, -9)], k.soft, 8);
    const slice = [at(-92, -3), at(92, -3), at(92, 9), at(-92, 9)]; k.area(slice, k.violet, 0.35); k.line([...slice, slice[0]], k.ink, 2);
    k.dot(...at(0, 3), 8, k.gold);
    k.text("slice of rock", 20, 230, { c: k.soft, size: 18 }); k.text("on a tilting table", 20, 252, { c: k.soft, size: 18 });
    /* what the eye sees: the one grain, really coloured, among the others */
    const ring = (r) => Array.from({ length: 61 }, (_, i) => [72 + r * Math.cos(i * Math.PI / 30), 74 + r * Math.sin(i * Math.PI / 30)]);
    k.area(ring(52), "#05060c", 1);
    const G = [[48, 51], [84, 42], [106, 69], [98, 100], [64, 109], [42, 84]]; k.area(G, grain(s), 1); k.line([...G, G[0]], "#8a8fa8", 1.5);
    k.line(ring(52), k.ink, 2.5); k.text("the grain, seen", 72, 150, { align: "center", bold: true, size: 18 });
    const [gx, gy] = at(0, 3); Lab.parts.frame(k, [gx - 15, gy - 15, gx + 15, gy + 15], [470, 56], [470, 416]);
  }

  /* The egg with its unevenness drawn 3 times too large. Adding the same number to all of 1/n² keeps every round cut where it is. */
  function egg(k, s) {
    const b = B(s.m), mean = (b[0] + b[1] + b[2]) / 3, big = b.map((v) => mean + 3 * (v - mean)), size = 1 / Math.sqrt(mean);
    const r = big.map((v) => 1 / Math.sqrt(v) / size), E = tilted(s.m, s.t);
    const cam = k.camera(680, 238, 118, s.yaw, s.pitch), P = (p) => { const [x, y] = cam(...p); return [x, y]; };
    const on = (u, v, w) => [0, 1, 2].map((i) => u * r[0] * E[0][i] + v * r[1] * E[1][i] + w * r[2] * E[2][i]);
    k.box(470, 56, 420, 360, k.paper); k.line([[470, 56], [890, 56], [890, 416], [470, 416], [470, 56]], k.ink, 2);
    k.text("the grain’s egg, cut across the light", 680, 38, { align: "center", bold: true, size: 21 });
    k.text("unevenness × 3", 482, 80, { c: k.soft, size: 17 });
    const loop = (f, c, w, dash) => { for (let i = 0; i < 48; i++) { const p = f(i * Math.PI / 24), q = f((i + 1) * Math.PI / 24), near = cam(...p)[2] + cam(...q)[2] > 0; k.g.globalAlpha = near ? 0.9 : 0.3; k.line([P(p), P(q)], c, w, dash); } k.g.globalAlpha = 1; };
    const lightAt = (z) => P([0, 0, z]);
    k.line([lightAt(-1.35), lightAt(0)], k.gold, 5);
    for (const f of [(t) => on(Math.cos(t), Math.sin(t), 0), (t) => on(Math.cos(t), 0, Math.sin(t)), (t) => on(0, Math.cos(t), Math.sin(t))]) loop(f, k.ink, 2);
    if (s.m) for (const h of [-0.6, 0.6]) loop((t) => on(h, 0.8 * Math.cos(t), 0.8 * Math.sin(t)), k.violet, 2, [5, 5]);
    /* the cut through the middle, square to the light */
    const q = six(E, big), cx = 1 / Math.sqrt(q[0]) / size, cy = 1 / Math.sqrt(q[1]) / size;
    const oval = Array.from({ length: 73 }, (_, i) => P([cx * Math.cos(i * Math.PI / 36), cy * Math.sin(i * Math.PI / 36), 0]));
    k.area(oval, k.gold, 0.28); k.line(oval, round(s) ? k.gold : k.ink, round(s) ? 6 : 3);
    const n = cut(s);
    k.line([P([-cx, 0, 0]), P([cx, 0, 0])], k.red, 4); k.line([P([0, -cy, 0]), P([0, cy, 0])], k.cyan, 4);
    k.arrow(...lightAt(0), ...lightAt(1.35), k.gold, 5);
    k.text("light", lightAt(1.35)[0] + 14, lightAt(1.35)[1] + 14, { c: k.ink, size: 18 });
    k.dot(486, 436, 8, k.red); k.text("index " + n.x.toFixed(3), 502, 443, { size: 20, bold: true });
    k.dot(700, 436, 8, k.cyan); k.text("index " + n.y.toFixed(3), 716, 443, { size: 20, bold: true });
    k.text(round(s) ? "a round cut: no double image" : "difference " + apart(s).toFixed(3), 680, 470, { align: "center", bold: round(s), size: 19 });
    k.text(["no order inside: a ball", "flat CO₃ groups lie like the dashed discs", "flat CO₃ groups lie like the dashed discs"][s.m], 680, 406, { align: "center", c: k.soft, size: 17 });
  }

  Lab("fig1", { h: 480, turn: true, label: "A slice of rock under a microscope, and the egg shape of one grain with its cut across the light",
    say: (s) => "A grain of " + CRYSTAL[s.m].name + ", tilted " + s.t + " degrees. " + (round(s) ? "The cut is round, there is one speed, and the grain is dark." : "The two indices are " + cut(s).x.toFixed(3) + " and " + cut(s).y.toFixed(3) + ", and the grain shows a colour."),
    find: [["Find a tilt where the calcite grain goes dark.", (s) => s.m === 1 && round(s)], ["Find both tilts where the aragonite grain goes dark.", (s) => !!(s.hit && s.hit[0] && s.hit[1])]],
    controls: [{ name: "m", label: "Grain", options: ["Glass", "Calcite", "Aragonite"], value: 1 },
      { name: "t", label: "Tilt of the table", min: -40, max: 40, step: 0.5, value: 0, show: (v) => String(v).replace("-", "−") + "°" }],
    change(s, name) { s.yaw = s.yaw ?? 0.45; s.pitch = s.pitch ?? 0.32; if (!name) s.hit = [false, false]; else if (s.m === 2 && round(s)) s.hit[s.t < 0 ? 0 : 1] = true; },
    draw(k, s) { microscope(k, s); egg(k, s); } });

  /* ---- fig2: every direction of light, coloured by how far apart its two indices are ---- */
  const LOW = 1.530, HIGH = 1.685, MOST = 0.172;
  const axesOf = (s) => (s.m === 0 ? [1.52, 1.52, 1.52] : s.m === 1 ? [1.486, 1.658, 1.658] : [LOW, s.n2, HIGH]);
  const ALONG = [[0, 0, 1], [0, 1, 0], [1, 0, 0]];                      // axis 1, the lowest index, upright
  function split(n, u) {
    const b = n.map((v) => 1 / (v * v)), ref = Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let p = [u[1] * ref[2] - u[2] * ref[1], u[2] * ref[0] - u[0] * ref[2], u[0] * ref[1] - u[1] * ref[0]];
    const L = Math.hypot(...p); p = p.map((v) => v / L);
    const q = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]];
    const form = (a, c) => b.reduce((s, v, i) => s + v * a.reduce((t, x, j) => t + x * ALONG[i][j], 0) * c.reduce((t, x, j) => t + x * ALONG[i][j], 0), 0);
    const aa = form(p, p), cc = form(q, q), ac = form(p, q), m = (aa + cc) / 2, r = Math.hypot((aa - cc) / 2, ac);
    return 1 / Math.sqrt(m - r) - 1 / Math.sqrt(m + r);
  }
  const STOPS = [[14, 16, 34], [104, 84, 214], [255, 224, 138]];
  const heat = (v) => { const t = Math.min(1, Math.sqrt(Math.max(0, v) / MOST)) * 2, i = Math.min(1, Math.floor(t)), u = t - i; return `rgb(${[0, 1, 2].map((c) => Math.round(STOPS[i][c] + (STOPS[i + 1][c] - STOPS[i][c]) * u))})`; };
  /* The directions with no splitting: the angle from axis 3, towards axis 1, and its mirror image. */
  const angleV = (n) => { const b = n.map((v) => 1 / (v * v)); return Math.atan2(Math.sqrt(Math.max(0, b[0] - b[1])), Math.sqrt(Math.max(0, b[1] - b[2]))); };
  const lines = (s) => { const n = axesOf(s); if (n[2] - n[0] < 1e-9) return []; const V = angleV(n);
    if (V < 1e-3) return [[0, 0, 1]].map(() => [ALONG[2][0], ALONG[2][1], ALONG[2][2]]);
    if (V > Math.PI / 2 - 1e-3) return [ALONG[0]];
    return [1, -1].map((g) => [0, 1, 2].map((j) => Math.cos(V) * ALONG[2][j] + g * Math.sin(V) * ALONG[0][j])); };
  const between = (n) => { const V = angleV(n) / D; return Math.min(2 * V, 180 - 2 * V); };

  Lab("fig2", { split: 499, h: 480, turn: true, label: "A ball of directions for light, dark where nothing is seen double",
    say: (s) => { const L = lines(s), n = axesOf(s); return L.length === 0 ? "Every direction is dark: one speed in all of them." : L.length === 1 ? "One line through the ball is dark." : "Two dark lines cross the ball, " + between(n).toFixed(0) + " degrees apart."; },
    find: [["Merge the two dark lines into one.", (s) => s.m === 2 && lines(s).length === 1]],
    controls: [{ name: "m", label: "Crystal", options: ["Glass", "Calcite", "Choose the middle index"], value: 2 },
      { name: "n2", label: "Middle index", min: LOW, max: HIGH, step: 0.005, value: 1.680, show: (v) => (+v).toFixed(3), when: (s) => s.m === 2 }],
    change(s) { s.yaw = s.yaw ?? 0.35; s.pitch = s.pitch ?? 0.3; },
    draw(k, s) {
      const n = axesOf(s), cam = k.camera(270, 240, 150, s.yaw, s.pitch), P = (p) => { const [x, y] = cam(...p); return [x, y]; };
      const at = (la, lo) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
      const L = lines(s), stick = (d, front) => { for (const g of [1, -1]) { const end = d.map((v) => 1.32 * g * v), skin = d.map((v) => g * v); if ((cam(...skin)[2] > 0) === front) { k.line([P(skin), P(end)], k.red, 6); k.dot(...P(end), 7, k.red); } } };
      for (const d of L) stick(d, false);
      const NA = 36, NO = 72;
      for (let i = 0; i < NA; i++) for (let j = 0; j < NO; j++) {
        const a0 = -Math.PI / 2 + Math.PI * i / NA, a1 = a0 + Math.PI / NA, o0 = 2 * Math.PI * j / NO, o1 = o0 + 2 * Math.PI / NO;
        const u = at((a0 + a1) / 2, (o0 + o1) / 2); if (cam(...u)[2] <= -0.02) continue;
        k.area([at(a0, o0), at(a0, o1), at(a1, o1), at(a1, o0)].map((p) => P(p.map((v) => v * 1.003))), heat(split(n, u)), 1);
      }
      k.ring(270, 240, 151.4, k.soft, 1.5);
      for (const d of L) stick(d, true);
      ["1", "2", "3"].forEach((t, i) => { const d = ALONG[i].map((v) => 1.48 * v), [x, y] = P(d); if (Math.hypot(x - 270, y - 240) > 170 || cam(...d)[2] > 0.3) k.text("axis " + t, x, y + 5, { align: "center", c: k.ink, size: 17 }); });
      /* the key and the numbers */
      for (let i = 0; i < 60; i++) k.box(560 + 4 * i, 96, 4.5, 26, heat(MOST * i / 59), 1);
      k.text("difference of the two indices", 680, 78, { align: "center", size: 19 });
      k.text("0", 560, 146, { align: "center", size: 18 }); k.text(MOST, 800, 146, { align: "center", size: 18 });
      k.text("dark: no double image", 560, 172, { c: k.soft, size: 17 });
      k.text("indices along axes 1, 2, 3", 680, 236, { align: "center", c: k.soft, size: 18 });
      k.text(n.map((v) => v.toFixed(3)).join("   "), 680, 268, { align: "center", bold: true, size: 26 });
      k.text(L.length === 0 ? "dark all over" : L.length === 1 ? "one dark line" : "two dark lines", 680, 336, { align: "center", bold: true, size: 26 });
      if (L.length === 2) k.text(between(n).toFixed(0) + "° apart", 680, 370, { align: "center", size: 22 });
    } });
})();
