(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const PI = Math.PI, C = 2.998e8;
  const freq = (u) => 1e6 * Math.pow(10, (u - 6) / 20), words = (f) => (f < 1e8 ? +(f / 1e6).toPrecision(2) : Math.round(f / 1e6)) + " MHz";
  const long = (f) => { const l = C / f; return l >= 10 ? Math.round(l) + " m" : l.toFixed(1) + " m"; };
  const uOf = (f) => Math.round(6 + 20 * Math.log10(f / 1e6));      // 1 MHz, 100 MHz and 1 GHz are steps of the slider
  /* a tunnel a metres wide, taken as a pipe with metal walls: past the limit c/2a a wave runs, below it it dies away */
  const tunnel = (s) => { const f = freq(+s.u), a = +s.w, k = 2 * PI * f / C, q = k * k - (PI / a) * (PI / a); return { f, a, fc: C / (2 * a), runs: q > 0, kz: q > 0 ? Math.sqrt(q) : 0, fall: q > 0 ? 0 : Math.sqrt(-q) }; };

  Lab("fig1", { h: 476, foot: true, animate: true, label: "A car driving into a tunnel under a hill, and the field inside the tunnel seen from above",
    say: (s) => { const q = tunnel(s); return words(q.f) + " in a tunnel " + q.a + " metres wide: " + (q.runs ? "the wave runs on." : "the wave dies away; " + s.d + " metres in, the field is " + Math.round(100 * Math.exp(-q.fall * s.d)) + " percent of that at the mouth."); },
    find: [["In a tunnel 10 m wide, find the lowest frequency that gets through.", (s) => { const q = tunnel(s); return +s.w === 10 && q.runs && q.f < 1.12 * q.fc; }],
      ["With AM, mark where the field has fallen to about 37% of what it is at the mouth.", (s) => { const q = tunnel(s); return q.f < 1.7e6 && !q.runs && Math.abs(Math.exp(-q.fall * s.d) - Math.exp(-1)) < 0.015; }]],
    controls: [{ name: "u", label: "Frequency", min: 0, max: 66, step: 1, value: uOf(1e6), show: (v) => words(freq(v)) },
      { name: "w", label: "Tunnel width", min: 4, max: 12, step: 1, value: 10, show: (v) => v + " m" },
      { name: "d", label: "Mark at", min: 0, max: 20, step: 0.2, value: 10, show: (v) => (+v).toFixed(1) + " m" },
      { press: (s) => { s.u = uOf(1e6); }, label: "AM radio" }, { press: (s) => { s.u = uOf(1e8); }, label: "FM radio" }, { press: (s) => { s.u = uOf(1e9); }, label: "a phone" }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const q = tunnel(s), d = +s.d;
      /* ---- the set-up ---- */
      k.area(Array.from({ length: 41 }, (_, i) => [430 + 11 * i, 130 - 112 * Math.sin(PI * i / 80)]).concat([[870, 130]]), k.wash);
      k.line(Array.from({ length: 41 }, (_, i) => [430 + 11 * i, 130 - 112 * Math.sin(PI * i / 80)]), k.soft, 2);
      k.line([[20, 130], [880, 130]], k.ink, 2);
      k.area([[466, 130], [466, 96], [478, 84], [498, 84], [510, 96], [510, 130]], k.ink, 0.75);
      k.line([[90, 130], [90, 40]], k.ink, 3); for (const r of [12, 22, 32]) for (const g of [-1, 1]) k.line(Array.from({ length: 9 }, (_, i) => { const a = -0.6 + 1.2 * i / 8; return [90 + g * r * Math.cos(a), 40 + r * Math.sin(a)]; }), RED, 1.5);
      k.box(352, 108, 52, 14, k.ink); k.box(362, 98, 30, 12, k.ink); for (const x of [364, 392]) k.dot(x, 123, 7, k.soft);
      k.text("mast", 90, 150, { align: "center", c: k.soft, size: 16 }); k.text("car", 378, 88, { align: "center", c: k.soft, size: 16 }); k.text("tunnel mouth", 488, 70, { align: "center", c: k.soft, size: 16 });
      k.line([[462, 80], [514, 80], [514, 130], [462, 130], [462, 80]], k.ink, 2); k.line([[462, 130], [20, 182]], k.soft, 1.5); k.line([[514, 130], [885, 182]], k.soft, 1.5);
      /* ---- inside, from above: 40 units for the 1 m of width would not fit, so 14 across and 36 along ---- */
      k.box(20, 182, 865, 284, k.paper); k.line([[20, 182], [885, 182], [885, 466], [20, 466], [20, 182]], k.ink, 2);
      k.text("the field in the tunnel, seen from above", 452, 206, { align: "center", bold: true, size: 17 });
      const L = 20, X = (z) => 60 + 40 * z, mid = 320, half = 7 * q.a;
      k.box(X(0), mid - half - 8, 800, 8, k.ink, 0.5); k.box(X(0), mid + half, 800, 8, k.ink, 0.5);
      const amp = (z) => (q.runs ? 1 : Math.exp(-q.fall * z)), phase = 2.6 * t;
      const lg = q.runs ? 2 * PI / q.kz : 0;
      if (!q.runs) { for (const g of [-1, 1]) k.line(Array.from({ length: 201 }, (_, i) => [X(L * i / 200), mid - g * half * 0.92 * amp(L * i / 200)]), k.soft, 1.5, [6, 5]);
        k.line(Array.from({ length: 201 }, (_, i) => [X(L * i / 200), mid - half * 0.92 * amp(L * i / 200) * Math.cos(phase)]), RED, 3.5); }
      else if (lg * 40 >= 16) k.line(Array.from({ length: 801 }, (_, i) => [X(L * i / 800), mid - half * 0.92 * Math.cos(q.kz * L * i / 800 - phase)]), RED, 3);
      else { k.box(X(0), mid - half * 0.92, 800, half * 1.84, RED, 0.25); k.text("crests too close together to draw", 460, mid - 6, { align: "center", size: 16 }); }
      /* the zigzag: the wave going to and fro between the walls */
      if (q.runs) { const al = Math.asin(q.fc / q.f), run = q.a / Math.tan(al) || 1e6, pts = []; let z = 0, side = 1; pts.push([X(0), mid + half]);
        while (z < L && pts.length < 80) { const next = Math.min(L, z + run), y0 = pts[pts.length - 1][1], y1 = mid - side * half; pts.push([X(next), y0 + (y1 - y0) * (next - z) / run]); z = next; side = -side; }
        k.line(pts, CYAN, 2.5, [8, 5]); }
      k.line([[X(d), mid - half - 8], [X(d), mid + half + 8]], k.ink, 2); k.dot(X(d), mid - half * 0.92 * amp(d), 5, k.ink);
      for (const z of [0, 5, 10, 15, 20]) k.text(z + " m", X(z), 446, { align: "center", c: k.soft, size: 15 });
      k.text("red: field on the middle line", 872, 232, { align: "right", c: k.soft, size: 15 });
      if (q.runs) k.text("blue: the zigzag path", 40, 232, { c: k.soft, size: 15 });
      k.foot(q.runs ? "the wave runs on" : "at the mark: " + Math.round(100 * amp(d)) + "% of the field", "wave " + long(q.f) + " long", "lowest that runs: " + words(q.fc));
    } });

  /* ---- fig2: a metal pipe 22.86 mm wide ---- */
  const A = 22.86e-3, FC = C / (2 * A), pipe = (f) => { const sin = Math.min(1, FC / f), cos = Math.sqrt(1 - sin * sin); return { sin, cos, angle: Math.asin(sin) * 180 / PI, lg: cos > 0 ? C / f / cos : Infinity }; };
  Lab("fig2", { h: 390, foot: true, animate: true, label: "A metal pipe 22.86 millimetres wide, seen from above: a wave zigzagging between its walls, and how fast a pulse gets along",
    say: (s) => { const f = +s.f * 1e9, q = pipe(f); return (f <= FC * 1.001 ? "At the limit the wave goes straight across and gets nowhere." : "At " + (+s.f).toFixed(2) + " gigahertz a pulse goes at " + q.cos.toFixed(2) + " of the speed of light."); },
    find: [["Make a pulse go at half the speed of light.", (s) => Math.abs(pipe(+s.f * 1e9).cos - 0.5) < 0.0045],
      ["Make the pulse almost stand still.", (s) => pipe(+s.f * 1e9).cos < 0.06]],
    controls: [{ name: "f", label: "Frequency", min: 6.56, max: 13, step: 0.01, value: 10, show: (v) => (+v).toFixed(2) + " GHz" }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const f = +s.f * 1e9, q = pipe(f), U = 6, top = 60, H = U * 22.86, X = (mm) => 40 + U * mm, long = 136;      // 6 units for one millimetre
      k.box(40, top - 9, 816, 9, k.ink, 0.5); k.box(40, top + H, 816, 9, k.ink, 0.5);
      k.text("metal pipe, 22.86 mm wide, seen from above", 448, 36, { align: "center", bold: true, size: 17 });
      /* one clock: light 40 mm a second, a pulse 40 cos, the crests 40 / cos. Below cos = 0.2 the crests' speed is capped, or they would flash past */
      if (Number.isFinite(q.lg)) { const step = q.lg * 1000, sh = (t * 40 / Math.max(0.2, q.cos)) % step; for (let z = sh - step; z < long + step; z += step) { if (z < 0 || z > long) continue; k.box(X(z) - 5, top + H * 0.14, 10, H * 0.72, RED, 0.25); k.line([[X(z), top + 6], [X(z), top + H - 6]], RED, 2.5); } }
      /* the path of one flat wave, bouncing, and a dot that rides it at the speed of light */
      const run = q.cos > 1e-3 ? 22.86 * q.cos / q.sin : 0, path = (z) => { const n = z / run, m = Math.floor(n), u = n - m; return top + H * (m % 2 ? u : 1 - u); };
      if (run > 2) k.line(Array.from({ length: 401 }, (_, i) => [X(long * i / 400), path(long * i / 400)]), CYAN, 2.5, [8, 5]);
      else k.line([[X(2), top], [X(2), top + H]], CYAN, 3, [8, 5]);
      const gone = (t * 40) % long;      // millimetres of path along the pipe for light in open air
      const zz = (gone * q.cos) % long; if (run > 2) k.dot(X(zz), path(zz), 8, CYAN); else k.dot(X(2), top + H * Math.abs(1 - ((gone / 22.86) % 2)), 8, CYAN);
      /* the race */
      const y1 = top + H + 52, y2 = y1 + 40;
      k.line([[40, y1], [856, y1]], k.line_, 2); k.line([[40, y2], [856, y2]], k.line_, 2);
      k.dot(X(gone), y1, 8, GOLD); k.dot(X((gone * q.cos) % long), y2, 8, CYAN);
      k.text("light in open air", 856, y1 - 17, { align: "right", size: 15 }); k.text("a pulse in the pipe", 856, y2 - 17, { align: "right", size: 15 });
      k.foot("pulse: " + q.cos.toFixed(3) + " × c", "crests " + (Number.isFinite(q.lg) && q.lg < 1 ? (1000 * q.lg).toFixed(1) + " mm apart" : "very far apart"), "path " + Math.round(q.angle) + "° from straight along");
    } });
})();
