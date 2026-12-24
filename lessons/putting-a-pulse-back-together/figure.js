(function () {
  "use strict";
  const C = 2.998e8, LAM = 1.55e-6, FOUR = 4 * Math.LN2;
  const HUES = ["#5858d9", "#2f86c9", "#2b9b93", "#549c45", "#a98821", "#d57226", "#cc3f45"];
  const T = 50, BAND = LAM * LAM * 0.441 / (C * T * 1e-12) * 1e9;      // a 50 ps flash and its band of colours, nm
  const width = (acc) => Math.hypot(T, acc * BAND);      // acc: the sorting so far, ps of delay for each nm
  const gauss = (t, w) => Math.exp(-FOUR * t * t / (w * w));
  function parts(acc) {      // the flash as seven colour groups, each thin slice of colour late by acc times its wavelength step
    const N = 61, shift = acc * BAND, slices = [];
    let sum = 0;
    for (let i = 0; i < N; i++) { const x = -1.6 + 3.2 * i / (N - 1), w = gauss(x, 1); sum += w; slices.push({ x, w, hue: Math.min(6, Math.floor(i * 7 / N)) }); }
    return (t) => { const v = [0, 0, 0, 0, 0, 0, 0]; for (const s of slices) v[s.hue] += s.w / sum * gauss(t - s.x * shift, T); return v; };
  }
  const times = Array.from({ length: 401 }, (_, i) => -300 + 1.5 * i);
  const minus = (v) => (v < 0 ? "−" + Math.abs(v) : "" + v);
  const place = (s) => +s.x / 100 * (100 + +s.l);      // km from the laser
  const sorted = (s, x) => (x <= 100 ? 17 * x : 1700 + +s.d * (x - 100));
  const back = (s) => Math.abs(sorted(s, 100 + +s.l)) <= 30;

  Lab("fig1", { h: 478, foot: true, label: "A flash, a line of 100 kilometres, a drum of special fibre and a detector; below, the flash with its colours at the chosen place",
    say: (s) => { const x = place(s), a = sorted(s, x); return "At " + Math.round(x) + " kilometres the flash is " + Math.round(width(a)) + " picoseconds long" + (Math.abs(a) <= 30 ? ", as at the start." : a > 0 ? ", shorter waves first." : ", longer waves first."); },
    find: [["Give the flash its first shape back at the detector.", back],
      ["Do it with a drum of special fibre no longer than 11.5 km.", (s) => back(s) && +s.l <= 11.5]],
    controls: [{ name: "l", label: "Special fibre", min: 0, max: 30, step: 0.5, value: 8, show: (v) => (+v).toFixed(1) + " km" },
      { name: "d", label: "Its D", min: -150, max: -60, step: 5, value: -100, show: (v) => minus(+v) },
      { name: "x", label: "Look at", min: 0, max: 100, step: 1, value: 100, show: (v, s) => Math.round(+v / 100 * (100 + +s.l)) + " km" }],
    draw(k, s) {
      const l = +s.l, x = place(s), acc = sorted(s, x), end = sorted(s, 100 + l), light = "#c4586a", y = 96;
      /* ---- the set-up ---- */
      k.line([[20, y - 24], [100, y - 24], [100, y + 24], [20, y + 24], [20, y - 24]], k.ink, 2); k.text("laser", 60, y + 6, { align: "center", size: 16 });
      k.line([[100, y], [150, y]], light, 4); k.line([[150, y], [430, y]], k.soft, 4);
      for (const g of [0, 14, 28]) k.ring(226 + g, y, 40, k.soft, 4);
      k.text("100 km of line", 240, y - 54, { align: "center", c: k.soft, size: 16 });
      k.line([[430, y], [612, y]], k.violet, 4); k.line([[430, y - 9], [430, y + 9]], k.ink, 2);
      if (l > 0) { const r = 14 + 22 * Math.sqrt(l / 30); for (const g of [0, 9, 18]) k.ring(516 + g, y, r, k.violet, 3); }
      k.text("special fibre", 525, y - 54, { align: "center", c: k.soft, size: 16 });
      k.line([[612, y - 24], [708, y - 24], [708, y + 24], [612, y + 24], [612, y - 24]], k.ink, 2); k.text("detector", 660, y + 6, { align: "center", size: 16 });
      k.line([[708, y], [732, y]], k.ink, 2);
      k.line([[732, y - 40], [862, y - 40], [862, y + 40], [732, y + 40], [732, y - 40]], k.ink, 2);
      const last = parts(end);
      k.line(times.map((t) => [797 + t * 0.21, y + 28 - 56 * last(t).reduce((a, b) => a + b, 0)]), k.ink, 2);
      k.text("what it records", 797, y - 54, { align: "center", c: k.soft, size: 16 });
      /* where we look */
      const mx = x <= 100 ? 110 + 3.2 * x : 430 + 162 * (x - 100) / Math.max(l, 0.5);
      k.ring(mx, y, 13, k.ink, 2);
      k.line([[mx - 12, y + 6], [40, 196]], k.soft, 1.5); k.line([[mx + 12, y + 6], [880, 196]], k.soft, 1.5);
      k.line([[40, 196], [880, 196], [880, 474], [40, 474], [40, 196]], k.ink, 1.5);
      /* ---- the flash there ---- */
      const f = parts(acc);
      const P = k.plot({ x: 90, y: 240, w: 760, h: 176, xr: [-300, 300], yr: [0, 1.08], xt: [-300, -150, 0, 150, 300], yt: [0, 0.5, 1], xl: "time (ps): earlier on the left, later on the right", yl: "light passing this place" });
      const vals = times.map(f), base = times.map(() => 0);
      for (let h = 0; h < 7; h++) { const low = base.slice(); vals.forEach((v, i) => { base[i] += v[h]; });
        k.area(times.map((t, i) => [P.X(t), P.Y(base[i])]).concat(times.map((t, i) => [P.X(t), P.Y(low[i])]).reverse()), HUES[h], 0.85); }
      k.line(times.map((t, i) => [P.X(t), P.Y(base[i])]), k.ink, 1.5);
      k.line(times.map((t) => [P.X(t), P.Y(gauss(t, T))]), k.ink, 1.5, [6, 5]);
      k.text("dashed: the flash as it started", 846, 222, { align: "right", c: k.soft, size: 15 });
      HUES.forEach((c, i) => k.box(620 + 18 * i, 250, 18, 12, c));
      k.text("shorter", 614, 261, { align: "right", c: k.soft, size: 15 }); k.text("longer waves", 752, 261, { c: k.soft, size: 15 });
      k.foot("here " + Math.round(width(acc)) + " ps long", Math.abs(acc) <= 30 ? "colours together" : acc > 0 ? "shorter waves first" : "longer waves first", "sorting " + minus(Math.round(acc)) + " ps/nm");
    } });

  /* ---- fig2: stretch, strengthen, press ---- */
  const E0 = 1e-9, T0 = 100e-15, LIMIT = 2e7;      // 1 nJ in 100 fs from the laser
  const si = (v, unit) => { const P = [[1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"], [1e-15, "f"]]; const [m, p] = P.find(([m]) => v >= m * 0.9995) || P[P.length - 1]; return +(v / m).toPrecision(2) + " " + p + unit; };
  const times10 = (v) => { const n = Math.pow(10, v); return +n.toPrecision(2); };
  const amp = (s) => { const S = Math.pow(10, +s.s), G = Math.pow(10, +s.g); return { S, G, E: E0 * G, inside: E0 * G / (T0 * S), out: E0 * G / T0 }; };
  const spaced = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  Lab("fig2", { h: 418, foot: true, label: "A flash from a laser is stretched, made stronger and pressed together again, with the peak power after each step",
    say: (s) => { const q = amp(s); return "Inside the amplifier the peak power is " + si(q.inside, "W") + (q.inside > LIMIT ? ", over the limit" : "") + ". At the end it is " + si(q.out, "W") + "."; },
    find: [["Get 10 GW out without passing 20 MW inside the amplifier.", (s) => { const q = amp(s); return q.out >= 9.9e9 && q.inside <= LIMIT * 1.001; }]],
    controls: [{ name: "s", label: "Stretch", min: 0, max: 4, step: 0.1, value: 0, show: (v) => "× " + spaced(times10(+v)) },
      { name: "g", label: "Gain", min: 0, max: 7, step: 0.5, value: 3, show: (v) => "× " + spaced(times10(+v)) }],
    draw(k, s) {
      const q = amp(s), steps = [
        { name: "from the laser", long: T0, E: E0, P: E0 / T0 },
        { name: "stretched", long: T0 * q.S, E: E0, P: E0 / (T0 * q.S) },
        { name: "made stronger", long: T0 * q.S, E: q.E, P: q.inside },
        { name: "pressed again", long: T0, E: q.E, P: q.out }];
      const X = (i) => 200 + 180 * i, over = q.inside > LIMIT * 1.001;
      /* levels of peak power, each line ten times the one below */
      const base = 322, Y = (p) => base - 23 * Math.max(0, Math.log10(p));
      for (const [p, name] of [[1, "1 W"], [1e3, "1 kW"], [1e6, "1 MW"], [1e9, "1 GW"], [1e12, "1 TW"]]) { k.line([[100, Y(p)], [850, Y(p)]], k.line_, 1); k.text(name, 90, Y(p) + 5, { align: "right", c: k.soft, size: 15 }); }
      steps.forEach((v, i) => {
        const c = i === 2 && over ? "rgb(230, 50, 50)" : k.violet;
        k.box(X(i) - 34, Y(v.P), 68, base - Y(v.P), c, 0.85);
        let ly = Math.min(Y(v.P), base) - 8; if (i === 2 && Math.abs(ly - 5 - Y(LIMIT)) < 16) ly = Y(LIMIT) - 8;      // clear of the limit line
        k.text(si(v.P, "W"), X(i), ly, { align: "center", size: 16, bold: true });
        k.text(v.name, X(i), base + 24, { align: "center", size: 16 });
        k.text(si(v.long, "s") + " long", X(i), base + 46, { align: "center", c: k.soft, size: 15 });
        k.text(si(v.E, "J"), X(i), base + 68, { align: "center", c: k.soft, size: 15 });
      });
      k.line([[X(2) - 60, Y(LIMIT)], [X(2) + 60, Y(LIMIT)]], "rgb(230, 50, 50)", 3, [8, 5]);
      k.text("limit 20 MW", X(2) + 44, Y(LIMIT) + 19, { c: k.soft, size: 15 });
      k.text("peak power", 20, 22, { c: k.soft, size: 16 });
      k.foot("out: " + si(q.out, "W"), "inside: " + si(q.inside, "W"), over ? "too strong: the amplifier is harmed" : "the amplifier is safe");
    } });
})();
