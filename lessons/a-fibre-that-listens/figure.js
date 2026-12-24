(function () {
  "use strict";
  /* A glass fibre, n = 1.468, red-infrared light of 1550 nm */
  const C = 299792458, N = 1.468, LAM = 1550e-9, PE = 0.78;
  const echo = (z) => 2 * N * z / C * 1e6;                       // microseconds there and back
  const RAD = 4 * Math.PI * N * PE / LAM * 1e-9;                 // turn of the echo's arrow per nm of stretch
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")";
  const seeded = (seed) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const SPOTS = (() => { const r = seeded(7); return Array.from({ length: 130 }, () => [r(), r(), 1.5 + 2.5 * r()]); })();
  const NOISE = (() => { const r = seeded(11); return Array.from({ length: 260 }, () => [r() * 1000, r() * 60]); })();
  /* the three sources. speed in m/s (the walker's is set by the slider); shake(u): the stretch at the time u, drawn, not to scale */
  const SRC = [
    { name: "walker", speed: (s) => +s.v, shake: (u) => { const q = u % 0.55; return 0.4 * Math.exp(-(((q - 0.12) / 0.05) ** 2)); } },
    { name: "train", speed: () => 20, shake: (u) => 0.75 * Math.sin(2 * Math.PI * 5.3 * u) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 1.7 * u)) },
    { name: "digging machine", speed: () => 0, shake: (u) => { const q = u % 1.2; return q < 0.1 ? 0 : Math.exp(-(q - 0.1) / 0.16) * Math.sin(2 * Math.PI * 6 * (q - 0.1)); } }];
  const film = (t) => Math.min(60, t % 66);                      // one minute, in real seconds, then a rest

  Lab("fig1", { h: 520, animate: true, warm: 40, label: "A fibre in a trench: flashes go along it, echoes come back, and a record of one minute shows where the ground shook",
    say: (s) => "A " + SRC[s.src].name + " " + s.x + " metres along the fibre. Its echo comes back " + echo(s.x).toFixed(1) + " microseconds after the flash.",
    find: [["Put the source where its echo takes 6.0 µs.", (s) => Math.abs(echo(s.x) - 6) <= 0.15], ["Make the walker cover 100 m in the minute.", (s) => s.src === 0 && s.v * 60 >= 100 - 1e-9]],
    controls: [{ name: "src", label: "Source", options: ["Walker", "Train", "Digging machine"], value: 0 },
      { name: "x", label: "Its place along the fibre", min: 50, max: 950, step: 5, value: 300, show: (v) => v + " m" },
      { name: "v", label: "Walking speed", min: 0, max: 3, step: 0.1, value: 1.4, show: (v) => (+v).toFixed(1) + " m/s", when: (s) => s.src === 0 }],
    draw(k, s, t) {
      const src = SRC[s.src], tau = film(t), sp = src.speed(s), X = (z) => 90 + z * 0.33, xs = X(s.x), gy = 150;
      /* ---- the set-up ---- */
      k.line([[14, gy], [440, gy]], k.ink, 2);
      k.box(14, 168, 426, 34, k.gold, 0.16); k.text("fibre in", 14, 224, { c: k.soft, size: 16 }); k.text("a trench", 14, 244, { c: k.soft, size: 16 });
      k.box(14, 96, 62, 48, k.ink, 0.85); k.text("laser and", 45, 62, { align: "center", c: k.soft, size: 16 }); k.text("detector", 45, 82, { align: "center", c: k.soft, size: 16 });
      k.line([[45, 144], [45, 185], [X(1000), 185]], k.cyan, 3);
      /* the flash, and the echo from the source's place, shown far slower than real */
      const at = ((t % 3) / 2.4) * 2000;                          // metres travelled by the light
      if (at <= 1000) k.dot(X(at), 185, 7, RED(1));
      if (at >= s.x && at <= 2 * s.x) k.dot(X(2 * s.x - at), 185, 5, RED(0.6));
      if (s.src === 0) {                                          // walker
        const st = sp ? Math.sin(2 * Math.PI * tau / 1.1) * 9 : 0;
        k.dot(xs, gy - 52, 9, k.ink); k.line([[xs, gy - 44], [xs, gy - 22], [xs - st, gy]], k.ink, 3); k.line([[xs, gy - 22], [xs + st, gy]], k.ink, 3); k.line([[xs - 9, gy - 30], [xs, gy - 38], [xs + 9, gy - 30]], k.ink, 3);
      } else if (s.src === 1) {                                   // train, 100 m long
        for (let i = 0; i < 3; i++) { const x = xs - 33 + i * 23; k.box(x, gy - 30, 20, 22, k.violet, 0.9); k.dot(x + 5, gy - 5, 4, k.ink); k.dot(x + 15, gy - 5, 4, k.ink); }
      } else {                                                    // digging machine
        const hit = src.shake(tau) !== 0 && (tau % 1.2) < 0.45;
        k.box(xs - 40, gy - 30, 34, 20, k.gold, 0.95); k.box(xs - 34, gy - 46, 16, 18, k.gold, 0.75); k.line([[xs - 42, gy - 5], [xs - 4, gy - 5]], k.ink, 9);
        k.line([[xs - 8, gy - 28], [xs + 8, gy - 58], [xs + 4, gy - (hit ? 4 : 22)]], k.ink, 4); k.box(xs - 3, gy - (hit ? 8 : 26), 14, 9, k.ink);
      }
      if (sp) { k.arrow(xs + 14, gy - 64, xs + 50, gy - 64, k.soft, 2); k.text(sp.toFixed(sp < 10 ? 1 : 0) + " m/s", xs + 16, gy - 72, { c: k.soft, size: 15 }); }
      k.text(src.name, xs, 36, { align: "center", c: k.soft, size: 17 });
      Lab.parts.frame(k, [xs - 14, 170, xs + 14, 200], [466, 56], [466, 290]);
      /* ---- about 10 m of the fibre under the source, at this moment ---- */
      const shake = s.src === 0 && !sp ? () => 0 : src.shake;      // a walker who stands still shakes nothing
      const e = shake(tau), L0 = 466, R0 = 890, mid = 678;
      k.box(L0, 56, R0 - L0, 234, k.paper);
      const W = 372 * (1 + 0.07 * e), a = mid - W / 2;
      k.box(a, 84, W, 62, k.cyan, 0.16); k.line([[a, 84], [a + W, 84]], k.cyan, 2.5); k.line([[a, 146], [a + W, 146]], k.cyan, 2.5);
      for (const [u, v, r] of SPOTS) k.dot(a + u * W, 90 + v * 50, r, k.ink);
      const f = (t % 1.6) / 1.2;                                   // a flash crossing these ten metres
      if (f <= 1) k.box(a + f * (W - 26), 86, 26, 58, RED(0.45));
      for (const u of [0.2, 0.45, 0.7, 0.9]) { const g = (t % 1.6) / 1.2 - u; if (g > 0 && g < 0.45) { const x = a + u * W - g * 260; if (x > L0 + 14) k.arrow(x + 16, 115, x - 8, 115, RED(1 - g / 0.5), 2.5); } }
      k.text("about 10 m of the glass under the " + (s.src === 2 ? "digger" : src.name), mid, 38, { align: "center", bold: true, size: 20 });
      k.text("uneven spots send light back", L0 + 12, 74, { c: k.soft, size: 16 });
      k.text("how far it is stretched (drawn, not to scale)", L0 + 12, 174, { c: k.soft, size: 16 });
      const Y = (v) => 228 - v * 40, TX = (u) => L0 + 14 + u / 3 * 396;
      k.line([[TX(0), Y(0)], [TX(3), Y(0)]], k.soft, 1, [5, 5]);
      k.line(Array.from({ length: 481 }, (_, i) => [TX(i / 160), Y(shake(i / 160))]), k.violet, 2.5);
      k.dot(TX(tau % 3), Y(shake(tau % 3)), 6, k.violet);
      k.text("3 s", R0 - 12, 282, { align: "right", c: k.soft, size: 15 });
      k.line([[L0, 56], [R0, 56], [R0, 290], [L0, 290], [L0, 56]], k.ink, 2);
      /* ---- the record: place along the fibre across, time downwards ---- */
      const TY = (u) => 290 + u * 3.0;                              // 60 s is 180 px
      k.box(X(0), TY(0), 330, 180, k.paper);
      for (const [z, u] of NOISE) if (u <= tau) k.dot(X(z), TY(u), 1.3, k.line_);
      if (s.src === 0) { for (let u = sp ? 0.12 : 99;  u <= tau; u += 0.55) { const z = s.x + sp * u; if (z <= 1000) k.dot(X(z), TY(u), 2.2, k.violet); } }
      else if (s.src === 1) { for (let u = 0; u <= tau; u += 0.4) { const z1 = Math.max(0, s.x + sp * u - 100), z2 = Math.min(1000, s.x + sp * u); if (z2 > z1) k.box(X(z1), TY(u), (z2 - z1) * 0.33, Math.min(1.4, TY(tau) - TY(u)) , k.violet, 0.85); } }
      else { for (let u = 0.1; u <= tau; u += 1.2) k.box(xs - 6, TY(u), 12, Math.min(2, TY(tau) - TY(u)), k.violet); }
      k.line([[X(0), TY(0)], [X(1000), TY(0)], [X(1000), TY(60)], [X(0), TY(60)], [X(0), TY(0)]], k.ink, 2);
      if (tau < 60) k.line([[X(0), TY(tau)], [X(1000), TY(tau)]], k.soft, 1.5);
      for (const u of [0, 30, 60]) k.text(u + " s", 82, TY(u) + 6, { align: "right", c: k.soft, size: 16 });
      for (const z of [0, 500, 1000]) k.text(z, X(z), 494, { align: "center", c: k.soft, size: 16 });
      k.text("place along the fibre (m)", X(500), 514, { align: "center", c: k.soft, size: 17 });
      /* ---- the reading ---- */
      k.text("The record, below left: one minute.", 480, 340, { size: 19 });
      k.text("Each mark is an echo that changed.", 480, 368, { size: 19 });
      k.text("echo from " + s.x + " m: back after " + echo(s.x).toFixed(2) + " µs", 480, 420, { size: 21, bold: true });
      k.text("flash and echo shown far slower than real", 480, 452, { c: k.soft, size: 16 });
    } });

  /* ---- fig2: two spots 10 m apart ---- */
  const light = (d) => (1 + Math.cos(RAD * d)) / 2;
  Lab("fig2", { h: 440, label: "Two spots in the fibre ten metres apart: stretching the glass between them turns the far echo's wave and changes the light on the detector",
    say: (s) => "A stretch of " + s.d + " nanometres turns the far echo by " + (RAD * s.d / (2 * Math.PI)).toFixed(2) + " of a turn. The detector gets " + Math.round(100 * light(s.d)) + " percent of its most.",
    find: [["Turn the arrow exactly once.", (s) => Math.abs(s.d - 677) <= 4], ["With a stretch over 500 nm, match the light of 100 nm.", (s) => s.d > 500 && Math.abs(Math.cos(RAD * s.d) - Math.cos(RAD * 100)) < 0.04]],
    controls: [{ name: "d", label: "Stretch between the spots", min: 0, max: 1000, step: 1, value: 100, show: (v) => v + " nm" }],
    draw(k, s) {
      const ph = RAD * s.d;
      /* the fibre and its two spots */
      const x1 = 90, x2 = 320 + s.d * 0.04;
      k.box(30, 50, 380, 40, k.cyan, 0.16); k.line([[30, 50], [410, 50]], k.cyan, 2.5); k.line([[30, 90], [410, 90]], k.cyan, 2.5);
      k.dot(x1, 70, 9, k.ink); k.dot(x2, 70, 9, k.violet);
      k.arrow(x1, 110, 36, 110, k.ink, 3); k.arrow(x2, 126, 36, 126, k.violet, 3);
      k.line([[x1, 40], [x2, 40]], k.soft, 1.5); for (const x of [x1, x2]) k.line([[x, 32], [x, 48]], k.soft, 1.5);
      k.text("10 m + " + s.d + " nm", (x1 + x2) / 2, 26, { align: "center", bold: true, size: 18 });
      k.text("two echoes go back", 36, 152, { c: k.soft, size: 16 });
      /* the two echoes' waves as arrows */
      const cx = 220, cy = 290, R = 90;
      k.ring(cx, cy, R, k.line_, 2);
      k.arrow(cx, cy, cx + R, cy, k.ink, 4);
      k.arrow(cx, cy, cx + R * Math.cos(ph), cy - R * Math.sin(ph), k.violet, 4);
      const n = Math.max(2, Math.round(ph * 16));
      if (s.d > 0) k.line(Array.from({ length: n + 1 }, (_, i) => { const q = ph * i / n, r = 34 + q * 3; return [cx + r * Math.cos(q), cy - r * Math.sin(q)]; }), k.red, 2.5);
      k.text("near echo", cx + R + 10, cy + 22, { size: 17 });
      k.text("far echo: turned " + (ph / (2 * Math.PI)).toFixed(2) + " of a turn", cx, 420, { align: "center", bold: true, size: 20 });
      /* the light on the detector */
      const p = k.plot({ x: 520, y: 80, w: 340, h: 250, xr: [0, 1000], yr: [0, 1.08], xt: [0, 500, 1000], yt: [0, 1], xl: "stretch (nm)", yl: "light on the detector" });
      p.curve(light, k.cyan, 3.5);
      k.line([[p.X(0), p.Y(light(s.d))], [p.X(1000), p.Y(light(s.d))]], k.soft, 1, [5, 5]);
      k.dot(p.X(s.d), p.Y(light(s.d)), 8, k.red);
      k.text("many stretches give the same light", 690, 420, { align: "center", c: k.soft, size: 17 });
    } });
})();
