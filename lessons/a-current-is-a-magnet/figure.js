(function () {
  "use strict";
  const seg = Array.from({ length: 60 }, (_, i) => Math.cos((i + 0.5) / 60 * 2 * Math.PI)), gap = 0.3;
  const heights = (n) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * gap);
  function field(x, z, hs) {                                         // loops of radius 1; field in the plane that cuts them in half
    let bx = 0, bz = 0;
    for (const h of hs) for (const c of seg) { const d = z - h, q = x * x + 1 - 2 * x * c + d * d, w = 1 / (q * Math.sqrt(q)); bx += c * d * w; bz += (1 - x * c) * w; }
    return [bx, bz];
  }
  function trace(x, hs, dir) {
    const out = [[x, 0]]; let z = 0;
    for (let i = 0; i < 900; i++) {
      const step = 0.035, [a, b] = field(x, z, hs), n = Math.hypot(a, b) * dir, [c, d] = field(x + a / n * step / 2, z + b / n * step / 2, hs), m = Math.hypot(c, d) * dir;
      x += c / m * step; z += d / m * step; out.push([x, z]);
      if (Math.abs(x) > 5 || Math.abs(z) > 3.4 || (i > 20 && dir * z < 0 && Math.abs(x) > 1)) break;
    }
    return out;
  }
  /* The magnet the loops make, from its south end to its north; longer with more loops, which make a stronger one. */
  const reach = (n) => 0.42 + 0.17 * n;                              // half the arrow's length, in loop radii
  function magnetArrow(k, a, b) {
    k.arrow(a[0], a[1], b[0], b[1], k.red, 9);
    k.arrow(640, 34, 682, 34, k.red, 7); k.text("the magnet it makes", 694, 41, { size: 18 });
  }
  Lab("fig1", { h: 540, foot: true, animate: true, turn: true, label: "Field lines of a stack of current loops",
    say: (s) => s.n + (s.n === 1 ? " loop. The field lines go up through it and curl back round the outside." : " loops in a stack. The field inside is " + (s.n > 7 ? "nearly straight and even" : "becoming straighter") + ", and outside it looks like the field of a bar magnet."),
    find: [["Make the field inside nearly straight.", (s) => s.n >= 8]],
   
    controls: [{ name: "cut", options: ["In 3D", "Cut in half"], value: 0 }, { name: "n", label: "Loops", min: 1, max: 12, step: 1, value: 1 }],
    change(s) { const hs = heights(s.n); s.lines = [0.12, 0.3, 0.48, 0.66, 0.82].flatMap((x) => [-x, x]).flatMap((x) => [trace(x, hs, 1), trace(x, hs, -1).reverse()]); },
    step(s, dt) { if (!s.held) s.yaw += 0.12 * dt; },
    draw(k, s, t) {
      const foot = () => k.foot(s.n + (s.n === 1 ? " loop" : " loops"), s.n === 1 ? "the lines curl back round the outside" : s.n > 7 ? "inside, the field is nearly straight and even" : "inside, the field is getting straighter");
      k.g.save(); k.g.beginPath(); k.g.rect(0, 0, 900, 529); k.g.clip();
      if (!s.cut) {                                                  // the same lines, turned round the axis
        const cam = k.camera(450, 275, 92, s.yaw, s.pitch, 14), hs = heights(s.n), R = 40;
        const wire = (front) => { for (const h of hs) { let run = []; const end = () => { if (run.length > 1) { k.g.globalAlpha = front ? 1 : 0.45; k.line(run, k.copper, 7); if (front) k.line(run, k.copperLit, 2); k.g.globalAlpha = 1; } run = []; }; for (let i = 0; i <= R; i++) { const f = 2 * Math.PI * i / R, p = cam(Math.cos(f), Math.sin(f), h); (p[2] > 0) === front ? run.push(p) : end(); } end();
          for (let i = 0; i < 6; i++) { const f = i * Math.PI / 3 + 0.9 * t, p = cam(Math.cos(f), Math.sin(f), h); if ((p[2] > 0) === front) k.dot(p[0], p[1], front ? 5 : 3.5, k.red); } } };
        const lines = []; s.lines.forEach((L, i) => { if (i % 4 < 2) return; for (let q = 0; q < 8; q++) { const f = q * Math.PI / 4, c = Math.cos(f), d = Math.sin(f), P = L.filter((_, j) => j % Math.max(1, Math.floor(L.length / 60)) === 0 || j === L.length - 1).map(([x, z]) => cam(x * c, x * d, z)); lines.push([P.reduce((u, p) => u + p[2], 0) / P.length, P, i]); } });
        lines.sort((a, b) => a[0] - b[0]); const show = (part) => part.forEach(([n, P, i]) => { k.g.globalAlpha = Math.max(0.16, Math.min(0.95, 0.5 + 0.28 * n)); k.line(P, k.violet, 2); k.g.globalAlpha = 1; const q = ((0.12 * t + i * 0.137) % 1) * (P.length - 1), j = Math.floor(q); if (n > -0.6 && P[j + 1]) k.dot(P[j][0], P[j][1], 3.2, k.ink, 0.8); });
        const mid = lines.length / 2; show(lines.slice(0, mid)); wire(false); magnetArrow(k, cam(0, 0, -reach(s.n)), cam(0, 0, reach(s.n))); wire(true); show(lines.slice(mid));
        k.text("north", 30, 40, { c: k.soft }); k.text("south", 30, 520, { c: k.soft }); k.text("drag, or use the arrow keys", 880, 520, { c: k.soft, size: 17, align: "right" }); k.g.restore(); foot(); return;
      }
      const X = (x) => 450 + 90 * x, Y = (z) => 270 - 90 * z, hs = heights(s.n);
      s.lines.forEach((L, i) => {
        k.line(L.map(([x, z]) => [X(x), Y(z)]), k.violet, 2);
        const q = i % 2 ? Math.floor(L.length * 0.5) : Math.min(L.length - 2, 46), [a, b] = [L[q], L[q + 1]]; if (a && b) { const u = (b[0] - a[0]) / 0.035, v = (b[1] - a[1]) / 0.035; k.arrow(X(a[0]) - 8 * u, Y(a[1]) + 8 * v, X(a[0]) + 8 * u, Y(a[1]) - 8 * v, k.violet, 4); }
      });
      if (s.n > 1) k.box(X(-1), Y(hs[s.n - 1]), 180, 90 * (hs[s.n - 1] - hs[0]), k.soft, 0.18);
      for (const h of hs) {
        for (const x of [-1, 1]) { k.dot(X(x), Y(h), 12, k.copper); k.ring(X(x), Y(h), 12, k.copperEdge, 2); }
        k.dot(X(-1), Y(h), 4, k.ink); k.line([[X(1) - 6, Y(h) - 6], [X(1) + 6, Y(h) + 6]], k.ink, 3); k.line([[X(1) - 6, Y(h) + 6], [X(1) + 6, Y(h) - 6]], k.ink, 3);
      }
      magnetArrow(k, [X(0), Y(-reach(s.n))], [X(0), Y(reach(s.n))]);
      k.text("north", 30, 40, { c: k.soft }); k.text("south", 30, 520, { c: k.soft }); k.g.restore(); foot();
    } });

  Lab("fig2", { h: 466, label: "Field on the axis against distance",
    say: (s) => "At " + s.z.toFixed(1) + " radii the field is " + (100 * (1 + s.z * s.z) ** -1.5).toFixed(1) + " percent of the field at the centre.",
    find: [["Find where the field is one eighth of the field at the centre.", (s) => s.z > 1.65 && s.z < 1.85], ["Find where the far rule is less than 5% off.", (s) => s.z ** -3 * (1 + s.z * s.z) ** 1.5 < 1.05]],
   
    controls: [{ name: "z", label: "Distance", min: 0.5, max: 8, step: 0.1, value: 2, show: (v) => v.toFixed(1) + " radii" }],
    draw(k, s) {
      const p = k.plot({ x: 70, y: 50, w: 790, h: 300, xr: [0, 8], yr: [0, 1.05], xl: "distance from the loop (in radii)", yl: "field on the axis (1 at the centre)", xt: [0, 2, 4, 6, 8], yt: [0, 0.5, 1] });
      const exact = (z) => (1 + z * z) ** -1.5, far = (z) => z ** -3;
      p.curve(far, k.red, 2, [8, 6]); p.curve(exact); k.dot(p.X(s.z), p.Y(exact(s.z)), 8, k.violet);
      k.line([[440, 90], [490, 90]], k.violet, 3); k.text("the loop", 502, 97); k.line([[440, 124], [490, 124]], k.red, 2, [8, 6]); k.text("far-away rule, 1 over the cube", 502, 131);
      k.box(0, 418, 900, 48, k.wash); k.text("here the field is " + (100 * exact(s.z)).toFixed(exact(s.z) < 0.01 ? 2 : 1) + "% of the centre", 24, 449, { bold: true }); k.text("the rule is " + (100 * (far(s.z) / exact(s.z) - 1)).toFixed(0) + "% too high", 876, 449, { align: "right" });
    } });
})();
