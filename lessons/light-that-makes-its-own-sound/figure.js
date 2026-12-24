(function () {
  "use strict";
  /* A standard fibre, light of one pure colour, 1550 nm. g: how strongly light and sound feed each other (m/W),
     for polarisation that wanders; A: the area of the light in the core (m^2); loss 0.2 dB for each km */
  const G0 = 2.5e-11, A = 80e-12, ALPHA = 0.2 * Math.LN10 / 10, SEED = 1e-9;          // ALPHA per km
  const leff = (km) => (1 - Math.exp(-ALPHA * km)) / ALPHA;                            // km
  const gain = (mW, km) => G0 * mW * 1e-3 * leff(km) * 1e3 / A;
  /* the share of the light sent back: f = R(1 - R) / (e^{G(1 - R)} - R), with a faint start f */
  const back = (G) => { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const R = (lo + hi) / 2, C = 1 - R; if (R * C / (Math.expm1(G * C) + C) > SEED) hi = R; else lo = R; } return lo; };
  const out = (mW, km, R) => mW * (1 - R) * Math.exp(-ALPHA * km);
  const threshold = (km) => 21 * A / (G0 * leff(km) * 1e3) * 1e3;                      // mW
  /* the size of the sound a distance z along the fibre: the root of light going on times light coming back */
  const sound = (mW, km, R, z) => {
    const C = 1 - R, G = gain(mW, km), x = (1 - Math.exp(-ALPHA * z)) / (ALPHA * leff(km)), e = Math.exp(-G * C * x);
    const Is = C * R * e / (C + R - R * e);
    return mW * Math.sqrt(Math.max(0, (C + Is) * Is)) * Math.exp(-ALPHA * z);
  };
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")";
  const mw = (v) => (v >= 0.1 ? v.toFixed(1) : v >= 0.005 ? v.toFixed(2) : "0.00") + " mW";

  Lab("fig1", { h: 520, animate: true, warm: 1, label: "A laser sends light into a long fibre on a drum, two meters read what comes out and what comes back, and the first metres enlarged show the sound",
    say: (s) => { const R = back(gain(s.P, s.L)); return (+s.P).toFixed(1) + " milliwatts into " + s.L + " kilometres. " + Math.round(100 * R) + " percent comes back."; },
    find: [["Start the loop: get more than a tenth of the light back.", (s) => back(gain(s.P, s.L)) > 0.1]],
    controls: [{ name: "P", label: "Light sent in", min: 0, max: 15, step: 0.1, value: 2, show: (v) => (+v).toFixed(1) + " mW" },
      { name: "L", label: "Length of fibre", min: 1, max: 50, step: 1, value: 20, show: (v) => v + " km" }],
    draw(k, s, t) {
      const R = back(gain(s.P, s.L)), going = R > 0.01, amp = Math.sqrt(R);
      /* ---- the set-up ---- */
      k.box(18, 96, 70, 46, k.ink, 0.85); k.text("laser", 53, 166, { align: "center", c: k.soft, size: 17 });
      k.line([[88, 119], [190, 119]], k.cyan, 3);
      const cx = 250, cy = 152, rr = 58;
      for (let i = 0; i < 6; i++) { const q = []; for (let j = 0; j <= 48; j++) { const w = 2 * Math.PI * j / 48; q.push([cx + (rr - 4 * i) * Math.cos(w), cy + (rr - 4 * i) * Math.sin(w)]); } k.line(q, k.cyan, 1.5); }
      k.line([[190, 119], [215, 106]], k.cyan, 3);
      k.text(s.L + " km of fibre on a drum", cx, 238, { align: "center", c: k.soft, size: 17 });
      k.line([[cx + 40, cy + 42], [390, 215], [390, 272]], k.cyan, 3); k.line([[138, 119], [138, 272]], k.cyan, 3);
      const at = (t % 2) / 1.6;
      if (at <= 1 && s.P > 0) { k.dot(88 + 102 * at, 119, 3 + 0.3 * s.P, RED(1)); if (going) k.dot(190 - 52 * at, 119, 3 + 0.3 * s.P * R, "rgba(200, 150, 30, 1)"); }
      const meter = (x, name, v, col) => { k.box(x - 70, 272, 140, 62, k.paper); k.line([[x - 70, 272], [x + 70, 272], [x + 70, 334], [x - 70, 334], [x - 70, 272]], k.ink, 2);
        k.text(mw(v), x, 300, { align: "center", bold: true, size: 22 }); k.box(x - 56, 312, 112, 12, k.soft, 0.22); k.box(x - 56, 312, 112 * Math.min(1, v / 10), 12, col, 0.95); k.text(name, x, 358, { align: "center", c: k.soft, size: 17 }); };
      meter(138, "meter: light back", s.P * R, k.gold); meter(360, "meter: light out", out(s.P, s.L, R), k.red);
      Lab.parts.frame(k, [146, 107, 170, 131], [466, 56], [466, 250]);
      /* ---- the sound along the fibre ---- */
      const p = k.plot({ x: 60, y: 398, w: 360, h: 66, xr: [0, s.L], yr: [0, 13], xt: [0, s.L / 2, s.L], yt: [], xl: "km along the fibre", yl: "size of the sound" });
      p.curve((z) => sound(s.P, s.L, R, z), k.violet, 3, null, 200);
      /* ---- the first metres ---- */
      const L0 = 466, R0 = 890, P = s.P;
      k.text("the first metres of the fibre, as a sketch", 678, 38, { align: "center", bold: true, size: 20 });
      k.box(L0, 56, R0 - L0, 194, k.paper);
      const size = Math.min(1, P * amp / 10);
      for (let x = L0 + 2; x < R0 - 2; x += 2) {
        const even = (0.5 + 0.5 * Math.sin(2 * Math.PI * (x - 30 * t) / 28)) ** 2;
        const rough = 0.5 + 0.5 * Math.sin(x * 0.37 + 2.1 * Math.sin(x * 0.11 + t) - 3 * t);
        k.box(x, 82, Math.min(2.4, R0 - 2 - x), 142, k.violet, 0.03 + 0.55 * size * even + 0.12 * (1 - Math.min(1, 3 * size)) * rough);
      }
      const wave = (y, a, phase) => { const q = []; for (let x = L0 + 12; x <= R0 - 12; x += 3) q.push([x, y - a * Math.sin(2 * Math.PI * (x / 56 - phase))]); return q; };
      if (P > 0) { k.line(wave(120, 6 + 18 * Math.sqrt(P / 15), 0.7 * t), k.red, 3.5); k.line(wave(188, 24 * Math.sqrt(P * R / 15), -0.7 * t), k.gold, 3.5); }
      k.text("light in →", L0 + 12, 76, { size: 16, bold: true, c: k.red }); k.text("← light back", R0 - 12, 242, { align: "right", size: 16, bold: true, c: k.gold });
      k.text(size > 0.3 ? "strong, even stripes of sound" : going ? "stripes of sound growing" : "only the glass's faint hum", L0 + 12, 242, { size: 16, c: k.soft });
      k.line([[L0, 56], [R0, 56], [R0, 250], [L0, 250], [L0, 56]], k.ink, 2);
      /* ---- the loop ---- */
      k.text(going ? "the loop feeds itself" : "the loop dies out", 678, 290, { align: "center", bold: true, size: 22 });
      const box = (x, y, name, on) => { k.box(x - 66, y - 22, 132, 44, on ? k.gold : k.soft, on ? 0.35 : 0.14); k.line([[x - 66, y - 22], [x + 66, y - 22], [x + 66, y + 22], [x - 66, y + 22], [x - 66, y - 22]], k.ink, 1.5); k.text(name, x, y + 6, { align: "center", size: 18, bold: true }); };
      const w = going ? 4 : 1.5, col = going ? k.ink : k.soft;
      box(592, 336, "light back", going); box(808, 336, "light in", P > 0); box(808, 444, "beat", going); box(592, 444, "sound", going);
      k.arrow(658, 352, 750, 426, col, w); k.arrow(808, 358, 808, 420, col, w);             // the two lights make the beat
      k.arrow(742, 444, 660, 444, col, w); k.arrow(592, 422, 592, 360, col, w);             // the beat makes sound, the sound light back
      k.text("light back meets light in: a beat", 678, 496, { align: "center", size: 16, c: k.soft });
    } });

  Lab("fig2", { h: 420, label: "Light out and light back against light sent into the fibre",
    say: (s) => { const R = back(gain(s.P, s.L)); return (+s.P).toFixed(1) + " milliwatts into " + s.L + " kilometres: " + out(s.P, s.L, R).toFixed(1) + " comes out and " + (s.P * R).toFixed(1) + " comes back."; },
    find: [["Send half of the light back.", (s) => back(gain(s.P, s.L)) >= 0.5], ["Find a length that takes 15 mW with less than 1% sent back.", (s) => s.P >= 14.95 && back(gain(s.P, s.L)) < 0.01]],
    controls: [{ name: "P", label: "Light sent in", min: 0, max: 15, step: 0.1, value: 4, show: (v) => (+v).toFixed(1) + " mW" },
      { name: "L", label: "Length of fibre", min: 1, max: 50, step: 1, value: 20, show: (v) => v + " km" }],
    draw(k, s) {
      const R = back(gain(s.P, s.L)), th = threshold(s.L);
      const p = k.plot({ x: 70, y: 40, w: 780, h: 250, xr: [0, 15], yr: [0, 15], xt: [0, 3, 6, 9, 12, 15], yt: [0, 5, 10, 15], xl: "light sent in (mW)", yl: "mW" });
      p.curve((x) => out(x, s.L, 0), k.soft, 1.5, [6, 5], 2);
      p.curve((x) => out(x, s.L, back(gain(x, s.L))), k.red, 3.5, null, 150);
      p.curve((x) => x * back(gain(x, s.L)), k.gold, 3.5, null, 150);
      if (th <= 15) { k.line([[p.X(th), p.Y(0)], [p.X(th), p.Y(15)]], k.ink, 1.5, [4, 4]); k.text("threshold " + th.toFixed(1) + " mW", p.X(th) + 6, p.Y(14), { size: 17 }); }
      k.dot(p.X(s.P), p.Y(out(s.P, s.L, R)), 7, k.red); k.dot(p.X(s.P), p.Y(s.P * R), 7, k.gold);
      k.text("out " + mw(out(s.P, s.L, R)), 200, 366, { align: "center", bold: true, size: 22, c: k.red });
      k.text("back " + mw(s.P * R), 450, 366, { align: "center", bold: true, size: 22, c: k.gold });
      k.text(Math.round(100 * R) + "% sent back", 700, 366, { align: "center", bold: true, size: 22 });
      k.text("dashed: what would come out if no sound were made", 450, 402, { align: "center", size: 17, c: k.soft });
    } });
})();
