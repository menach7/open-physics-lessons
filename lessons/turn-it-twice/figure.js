(function () {
  "use strict";
  const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), on = (A, v) => A.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const Rz = (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]], Rx = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
  const apart = (a) => { const A = mul(Rx(a), Rz(a)), B = mul(Rz(a), Rx(a)); let tr = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) tr += A[i][j] * B[i][j]; return Math.acos(Math.min(1, Math.max(-1, (tr - 1) / 2))); };
  const D = [1.25, 0.8, 0.45], ca = Math.cos(0.5), sa = Math.sin(0.5), ce = Math.cos(0.4), se = Math.sin(0.4);      // half sizes of the box; the camera
  const cam = ([x, y, z]) => [x * ca + y * sa, -x * sa + y * ca, z], flat = (v, cx, cy, R) => { const [x, d, z] = cam(v); return [cx + R * x, cy - R * (z * ce + d * se)]; };
  const faces = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
  function box(k, M, cx, cy, R) {
    for (const [ax, sg] of faces) {
      const n = on(M, [0, 1, 2].map((i) => (i === ax ? sg : 0))), [, d, z] = cam(n); if (-d * ce + z * se <= 0) continue;
      const [u, v] = [(ax + 1) % 3, (ax + 2) % 3], at = (p, q) => { const c = [0, 0, 0]; c[ax] = sg * D[ax]; c[u] = p * D[u]; c[v] = q * D[v]; return flat(on(M, c), cx, cy, R); };
      const pts = [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)];
      k.area(pts, [k.red, k.cyan, k.violet][ax], sg > 0 ? 0.95 : 0.5); k.line([...pts, pts[0], pts[1]], k.paper, 3);
      if (sg > 0) { const c = at(0, 0); k.dot(c[0], c[1], 7, k.paper); }
    }
  }
  Lab("fig1", { h: 470, animate: true, label: "The same two turns in opposite order",
    say: (s) => "Two boxes each make two turns of " + s.a + " degrees, in opposite order. They end up " + (apart(s.a * Math.PI / 180) * 180 / Math.PI).toFixed(1) + " degrees apart.",
    find: [["Make the two results less than 2° apart.", (s) => apart(s.a * Math.PI / 180) * 180 / Math.PI < 2]],
   
    controls: [{ name: "a", label: "Each turn", min: 5, max: 90, step: 5, value: 90, show: (v) => v + "°" }],
    change(s) { s.t0 = null; },
    draw(k, s, t) {
      if (s.t0 == null) s.t0 = t;
      const u = (t - s.t0) % 6.5, ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, p = ease((u - 0.5) / 1.4), q = ease((u - 2.4) / 1.4), a = s.a * Math.PI / 180;
      const stage = u < 0.5 ? "start" : u < 2.2 ? 1 : u < 4 ? 2 : "result";
      [["up", "right", mul(Rx(q * a), Rz(p * a))], ["right", "up", mul(Rz(q * a), Rx(p * a))]].forEach(([one, two, M], i) => {
        const cx = 235 + 430 * i, cy = 235;
        const axis = stage === 1 ? one : stage === 2 ? two : null, line = (n) => { const v = n === "up" ? [0, 0, 1.75] : [1.95, 0, 0]; k.line([flat(v.map((x) => -x), cx, cy, 100), flat(v, cx, cy, 100)], axis === n ? k.ink : k.line_, axis === n ? 4 : 2); };
        line("up"); line("right"); box(k, M, cx, cy, 100);
        k.text("First " + one + ", then " + two, cx, 30, { align: "center", bold: true });
        k.text(stage === "start" ? "" : stage === "result" ? "result" : "turning about the " + axis + " axis", cx, 420, { align: "center", c: k.soft });
      });
      k.text("The two results are " + (apart(a) * 180 / Math.PI).toFixed(1) + "° apart", 450, 460, { align: "center", bold: true });
    } });

  Lab("fig2", { h: 400, label: "Mismatch against the size of the turns",
    say: (s) => "Turns of " + s.a + " degrees leave a mismatch of " + (apart(s.a * Math.PI / 180) * 180 / Math.PI).toFixed(1) + " degrees. Angle times angle gives " + ((s.a * Math.PI / 180) ** 2 * 180 / Math.PI).toFixed(1) + ".",
    find: [["Find the turn that gives a mismatch of 60°.", (s) => Math.abs(apart(s.a * Math.PI / 180) * 180 / Math.PI - 60) < 1.2]],
   
    controls: [{ name: "a", label: "Each turn", min: 0, max: 90, step: 1, value: 30, show: (v) => v + "°" }],
    draw(k, s) {
      const r = Math.PI / 180, p = k.plot({ x: 70, y: 50, w: 560, h: 270, xr: [0, 90], yr: [0, 150], xl: "each turn (degrees)", yl: "mismatch (degrees)", xt: [0, 30, 60, 90], yt: [0, 50, 100, 150] }), f = (a) => apart(a * r) / r, g = (a) => (a * r) ** 2 / r;
      p.curve(g, k.red, 2, [8, 6]); p.curve(f); k.dot(p.X(s.a), p.Y(f(s.a)), 8, k.violet);
      k.line([[648, 100], [688, 100]], k.violet, 3); k.text("mismatch: " + f(s.a).toFixed(1) + "°", 698, 107); k.line([[648, 140], [688, 140]], k.red, 2, [8, 6]); k.text("angle²: " + g(s.a).toFixed(1) + "°", 698, 147);
    } });
})();
