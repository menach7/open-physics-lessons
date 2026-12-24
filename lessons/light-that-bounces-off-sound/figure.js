(function () {
  "use strict";
  /* A glass fibre, n = 1.468, light of 1550 nm; sound in its core at 5730 m/s when cool and slack */
  const N = 1.468, LAM = 1.55, V0 = 5730, SENDS = 20;                 // micrometres; SENDS: stripes counted
  const F0 = 2 * N * V0 / (LAM * 1e-6) / 1e9;                          // GHz
  const moved = (o, w) => 0.05 * o + 1.0 * w;                          // MHz: per millionth of stretch, per degree
  /* the share of light that comes back from stripes apart by L micrometres, 1 when all the echoes are in step */
  const share = (L) => { const h = 2 * Math.PI * N * L / LAM, d = Math.sin(h); return Math.abs(d) < 1e-6 ? 1 : (Math.sin(SENDS * h) / (SENDS * d)) ** 2; };
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")";
  const line = (f, f0) => 1 / (1 + ((f - f0) / 0.015) ** 2);          // a line 30 MHz wide, GHz

  Lab("fig1", { h: 520, animate: true, warm: 1, label: "A fibre in a dam wall with a screen showing the pitch of its echo, and the glass inside with one faint sound wave",
    say: (s) => "Stripes of sound " + (+s.L).toFixed(3) + " micrometres apart, running " + (s.d ? "towards" : "away from") + " the light. " + Math.round(100 * share(+s.L)) + " percent of the best echo comes back.",
    find: [["Find the sound that sends the light back.", (s) => share(+s.L) > 0.99], ["Make the echo come back with a higher pitch than the light sent in.", (s) => share(+s.L) > 0.99 && s.d === 1]],
    controls: [{ name: "L", label: "Stripes apart", min: 0.3, max: 0.8, step: 0.004, value: 0.4, show: (v) => (+v).toFixed(3) + " µm" },
      { name: "d", label: "Sound runs", options: ["Away", "Towards"], value: 0 },
      { name: "o", label: "Stretch", min: 0, max: 1000, step: 10, value: 0, show: (v) => v + " millionths" },
      { name: "w", label: "Warmed by", min: 0, max: 40, step: 1, value: 0, show: (v) => v + " °C" }],
    draw(k, s, t) {
      const L = +s.L, S = share(L), fB = F0 + moved(s.o, s.w) / 1000, v = V0 * fB / F0, found = S > 0.99;                 // only 0.528 µm: there the two pitches on the panel agree
      /* ---- the set-up: a dam wall seen from the dry side ---- */
      k.box(14, 108, 426, 26, k.cyan, 0.3); k.text("water behind", 436, 126, { align: "right", c: k.soft, size: 15 });
      k.box(14, 134, 426, 124, k.gold, 0.22); k.line([[14, 134], [440, 134]], k.ink, 2); k.line([[14, 258], [440, 258]], k.ink, 2);
      k.text("dam wall", 26, 246, { c: k.soft, size: 16 });
      k.box(22, 44, 64, 46, k.ink, 0.85); k.text("laser and detector", 98, 62, { c: k.soft, size: 16 }); k.text("fibre in the wall", 98, 84, { c: k.soft, size: 16 });
      const sag = 24 * s.o / 1000, sx = 270, yF = 190;
      const run = []; for (let x = 54; x <= 424; x += 5) run.push([x, yF + sag * Math.exp(-(((x - sx) / 45) ** 2))]);
      if (s.w) k.dot(sx, yF + sag, 30, RED(0.01 * s.w));
      k.line([[54, 90], [54, yF], ...run], k.cyan, 3);
      const at = (t % 2.4) / 1.6;                                      // the light going out
      if (at <= 1) k.dot(54 + at * (sx - 54), yF + sag * Math.exp(-(((54 + at * (sx - 54) - sx) / 45) ** 2)), 6, RED(1));
      Lab.parts.frame(k, [sx - 13, yF + sag - 13, sx + 13, yF + sag + 13], [466, 56], [466, 296]);
      /* ---- the screen ---- */
      k.text("screen: how far the echo's pitch moved", 225, 296, { align: "center", bold: true, size: 18 });
      const p = k.plot({ x: 60, y: 312, w: 340, h: 110, xr: [10.8, 10.96], yr: [0, 1.15], xt: [10.8, 10.85, 10.9, 10.95], yt: [], xl: "GHz", yl: "" });
      p.curve((f) => line(f, F0), k.soft, 1.5, [5, 4], 160);
      p.curve((f) => line(f, fB), k.red, 3, null, 160);
      k.text("here: " + fB.toFixed(3) + " GHz", 225, 488, { align: "center", bold: true, size: 20 });
      /* ---- the glass in the fibre, one of its sounds ---- */
      const L0 = 466, R0 = 890, PX = 53, lp = LAM / N * PX, Lp = L * PX, go = s.d ? -1 : 1;
      k.text("in the fibre: one of its faint sounds", 678, 38, { align: "center", bold: true, size: 20 });
      k.box(L0, 56, R0 - L0, 240, k.paper);
      for (let x = L0 + 2; x < R0 - 2; x += 2) k.box(x, 88, Math.min(2.4, R0 - 2 - x), 160, k.violet, 0.04 + 0.3 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (x - go * 14 * t) / Lp)) ** 2);
      const wave = (y, amp, phase) => { const q = []; for (let x = L0 + 12; x <= R0 - 12; x += 3) q.push([x, y - amp * Math.sin(2 * Math.PI * (x / lp - phase))]); return q; };
      k.line(wave(134, 24, 0.7 * t), k.red, 3.5); k.arrow(R0 - 40, 100, R0 - 14, 100, k.red, 3);
      k.text("light in", R0 - 46, 106, { align: "right", size: 16, bold: true, c: k.red });
      const amp = 24 * Math.sqrt(S);
      k.line(wave(202, amp, -0.7 * t), k.gold, 3.5); k.arrow(L0 + 40, 236, L0 + 14, 236, k.gold, 3);
      k.text("echo", L0 + 46, 242, { size: 16, bold: true, c: k.gold });
      k.text("sound runs " + (s.d ? "← towards the light" : "away →"), L0 + 12, 78, { size: 16, c: k.soft });
      const x0 = 640; k.line([[x0, 258], [x0 + Lp, 258]], k.ink, 2); k.line([[x0, 252], [x0, 264]], k.ink, 2); k.line([[x0 + Lp, 252], [x0 + Lp, 264]], k.ink, 2);
      k.text("stripes " + L.toFixed(3) + " µm", R0 - 10, 290, { align: "right", size: 16 });
      k.text("light in the glass: 1.056 µm", L0 + 10, 290, { size: 16, c: k.soft });
      k.line([[L0, 56], [R0, 56], [R0, 296], [L0, 296], [L0, 56]], k.ink, 2);
      /* ---- what comes of it ---- */
      k.text("this sound: pitch " + (found ? fB : v / L / 1000).toFixed(2) + " GHz, speed " + v.toFixed(0) + " m/s", 678, 330, { align: "center", size: 18 });
      k.text("light that comes back, from " + SENDS + " stripes", 678, 366, { align: "center", size: 18, c: k.soft });
      k.box(498, 380, 360, 20, k.soft, 0.22); k.box(498, 380, 360 * S, 20, k.gold, 0.95);
      k.text(Math.round(100 * S) + "% of the most", 678, 426, { align: "center", size: 18 });
      if (found) {
        k.text("echoes in step", 678, 462, { align: "center", bold: true, size: 22 });
        k.text("pitch " + (s.d ? "up" : "down") + " by " + fB.toFixed(2) + " GHz", 678, 492, { align: "center", bold: true, size: 22 });
      } else k.text(S > 0.5 ? "not quite in step" : "the echoes spoil each other", 678, 470, { align: "center", size: 20, c: k.soft });
    } });

  Lab("fig2", { h: 400, label: "The line in the echo's pitch from one place on the fibre, moved by stretching and by warming",
    say: (s) => "Stretched " + s.o + " millionths and warmed " + s.w + " degrees: the line has moved by " + moved(s.o, s.w).toFixed(0) + " megahertz.",
    find: [["Move the line by 25 MHz by stretching only.", (s) => s.w === 0 && Math.abs(moved(s.o, s.w) - 25) < 0.3], ["Now move it by 25 MHz by warming only.", (s) => s.o === 0 && Math.abs(moved(s.o, s.w) - 25) < 0.3]],
    controls: [{ name: "o", label: "Stretch", min: 0, max: 1000, step: 10, value: 200, show: (v) => v + " millionths" },
      { name: "w", label: "Warmed by", min: 0, max: 40, step: 1, value: 5, show: (v) => v + " °C" }],
    draw(k, s) {
      const d = moved(s.o, s.w);
      const p = k.plot({ x: 70, y: 60, w: 780, h: 210, xr: [-40, 120], yr: [0, 1.2], xt: [-40, -20, 0, 20, 40, 60, 80, 100, 120], yt: [0, 1], xl: "move of the pitch (MHz)", yl: "echo from one place" });
      p.curve((f) => 1 / (1 + (f / 15) ** 2), k.soft, 2, [6, 5], 320);
      p.curve((f) => 1 / (1 + ((f - d) / 15) ** 2), k.red, 3.5, null, 320);
      if (d > 4) k.arrow(p.X(0), p.Y(1.08), p.X(d), p.Y(1.08), k.ink, 3);
      k.text("moved by " + d.toFixed(0) + " MHz", 460, 344, { align: "center", bold: true, size: 24 });
      k.text("the same as " + Math.round(d / 0.05) + " millionths of stretch alone, or " + d.toFixed(0) + " °C alone", 460, 380, { align: "center", size: 18, c: k.soft });
    } });
})();
