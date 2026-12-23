(function () {
  "use strict";      // the frame and lines of figure 1 are Lab.parts.frame
  const lob = (l, m, a, b) => Math.exp(-0.5 * ((l - m) * (l < m ? a : b)) ** 2);                          // fits of the eye's response, see Sources
  const eye = Array.from({ length: 81 }, (_, i) => { const l = 380 + 5 * i; return [l, 0.362 * lob(l, 442, 0.0624, 0.0374) + 1.056 * lob(l, 599.8, 0.0264, 0.0323) - 0.065 * lob(l, 501.1, 0.049, 0.0382), 0.821 * lob(l, 568.8, 0.0213, 0.0247) + 0.286 * lob(l, 530.9, 0.0613, 0.0322), 1.217 * lob(l, 437, 0.0845, 0.0278) + 0.681 * lob(l, 459, 0.0385, 0.0725)]; });
  const toRGB = (X, Y, Z) => [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z], sum = (f) => eye.reduce((q, [l, x, y, z]) => { const r = f(l); return [q[0] + r * x, q[1] + r * y, q[2] + r * z]; }, [0, 0, 0]), white = sum(() => 1);
  function look(f, gain) { const s = sum(f).map((v, i) => v / white[i] * [0.9505, 1, 1.089][i] * gain); return "rgb(" + toRGB(...s).map((v) => { v = Math.min(1, Math.max(0, v)); return Math.round(255 * (v < 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(",") + ")"; }
  const R = (d, a) => { const c = 1.33 * Math.cos(Math.asin(Math.sin(a * Math.PI / 180) / 1.33)); return (l) => Math.sin(2 * Math.PI * c * d / l) ** 2; }, strips = {};
  Lab("fig1", { h: 540, label: "A soap film on a wire loop, a lamp and an eye; the film enlarged, and the two waves it sends back",
    say: (s) => { const f = R(s.d, s.a), list = [["violet", 420], ["blue", 465], ["green", 530], ["yellow", 580], ["red", 650]].filter(([, l]) => f(l) > 0.7).map((q) => q[0]); return "Film " + s.d + " nanometres thick" + (s.a ? ", seen at " + s.a + " degrees" : "") + ". " + (s.d < 30 ? "It reflects almost nothing and looks black." : list.length ? "It reflects " + list.join(", ").replace(/, ([^,]*)$/, " and $1") + " strongly." : "No colour is reflected at full strength."); },
    find: [["Make the film look black.", (s) => s.d <= 20], ["Find the thinnest film that is best for green light (530 nm).", (s) => !s.a && s.d >= 95 && s.d <= 105]],
    controls: [{ name: "d", label: "Thickness", min: 0, max: 1200, step: 5, value: 340, show: (v) => v + " nm" }, { name: "a", label: "Seen at an angle of", min: 0, max: 75, step: 5, value: 0, show: (v) => v + "°" }],
    draw(k, s) {
      const f = R(s.d, s.a), key = s.a, seen = look(f, 0.8), GREEN = "#2f9e44"; if (!strips[key]) strips[key] = Array.from({ length: 241 }, (_, i) => look(R(5 * i, s.a), 0.8));
      const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
      k.text("0 nm", 34, 40, { c: k.soft, size: 17 }); strips[key].forEach((c, i) => k.box(34, 50 + i, 46, 1.6, c)); k.arrow(2, 50 + s.d / 5, 30, 50 + s.d / 5, k.ink, 4); k.text("1200 nm", 20, 316, { size: 17, c: k.soft });
      /* the set-up: lamp and eye, one on each side of the line at a right angle to the film */
      const O = [270, 300], D = 165, u = Math.max(10, s.a) * Math.PI / 180, lamp = [O[0] - D * Math.sin(u), O[1] - D * Math.cos(u)], eye = [O[0] + D * Math.sin(u), O[1] - D * Math.cos(u)];
      const oval = (rx, ry) => Array.from({ length: 37 }, (_, i) => [O[0] + rx * Math.cos(i * Math.PI / 18), O[1] + ry * Math.sin(i * Math.PI / 18)]);      // under 40 points, so it is filled evenly: shading would read as bands
      k.line([[O[0], O[1]], [O[0], 92]], k.soft, 1.5, [5, 5]); name("at a right angle to the film", O[0], 82);
      k.area(oval(100, 32), seen); k.line(oval(100, 32), k.soft, 4); k.line([[O[0] + 74, O[1] + 22], [O[0] + 110, O[1] + 52]], k.soft, 6);
      const WHITE = "#ffffff", along = (d, side) => [(lamp[0] + O[0]) / 2 + d * Math.sin(u) + side * Math.cos(u), (lamp[1] + O[1]) / 2 + d * Math.cos(u) - side * Math.sin(u)], head = [along(11, 0), along(-7, 9), along(-7, -9)];
      k.line([lamp, O], k.ink, 7); k.line([lamp, O], WHITE, 4); k.area(head, WHITE); k.line([...head, head[0]], k.ink, 1.5); k.line([O, eye], seen, 5);
      k.dot(lamp[0], lamp[1], 17, WHITE); k.ring(lamp[0], lamp[1], 17, k.ink, 2.5);
      const lid = (q) => Array.from({ length: 17 }, (_, i) => [eye[0] - 22 + 44 * i / 16, eye[1] + q * 13 * Math.sin(Math.PI * i / 16)]);
      k.area([...lid(-1), ...lid(1).reverse()], k.paper); k.line(lid(-1), k.ink, 2.5); k.line(lid(1), k.ink, 2.5); k.dot(eye[0], eye[1], 7, k.ink);
      const low = u < 0.6; name("white lamp", low ? lamp[0] - 24 : lamp[0] + 34, low ? lamp[1] + 6 : lamp[1] - 26, { align: low ? "right" : "center" }); name("eye", low ? eye[0] + 28 : eye[0], low ? eye[1] + 6 : eye[1] - 24, { align: low ? "left" : "center" }); name("soap film on a wire loop", O[0] - 34, 362, { c: k.ink });
      /* the film, cut across and enlarged: its thickness follows the slider */
      const cx = 690, cy = 200, r = 150, thick = 3 + s.d / 1200 * 80, top = cy - thick / 2, bot = cy + thick / 2, v = Math.asin(Math.sin(u) / 1.33), px = cx - 34, L = 96;
      Lab.parts.frame(k, [O[0] + 40, O[1] + 2, O[0] + 62, O[1] + 22], [cx - r * 0.91, cy + r * 0.42], [cx - r * 0.55, cy + r * 0.835]);
      const disc = Array.from({ length: 65 }, (_, i) => [cx + r * Math.cos(i * Math.PI / 32), cy + r * Math.sin(i * Math.PI / 32)]); k.area(disc, k.paper);
      k.g.save(); k.g.beginPath(); k.g.arc(cx, cy, r, 0, 7); k.g.clip();
      k.box(cx - r, top, 2 * r, thick, k.cyan, 0.22); k.line([[cx - r, top], [cx + r, top]], k.soft, 2); k.line([[cx - r, bot], [cx + r, bot]], k.soft, 2);
      const up = (x, y) => [x + L * Math.sin(u), y - L * Math.cos(u)], down = [px + thick * Math.tan(v), bot], out = [px + 2 * thick * Math.tan(v), top];
      k.line([[px - L * Math.sin(u), top - L * Math.cos(u)], [px, top]], GREEN, 3.5); k.line([[px, top], up(px, top)], GREEN, 3.5); k.line([[px, top], down, out, up(...out)], GREEN, 3.5, [8, 5]);
      k.g.restore(); k.ring(cx, cy, r, k.ink, 2);
      name("the film, cut across", cx, cy - r - 14, { bold: true, c: k.ink }); name("soap water, " + s.d + " nm", cx, bot + 26, { c: k.ink });
      name("solid: from the front", cx, cy + 86, { size: 17 }); name("dashed: from the back", cx, cy + 106, { size: 17 });
      /* the two green waves, as they come back */
      const c = 1.33 * Math.cos(Math.asin(Math.sin(s.a * Math.PI / 180) / 1.33)), ph = 4 * Math.PI * c * s.d / 530, W = (q, y, dash) => k.line(Array.from({ length: 301 }, (_, i) => [280 + i * 1.95, y - 24 * Math.sin(i * 0.12 + q)]), GREEN, 3, dash);
      k.text("green light (530 nm)", 40, 392, { bold: true }); k.text("from the front, flipped", 40, 430, { size: 18 }); W(Math.PI, 424); k.text("from the back, late", 40, 486, { size: 18 }); W(-ph, 480, [8, 5]); const q = f(530); k.text(q > 0.85 ? "The two waves add up" : q < 0.15 ? "The two waves cancel" : "Partly in step", 280, 532, { bold: true });
    } });

  Lab("fig2", { h: 340, label: "How strongly a soap film reflects each colour",
    say: (s) => "Film " + s.d + " nanometres thick" + (s.a ? ", seen at " + s.a + " degrees" : "") + ". At 530 nanometres it reflects " + Math.round(100 * R(s.d, s.a)(530)) + " percent of the most it can.",
    controls: [{ name: "d", label: "Thickness", min: 0, max: 1200, step: 5, value: 340, show: (v) => v + " nm" }, { name: "a", label: "Seen at an angle of", min: 0, max: 75, step: 5, value: 0, show: (v) => v + "°" }],
    draw(k, s) {
      const f = R(s.d, s.a);
      k.text("how strongly the film reflects each colour", 70, 32, { bold: true });
      const p = k.plot({ x: 70, y: 56, w: 800, h: 226, xr: [390, 700], yr: [0, 1.03], xl: "wavelength (nm)", xt: [400, 500, 600, 700], yt: [0, 1] }); for (let l = 390; l < 700; l += 3) k.area([[p.X(l), p.Y(0)], [p.X(l), p.Y(f(l))], [p.X(l + 3.4), p.Y(f(l + 3))], [p.X(l + 3.4), p.Y(0)]], Lab.colour(l), 1); p.curve(f, k.ink, 2);      // solid: see-through slices that overlap would leave stripes
    } });

  const ng = 1.52, r2 = (n) => (n - ng) / (n + ng), r1 = (n) => (1 - n) / (1 + n), back = (n, d, l) => { const a = r1(n), b = r2(n), c = 2 * a * b * Math.cos(4 * Math.PI * n * d / l); return (a * a + b * b + c) / (1 + a * a * b * b + c); };
  Lab("fig3", { h: 420, label: "Reflection of glass with a thin layer on it",
    say: (s) => "Layer of index " + s.n.toFixed(2) + ", " + s.d + " nanometres thick. At 550 nanometres it reflects " + (100 * back(s.n, s.d, 550)).toFixed(2) + " percent. Bare glass reflects 4.26 percent.",
    find: [["With index 1.38, reflect less than 1.3% of green light (550 nm).", (s) => Math.abs(s.n - 1.38) < 0.006 && back(s.n, s.d, 550) < 0.013], ["Reflect less than one part in a thousand.", (s) => back(s.n, s.d, 550) < 0.001]],
    controls: [{ name: "n", label: "Index of the layer", min: 1.1, max: 2.2, step: 0.01, value: 1.38, show: (v) => v.toFixed(2) }, { name: "d", label: "Thickness", min: 0, max: 250, step: 1, value: 40, show: (v) => v + " nm" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 540, h: 290, xr: [390, 700], yr: [0, 12], xl: "wavelength (nm)", yl: "light reflected (%)", xt: [400, 500, 600, 700], yt: [0, 2, 4, 6, 8, 10, 12] }); for (let l = 390; l < 700; l += 3) k.box(p.X(l), 341, p.X(l + 3) - p.X(l) + 0.7, 7, Lab.colour(l)); p.curve(() => 4.26, k.soft, 2, [8, 6]); p.curve((l) => 100 * back(s.n, s.d, l), k.violet); k.dot(p.X(550), p.Y(100 * back(s.n, s.d, 550)), 8, k.violet);
      k.text("at 550 nm", 650, 100, { c: k.soft }); k.text((100 * back(s.n, s.d, 550)).toFixed(2) + "%", 650, 142, { bold: true, size: 32 }); k.text("bare glass: 4.26%", 650, 176, { c: k.soft }); k.text("a quarter wave here", 650, 250, { c: k.soft }); k.text("would be " + (550 / 4 / s.n).toFixed(0) + " nm", 650, 280, { bold: true });
    } });
})();
