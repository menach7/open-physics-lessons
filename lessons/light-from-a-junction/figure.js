(function () {
  "use strict";
  const M = [["Infrared", 1.42], ["Red", 1.9], ["Green", 2.4], ["Blue", 2.7]], VT = 0.09;       // VT: softness of the turn-on in the drawing
  const top = (s) => M[s.m][1] - 0.2, rate = (s) => 9 * Math.min(1, Math.exp((s.V - top(s)) / VT)), nm = (s) => 1239.84 / M[s.m][1];
  /* Figure 1: an LED on a battery at the left, the energy inside its chip at the right.
     Which real crystal has each gap:
     infrared 1.42 eV, gallium arsenide, 1.424 eV at 300 K (https://en.wikipedia.org/wiki/Gallium_arsenide);
     red 1.9 eV, aluminium gallium indium phosphide, whose mix sets the gap, used for red LEDs
     (https://en.wikipedia.org/wiki/Aluminium_gallium_indium_phosphide);
     green 2.4 and blue 2.7 eV, indium gallium nitride, 0.69 to 3.4 eV by its mix, the light-giving layer of green and blue LEDs
     (https://en.wikipedia.org/wiki/Indium_gallium_nitride). */
  const CRYSTAL = ["gallium arsenide", "aluminium gallium indium phosphide", "indium gallium nitride", "indium gallium nitride"];
  const DX = 370, DW = 522, DT = 40, DB = 484, low = 420, E = 56;                  // the diagram's rectangle; E: px for one eV
  const circle = (x, y, r) => Array.from({ length: 33 }, (_, i) => [x + r * Math.cos(i * Math.PI / 16), y + r * Math.sin(i * Math.PI / 16)]);
  const lamp = (s) => (rate(s) < 0.05 ? "The LED stays dark." : s.m === 0 ? "The LED gives infrared light, which the eye cannot see." : "The LED glows " + M[s.m][0].toLowerCase() + (rate(s) < 3 ? ", faintly." : "."));

  function move(s, dt) {
    s.due += dt * rate(s); while (s.due > 1) { s.due--; s.e.push({ x: 640 + 60 * Math.random(), to: 270 + 330 * Math.random() ** 1.0, f: 0 }); }
    s.e.forEach((p) => { if (p.x > p.to) p.x -= 190 * dt; else { p.f += 3 * dt; if (p.f >= 1 && !p.gone) { p.gone = true; s.ph.push({ x: p.x, a: 0 }); } } });
    s.ph.forEach((p) => { p.a += dt; }); s.e = s.e.filter((p) => !p.gone); s.ph = s.ph.filter((p) => p.a < 1.6);
  }

  /* The LED as you can buy it, and its battery. The long leg goes to the side with holes: battery plus there lights it. */
  function setUp(k, s, c) {
    const lit = s.m === 0 || rate(s) < 0.05 ? 0 : rate(s) / 9, cx = 170, cy = 160, R = 115, base = 262;      // lit: how bright the eye sees it, 0 to 1
    const dome = [[cx - R, base], ...Array.from({ length: 19 }, (_, i) => [cx - R * Math.cos(i * Math.PI / 18), cy - R * Math.sin(i * Math.PI / 18)]), [cx + R, base]];
    if (lit) { k.area(circle(cx, cy, 150), c, 0.14 * lit); k.area(circle(cx, cy, 132), c, 0.24 * lit); }
    k.area(dome, k.soft, 0.08); if (lit) k.area(dome, c, 0.5 * lit);      // light enough that the parts inside still show
    k.line([...dome, dome[0]], k.soft, 2.5);
    const flange = [[cx - R - 10, base], [cx + R + 10, base], [cx + R + 10, base + 14], [cx - R - 10, base + 14]]; k.area(flange, k.soft, 0.3); k.line([...flange, flange[0]], k.soft, 2);
    k.line([[80, 140], [80, 392]], k.soft, 7);                                       // long leg, up to where the thin wire starts
    k.line([[200, base], [200, 366]], k.soft, 7); k.area([[180, 234], [220, 234], [207, base], [193, base]], k.soft, 1);      // short leg, with the cup on it
    k.area([[94, 188], [106, 188], [122, 220], [262, 220], [278, 188], [284, 188], [264, 236], [122, 236]], k.soft, 1);      // cup: a small dish under the chip
    const [x0, y0, x1, y1, mid] = [118, 152, 266, 220, 186];
    k.area([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], k.paper); k.area([[x0, y0], [x1, y0], [x1, mid], [x0, mid]], k.gold, 0.35); k.area([[x0, mid], [x1, mid], [x1, y1], [x0, y1]], k.cyan, 0.35);
    k.line([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], k.ink, 1.5); k.line([[x0, mid], [x1, mid]], k.ink, 1);
    k.line(Array.from({ length: 17 }, (_, i) => { const u = i / 16, v = 1 - u, q = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; return [80 * q[0] + 90 * q[1] + 150 * q[2] + 150 * q[3], 140 * q[0] + 100 * q[1] + 105 * q[2] + y0 * q[3]]; }), k.ink, 1.5);      // thin wire
    k.line([[80, 392], [80, 440], [123, 440]], k.soft, 3); k.line([[200, 366], [260, 366], [260, 440], [217, 440]], k.soft, 3);
    Lab.parts.battery(k, 170, 440, s.V.toFixed(2) + " V");
    if (s.V) { k.text(s.V > 0 ? "+" : "−", 102, 429, { align: "center", bold: true, size: 22 }); k.text(s.V > 0 ? "−" : "+", 238, 429, { align: "center", bold: true, size: 22 }); }
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
    name("holes", 192, mid - 11, { c: k.ink }); name("extra electrons", 192, y1 - 11, { c: k.ink });
    name("clear dome", 10, 56, { c: k.ink, align: "left" }); k.line([[60, 63], [89, 80]], k.soft, 1);
    name("thin wire", 126, 103, { c: k.ink }); name("chip", 238, 143, { c: k.ink }); name("cup", 250, 253, { c: k.ink }); name("two legs", 140, 320); name(s.V < 0 ? "battery, turned round" : "battery", 170, 486);
    if (s.m === 0) name("infrared: invisible to the eye", cx, 26, { c: k.ink, bold: true });
    Lab.parts.frame(k, [x0 - 4, y0 - 4, x1 + 4, y1 + 4], [DX, DT], [DX, DB]);
  }

  /* The diagram: the two bands across the chip, holes at the left, extra electrons at the right. s.e and s.ph are kept in a
     picture 900 wide; X puts them into the rectangle. */
  function diagram(k, s, t, c) {
    const g = M[s.m][1] * E, h = Math.max(0, (top(s) - s.V)) * E, X = (u) => DX + u * DW / 900;
    const up = (u) => low - g - h * (1 - 1 / (1 + Math.exp(-(u - 450) / 28))), dn = (u) => up(u) + g;
    k.box(DX, DT, DW, DB - DT, k.paper);
    for (const [from, tint] of [[0, k.gold], [450, k.cyan]]) {
      const us = Array.from({ length: 91 }, (_, i) => from + 5 * i), end = [X(from + 450), X(from)];
      k.area([...us.map((u) => [X(u), up(u)]), [end[0], DT], [end[1], DT]], tint, 0.14); k.area([...us.map((u) => [X(u), dn(u)]), [end[0], DB], [end[1], DB]], tint, 0.3);
    }
    const all = Array.from({ length: 181 }, (_, i) => 5 * i); k.line(all.map((u) => [X(u), up(u)]), k.ink, 3); k.line(all.map((u) => [X(u), dn(u)]), k.ink, 3);
    k.line([[DX, DT], [DX + DW, DT], [DX + DW, DB], [DX, DB], [DX, DT]], k.soft, 1.5);
    s.wob.forEach(([a, b], i) => { const u = i % 2 ? 640 + 240 * a : 20 + 240 * a, j = 5 * Math.sin(2 * t + 9 * b); if (i % 2) k.dot(X(u + j), up(u) - 9 - 12 * b, 6, k.violet); else k.ring(X(u + j), dn(u) + 10 + 12 * b, 6, k.violet, 2.5); });
    s.e.forEach((p) => k.dot(X(p.x), up(p.x) - 10 + p.f * (g + 20), 6, k.violet));
    k.g.save(); k.g.beginPath(); k.g.rect(DX, DT, DW, DB - DT); k.g.clip();
    s.ph.forEach((p) => k.line(Array.from({ length: 30 }, (_, i) => [X(p.x) + p.a * 100 + i * 1.6, (up(p.x) + dn(p.x)) / 2 - p.a * 85 - i * 1.4 + 6 * Math.sin(i * 0.9)]), c, 3));
    k.g.restore();
    const right = DX + DW - 18, half = low - g / 2;
    k.arrow(right, half + 14, right, low - g + 6, k.soft, 2); k.arrow(right, half - 14, right, low - 6, k.soft, 2); k.text("gap " + M[s.m][1].toFixed(2) + " eV", right - 10, half + 6, { align: "right", size: 18 });
    k.text("energy inside the chip", DX + DW / 2, 28, { bold: true, align: "center", size: 19 });
    k.text(CRYSTAL[s.m], DX + DW - 12, DT + 24, { c: k.soft, align: "right", size: 18 });
    k.text("holes", DX + 14, DB - 16, { c: k.soft, size: 18 }); k.text("extra electrons", DX + DW - 14, DB - 16, { c: k.soft, align: "right", size: 18 });
    k.text(rate(s) < 0.05 ? "dark" : (rate(s) < 3 ? "faint" : "bright") + ", " + nm(s).toFixed(0) + " nm", DX + DW / 2, DB - 16, { bold: true, align: "center" });
  }

  Lab("fig1", { h: 500, animate: true, warm: 3, label: "An LED on a battery, and the energy bands inside its chip",
    say: (s) => M[s.m][0] + " crystal, " + CRYSTAL[s.m] + ", with a gap of " + M[s.m][1].toFixed(2) + " electronvolts, at " + s.V.toFixed(2) + " volts. " + (rate(s) < 0.05 ? "The slope keeps electrons and holes apart. No light." : rate(s) < 3 ? "A few electrons cross and fall into holes. Faint light." : "The slope is almost gone. Electrons pour across, fall into holes and give light of " + nm(s).toFixed(0) + " nanometres.") + " " + lamp(s),
    find: [["Make bright blue light.", (s) => s.m === 3 && rate(s) > 4], ["Find a voltage that lights red but not blue.", (s) => s.V > 1.6 && s.V < 2.15 && s.m === 1 && rate(s) > 3]],
    controls: [{ name: "m", label: "Crystal", options: M.map((q) => q[0]), value: 1 }, { name: "V", label: "Voltage", min: -1, max: 2.7, step: 0.05, value: 0, show: (v) => v.toFixed(2).replace("-", "−") + " V" }],
    init(s) { s.e = []; s.ph = []; s.due = 0; s.wob = Array.from({ length: 24 }, () => [Math.random(), Math.random()]); },
    change(s) {
      s.e = []; s.ph = [];
      if (performance.now() - s.moved < 200) return;      // playing: the picture follows by itself
      for (let i = 0; i < 90; i++) move(s, 1 / 30);       // standing still: work out a new picture
    },
    step(s, dt) { move(s, dt); s.moved = performance.now(); },
    draw(k, s, t) { const c = Lab.colour(nm(s)); setUp(k, s, c); diagram(k, s, t, c); } });

  const kTs = 8.617333e-5 * 5772, all = Math.PI ** 4 / 15, part = (g, n) => { let sum = 0; for (let x = g + 0.01; x < 30; x += 0.02) sum += x ** n / (Math.exp(x) - 1) * 0.02; return sum; };
  const split = (gap) => { const g = gap / kTs, use = g * part(g, 2) / all, above = part(g, 3) / all; return { use, weak: 1 - above, heat: above - use }; };
  Lab("fig2", { h: 460, label: "What a single gap can do with sunlight",
    say: (s) => { const q = split(s.g), p = (x) => Math.round(100 * x) + " percent"; return "Gap " + s.g.toFixed(2) + " electronvolts. " + p(q.weak) + " of the sunlight passes through, " + p(q.heat) + " turns into heat, and " + p(q.use) + " can become electricity."; },
    find: [["Find the best gap.", (s) => Math.abs(s.g - 1.08) < 0.05], ["Let more than half the sunlight pass straight through.", (s) => split(s.g).weak > 0.5]],
    controls: [{ name: "g", label: "Gap", min: 0.3, max: 3.5, step: 0.02, value: 0.6, show: (v) => v.toFixed(2) + " eV" }],
    draw(k, s) {
      const p = k.plot({ x: 40, y: 50, w: 540, h: 310, xr: [0, 4], yr: [0, 1.5], xl: "energy of the photon (eV)", yl: "power in sunlight", xt: [0, 1, 2, 3, 4] }), f = (E) => { const x = E / kTs; return x < 1e-6 ? 0 : x ** 3 / (Math.exp(x) - 1); }, q = split(s.g);
      const fill = (a, b, y0, y1, c, al) => { const xs = Array.from({ length: 121 }, (_, i) => a + (b - a) * i / 120); if (b > a) k.area([...xs.map((x) => [p.X(x), p.Y(y1(x))]), ...xs.reverse().map((x) => [p.X(x), p.Y(y0(x))])], c, al); }, zero = () => 0, used = (E) => f(E) * s.g / E;
      fill(0, s.g, zero, f, k.soft, 0.35); fill(s.g, 4, zero, used, k.violet, 0.6); fill(s.g, 4, used, f, k.red, 0.5); p.curve(f, k.ink, 2);
      [["can become electricity", q.use, k.violet, 0.6], ["turns into heat", q.heat, k.red, 0.5], ["passes straight through", q.weak, k.soft, 0.35]].forEach(([n, v, c, a], i) => { const y = 100 + 90 * i; k.box(620, y - 18, 24, 24, c, a); k.text((100 * v).toFixed(0) + "%", 656, y + 2, { bold: true, size: 26 }); k.text(n, 656, y + 28, { c: k.soft, size: 18 }); });
    } });
})();
