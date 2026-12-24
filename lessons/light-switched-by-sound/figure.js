(function () {
  "use strict";
  /* v: speed of the sound (m/s). A red laser, 633 nm. */
  const STUFF = [{ name: "tellurium dioxide", v: 4200 }, { name: "glass", v: 5965 }];
  const RED = (a) => "rgba(230, 40, 60, " + a.toFixed(3) + ")";
  /* a round (Gaussian) beam, d wide where its brightness has fallen to 1/e^2; the share of it below a line z above its centre */
  const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
  const below = (z, d) => 0.5 * (1 + erf(z / (Math.SQRT2 * d / 4)));
  const rise = (s) => 0.6408 * (s.d / 1000) / STUFF[s.m].v * 1e9;                  // 10% to 90%, ns
  const START = 0.75, TMAX = 300;                                                  // the edge starts START beam widths below; ns shown
  const clock = (t) => Math.min(TMAX, ((t % 8) / 6) * TMAX);                       // one run takes 6 s, then rests 2 s

  Lab("fig1", { h: 520, animate: true, warm: 3, label: "Sound switched on in a crystal: its front edge crosses the laser beam and the new beam lights up",
    say: (s) => "A beam " + (+s.d).toFixed(2) + " millimetres wide in " + STUFF[s.m].name + ": the new beam takes " + rise(s).toFixed(1) + " nanoseconds to rise.",
    find: [["Switch in less than 10 ns.", (s) => rise(s) < 10], ["Make the switching take more than 100 ns.", (s) => rise(s) > 100]],
    controls: [{ name: "m", label: "Material", options: ["Tellurium dioxide", "Glass"], value: 0 },
      { name: "a", label: "Sound runs", options: ["Towards the light", "Away from it"], value: 0 },
      { name: "d", label: "Beam width", min: 0.02, max: 1, step: 0.01, value: 0.4, show: (v) => (+v).toFixed(2) + " mm" }],
    draw(k, s, t) {
      const v = STUFF[s.m].v, d = s.d / 1000, ns = clock(t), z = -START * d + v * ns * 1e-9, e = below(z, d), up = s.a === 0;
      /* ---- the set-up ---- */
      const cx = 190, cy = 200, y1 = 130, y2 = 280;
      /* the front of the sound, as drawn: it passes the beam as the front does in the zoom */
      const yf = Math.max(y1, Math.min(y2, up ? cy - (z / d) * 60 : cy + (z / d) * 60));
      const lit = ns > 0 ? (up ? [yf, y2] : [y1, yf]) : null;
      const apart = v / 80e6 * 160000;                                              // px between stripes in the zoom, to scale
      if (lit) for (let y = lit[0]; y < lit[1]; y += 1.5) k.box(150, y, 80, Math.min(1.9, lit[1] - y), k.violet, 0.1 + 0.5 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (y + (up ? 24 : -24) * t) / (apart * 0.9))) ** 2);
      k.line([[150, y1], [230, y1], [230, y2], [150, y2], [150, y1]], k.ink, 2);
      k.box(150, up ? y2 + 2 : y1 - 16, 80, 14, k.gold, 0.9);
      k.line([[66, 184], [cx, cy]], RED(1), 4); k.box(12, 168, 54, 32, k.ink, 0.85); k.text("laser", 39, 228, { align: "center", c: k.soft, size: 17 });
      k.line([[cx, cy], [352, cy + 21]], RED(0.12 + 0.88 * (1 - e)), 4); k.line([[cx, cy], [352, cy - 62]], RED(0.08 + 0.92 * e), 4);
      k.box(352, cy - 80, 26, 36, k.ink, 0.25 + 0.6 * e); k.line([[352, cy - 80], [378, cy - 80], [378, cy - 44], [352, cy - 44], [352, cy - 80]], k.ink, 2);
      k.text("detector", 365, cy - 20, { align: "center", c: k.soft, size: 17 });
      k.ring(cx, cy, 9, "#8a8fa8", 3);
      /* the source and its switch */
      const yw = up ? y2 + 16 : y1 - 16;
      k.box(108, 370, 164, 50, k.paper); k.line([[108, 370], [272, 370], [272, 420], [108, 420], [108, 370]], k.ink, 2);
      k.text("80 MHz source", 190, 401, { align: "center", bold: true, size: 17 });
      if (up) k.line([[190, yw], [190, 320]], k.ink, 2); else k.line([[190, yw], [190, 84], [112, 84], [112, 320], [190, 320]], k.ink, 2);
      k.dot(190, 320, 4, k.ink); k.dot(190, 354, 4, k.ink); k.line([[190, 354], ns > 0 ? [190, 322] : [210, 328]], k.ink, 3); k.line([[190, 354], [190, 370]], k.ink, 2);
      k.text(ns > 0 ? "switch: on" : "switch: off", 216, 342, { size: 17, c: k.soft });
      if (up) k.text("sound maker", 236, y2 + 14, { size: 17, c: k.soft }); else k.text("sound maker", 196, y1 - 30, { size: 17, c: k.soft });
      k.text("new colour: laser " + (up ? "+" : "−") + " 80 MHz", 220, 462, { align: "center", bold: true, size: 19 });
      Lab.parts.frame(k, [cx - 14, cy - 14, cx + 14, cy + 14], [466, 56], [466, 300]);
      /* ---- the edge of the sound crossing the beam, 1.5 mm of crystal from top to bottom ---- */
      const L0 = 466, R0 = 890, zy = 178, PX = 160 * 1000;                          // pixels per metre
      k.box(L0, 56, R0 - L0, 244, k.paper);
      const edgeY = up ? zy - z * PX : zy + z * PX, a0 = up ? Math.max(58, edgeY) : 58, a1 = up ? 298 : Math.min(298, edgeY);
      for (let y = a0; y < a1; y += 1.5) k.box(L0 + 2, y, R0 - L0 - 4, Math.min(1.9, a1 - y), k.violet, 0.05 + 0.4 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (y + (up ? 40 : -40) * t) / apart)) ** 2);
      /* the beam: brightest in the middle, d wide */
      const w = s.d * 160;
      for (let i = -12; i <= 12; i++) { const u = (i / 12) * w * 0.6, q = Math.exp(-8 * (u / w) ** 2); k.line([[L0 + 10, zy + u], [R0 - 10, zy + u]], RED(0.06 + 0.5 * q), Math.max(1.5, w * 0.06)); }
      if (edgeY > 58 && edgeY < 298) k.line([[L0 + 2, edgeY], [R0 - 2, edgeY]], k.ink, 2.5);
      k.line([[R0 - 34, zy - w / 2], [R0 - 34, zy + w / 2]], k.ink, 2); for (const y of [zy - w / 2, zy + w / 2]) k.line([[R0 - 41, y], [R0 - 27, y]], k.ink, 2);
      k.text((+s.d).toFixed(2) + " mm", R0 - 46, zy - w / 2 - 6, { align: "right", bold: true, size: 17 });
      k.line([[L0, 56], [R0, 56], [R0, 300], [L0, 300], [L0, 56]], k.ink, 2);
      k.text("the front of the sound at the beam", 678, 38, { align: "center", bold: true, size: 21 });
      k.text(up ? "sound runs up" : "sound runs down", 480, 80, { size: 17 });
      /* ---- the light in the new beam against time ---- */
      const p = k.plot({ x: 520, y: 340, w: 320, h: 118, xr: [0, TMAX], yr: [0, 1.05], xt: [0, 100, 200, 300], yt: [0, 1], yl: "new beam" });
      p.curve((x) => below(-START * d + v * x * 1e-9, d), k.red, 3.5);
      for (const q of [0.1, 0.9]) k.line([[p.X(0), p.Y(q)], [p.X(TMAX), p.Y(q)]], k.soft, 1, [5, 5]);
      k.dot(p.X(ns), p.Y(e), 7, k.red); k.text("ns", p.X(TMAX) + 30, p.Y(0) + 20, { size: 15, c: k.soft });
      k.text("rise from 10% to 90%: " + rise(s).toFixed(rise(s) < 20 ? 1 : 0) + " ns", 660, 512, { align: "center", bold: true, size: 20 });
    } });

  /* ---- fig2: the colour. Angles drawn far larger than real ---- */
  Lab("fig2", { h: 440, animate: true, label: "The arrows of light and sound close into a triangle, and the two beams beat on a detector",
    say: (s) => "Sound of " + s.f + " megahertz running " + (s.a ? "away from" : "towards") + " the light makes the new beam " + (s.a ? "lower" : "higher") + " by " + s.f + " megahertz.",
    find: [["Make the light lower by 100 MHz.", (s) => s.a === 1 && s.f === 100]],
    controls: [{ name: "a", label: "Sound runs", options: ["Towards the light", "Away from it"], value: 0 },
      { name: "f", label: "Sound pitch", min: 40, max: 120, step: 1, value: 80, show: (v) => v + " MHz" }],
    draw(k, s, t) {
      const up = s.a === 0, th = (s.f / 80) * 17 * Math.PI / 180, K = 300, x0 = 60, y0 = 210;
      const A = [x0, y0], B = [x0 + K * Math.cos(th), y0 + K * Math.sin(th)], C = [x0 + K * Math.cos(th), y0 - K * Math.sin(th)];
      /* towards: light in (A to B) plus sound (B up to the tip) is light out. away: light out plus sound (running down) is light in */
      const D = [B[0], y0 + K * Math.sin(th)], E = [x0 + K * Math.cos(th), y0 - K * Math.sin(th)];
      k.text("the arrows of the waves", 210, 30, { align: "center", bold: true, size: 20 });
      if (up) { const T = [B[0], B[1] - 2 * K * Math.sin(th)]; k.arrow(...A, ...B, k.ink, 4); k.arrow(...B, ...T, k.violet, 4); k.arrow(...A, ...T, k.red, 5); }
      else { k.arrow(...A, ...C, k.red, 5); k.arrow(...E, ...D, k.violet, 4); k.arrow(...A, ...B, k.ink, 4); }
      k.text("light in", x0 + 160, y0 + 160 * Math.tan(th) + 24, { align: "right", c: k.ink, size: 18 }); k.text("light out", x0 + 160, y0 - 160 * Math.tan(th) - 12, { align: "right", c: k.red, size: 18, bold: true });
      k.text("sound", B[0] + 12, y0 + 6, { c: k.violet, size: 18, bold: true });
      k.text(up ? "light in + sound = light out" : "light in = light out + sound", 210, 372, { align: "center", bold: true, size: 21 });
      k.text("angles drawn far larger than real", 210, 400, { align: "center", c: k.soft, size: 16 });
      /* the straight and the new beam falling together on a detector */
      const p = k.plot({ x: 540, y: 80, w: 320, h: 200, xr: [0, 50], yr: [0, 2.1], xt: [0, 25, 50], yt: [0, 1, 2], xl: "time (ns)", yl: "detector" });
      const T = 1000 / s.f;
      p.curve((x) => 1 + Math.cos(2 * Math.PI * x / T), k.cyan, 3.5);
      const now = (t * 6) % 50; k.dot(p.X(now), p.Y(1 + Math.cos(2 * Math.PI * now / T)), 7, k.cyan);
      k.text("both beams on one detector", 700, 30, { align: "center", bold: true, size: 20 });
      k.text("it flickers " + s.f + " million times a second", 700, 364, { align: "center", size: 19 });
      k.text("the new beam is " + (up ? "higher" : "lower") + " by " + s.f + " MHz", 700, 396, { align: "center", bold: true, size: 21 });
    } });
})();
