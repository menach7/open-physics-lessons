(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const LAM = 0.85, N1 = 3.6, n2 = (al) => N1 - (0.2 / 30) * al;                 // index of the outer layers; al: aluminium in percent
  const span = (d, al) => (2 * Math.PI * d / LAM) * Math.sqrt(N1 * N1 - n2(al) ** 2);
  const share = (d, al) => { const D = span(d, al); return D * D / (2 + D * D); };   // share of the light inside the layer
  /* The light's strength across the layers (the lowest wave of a slab), y and d in um. */
  const profile = (d, al) => {
    const V = span(d, al) / 2; if (V < 1e-4) return () => 1;
    let a = 0, b = Math.min(V, Math.PI / 2 - 1e-6); for (let i = 0; i < 50; i++) { const u = (a + b) / 2; if (u * Math.tan(u) < Math.sqrt(V * V - u * u)) a = u; else b = u; }
    const u = (a + b) / 2, w = Math.sqrt(Math.max(0, V * V - u * u));
    return (y) => { const q = 2 * Math.abs(y) / d; return q <= 1 ? Math.cos(u * q) ** 2 : (Math.cos(u) * Math.exp(-w * (q - 1))) ** 2; };
  };
  /* Threshold current, kA/cm2, in two parts: to fill the layer until it is clear, and to add the gain that repays the losses. */
  const parts = (d, al) => { const c = 1.602e-19 * d * 1e-4 / 2e-9 / 1e3; return { fill: c * 1.5e18, gain: c * 48 / (share(d, al) * 2.5e-16) }; };

  /* The share of one kind of charge that heat lifts over a wall of this height in eV, as drawn: heat gives about 0.026 eV. */
  const out = (wall) => Math.min(1, 3 * Math.exp(-wall / 0.026));
  const low = (al) => al > 0 && Math.max(out(0.79 * al / 100), out(0.46 * al / 100)) > 0.5;

  Lab("fig1", { h: 623, foot: true, animate: true, warm: 1.5, label: "A laser chip cut open; the energy steps across its layers with the caught electrons and holes; and the light's strength across them",
    say: (s) => "A layer " + (+s.d).toFixed(2) + " micrometres thick with " + s.al + " percent aluminium outside: " + (low(+s.al) ? "walls too low: heat lifts electrons or holes out of the layer." : +s.al ? "electrons and holes are held, and " + Math.round(100 * share(+s.d, +s.al)) + " percent of the light is in the layer." : "one material: nothing holds the electrons or the light."),
    find: [["Hold at least half of the light inside the layer.", (s) => share(+s.d, +s.al) >= 0.5], ["With no aluminium, make the layer 0.40 µm or more. Is anything held?", (s) => +s.al === 0 && +s.d >= 0.4]],
    controls: [{ name: "d", label: "Thickness of the layer", min: 0.02, max: 0.5, step: 0.01, value: 0.1, show: (v) => (+v).toFixed(2) + " µm" },
      { name: "al", label: "Aluminium outside", min: 0, max: 40, step: 5, value: 30, show: (v) => v + "%" }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const d = +s.d, al = +s.al, x = al / 100, held = al > 0, G = share(d, al);
      /* ---- the chip cut open, thicknesses to scale: 40 units for one micrometre ---- */
      const U = 40, mid = 150, h = d * U, top = mid - h / 2, bot = mid + h / 2;
      const layer = (y0, y1, c, a) => { k.box(130, y0, 160, y1 - y0, c, a); k.line([[130, y0], [290, y0], [290, y1], [130, y1], [130, y0]], k.ink, 1); };
      layer(top - 1.5 * U, top, GOLD, 0.1 + x); layer(top, bot, RED, 0.75); layer(bot, bot + 1.5 * U, GOLD, 0.1 + x); layer(bot + 1.5 * U, bot + 1.5 * U + 30, k.soft, 0.4);
      k.box(130, top - 1.5 * U - 8, 160, 8, k.ink);
      const tag = (y, ...rows) => { k.line([[120, y], [130, y]], k.soft, 1.5); rows.forEach((str, i) => k.text(str, 116, y + 5 + 19 * (i - (rows.length - 1) / 2), { align: "right", size: 15 })); };      // names at the left, clear of the zoom lines and the chip; a long one on two rows
      tag(top - 1.5 * U - 4, "metal contact"); tag(top - 36, ...(held ? ["with", "aluminium"] : ["plain"])); tag(mid, "thin layer"); tag(bot + 36, ...(held ? ["with", "aluminium"] : ["plain"])); tag(bot + 1.5 * U + 16, "thick base");
      k.line([[298, mid - U], [298, mid + U]], k.ink, 2); k.line([[293, mid - U], [303, mid - U]], k.ink, 2); k.line([[293, mid + U], [303, mid + U]], k.ink, 2);
      k.text("2 µm", 306, mid + 5, { size: 15 });
      k.text("the chip cut open (layers to scale)", 190, 30, { align: "center", bold: true, size: 17 });
      Lab.parts.frame(k, [225, mid - 21, 253, mid + 21], [400, 46], [400, 300]);      // 42 units: the 1.04 µm that the panel shows
      /* ---- energy steps across the layers: 1 um is 460 units, 1 eV is 200 ---- */
      const X = (y) => 640 + 460 * y, half = d / 2;
      k.box(400, 46, 480, 254, k.paper); k.line([[400, 46], [880, 46], [880, 300], [400, 300], [400, 46]], k.ink, 2);
      k.text("energy steps across it", 640, 36, { align: "center", bold: true, size: 17 });
      const up = 0.79 * x * 200, down = 0.46 * x * 200, Ec = 150, Ev = 228;
      k.line([[410, Ec - up], [X(-half), Ec - up], [X(-half), Ec], [X(half), Ec], [X(half), Ec - up], [870, Ec - up]], k.ink, 3);
      k.line([[410, Ev + down], [X(-half), Ev + down], [X(-half), Ev], [X(half), Ev], [X(half), Ev + down], [870, Ev + down]], k.ink, 3);
      const le = held ? out(0.79 * x) : 1, lh = held ? out(0.46 * x) : 1;      // the shares that wander outside the layer
      const place = (u, n, leak) => (hash(n) < leak ? (u - 0.5) * 0.98 : (u - 0.5) * d * 0.86);
      for (let i = 0; i < 16; i++) {
        const y = place((hash(i) + t * (0.06 + 0.1 * hash(i + 3))) % 1, i + 60, le), z = place((hash(i + 30) + t * (0.05 + 0.09 * hash(i + 33))) % 1, i + 90, lh);
        k.dot(X(y), Ec - (Math.abs(y) > half ? up : 0) - 7 - 4 * hash(i + 8), 4.5, CYAN); k.ring(X(z), Ev + (Math.abs(z) > half ? down : 0) + 7 + 4 * hash(i + 38), 4.5, GOLD, 2.5); }
      k.text("electrons", 414, 76, { size: 15 }); k.text("holes", 414, 290, { size: 15 });
      if (held) k.text("walls " + (0.79 * x).toFixed(2) + " and " + (0.46 * x).toFixed(2) + " eV", 866, 290, { align: "right", size: 15 });
      /* ---- the light across the same span ---- */
      const g = k.plot({ x: 80, y: 372, w: 780, h: 186, xr: [-1, 1], yr: [0, 1.15], xt: [-1, -0.5, 0, 0.5, 1], yt: [0, 1], xl: "distance across the layers (µm)", yl: "strength of the light" });
      k.box(g.X(-half), g.Y(1.15), g.X(half) - g.X(-half), g.Y(0) - g.Y(1.15), RED, 0.18);
      const f = profile(d, al);
      k.line(Array.from({ length: 391 }, (_, i) => { const y = -1 + 2 * i / 390; return [g.X(y), g.Y(f(y))]; }), RED, 3.5);
      k.text("the layer", g.X(half) + 6, g.Y(1.08), { size: 15 });
      k.foot(low(al) ? "walls too low: heat lifts them out" : held ? Math.round(100 * G) + "% of the light is in the layer" : "one material: nothing holds electrons or light");
    } });

  Lab("fig2", { h: 400, foot: true, label: "The current a chip laser needs against the thickness of its thin layer, in two parts",
    say: (s) => { const p = parts(+s.d, 30); return "A layer " + (+s.d).toFixed(3) + " micrometres thick needs " + (p.fill + p.gain).toFixed(2) + " kiloamps on each square centimetre."; },
    find: [["Find the thickness that needs the least current.", (s) => Math.abs(+s.d - 0.055) <= 0.008]],
    controls: [{ name: "d", label: "Thickness of the layer", min: 0.02, max: 0.5, step: 0.005, value: 0.2, show: (v) => (+v).toFixed(3) + " µm" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const g = k.plot({ x: 80, y: 46, w: 780, h: 290, xr: [0, 0.5], yr: [0, 8], xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5], yt: [0, 2, 4, 6, 8], xl: "thickness of the layer (µm)", yl: "current needed (kA on each cm²)" });
      const curve = (fn, c, w, dash) => k.line(Array.from({ length: 193 }, (_, i) => { const d = 0.02 + 0.48 * i / 192; return [g.X(d), g.Y(Math.min(8, fn(parts(d, 30))))]; }), c, w, dash);
      curve((p) => p.fill, CYAN, 2.5, [7, 5]); curve((p) => p.gain, GOLD, 2.5, [2, 4]); curve((p) => p.fill + p.gain, RED, 3.5);
      const p = parts(+s.d, 30); k.dot(g.X(+s.d), g.Y(Math.min(8, p.fill + p.gain)), 8, k.ink);
      k.line([[180, 66], [210, 66]], RED, 3.5); k.text("all of it", 218, 72, { size: 16 }); k.line([[180, 90], [210, 90]], CYAN, 2.5, [7, 5]); k.text("to fill the layer", 218, 96, { size: 16 }); k.line([[180, 114], [210, 114]], GOLD, 2.5, [2, 4]); k.text("to repay the losses", 218, 120, { size: 16 });
      k.foot((p.fill + p.gain).toFixed(2) + " kA/cm², " + Math.round(100 * share(+s.d, 30)) + "% of the light in the layer");
    } });
})();
