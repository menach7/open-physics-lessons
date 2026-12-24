(function () {
  "use strict";
  const PI = Math.PI;
  /* A dot on the chart is the echo g = [u, v]; z = [r, x] is what is there, in shares of 50 Ω. */
  const toG = (r, x) => { const d = (r + 1) * (r + 1) + x * x; return [(r * r - 1 + x * x) / d, 2 * x / d]; };
  const toZ = ([u, v]) => { const d = (1 - u) * (1 - u) + v * v; return d < 1e-6 ? null : [(1 - u * u - v * v) / d, 2 * v / d]; };
  const size = (g) => Math.hypot(g[0], g[1]);
  /* going m metres back along the line, towards the source, turns the dot clockwise: once round each metre (half a wave) */
  const back = ([u, v], m) => { const a = Math.atan2(v, u) - 2 * PI * m, s = Math.hypot(u, v); return [s * Math.cos(a), s * Math.sin(a)]; };
  const swing = (g, m) => { const b = back(g, m); return Math.hypot(1 + b[0], b[1]); };      // how far the voltage swings, m metres from the end
  const share = (g) => { const p = 100 * size(g) * size(g); return (p < 0.5 ? "0" : p < 9.95 ? p.toFixed(1) : Math.round(p)) + "%"; };
  const swr = (g) => (size(g) > 0.999 ? "endless" : ((1 + size(g)) / (1 - size(g))).toFixed(size(g) > 0.9 ? 0 : 2));
  const looks = (z) => {
    if (!z || Math.hypot(z[0], z[1]) > 40) return "an open end";
    const r = Math.round(50 * z[0]), x = Math.round(50 * z[1]);
    if (!r && !x) return "a short";
    return (r ? r + " Ω" : "") + (r && x ? " and " : "") + (x > 0 ? "coil " + x + " Ω" : x < 0 ? "capacitor " + -x + " Ω" : "");
  };
  const ohms = (v) => (+v === 0 ? "none" : +v > 0 ? "coil, " + v + " Ω" : "capacitor, " + -v + " Ω");

  /* The chart, the same in all three figures: circles of equal resistance, arcs of equal reactance, and its landmarks. */
  function smith(k, cx, cy, R) {
    const P = ([u, v]) => [cx + R * u, cy - R * v];
    for (const r of [0.2, 0.5, 1, 2, 5]) k.ring(cx + R * r / (1 + r), cy, R / (1 + r), k.line_, 1.2);
    for (const x of [0.2, 0.5, 1, 2, 5]) for (const s of [1, -1]) {
      k.line(arc(P, s * x), k.line_, 1.2);
      const g = toG(0, s * x);      // where the arc meets the rim: its number stands just outside
      k.text((s < 0 ? "−" : "") + x, cx + 1.07 * R * g[0], cy - 1.07 * R * g[1] + 5 - 3 * Math.sign(g[1]) * (Math.abs(g[1]) > 0.9), { align: g[0] < -0.3 ? "right" : g[0] > 0.3 ? "left" : "center", c: k.soft, size: 14 });
    }
    k.line([P([-1, 0]), P([1, 0])], k.line_, 1.2); k.ring(cx, cy, R, k.ink, 1.8);
    for (const r of [0.2, 0.5, 1, 2, 5]) k.text(String(r), P(toG(r, 0))[0] + 3, cy + 15, { c: k.soft, size: 13 });
    k.text("open", cx + R + 10, cy + 5, { size: 15, bold: true });
    k.text("short", cx - R - 10, cy + 5, { align: "right", size: 15, bold: true });
    k.text("coil", cx - 0.86 * R - 10, cy - 0.66 * R, { align: "right", size: 15, bold: true });
    k.text("capacitor", cx - 0.86 * R - 10, cy + 0.7 * R, { align: "right", size: 15, bold: true });
    k.ring(cx, cy, 4, k.ink, 1.5);
    return P;
  }
  const middle = (k, cx, cy) => { k.box(cx - 68, cy - 22, 61, 18, k.paper, 0.9); k.text("no echo", cx - 10, cy - 8, { align: "right", size: 14, bold: true }); };      // drawn over the paths, under the dots
  const arc = (P, x) => Array.from({ length: 61 }, (_, i) => P(i < 60 ? toG(i / (60 - i), x) : [1, 0]));      // equal reactance x, from no resistance to endless
  const turn = (P, g, m) => Array.from({ length: 101 }, (_, i) => P(back(g, m * i / 100)));                  // the walk of m metres
  const head = (k, pts, c) => { const n = pts.length - 1; let i = n - 1; while (i > 0 && Math.hypot(pts[n][0] - pts[i][0], pts[n][1] - pts[i][1]) < 9) i--; if (Math.hypot(pts[n][0] - pts[i][0], pts[n][1] - pts[i][1]) >= 9) k.arrow(pts[i][0], pts[i][1], pts[n][0], pts[n][1], c, 3); };

  /* a coil or a capacitor in a horizontal wire, from x0 to x0 + 36 */
  function part(k, x0, y, X) {
    if (X > 0) for (let j = 0; j < 3; j++) k.line(Array.from({ length: 13 }, (_, n) => [x0 + 12 * j + 6 * (1 - Math.cos(PI * n / 12)), y - 9 * Math.sin(PI * n / 12)]), k.ink, 2.5);
    else if (X < 0) { k.line([[x0, y], [x0 + 13, y]], k.ink, 2.5); for (const q of [13, 23]) k.line([[x0 + q, y - 13], [x0 + q, y + 13]], k.ink, 3); k.line([[x0 + 23, y], [x0 + 36, y]], k.ink, 2.5); }
    else k.line([[x0, y], [x0 + 36, y]], k.ink, 2.5);
  }
  /* the source, the line up to x = 300, and the end: a resistor and one part, joined back to the line's other side */
  function circuit(k, Y, R, X) {
    k.line([[10, Y - 22], [50, Y - 22], [50, Y + 22], [10, Y + 22], [10, Y - 22]], k.ink, 2);
    k.text("100", 30, Y - 3, { align: "center", size: 14 }); k.text("MHz", 30, Y + 14, { align: "center", size: 14 });
    k.line([[50, Y - 9], [318, Y - 9]], k.gold, 3); k.line([[50, Y + 14], [318, Y + 14]], k.soft, 3);
    k.line([[318, Y - 9], [354, Y - 9], [354, Y - 1], [318, Y - 1], [318, Y - 17], [354, Y - 17], [354, Y - 9]], k.ink, 2);
    k.line([[354, Y - 9], [366, Y - 9]], k.ink, 2.5); part(k, 366, Y - 9, X); k.line([[402, Y - 9], [414, Y - 9], [414, Y + 14], [318, Y + 14]], k.ink, 2.5);
    k.text(R + " Ω", 330, Y + 36, { align: "center", size: 15 });
    if (X) k.text(Math.abs(X) + " Ω", 390, Y + 36, { align: "center", size: 15 });
  }

  /* ---- fig1: read it ---- */
  Lab("fig1", { h: 472, foot: true, label: "A fifty ohm line with a resistor and a coil or capacitor at its end and a probe on it, how far the voltage swings along the line, and the Smith chart with one dot for the end and one for the place looked at",
    say: (s) => { const g = back(toG(+s.R / 50, +s.X / 50), +s.d); return (+s.d).toFixed(2) + " metres from the end the line looks like " + looks(toZ(g)) + "; " + share(g) + " of the power comes back."; },
    find: [["Put the end in the middle of the chart.", (s) => size(toG(+s.R / 50, +s.X / 50)) < 0.02],
      ["With 100 Ω and a coil of 50 Ω, walk to where the line looks like 50 Ω and a capacitor.", (s) => +s.R === 100 && +s.X === 50 && Math.abs(+s.d - 0.25) < 0.011]],
    controls: [{ name: "R", label: "Resistance", min: 0, max: 250, step: 5, value: 100, show: (v) => v + " Ω" },
      { name: "X", label: "Coil or capacitor", min: -150, max: 150, step: 5, value: 50, show: ohms },
      { name: "d", label: "From the end", min: 0, max: 1, step: 0.01, value: 0, show: (v) => (+v).toFixed(2) + " m" }],
    draw(k, s) {
      const R = +s.R, X = +s.X, d = +s.d, end = toG(R / 50, X / 50), here = back(end, d), z = toZ(here), Y = 96, px = 300 - 250 * d;
      circuit(k, Y, R, X);
      k.line([[px, Y - 34], [px, Y - 10]], k.red, 2.5); k.box(px - 10, Y - 46, 20, 12, k.red); k.text("probe", px, Y - 54, { align: "center", c: k.red, size: 15, bold: true });
      const p = k.plot({ x: 50, y: 188, w: 250, h: 190, xr: [1, 0], yr: [0, 2.15], xt: [1, 0.5, 0], yt: [0, 1, 2], xl: "from the end (m)", yl: "how far it swings" });
      k.line(Array.from({ length: 201 }, (_, i) => [p.X(i / 200), p.Y(swing(end, i / 200))]), k.ink, 3);
      k.line([[p.X(d), p.Y(0)], [p.X(d), p.Y(2.15)]], k.soft, 1.5); k.dot(p.X(d), p.Y(swing(end, d)), 6, k.red);
      const cx = 668, cy = 236, r = 168, P = smith(k, cx, cy, r);
      k.text("large dot: the end", 470, 26, { size: 15, bold: true }); k.text("small red dot: here", 882, 26, { align: "right", c: k.red, size: 15, bold: true });
      k.text("clockwise: towards the source", cx, cy + r + 46, { align: "center", c: k.soft, size: 15 });
      if (size(end) > 0.02) k.line(Array.from({ length: 121 }, (_, i) => { const a = 2 * PI * i / 120; return P([size(end) * Math.cos(a), size(end) * Math.sin(a)]); }), k.soft, 1.5, [5, 5]);
      if (z && Math.hypot(z[0], z[1]) <= 40) { k.ring(cx + r * z[0] / (1 + z[0]), cy, r / (1 + z[0]), k.cyan, 2.5); if (Math.abs(z[1]) > 0.005) k.line(arc(P, z[1]), k.gold, 2.5); }
      if (d > 0 && size(end) > 0.02) { const way = turn(P, end, d); k.line(way, k.red, 3.5); head(k, way, k.red); }
      middle(k, cx, cy);
      const a = P(end), b = P(here); k.dot(a[0], a[1], 9, k.ink); k.dot(b[0], b[1], 6, k.red);
      if (z && Math.hypot(z[0], z[1]) <= 40) {
        const x = Math.round(50 * z[1]);
        k.text("circle " + Math.max(0, z[0]).toFixed(1) + " = " + Math.round(50 * z[0]) + " Ω", 30, 462, { c: k.cyan, size: 15, bold: true });
        k.text("arc " + (x ? z[1].toFixed(Math.abs(z[1]) < 0.095 ? 2 : 1) + " = " + (x > 0 ? "coil " : "capacitor ") + Math.abs(x) + " Ω" : "0 = level line"), 210, 462, { c: k.gold, size: 15, bold: true });
      }
      k.foot("here: " + looks(z), "comes back " + share(here), "SWR " + swr(here));
    } });

  /* ---- fig2: stop the echo ---- */
  const END = toG(2, 1);      // 100 Ω and a coil of 50 Ω
  const fixed = (d, Xa) => { const z = toZ(back(END, d)); return { z, g: toG(z[0], z[1] + Xa / 50) }; };
  const value = (X) => (!X ? "nothing put in" : X > 0 ? "a coil of " + Math.round(X / (2 * PI * 0.1)) + " nH" : "a capacitor of " + Math.round(1e4 / (2 * PI * -X)) + " pF");      // at 100 MHz
  Lab("fig2", { h: 472, foot: true, label: "A line ending in a hundred ohms and a coil, with one more coil or capacitor put in series some way back, the swing of the voltage along the line, and the way walked on the Smith chart",
    say: (s) => { const f = fixed(+s.d, +s.a); return (+s.a ? "With " + value(+s.a) + " put in " + (+s.d).toFixed(2) + " metres from the end, " : "With nothing put in, ") + share(f.g) + " of the power comes back."; },
    find: [["Bring the echo to nothing with a coil.", (s) => +s.a > 0 && share(fixed(+s.d, +s.a).g) === "0%"],
      ["Do it with a capacitor.", (s) => +s.a < 0 && share(fixed(+s.d, +s.a).g) === "0%"]],
    controls: [{ name: "d", label: "1. Go back", min: 0, max: 1, step: 0.01, value: 0, show: (v) => (+v).toFixed(2) + " m" },
      { name: "a", label: "2. Put in series", min: -150, max: 150, step: 5, value: 0, show: ohms }],
    draw(k, s) {
      const d = +s.d, Xa = +s.a, f = fixed(d, Xa), Y = 96, span = 1.5, X = (m) => 300 - 250 * m / span, at = X(d);
      circuit(k, Y, 100, 50);
      if (Xa) { k.box(at - 18, Y - 22, 36, 26, k.paper); part(k, at - 18, Y - 9, Xa); k.text("put in", at, Y - 46, { align: "center", c: k.violet, size: 15, bold: true }); }
      else { k.line([[at, Y - 18], [at, Y]], k.violet, 4); k.text("here", at, Y - 46, { align: "center", c: k.violet, size: 15, bold: true }); }
      /* each stretch swings as its own two waves; the wave that goes in is what the part lets through */
      const scale = Math.sqrt(Math.max(0, 1 - size(f.g) ** 2) / (1 - size(END) ** 2));
      const p = k.plot({ x: 50, y: 188, w: 250, h: 190, xr: [span, 0], yr: [0, 2.15], xt: [1.5, 1, 0.5, 0], yt: [0, 1, 2], xl: "from the end (m)", yl: "how far it swings" });
      k.line(Array.from({ length: 101 }, (_, i) => { const m = d * i / 100; return [p.X(m), p.Y(scale * swing(END, m))]; }), k.ink, 3);
      k.line(Array.from({ length: 151 }, (_, i) => { const m = d + (span - d) * i / 150; return [p.X(m), p.Y(swing(f.g, m - d))]; }), k.violet, 3.5);
      k.line([[p.X(d), p.Y(0)], [p.X(d), p.Y(2.15)]], k.violet, 1.5, [5, 5]);
      const cx = 668, cy = 236, r = 168, P = smith(k, cx, cy, r);
      k.text("large dot: the end", 470, 26, { size: 15, bold: true }); k.text("red: step 1", 712, 26, { align: "center", c: k.red, size: 15, bold: true }); k.text("violet: step 2", 882, 26, { align: "right", c: k.violet, size: 15, bold: true });
      k.text("clockwise: towards the source", cx, cy + r + 46, { align: "center", c: k.soft, size: 15 });
      k.line(Array.from({ length: 121 }, (_, i) => { const a = 2 * PI * i / 120; return P([size(END) * Math.cos(a), size(END) * Math.sin(a)]); }), k.soft, 1.5, [5, 5]);
      k.ring(cx + r * f.z[0] / (1 + f.z[0]), cy, r / (1 + f.z[0]), k.cyan, 2.5);
      if (d > 0) { const way = turn(P, END, d); k.line(way, k.red, 3.5); head(k, way, k.red); }
      if (Xa) { const way = Array.from({ length: 81 }, (_, i) => P(toG(f.z[0], f.z[1] + Xa / 50 * i / 80))); k.line(way, k.violet, 4.5); head(k, way, k.violet); }
      middle(k, cx, cy);
      const a = P(END), b = P(back(END, d)), c = P(f.g); k.dot(a[0], a[1], 9, k.ink); k.dot(b[0], b[1], 7, k.red); if (Xa) k.dot(c[0], c[1], 6, k.violet);
      k.foot("comes back " + share(f.g), "there: " + looks(f.z), value(Xa));
    } });

  /* ---- fig3: read an aerial: the thin wire of the lesson before last, 1.44 m, on a 50 Ω cable ---- */
  const EULER = 0.5772156649, ETA = 376.73, A = 0.001, C = 299.792, L = 1.44;
  const simp = (fn, a, b) => { const n = 160, h = (b - a) / n; let s = fn(a) + fn(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * fn(a + i * h); return s * h / 3; };
  const Si = (x) => simp((t) => (t ? Math.sin(t) / t : 1), 0, x);
  const Ci = (x) => EULER + Math.log(x) + simp((t) => (t ? (Math.cos(t) - 1) / t : 0), 0, x);
  const memo = new Map();
  function aerial(f) {      // [R, X] in ohms at f MHz
    if (memo.has(f)) return memo.get(f);
    const k = 2 * PI * f / C, kl = k * L, s2 = Math.pow(Math.sin(kl / 2), 2), si = Si(kl), si2 = Si(2 * kl), ci = Ci(kl), ci2 = Ci(2 * kl);
    const Rm = ETA / (2 * PI) * (EULER + Math.log(kl) - ci + 0.5 * Math.sin(kl) * (si2 - 2 * si) + 0.5 * Math.cos(kl) * (EULER + Math.log(kl / 2) + ci2 - 2 * ci));
    const Xm = ETA / (4 * PI) * (2 * si + Math.cos(kl) * (2 * si - si2) - Math.sin(kl) * (2 * ci - ci2 - Ci(2 * k * A * A / L)));
    const out = [Rm / s2, Xm / s2]; memo.set(f, out); return out;
  }
  const dot3 = (f) => { const [R, X] = aerial(f); return toG(R / 50, X / 50); };
  const comes = (f) => size(dot3(f)) ** 2;
  let trace = null;
  Lab("fig3", { h: 420, foot: true, label: "The curve of an aerial on the Smith chart from 80 to 120 megahertz, and beside it the share of power that comes back at each frequency",
    say: (s) => { const [R, X] = aerial(+s.f); return "At " + s.f + " megahertz the aerial looks like " + looks([R / 50, X / 50]) + " and " + share(dot3(+s.f)) + " of the power comes back."; },
    find: [["Find the frequency where the aerial is best tuned.", (s) => Math.abs(+s.f - 100) < 0.6],
      ["Go to both ends of the band where the SWR is under 2.", (s) => (s.seen || []).length > 0 && Math.min(...s.seen) <= 97 && Math.max(...s.seen) >= 103.5]],
    controls: [{ name: "f", label: "Frequency", min: 80, max: 120, step: 0.5, value: 90, show: (v) => v + " MHz" }],
    change: (s, name) => { if (name === "") s.seen = []; if (comes(+s.f) < 1 / 9) (s.seen || (s.seen = [])).push(+s.f); },
    draw(k, s) {
      const f = +s.f, [R, X] = aerial(f), g = dot3(f), cx = 236, cy = 214, r = 150, P = smith(k, cx, cy, r);
      if (!trace) trace = Array.from({ length: 161 }, (_, i) => dot3(80 + i / 4));
      k.line(Array.from({ length: 121 }, (_, i) => { const a = 2 * PI * i / 120; return P([Math.cos(a) / 3, Math.sin(a) / 3]); }), k.soft, 1.5, [5, 5]);
      k.line(trace.map(P), k.violet, 3.5);
      for (const m of [80, 90, 100, 110, 120]) {      // each mark's number stands on the inner side of the curve, clear of it
        const q = P(dot3(m)), o = P([0.5, 0]), away = Math.hypot(o[0] - q[0], o[1] - q[1]);
        const at = m === 100 ? [q[0] - 12, q[1] - 12] : [q[0] + 19 * (o[0] - q[0]) / away - (m === 110 ? 7 : 0), q[1] + 19 * (o[1] - q[1]) / away + (m === 120 ? 13 : 5)];      // 100 sits above the level line, off the chart's numbers
        k.dot(q[0], q[1], 4, k.violet); k.text(String(m), at[0], at[1], { align: "center", c: k.violet, size: 14, bold: true });
      }
      middle(k, cx, cy);
      const q = P(g); k.dot(q[0], q[1], 8, k.red);
      k.text("dashed: SWR 2", cx, 412, { align: "center", c: k.soft, size: 15 });
      const p = k.plot({ x: 510, y: 62, w: 360, h: 290, xr: [80, 120], yr: [0, 100], xt: [80, 90, 100, 110, 120], yt: [0, 25, 50, 75, 100], xl: "frequency (MHz)", yl: "power that comes back (%)" });
      k.line([[p.X(80), p.Y(100 / 9)], [p.X(120), p.Y(100 / 9)]], k.soft, 1.5, [5, 5]);
      k.line(trace.map((t, i) => [p.X(80 + i / 4), p.Y(100 * size(t) ** 2)]), k.violet, 3.5);
      k.dot(p.X(f), p.Y(100 * comes(f)), 8, k.red);
      k.foot(looks([R / 50, X / 50]), "comes back " + share(g), "SWR " + swr(g));
    } });
})();
