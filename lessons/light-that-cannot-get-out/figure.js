(function () {
  "use strict";
  const n = 1.5, D = Math.PI / 180;
  function gap(th, d) {                                              // share that crosses a gap of d wavelengths; polarised along the surface
    const q = (n * Math.sin(th)) ** 2 - 1, a = n * Math.cos(th), b = Math.sqrt(Math.abs(q)), x = 2 * Math.PI * b * d; if (b < 1e-6) return 1 / (1 + (Math.PI * a * d) ** 2);
    return 1 / (1 + (q > 0 ? ((a * a + b * b) / (2 * a * b) * Math.sinh(x)) ** 2 : ((a * a - b * b) / (2 * a * b) * Math.sin(x)) ** 2));
  }
  const one = (th) => { const q = 1 - (n * Math.sin(th)) ** 2; if (q <= 0) return 0; const a = n * Math.cos(th), b = Math.sqrt(q); return 1 - ((a - b) / (a + b)) ** 2; };
  Lab("fig1", { h: 520, label: "Light inside glass meets the surface",
    say: (s) => { const th = s.a * D, T = s.two ? gap(th, s.d / 633) : one(th), past = n * Math.sin(th) > 1; return "Light meets the surface at " + s.a + " degrees. " + (s.two ? "A second piece of glass is " + s.d + " nanometres away. " + +(100 * T).toPrecision(2) + " percent crosses the gap." : past ? "All of it is reflected. Outside there is only a fading field." : (100 * T).toFixed(0) + " percent gets out, and the rest is reflected."); },
    find: [["Trap all the light.", (s) => !s.two && n * Math.sin(s.a * D) > 1], ["Beyond that angle, get about half the light across a gap.", (s) => { const T = gap(s.a * D, s.d / 633); return s.two && s.a >= 42 && T > 0.4 && T < 0.6; }]],
   
    controls: [{ name: "two", options: ["Air above", "A second piece of glass"], value: 0 }, { name: "a", label: "Slant", min: 0, max: 80, step: 1, value: 25, show: (v) => v + "°" },
      { name: "d", label: "Gap", min: 0, max: 1200, step: 20, value: 200, show: (v) => v + " nm", when: (s) => s.two }],
    draw(k, s) {
      const th = s.a * D, y = 270, x = 450, d = s.d / 633, T = s.two ? gap(th, d) : one(th), sin = n * Math.sin(th), past = sin > 1, G = 0.09 * s.d, L = 420, w = (p) => 1.5 + 9 * Math.sqrt(p);
      const g = k.g; g.save(); g.beginPath(); g.rect(0, 0, 900, 460); g.clip();
      k.box(0, y, 900, 190, k.cyan, 0.16); k.text("glass", 20, 440, { c: k.soft }); if (s.two) { k.box(0, 0, 900, y - G, k.cyan, 0.16); k.text("glass", 20, 30, { c: k.soft }); } else k.text("air", 20, 30, { c: k.soft });
      if (past) { const depth = 0.09 * 633 / (2 * Math.PI * Math.sqrt(sin * sin - 1)); const H = s.two ? G : 260; k.shade(x - 130, y - H, 260, H, k.red, (u) => 0.75 * Math.exp(-2 * H * (1 - u) / depth), 260, { down: true }); }
      const ray = (x0, y0, ang, up, p, into) => { if (p < 0.001) return; const e = [x0 + L * Math.sin(ang), y0 + up * L * Math.cos(ang)]; g.globalAlpha = 0.25 + 0.75 * Math.sqrt(p); if (into) k.line([[x0 - L * Math.sin(ang), y0 + L * Math.cos(ang)], [x0, y0]], k.red, w(p)); else k.line([[x0, y0], e], k.red, w(p)); g.globalAlpha = 1; };
      ray(x, y, th, 1, 1, true); ray(x, y, th, 1, 1 - T);
      if (s.two) ray(x + (past ? 0 : G * Math.tan(Math.asin(Math.min(1, sin)))), y - G, th, -1, T); else if (!past) ray(x, y, Math.asin(sin), -1, T);
      k.line([[x, y - 90], [x, y + 90]], k.soft, 1.5, [5, 5]); k.line([[0, y], [900, y]], k.soft, 2); if (s.two) k.line([[0, y - G], [900, y - G]], k.soft, 2); g.restore();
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
