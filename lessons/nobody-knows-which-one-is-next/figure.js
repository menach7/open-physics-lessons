(function () {
  "use strict";
  const red = (k) => (parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230");
  const spaced = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  /* the moments, in half-lives, at which each of n atoms changes: each drawn by chance, on its own */
  function throwOf(n, seed) {
    let v = (seed * 7919 + n) % 2147483646 + 1;
    const rnd = () => (v = (v * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 20; i++) rnd();
    return Array.from({ length: n }, () => -Math.log2(rnd()));
  }
  /* name, half-life, unit */
  const KINDS = [["iodine-131", 8.02, "days"], ["radon-222", 3.82, "days"], ["carbon-14", 5700, "years"]];
  const when = (s, x) => { const [, T, unit] = KINDS[s.kind], v = x * T; return (unit === "years" ? spaced(Math.round(v / 10) * 10) : v.toFixed(1)) + " " + unit; };

  /* ---- fig1: a box of 400 atoms ---- */
  const N = 400;
  const run = (s) => { if (!s.ends || s.made !== s.go) { s.ends = throwOf(N, 3 + s.go); s.sorted = s.ends.slice().sort((a, b) => a - b); s.made = s.go; } return s; };
  const left = (s, x = +s.t) => { run(s); let lo = 0, hi = N; while (lo < hi) { const m = (lo + hi) >> 1; if (s.sorted[m] <= x) lo = m + 1; else hi = m; } return N - lo; };
  Lab("fig1", { h: 420, foot: true, label: "A box of four hundred atoms that change one by one, a counter that counts the changes, a clock, and a graph of how many are left",
    say: (s) => "After " + when(s, +s.t) + ", " + left(s) + " of 400 " + KINDS[s.kind][0] + " atoms are left.",
    find: [["Find the moment when half are left.", (s) => +s.t > 0 && Math.abs(left(s) - 200) <= 10],
      ["Now find when a quarter are left.", (s) => Math.abs(left(s) - 100) <= 8]],
    controls: [{ name: "kind", label: "Atoms", options: ["iodine-131", "radon-222", "carbon-14"], value: 0 },
      { name: "t", label: "Time", min: 0, max: 5, step: 0.05, value: 0, show: (v) => (+v).toFixed(2) + " half-lives" },
      { label: "new throw", press: (s) => { s.go = (s.go || 0) + 1; } }],
    change: (s) => { s.go = s.go || 0; },
    draw(k, s) {
      run(s);
      const x = +s.t, n = left(s), unit = 18;
      k.text("400 atoms", 16, 28, { bold: true });
      k.box(14, 40, 382, 372, k.wash); k.line([[14, 40], [396, 40], [396, 412], [14, 412], [14, 40]], k.soft, 2);
      for (let i = 0; i < N; i++) {
        const cx = 34 + (i % 20) * unit, cy = 55 + Math.floor(i / 20) * unit, e = s.ends[i];
        if (e > x) k.dot(cx, cy, 7, red(k));
        else { k.ring(cx, cy, 6, k.soft, 1.3); if (x - e < 0.05) k.ring(cx, cy, 9.5, k.gold, 2.5); }
      }
      /* the counter and the clock */
      k.box(398, 92, 46, 16, k.soft, 0.6); k.line([[398, 92], [444, 92], [444, 108], [398, 108], [398, 92]], k.ink, 1.5); k.line([[444, 100], [460, 100]], k.ink, 2);      // the counter's tube
      k.box(460, 58, 206, 90, k.paper); k.line([[460, 58], [666, 58], [666, 148], [460, 148], [460, 58]], k.ink, 2);
      k.text("counter: clicks", 563, 82, { c: k.soft, size: 17, align: "center" });
      k.text(String(N - n), 563, 130, { size: 40, bold: true, align: "center" });
      const C = [780, 100], hand = (x / 6) * 2 * Math.PI;
      k.ring(C[0], C[1], 46, k.ink, 2);
      k.line([C, [C[0] + 36 * Math.sin(hand), C[1] - 36 * Math.cos(hand)]], k.ink, 3); k.dot(C[0], C[1], 4, k.ink);
      k.text("clock", 780, 172, { c: k.soft, size: 17, align: "center" });
      /* how many are left, as time goes on */
      const P = k.plot({ x: 492, y: 222, w: 380, h: 128, xr: [0, 5], yr: [0, 400], xl: "half-lives gone", yl: "atoms left", xt: [0, 1, 2, 3, 4, 5], yt: [100, 200, 400] });
      P.curve((v) => 400 * 2 ** -v, k.line_, 6);
      const steps = []; for (let i = 0; i <= 100; i++) { const v = x * i / 100; steps.push([P.X(v), P.Y(left(s, v))]); }
      if (x > 0) k.line(steps, red(k), 2.5);
      k.dot(P.X(x), P.Y(n), 6, red(k));
      k.foot("left: " + n + " of 400", "time: " + when(s, x), "changed: " + (N - n));
    } });

  /* ---- fig2: few and many ---- */
  const SIZES = [20, 400, 8000], made = {};
  const sorted = (i, go) => made[i + ":" + go] || (made[i + ":" + go] = throwOf(SIZES[i], 11 + go).sort((a, b) => a - b));
  const stray = (s) => {      // the furthest this run goes from the curve, over five half-lives, as a share of the start
    const q = sorted(s.n, s.go || 0), n = q.length; let worst = 0;
    for (let i = 0; i < n && q[i] <= 5; i++) { const c = 2 ** -q[i]; worst = Math.max(worst, Math.abs(1 - i / n - c), Math.abs(1 - (i + 1) / n - c)); }
    return worst;
  };
  const percent = (v) => (v < 0.095 ? (100 * v).toFixed(1) : Math.round(100 * v)) + "%";
  Lab("fig2", { h: 380, foot: true, label: "A graph of the share of atoms left against time: the smooth law, and a run by chance with few or many atoms, which is ragged or smooth",
    say: (s) => "With " + spaced(SIZES[s.n]) + " atoms this run strays " + percent(stray(s)) + " from the smooth curve at the most.",
    find: [["Find a run that stays within 2% of the curve.", (s) => stray(s) < 0.02]],
    controls: [{ name: "n", label: "Atoms", options: ["20", "400", "8 000"], value: 0 }, { label: "new run", press: (s) => { s.go = (s.go || 0) + 1; } }],
    change: (s) => { s.go = s.go || 0; },
    draw(k, s) {
      const q = sorted(s.n, s.go || 0), n = q.length;
      const P = k.plot({ x: 80, y: 56, w: 780, h: 260, xr: [0, 5], yr: [0, 1], xl: "half-lives gone", yl: "share of the atoms left", xt: [0, 1, 2, 3, 4, 5], yt: [0.25, 0.5, 1] });
      P.curve((v) => 2 ** -v + 0.02, k.soft, 1.5, [5, 5]); P.curve((v) => 2 ** -v - 0.02, k.soft, 1.5, [5, 5]);
      P.curve((v) => 2 ** -v, k.line_, 8);
      const path = [[P.X(0), P.Y(1)]]; let share = 1;
      for (let i = 0; i < n && q[i] <= 5; i++) { path.push([P.X(q[i]), P.Y(share)]); share = 1 - (i + 1) / n; path.push([P.X(q[i]), P.Y(share)]); }
      path.push([P.X(5), P.Y(share)]);
      k.line(path, red(k), 2.5);
      k.text("dashed: 2% to each side of the law", 860, 80, { c: k.soft, size: 17, align: "right" });
      k.foot("strays " + percent(stray(s)) + " at the most", spaced(n) + " atoms", "about 1/√n: " + percent(1 / Math.sqrt(n)));
    } });
})();
