(function () {
  "use strict";
  const PI = Math.PI, C = 2.998e8, LAM = 1.55e-6, FOUR = 4 * Math.LN2;
  const DISP = [17, 0, 0];      // ps of delay for each nm of wavelength and km of fibre; the two "0" kinds are within about 1
  const HUES = ["#5858d9", "#2f86c9", "#2b9b93", "#549c45", "#a98821", "#d57226", "#cc3f45"];
  /* a flash T ps wide at half height holds a band of colours this wide, in nm, at half height */
  const band = (T) => LAM * LAM * 0.441 / (C * T * 1e-12) * 1e9;
  const after = (T, D, L) => Math.hypot(T, D * L * band(T));      // its width after L km
  const gauss = (t, T) => Math.exp(-FOUR * t * t / (T * T));
  /* the flash after L km, as seven colour groups: each thin slice of colour arrives D L dλ later; all slices together are wider and lower */
  function parts(T, D, L) {
    const N = 61, shift = D * L * band(T), slices = [];
    let sum = 0;
    for (let i = 0; i < N; i++) { const x = -1.6 + 3.2 * i / (N - 1), w = gauss(x, 1); sum += w; slices.push({ x, w, hue: Math.min(6, Math.floor(i * 7 / N)) }); }
    return (t) => { const v = [0, 0, 0, 0, 0, 0, 0]; for (const s of slices) v[s.hue] += s.w / sum * gauss(t - s.x * shift, T); return v; };
  }
  const stack = (k, f, ts, X, Y, alpha) => {
    const vals = ts.map(f), base = ts.map(() => 0);
    for (let h = 0; h < 7; h++) {
      const lower = base.slice(); vals.forEach((v, i) => { base[i] += v[h]; });
      k.area(ts.map((t, i) => [X(t), Y(base[i])]).concat(ts.map((t, i) => [X(t), Y(lower[i])]).reverse()), HUES[h], alpha);
    }
    k.line(ts.map((t, i) => [X(t), Y(base[i])]), k.ink, 1.5);
  };
  const ps = (v) => (v >= 1000 ? (v / 1000).toFixed(1) + " ns" : Math.round(v) + " ps");
  const times = Array.from({ length: 401 }, (_, i) => -400 + 2 * i);

  Lab("fig1", { h: 478, foot: true, label: "A flashing laser, a drum of fibre and a detector; below, the flash as it passes the far end, with its colours",
    say: (s) => { const T = +s.t, out = after(T, DISP[+s.f], +s.z); return "A flash of " + T + " picoseconds after " + s.z + " kilometres is " + ps(out) + " long."; },
    find: [["Send a flash 100 km and have it arrive no longer than it started.", (s) => +s.z === 100 && +s.f !== 0],
      ["With ordinary fibre at 1550 nm and a 50 ps flash, find the length where it comes out twice as long.", (s) => +s.f === 0 && +s.t === 50 && Math.abs(after(50, 17, +s.z) / 50 - 2) < 0.015]],
    controls: [{ name: "f", label: "Fibre", options: ["ordinary, 1550 nm", "shifted, 1550 nm", "ordinary, 1310 nm"], value: 0 },
      { name: "z", label: "Length", min: 0, max: 100, step: 1, value: 40, show: (v) => v + " km" },
      { name: "t", label: "Flash", min: 20, max: 200, step: 1, value: 50, show: (v) => v + " ps" }],
    draw(k, s) {
      const T = +s.t, L = +s.z, D = DISP[+s.f], f = parts(T, D, L), out = after(T, D, L), light = "#c4586a", y = 84;
      /* ---- the set-up ---- */
      k.line([[20, y - 24], [110, y - 24], [110, y + 24], [20, y + 24], [20, y - 24]], k.ink, 2); k.text("laser", 65, y + 6, { align: "center", size: 16 });
      k.text("flashing", 65, y + 46, { align: "center", c: k.soft, size: 16 });
      k.line([[110, y], [190, y]], light, 4);
      k.line([[190, y], [250, y]], k.soft, 4); for (const d of [0, 14, 28]) k.ring(300 + d, y, 44, k.soft, 4); k.line([[378, y], [602, y]], k.soft, 4);
      k.text(L + " km of fibre on a drum", 314, y - 56, { align: "center", c: k.soft, size: 16 });
      k.line([[602, y - 24], [698, y - 24], [698, y + 24], [602, y + 24], [602, y - 24]], k.ink, 2); k.text("detector", 650, y + 6, { align: "center", size: 16 });
      k.line([[698, y], [730, y]], k.ink, 2);
      k.line([[730, y - 44], [860, y - 44], [860, y + 44], [730, y + 44], [730, y - 44]], k.ink, 2);
      k.line(times.map((t) => [795 + t * 0.15, y + 30 - 62 * f(t).reduce((a, b) => a + b, 0)]), k.ink, 2);
      k.text("what it records", 795, y - 54, { align: "center", c: k.soft, size: 16 });
      /* ---- the flash as it passes, with its colours ---- */
      k.line([[530, y - 16], [566, y - 16], [566, y + 16], [530, y + 16], [530, y - 16]], k.ink, 1.5);
      k.line([[530, y + 16], [40, 186]], k.soft, 1.5); k.line([[566, y + 16], [880, 186]], k.soft, 1.5);
      k.line([[40, 186], [880, 186], [880, 472], [40, 472], [40, 186]], k.ink, 1.5);
      const P = k.plot({ x: 90, y: 232, w: 760, h: 182, xr: [-400, 400], yr: [0, 1.08], xt: [-400, -200, 0, 200, 400], yt: [0, 0.5, 1], xl: "time (ps): earlier on the left, later on the right", yl: "light passing the end of the fibre" });
      stack(k, f, times, P.X, P.Y, 0.85);
      k.line(times.map((t) => [P.X(t), P.Y(gauss(t, T))]), k.ink, 1.5, [6, 5]);
      k.text("dashed: the flash as it started", 846, 212, { align: "right", c: k.soft, size: 15 });
      HUES.forEach((c, i) => k.box(620 + 18 * i, 240, 18, 12, c));
      k.text("shorter", 614, 251, { align: "right", c: k.soft, size: 15 }); k.text("longer waves", 752, 251, { c: k.soft, size: 15 });
      k.foot("arrives " + ps(out) + " long", "started " + T + " ps long", "band of colours: " + band(T).toFixed(2) + " nm");
    } });

  /* ---- fig2: width after 100 km against width at the start ---- */
  const far = (T) => after(T, 17, 100);
  Lab("fig2", { h: 366, foot: true, label: "The width of a flash after 100 kilometres of ordinary fibre against its width at the start, with the two flashes drawn",
    say: (s) => "A flash of " + s.t + " picoseconds is " + ps(far(+s.t)) + " long after 100 kilometres.",
    find: [["Find the flash that ends up shortest after 100 km.", (s) => Math.round(far(+s.t)) <= 110]],
    controls: [{ name: "t", label: "Flash", min: 20, max: 200, step: 1, value: 40, show: (v) => v + " ps" }],
    draw(k, s) {
      const T = +s.t, out = far(T);
      const P = k.plot({ x: 80, y: 46, w: 440, h: 250, xr: [0, 200], yr: [0, 320], xt: [0, 50, 100, 150, 200], yt: [0, 100, 200, 300], xl: "width at the start (ps)", yl: "width after 100 km (ps)" });
      k.line(Array.from({ length: 181 }, (_, i) => [P.X(20 + i), P.Y(far(20 + i))]), "rgb(230, 50, 50)", 3.5);
      k.line([[P.X(0), P.Y(0)], [P.X(200), P.Y(200)]], k.soft, 1.5, [6, 5]);
      k.text("dashed: no spreading", P.X(196), P.Y(45), { align: "right", c: k.soft, size: 15 });
      k.line([[P.X(T), P.Y(0)], [P.X(T), P.Y(out)]], k.soft, 1.5); k.dot(P.X(T), P.Y(out), 7, k.ink);
      const pulse = (width, high, y, name) => {
        k.text(name, 720, y - 92, { align: "center", size: 16 });
        k.line([[580, y], [860, y]], k.line_, 2);
        k.line(Array.from({ length: 281 }, (_, i) => [580 + i, y - 76 * high * gauss((i - 140) * 2.5, width)]), k.ink, 2.5);
      };
      pulse(T, 1, 142, "at the start: " + T + " ps");
      pulse(out, T / out, 292, "after 100 km: " + ps(out));
      k.foot("start " + T + " ps", "after 100 km " + ps(out), (out / T).toFixed(1) + " times as long");
    } });
})();
