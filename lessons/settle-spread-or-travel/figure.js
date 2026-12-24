(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  /* ---- fig1: the line with its resistance, solved step by step ----
     Lengths in cable lengths (3000 km), times in the wave's time along it (15 ms). V is the voltage (the battery: 1), I the current
     times Z = 25 Ω. V_t = -I_x, I_t = -V_x - a I, with a = total resistance / Z. The far end has an instrument of 25 Ω, so that a
     bare wave is taken in there and does not come back. */
  const N = 100, T0 = 0.015, OHMS = [0, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2], TIMES = Array.from({ length: 101 }, (_, i) => 0.001 * Math.pow(10, i / 25)), kept = {};
  function run(j) {      // the voltage along the cable at each of the slider's times, for the j-th resistance
    if (kept[j]) return kept[j];
    const a = OHMS[j] * 3000 / 25, dt = 1 / N, c = a * dt / 2, V = new Float64Array(N + 1), I = new Float64Array(N), out = [];
    V[0] = 1; let n = 0;
    for (const s of TIMES) {
      for (; n * dt < s / T0 - 1e-9; n++) {
        for (let i = 0; i < N; i++) I[i] = ((1 - c) * I[i] - (V[i + 1] - V[i])) / (1 + c);
        for (let i = 1; i < N; i++) V[i] -= I[i] - I[i - 1];
        V[N] = I[N - 1];
      }
      out.push(Float64Array.from(V));
    }
    return (kept[j] = out);
  }
  const time = (u) => TIMES[u], words = (t) => (t < 0.0995 ? +(1000 * t).toPrecision(2) + " ms" : +t.toPrecision(2) + " s");
  const settled = (j, x) => { const R = OHMS[j] * 3000; return (R * (1 - x) + 25) / (R + 25); };      // the straight line left in the end

  Lab("fig1", { h: 520, foot: true, label: "A battery and key, 3000 kilometres of cable under the sea and an instrument with a mirror at the far end; the voltage along the cable; and three places with the average of the two outer ones",
    say: (s) => { const V = run(+s.r)[+s.u]; return "With " + OHMS[+s.r] + " ohms for each kilometre, " + words(time(+s.u)) + " after the key closes, the current at the far end is at " + Math.round(100 * V[N] / settled(+s.r, 1)) + " percent of its last value."; },
    find: [["Make a sharp front, and catch it half way over.", (s) => +s.r === 0 && Math.abs(time(+s.u) - 0.0075) < 0.0008],
      ["At 2 Ω/km, wait until nothing changes any more.", (s) => +s.r === 7 && time(+s.u) >= 2]],
    controls: [{ name: "r", label: "Core resistance", min: 0, max: OHMS.length - 1, step: 1, value: 7, show: (v) => (OHMS[v] === 0 ? "none" : OHMS[v] + " Ω/km") },
      { name: "u", label: "Time", min: 0, max: 100, step: 1, value: 55, show: (v) => words(time(v)) }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const V = run(+s.r)[+s.u], Y = 84;
      /* ---- the set-up: a key, a battery, the cable on the sea bed, the instrument ---- */
      Lab.parts.battery(k, 66, Y, "battery"); k.line([[113, Y], [132, Y]], k.ink, 2); k.line([[132, Y], [166, Y]], k.ink, 3); k.dot(132, Y, 4, k.ink); k.dot(166, Y, 4, k.ink);
      k.text("key", 149, Y - 28, { align: "center", c: k.soft, size: 16 });
      k.box(180, Y - 8, 570, 34, CYAN, 0.18); k.line([[166, Y], [750, Y]], GOLD, 4); k.line([[180, Y + 9], [750, Y + 9]], k.soft, 3);
      k.text("3000 km of cable in the sea", 450, Y - 20, { align: "center", c: k.soft, size: 16 });
      k.line([[750, Y], [778, Y]], k.ink, 2); k.ring(796, Y, 18, k.ink, 2); const q = Math.max(0, Math.min(1.15, V[N] / settled(+s.r, 1))), th = 0.9 * q - 0.45; k.line([[796 - 12 * Math.sin(th), Y + 12 * Math.cos(th)], [796 + 12 * Math.sin(th), Y - 12 * Math.cos(th)]], k.ink, 4);
      k.line([[796, Y - 4], [870, Y - 40 + 60 * q]], RED, 2); k.dot(870, Y - 40 + 60 * q, 6, RED);
      k.text("mirror instrument", 796, Y + 40, { align: "center", c: k.soft, size: 16 });
      /* the way back: the other side of the battery and of the instrument, both joined to the sea */
      k.line([[66, Y + 17], [66, Y + 22], [184, Y + 22]], k.ink, 2); k.line([[796, Y + 18], [796, Y + 22], [746, Y + 22]], k.ink, 2);
      for (const x of [184, 746]) k.line([[x, Y + 15], [x, Y + 26]], k.ink, 4);
      /* ---- the voltage along the cable ---- */
      const p = k.plot({ x: 80, y: 172, w: 520, h: 286, xr: [0, 3000], yr: [0, 1.15], xt: [0, 1000, 2000, 3000], yt: [0, 0.5, 1], xl: "distance from the battery (km)", yl: "voltage (1 = the battery)" });
      k.line(Array.from({ length: N + 1 }, (_, i) => [p.X(30 * i), p.Y(settled(+s.r, i / N))]), k.soft, 1.5, [6, 6]);
      k.line(Array.from({ length: N + 1 }, (_, i) => [p.X(30 * i), p.Y(Math.max(-0.02, Math.min(1.15, V[i])))]), RED, 3.5);
      const at = [40, 50, 60];
      for (const i of at) k.dot(p.X(30 * i), p.Y(V[i]), 5, k.ink);
      k.ring(p.X(1500), p.Y(V[50]), 13, k.ink, 2);
      /* ---- the three places ---- */
      const mean = (V[40] + V[60]) / 2, d = V[50] - mean, lift = Math.max(-1, Math.min(1, d / 0.08));
      k.box(625, 172, 260, 286, k.paper); k.line([[625, 172], [885, 172], [885, 458], [625, 458], [625, 172]], k.ink, 2);
      k.text("at 1200, 1500, 1800 km", 755, 196, { align: "center", bold: true, size: 16 });
      const yA = 300, yB = 300 - 62 * lift;      // the middle one drawn above or below the line between its neighbours, much enlarged
      k.line([[660, yA], [850, yA]], k.soft, 2, [6, 5]); k.dot(660, yA, 8, k.ink); k.dot(850, yA, 8, k.ink); k.dot(755, yB, 9, RED);
      if (Math.abs(lift) > 0.12) k.arrow(755, yB + (d > 0 ? 12 : -12), 755, yA, RED, 3);
      k.text("average of the outer two", 755, 390, { align: "center", c: k.soft, size: 15 });
      const flat = Math.abs(d) < 0.004;
      k.text(flat ? "middle = average:" : d < 0 ? "middle below average:" : "middle above average:", 755, 422, { align: "center", size: 16, bold: true });
      k.text(flat ? "nothing pushes it" : d < 0 ? "it is pushed up" : "it is pushed down", 755, 444, { align: "center", size: 16 });
      k.foot(words(time(+s.u)) + " after the key", "far end: current at " + Math.round(100 * V[N] / settled(+s.r, 1)) + "% of its last value");
    } });

  /* ---- fig2: one bump, three rules ---- */
  const S0 = 0.03, bell = (x, s) => Math.exp(-x * x / (2 * s * s));      // metres
  const D = 1.11e-4, KINDS = [{ name: "string", top: 4, unit: "ms" }, { name: "copper rod", top: 40, unit: "s" }, { name: "rubber band", top: 40, unit: "s" }];
  const width = (t) => Math.sqrt(S0 * S0 + 2 * D * t);
  const shape = (kind, t, x) => kind === 0 ? (bell(x - 100 * t / 1000, S0) + bell(x + 100 * t / 1000, S0)) / 2      // 100 m/s on the string
    : kind === 1 ? S0 / width(t) * bell(x, width(t)) : Math.max(0, 1 - Math.abs(x) / 0.5);
  const value = (s) => +s.t * KINDS[+s.m].top / 100;
  Lab("fig2", { h: 367, foot: true, label: "One bump on a string and in a copper rod, and a rubber band held up by a finger, each with a point and the average of its neighbours",
    say: (s) => KINDS[+s.m].name + ": " + (+s.m === 2 ? "held in the middle, it stays as it is." : "after " + +value(s).toFixed(2) + " " + KINDS[+s.m].unit + " the middle is " + shape(+s.m, value(s), 0).toFixed(2) + " high."),
    find: [["Find when the bump in the copper rod is twice as wide.", (s) => +s.m === 1 && Math.abs(value(s) - 12.2) < 1.3],
      ["Find where nothing changes, however long you wait.", (s) => +s.m === 2 && +s.t >= 50]],
    controls: [{ name: "m", label: "The stuff", options: KINDS.map((q) => q.name), value: 0 },
      { name: "t", label: "Time", min: 0, max: 100, step: 1, value: 0, show: (v, s) => +(v * KINDS[+s.m].top / 100).toFixed(2) + " " + KINDS[+s.m].unit }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const m = +s.m, t = value(s);
      const p = k.plot({ x: 80, y: 40, w: 780, h: 216, xr: [-0.5, 0.5], yr: [0, 1.15], xt: [-0.5, -0.25, 0, 0.25, 0.5], yt: [0, 0.5, 1], xl: "along (m)", yl: ["height of the string", "temperature above the rest", "height of the band"][m] });
      if (m < 2) k.line(Array.from({ length: 201 }, (_, i) => { const x = -0.5 + i / 200; return [p.X(x), p.Y(bell(x, S0))]; }), k.soft, 1.5, [5, 5]);
      k.line(Array.from({ length: 401 }, (_, i) => { const x = -0.5 + i / 400; return [p.X(x), p.Y(shape(m, t, x))]; }), RED, 3.5);
      if (m === 2) { k.arrow(p.X(0), p.Y(0.2), p.X(0), p.Y(0.93), k.ink, 3); k.text("a finger holds it here", p.X(0) + 16, p.Y(0.2), { size: 16 }); }
      const x0 = m === 2 ? 0.2 : 0, h = m === 2 ? 0.06 : 0.04, mid = shape(m, t, x0), mean = (shape(m, t, x0 - h) + shape(m, t, x0 + h)) / 2;
      for (const x of [x0 - h, x0 + h]) k.dot(p.X(x), p.Y(shape(m, t, x)), 5, k.ink); k.dot(p.X(x0), p.Y(mid), 6, CYAN);
      k.line([[p.X(x0 - h), p.Y(shape(m, t, x0 - h))], [p.X(x0 + h), p.Y(shape(m, t, x0 + h))]], k.ink, 1.5);
      const d = mid - mean, same = Math.abs(d) < 0.004;
      k.text("the blue point: " + mid.toFixed(2), 860, 66, { align: "right", size: 16 });
      k.text("its neighbours' average: " + mean.toFixed(2), 860, 90, { align: "right", size: 16 });
      k.foot(m === 2 ? "no difference here: at rest" : same ? "no difference here" : d > 0 ? "above the average" : "below the average", m === 0 ? "a difference changes its speed" : m === 1 ? "a difference changes its value" : "no difference left, except at the finger");
    } });
})();
