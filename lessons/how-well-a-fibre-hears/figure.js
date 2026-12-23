(function () {
  "use strict";
  const C = 299792458, N = 1.468;
  /* speed of the ground's wave, m/s: round figures, real ground varies widely */
  const GROUND = [{ name: "soil", v: 200, c: "gold", a: 0.22 }, { name: "wet sand", v: 1500, c: "cyan", a: 0.18 }, { name: "rock", v: 3000, c: "ink", a: 0.16 }];
  const wl = (s) => GROUND[s.g].v / s.f;                                              // wavelength, m
  const felt = (G, L) => (L / Math.PI) * Math.abs(Math.sin(Math.PI * G / L));         // metres of evenly stretched glass the signal is worth
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")", BLUE = (a) => "rgba(40, 110, 220, " + a.toFixed(3) + ")";
  const num = (x) => x < 10 ? x.toFixed(1) : x.toFixed(0);

  Lab("fig1", { h: 520, animate: true, label: "A wave in the ground runs along a fibre: between two marks it stretches some parts and squeezes others, and only the sum is heard",
    say: (s) => "In " + GROUND[s.g].name + " a sound of " + s.f + " hertz is " + num(wl(s)) + " metres long. With marks " + (+s.G).toFixed(1) + " metres apart the signal is worth " + felt(s.G, wl(s)).toFixed(1) + " metres of even stretch.",
    find: [["Make a loud sound that the fibre does not hear.", (s) => Math.round(s.G / wl(s)) >= 1 && Math.abs(s.G / wl(s) - Math.round(s.G / wl(s))) < 0.02],
      ["At 20 Hz in soil, make the signal as large as it can be.", (s) => s.g === 0 && s.f === 20 && Math.abs(Math.sin(Math.PI * s.G / wl(s))) > 0.995]],
    controls: [{ name: "g", label: "Ground", options: ["Soil", "Wet sand", "Rock"], value: 0 },
      { name: "G", label: "Distance between the marks", min: 1, max: 30, step: 0.5, value: 8, show: (v) => (+v).toFixed(1) + " m" },
      { name: "f", label: "Pitch of the sound", min: 5, max: 100, step: 1, value: 20, show: (v) => v + " Hz" }],
    draw(k, s, t) {
      const g = GROUND[s.g], L = wl(s), ph = 2 * Math.PI * (t / 2.5);                 // one swing shown in 2.5 s
      /* ---- the set-up ---- */
      const gy = 120, X = (m) => 90 + m * 3.3;                                        // 100 m of fibre
      k.box(14, gy, 426, 90, k[g.c], g.a); k.line([[14, gy], [440, gy]], k.ink, 2);
      k.box(14, 66, 62, 48, k.ink, 0.85); k.text("laser and", 45, 32, { align: "center", c: k.soft, size: 16 }); k.text("detector", 45, 52, { align: "center", c: k.soft, size: 16 });
      k.line([[45, 114], [45, 165], [X(100), 165]], k.cyan, 3);
      /* two sources on the ground; rings run out from each at the ground's speed (drawn to the same slowed clock) */
      for (const m of [42, 70]) {
        k.box(X(m) - 9, gy - 22, 18, 22, k.violet, 0.9); k.line([[X(m), gy - 22], [X(m), gy - 40]], k.ink, 3);
        const gap = Math.max(5, L * 3.3);
        for (let r = ((t / 2.5) % 1) * gap; r < 90; r += gap) if (r > 2) k.line(Array.from({ length: 31 }, (_, i) => { const q = Math.PI * i / 30; return [X(m) - r * Math.cos(q), gy + r * Math.sin(q)]; }), k.soft, 1.2);
      }
      k.text("two sources", X(56), 72, { align: "center", c: k.soft, size: 17 });
      k.text(g.name, 430, 232, { align: "right", c: k.soft, size: 17 });
      const a = 56 - s.G / 2, b = 56 + s.G / 2;
      Lab.parts.frame(k, [X(a), 154, X(b), 176], [466, 56], [466, 300]);
      /* ---- 40 m of fibre with the two marks and the wave in the ground ---- */
      const L0 = 466, R0 = 890, x0 = 478, sc = 10, mid = 180;                          // 10 px a metre
      k.box(L0, 56, R0 - L0, 244, k.paper);
      const at = (px) => Math.cos(2 * Math.PI * ((px - x0) / sc) / L - ph);             // share of stretch, +1 to -1
      const m1 = 678 - s.G * sc / 2, m2 = 678 + s.G * sc / 2;
      for (let px = x0; px < x0 + 400; px += 3) { const e = at(px + 1.5), inside = px + 1.5 >= m1 && px + 1.5 <= m2, al = (inside ? 0.75 : 0.22) * Math.abs(e); k.box(px, 232, 3.4, 30, e > 0 ? RED(al) : BLUE(al)); if (inside) k.box(px, e > 0 ? mid - 52 * e : mid, 3.4, Math.abs(52 * e), e > 0 ? RED(0.55) : BLUE(0.55)); }
      k.line([[x0, mid], [x0 + 400, mid]], k.soft, 1);
      k.line(Array.from({ length: 401 }, (_, i) => [x0 + i, mid - 52 * at(x0 + i)]), k.violet, 2.5);
      k.line([[x0, 232], [x0 + 400, 232]], k.cyan, 2.5); k.line([[x0, 262], [x0 + 400, 262]], k.cyan, 2.5);
      for (const m of [m1, m2]) { k.line([[m, 116], [m, 270]], k.ink, 2); k.dot(m, 247, 6, k.ink); }
      k.text("marks " + (+s.G).toFixed(1) + " m apart", 678, 288, { align: "center", bold: true, size: 17 });
      k.text("stretched: red. squeezed: blue", L0 + 12, 80, { c: k.soft, size: 16 });
      k.text("wave " + num(L) + " m long", R0 - 12, 102, { align: "right", c: k.soft, size: 16 });
      k.line([[L0, 56], [R0, 56], [R0, 300], [L0, 300], [L0, 56]], k.ink, 2);
      k.text("40 m of the fibre, with the wave in the ground", 678, 38, { align: "center", bold: true, size: 20 });
      /* ---- the signal: the sum between the marks, now and at its largest ---- */
      const now = (L / (2 * Math.PI)) * (Math.sin(2 * Math.PI * (m2 - x0) / sc / L - ph) - Math.sin(2 * Math.PI * (m1 - x0) / sc / L - ph));
      const peak = felt(s.G, L), bx = 220, bw = 6;                                     // 6 px a metre
      k.text("sum between the marks, now", 220, 272, { align: "center", c: k.soft, size: 17 });
      k.line([[bx, 284], [bx, 316]], k.soft, 2);
      k.box(Math.min(bx, bx + now * bw), 288, Math.abs(now) * bw, 24, now > 0 ? RED(0.8) : BLUE(0.8));
      k.text("the signal swings by " + peak.toFixed(1) + " m", 220, 352, { align: "center", bold: true, size: 22 });
      k.text("as much as " + peak.toFixed(1) + " m of glass", 220, 384, { align: "center", c: k.soft, size: 17 });
      k.text("stretched evenly", 220, 406, { align: "center", c: k.soft, size: 17 });
      k.text("the wave is drawn far slower than real", 220, 458, { align: "center", c: k.soft, size: 16 });
      /* ---- the signal against the distance between the marks ---- */
      const top = [4, 8, 16, 32].find((v) => v >= 1.1 * felt(Math.min(30, L / 2), L)) || 32;   // the scale follows the wave, so the shape shows
      const p = k.plot({ x: 530, y: 350, w: 330, h: 112, xr: [0, 30], yr: [0, top], xt: [0, 10, 20, 30], yt: [0, top / 2, top], xl: "marks apart (m)", yl: "signal (m)" });
      p.curve((G) => felt(G, L), k.violet, 3);
      k.dot(p.X(s.G), p.Y(felt(s.G, L)), 7, k.red);
    } });

  /* ---- fig2: two sources, the length of the flash and the noise ---- */
  const blur = (T) => C * T * 1e-9 / (2 * N);                                          // m
  const noise = (T) => 0.12 * Math.sqrt(100 / T), WEAK = 0.45;
  const G = (() => { let seed = 5; const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647; return Array.from({ length: 201 }, () => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r())); })();
  Lab("fig2", { h: 440, label: "Two sources seen by the fibre: a long flash blurs them into one, a short flash leaves the weak one lost in noise",
    say: (s) => "A flash " + s.T + " nanoseconds long blurs over " + blur(s.T).toFixed(1) + " metres. The two sources are " + s.D + " metres apart.",
    find: [["Lift the weak source clear of the noise.", (s) => WEAK / noise(s.T) >= 3],
      ["Tell two sources 10 m apart, both clear of the noise.", (s) => s.D === 10 && blur(s.T) < 9 && WEAK / noise(s.T) >= 3]],
    controls: [{ name: "T", label: "Length of the flash", min: 20, max: 400, step: 2, value: 20, show: (v) => v + " ns" },
      { name: "D", label: "Between the sources", min: 5, max: 50, step: 1, value: 30, show: (v) => v + " m" }],
    draw(k, s) {
      const w = blur(s.T), sd = noise(s.T), a = 50 - s.D / 2, b = 50 + s.D / 2;
      const step = (x, m) => { const e = 0.8, ramp = (u) => Math.max(0, Math.min(1, u / e + 0.5)); return ramp(x - (m - w / 2)) * ramp(m + w / 2 - x); };
      const sig = (x) => Math.min(1, step(x, a)) + WEAK * step(x, b);
      const p = k.plot({ x: 70, y: 80, w: 790, h: 220, xr: [0, 100], yr: [-0.8, 1.8], xt: [0, 20, 40, 60, 80, 100], yt: [0, 1], xl: "place along the fibre (m)", yl: "size of the shake" });
      k.line(Array.from({ length: 201 }, (_, i) => [p.X(i / 2), p.Y(Math.max(-0.8, Math.min(1.8, sig(i / 2) + sd * G[i])))]), k.violet, 2.5);
      for (const [m, name, y] of [[a, "strong source", 46], [b, "weak source", 66]]) { k.line([[p.X(m), 80], [p.X(m), 300]], k.soft, 1.5, [4, 6]); k.text(name, p.X(m), y, { align: m < 50 ? "right" : "left", size: 17, c: k.soft }); }
      /* the stretch of fibre that answers at one moment, drawn to the same scale */
      k.box(p.X(50) - (p.X(w) - p.X(0)) / 2, 362, p.X(w) - p.X(0), 14, RED(0.75));
      k.text("a flash of " + s.T + " ns gathers echoes from " + w.toFixed(1) + " m at once", p.X(50), 402, { align: "center", bold: true, size: 20 });
      k.text("noise " + (sd / WEAK).toFixed(2) + " of the weak source", p.X(50), 430, { align: "center", c: k.soft, size: 17 });
    } });
})();
