(function () {
  "use strict";
  const lam = 0.050, a = 62, d = 272, M = 1.5;                      // nm; M: half width shown, in thousandths of a radian
  const sinc = (u) => (Math.abs(u) < 1e-9 ? 1 : Math.sin(u) / u);
  function P(s, x) {                                                 // relative chance at angle x (mrad), largest possible value 1
    const th = x * 1e-3, one = sinc(Math.PI * a * th / lam) ** 2, V = Math.sqrt(1 - (s.D / 100) ** 2);
    return s.m < 2 ? one / 4 : one / 2 * (1 + V * Math.cos(2 * Math.PI * d * th / lam));
  }
  Lab("fig1", { h: 540, animate: true, warm: 2, label: "Electrons land one by one behind two slits",
    say: (s) => ["Only slit 1 is open", "Only slit 2 is open", "Both slits are open"][s.m] + ". " + s.dots.length + " electrons have landed. " + (s.m < 2 ? "They make one broad patch without stripes." : s.D > 95 ? "The way is known, and there are no stripes." : s.D > 40 ? "The way is partly known, and the stripes are faint." : "They gather in full stripes with empty gaps between."),
    find: [["Make an empty place where one slit alone would send electrons.", (s) => s.m === 2 && s.D < 30 && s.dots.length > 200], ["Open both slits and remove the stripes completely.", (s) => s.m === 2 && s.D === 100]],
   
    controls: [{ name: "m", options: ["Slit 1", "Slit 2", "Both"], value: 0 },
      { name: "D", label: "How well we watch the slits", min: 0, max: 100, step: 1, value: 0, show: (v) => v + "%", when: (s) => s.m === 2 },
      { name: "rate", label: "Electrons each second", min: 1, max: 600, step: 1, value: 60 }],
    init(s) { s.dots = []; s.bins = new Array(100).fill(0); s.due = 0; },
    change(s, name) { if (name !== "rate") this.init(s); },
    step(s, dt) {
      if (s.dots.length > 6000) return;
      s.due += dt * s.rate;
      while (s.due > 1) {
        s.due--; let x; do x = (Math.random() * 2 - 1) * M; while (Math.random() > P(s, x));
        s.dots.push([x, Math.random()]); s.bins[Math.floor((x + M) / (2 * M) * 100)]++;
      }
    },
    draw(k, s) {
      const X = (x) => 450 + x / M * 410, base = 480, n = s.dots.length;
      k.box(40, 40, 820, 210, k.wash);
      s.dots.forEach(([x, y]) => k.dot(X(x), 48 + 194 * y, 2, k.ink, n > 2500 ? 0.55 : 0.85));
      k.text("The screen: " + n + " electrons", 40, 28);
      const area = Array.from({ length: 100 }, (_, i) => P(s, (i + 0.5) / 100 * 2 * M - M)).reduce((p, q) => p + q, 0);
      const full = 100 / 100 * 170, peak = s.m < 2 ? 0.25 : 1, scale = n ? full * area / n : 0;   // counts drawn on the same scale as the chance
      s.bins.forEach((b, i) => k.box(40 + i * 8.2, base - Math.min(200, b * scale), 7.2, Math.min(200, b * scale), k.cyan, 0.45));
      k.line(Array.from({ length: 401 }, (_, i) => { const x = (i / 200 - 1) * M; return [X(x), base - full * P(s, x)]; }), k.violet, 3);
      k.line([[40, base], [860, base]], k.soft, 1.5);
      for (const v of [-1, 0, 1]) k.text(String(v), X(v), base + 24, { c: k.soft, size: 17, align: "center" });
      k.text("direction (thousandths of a radian)", 860, base + 48, { c: k.soft, size: 18, align: "right" });
      k.text("Dots counted, and the calculated chance", 40, 278, { c: k.soft, size: 18 });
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
      for (let x = -4; x < 4; x += 0.01) k.box(X(x), 60, 1.6, 150, k.violet, sinc(Math.PI * a * x * 1e-3 / lam) ** 2 * (1 + Math.cos(2 * Math.PI * x / w)) / 2);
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
