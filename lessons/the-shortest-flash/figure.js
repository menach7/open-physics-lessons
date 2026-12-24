(function () {
  "use strict";
  let RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const L = 1.5, C = 299792458;
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const phase = (s, j) => (+s.p === 1 ? 0 : 2 * Math.PI * hash(j + 3));
  /* The light's strength at time x (radians of one round trip), in units of its average: N equal colours, evenly spaced. */
  const power = (s, x) => { let a = 0, b = 0; for (let j = 0; j < +s.N; j++) { const q = j * x + phase(s, j); a += Math.cos(q); b += Math.sin(q); } return (a * a + b * b) / +s.N; };
  const peak = (s) => { let m = 0; for (let i = 0; i < 2400; i++) m = Math.max(m, power(s, 2 * Math.PI * i / 2400)); return m; };
  const hue = (u) => "hsl(" + Math.round(350 * u * 0.78) + ", 80%, 55%)";

  Lab("fig1", { h: 620, foot: true, animate: true, warm: 1.2, label: "A laser 1.5 metres long with many colours inside; some of the colours at one spot; and their sum over one round trip",
    say: (s) => s.N + " colours, " + (+s.p === 1 ? "in step" : "at random") + ": the strongest moment is " + peak(s).toFixed(1) + " times the average.",
    find: [["Make a peak at least 20 times the average.", (s) => peak(s) >= 20], ["With 20 colours or more, have no clear peak: nothing over 8 times the average.", (s) => +s.N >= 20 && peak(s) <= 8]],
    controls: [{ name: "N", label: "Number of colours", min: 1, max: 50, step: 1, value: 5 }, { name: "p", label: "Their crests", options: ["At random", "In step (locked)"], value: 1 }],
    draw(k, s, t) {
      ({ red: RED } = k);
      const N = +s.N, locked = +s.p === 1, Y = 128, m = peak(s);
      /* ---- the set-up ---- */
      k.box(36, Y - 34, 10, 68, k.ink); k.box(350, Y - 34, 10, 68, k.ink);
      k.box(92, Y - 20, 70, 40, k.cyan, 0.35); k.line([[92, Y - 20], [162, Y - 20], [162, Y + 20], [92, Y + 20], [92, Y - 20]], k.ink, 1.5);
      const width = Math.max(4, 90 / N), u = (t / 2.4) % 1;                       // one round trip every 2.4 s on screen
      const bump = (x0, x1, at, h) => Array.from({ length: 161 }, (_, i) => { const x = x0 + (x1 - x0) * i / 160; return [x, Y - h * Math.exp(-(((x - at) / width) ** 2))]; });
      if (locked && N > 1) {
        const h = Math.min(52, 12 + N * 1.4), at = u < 0.5 ? 46 + 304 * 2 * u : 350 - 304 * 2 * (u - 0.5);
        k.line(bump(46, 350, at, h), RED, 3);
        const out = 360 + 110 * (((u + 0.5) % 1) / 0.18);                          // what leaked out when the flash met the right mirror
        if (out < 448) k.line(bump(Math.max(360, out - 3 * width), Math.min(450, out + 3 * width), out, h * 0.45), RED, 2.5);
      } else {
        const wob = (x) => Y - 7 - 6 * (locked ? 0 : Math.sin(x * 0.11 + 7 * t) * Math.sin(x * 0.037 - 4 * t));
        k.line(Array.from({ length: 101 }, (_, i) => [46 + 3.04 * i, wob(46 + 3.04 * i)]), RED, 2.5);
        const gone = (x) => Y - 7 - 6 * (locked ? 0 : Math.sin(x * 0.11 - 7 * t) * Math.sin(x * 0.037 - 4 * t));      // outside, it can only move away
        k.line(Array.from({ length: 31 }, (_, i) => [360 + 3 * i, gone(360 + 3 * i)]), RED, 2);
      }
      k.text("mirror", 41, 196, { align: "center", c: k.soft, size: 16 }); k.text("mirror", 348, Y - 58, { align: "center", c: k.soft, size: 16 });
      k.text("crystal", 127, 174, { align: "center", c: k.soft, size: 16 }); k.text("light out", 418, 196, { align: "center", c: k.soft, size: 16 });
      k.line([[36, 214], [360, 214]], k.soft, 1.5); k.line([[36, 208], [36, 220]], k.soft, 1.5); k.line([[360, 208], [360, 220]], k.soft, 1.5);
      k.text("1.5 m", 198, 236, { align: "center", c: k.soft, size: 16 });
      Lab.parts.frame(k, [222, Y - 9, 240, Y + 9], [486, 40], [486, 290]);
      /* ---- the colours at one spot ---- */
      k.box(486, 40, 394, 250, k.paper); k.line([[486, 40], [880, 40], [880, 290], [486, 290], [486, 40]], k.ink, 2);
      k.text("colours at one spot (drawn slow)", 683, 30, { align: "center", bold: true, size: 18 });
      const shown = Math.min(7, N), gap = 224 / shown;
      for (let i = 0; i < shown; i++) { const j = shown === 1 ? 0 : Math.round(i * (N - 1) / (shown - 1)), y = 52 + gap * (i + 0.5), f = 4 + 1.6 * (shown === 1 ? 0 : i / (shown - 1));
        k.line(Array.from({ length: 181 }, (_, n) => { const x = n / 180 - 0.5; return [496 + 374 * n / 180, y - Math.min(13, gap * 0.36) * Math.cos(2 * Math.PI * f * x + phase(s, j))]; }), hue(N === 1 ? 0 : j / (N - 1)), 2.2); }
      k.line([[683, 46], [683, 282]], k.ink, 1.5, [5, 5]);
      k.text(N > 7 ? "7 of the " + N + " colours" : N === 1 ? "1 colour" : "all " + N + " colours", 683, 308, { align: "center", c: k.soft, size: 16 });
      /* ---- the sum ---- */
      const g = k.plot({ x: 80, y: 350, w: 780, h: 182, xr: [0, 10], yr: [0, 50], xt: [0, 2, 4, 6, 8, 10], yt: [0, 10, 20, 30, 40, 50], xl: "time (ns): one trip there and back", yl: "strength ÷ average" });
      k.line(Array.from({ length: 781 }, (_, i) => { const v = 10 * i / 780; return [g.X(v), g.Y(Math.min(50, power(s, 2 * Math.PI * (v - 5) / 10)))]; }), RED, 2.5);
      k.foot(N === 1 ? "one colour: the same all the time" : "strongest moment: " + (m < 9.95 ? m.toFixed(1) : Math.round(m)) + " times the average");
    } });

  /* ---- fig2: a flash from a wide band ---- */
  const LAM = 800e-9, PERIOD = LAM / C * 1e15;                                       // one swing of 800 nm light, fs
  const short = (nm) => 0.441 * LAM * LAM / (C * nm * 1e-9) * 1e15;                  // shortest bell-shaped flash, fs
  Lab("fig2", { h: 400, foot: true, label: "The shortest flash that a band of colours around 800 nanometres can make, with its swings",
    say: (s) => { const nm = 10 ** +s.b; return "A band " + Math.round(nm) + " nanometres wide: the flash lasts " + short(nm).toFixed(short(nm) < 20 ? 1 : 0) + " femtoseconds, " + (short(nm) / PERIOD).toFixed(1) + " swings."; },
    find: [["Make a flash of only three swings.", (s) => short(10 ** +s.b) / PERIOD <= 3.05]],
    controls: [{ name: "b", label: "Width of the band", min: 0, max: 2.48, step: 0.01, value: 1.7, show: (v) => Math.round(10 ** v) + " nm" }],
    draw(k, s) {
      ({ red: RED } = k);
      const nm = 10 ** +s.b, dt = short(nm), W = Math.max(30, 1.5 * dt), many = W / PERIOD > 45;
      const step = W > 800 ? 500 : W > 300 ? 200 : W > 120 ? 100 : W > 45 ? 20 : 10;
      const ticks = []; for (let v = -Math.floor(W / step) * step; v <= W; v += step) ticks.push(v);
      const g = k.plot({ x: 80, y: 46, w: 780, h: 260, xr: [-W, W], yr: [-1.15, 1.15], xt: ticks, yt: [-1, 0, 1], xl: "time (fs)", yl: "field" });
      const env = (v) => Math.exp(-2 * Math.LN2 * (v / dt) ** 2);                     // the field's bell; its square is half at ±dt/2
      if (!many) k.line(Array.from({ length: 1561 }, (_, i) => { const v = -W + 2 * W * i / 1560; return [g.X(v), g.Y(env(v) * Math.cos(2 * Math.PI * v / PERIOD))]; }), RED, 2.5);
      for (const sign of [1, -1]) k.line(Array.from({ length: 261 }, (_, i) => { const v = -W + 2 * W * i / 260; return [g.X(v), g.Y(sign * env(v))]; }), many ? RED : k.soft, many ? 3 : 1.5, many ? null : [5, 5]);
      k.line([[g.X(-dt / 2), g.Y(-1.08)], [g.X(dt / 2), g.Y(-1.08)]], k.ink, 3);
      if (many) k.text("too many swings to draw: only the outline", 470, 186, { align: "center", c: k.soft, size: 16 });
      k.foot("flash: " + (dt < 20 ? dt.toFixed(1) : Math.round(dt)) + " fs long, " + (dt / PERIOD < 20 ? (dt / PERIOD).toFixed(1) : Math.round(dt / PERIOD)) + " swings of the light");
    } });
})();
