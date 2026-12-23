(function () {
  "use strict";
  const L = 283, R = 50, SCALE = 0.926, EDGE = 0.235, ZERO = [2.338, 4.088, 5.521];     // um; EDGE: the field's reach outside the glass
  const F0 = 193414;                                                                      // GHz, light of 1550 nm
  /* The Airy function from its power series: good to many figures for the range used here (about -6 to 6). */
  const airy = (x) => {
    let f = 1, g = x, a = 1, b = x;
    for (let n = 1; n < 40; n++) { a *= x * x * x / ((3 * n - 1) * 3 * n); b *= x * x * x / (3 * n * (3 * n + 1)); f += a; g += b; }
    return 0.3550280538878172 * f - 0.2588194037928068 * g;
  };
  /* The field, inward (d: depth under the glass edge, um) and up and down (h: height over the equator, um). */
  const inward = (q, d) => (d >= 0 ? airy((d + EDGE) / SCALE - ZERO[q]) : airy(EDGE / SCALE - ZERO[q]) * Math.exp(d / EDGE));
  const HERMITE = [() => 1, (z) => 2 * z, (z) => 4 * z * z - 2, (z) => 8 * z * z * z - 12 * z];
  const updown = (p, h) => { const th = h / R; return Math.exp(-L * th * th / 2) * HERMITE[p](Math.sqrt(L) * th); };
  const span = (f, lo, hi) => {                          // the largest brightness, and from where to where it is over half of that
    const xs = Array.from({ length: Math.round((hi - lo) / 0.005) + 1 }, (_, i) => lo + 0.005 * i), I = xs.map((x) => f(x) ** 2), top = Math.max(...I);
    return { top, from: xs[I.findIndex((v) => v >= top / 2)], to: xs[I.length - 1 - [...I].reverse().findIndex((v) => v >= top / 2)] };
  };
  const shape = (q, p) => ({ d: span((d) => inward(q, d), -1, 7), h: span((h) => updown(p, h), -11, 11) });

  const DEEP = 7, OUT = 1, HIGH = 9;                     // the cut: 7 um inside to 1 um outside, 9 um each side of the equator
  const NX = 160, NY = 360, buf = Object.assign(document.createElement("canvas"), { width: NX, height: NY }), bg = buf.getContext("2d"), img = bg.createImageData(NX, NY);
  function paint(s) {
    const across = Array.from({ length: NX }, (_, i) => inward(s.q, DEEP - (i + 0.5) / NX * (DEEP + OUT)) ** 2 / s.sh.d.top);
    for (let j = 0, k = 0; j < NY; j++) { const up = updown(s.p, HIGH - (j + 0.5) / NY * 2 * HIGH) ** 2 / s.sh.h.top; for (let i = 0; i < NX; i++, k += 4) Lab.tone(img.data, k, across[i] * up, 0); }
    bg.putImageData(img, 0, 0);
  }
  const lumps = (n) => n + (n === 1 ? " lump" : " lumps");

  Lab("fig1", { h: 500, turn: true, label: "A glass ball with its belt of light, and a cut through the rim",
    say: (s) => lumps(s.q + 1) + " inward and " + lumps(s.p + 1) + " up and down. The light fills a belt about " + (s.sh.h.to - s.sh.h.from).toFixed(1) + " micrometres high and " + (s.sh.d.to - s.sh.d.from).toFixed(1) + " micrometres deep, just under the surface.",
    find: [["Make four lumps up and down, and one deep.", (s) => s.p === 3 && s.q === 0], ["Make the light reach deepest into the ball.", (s) => s.q === 2]],
    controls: [{ name: "q", label: "Lumps going inward", options: ["1", "2", "3"], value: 0 }, { name: "p", label: "Lumps up and down", options: ["1", "2", "3", "4"], value: 0 }],
    change(s) { s.sh = shape(s.q, s.p); paint(s); },
    paint,
    draw(k, s) {
      const cx = 210, cy = 250, S = 170, cam = k.camera(cx, cy, S, s.yaw, s.pitch);
      k.dot(cx, cy, S + 1, k.cyan, 0.12); k.ring(cx, cy, S + 1, k.line_, 2);
      for (let h = -10; h <= 10; h += 0.3) {                       // circles of latitude, each as bright as the light there
        const w = updown(s.p, h) ** 2 / s.sh.h.top; if (w < 0.04) continue;
        const th = h / R, front = [[]], back = [[]];
        for (let i = 0; i <= 90; i++) {
          const a = i / 90 * 2 * Math.PI, [x, y, near] = cam(Math.cos(th) * Math.cos(a), Math.cos(th) * Math.sin(a), Math.sin(th)), on = near > 0 ? front : back, off = near > 0 ? back : front;
          on[on.length - 1].push([x, y]); if (off[off.length - 1].length) off.push([]);
        }
        k.g.globalAlpha = w; front.forEach((u) => u.length > 1 && k.line(u, k.violet, 1.6));
        k.g.globalAlpha = 0.2 * w; back.forEach((u) => u.length > 1 && k.line(u, k.violet, 1.6));
        k.g.globalAlpha = 1;
      }
      k.text("radius 50 µm", cx, 40, { align: "center", bold: true });
      k.text("drag, or use the arrow keys", cx, 470, { align: "center", c: k.soft, size: 17 });
      /* the cut, to the same proportions both ways */
      const x0 = 500, y0 = 52, um = 22, w = (DEEP + OUT) * um, h = 2 * HIGH * um, edge = x0 + DEEP * um;
      const bx = cx + S + 1 - DEEP * 3.4, bw = (DEEP + OUT) * 3.4, bh = 2 * HIGH * 3.4;
      k.line([[bx, cy - bh / 2], [bx + bw, cy - bh / 2], [bx + bw, cy + bh / 2], [bx, cy + bh / 2], [bx, cy - bh / 2]], k.ink, 1.5);
      k.line([[bx + bw, cy - bh / 2], [x0, y0]], k.soft, 1, [3, 5]); k.line([[bx + bw, cy + bh / 2], [x0, y0 + h]], k.soft, 1, [3, 5]);
      k.g.drawImage(buf, x0, y0, w, h);
      k.line([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0]], k.line_, 1.5);
      k.line([[edge, y0], [edge, y0 + h]], k.ink, 1.5, [6, 5]);
      k.text("cut through the rim", x0, 36, { bold: true });
      k.text("← deeper into the glass", x0, 474, { c: k.soft, size: 17 }); k.text("edge", edge, 494, { align: "center", c: k.soft, size: 17 });
      const rx = x0 + w + 24;
      k.line([[rx, y0 + h - 3 * um], [rx, y0 + h - um]], k.ink, 3); k.text("2 µm", rx + 12, y0 + h - 2 * um + 6, { size: 18 });
      k.text("belt", rx, 120, { c: k.soft, size: 18 });
      k.text((s.sh.h.to - s.sh.h.from).toFixed(1) + " µm high", rx, 154, { bold: true, size: 28 });
      k.text((s.sh.d.to - s.sh.d.from).toFixed(1) + " µm deep", rx, 190, { bold: true, size: 28 });
      k.text("dark gaps", rx, 248, { c: k.soft, size: 18 });
      k.text("going inward: " + s.q, rx, 276); k.text("up and down: " + s.p, rx, 304);
    } });

  /* A slightly stretched (e > 0) or squashed ball, the same volume. e: (polar radius - equator radius) / radius.
     Each belt's colour compared with the belt on the equator, in GHz. */
  const shift = (e, p) => e / 2 * (((L - p) / L) ** 2 - 1) * F0;
  Lab("fig2", { h: 440, label: "The colours that fit, for a ball that is not quite round",
    say: (s) => (Math.abs(s.e) < 0.03 ? "A round ball. All six belts have one colour." : "The ball is " + (s.e > 0 ? "stretched towards its poles" : "squashed") + " by " + Math.abs(s.e).toFixed(2) + " percent. Neighbouring lines are " + Math.abs(shift(s.e / 100, 1)).toFixed(1) + " gigahertz apart. The belt on the equator has the " + (s.e > 0 ? "highest" : "lowest") + " frequency."),
    find: [["Bring all the lines together.", (s) => Math.abs(s.e) < 0.03], ["Put neighbouring lines more than 10 GHz apart.", (s) => Math.abs(shift(s.e / 100, 1)) > 10]],
    controls: [{ name: "e", label: "How far from round", min: -2, max: 2, step: 0.05, value: 1, show: (v) => (Math.abs(v) < 0.03 ? "round" : Math.abs(v).toFixed(2) + "% " + (v > 0 ? "stretched" : "squashed")) }],
    draw(k, s) {
      const e = s.e / 100, cx = 110, cy = 230, a = 72 * (1 - 10 * e / 3), b = 72 * (1 + 20 * e / 3);      // drawn 10 times exaggerated
      const oval = Array.from({ length: 121 }, (_, i) => { const t = i / 120 * 2 * Math.PI; return [cx + a * Math.cos(t), cy - b * Math.sin(t)]; });
      k.dot(cx, cy, Math.min(a, b) - 1, k.cyan, 0.1); k.line(oval, k.ink, 2);
      k.line([[cx - a, cy], [cx + a, cy]], k.red, 4);
      k.text("shape, drawn", cx, 350, { align: "center", c: k.soft, size: 17 }); k.text("10 times over", cx, 372, { align: "center", c: k.soft, size: 17 });
      const x0 = 250, x1 = 870, base = 340, X = (g) => x0 + (g + 75) / 150 * (x1 - x0), apart = Math.abs(shift(e, 1));
      k.line([[x0, base], [x1, base]], k.soft, 1.5);
      for (const g of [-60, -30, 0, 30, 60]) { k.line([[X(g), base], [X(g), base + 7]], k.soft, 1.5); k.text(String(g).replace("-", "−"), X(g), base + 30, { align: "center", c: k.soft, size: 18 }); }
      k.text("colour, compared with the equator belt (GHz)", x1, base + 62, { align: "right", c: k.soft, size: 18 });
      for (let p = 5; p >= 0; p--) k.line([[X(shift(e, p)), base], [X(shift(e, p)), 170]], p ? k.violet : k.red, p ? 3 : 5);
      if (apart > 3.6) for (let p = 0; p < 6; p++) k.text(String(p + 1), X(shift(e, p)), 158, { align: "center", bold: !p, size: 18 });
      else k.text("1 to 6", X(shift(e, 2.5)), 158, { align: "center", size: 18 });
      k.text("numbers: lumps up and down", x1, 126, { align: "right", c: k.soft, size: 18 });
      k.text(apart < 0.1 ? "one colour for all" : "neighbours " + apart.toFixed(1) + " GHz apart", x0, 40, { bold: true });
      const all = e / 3 * F0;
      k.text("all six together: " + (all > 0.5 ? "+" : all < -0.5 ? "−" : "") + Math.abs(all).toFixed(0) + " GHz from the round ball", x0, 70, { c: k.soft, size: 18 });
      k.text("equator belt in red", x0, 126, { c: k.soft, size: 18 });
    } });
})();
