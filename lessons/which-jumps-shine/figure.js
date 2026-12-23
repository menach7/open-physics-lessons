(function () {
  "use strict";
  const S = [["s", 0, 0, () => Math.SQRT1_2], ["p, m = 0", 1, 0, (c) => Math.sqrt(3 / 2) * c], ["p, m = 1", 1, 1, (c, s) => Math.sqrt(3 / 4) * s],
    ["d, m = 0", 2, 0, (c) => Math.sqrt(5 / 8) * (3 * c * c - 1)], ["d, m = 1", 2, 1, (c, s) => Math.sqrt(15 / 4) * s * c], ["d, m = 2", 2, 2, (c, s) => Math.sqrt(15 / 16) * s * s]];
  const names = S.map((x) => x[0]), W = 3;                           // W: speed of the beat on screen
  const over = (a, b, w) => { let sum = 0; const n = 2000; for (let i = 0; i < n; i++) { const th = (i + 0.5) * Math.PI / n, c = Math.cos(th), s = Math.sin(th); sum += S[a][3](c, s) * S[b][3](c, s) * w(c, s) * s; } return sum * Math.PI / n; };
  function pair(a, b) {
    const dm = S[b][2] - S[a][2], z = dm === 0 && a !== b ? over(a, b, (c) => c) : 0, r = Math.abs(dm) === 1 ? over(a, b, (c, s) => s) / 2 : 0, near = (x) => (Math.abs(x) < 1e-4 ? 0 : x);
    return { dm, z: near(z), r: near(r), I: near(dm ? over(a, b, () => 1) : 0) };
  }
  const why = (a, b, p) => (a === b ? "One state on its own never leans: dark" : p.z ? "It shines: the centre goes up and down" : p.r ? "It shines: the centre goes round" :
    "Dark: " + (S[a][1] === S[b][1] ? "ℓ does not change" : Math.abs(S[a][1] - S[b][1]) > 1 ? "ℓ changes by two" : "m changes by two"));

  Lab("fig1", { h: 520, animate: true, warm: 0.4, label: "Two angular states mixed, seen from the side and from above",
    say: (s) => names[s.a] + " mixed with " + names[s.b] + ". " + why(s.a, s.b, s.p) + ".",
    find: [["Find a pair whose centre goes round.", (s) => s.p.r !== 0], ["Find two different states that stay dark together.", (s) => s.a !== s.b && !s.p.z && !s.p.r]],
   
    controls: [{ name: "a", label: "First", options: names, value: 0 }, { name: "b", label: "Second", options: names, value: 1 }],
    change(s) { s.p = pair(s.a, s.b); },
    draw(k, s, t) {
      const { a, b, p } = s, C = Math.cos(W * t), same = a === b, y = 235, far = 165, n = 240;
      const side = (th, c) => { const A = S[a][3](Math.cos(th), Math.sin(th)), B = S[b][3](Math.cos(th), Math.sin(th)); return same ? A * A : (A * A + B * B) / 2 + (p.dm ? 0 : A * B * c); };
      let top = 0; for (let i = 0; i <= n; i++) top = Math.max(top, side(i * Math.PI / n, 1), side(i * Math.PI / n, -1));
      const L = Array.from({ length: 2 * n + 1 }, (_, i) => { const u = i * Math.PI / n, th = u > Math.PI ? 2 * Math.PI - u : u, r = far * Math.sqrt(side(th, C) / top); return [225 + (u > Math.PI ? -1 : 1) * r * Math.sin(th), y - r * Math.cos(th)]; });
      const R = Array.from({ length: 2 * n + 1 }, (_, i) => { const u = i * Math.PI / n, r = far * Math.sqrt((1 + p.I * Math.cos(p.dm * u - W * t)) / (1 + Math.abs(p.I))); return [675 + r * Math.cos(u), y - r * Math.sin(u)]; });
      k.line([[225, y - 190], [225, y + 190]], k.line_, 1.5); k.line([[675 - 190, y], [675 + 190, y]], k.line_, 1.5); k.line([[675, y - 190], [675, y + 190]], k.line_, 1.5); k.line([[35, y], [415, y]], k.line_, 1.5);
      for (const q of [L, R]) { k.area(q, k.violet, 0.3); k.line(q, k.violet, 3); }
      const g = 260; if (p.z) k.arrow(225, y, 225, y - g * p.z * C, k.red, 6); else k.dot(225, y, 6);
      const w = Math.sign(p.dm) * W * t; if (p.r) k.arrow(675, y, 675 + g * p.r * Math.cos(w), y - g * p.r * Math.sin(w), k.red, 6); else k.dot(675, y, 6);
      k.text("From the side", 225, 28, { align: "center", c: k.soft }); k.text("From above", 675, 28, { align: "center", c: k.soft });
      k.text(why(a, b, p), 450, 478, { align: "center", bold: true, size: 24 });
      if (p.z || p.r) k.text("swing: " + Math.abs(p.z || p.r).toFixed(3) + " out of 1", 450, 508, { align: "center", c: k.soft });
    } });

  Lab("fig2", { h: 560, label: "Map of all pairs of s, p and d states",
    say: () => "A pair shines only when l differs by one and m by zero or one. Up and down: s with p m 0, 0.58; p m 0 with d m 0, 0.52; p m 1 with d m 1, 0.45. Round: s with p m 1, 0.41; p m 0 with d m 1, 0.32; p m 1 with d m 0, 0.18; p m 1 with d m 2, 0.45. All other pairs are dark.",
   
    draw(k) {
      const x0 = 150, y0 = 60, c = 78;
      names.forEach((n, i) => { k.text(n, x0 - 14, y0 + c * (i + 0.5) + 6, { align: "right", size: 18 }); k.text(n, x0 + c * (i + 0.5), y0 - (i % 2 ? 36 : 12), { align: "center", size: 17 }); });
      for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) {
        const p = pair(a, b), v = Math.abs(p.z || p.r), x = x0 + c * b, y = y0 + c * a;
        k.box(x + 1, y + 1, c - 2, c - 2, k.wash);
        if (v) { k.dot(x + c / 2, y + c / 2, 60 * v, p.z ? k.violet : k.cyan, 0.45); k.text(v.toFixed(2), x + c / 2, y + c / 2 + 6, { align: "center", size: 18, bold: true }); }
      }
      k.dot(665, 110, 14, k.violet, 0.45); k.text("up and down", 690, 117); k.dot(665, 150, 14, k.cyan, 0.45); k.text("round", 690, 157); k.box(651, 176, 28, 28, k.wash); k.text("dark", 690, 197);
    } });
})();
