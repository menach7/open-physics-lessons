(function () {
  "use strict";
  const h = Math.SQRT1_2, AX = { Flip: [1, 0, 0], Z: [0, 0, 1], H: [h, 0, h] };
  const spin = (v, a, f) => { const c = Math.cos(f), d = Math.sin(f), p = (1 - c) * (a[0] * v[0] + a[1] * v[1] + a[2] * v[2]); return [c * v[0] + d * (a[1] * v[2] - a[2] * v[1]) + p * a[0], c * v[1] + d * (a[2] * v[0] - a[0] * v[2]) + p * a[1], c * v[2] + d * (a[0] * v[1] - a[1] * v[0]) + p * a[2]]; };
  const end = (s) => { if (s.turn) { s.v = spin(s.turn.from, s.turn.a, Math.PI); s.turn = null; } }, fin = (s) => (s.turn ? spin(s.turn.from, s.turn.a, Math.PI) : s.v);
  const gate = (n) => ({ label: n, press: (s) => { end(s); s.log.push(n); const q = s.turn = { a: AX[n], f: 0, from: s.v }; s.told = ""; setTimeout(() => { if (s.turn === q && !q.f) { end(s); Labs.find((l) => l.s === s).draw(); } }, 250); } });      // paused, or little motion wanted: jump to the end
  const chance = (s) => (1 + fin(s)[2]) / 2;
  Lab("fig1", { h: 520, animate: true, turn: true, label: "A quantum bit drawn as an arrow in a ball",
    say: (s) => (s.log.length ? "Done so far: " + s.log.slice(-8).join(", ") + ". " : "The bit starts at 0. ") + s.told + "Chance to read 0: " + Math.round(100 * chance(s)) + " percent, 1: " + Math.round(100 * (1 - chance(s))) + " percent.",
    find: [["Make a bit that reads 0 or 1 with equal chance.", (s) => Math.abs(chance(s) - 0.5) < 0.01], ["Get from 0 to a sure 1 without Flip and without Read.", (s) => chance(s) < 0.001 && !s.log.includes("Flip") && !s.log.includes("Read")], ["Read twice in a row. Do the answers agree?", (s) => s.log.slice(-2).join() === "Read,Read"]],
    controls: [gate("H"), gate("Z"), gate("Flip"), { label: "Read", press: (s) => { end(s); const one = Math.random() > chance(s); s.v = [0, 0, one ? -1 : 1]; s.log.push("Read"); s.told = "You read " + (one ? 1 : 0) + ". "; } }],
    init(s) { s.v = [0, 0, 1]; s.turn = null; s.log = []; s.told = ""; },
    step(s, dt) { if (s.turn) { s.turn.f += 3.4 * dt; if (s.turn.f >= Math.PI) end(s); else s.v = spin(s.turn.from, s.turn.a, s.turn.f); } },
    draw(k, s) {
      const cx = 270, cy = 250, R = 172, at = k.camera(cx, cy, R, s.yaw, s.pitch, 40), P = (x, y, z) => at(x, y, z).slice(0, 2), round = (f, n = 72) => Array.from({ length: n + 1 }, (_, i) => P(...f(2 * Math.PI * i / n)));
      k.ring(cx, cy, R, k.soft, 2); k.line(round((a) => [Math.cos(a), Math.sin(a), 0]), k.line_, 2); k.line(round((a) => [Math.cos(a), 0, Math.sin(a)]), k.line_, 1.5); k.line([P(0, 0, -1), P(0, 0, 1)], k.line_, 1.5); k.line([P(-1, 0, 0), P(1, 0, 0)], k.line_, 1.5);
      const u = P(0, 0, 1.16), d = P(0, 0, -1.2); k.text("0", u[0], u[1] + 6, { align: "center", bold: true, size: 24 }); k.text("1", d[0], d[1] + 8, { align: "center", bold: true, size: 24 });
      const a = s.turn ? s.turn.a : [0, 0, 0], q = P(a[0] * 1.25, a[1] * 1.25, a[2] * 1.25), w = P(-a[0] * 1.25, -a[1] * 1.25, -a[2] * 1.25); k.line([w, q], k.gold, 3, [8, 6]);
      const t = P(...s.v), foot = P(s.v[0], s.v[1], 0); k.line([[cx, cy], foot, t], k.soft, 1.5, [4, 5]); k.arrow(cx, cy, t[0], t[1], k.violet, 6);
      const p0 = (1 + s.v[2]) / 2; [["read 0", p0, k.violet], ["read 1", 1 - p0, k.cyan]].forEach(([n, p, c], i) => { const y = 120 + 74 * i; k.text(n, 560, y); k.text(Math.round(100 * p) + "%", 860, y, { align: "right", bold: true }); k.box(560, y + 12, 300, 16, k.wash); k.box(560, y + 12, 300 * p, 16, c); });
      k.text("done so far", 560, 296, { c: k.soft, size: 18 }); k.text(s.log.length ? (s.log.length > 7 ? "… " : "") + s.log.slice(-7).join("  ") : "nothing", 560, 326); k.text(s.told ? s.told.replace(". ", "") : "not read yet", 560, 384, { bold: !!s.told, size: 26, c: s.told ? k.gold : k.soft });
    } });

  const P = (n, j) => Math.sin((2 * j + 1) * Math.asin(2 ** (-n / 2))) ** 2, best = (n) => { let b = 0; for (let j = 1; j < 13; j++) if (P(n, j) > P(n, b)) b = j; else break; return b; };
  Lab("fig2", { h: 470, label: "A quantum search among boxes",
    say: (s) => { const N = 2 ** s.n; return s.n + " quantum bits, " + N + " boxes, " + s.j + (s.j === 1 ? " step" : " steps") + ". The chance to read the prize is " + Math.round(100 * P(s.n, s.j)) + " percent. You read " + s.n + " plain bits: the number of one box."; },
    find: [["With 3 bits, get above 90%.", (s) => s.n === 3 && P(3, s.j) > 0.9], ["Go too far and watch the chance fall.", (s) => s.j > best(s.n)], ["Find 1 box among 64, almost surely.", (s) => s.n === 6 && P(6, s.j) > 0.99]],
    controls: [{ name: "n", label: "Quantum bits", min: 2, max: 6, step: 1, value: 3 }, { name: "j", label: "Steps", min: 0, max: 12, step: 1, value: 0 }],
    draw(k, s) {
      const N = 2 ** s.n, b = Math.asin(1 / Math.sqrt(N)), hit = Math.sin((2 * s.j + 1) * b), rest = Math.cos((2 * s.j + 1) * b) / Math.sqrt(N - 1), at = Math.floor(N * 0.66), y = 220, Z = 150, w = 820 / N, mean = (hit + (N - 1) * rest) / N;
      for (let i = 0; i < N; i++) { const v = i === at ? hit : rest, q = Z * v; k.box(40 + i * w + w * 0.12, y - Math.max(0, q), w * 0.76, Math.max(1.5, Math.abs(q)), i === at ? k.gold : k.violet); if (N <= 16) k.text(i.toString(2).padStart(s.n, "0"), 40 + (i + 0.5) * w, 400, { align: "center", size: N > 8 ? 16 : 18, c: i === at ? k.ink : k.soft }); }
      k.line([[40, y], [860, y]], k.soft, 2); k.line([[40, y - Z * mean], [860, y - Z * mean]], k.red, 2, [8, 6]); k.text("the wave at each box", 40, 40, { size: 18, c: k.soft }); k.text("dashed: the mean", 860, 40, { size: 18, c: k.soft, align: "right" });
      k.box(0, 422, 900, 48, k.wash); k.text("chance to read the prize: " + Math.round(100 * P(s.n, s.j)) + "%", 24, 453, { bold: true }); k.text(N + " boxes, " + s.j + (s.j === 1 ? " step" : " steps"), 876, 453, { align: "right" });
    } });
})();
