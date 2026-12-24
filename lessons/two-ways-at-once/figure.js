(function () {
  "use strict";
  const lam = 0.050, a = 62, d = 272, M = 1.5;                      // nm; M: half width shown, in thousandths of a radian
  const sinc = (u) => (Math.abs(u) < 1e-9 ? 1 : Math.sin(u) / u);
  function P(s, x) {                                                 // relative chance at angle x (mrad), largest possible value 1
    const th = x * 1e-3, one = sinc(Math.PI * a * th / lam) ** 2, V = Math.sqrt(1 - (s.D / 100) ** 2);
    return s.m < 2 ? one / 4 : one / 2 * (1 + V * Math.cos(2 * Math.PI * d * th / lam));
  }
  /* Figure 1: the set-up seen from above (left), and its screen turned to face the reader (the panel). The screen's upper end
     in the set-up is the panel's left end. Nothing on the left is to scale. */
  const CY = 250, GAP = 30, WALL = 171, SCREEN = 330, HALF = 190;      // the middle line; half the slits' distance; where the wall and the screen stand; half the screen
  const CALM = 100;                                                    // above this many electrons a second, none is shown setting off
  const TELL = 0.75;                                                   // seconds from the source to the screen, in the picture
  const bin = (x) => Math.floor((x + M) / (2 * M) * 100);
  const land = (s, [x, y]) => { s.dots.push([x, y]); s.bins[bin(x)]++; };
  const disc = (x, y, r) => Array.from({ length: 25 }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / 24), y + r * Math.sin(2 * Math.PI * i / 24)]);
  const open = (s) => [-1, 1].filter((q) => s.m === 2 || (q < 0) === (s.m === 0));      // -1: slit 1, the upper one; 1: slit 2

  function setup(k, s) {
    const calm = s.rate > CALM, u = s.clock - s.start;                 // u: seconds since the electron being shown set off
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
    name("seen from above", 12, 26, { align: "left" });

    // the wave: only from the open slits, faint; no line from the source to any dot
    const arc = (q, r, alpha) => { const y = CY + q * GAP; k.g.globalAlpha = alpha; k.line(Array.from({ length: 41 }, (_, i) => { const a = (i / 40 - 0.5) * Math.PI * 0.96; return [WALL + 5 + r * Math.cos(a), y + r * Math.sin(a)]; }), k.violet, 2.5); k.g.globalAlpha = 1; };
    k.g.save(); k.g.beginPath(); k.g.rect(WALL + 5, CY - HALF - 4, SCREEN - WALL - 13, 2 * HALF + 8); k.g.clip();
    if (calm) for (const q of open(s)) for (let r = 34; r < 260; r += 34) arc(q, r, 0.2);      // a beam: the rings stand still
    else if (u < TELL + 0.25) { const lead = (u - 0.12) / (TELL - 0.12) * 215, fade = Math.min(1, (TELL + 0.25 - u) / 0.25);
      for (const q of open(s)) for (const [back, alpha] of [[0, 0.55], [18, 0.34], [36, 0.18]]) if (lead > back) arc(q, lead - back, alpha * fade); }
    k.g.restore();

    // the source: a short glow each time the electron being shown sets off
    const glow = calm ? 0.3 : u < 0.3 ? 0.6 * (1 - u / 0.3) : 0;
    if (glow > 0) k.area(disc(62, CY, 30), k.violet, glow);
    k.area([[12, CY - 24], [48, CY - 24], [64, CY - 8], [64, CY + 8], [48, CY + 24], [12, CY + 24]], k.ink, 0.85);
    name("electron", 12, CY + 52, { align: "left" }); name("source", 12, CY + 74, { align: "left" });

    // the wall with its two slits, and the shutter in front of it, with one window
    const bar = (x, y0, y1, c) => k.box(x, y0, 10, y1 - y0, c, 1);
    bar(WALL - 5, CY - HALF, CY - GAP - 7, k.ink); bar(WALL - 5, CY - GAP + 7, CY + GAP - 7, k.ink); bar(WALL - 5, CY + GAP + 7, CY + HALF, k.ink);
    const at = CY + [-60, 60, 0][s.m];                                  // the middle of the shutter's window
    // one plate, so it reads as one thing that slides: two long parts joined beside its window
    bar(WALL - 24, at - 130, at - 45, k.cyan); bar(WALL - 24, at + 45, at + 130, k.cyan); k.box(WALL - 30, at - 130, 6, 260, k.cyan, 1);
    name("shutter", WALL - 38, at - 96, { align: "right", c: k.ink });
    name("1", WALL + 17, CY - GAP + 6, { c: k.ink, bold: true }); name("2", WALL + 17, CY + GAP + 6, { c: k.ink, bold: true });
    name("wall with", WALL, 470); name("two slits", WALL, 492);

    // the detector: stronger the surer it could tell which slit
    const on = s.D / 100, box = [[222, 98], [270, 98], [270, 128], [222, 128]];
    for (const q of [-1, 1]) { k.g.globalAlpha = on; k.line([[240, 128], [WALL + 6, CY + q * GAP]], k.gold, 2, [5, 5]); k.g.globalAlpha = 1; }
    k.area(box, k.paper); k.area(box, k.gold, 0.85 * on); k.line([...box, box[0]], on ? k.ink : k.soft, 2);
    k.box(on ? 204 : 186, 68, on ? 84 : 120, 24, k.paper, 0.85);             // so the waves do not run through its name
    name(on ? "detector" : "detector off", 246, 86, { c: on ? k.ink : k.soft });

    // the screen, edge on: it darkens where electrons have landed, as the panel does
    const top = Math.max(4, ...s.bins);
    k.box(SCREEN - 5, CY - HALF, 10, 2 * HALF, k.wash);
    k.shade(SCREEN - 5, CY - HALF, 10, s.bins.length * HALF / 50, k.cyan, (u) => 0.9 * s.bins[Math.floor(u * s.bins.length)] / top, s.bins.length, { down: true, on: k.wash });
    k.line([[SCREEN + 5, CY - HALF], [SCREEN + 5, CY + HALF]], k.ink, 2.5);
    name("screen", SCREEN - 14, 470, { c: k.ink });
  }

  Lab("fig1", { h: 540, animate: true, warm: 2.4, label: "Electrons land one by one behind two slits: the set-up seen from above, and the screen seen from the front",
    say: (s) => ["Only slit 1 is open", "Only slit 2 is open", "Both slits are open"][s.m] + ". " + s.dots.length + " electrons have landed. " + (s.m < 2 ? "They make one broad patch without stripes." : s.D > 95 ? "The way is known, and there are no stripes." : s.D > 40 ? "The way is partly known, and the stripes are weaker." : "They gather in full stripes with empty gaps between."),
    find: [["Make an empty place where one slit alone would send electrons.", (s) => s.m === 2 && s.D < 30 && s.dots.length > 200], ["Open both slits and remove the stripes completely.", (s) => s.m === 2 && s.D === 100]],

    controls: [{ name: "m", options: ["Slit 1", "Slit 2", "Both"], value: 0 },
      { name: "D", label: "How well we watch the slits", min: 0, max: 100, step: 1, value: 0, show: (v) => v + "%", when: (s) => s.m === 2 },
      { name: "rate", label: "Electrons each second", min: 1, max: 600, step: 1, value: 60 }],
    init(s) { s.dots = []; s.bins = new Array(100).fill(0); s.due = 0; s.clock = 0; s.start = -9; s.next = null; s.last = null; },
    change(s, name) { if (name !== "rate") this.init(s); },
    step(s, dt) {
      s.clock += dt;
      if (s.next && s.clock - s.start >= TELL) { land(s, s.next); s.last = { at: s.next, when: s.clock }; s.next = null; }
      if (s.dots.length > 6000) return;
      s.due += dt * s.rate;
      while (s.due > 1) {
        s.due--; let x; do x = (Math.random() * 2 - 1) * M; while (Math.random() > P(s, x));
        const hit = [x, Math.random()];
        // one electron at a time is shown, at most one a second (no flicker); the others land meanwhile
        if (!s.next && s.rate <= CALM && s.clock - s.start >= 0.95) { s.next = hit; s.start = s.clock; } else land(s, hit);
      }
    },
    draw(k, s) {
      const X = (x) => 640 + x / M * 232, Y = (y) => 92 + 162 * y, base = 468, n = s.dots.length;
      setup(k, s);
      Lab.parts.frame(k, [SCREEN - 10, CY - HALF - 4, SCREEN + 10, CY + HALF + 4], [392, 6], [392, 534]);
      k.line([[392, 6], [888, 6], [888, 534], [392, 534], [392, 6]], k.soft, 1.5);
      k.text("the screen, seen from the front", 408, 36, { bold: true, size: 19 });
      k.box(408, 84, 464, 178, k.wash);
      s.dots.forEach(([x, y]) => k.dot(X(x), Y(y), 2, k.ink, n > 2500 ? 0.55 : 0.85));
      k.text(n + (n === 1 ? " electron" : " electrons"), 872, 68, { c: k.soft, size: 18, align: "right" });
      const area = Array.from({ length: 100 }, (_, i) => P(s, (i + 0.5) / 100 * 2 * M - M)).reduce((p, q) => p + q, 0);
      const full = 140, scale = n ? full * area / n : 0;                // counts drawn on the same scale as the chance
      s.bins.forEach((b, i) => k.box(408 + i * 4.64, base - Math.min(160, b * scale), 4.1, Math.min(160, b * scale), k.cyan, 0.5));
      k.line(Array.from({ length: 401 }, (_, i) => { const x = (i / 200 - 1) * M; return [X(x), base - full * P(s, x)]; }), k.violet, 3);
      k.line([[408, base], [872, base]], k.soft, 1.5);
      for (const v of [-1, 0, 1]) k.text(String(v), X(v), base + 24, { c: k.soft, size: 17, align: "center" });
      k.text("direction (thousandths of a radian)", 872, base + 48, { c: k.soft, size: 18, align: "right" });
      k.text("counted, and the calculated chance", 408, 292, { c: k.soft, size: 18 });

      // the electron being shown has landed: one dot lights up at the same place on both pictures of the screen
      const age = s.last ? s.clock - s.last.when : 9;
      if (age < 0.6) { const [x, y] = s.last.at, a = 1 - age / 0.6, h = CY + x / M * HALF;
        k.dot(SCREEN, h, 6, k.violet, a); k.g.globalAlpha = a; k.ring(SCREEN, h, 11, k.violet, 2.5); k.ring(X(x), Y(y), 11, k.violet, 2.5); k.g.globalAlpha = 1; k.dot(X(x), Y(y), 4, k.violet, a); }
    } });

  const gapmm = (s) => 1.22643 / Math.sqrt(s.V) / s.d * 1000;           // stripe spacing in mm on a screen 1 m away
  Lab("fig2", { h: 330, label: "Stripes on a screen one metre away",
    say: (s) => "Electrons pushed by " + s.V + " volts have a wavelength of " + (1226.43 / Math.sqrt(s.V)).toFixed(0) + " picometres. With slits " + s.d + " nanometres apart, the stripes are " + gapmm(s).toFixed(2) + " millimetres apart.",
    find: [["Make the stripes 1 mm apart, wide enough to see by eye.", (s) => Math.abs(gapmm(s) - 1) < 0.04], ["Double the voltage. By how much do the stripes close up?", (s) => s.V >= 1200]],
    controls: [{ name: "V", label: "Push on the electrons", min: 50, max: 3000, step: 10, value: 600, show: (v) => v + " V" }, { name: "d", label: "Slits apart", min: 100, max: 500, step: 2, value: 272, show: (v) => v + " nm" }],
    draw(k, s) {
      const w = gapmm(s), lam = 1.22643 / Math.sqrt(s.V), X = (x) => 450 + x * 105;            // x in mm, from -4 to 4
      k.text("wavelength " + (1000 * lam).toFixed(0) + " pm", 30, 34, { bold: true }); k.text("stripes " + w.toFixed(2) + " mm apart", 870, 34, { bold: true, align: "right" });
      k.box(30, 60, 840, 150, k.wash);
      k.shade(X(-4), 60, X(4) - X(-4), 150, k.violet, (u) => { const x = 8 * u - 4; return sinc(Math.PI * a * x * 1e-3 / lam) ** 2 * (1 + Math.cos(2 * Math.PI * x / w)) / 2; }, 840, { on: k.wash });
      k.line([[30, 250], [870, 250]], k.soft, 1.5); for (let v = -4; v <= 4; v++) { k.line([[X(v), 244], [X(v), 256]], k.soft, 1.5); k.text(String(v), X(v), 280, { c: k.soft, size: 17, align: "center" }); }
      k.text("place on the screen (mm)", 870, 308, { c: k.soft, size: 18, align: "right" });
    } });

  const RW = 300, RH = 220, sea = Lab.ripples(RW, RH), PX = 2.5;       // the waves behind the slits, seen from above; not to scale
  const at = (s, x, y) => { let a = 0, b = 0; for (const q of [-1, 1]) { if (s.m < 2 && (q < 0) !== (s.m === 0)) continue; const r = Math.hypot(x - 40, y - RH / 2 - q * s.d / 2), f = 2 * Math.PI * r / s.l, h = 4.2 / Math.sqrt(r + 14); a += h * Math.cos(f); b += h * Math.sin(f); } return [a, b]; };
  Lab("fig3", { h: 560, animate: true, label: "Waves spreading from two slits, seen from above",
    say: (s) => ["Slit 1 is open. Rings spread evenly.", "Slit 2 is open. Rings spread evenly.", "Both slits are open. Where crests meet crests the wave is strong. Between them run still lines, where crests meet valleys. " + ((k) => k + (k === 1 ? " still line" : " still lines"))(Math.floor(s.d / s.l + 0.5)) + " on each side at most."][s.m],
    find: [["Get exactly one still line on each side of the middle.", (s) => s.m === 2 && s.d / s.l > 0.6 && s.d / s.l < 1.4]],
    controls: [{ name: "m", options: ["Slit 1", "Slit 2", "Both"], value: 2 }, { name: "l", label: "Wavelength", min: 10, max: 40, step: 1, value: 16, show: (v) => (v / 10).toFixed(1) }, { name: "d", label: "Slits apart", min: 10, max: 90, step: 1, value: 50, show: (v) => (v / 10).toFixed(1) }],
    change(s) { const hole = (y) => [-1, 1].some((q) => Math.abs(y - RH / 2 - q * s.d / 2) < 3.5 && (s.m === 2 || (q < 0) === (s.m === 0)));
      sea.set((x, y) => (x < 38 ? [0.55 * Math.cos(2 * Math.PI * (x - 40) / s.l), 0.55 * Math.sin(2 * Math.PI * (x - 40) / s.l)] : x < 42 ? (hole(y) ? [0.5, 0] : null) : at(s, x, y))); },
    draw(k, s, t) {
      k.g.drawImage(sea.paint(3 * t), 0, 5, RW * PX, RH * PX);
      const p = Array.from({ length: 221 }, (_, y) => { const [a, b] = at(s, RW, y); return [(a * a + b * b), y]; }), top = 0.262; k.line([[762, 5], [762, 555]], k.soft, 3); k.area([[764, 5], ...p.map(([v, y]) => [764 + Math.min(130, 125 * v / top), 5 + y * PX]), [764, 555]], k.gold, 0.4); k.line(p.map(([v, y]) => [764 + Math.min(130, 125 * v / top), 5 + y * PX]), k.gold, 3);
    } });
})();
