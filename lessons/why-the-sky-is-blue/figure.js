(function () {
  "use strict";
  const D = Math.PI / 180;
  const air = (h) => 1 / (Math.sin(h * D) + 0.50572 * (h + 6.07995) ** -1.6364);       // air mass at Sun height h (degrees)
  const depth = (l) => 0.097 * (550 / l) ** 4, left = (l, h) => Math.exp(-depth(l) * air(h));
  const pct = (v) => (100 * v).toFixed(v >= 0.1 ? 0 : v >= 0.001 ? 1 : 2) + "%";

  /* The hue of a mix of colours: add them as light (not as screen numbers), with sunlight above the air set to white. */
  const toLight = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), toScreen = (v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
  const sun = (l) => 1 / ((l / 1000) ** 5 * (Math.exp(1.438777e7 / (l * 5772)) - 1));    // glowing body of 5772 K
  const waves = Array.from({ length: 61 }, (_, i) => 400 + 5 * i), rgb = waves.map((l) => Lab.colour(l).match(/\d+/g).map((v) => toLight(v / 255)));
  const add = (f) => [0, 1, 2].map((c) => waves.reduce((sum, l, i) => sum + rgb[i][c] * sun(l) * f(l), 0)), white = add(() => 1);
  const hue = (f) => { const q = add(f).map((v, c) => v / white[c]), top = Math.max(...q); return `rgb(${q.map((v) => toScreen(v / top))})`; };
  const look = (h) => (h > 25 ? "nearly white" : h > 10 ? "yellowish white" : h > 3 ? "yellow to orange" : "orange to red");

  Lab("fig1", { h: 640, label: "Sunlight crossing the air",
    say: (s) => "The Sun is " + s.h + " degrees above the horizon. Its light crosses " + air(s.h).toFixed(1) + " times as much air as from straight overhead. Still in the straight beam: " + pct(left(450, s.h)) + " of the blue at 450 nanometres and " + pct(left(650, s.h)) + " of the red at 650. The Sun looks " + look(s.h) + ". Light scattered to the side by one molecule looks pale blue.",
    find: [["Let only half of the blue at 450 nm come straight to you.", (s) => Math.abs(left(450, s.h) - 0.5) < 0.02], ["Leave less than 1% of that blue in the straight beam.", (s) => left(450, s.h) < 0.01]],
    controls: [{ name: "h", label: "Height of the Sun", min: 0, max: 90, step: 0.5, value: 60, show: (v) => v + "°" }],
    draw(k, s) {
      const R = 1400, H = 80, O = [540, 220], ring = (r) => Array.from({ length: 58 }, (_, i) => { const x = 30 + 10 * i; return [x, O[1] + R - Math.sqrt(r * r - (x - O[0]) ** 2)]; });
      const ground = ring(R), top = ring(R + H), up = [-Math.cos(s.h * D), -Math.sin(s.h * D)], L = Math.sqrt((R * Math.sin(s.h * D)) ** 2 + 2 * R * H + H * H) - R * Math.sin(s.h * D);
      const at = (d) => [O[0] + up[0] * d, O[1] + up[1] * d], direct = hue((l) => left(l, s.h)), side = hue((l) => (550 / l) ** 4), P = at(L + 30);
      k.area([...top, ...ground.slice().reverse()], k.cyan, 0.16); k.line(top, k.cyan, 1.5, [6, 8]); k.line(ground, k.soft, 3); k.text("air", 596, 168, { c: k.cyan, align: "right" });
      k.line([P, at(L)], k.ink, 5); k.line([at(L), O], k.soft, 10); k.line([at(L), O], direct, 7); k.dot(P[0], P[1], 16, direct); k.ring(P[0], P[1], 16, k.soft, 1.5); k.dot(O[0], O[1], 7, k.ink); k.text("you", O[0], O[1] + 28, { align: "center" });
      k.text("Air on the way: " + air(s.h).toFixed(1) + " × as much as straight up", 30, 350, { bold: true });
      [[direct, "the Sun,", "seen straight"], [side, "one molecule,", "seen from the side"]].forEach(([c, a, b], i) => { const y = 50 + 120 * i; k.box(616, y, 70, 70, c); k.line([[616, y], [686, y], [686, y + 70], [616, y + 70], [616, y]], k.soft, 1.5); k.text(a, 696, y + 30, { size: 19 }); k.text(b, 696, y + 56, { size: 19 }); });
      k.text("hue only, not brightness", 616, 290, { c: k.soft, size: 17 });
      k.text("Still straight:  450 nm " + pct(left(450, s.h)) + ",  650 nm " + pct(left(650, s.h)), 450, 392, { align: "center", bold: true, size: 22 });
      const p = k.plot({ x: 80, y: 440, w: 780, h: 140, xr: [393, 707], yr: [0, 1], xl: "wavelength (nm)", xt: [400, 450, 500, 550, 600, 650, 700] }), w = p.X(9) - p.X(0);
      for (let l = 400; l <= 700; l += 10) { const v = left(l, s.h), x = p.X(l) - w / 2; k.box(x, p.Y(1), w, p.Y(v) - p.Y(1), k.soft, 0.28); k.box(x, p.Y(v), w, p.Y(0) - p.Y(v), Lab.colour(l)); }
      for (const [v, n] of [[0, "0"], [0.5, "50%"], [1, "100%"]]) k.text(n, 70, p.Y(v) + 6, { c: k.soft, size: 17, align: "right" });
      k.text("colour: still in the straight beam.  Grey: scattered away.", 80, 426, { c: k.soft, size: 18 });
    } });

  const swing = (l) => 16 / (1 - (100 / l) ** 2), power = (l) => (700 / l) ** 4, pol = (a) => Math.sin(a * D) ** 2 / (1 + Math.cos(a * D) ** 2);
  Lab("fig2", { h: 530, animate: true, label: "One molecule scattering light",
    say: (s) => "Light of " + s.l + " nanometres shakes the electron. It is scattered " + power(s.l).toFixed(1) + " times as strongly as light of 700 nanometres. You look at " + s.a + " degrees from the beam. There the light is " + Math.round(100 * pol(s.a)) + " percent polarised.",
    find: [["Choose a colour that is scattered at least 5 times as strongly as 700 nm.", (s) => power(s.l) >= 5], ["Look from where the light is fully polarised.", (s) => s.a === 90]],
    controls: [{ name: "l", label: "Wavelength", min: 400, max: 700, step: 5, value: 600, show: (v) => v + " nm" }, { name: "a", label: "Angle you look from", min: 0, max: 180, step: 5, value: 40, show: (v) => v + "°" }],
    draw(k, s, t) {
      const C = [250, 200], w = t * 1300 / s.l, wl = s.l / 11, c = Lab.colour(s.l), u = [Math.cos(s.a * D), -Math.sin(s.a * D)], share = Math.cos(s.a * D) ** 2;
      for (let x = 20 + ((w / (2 * Math.PI)) % 1) * wl; x < 190; x += wl) k.line([[x, 150], [x, 250]], c, 2.5);
      k.arrow(30, 272, 180, 272, k.soft, 3); k.text("sunlight", 30, 304, { c: k.soft });
      k.line(Array.from({ length: 121 }, (_, i) => { const q = i * Math.PI / 60, r = 95 * (1 + Math.cos(q) ** 2) / 2; return [C[0] + r * Math.cos(q), C[1] - r * Math.sin(q)]; }), k.soft, 1.5, [5, 6]);
      const amp = 6 * power(s.l) ** 0.5 * ((1 + share) / 2) ** 0.5;
      k.line(Array.from({ length: 91 }, (_, i) => { const d = 36 + 1.5 * i, q = amp * Math.sin(2 * Math.PI * d / wl - w); return [C[0] + u[0] * d - u[1] * q, C[1] + u[1] * d + u[0] * q]; }), c, 3);
      const E = [C[0] + 187 * u[0], C[1] + 187 * u[1]]; k.ring(E[0], E[1], 11, k.ink, 3); k.dot(E[0], E[1], 4, k.ink); k.text("you", E[0] + (E[1] < 45 ? 20 : 0), E[1] + (E[1] < 45 ? 6 : -20), { align: E[1] < 45 ? "left" : "center" });
      k.ring(C[0], C[1], 30, k.soft, 2); k.dot(C[0], C[1] - swing(s.l) * Math.cos(w), 10, k.violet); k.text("one molecule, one electron", 290, 328, { align: "center" }); k.text("dashed: how much goes each way", 290, 352, { c: k.soft, size: 17, align: "center" });
      const p = k.plot({ x: 540, y: 55, w: 320, h: 220, xr: [400, 700], yr: [0, 10], xl: "wavelength (nm)", yl: "scattered power (700 nm = 1)", xt: [400, 500, 600, 700], yt: [1, 5, 10] });
      p.curve(power, k.gold); k.dot(p.X(s.l), p.Y(power(s.l)), 9, c); k.text(power(s.l).toFixed(1) + " × as much as 700 nm", 850, 90, { align: "right", bold: true });
      k.text("Light that reaches you, from the electron swinging", 30, 380, { bold: true });
      [["in and out of the page", 1], ["up and down the page", share]].forEach(([n, v], i) => { const y = 418 + 36 * i; k.text(n, 30, y, { size: 19 }); k.box(290, y - 16, 470, 20, k.wash); k.box(290, y - 16, 470 * v, 20, k.violet); k.text(v.toFixed(2), 780, y, { size: 19 }); });
      k.text("Polarised: " + Math.round(100 * pol(s.a)) + "%", 30, 505, { bold: true, size: 26 });
    } });
})();
