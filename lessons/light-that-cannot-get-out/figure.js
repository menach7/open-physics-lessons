(function () {
  "use strict";
  const n = 1.5, D = Math.PI / 180;
  function gap(th, d) {                                              // share that crosses a gap of d wavelengths; polarised along the surface
    const q = (n * Math.sin(th)) ** 2 - 1, a = n * Math.cos(th), b = Math.sqrt(Math.abs(q)), x = 2 * Math.PI * b * d; if (b < 1e-6) return 1 / (1 + (Math.PI * a * d) ** 2);
    return 1 / (1 + (q > 0 ? ((a * a + b * b) / (2 * a * b) * Math.sinh(x)) ** 2 : ((a * a - b * b) / (2 * a * b) * Math.sin(x)) ** 2));
  }
  const one = (th) => { const q = 1 - (n * Math.sin(th)) ** 2; if (q <= 0) return 0; const a = n * Math.cos(th), b = Math.sqrt(q); return 1 - ((a - b) / (a + b)) ** 2; };
  /* The wave itself, for a flat surface and light polarised along it: the field's amplitudes above and below, for a beam W wide.
     Complex numbers as [real, imaginary]. PX: stage units for one nanometre, the same as for the gap. */
  const PX = 0.09, K = 2 * Math.PI / (633 * PX), X0 = 450, Y0 = 270, W = 42;
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], add = ([a, b], [c, d]) => [a + c, b + d], div = ([a, b], [c, d]) => { const m = c * c + d * d; return [(a * c + b * d) / m, (b * c - a * d) / m]; };
  const turn = (p, fade = 0) => { const m = Math.exp(-fade); return [m * Math.cos(p), m * Math.sin(p)]; };
  function amplitudes(th, two, G) {      // r: turned back; t: beyond the gap (or out); A, B: the two waves between
    const sin = n * Math.sin(th), q = 1 - sin * sin, kz1 = [n * K * Math.cos(th), 0], kz2 = q > 0 ? [K * Math.sqrt(Math.max(q, 1e-6)), 0] : [0, K * Math.sqrt(Math.max(-q, 1e-6))];
    const sum = add(kz1, kz2), r12 = div(add(kz1, [-kz2[0], -kz2[1]]), sum), t12 = div(mul([2, 0], kz1), sum);
    if (!two) return { kz1, kz2, sin, r: r12, A: t12, B: [0, 0], t: t12 };
    const one = turn(kz2[0] * G, kz2[1] * G), E = mul(one, one), r2 = mul(r12, r12), den = add([1, 0], mul([-1, 0], mul(r2, E)));
    const A = div(t12, den), B = mul([-1, 0], mul(r12, mul(E, A))), t = mul(mul(A, one), add([1, 0], [-r12[0], -r12[1]]));
    return { kz1, kz2, sin, r: div(mul(r12, add([1, 0], [-E[0], -E[1]])), den), A, B, t };
  }
  const wave = Lab.ripples(450, 230);
  let made = "";
  function paintWave(s) {
    const key = [s.two, s.a, s.two ? s.d : 0].join(); if (key === made) return; made = key;
    const th = s.a * D, G = PX * s.d, q = amplitudes(th, s.two, G), past = q.sin > 1, c = Math.cos(th), sn = Math.sin(th), tan = past ? 0 : Math.tan(Math.asin(Math.min(0.999, q.sin)));
    const kx = n * K * sn, beam = (u) => Math.exp(-((u / W) ** 2)), foot = (X) => beam(X * c);
    wave.set((i, j) => {
      const x = 2 * i, y = 2 * j, X = x - X0, z = Y0 - y, along = turn(kx * X);
      let f;
      if (z < 0) f = add(mul(turn(q.kz1[0] * z), [beam(X * c - z * sn), 0]), mul(mul(q.r, turn(-q.kz1[0] * z)), [beam(X * c + z * sn), 0]));      // coming, and turned back
      else if (s.two && z > G) f = mul(mul(q.t, turn(q.kz1[0] * (z - G))), [foot(X - G * tan - (z - G) * sn / c), 0]);
      else { const up = mul(mul(q.A, turn(q.kz2[0] * z, q.kz2[1] * z)), [foot(X - z * tan), 0]); f = s.two ? add(up, mul(mul(q.B, turn(-q.kz2[0] * z, -q.kz2[1] * z)), [foot(X - (2 * G - z) * tan), 0])) : up; }
      const v = mul(f, along); return [0.85 * v[0], 0.85 * v[1]];
    });
  }
  Lab("fig1", { h: 520, animate: true, label: "Light inside glass meets the surface",
    say: (s) => { const th = s.a * D, T = s.two ? gap(th, s.d / 633) : one(th), past = n * Math.sin(th) > 1; return "Light meets the surface at " + s.a + " degrees. " + (s.two ? "A second piece of glass is " + s.d + " nanometres away. " + +(100 * T).toPrecision(2) + " percent crosses the gap." : past ? "All of it is reflected. Outside there is only a fading field." : (100 * T).toFixed(0) + " percent gets out, and the rest is reflected."); },
    find: [["Trap all the light.", (s) => !s.two && n * Math.sin(s.a * D) > 1], ["Beyond that angle, get about half the light across a gap.", (s) => { const T = gap(s.a * D, s.d / 633); return s.two && s.a >= 42 && T > 0.4 && T < 0.6; }]],
   
    controls: [{ name: "two", options: ["Air above", "A second piece of glass"], value: 0 }, { name: "a", label: "Slant", min: 0, max: 80, step: 1, value: 25, show: (v) => v + "°" },
      { name: "d", label: "Gap", min: 0, max: 1200, step: 20, value: 200, show: (v) => v + " nm", when: (s) => s.two }],
    draw(k, s, time) {
      const th = s.a * D, y = Y0, x = X0, T = s.two ? gap(th, s.d / 633) : one(th), sin = n * Math.sin(th), past = sin > 1, G = PX * s.d;
      paintWave(s);
      const g = k.g; g.save(); g.beginPath(); g.rect(0, 0, 900, 460); g.clip();
      g.drawImage(wave.paint(5 * time), 0, 0, 900, 460);
      k.box(0, y, 900, 190, k.cyan, 0.13); k.text("glass", 20, 440, { c: k.soft }); if (s.two) { k.box(0, 0, 900, y - G, k.cyan, 0.13); k.text("glass", 20, 30, { c: k.soft }); } else k.text("air", 20, 30, { c: k.soft });
      k.line([[x, y - 90], [x, y + 90]], k.soft, 1.5, [5, 5]); k.line([[0, y], [900, y]], k.soft, 2); if (s.two) k.line([[0, y - G], [900, y - G]], k.soft, 2);
      // which way each beam goes: a short arrow on it; near the normal the two in the glass stand side by side
      const way = (x0, y0, dx, dy, far, side, p) => { if (p < 0.005) return; const ax = x0 + dx * far + side * Math.max(0, 16 - 1.5 * s.a), ay = y0 + dy * far; k.arrow(ax - 24 * dx, ay - 24 * dy, ax + 24 * dx, ay + 24 * dy, k.ink, 2.5); };
      way(x, y, Math.sin(th), -Math.cos(th), -150, -1, 1); way(x, y, Math.sin(th), Math.cos(th), 150, 1, 1 - T);
      if (s.two) { const shift = past ? 0 : G * Math.tan(Math.asin(Math.min(1, sin))); way(x + shift, y - G, Math.sin(th), -Math.cos(th), 150, 0, T); }
      else if (!past) way(x, y, sin, -Math.sqrt(1 - sin * sin), 150, 0, T);
      g.restore();
      k.box(0, 468, 900, 50, k.wash); k.text("turned back: " + (100 * (1 - T)).toFixed(1) + "%", 24, 500, { bold: true }); k.text((s.two ? "gets across: " : "gets out: ") + (100 * T).toFixed(1) + "%", 330, 500); k.text(past ? "past the limit of 41.8°" : "limit: 41.8°", 640, 500, { c: k.soft });
    } });

  Lab("fig2", { h: 444, label: "Light crossing a gap between two pieces of glass",
    say: (s) => "At " + s.a + " degrees with a gap of " + s.d + " nanometres, " + +(100 * gap(s.a * D, s.d / 633)).toPrecision(2) + " percent gets across.",
    find: [["Find a gap that lets 10% across.", (s) => Math.abs(gap(s.a * D, s.d / 633) - 0.1) < 0.015]],
   
    controls: [{ name: "a", label: "Slant", min: 42, max: 80, step: 1, value: 45, show: (v) => v + "°" }, { name: "d", label: "Gap", min: 0, max: 1200, step: 10, value: 300, show: (v) => v + " nm" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 800, h: 270, xr: [0, 1200], yr: [0, 1.02], xl: "gap (nm), red light of 633 nm", yl: "share that gets across", xt: [0, 300, 600, 900, 1200], yt: [0, 0.5, 1] }), f = (d) => gap(s.a * D, d / 633);
      p.curve(f, k.violet, 3, [], 500); const c = 100 * f(s.d); k.dot(p.X(s.d), p.Y(f(s.d)), 8, k.violet); k.box(0, 396, 900, 48, k.wash); k.text((c >= 99.5 ? "100" : c < 0.01 ? "less than 0.01" : String(+c.toPrecision(2))) + "% gets across", 24, 427, { bold: true });
      k.text("reach of the fading light: " + (633 / (2 * Math.PI * Math.sqrt((n * Math.sin(s.a * D)) ** 2 - 1))).toFixed(0) + " nm", 450, 427);
    } });
})();
