(function () {
  "use strict";
  const F = 10, H = 5, LET = 3, img = (d) => F * d / (d - F), blur = (s) => H * Math.abs(s.sc - img(s.d)) / img(s.d), sharp = (s) => blur(s) < 0.09;
  const letter = []; for (let i = 0; i <= 12; i++) letter.push([0, i / 4]); for (let i = 1; i <= 7; i++) letter.push([i / 4, 3]); for (let i = 1; i <= 5; i++) letter.push([i / 4, 1.75]);                         // an F, 3 cm tall
  Lab("fig1", { h: 610, label: "A lens, a letter and a screen",
    say: (s) => { const i = img(s.d); return "Letter " + s.d.toFixed(1) + " centimetres in front of the lens" + (s.half ? ", upper half covered" : "") + ". The light meets " + i.toFixed(1) + " centimetres behind it, the screen is at " + s.sc.toFixed(1) + ". The picture is " + (sharp(s) ? "sharp, upside down, " + (LET * i / s.d).toFixed(1) + " centimetres tall" : "blurred") + (s.half ? ", whole, and half as bright." : "."); },
    find: [["Make a sharp picture.", (s) => sharp(s)], ["Make a sharp picture just as tall as the letter.", (s) => sharp(s) && Math.abs(s.d - 20) < 0.3], ["Get a sharp and whole letter with half the lens.", (s) => sharp(s) && s.half === 1]],
    controls: [{ name: "half", options: ["Whole lens", "Upper half covered"], value: 0 }, { name: "d", label: "Letter to lens", min: 14, max: 45, step: 0.1, value: 30, show: (v) => v.toFixed(1) + " cm" }, { name: "sc", label: "Lens to screen", min: 8, max: 45, step: 0.1, value: 24, show: (v) => v.toFixed(1) + " cm" }],
    draw(k, s) {
      const X = (x) => 440 + 9.2 * x, Y = (y) => 190 - 19 * y, i = img(s.d), m = i / s.d, xs = X(s.sc);
      k.line([[20, Y(0)], [880, Y(0)]], k.line_, 1.5, [8, 6]);
      const arc = (sg) => Array.from({ length: 41 }, (_, q) => { const y = -5.6 + 11.2 * q / 40; return [440 + sg * 17 * (1 - (y / 5.6) ** 2), Y(y)]; }); k.area([...arc(1), ...arc(-1).reverse()], k.cyan, 0.3); k.line(arc(1), k.cyan, 2); k.line(arc(-1), k.cyan, 2);
      [[LET, k.violet], [0, k.cyan]].forEach(([y0, c]) => { for (let j = 0; j < 9; j++) { const h = -4.6 + 9.2 * j / 8, stop = s.half && h > 0.01; k.line([[X(-s.d), Y(y0)], [440, Y(h)]], c, 1.8); const y1 = stop ? h : h + (-m * y0 - h) * s.sc / i; k.line([[440, Y(h)], [stop ? 440 : xs, Y(y1)]], c, 1.8); } });
      k.line([[X(-s.d), Y(0)], [X(-s.d), Y(LET)]], k.ink, 5); k.dot(X(-s.d), Y(LET), 6, k.violet); k.dot(X(-s.d), Y(0), 6, k.cyan); k.line([[xs, 20], [xs, 370]], k.soft, 5); k.box(424, Y(5.7), s.half ? 32 : 0, 19 * 5.7, k.soft);
      k.text("letter", X(-s.d), 236, { align: "center", size: 18, c: k.soft }); k.text("lens", 440, 330, { align: "center", size: 18, c: k.soft }); k.text("screen", Math.min(860, xs), 394, { align: "center", size: 18, c: k.soft }); k.text("focal length 10 cm", 24, 34, { size: 18, c: k.soft });
      k.box(0, 410, 900, 200, k.wash); k.text("the letter", 40, 440, { size: 18, c: k.soft }); letter.forEach(([x, y]) => k.dot(76 + 20 * x, 560 - 20 * y, 4.5, k.ink));
      const b = blur(s), r = Math.max(4.5, 20 * b), a = Math.min(1, (4.5 / r) ** 1.25) * (s.half ? 0.5 : 1); k.text("on the screen", 300, 440, { size: 18, c: k.soft }); k.g.save(); k.g.beginPath(); k.g.rect(280, 450, 340, 160); k.g.clip(); letter.forEach(([x, y]) => k.dot(450 + 20 * m * (0.9 - x), 530 + 20 * m * (y - 1.5), Math.min(170, r), k.ink, a)); k.g.restore();
      k.text(sharp(s) ? "sharp" : "blurred", 876, 500, { align: "right", bold: true, size: 26, c: sharp(s) ? k.green : k.ink }); k.text("size: " + m.toFixed(2) + " ×", 876, 536, { align: "right" }); k.text("light: " + (s.half ? "half" : "all"), 876, 566, { align: "right" });
    } });

  const late = (D, y) => y * y / 2 * (10 - D) / 0.55, n = 81;           // y in mm, result in waves of 0.55 µm; 10 per metre is the right strength for 30 cm and 15 cm
  const chain = (D) => { let x = 0, y = 0; const p = [[0, 0]]; for (let j = 0; j < n; j++) { const f = 2 * Math.PI * late(D, -1 + 2 * (j + 0.5) / n); x += Math.cos(f) / n; y += Math.sin(f) / n; p.push([x, y]); } return p; }, bright = (D) => { const e = chain(D)[n]; return e[0] ** 2 + e[1] ** 2; };
  Lab("fig2", { h: 460, label: "How late each way through the lens arrives, and the arrows added",
    say: (s) => "Lens strength " + s.D.toFixed(1) + " per metre. The way through the edge arrives " + Math.abs(late(s.D, 1)).toFixed(1) + " waves " + (Math.abs(late(s.D, 1)) < 0.05 ? "late or early: all ways take the same time." : late(s.D, 1) > 0 ? "late. The lens is too weak." : "early. The lens is too strong.") + " Brightness " + Math.round(100 * bright(s.D)) + " percent of the best.",
    find: [["Make all ways take the same time.", (s) => Math.abs(s.D - 10) < 0.06], ["Lose nine tenths of the light with the strength less than 2 away from the best.", (s) => Math.abs(s.D - 10) < 2 && bright(s.D) < 0.1]],
    controls: [{ name: "D", label: "Strength of the lens", min: 4, max: 16, step: 0.1, value: 6, show: (v) => v.toFixed(1) + " per metre" }],
    draw(k, s) {
      const p = k.plot({ x: 70, y: 60, w: 370, h: 290, xr: [-1, 1], yr: [-6, 6], xl: "height in the lens (mm)", yl: "how late, in waves", xt: [-1, -0.5, 0, 0.5, 1], yt: [-6, -3, 0, 3, 6] }); k.line([[70, p.Y(0)], [440, p.Y(0)]], k.soft, 1.5, [7, 6]); p.curve((y) => late(s.D, y), k.violet, 4);
      const c = chain(s.D).map(([x, y]) => [530 + 310 * x, 230 - 310 * y]), e = c[n]; k.text("arrows of all ways, added", 530, 48, { size: 18, c: k.soft }); k.line(c, k.cyan, 3); k.arrow(530, 230, e[0], e[1], k.ink, 5); k.dot(530, 230, 5, k.soft);
      const b = bright(s.D); k.text("brightness " + Math.round(100 * b) + "%", 530, 418, { bold: true }); k.box(700, 404, 160, 16, k.wash); k.box(700, 404, 160 * b, 16, k.gold);
    } });
})();
