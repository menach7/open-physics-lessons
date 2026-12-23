(function () {
  "use strict";
  const lob = (l, m, a, b) => Math.exp(-0.5 * ((l - m) * (l < m ? a : b)) ** 2);                          // fits of the eye's response, see Sources
  const eye = Array.from({ length: 81 }, (_, i) => { const l = 380 + 5 * i; return [l, 0.362 * lob(l, 442, 0.0624, 0.0374) + 1.056 * lob(l, 599.8, 0.0264, 0.0323) - 0.065 * lob(l, 501.1, 0.049, 0.0382), 0.821 * lob(l, 568.8, 0.0213, 0.0247) + 0.286 * lob(l, 530.9, 0.0613, 0.0322), 1.217 * lob(l, 437, 0.0845, 0.0278) + 0.681 * lob(l, 459, 0.0385, 0.0725)]; });
  const toRGB = (X, Y, Z) => [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z], sum = (f) => eye.reduce((q, [l, x, y, z]) => { const r = f(l); return [q[0] + r * x, q[1] + r * y, q[2] + r * z]; }, [0, 0, 0]), white = sum(() => 1);
  function look(f, gain) { const s = sum(f).map((v, i) => v / white[i] * [0.9505, 1, 1.089][i] * gain); return "rgb(" + toRGB(...s).map((v) => { v = Math.min(1, Math.max(0, v)); return Math.round(255 * (v < 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(",") + ")"; }
  const R = (d, a) => { const c = 1.33 * Math.cos(Math.asin(Math.sin(a * Math.PI / 180) / 1.33)); return (l) => Math.sin(2 * Math.PI * c * d / l) ** 2; }, strips = {};
  Lab("fig1", { h: 540, label: "A soap film and the light it reflects",
    say: (s) => { const f = R(s.d, s.a), list = [["violet", 420], ["blue", 465], ["green", 530], ["yellow", 580], ["red", 650]].filter(([, l]) => f(l) > 0.7).map((q) => q[0]); return "Film " + s.d + " nanometres thick" + (s.a ? ", seen at " + s.a + " degrees" : "") + ". " + (s.d < 30 ? "It reflects almost nothing and looks black." : list.length ? "It reflects " + list.join(", ").replace(/, ([^,]*)$/, " and $1") + " strongly." : "No colour is reflected at full strength."); },
    find: [["Make the film look black.", (s) => s.d <= 20], ["Find the thinnest film that is best for green light (530 nm).", (s) => !s.a && s.d >= 95 && s.d <= 105]],
    controls: [{ name: "d", label: "Thickness", min: 0, max: 1200, step: 5, value: 340, show: (v) => v + " nm" }, { name: "a", label: "Seen at an angle of", min: 0, max: 75, step: 5, value: 0, show: (v) => v + "°" }],
    draw(k, s) {
      const f = R(s.d, s.a), key = s.a; if (!strips[key]) strips[key] = Array.from({ length: 241 }, (_, i) => look(R(5 * i, s.a), 0.8));
      k.text("the film", 40, 34, { c: k.soft }); k.g.fillStyle = look(f, 0.8); k.g.beginPath(); k.g.arc(150, 170, 110, 0, 7); k.g.fill(); k.ring(150, 170, 110, k.soft, 3);
      k.text("0 nm", 310, 40, { c: k.soft, size: 17 }); strips[key].forEach((c, i) => k.box(310, 50 + i, 60, 1.6, c)); k.arrow(408, 50 + s.d / 5, 376, 50 + s.d / 5, k.ink, 4); k.text("1200 nm", 310, 316, { size: 17, c: k.soft });
      const p = k.plot({ x: 480, y: 50, w: 390, h: 240, xr: [390, 700], yr: [0, 1.03], xl: "wavelength (nm)", yl: "how strongly it is reflected", xt: [400, 500, 600, 700] }); for (let l = 390; l < 700; l += 3) k.area([[p.X(l), p.Y(0)], [p.X(l), p.Y(f(l))], [p.X(l + 3.4), p.Y(f(l + 3))], [p.X(l + 3.4), p.Y(0)]], Lab.colour(l), 0.75); p.curve(f, k.ink, 2);
      const c = 1.33 * Math.cos(Math.asin(Math.sin(s.a * Math.PI / 180) / 1.33)), ph = 4 * Math.PI * c * s.d / 530, W = (q, y) => k.line(Array.from({ length: 301 }, (_, i) => [280 + i * 1.95, y - 24 * Math.sin(i * 0.12 + q)]), "#2f9e44", 3);
      k.text("green light (530 nm)", 40, 370, { bold: true }); k.text("from the front, flipped", 40, 410, { size: 18 }); W(Math.PI, 404); k.text("from the back, late", 40, 466, { size: 18 }); W(-ph, 460); const g = f(530); k.text(g > 0.85 ? "The two waves add up" : g < 0.15 ? "The two waves cancel" : "Partly in step", 280, 520, { bold: true });
    } });

  const ng = 1.52, r2 = (n) => (n - ng) / (n + ng), r1 = (n) => (1 - n) / (1 + n), back = (n, d, l) => { const a = r1(n), b = r2(n), c = 2 * a * b * Math.cos(4 * Math.PI * n * d / l); return (a * a + b * b + c) / (1 + a * a * b * b + c); };
  Lab("fig2", { h: 420, label: "Reflection of glass with a thin layer on it",
    say: (s) => "Layer of index " + s.n.toFixed(2) + ", " + s.d + " nanometres thick. At 550 nanometres it reflects " + (100 * back(s.n, s.d, 550)).toFixed(2) + " percent. Bare glass reflects 4.26 percent.",
    find: [["With index 1.38, reflect less than 1.3% of green light (550 nm).", (s) => Math.abs(s.n - 1.38) < 0.006 && back(s.n, s.d, 550) < 0.013], ["Reflect less than one part in a thousand.", (s) => back(s.n, s.d, 550) < 0.001]],
    controls: [{ name: "n", label: "Index of the layer", min: 1.1, max: 2.2, step: 0.01, value: 1.38, show: (v) => v.toFixed(2) }, { name: "d", label: "Thickness", min: 0, max: 250, step: 1, value: 40, show: (v) => v + " nm" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 540, h: 290, xr: [390, 700], yr: [0, 12], xl: "wavelength (nm)", yl: "light reflected (%)", xt: [400, 500, 600, 700], yt: [0, 2, 4, 6, 8, 10, 12] }); for (let l = 390; l < 700; l += 3) k.box(p.X(l), 341, p.X(l + 3) - p.X(l) + 0.7, 7, Lab.colour(l)); p.curve(() => 4.26, k.soft, 2, [8, 6]); p.curve((l) => 100 * back(s.n, s.d, l), k.violet); k.dot(p.X(550), p.Y(100 * back(s.n, s.d, 550)), 8, k.violet);
      k.text("at 550 nm", 650, 100, { c: k.soft }); k.text((100 * back(s.n, s.d, 550)).toFixed(2) + "%", 650, 142, { bold: true, size: 32 }); k.text("bare glass: 4.26%", 650, 176, { c: k.soft }); k.text("a quarter wave here", 650, 250, { c: k.soft }); k.text("would be " + (550 / 4 / s.n).toFixed(0) + " nm", 650, 280, { bold: true });
    } });
})();
