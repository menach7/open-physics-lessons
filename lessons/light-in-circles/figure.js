(function () {
  "use strict";
  const strength = (w, r) => 1 / ((1 - r) ** 2 + 4 * r * Math.sin(Math.PI * w) ** 2);
  Lab("fig1", { h: 540, animate: true, label: "A wave that runs round a ring, lap after lap",
    say: (s) => { const r = s.r / 100, p = strength(s.w, r) * (1 - r) ** 2; return s.w.toFixed(2) + " waves in one lap, " + s.r + " percent kept after each. " + (Math.abs(s.w - Math.round(s.w)) < 0.001 ? "Every lap is in step, and the light builds up to its best." : "The laps are out of step. The light reaches " + (100 * p).toFixed(1) + " percent of the best."); },
    find: [["Put every lap in step.", (s) => Math.abs(s.w - Math.round(s.w)) < 0.001], ["Be a tenth of a wave off and still keep half the strength.", (s) => Math.abs(Math.abs(s.w - Math.round(s.w)) - 0.1) < 0.011 && strength(s.w, s.r / 100) * (1 - s.r / 100) ** 2 >= 0.5]],
   
    controls: [{ name: "w", label: "Waves in one lap", min: 6, max: 12, step: 0.05, value: 8.3, show: (v) => v.toFixed(2) }, { name: "r", label: "Kept after each lap", min: 50, max: 98, step: 1, value: 85, show: (v) => v + "%" }],
    draw(k, s, t) {
      const cx = 270, cy = 262, R = 180, r = s.r / 100, at = (a, q) => [cx + (R + q) * Math.cos(a), cy - (R + q) * Math.sin(a)];
      k.dot(cx, cy, R, k.wash); k.ring(cx, cy, R, k.line_, 2);
      for (let L = 7; L >= 0; L--) { k.g.globalAlpha = 0.15 + 0.85 * r ** (2 * L); k.line(Array.from({ length: 361 }, (_, i) => { const a = i * Math.PI / 180; return at(a, 38 * r ** L * Math.cos(s.w * (a + 2 * Math.PI * L) - 3 * t)); }), L ? k.violet : k.red, L ? 2 : 3.5); k.g.globalAlpha = 1; }
      const S = strength(s.w, r), best = 1 / (1 - r) ** 2, p = S / best, near = Math.abs(s.w - Math.round(s.w));
      k.text("strength of all laps together", 540, 130, { c: k.soft }); k.box(540, 150, 320, 34, k.wash); k.box(540, 150, 320 * p, 34, k.violet);
      k.text((100 * p).toFixed(p < 0.1 ? 1 : 0) + "% of the best", 540, 222, { bold: true, size: 24 }); k.text(near < 0.001 ? "It fits: every lap in step" : "Out of step", 540, 258);
      k.line([[540, 350], [585, 350]], k.red, 3.5); k.text("first lap", 600, 357); k.line([[540, 384], [585, 384]], k.violet, 2); k.text("the next seven", 600, 391);
    } });

  Lab("fig2", { h: 400, label: "The comb of colours that fit",
    say: (s) => "With " + s.r + " percent kept after each lap, the lines are " + (Math.PI * Math.sqrt(s.r / 100) / (1 - s.r / 100)).toFixed(0) + " times narrower than the space between them.",
    find: [["Make the lines at least 50 times narrower than their spacing.", (s) => Math.PI * Math.sqrt(s.r / 100) / (1 - s.r / 100) >= 50]],
   
    controls: [{ name: "r", label: "Kept after each lap", min: 50, max: 99, step: 1, value: 80, show: (v) => v + "%" }],
    draw(k, s) {
      const r = s.r / 100, p = k.plot({ x: 60, y: 60, w: 800, h: 260, xr: [292.5, 296.5], yr: [0, 1.05], xl: "waves in one lap", yl: "light stored (share of the best)", xt: [293, 294, 295, 296], yt: [0, 0.5, 1] });
      p.curve((w) => strength(w, r) * (1 - r) ** 2, k.violet, 2.5, [], 1600); k.text("spacing / width = " + (Math.PI * Math.sqrt(r) / (1 - r)).toFixed(0), 860, 36, { align: "right", bold: true });
    } });
})();
