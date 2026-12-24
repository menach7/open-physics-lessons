(function () {
  "use strict";
  /* All in MHz. A polystyrene speck of radius r (nm) on a glass ball of radius 50 um, light of 1550 nm. */
  const split = (r) => 2.03 * (r / 50) ** 3;                 // how far the moving dip goes
  const more = (r) => 0.0074 * (r / 50) ** 6;                // how much wider it gets (light thrown away)
  const widthAt = (Q) => 193.4e6 / Q;                        // the width of the line with no speck
  /* The light left in the fibre at colour x (from the ring's own): each standing wave takes its share. */
  const left = (x, w, r) => {
    const part = (width, at) => { const a = w / 4, h = width / 2, d = x - at, q = h * h + d * d; return [a * h / q, -a * d / q]; };
    const [a, b] = part(w, 0), [c, e] = part(w + more(r), -split(r));
    return (1 - a - c) ** 2 + (b + e) ** 2;
  };
  const mhz = (v) => (v < 0.095 ? v.toFixed(3) : v < 9.95 ? v.toFixed(2) : v.toFixed(1)) + " MHz";
  const W1 = widthAt(1e8);
  const widths = (r) => (more(r) > 0.1 ? W1.toFixed(1) + " and " + (W1 + more(r)).toFixed(1) : "about " + W1.toFixed(1));   // the dip that stays, then the one that moves

  Lab("fig1", { h: 500, animate: true, label: "A laser, a fibre, a ring with one speck on its rim and a detector; the ring enlarged, and the light left in the fibre",
    say: (s) => (s.wave ? "The wave with a node at the speck." : "The wave with its crest at the speck.") + (s.r ? " The speck has a radius of " + s.r + " nanometres. The two dips are " + mhz(split(s.r)) + " apart and " : " There is no speck: one dip, ") + widths(s.r) + " megahertz wide.",
    find: [["Make the two dips just separate.", (s) => s.r >= 43 && s.r <= 57]],
    controls: [{ name: "wave", options: ["Crest at the speck", "Node at the speck"], value: 0 },
      { name: "r", label: "Speck radius", min: 0, max: 150, step: 1, value: 20, show: (v) => v + " nm" }],
    draw(k, s, t) {
      const cx = 200, cy = 180, R = 118, A = 20, at = -Math.PI / 4, swing = Math.cos(3 * t), mine = s.wave ? 0 : -split(s.r);
      /* the set-up, small: the laser is tuned to the dip of the wave drawn, and what is left in the fibre goes on to the detector */
      const sy0 = 392, small = 28, mid = Lab.parts.ringSetup(k, { x: cx, y: sy0, R: small, x0: 20, x1: 380, held: 1, left: left(mine, W1, s.r), name: "", wave: false });
      if (s.r) k.dot(cx + small * Math.cos(at), sy0 + small * Math.sin(at), 3 + 4 * s.r / 150, k.red);
      k.line([[cx - 34, sy0 - 34], [cx + 34, sy0 - 34], [cx + 34, sy0 + 34], [cx - 34, sy0 + 34], [cx - 34, sy0 - 34]], k.ink, 2);
      k.line([[cx - 34, sy0 - 34], [cx - R * 0.72, cy + R * 0.72]], k.soft, 1.5); k.line([[cx + 34, sy0 - 34], [cx + R * 0.72, cy + R * 0.72]], k.soft, 1.5);
      const shape = (a) => (s.wave ? Math.sin(8 * (a - at)) : Math.cos(8 * (a - at)));      // 16 lumps of light
      const loop = (f) => Array.from({ length: 481 }, (_, i) => { const a = i / 480 * 2 * Math.PI, rr = R + f(a); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
      k.g.globalAlpha = 0.12; k.ring(cx, cy, R, k.cyan, 2 * A + 12); k.g.globalAlpha = 1;      // pale glass, so the wave stands out
      k.ring(cx, cy, R, k.line_, 1.5);
      k.g.globalAlpha = 0.6; k.line(loop((a) => A * Math.abs(shape(a))), k.soft, 1.5); k.line(loop((a) => -A * Math.abs(shape(a))), k.soft, 1.5); k.g.globalAlpha = 1;
      k.line(loop((a) => A * shape(a) * swing), k.gold, 3.5);
      const sx = cx + (R + A + 7) * Math.cos(at), sy = cy + (R + A + 7) * Math.sin(at), size = s.r ? 4 + 12 * s.r / 150 : 0;
      if (size) { k.dot(sx, sy, size, k.red); k.text("speck", sx + size + 8, sy - 8, { c: k.red, bold: true }); }
      k.text(!s.r ? "no speck yet" : s.wave ? "node at the speck:" : "crest at the speck:", cx, cy - 4, { align: "center", bold: true });
      if (s.r) k.text(s.wave ? "it does not feel it" : "it feels it", cx, cy + 26, { align: "center" });
      const p = k.plot({ x: 470, y: 112, w: 400, h: 270, xr: [-60, 10], yr: [0, 1.04], xl: "colour (MHz from the ring's own)", yl: "left in the fibre", xt: [-60, -40, -20, 0], yt: [0, 0.5, 1] });
      p.curve((x) => left(x, W1, s.r), k.gold, 3, [], 1400);
      k.arrow(p.X(mine), 394 - 4, p.X(mine), 366, k.gold, 3);
      k.text(s.r ? "dips " + mhz(split(s.r)) + " apart" : "no speck: one dip", 470, 34, { bold: true });
      k.text((s.r && more(s.r) <= 0.1 ? "each " : "") + widths(s.r) + " MHz wide", 470, 62, { c: k.soft, size: 18 });
      k.text("← lower frequency", 470, 450, { c: k.soft, size: 18 });
    } });

  const q = (s) => { const r = 10 ** s.lr, Q = 10 ** s.lq; return { r, Q, S: split(r), w: widthAt(Q) }; };
  const sup = (e) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[e];
  const big = (Q) => { const e = Math.floor(Math.log10(Q) + 1e-9); return (Q / 10 ** e).toFixed(1) + " × 10" + sup(e); };
  Lab("fig2", { h: 440, label: "The splitting and the width of the line, side by side",
    say: (s) => { const v = q(s); return "A speck of radius " + v.r.toFixed(0) + " nanometres, Q " + big(v.Q) + ". The splitting is " + mhz(v.S) + " and the line width " + mhz(v.w) + (v.S > v.w ? ": you can see it." : ": hidden inside the line."); },
    find: [["See a 25 nm speck split the line.", (s) => { const v = q(s); return v.r >= 24 && v.r <= 25.5 && v.S > v.w; }],
      ["At Q = 10⁸, see a speck that Q = 10⁷ would hide.", (s) => { const v = q(s); return Math.abs(s.lq - 8) < 0.015 && v.S > v.w && v.S < widthAt(1e7); }]],
    controls: [{ name: "lr", label: "Speck radius", min: 1, max: 2.176, step: 0.002, value: 1.778, show: (v) => (10 ** v).toFixed(0) + " nm" },
      { name: "lq", label: "Q of the ring", min: 7, max: 9, step: 0.01, value: 7.5, show: (v) => big(10 ** v) }],
    draw(k, s) {
      const v = q(s), lo = -(v.S + 3 * v.w), hi = 3 * v.w, span = hi - lo;
      const step = [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find((d) => span / d <= 5) || 100, ticks = [];
      for (let i = Math.ceil(lo / step); i * step <= hi; i++) ticks.push(Math.round(i * step * 10) / 10);
      const p = k.plot({ x: 60, y: 90, w: 500, h: 290, xr: [lo, hi], yr: [0, 1.04], xl: "colour (MHz from the ring's own)", yl: "left in the fibre", xt: ticks, yt: [0, 0.5, 1] });
      p.curve((x) => left(x, v.w, v.r), k.gold, 3, [], 1400);
      k.text(v.S > v.w ? "split: you can see it" : "hidden inside the line", 60, 36, { bold: true, size: 28 });
      /* two bars, on a scale that goes up by tens */
      const base = 380, top = 100, Y = (m) => base - (Math.log10(Math.max(0.01, Math.min(100, m))) + 2) / 4 * (base - top);
      for (const m of [0.01, 0.1, 1, 10, 100]) { k.line([[660, Y(m)], [870, Y(m)]], k.line_, 1); k.text(String(m), 650, Y(m) + 6, { align: "right", c: k.soft, size: 18 }); }
      for (const [x, m, c, name] of [[690, v.S, k.violet, "splitting"], [790, v.w, k.gold, "width"]]) {
        k.box(x, Y(m), 56, base - Y(m), c);
        k.text(name, x + 28, base + 28, { align: "center", bold: true });
        k.text(mhz(m), x + 28, base + 52, { align: "center", c: k.soft, size: 18 });
      }
      k.text("MHz, in steps of ten", 870, 80, { align: "right", c: k.soft, size: 18 });
    } });
})();
