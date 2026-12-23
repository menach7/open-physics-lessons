/* The home page: a hydrogen atom that flows from one shape to the next. */
(function () {
  "use strict";
  const list = [[2, 1, 0], [3, 2, 0], [4, 3, 2], [2, 1, 1], [3, 2, 1], [4, 2, 0], [1, 0, 0]], N = 13000, shapes = list.map(([n, l, m]) => Lab.atom.scatter(n, l, m, N)), sky = Lab.atom.sky(560), rest = 5, move = 2.2;
  const flow = (p) => p * p * (3 - 2 * p), name = ([n, l, m]) => n + "spdf"[l] + (l ? ", m = " + m : "");
  Lab("hero", { h: 226, animate: true, turn: true, label: "The electron cloud of a hydrogen atom, turning slowly and changing from one shape to the next",
    step(s, dt) { if (!s.held) s.yaw += 0.2 * dt; },
    draw(k, s, t) {
      const u = t % (rest + move), i = Math.floor(t / (rest + move)) % list.length, j = (i + 1) % list.length, p = Math.max(0, (u - rest) / move), A = shapes[i], B = shapes[j];
      const pts = !p ? A : A.map((a, q) => { const b = B[q], e = flow(Math.max(0, Math.min(1, 1.5 * p - 0.5 * q / N))); return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, e < 0.5 ? a[3] : b[3]]; });
      k.g.drawImage(sky(pts, k.camera(280, 280, 330, s.yaw, s.pitch), t), 572, -32, 290, 290);
      k.text("hydrogen, " + name(list[p > 0.5 ? j : i]), 886, 214, { align: "right", c: k.soft, size: Math.max(10, 13 / k.px) });
    } });
})();
