(function () {
  "use strict";
  /* The sources. lam: the colour (m). len: the length in which the light forgets its step, lam^2 / spread (m).
     Sodium has two colours 0.6 nm apart; each alone keeps its step for some 67 mm (Tolansky, as Wikipedia quotes). */
  const C = 299792458;
  const SRC = [
    { name: "white lamp", lam: 550e-9, len: 550e-9 ** 2 / 300e-9, rgb: [255, 255, 255] },
    { name: "green lamp", lam: 550e-9, len: 550e-9 ** 2 / 20e-9, rgb: [70, 210, 90] },
    { name: "sodium lamp", lam: 589.3e-9, len: 589.3e-9 ** 2 / 0.6e-9, own: 0.067, rgb: [255, 180, 30] },
    { name: "helium-neon laser", lam: 633e-9, len: C / 1.5e9, rgb: [240, 50, 50] }];
  /* how clear the stripes are, 0 to 1, when one way is x metres longer */
  const clear = (m, x) => { const s = SRC[m]; x = Math.abs(x);
    return s.own ? Math.abs(Math.cos(Math.PI * x / s.len)) * Math.exp(-x / s.own) : Math.exp(-((Math.PI * x / s.len) ** 2) / (4 * Math.LN2)); };
  const long = (x) => { const [f, u] = x < 1e-6 ? [1e9, "nm"] : x < 1e-3 ? [1e6, "µm"] : x < 1 ? [1e3, "mm"] : x < 1000 ? [1, "m"] : [1e-3, "km"], v = x * f; return (v < 9.95 ? v.toFixed(1) : v.toFixed(0)) + " " + u; };
  const rgb = (c, a) => "rgb(" + c.map((v) => Math.round(v * Math.max(0, Math.min(1, a)))).join(",") + ")";
  const INK = [(a) => "rgba(150, 150, 170, " + a + ")", (a) => "rgba(40, 170, 70, " + a + ")", (a) => "rgba(220, 140, 0, " + a + ")", (a) => "rgba(230, 40, 60, " + a + ")"];
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  /* the wave a distance p along the beam, p counted in waves: its beat holds for about M waves, then wanders */
  const phase = (p, M) => { const i = Math.floor(p / M), f = p / M - i, e = f * f * (3 - 2 * f); return 2 * Math.PI * 1.5 * (hash(i) * (1 - e) + hash(i + 1) * e); };
  const wave = (p, M) => Math.cos(2 * Math.PI * p + phase(p, M));

  Lab("fig1", { h: 540, animate: true, warm: 2, label: "A lamp, a half mirror, two mirrors and a screen with stripes; and the two waves that meet at the screen",
    say: (s) => "The " + SRC[s.src].name + ", one way longer by " + long(10 ** s.u) + ". The stripes are " + Math.round(100 * clear(s.src, 10 ** s.u)) + " percent clear.",
    find: [["Get clear stripes with the white lamp.", (s) => s.src === 0 && clear(0, 10 ** s.u) > 0.5], ["Find where the green lamp's stripes fade out: under 10% clear.", (s) => s.src === 1 && clear(1, 10 ** s.u) < 0.1]],
    controls: [{ name: "src", label: "Source", options: ["White lamp", "Green lamp", "Sodium lamp", "Laser"], value: 1 },
      { name: "u", label: "One way longer by", min: -7, max: 3, step: 0.02, value: -6.3, show: (v) => long(10 ** v) }],
    draw(k, s, t) {
      const S = SRC[s.src], x = 10 ** s.u, V = clear(s.src, x), col = INK[s.src];
      /* ---- the set-up ---- */
      const bx = 190, by = 170, move = 14 * (+s.u + 7) * 0.6, m2 = 300 + move;
      k.box(20, by - 22, 66, 44, k.ink, 0.85); k.dot(86, by, 7, col(1)); k.text(S.name, 20, by + 46, { c: k.soft, size: 16 });
      k.line([[86, by], [bx, by]], col(1), 4);
      k.line([[bx - 30, by + 30], [bx + 30, by - 30]], k.cyan, 6); k.text("half mirror", bx - 36, by - 38, { align: "right", c: k.soft, size: 16 });
      k.line([[bx, by], [bx, 62]], col(0.8), 4); k.box(bx - 34, 50, 68, 12, k.ink); k.text("mirror", bx + 44, 62, { c: k.soft, size: 16 });
      k.line([[bx, by], [m2, by]], col(0.8), 4); k.box(m2, by - 34, 12, 68, k.ink); k.text("mirror", m2 + 6, by - 44, { align: "center", c: k.soft, size: 16 });
      k.arrow(286, by + 48, 410, by + 48, k.soft, 2); k.arrow(410, by + 48, 286, by + 48, k.soft, 2); k.text("on a slide", 348, by + 72, { align: "center", c: k.soft, size: 16 });
      k.line([[bx, by], [bx, 278]], col(0.8), 4);
      /* the screen: stripes across a slightly tilted mirror */
      const X0 = bx - 90, Y0 = 280;
      k.box(X0 - 4, Y0 - 4, 188, 128, "#12131a");
      for (let i = 0; i < 180; i += 2) {
        const at = x + (i / 180 - 0.5) * 6e-6;
        const v = clear(s.src, at), I = (lam) => (1 + v * Math.cos(2 * Math.PI * at / lam)) / 2;
        k.box(X0 + i, Y0, 2.6, 120, s.src === 0 ? "rgb(" + [630e-9, 540e-9, 460e-9].map((l) => Math.round(235 * I(l))).join(",") + ")" : rgb(S.rgb, I(S.lam)));
      }
      k.text("screen", X0 + 90, Y0 + 148, { align: "center", c: k.soft, size: 17 });
      k.text(V > 0.5 ? "clear stripes" : V > 0.1 ? "faint stripes" : "no stripes: even light", X0 + 90, Y0 + 182, { align: "center", bold: true, size: 21 });
      Lab.parts.frame(k, [bx - 14, Y0 + 46, bx + 14, Y0 + 74], [466, 260], [466, 330]);
      /* ---- the two waves where they meet ---- */
      const L0 = 466, R0 = 890, M = (s.src === 2 ? 0.067 : S.len) / S.lam, D = x / S.lam, run = t * 1.2;
      k.box(L0, 56, R0 - L0, 274, k.paper);
      const trace = (y, f, c, w) => { const q = []; for (let px = 0; px <= 400; px += 2.5) q.push([L0 + 12 + px, y - f(px / 400 * 12 - run)]); k.line(q, c, w); };
      trace(112, (p) => 24 * wave(p, M), col(1), 3);
      /* the waves run to the right, so the one that arrives D later is the first one at p + D. Later than the memory, the step between the two never holds still */
      const kept = S.own ? Math.exp(-x / S.own) : V, slip = (1 - kept) * phase(t, 1);
      const later = (p) => Math.cos(2 * Math.PI * (p + D) + phase(p + D, M) + slip);
      trace(184, (p) => 24 * later(p), col(1), 3);
      trace(284, (p) => 22 * (wave(p, M) + later(p)), k.ink, 3);
      k.text("by one mirror", L0 + 10, 76, { size: 16, c: k.soft }); k.text("by the other, later", L0 + 10, 154, { size: 16, c: k.soft }); k.text("together", L0 + 10, 232, { size: 16, c: k.soft });
      k.line([[L0, 220], [R0, 220]], k.ink, 1);
      k.line([[L0, 56], [R0, 56], [R0, 330], [L0, 330], [L0, 56]], k.ink, 2);
      k.text("the two waves at one spot of the screen", 678, 38, { align: "center", bold: true, size: 20 });
      if (s.src === 2) { const off = (x / S.len) % 1; k.text("its two colours' stripes: " + Math.min(off, 1 - off).toFixed(2) + " of a stripe apart", 678, 354, { align: "center", size: 17 }); }
      else k.text("the beat holds for about " + long(S.len), 678, 354, { align: "center", size: 17 });
      /* ---- how clear, against how much longer ---- */
      const g = k.plot({ x: 520, y: 402, w: 350, h: 90, xr: [-7, 3], yr: [0, 1], xt: [], yt: [0, 1], xl: "", yl: "how clear the stripes are" });
      if (s.src === 2) {                 // too many ups and downs to draw one by one: shade them
        for (let u = -2.5; u < 3; u += 0.02) k.line([[g.X(u), g.Y(0)], [g.X(u), g.Y(Math.exp(-(10 ** u) / S.own))]], col(0.3), 2);
        const q = []; for (let u = -7; u <= -2.5; u += 0.006) q.push([g.X(u), g.Y(clear(2, 10 ** u))]); k.line(q, col(1), 3);
      } else g.curve((u) => clear(s.src, 10 ** u), col(1), 3, null, 900);
      [[-6, "1 µm"], [-3, "1 mm"], [0, "1 m"], [3, "1 km"]].forEach(([u, name]) => { k.line([[g.X(u), g.Y(0)], [g.X(u), g.Y(0) + 6]], k.soft, 1.5); k.text(name, g.X(u), g.Y(0) + 26, { align: "center", c: k.soft, size: 16 }); });
      k.dot(g.X(+s.u), g.Y(V), 7, k.ink);
    } });

  /* ---- fig2: a wide lamp and two slits, 1 m from the lamp and 1 m from the screen ---- */
  const LAM = 550e-9;
  const vis = (d, w) => { const q = Math.PI * d * 1e-3 * w * 1e-3 / LAM; return Math.abs(Math.sin(q) / q); };
  Lab("fig2", { h: 440, label: "A lamp of some width lights two slits; the stripes of each point of the lamp, and their sum",
    say: (s) => "Lamp " + (+s.w).toFixed(2) + " mm wide, slits " + (+s.d).toFixed(2) + " mm apart. The stripes are " + Math.round(100 * vis(s.d, s.w)) + " percent clear.",
    find: [["Wash the stripes out: under 10% clear.", (s) => vis(s.d, s.w) < 0.1], ["Now, without touching the slits, bring them back: over 60%.", (s) => s.washed === +s.d && vis(s.d, s.w) > 0.6]],
    controls: [{ name: "w", label: "Width of the lamp", min: 0.1, max: 3, step: 0.05, value: 0.4, show: (v) => (+v).toFixed(2) + " mm" },
      { name: "d", label: "Slits apart", min: 0.1, max: 2, step: 0.05, value: 0.5, show: (v) => (+v).toFixed(2) + " mm" }],
    draw(k, s) {
      const V = vis(s.d, s.w); if (V < 0.1) s.washed = +s.d;
      const cy = 150, hw = 6 + 20 * s.w, hd = 8 + 26 * s.d;
      k.box(30, cy - hw, 20, 2 * hw, k.gold, 0.95); k.text("lamp", 40, 262, { align: "center", c: k.soft, size: 17 });
      k.box(176, cy - 90, 10, 90 - hd - 4, k.ink); k.box(176, cy - hd + 4, 10, 2 * hd - 8, k.ink); k.box(176, cy + hd + 4, 10, 86 - hd, k.ink);
      k.text("two slits", 181, 262, { align: "center", c: k.soft, size: 17 });
      for (const y of [cy - hw, cy, cy + hw]) for (const q of [cy - hd, cy + hd]) k.line([[50, y], [176, q]], k.gold, 1);
      const period = LAM * 1 / (s.d * 1e-3) * 1e3;                        // mm on the screen
      const sum = (y) => (1 + Math.sin(Math.PI * s.d * s.w * 1e-6 / LAM) / (Math.PI * s.d * s.w * 1e-6 / LAM) * Math.cos(2 * Math.PI * y / period)) / 2;
      k.box(318, cy - 94, 48, 188, "#12131a");
      for (let i = 0; i < 180; i += 2) k.box(322, cy - 90 + i, 40, 2.6, rgb([150, 230, 110], sum((i / 180 - 0.5) * 6)));
      k.text("screen", 342, 262, { align: "center", c: k.soft, size: 17 });
      k.line([[186, cy - hd], [318, cy]], k.gold, 1); k.line([[186, cy + hd], [318, cy]], k.gold, 1);
      const g = k.plot({ x: 450, y: 50, w: 420, h: 200, xr: [-3, 3], yr: [0, 1], xt: [-3, -2, -1, 0, 1, 2, 3], yt: [0, 1], xl: "place on the screen (mm)", yl: "brightness" });
      for (const [f, c] of [[-0.5, k.cyan], [0, k.soft], [0.5, k.red]]) g.curve((y) => (1 + Math.cos(2 * Math.PI * (y + f * s.w) / period)) / 2, c, 1.3, null, 300);
      g.curve(sum, k.ink, 4, null, 300);
      k.text("thin lines: from the top, middle and bottom of the lamp", 660, 320, { align: "center", c: k.soft, size: 17 });
      k.text("thick: all of it together", 660, 344, { align: "center", c: k.soft, size: 17 });
      k.text("stripes " + Math.round(100 * V) + "% clear", 450, 396, { align: "center", bold: true, size: 26 });
      k.text("lamp to slits and slits to screen: 1 m each, green light", 450, 428, { align: "center", c: k.soft, size: 17 });
    } });
})();
