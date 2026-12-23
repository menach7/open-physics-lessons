(function () {
  "use strict";
  const nw = 1.33, kinds = [["Plastic bead", 1.59], ["Glass bead", 1.45], ["Air bubble", 1]], beam = (x) => Math.exp(-2 * (x / 1.5) ** 2);       // lengths in bead radii
  function bend(b, nb) { const m = b * nw / nb, A = Math.asin(b); return Math.abs(m) >= 1 ? -Math.sign(b) * (Math.PI - 2 * Math.abs(A)) : 2 * (A - Math.asin(m)); }
  function push(X, nb) { let f = 0, all = 0; for (let i = 0; i < 400; i++) { const b = (i + 0.5) / 200 - 1, w = beam(X + b); f += w * Math.sin(bend(b, nb)); all += w; } return f / 400 * 2; }
  Lab("fig1", { h: 540, label: "Rays of light through a bead",
    say: (s) => { const f = push(s.x, kinds[s.n][1]); return kinds[s.n][0] + ", " + (Math.abs(s.x) < 0.05 ? "in the middle of the beam. There is no sideways push." : Math.abs(s.x).toFixed(1) + " radii to the " + (s.x > 0 ? "right" : "left") + " of the middle. The light pushes it " + (f * s.x < 0 ? "back towards the brightest place." : "out of the beam.")); },
    find: [["Find the place where the sideways push is zero.", (s) => Math.abs(s.x) < 0.05], ["Push something out of the beam.", (s) => push(s.x, kinds[s.n][1]) * s.x > 0.01]],
   
    controls: [{ name: "n", options: kinds.map((q) => q[0]), value: 0 }, { name: "x", label: "Bead moved by", min: -1.8, max: 1.8, step: 0.1, value: 0.8, show: (v) => v.toFixed(1) + " radii" }],
    draw(k, s) {
      const nb = kinds[s.n][1], R = 85, cx = 450 + R * s.x, cy = 250, g = k.g;
      for (let x = 0; x < 900; x += 6) k.box(x, 0, 6.5, 460, k.violet, 0.28 * beam((x + 3 - 450) / R));
      k.dot(cx, cy, R, k.wash, 0.9); k.ring(cx, cy, R, k.soft, 3);
      g.save(); g.beginPath(); g.rect(0, 0, 900, 460); g.clip();
      for (let u = -2.4; u <= 2.41; u += 0.24) {
        const x = 450 + R * u, b = (x - cx) / R, w = 1 + 5 * beam(u);
        if (Math.abs(b) >= 0.995) { k.line([[x, 460], [x, 0]], k.violet, w); continue; }
        const y1 = cy + R * Math.sqrt(1 - b * b), d = bend(b, nb), m = b * nw / nb, e = [-Math.sin(d), -Math.cos(d)]; k.line([[x, 460], [x, y1]], k.violet, w);
        let Q = [x, y1]; if (Math.abs(m) < 1) { const h = d / 2, L = 2 * R * Math.sqrt(1 - m * m); Q = [x - L * Math.sin(h), y1 - L * Math.cos(h)]; k.line([[x, y1], Q], k.violet, w); }
        k.line([Q, [Q[0] + 500 * e[0], Q[1] + 500 * e[1]]], k.violet, w);
      }
      g.restore();
      const f = push(s.x, nb), L = 420 * f; if (Math.abs(f) > 0.01) k.arrow(cx, cy, cx + L, cy, k.red, 9); else k.dot(cx, cy, 8, k.red);
      k.box(0, 480, 900, 54, k.wash); k.text(Math.abs(f) < 0.01 ? "No sideways push" : f * s.x < 0 ? "Pulled back to the bright middle" : "Pushed out of the light", 450, 514, { align: "center", bold: true, size: 22 });
    } });

  const kT = 4.05, gam = 9.42;                                       // kT in pN nm at 20 °C; drag in pN s / mm, so rate = stiffness / drag per ms
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  Lab("fig2", { h: 400, animate: true, warm: 4, label: "The jitter of a bead held by light",
    say: (s) => "Light at " + s.p + " times. The stiffness is " + 5 * s.p + " piconewtons per micrometre and the bead jitters by about " + Math.sqrt(kT / (0.005 * s.p)).toFixed(0) + " nanometres.",
    find: [["Hold the bead to within 10 nm.", (s) => Math.sqrt(kT / (0.005 * s.p)) < 10]],
   
    controls: [{ name: "p", label: "Strength of the light", min: 1, max: 16, step: 1, value: 2, show: (v) => v + " ×" }],
    init(s) { s.x = 0; s.tr = []; s.bins = new Array(61).fill(0); s.n = 0; },
    change(s) { s.bins.fill(0); s.n = 0; },
    step(s, dt) {
      const sd = Math.sqrt(kT / (0.005 * s.p)), rate = 5 * s.p / gam, h = dt * 5 / 10, q = Math.exp(-rate * h);        // one second on screen is 5 ms; exact step for a spring in water
      for (let i = 0; i < 10; i++) { s.x = s.x * q + sd * Math.sqrt(1 - q * q) * gauss(); s.tr.push([h, s.x]); const b = Math.round(s.x / 3) + 30; if (b >= 0 && b < 61) s.bins[b]++; s.n++; }
      let sum = 0, i = s.tr.length; while (i && sum < 10) sum += s.tr[--i][0]; s.tr.splice(0, i);
    },
    draw(k, s) {
      const p = k.plot({ x: 70, y: 40, w: 520, h: 290, xr: [0, 10], yr: [-90, 90], xl: "time (ms)", yl: "position (nm)", xt: [0, 5, 10], yt: [-80, -40, 0, 40, 80] }), sd = Math.sqrt(kT / (0.005 * s.p)); let t = 0;
      k.g.save(); k.g.beginPath(); k.g.rect(70, 40, 820, 290); k.g.clip(); k.line(s.tr.map(([h, x]) => [p.X(t += h), p.Y(x)]), k.violet, 1.5);
      const top = 1 / (sd * Math.sqrt(2 * Math.PI)), w = 200 / 0.057; s.bins.forEach((c, i) => { const x = (i - 30) * 3; if (s.n) k.box(630, p.Y(x + 1.5), c / s.n / 3 * w, p.Y(0) - p.Y(3) - 1, k.violet, 0.6); });
      k.line(Array.from({ length: 121 }, (_, i) => { const x = -90 + 1.5 * i; return [630 + w * top * Math.exp(-x * x / 2 / sd / sd), p.Y(x)]; }), k.red, 2.5); k.g.restore();
      k.text("calculated", 640, 28, { size: 17, c: k.soft }); k.text("spread " + sd.toFixed(0) + " nm", 640, 362, { bold: true }); k.text("stiffness " + 5 * s.p + " pN/µm", 640, 388, { c: k.soft, size: 18 });
    } });
})();
