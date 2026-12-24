(function () {
  "use strict";
  const PI = Math.PI, RAD = PI / 180;
  /* strength of a row of N like aerials, d waves apart, in the direction th, when the delays aim it at th0; 1 is the most there can be */
  const af2 = (N, d, th, th0) => { const x = 2 * PI * d * (Math.sin(th) - Math.sin(th0)), s = Math.sin(x / 2); return Math.abs(s) < 1e-9 ? 1 : Math.pow(Math.sin(N * x / 2) / (N * s), 2); };
  const aim = (delay) => Math.asin(Math.max(-1, Math.min(1, delay / 180)));      // half a wave apart
  const width = (N, d, th0) => { let lo = th0, hi = th0; while (hi < PI / 2 && af2(N, d, hi, th0) >= 0.5) hi += 0.05 * RAD; while (lo > -PI / 2 && af2(N, d, lo, th0) >= 0.5) lo -= 0.05 * RAD; return (hi - lo) / RAD; };
  const other = (N, d, th0) => { let most = 0; for (let i = -900; i <= 900; i++) { const th = i / 10 * RAD; if (Math.abs(Math.sin(th) - Math.sin(th0)) > 1 / (N * d)) most = Math.max(most, af2(N, d, th, th0)); } return most; };
  const deg = (v) => (v < -0.5 ? "−" : "") + Math.abs(Math.round(v)) + "°";

  Lab("fig1", { h: 516, foot: true, animate: true, label: "A house with a flat panel of small aerials on its roof, its beam and a satellite crossing the sky; below, the aerials side by side with their waves joining into one slanted front",
    say: (s) => s.n + " aerials with " + s.d + " degrees between neighbours aim the beam " + Math.round(aim(+s.d) / RAD) + " degrees from straight up.",
    find: [["Turn the beam to 30° from straight up.", (s) => Math.abs(Math.abs(aim(+s.d) / RAD) - 30) <= 1.2],
      ["Make the beam narrower than 5°.", (s) => width(+s.n, 0.5, aim(+s.d)) < 5]],
    controls: [{ name: "d", label: "Delay", min: -180, max: 180, step: 5, value: 0, show: (v) => (v < 0 ? "−" : "") + Math.abs(v) + "° each" },
      { name: "n", label: "Aerials", min: 2, max: 32, step: 1, value: 8, show: (v) => String(v) }],
    draw(k, s, t) {
      const delay = +s.d, N = +s.n, th0 = aim(delay), cx = 450, cy = 196;
      /* ---- the house, the beam and the satellite ---- */
      k.line([[cx - 56, 246], [cx - 56, 214], [cx + 56, 214], [cx + 56, 246], [cx - 56, 246]], k.ink, 2); k.line([[cx - 66, 214], [cx, cy], [cx + 66, 214]], k.ink, 2);
      k.line([[cx - 34, cy], [cx + 34, cy]], k.cyan, 7); k.text("flat panel", cx + 74, 236, { c: k.soft, size: 15 });
      const R = 168, lobe = []; for (let i = -900; i <= 900; i += 2) { const th = i / 10 * RAD, r = R * af2(N, 0.5, th, th0); lobe.push([cx + r * Math.sin(th), cy - r * Math.cos(th)]); }
      k.area(lobe.concat([[cx, cy]]), k.violet, 0.22); k.line(lobe, k.violet, 2);
      const sat = 50 * RAD * Math.sin(t * 0.25), sx = cx + 182 * Math.sin(sat), sy = cy - 182 * Math.cos(sat), got = af2(N, 0.5, sat, th0);
      k.box(sx - 8, sy - 6, 16, 12, k.ink); k.line([[sx - 26, sy], [sx - 8, sy]], k.gold, 5); k.line([[sx + 8, sy], [sx + 26, sy]], k.gold, 5);
      k.text("reaches the satellite", 744, 60, { align: "center", c: k.soft, size: 15 }); k.line([[680, 72], [808, 72], [808, 90], [680, 90], [680, 72]], k.ink, 1.5); k.box(682, 74, 124 * got, 14, k.gold);
      k.text("the beam, from straight up: " + deg(th0 / RAD), 24, 60, { c: k.soft, size: 15 });
      /* ---- the aerials side by side ---- */
      k.line([[cx - 30, cy + 4], [20, 262]], k.soft, 1.5); k.line([[cx + 30, cy + 4], [880, 262]], k.soft, 1.5);
      k.line([[20, 262], [880, 262], [880, 510], [20, 510], [20, 262]], k.ink, 1.5);
      const M = Math.min(8, N), gap = 56, x0 = 450 - gap * (M - 1) / 2, base = 466, wl = 2 * gap, dl = delay * RAD;
      k.g.save(); k.g.beginPath(); k.g.rect(22, 264, 856, base - 264); k.g.clip();
      const phase = 2 * t;
      for (let n = 0; n < M; n++) {
        const first = (((phase - n * dl) / (2 * PI)) % 1 + 1) % 1;
        for (let m = 0; m < 5; m++) { const r = (first + m) * wl; if (r > 6 && r < 250) { k.g.globalAlpha = 0.55 * (1 - r / 270); k.ring(x0 + n * gap, base, r, k.violet, 2); } }
      }
      k.g.globalAlpha = 1;
      /* the fronts that all the circles touch */
      const c = (N - 1 > 0 ? (M - 1) / 2 : 0), mid = (((phase - c * dl) / (2 * PI)) % 1 + 1) % 1, sn = Math.sin(th0), cs = Math.cos(th0), xm = x0 + c * gap;
      for (let m = 0; m < 4; m++) { const r = (mid + m) * wl; if (r < 40 || r > 230) continue; const half = gap * M / 2;
        k.line([[xm + r * sn - half * cs, base - r * cs - half * sn], [xm + r * sn + half * cs, base - r * cs + half * sn]], k.red, 3); }
      k.g.restore();
      for (let n = 0; n < M; n++) {
        const x = x0 + n * gap, late = (((n - (delay < 0 ? M - 1 : 0)) * delay) % 360 + 360) % 360;   // counted from the earliest one shown
        k.line([[x, base], [x, base + 10]], k.ink, 2); k.dot(x, base, 5, k.cyan);
        k.text(Math.round(late) + "°", x, base + 30, { align: "center", c: k.soft, size: 15 });
      }
      k.text("each one late by", x0 - 34, base + 30, { align: "right", c: k.soft, size: 15 });
      if (N > M) k.text(M + " of the " + N, x0 + gap * (M - 1) + 34, base + 30, { c: k.soft, size: 15 });
      k.foot("aimed at " + deg(th0 / RAD), "half a wave apart", "beam " + width(N, 0.5, th0).toFixed(1) + "° wide");
    } });

  /* ---- fig2: strength against direction ---- */
  Lab("fig2", { h: 366, foot: true, label: "The strength sent in each direction by sixteen aerials, from one side to the other",
    say: (s) => "Sixteen aerials " + (+s.w).toFixed(2) + " waves apart aimed at " + s.a + " degrees; the strongest other beam has " + Math.round(100 * other(16, +s.w, +s.a * RAD)) + " percent of the main one.",
    find: [["Make a second beam as strong as the first.", (s) => other(16, +s.w, +s.a * RAD) >= 0.99],
      ["Aim at 45° and find the widest spacing without a second beam.", (s) => +s.a === 45 && other(16, +s.w, 45 * RAD) < 0.5 && other(16, +s.w + 0.02, 45 * RAD) >= 0.5]],
    controls: [{ name: "w", label: "Spacing", min: 0.25, max: 1.5, step: 0.01, value: 0.5, show: (v) => (+v).toFixed(2) + " waves" },
      { name: "a", label: "Aim", min: -60, max: 60, step: 5, value: 20, show: (v) => deg(+v) }],
    draw(k, s) {
      const d = +s.w, th0 = +s.a * RAD, side = other(16, d, th0);
      const P = k.plot({ x: 80, y: 40, w: 790, h: 250, xr: [-90, 90], yr: [0, 1.08], xt: [-90, -60, -30, 0, 30, 60, 90], yt: [0, 0.5, 1], xl: "direction (degrees from straight ahead)", yl: "strength" });
      const pts = Array.from({ length: 1801 }, (_, i) => { const a = -90 + i / 10; return [P.X(a), P.Y(af2(16, d, a * RAD, th0))]; });
      k.area(pts.concat([[P.X(90), P.Y(0)], [P.X(-90), P.Y(0)]]), k.violet, 0.2); k.line(pts, k.violet, 2.5);
      k.line([[P.X(+s.a), P.Y(0)], [P.X(+s.a), P.Y(1.06)]], k.soft, 1.5, [6, 5]);
      k.foot("aimed at " + deg(+s.a), "", "strongest other beam: " + Math.round(100 * side) + "%");
    } });
})();
