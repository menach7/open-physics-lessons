(function () {
  "use strict";
  const PI = Math.PI, EULER = 0.5772156649, ETA = 376.73, A = 0.001, C = 299.792;      // A: radius of the wire in m; C: m for each MHz
  const simp = (f, a, b) => { const n = 160, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  const Si = (x) => simp((t) => (t ? Math.sin(t) / t : 1), 0, x);
  const Ci = (x) => EULER + Math.log(x) + simp((t) => (t ? (Math.cos(t) - 1) / t : 0), 0, x);
  /* a thin wire of length L (m) fed in its middle at f (MHz), by the method of the induced voltage */
  const memo = new Map();
  function wire(L, f) {
    const key = L.toFixed(2) + " " + f; if (memo.has(key)) return memo.get(key);
    const k = 2 * PI * f / C, kl = k * L, s2 = Math.max(1e-4, Math.pow(Math.sin(kl / 2), 2)), si = Si(kl), si2 = Si(2 * kl), ci = Ci(kl), ci2 = Ci(2 * kl);
    const Rm = ETA / (2 * PI) * (EULER + Math.log(kl) - ci + 0.5 * Math.sin(kl) * (si2 - 2 * si) + 0.5 * Math.cos(kl) * (EULER + Math.log(kl / 2) + ci2 - 2 * ci));
    const Xm = ETA / (4 * PI) * (2 * si + Math.cos(kl) * (2 * si - si2) - Math.sin(kl) * (2 * ci - ci2 - Ci(2 * k * A * A / L)));
    const R = Rm / s2, X = Xm / s2, share = 4 * 73 * R / ((R + 73) * (R + 73) + X * X);      // share of what a 73 ohm radio can give
    const out = { share, I: Math.min(1.4, Math.sqrt(share * 73 / Math.max(Rm, 1e-6))), k };
    memo.set(key, out); return out;
  }
  const curves = new Map();
  const curve = (L) => { const key = L.toFixed(2); if (!curves.has(key)) curves.set(key, Array.from({ length: 151 }, (_, i) => wire(L, 50 + i).share)); return curves.get(key); };
  const metres = (v) => v.toFixed(2) + " m";

  Lab("fig1", { h: 500, foot: true, animate: true, label: "A radio with its aerial, waves running out to a second aerial with a meter; below, the electrons moving in the wire, and how much goes out at each frequency",
    say: (s) => "An aerial " + metres(+s.L) + " long at " + s.f + " megahertz sends out " + Math.round(100 * wire(+s.L, +s.f).share) + " percent of what the radio can give.",
    find: [["Tune the aerial to 100 MHz: find the length that sends out most.", (s) => +s.f === 100 && wire(+s.L, 100).share >= 0.95],
      ["Make the aerial about half as long, and find its frequency.", (s) => +s.L <= 0.8 && +s.L >= 0.6 && wire(+s.L, +s.f).share >= 0.95]],
    controls: [{ name: "L", label: "Length", min: 0.1, max: 3, step: 0.01, value: 0.5, show: (v) => metres(+v) },
      { name: "f", label: "Frequency", min: 50, max: 200, step: 1, value: 100, show: (v) => v + " MHz" }],
    draw(k, s, t) {
      const L = +s.L, f = +s.f, w = wire(L, f), lam = C / f, ax = 90, ay = 112, scale = 52, half = L * scale / 2, ph = 5 * t * f / 100;      // the clock follows the frequency, so crests keep one speed
      /* ---- the set-up ---- */
      k.line([[20, ay - 22], [66, ay - 22], [66, ay + 22], [20, ay + 22], [20, ay - 22]], k.ink, 2); k.text("radio", 43, ay + 6, { align: "center", size: 15 });
      k.line([[66, ay], [ax, ay]], k.ink, 2);
      k.line([[ax, ay - 4], [ax, ay - Math.max(5, half)]], k.ink, 4); k.line([[ax, ay + 4], [ax, ay + Math.max(5, half)]], k.ink, 4);
      /* crests run outwards, one wavelength apart on the same scale as the aerial */
      const step = lam * scale, lead = (ph / (2 * PI) % 1) * step;
      for (let r = lead; r < 640; r += step) if (r > 14) {
        const pts = Array.from({ length: 41 }, (_, i) => { const a = -0.62 + 1.24 * i / 40; return [ax + r * Math.cos(a), ay + r * Math.sin(a)]; }).filter(([x, y]) => y > 22 && y < 202);
        if (pts.length > 1) { k.g.globalAlpha = 0.1 + 0.9 * Math.sqrt(w.share) * (1 - r / 900); k.line(pts, k.violet, 3); k.g.globalAlpha = 1; }
      }
      k.line([[760, ay - 38], [760, ay + 38]], k.ink, 4); k.line([[760, ay], [800, ay]], k.ink, 2);
      k.dot(818, ay, 17, k.paper); if (w.share > 0.02) k.dot(818, ay, 17, k.gold, w.share); k.ring(818, ay, 17, k.ink, 2);
      k.text("a far aerial", 800, ay - 52, { align: "center", c: k.soft, size: 15 }); k.text("and lamp", 818, ay + 40, { align: "center", c: k.soft, size: 15 });
      /* ---- in the wire ---- */
      const tip = Math.max(5, half) + 6;      // a narrow frame round the whole aerial
      k.line([[ax - 7, ay - tip], [ax + 7, ay - tip], [ax + 7, ay + tip], [ax - 7, ay + tip], [ax - 7, ay - tip]], k.ink, 1.2);
      k.line([[ax - 7, ay + tip], [20, 214]], k.soft, 1.5); k.line([[ax + 7, ay + tip], [330, 214]], k.soft, 1.5);
      k.line([[20, 214], [330, 214], [330, 494], [20, 494], [20, 214]], k.ink, 1.5);
      const x0 = 130, y0 = 354, H = 112, kl2 = w.k * L / 2, cur = (u) => w.I * Math.sin(kl2 * (1 - Math.abs(u)));      // u: -1 to 1 along the wire
      k.line([[x0, y0 - H], [x0, y0 + H]], k.line_, 16);
      for (let i = -9; i <= 9; i++) { const u = i / 10, a = cur(u); k.dot(x0, y0 - u * H + 9 * a * Math.sin(ph), 4.5, k.cyan); }
      const prof = Array.from({ length: 81 }, (_, i) => { const u = -1 + i / 40; return [x0 + 65 + 55 * cur(u), y0 - u * H]; });
      k.line([[x0 + 65, y0 - H], [x0 + 65, y0 + H]], k.soft, 1); k.line(prof, k.red, 3);
      k.text("the whole wire, enlarged", 322, 486, { align: "right", c: k.soft, size: 14 });
      k.text("electrons", x0 - 16, y0 + 5, { align: "right", c: k.cyan, size: 15, bold: true });
      k.text("current", x0 + 65, y0 - H - 8, { align: "center", c: k.red, size: 15, bold: true });
      const q = Math.sin(ph) * Math.min(1, w.I);      // in step with how far the electrons are from their places
      if (Math.abs(q) > 0.25) { k.text(q > 0 ? "+" : "−", x0 - 22, y0 - H + 8, { align: "center", size: 24, bold: true }); k.text(q > 0 ? "−" : "+", x0 - 22, y0 + H + 6, { align: "center", size: 24, bold: true }); }
      /* ---- what goes out at each frequency ---- */
      const P = k.plot({ x: 440, y: 254, w: 430, h: 190, xr: [50, 200], yr: [0, 1.08], xt: [50, 100, 150, 200], yt: [0, 0.5, 1], xl: "frequency (MHz)", yl: "share that goes out, for this length" });
      k.line(curve(L).map((v, i) => [P.X(50 + i), P.Y(v)]), k.violet, 3.5); k.dot(P.X(f), P.Y(w.share), 7, k.ink);
      k.foot((w.share < 0.005 ? "under 1" : Math.round(100 * w.share)) + "% goes out", "half a wave is " + metres(lam / 2), "the aerial is " + (L / lam).toFixed(2) + " waves long");
    } });

  /* ---- fig2: where the waves go ---- */
  const F = (L, th) => (th < 1e-6 || th > PI - 1e-6 ? 0 : (Math.cos(PI * L * Math.cos(th)) - Math.cos(PI * L)) / Math.sin(th));      // L in waves
  const norm = new Map();
  const D = (L, th) => { const key = L.toFixed(2); if (!norm.has(key)) norm.set(key, simp((t) => Math.pow(F(L, t), 2) * Math.sin(t), 0, PI)); return 2 * Math.pow(F(L, th), 2) / norm.get(key); };

  Lab("fig2", { split: 451, h: 420, foot: true, turn: true, label: "The strength sent in each direction by a straight aerial, as a shape in space around the wire and as a slice through it",
    say: (s) => "An aerial " + (+s.L).toFixed(2) + " waves long sends " + D(+s.L, PI / 2).toFixed(1) + " times as much to the side as something that sends the same everywhere.",
    find: [["Find the length that sends most to the side.", (s) => Math.abs(+s.L - 1.25) <= 0.051],
      ["Make the pattern break into several beams.", (s) => +s.L >= 1.34]],
    controls: [{ name: "L", label: "Length", min: 0.1, max: 1.5, step: 0.05, value: 0.5, show: (v) => (+v).toFixed(2) + " waves" }],
    draw(k, s) {
      const L = +s.L, unit = 44, cam = k.camera(232, 206, 1, s.yaw, s.pitch, 2000);
      const at = (th, a) => { const r = unit * D(L, th); return cam(r * Math.sin(th) * Math.cos(a), r * Math.sin(th) * Math.sin(a), r * Math.cos(th)); };
      const seg = (p, q) => { const depth = (p[2] + q[2]) / 2; k.g.globalAlpha = Math.max(0.2, Math.min(0.95, 0.55 + depth / 260)); k.line([[p[0], p[1]], [q[0], q[1]]], k.violet, 1.6); };
      for (let m = 0; m < 18; m++) for (let i = 0; i < 60; i++) seg(at(i * PI / 60, m * PI / 9), at((i + 1) * PI / 60, m * PI / 9));
      for (let j = 1; j < 12; j++) for (let i = 0; i < 36; i++) seg(at(j * PI / 12, i * PI / 18), at(j * PI / 12, (i + 1) * PI / 18));
      k.g.globalAlpha = 1;
      const a = cam(0, 0, 176), b = cam(0, 0, -176); k.line([[a[0], a[1]], [b[0], b[1]]], k.ink, 3); k.text("the wire", a[0] + 10, a[1] + 4, { c: k.soft, size: 15 });
      k.text("drag to turn", 24, 396, { c: k.soft, size: 15 });
      /* the slice */
      const cx = 672, cy = 206;
      k.text("a slice through it", cx, 30, { align: "center", c: k.soft, size: 16 });
      k.line([[cx, cy - 160], [cx, cy + 160]], k.ink, 3);
      k.line(Array.from({ length: 73 }, (_, i) => [cx + unit * Math.cos(i * PI / 36), cy + unit * Math.sin(i * PI / 36)]), k.soft, 1.5, [5, 5]);
      for (const side of [-1, 1]) k.line(Array.from({ length: 181 }, (_, i) => { const th = i * PI / 180, r = unit * D(L, th); return [cx + side * r * Math.sin(th), cy - r * Math.cos(th)]; }), k.violet, 3);
      k.text("dashed: the same everywhere", cx, 396, { align: "center", c: k.soft, size: 15 });
      k.foot("to the side: " + D(L, PI / 2).toFixed(2) + " times", "", "nothing along the wire");
    } });
})();
