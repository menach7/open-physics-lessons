(function () {
  "use strict";
  const DEG = Math.PI / 180, KE2 = 1.44;      // ke², in MeV times femtometres
  const headOn = (E) => 2 * 79 * KE2 / E;      // closest distance, fm, of an alpha particle shot straight at a gold nucleus
  const turnOf = (b, E) => 2 * Math.atan2(headOn(E) / 2, b) / DEG;
  const nearest = (b, E) => { const a = headOn(E) / 2; return a + Math.hypot(a, b); };
  const spaced = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  /* The path, to scale, the nucleus at (0, 0), x to the right and y up, in fm. The particle comes from the left, aimed b above
     the middle. It is the hyperbola of a push that falls as 1/r², with its true timing: t is the path length it would have
     covered at its speed far away. */
  function path(b, E, R) {
    const a = headOn(E) / 2, e = Math.hypot(1, b / a), turn = Math.atan2(b, -a), c = Math.cos(-turn), s = Math.sin(-turn);
    const at = (u) => { const X = a * (Math.cosh(u) + e), Y = b * Math.sinh(u); return [X * c - Y * s, X * s + Y * c]; };
    const flip = at(-12)[1] < 0 ? -1 : 1;
    const xy = (u) => { const [X, Y] = at(u); return [X, flip * Y]; };
    const far = (u) => Math.hypot(...xy(u)) > R;
    let u0 = 0; while (!far(u0)) u0 -= 0.01;
    let u1 = 0; while (!far(u1)) u1 += 0.01;
    const time = (u) => a * (e * Math.sinh(u) + u);
    const pts = []; for (let i = 0; i <= 400; i++) { const u = u0 + (u1 - u0) * i / 400; pts.push({ t: time(u), p: xy(u) }); }
    return { pts, close: xy(0), t0: time(u0), t1: time(u1), t: time(0) };
  }
  const where = (P, t) => {
    const q = P.pts; let i = 1; while (i < q.length - 1 && q[i].t < t) i++;
    const f = Math.max(0, Math.min(1, (t - q[i - 1].t) / (q[i].t - q[i - 1].t)));
    return [q[i - 1].p[0] + f * (q[i].p[0] - q[i - 1].p[0]), q[i - 1].p[1] + f * (q[i].p[1] - q[i - 1].p[1])];
  };

  /* ---- fig1: one particle and one nucleus ---- */
  Lab("fig1", { h: 430, foot: true, animate: true,
    label: "On the left, alpha particles from a source hit a thin gold leaf inside a ring of screen. On the right, one of them passing one gold nucleus, much enlarged",
    say: (s) => "An alpha particle of " + s.E + " MeV, aimed " + s.b + " femtometres off the middle of a gold nucleus is turned by " + Math.round(turnOf(+s.b, +s.E)) + " degrees. It comes no closer than " + Math.round(nearest(+s.b, +s.E)) + " femtometres.",
    find: [["Send one straight back.", (s) => +s.b === 0],
      ["Find the aim that turns it by 90°.", (s) => Math.abs(turnOf(+s.b, +s.E) - 90) < 1.5]],
    controls: [{ name: "b", label: "Aim, off centre", min: 0, max: 180, step: 1, value: 60, show: (v) => v + " fm" },
      { name: "E", label: "Energy", min: 3, max: 8, step: 0.5, value: 5, show: (v) => v + " MeV" }],
    draw(k, s, t) {
      const b = +s.b, E = +s.E, th = turnOf(b, E), R = 210, O = [640, 215], m = 0.9, Rf = R / m;      // m: units of the drawing to one fm
      const P = path(b, E, Rf), speed = 150 * Math.sqrt(E / 5), span = P.t1 - P.t0, wait = 90, now = P.t0 + (t * speed) % (span + wait), flying = now <= P.t1;
      const px = ([x, y]) => [O[0] + m * x, O[1] - m * y];

      /* the set-up, seen from above */
      const F = [190, 215], rs = 112, on = (deg) => [F[0] + rs * Math.cos(deg * DEG), F[1] - rs * Math.sin(deg * DEG)];
      k.text("the set-up", 16, 28, { bold: true });
      k.line(Array.from({ length: 61 }, (_, i) => on(-156 + 312 * i / 60)), k.soft, 7);
      k.text("screen", on(-50)[0] + 8, on(-50)[1] + 18, { c: k.soft, size: 17 });
      k.box(14, F[1] - 24, 56, 48, k.soft, 0.55); k.line([[14, F[1] - 24], [70, F[1] - 24], [70, F[1] - 5], [52, F[1] - 5], [52, F[1] + 5], [70, F[1] + 5], [70, F[1] + 24], [14, F[1] + 24], [14, F[1] - 24]], k.ink, 2);
      k.text("source", 42, F[1] + 48, { c: k.soft, size: 17, align: "center" });
      k.line([[52, F[1]], F], k.gold, 2, [6, 5]);
      k.line([[F[0], F[1] - 60], [F[0], F[1] + 60]], k.gold, 6);
      k.text("gold leaf", F[0] - 8, F[1] + 88, { c: k.soft, size: 17, align: "center" });
      const land = on(th);
      k.line([F, land], k.gold, 2);
      k.ring(land[0], land[1], 12, k.gold, 3);
      /* the same particle, seen small: in step with the one in the enlarged view */
      if (flying) {
        const u = now < P.t ? (now - P.t0) / (P.t - P.t0) : (now - P.t) / (P.t1 - P.t);
        const q = now < P.t ? [52 + (F[0] - 52) * u, F[1]] : [F[0] + (land[0] - F[0]) * u, F[1] + (land[1] - F[1]) * u];
        k.dot(q[0], q[1], 6, k.gold);
      } else k.dot(land[0], land[1], 7, k.gold);

      /* the circle on the leaf and what is in it */
      k.ring(F[0], F[1], 9, k.ink, 1.5);
      k.line([[F[0] + 3, F[1] - 9], [O[0] - 66, O[1] - 199]], k.line_, 1.5); k.line([[F[0] + 3, F[1] + 9], [O[0] - 66, O[1] + 199]], k.line_, 1.5);
      k.ring(O[0], O[1], R, k.ink, 2);
      k.text("the circle: enlarged more", 16, 398, { c: k.soft, size: 16 }); k.text("than 100 000 million times", 16, 420, { c: k.soft, size: 16 });
      const inside = (p) => Math.hypot(p[0], p[1]) <= Rf;
      /* where it would go with no nucleus, and how far off the middle that is */
      const half = Math.sqrt(Rf * Rf - b * b);
      if (b > 3) k.line([px([-half, b]), px([half, b])], k.soft, 1.5, [7, 6]);
      k.line([px([-Rf, 0]), px([-14, 0])], k.line_, 1.5, [3, 5]);
      if (b >= 12) { k.arrow(O[0] - 105, O[1], O[0] - 105, O[1] - m * b, k.soft, 2); k.arrow(O[0] - 105, O[1] - m * b, O[0] - 105, O[1], k.soft, 2); }
      k.text("aim: " + b + " fm", O[0] - 105, O[1] + 24, { c: k.soft, size: 17, align: "center" });
      /* the path, the closest point, the particle */
      k.line(P.pts.filter((q) => inside(q.p)).map((q) => px(q.p)), k.gold, 3);
      k.line([O, px(P.close)], k.violet, 2.5);
      const c = px(P.close); k.dot(c[0], c[1], 4.5, k.violet);
      if (flying) { const q = where(P, now); if (inside(q)) { const [x, y] = px(q); k.dot(x, y, 9, k.gold); k.ring(x, y, 9, k.ink, 1); } }
      Lab.parts.nucleus(k, O[0], O[1], 79, 118, 1.1);
      /* the same nucleus again, larger, where no path goes */
      const Z = [O[0], O[1] + 90];
      k.ring(O[0], O[1], 10, k.ink, 1.2);
      k.line([[O[0] - 8, O[1] + 6], [Z[0] - 50, Z[1] - 16]], k.line_, 1.5); k.line([[O[0] + 8, O[1] + 6], [Z[0] + 50, Z[1] - 16]], k.line_, 1.5);
      k.ring(Z[0], Z[1], 52, k.ink, 1.5);
      Lab.parts.nucleus(k, Z[0], Z[1], 79, 118, 4.9);
      k.text("its nucleus, larger still:", Z[0], Z[1] + 68, { c: k.soft, size: 15, align: "center" });
      k.text("79 protons, 118 neutrons", Z[0], Z[1] + 84, { c: k.soft, size: 15, align: "center" });
      k.dot(758, 414, 7, k.gold); k.text("alpha particle", 772, 420, { c: k.soft, size: 16 });

      k.foot("turned by " + Math.round(th) + "°", ["closest it comes: " + Math.round(nearest(b, E)) + " fm", k.violet], "the nucleus reaches about 7 fm");
    } });

  /* ---- fig2: where many particles land ---- */
  /* A leaf 0.4 µm thick: the share turned by more than th is (atoms under each square metre) x the area of the target disc,
     of radius (D/2) cot(th/2). D/2 = 22.75 fm for 5 MeV. */
  const NT = 5.9e28 * 4e-7, a = 22.75e-15, over = (th) => NT * Math.PI * (a / Math.tan(th * DEG / 2)) ** 2;
  const EDGES = Array.from({ length: 19 }, (_, i) => i * 10), STEPS = Array.from({ length: 17 }, (_, i) => 2 + i / 4), MANY = STEPS.map((x) => Math.round(10 ** x));
  let counted = null;
  function count() {      // one run of particles by chance; the tallies at each step of the slider are kept, so more only adds
    let seed = 321;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, tally = new Array(18).fill(0), far = over(10);
    counted = []; let n = 0;
    for (const N of MANY) {
      for (; n < N; n++) {
        const u = rnd();
        if (u >= far) { tally[0]++; continue; }      // nearly all: only small pushes, under 10°
        const th = 2 * Math.atan(Math.sqrt(NT * Math.PI * a * a / u)) / DEG;
        tally[Math.min(17, Math.floor(th / 10))]++;
      }
      counted.push(tally.slice());
    }
  }
  const back = (s) => { if (!counted) count(); return counted[Math.round((+s.n - 2) * 4)].slice(9).reduce((x, y) => x + y, 0); };
  const expected = (N) => N * over(90);
  Lab("fig2", { h: 400, foot: true, label: "A graph of how many particles are turned by each angle, for a small hard nucleus and for a charge spread through the whole atom",
    say: (s) => spaced(MANY[Math.round((+s.n - 2) * 4)]) + " particles sent. " + back(s) + " came back past 90 degrees. With the charge spread through the atom none would.",
    find: [["Send enough to see one come back past 90°.", (s) => back(s) >= 1]],
    controls: [{ name: "n", label: "Particles sent", min: 2, max: 6, step: 0.25, value: 3, show: (v) => spaced(MANY[Math.round((+v - 2) * 4)]) }],
    draw(k, s) {
      if (!counted) count();
      const i = Math.round((+s.n - 2) * 4), N = MANY[i], bins = counted[i];
      const P = k.plot({ x: 90, y: 60, w: 772, h: 276, xr: [0, 180], yr: [-0.3, 6.3], xl: "turned by (degrees)", yl: "particles in each 10° (each line up: ten times more)", xt: [0, 30, 60, 90, 120, 150, 180] });
      for (let p = 0; p <= 6; p++) { if (p) k.line([[90, P.Y(p)], [862, P.Y(p)]], k.line_, 1); k.text(spaced(10 ** p), 80, P.Y(p) + 6, { c: k.soft, size: 15, align: "right" }); }
      const base = P.Y(-0.3), red = parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230";
      bins.forEach((n, j) => { if (n) k.box(P.X(EDGES[j]) + 3, P.Y(Math.log10(n)) - (n === 1 ? 3 : 0), P.X(10) - P.X(0) - 6, base - P.Y(Math.log10(n)) + (n === 1 ? 3 : 0), red, 0.85); });
      /* what the law of the hard speck expects, above 10 degrees */
      const law = []; for (let j = 1; j < 18; j++) { const e = N * (over(EDGES[j]) - over(EDGES[j + 1])); if (e >= 0.5) law.push([P.X(EDGES[j] + 5), P.Y(Math.log10(e))]); }
      if (law.length > 1) k.line(law, k.violet, 2.5);
      /* a charge spread through the atom: all of them in the first step */
      const top = P.Y(Math.log10(N)) - 5, x0 = P.X(0) + 1, x1 = P.X(10) - 1;
      k.line([[x0, base], [x0, top], [x1, top], [x1, base]], k.ink, 2, [5, 4]);
      k.line([[P.X(90), 60], [P.X(90), 336]], k.soft, 1.5, [4, 5]);
      /* what is what */
      k.box(522, 72, 20, 14, red, 0.85); k.text("small hard nucleus: counted", 552, 85, { size: 16 });
      k.line([[522, 105], [542, 105]], k.violet, 2.5); k.text("what its law expects", 552, 111, { size: 16 });
      k.line([[522, 140], [522, 124], [542, 124], [542, 140]], k.ink, 2, [5, 4]); k.text("spread charge: all under 10°", 552, 137, { size: 16 });
      const e = expected(N);
      k.foot("back past 90°: " + back(s), "sent: " + spaced(N), "expected back: " + (e < 0.05 ? "almost none" : e < 10 ? e.toFixed(1) : Math.round(e)));
    } });
})();
