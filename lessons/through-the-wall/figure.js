(function () {
  "use strict";
  const Q = 5.12317, V = 5;                                         // sqrt(2m)/hbar in 1/(nm sqrt(eV)); wall height in eV
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], inv = ([a, b]) => { const n = a * a + b * b; return [a / n, -b / n]; }, cis = (u) => [Math.cos(u), Math.sin(u)];
  function wave(E, a) {
    const k = Q * Math.sqrt(E), qq = Q * Q * (V - E), q = Math.sqrt(Math.abs(qq)), C = (u) => (qq > 0 ? Math.cosh(q * u) : Math.cos(q * u)), S = (u) => (q < 1e-6 ? u : (qq > 0 ? Math.sinh(q * u) : Math.sin(q * u)) / q);
    const te = inv([C(a), (qq - k * k) / k * S(a) / 2]), r0 = mul(te, [C(a), -k * S(a)]), r = [r0[0] - 1, r0[1]];   // te = t e^{ika}; works above the wall too
    return { T: te[0] ** 2 + te[1] ** 2, at(x) {
      if (x < 0) { const b = mul(r, cis(-k * x)), c = cis(k * x); return [b[0] + c[0], b[1] + c[1]]; }
      return x > a ? mul(te, cis(k * (x - a))) : mul(te, [C(x - a), k * S(x - a)]);
    } };
  }
  const XS = Array.from({ length: 421 }, (_, i) => -1.87 + i * 3.9 / 420), wide = 0.34, x0 = -1.05;
  function lump(s) {                                                 // one electron: many energies round the chosen one, each solved exactly
    const k0 = Q * Math.sqrt(s.E); s.parts = []; let all = 0, over = 0;
    for (let i = -24; i <= 24; i++) { const k = k0 + i * 0.32; if (k < 0.3) continue; const E = (k / Q) ** 2, w = wave(E, s.a), g = Math.exp(-(((k - k0) * wide) ** 2)); all += g * g; if (E > V) over += g * g; s.parts.push([E, XS.map((x) => mul(w.at(x), mul([g, 0], cis(-k * x0))))]); }
    s.above = over / all; s.norm = 1; const P = shape(s, 0); s.norm = 1 / Math.sqrt(P.reduce((a, [u, v]) => a + u * u + v * v, 0) * 3.9 / 420);
  }
  const shape = (s, T) => { const P = XS.map(() => [0, 0]); for (const [E, f] of s.parts) { const c = Math.cos(E * T), d = -Math.sin(E * T); for (let i = 0; i < P.length; i++) { P[i][0] += f[i][0] * c - f[i][1] * d; P[i][1] += f[i][0] * d + f[i][1] * c; } } return P.map(([u, v]) => [u * s.norm, v * s.norm]); };
  const say = (T) => (T > 0.1 ? (100 * T).toFixed(0) + "% get through" : "about 1 in " + Number((1 / T).toPrecision(2)).toLocaleString("en") + " get through");
  Lab("fig1", { h: 460, animate: true, label: "A wave meets a wall and a little goes through",
    say: (s) => (s.one ? "One electron as a lump, sent at the wall again and again. Part of it turns back and part goes on. About " + Math.round(100 * s.above) + "% of it has more energy than the wall. " : "") + "Wall 5 electronvolts high and " + s.a.toFixed(2) + " nanometres thick. Electron energy " + s.E.toFixed(2) + " electronvolts. The wave fades inside the wall, and " + say(wave(s.E, s.a).T) + ".",
    find: [["Let at least half through with an energy of 3 eV.", (s) => Math.abs(s.E - 3) < 0.06 && wave(s.E, s.a).T >= 0.5], ["Let fewer than one in a million through.", (s) => wave(s.E, s.a).T < 1e-6]],
   
    init(s) { s.T = 0; }, step(s, dt) { s.T += 0.75 * dt; if (s.T > 5.2) s.T = 0; }, change(s) { s.T = 0; lump(s); },
    controls: [{ name: "one", options: ["A steady stream", "One electron"], value: 0 }, { name: "E", label: "Energy", min: 0.5, max: 4.9, step: 0.05, value: 3, show: (v) => v.toFixed(2) + " eV" },
      { name: "a", label: "Thickness", min: 0.02, max: 1, step: 0.01, value: 0.2, show: (v) => v.toFixed(2) + " nm" }],
    draw(k, s, t) {
      const w = wave(s.E, s.a), X = (x) => 430 + x * 230, y = 235, A = 62, xs = Array.from({ length: 701 }, (_, i) => -1.87 + i * 3.9 / 700);
      k.box(X(0), 104, s.a * 230, 306, k.ink, 0.22);
      /* what such a wall can be: a narrow empty gap between two pieces of metal, lined up with the wall */
      for (const [l, r] of [[0, X(0)], [X(s.a), 900]]) k.box(l, 74, r - l, 30, Lab.parts.copper.c, 0.55);
      k.line([[0, 74], [X(0), 74], [X(0), 104], [0, 104]], k.soft, 1.5); k.line([[900, 74], [X(s.a), 74], [X(s.a), 104], [900, 104]], k.soft, 1.5);
      k.text("metal", X(0) - 14, 95, { align: "right", size: 18 }); k.text("metal", 886, 95, { align: "right", size: 18 }); k.text("empty gap", X(s.a / 2), 130, { align: "center", size: 18, c: k.soft });
      if (s.one) {
        const P = shape(s, s.T), h = P.map(([u, v]) => u * u + v * v), over = h.reduce((q, v, i) => q + (XS[i] > s.a ? v : 0), 0) * 3.9 / 420; k.line([[0, y], [900, y]], k.line_, 1.5);
        const edge = h.map((v) => 78 * Math.sqrt(v)); k.area([...XS.map((x, i) => [X(x), y - edge[i]]), ...XS.map((x, i) => [X(x), y + edge[i]]).reverse()], k.cyan, 0.28); k.line(XS.map((x, i) => [X(x), y - 78 * P[i][0]]), k.violet, 3.5);
        k.text(Math.round(100 * over) + "% of the lump is behind the wall", 24, 34, { bold: true }); k.text(Math.round(100 * s.above) + "% of it has an energy above the wall", 24, 62, { c: k.soft, size: 18 }); k.text("5 eV wall", X(s.a / 2), 442, { align: "center", c: k.soft, size: 18 }); k.text("time " + (0.6582 * s.T).toFixed(1) + " fs", 880, 34, { align: "right", c: k.soft }); return;
      }
      k.area([[X(xs[0]), 410], ...xs.map((x) => { const [p, q] = w.at(x); return [X(x), 410 - 22 * (p * p + q * q)]; }), [X(xs[700]), 410]], k.cyan, 0.45);
      const f = cis(-3 * t); k.line([[0, y], [900, y]], k.line_, 1.5);
      k.line(xs.map((x) => [X(x), y - A * mul(w.at(x), f)[0]]), k.violet, 3.5);
      k.text(say(w.T), 24, 34, { bold: true }); k.text("5 eV wall", X(s.a / 2), 442, { align: "center", c: k.soft, size: 18 }); k.arrow(24, 60, 104, 60, k.soft, 3);
    } });

  Lab("fig2", { h: 440, label: "A tunnelling microscope: its tip over a metal surface, the gap enlarged, and the current against the gap",
    say: (s) => "Gap " + s.d.toFixed(2) + " nanometres, work function " + s.phi.toFixed(1) + " electronvolts. The current is ten to the power " + (-2 * Q * Math.sqrt(s.phi) * (s.d - 0.3) / Math.LN10).toFixed(1) + " of its value at 0.3 nanometres.",
    find: [["Find a gap where the current has dropped a million times.", (s) => Math.abs(2 * Q * Math.sqrt(s.phi) * (s.d - 0.3) / Math.LN10 - 6) < 0.1]],
   
    controls: [{ name: "d", label: "Gap", min: 0.3, max: 1.2, step: 0.01, value: 0.5, show: (v) => v.toFixed(2) + " nm" },
      { name: "phi", label: "Work function", min: 3, max: 6, step: 0.1, value: 4.5, show: (v) => v.toFixed(1) + " eV" }],
    draw(k, s) {
      const kap = Q * Math.sqrt(s.phi), lg = (d) => -2 * kap * (d - 0.3) / Math.LN10, metal = Lab.parts.copper.c, W = "#8a8f9e";
      const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
      /* the set-up: the tip over the surface, a battery and a current meter. The tip's gap is drawn far too wide. */
      const X0 = 150, floor = 268, end = floor - 6 - 20 * s.d;
      k.line([[X0, 70], [26, 70], [26, 372], [50, 372]], k.soft, 3); k.line([[144, 372], [176, 372]], k.soft, 3); k.line([[244, 372], [262, 372], [262, floor + 40]], k.soft, 3);
      const tip = [[X0 - 30, 70], [X0 + 30, 70], [X0 + 30, end - 96], [X0 + 4, end], [X0 - 4, end], [X0 - 30, end - 96]];
      k.area(tip, W, 1); k.line([...tip, tip[0]], k.ink, 1.5);
      k.box(50, floor, 230, 40, metal, 0.45); for (let i = 0; i < 19; i++) Lab.parts.atom(k, 56 + 12 * i, floor, 6, metal);
      Lab.parts.battery(k, 97, 372, "battery"); Lab.parts.meter(k, 210, 372, 34, 1 + lg(s.d) / 10);
      name("tip", X0 - 44, 150, { align: "right" }); name("metal surface", 165, floor + 32, { c: k.ink }); name("current meter", 210, 428);
      /* a real enlargement: the last atoms of the tip and the surface below them, 1 nm as 100 units, atoms 0.26 nm across */
      const cx = 420, cy = 215, R = 112, r = 13, U = 100, gap = s.d * U, base = cy + 82, apex = base - r - gap - r;      // middles of the lowest atoms
      const disc = Array.from({ length: 65 }, (_, i) => [cx + R * Math.cos(2 * Math.PI * i / 64), cy + R * Math.sin(2 * Math.PI * i / 64)]);
      Lab.parts.frame(k, [X0 - 14, end - 12, X0 + 14, floor + 10], [cx - R * 0.55, cy - R * 0.835], [cx - R * 0.55, cy + R * 0.835]);
      k.area(disc, k.paper);
      k.g.save(); k.g.beginPath(); k.g.arc(cx, cy, R, 0, 7); k.g.clip();
      const fade = (z) => 0.7 * Math.exp(-kap * z / U), LONG = 60;                  // the wave outside the metal, z units from an atom's edge
      k.shade(cx - R, base - r - LONG, 2 * R, LONG, k.violet, (u) => fade((1 - u) * LONG), 60, { down: true });
      for (let j = 0; j < 6; j++) for (let i = 0; i <= j; i++) Lab.parts.atom(k, cx + (i - j / 2) * 2 * r, apex - j * 1.75 * r, r - 0.5, W);
      for (let j = 0; j < 3; j++) for (let i = -6; i <= 6; i++) Lab.parts.atom(k, cx + (i + (j % 2) / 2) * 2 * r, base + j * 1.75 * r, r - 0.5, metal);
      k.line([[cx + 40, apex + r], [cx + 40, base - r]], k.ink, 2); for (const y of [apex + r, base - r]) k.line([[cx + 34, y], [cx + 46, y]], k.ink, 2);
      k.g.restore();
      k.ring(cx, cy, R, k.ink, 2);
      name("the gap, enlarged", cx, cy - R - 16, { bold: true, c: k.ink });
      name("gap " + s.d.toFixed(2) + " nm", cx, cy + R + 28, { c: k.ink });
      /* the current against the gap */
      k.line([[566, 8], [894, 8], [894, 412], [566, 412], [566, 8]], k.soft, 1.5);
      k.text("current through the gap", 582, 36, { bold: true });
      const p = k.plot({ x: 624, y: 92, w: 246, h: 206, xr: [0.3, 1.2], yr: [-10, 0], xl: "gap (nm)", xt: [0.3, 0.6, 0.9, 1.2], yt: [-10, -8, -6, -4, -2, 0] });
      name("as a power of ten; 0 at 0.3 nm", 582, 66, { align: "left" });
      p.curve(lg); k.dot(p.X(s.d), p.Y(lg(s.d)), 8);
      k.text("0.1 nm further away:", 582, 370); k.text((1 / 10 ** (lg(s.d + 0.1) - lg(s.d))).toFixed(1) + " times less", 582, 398, { bold: true, size: 24 });
    } });
})();
