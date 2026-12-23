(function () {
  "use strict";
  const FREP = 65.8, FOFF = 13.8, WIDTH = 1.934e6;                  // GHz, GHz, and the line width in Hz (Q = 1e8 at 193.4 THz)
  /* A simple rule for how far the comb reaches: out to where the ring's own colours have drifted half a line width from the
     even marks, (1/2) D2 m^2 = width / 2. D2 here is in kHz (D2 / 2 pi). */
  const reach = (D2) => Math.floor(Math.sqrt(WIDTH / (D2 * 1000)));
  /* How many pairs are drawn at power p (compared with the threshold). Only a sketch: none below 1, all of them by 5. */
  const pairs = (p, D2) => (p < 1 ? 0 : 1 + Math.floor((Math.min(p, 5) - 1) / 4 * (reach(D2) - 1) + 1e-9));

  Lab("fig1", { h: 500, label: "The colours of the ring: the pump and the new colours either side",
    say: (s) => { const n = pairs(s.p, s.D); return n ? 2 * n + 1 + " lines: the pump and " + n + (n === 1 ? " pair." : " pairs.") + " The farthest pair is " + (n * FREP).toFixed(0) + " gigahertz above and below the pump." : "Only the pump."; },
    find: [["Get the first pair of new colours.", (s) => pairs(s.p, s.D) >= 1], ["Get at least 80 lines.", (s) => 2 * pairs(s.p, s.D) + 1 >= 80]],
    controls: [{ name: "p", label: "Power", min: 0, max: 5, step: 0.1, value: 0.5, show: (v) => v.toFixed(1) + " × threshold" },
      { name: "D", label: "Unevenness of the ring, D₂/2π", min: 1, max: 20, step: 0.1, value: 5, show: (v) => v.toFixed(1) + " kHz" }],
    draw(k, s) {
      const n = pairs(s.p, s.D), x0 = 70, x1 = 870, M = 48, X = (m) => x0 + (m + M) / (2 * M) * (x1 - x0), base = 270, tall = 180;
      k.line([[x0, base], [x1, base]], k.soft, 1.5);
      const height = (m) => 0.7 * Math.exp(-Math.abs(m) / 45) * (0.35 + 0.65 * Math.min(1, (s.p - 1) / 4));
      for (let m = 1; m <= n; m++) for (const q of [-m, m]) k.line([[X(q), base], [X(q), base - tall * height(q)]], m === n ? k.red : k.violet, m === n ? 4 : 3);
      const pump = Math.min(1, s.p);
      if (pump > 0) k.line([[X(0), base], [X(0), base - tall * pump]], k.gold, 5);
      k.text("pump", X(0), base - tall - 8, { align: "center", bold: true, c: k.gold });
      k.text(n ? 2 * n + 1 + " lines" : "only the pump", x0, 34, { bold: true, size: 28 });
      if (n) {
        k.text("outermost pair: f₀ + " + (n * FREP).toFixed(1) + " GHz and f₀ − " + (n * FREP).toFixed(1) + " GHz", x1, 34, { align: "right", c: k.red });
        k.text("they add up to 2 f₀: two pump photons in all", x1, 62, { align: "right", c: k.soft, size: 18 });
      }
      for (const m of [-40, -20, 0, 20, 40]) { k.line([[X(m), base], [X(m), base + 6]], k.soft, 1.5); k.text(String(m).replace("-", "−"), X(m), base + 26, { align: "center", c: k.soft, size: 18 }); }
      k.text("line number from the pump; one step is 65.8 GHz", x1, base + 52, { align: "right", c: k.soft, size: 18 });
      /* how far the ring's own colours have drifted from the even marks */
      const top = 378, bot = 482, Y = (mhz) => bot - Math.min(mhz, 3) / 3 * (bot - top);
      k.line([[x0, bot], [x1, bot]], k.soft, 1.5); k.line([[x0, bot], [x0, top]], k.soft, 1.5);
      const curve = []; for (let m = -M; m <= M; m += 0.25) { const d = 0.5 * s.D * m * m / 1000; if (d <= 3) curve.push([X(m), Y(d)]); }
      k.line(curve, k.cyan, 3);
      k.line([[x0, Y(WIDTH / 2e6)], [x1, Y(WIDTH / 2e6)]], k.ink, 1.5, [6, 6]);
      k.text("half a line width", X(0), Y(WIDTH / 2e6) - 8, { align: "center", size: 18 });
      k.text("how far the ring's own colour is from the even mark (MHz)", x0, top - 14, { c: k.cyan, size: 18 });
      for (const v of [1, 2, 3]) k.text(String(v), x0 - 10, Y(v) + 6, { align: "right", c: k.soft, size: 18 });
      const R = reach(s.D); for (const q of [-R, R]) k.line([[X(q), Y(WIDTH / 2e6)], [X(q), top]], k.soft, 1, [3, 5]);
    } });

  /* fig2: comb teeth at FOFF + N FREP, and a laser of unknown colour. x: its frequency in GHz. */
  const near = (f) => { const N = Math.round((f - FOFF) / FREP); return { N, tooth: FOFF + N * FREP, beat: f - (FOFF + N * FREP) }; };
  Lab("fig2", { h: 440, label: "A laser of unknown colour between the teeth of the comb",
    say: (s) => { const q = near(s.f); return "A rough meter reads " + (s.f / 1000).toFixed(3) + " terahertz. The beat with the nearest tooth is " + Math.abs(q.beat).toFixed(1) + " gigahertz." + (s.open ? " The nearest tooth is number " + q.N + "." : ""); },
    find: [["Put the laser on a tooth, so the beat all but vanishes.", (s) => Math.abs(near(s.f).beat) < 1], ["Find where the beat is as large as it can be.", (s) => Math.abs(near(s.f).beat) > 31.9]],
    controls: [{ name: "f", label: "Colour of the unknown laser", min: 193300, max: 193500, step: 0.1, value: 193417.5, show: (v) => "about " + (v / 1000).toFixed(3) + " THz" },
      { label: "Show or hide the answer", press: (s) => { s.open = !s.open; } }],
    draw(k, s) {
      const q = near(s.f), lo = 193250, hi = 193550, x0 = 40, x1 = 860, X = (f) => x0 + (f - lo) / (hi - lo) * (x1 - x0), base = 300;
      k.line([[x0, base], [x1, base]], k.soft, 1.5);
      for (let N = 2937; N <= 2942; N++) { const f = FOFF + N * FREP; if (f > lo && f < hi) k.line([[X(f), base], [X(f), 150]], k.violet, 4); }
      k.line([[X(s.f), base], [X(s.f), 120]], k.red, 4);
      k.text("unknown laser", X(s.f), 108, { align: "center", c: k.red, bold: true });
      if (Math.abs(q.beat) > 0.05) { k.line([[X(q.tooth), 200], [X(s.f), 200]], k.ink, 2); for (const f of [q.tooth, s.f]) k.line([[X(f), 190], [X(f), 210]], k.ink, 2); }
      k.text("beat " + Math.abs(q.beat).toFixed(1) + " GHz", x0, 34, { bold: true, size: 28 });
      k.text("slow enough to count", x0, 62, { c: k.soft, size: 18 });
      for (const f of [193300, 193400, 193500]) { k.line([[X(f), base], [X(f), base + 6]], k.soft, 1.5); k.text((f / 1000).toFixed(1), X(f), base + 28, { align: "center", c: k.soft, size: 18 }); }
      k.text("frequency (THz). Violet: the comb's teeth, 65.8 GHz apart", x1, base + 56, { align: "right", c: k.soft, size: 18 });
      k.text("tooth N is at 13.8 GHz + N × 65.8 GHz", x1, 34, { align: "right", bold: true });
      k.text("a rough meter reads " + (s.f / 1000).toFixed(3) + " THz", x1, 62, { align: "right", c: k.soft, size: 18 });
      if (s.open) {
        const sign = q.beat < -0.05 ? "−" : "+";
        k.text("N = " + q.N + ":  13.8 + " + q.N + " × 65.8 " + sign + " " + Math.abs(q.beat).toFixed(1) + " = " + s.f.toFixed(1) + " GHz", 450, 410, { align: "center", bold: true, c: k.red });
      }
    } });
})();
