(function () {
  "use strict";
  const PI = Math.PI;
  /* 32 bits in which every run of five appears once, 16 samples to a bit */
  const BITS = "00000100011001010011101011011111", SP = 16, N = 32 * SP, SHOW = 4;      // the pictures show ten bits from number SHOW
  const RATES = [2.5, 10, 40], BETA = 21.7e-24;      // s^2 in each km, at 1550 nm
  const len = (s) => { const v = Math.pow(10, +s.z / 100); return v < 10 ? Math.round(v * 10) / 10 : Math.min(500, Math.round(v)); };      // 1 to 500 km
  const km = (v) => (v < 10 && v % 1 ? v.toFixed(1) : Math.round(v)) + " km";
  const spread = (rate, L) => BETA * L * Math.pow(rate * 1e9, 2);      // |beta2| L B^2: all that the shape depends on

  function fft(re, im, sign) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let size = 2; size <= n; size *= 2) {
      const a = sign * 2 * PI / size;
      for (let i = 0; i < n; i += size) for (let j = 0; j < size / 2; j++) {
        const c = Math.cos(a * j), s = Math.sin(a * j), p = i + j, q = p + size / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c;
        re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y;
      }
    }
  }
  /* the light's strength after the fibre: the field of plain on and off, each of its frequencies late by its own amount */
  const seen = new Map();
  function wave(x) {
    const key = x.toPrecision(6); if (seen.has(key)) return seen.get(key);
    const re = [], im = new Array(N).fill(0);
    for (let i = 0; i < N; i++) re.push(+BITS[Math.floor(i / SP)]);
    fft(re, im, -1);
    for (let n = 0; n < N; n++) {
      const w = 2 * PI * (n < N / 2 ? n : n - N) / 32, a = Math.exp(-Math.pow(0.2 * w, 2) / 2), ph = x * w * w / 2, r = re[n], m = im[n];
      re[n] = a * (r * Math.cos(ph) - m * Math.sin(ph)); im[n] = a * (r * Math.sin(ph) + m * Math.cos(ph));
    }
    fft(re, im, 1);
    const p = re.map((r, i) => (r * r + im[i] * im[i]) / (N * N));
    let best = -9, off = 0, mid = 0.5;      // the best moment to look, and the gap there between the lowest 1 and the highest 0
    for (let o = 0; o < SP; o++) {
      let one = 9, zero = 0;
      for (let b = 0; b < 32; b++) { const v = p[b * SP + o]; if (BITS[b] === "1") one = Math.min(one, v); else zero = Math.max(zero, v); }
      if (one - zero > best) { best = one - zero; off = o; mid = (one + zero) / 2; }
    }
    const out = { p, off, mid: best > 0 ? mid : 0.5, open: Math.max(0, Math.min(1, best)) };
    seen.set(key, out); return out;
  }
  const open = (rate, L) => wave(spread(rate, L)).open;
  const longest = (s, rate) => +s.r === rate && open(RATES[rate], len(s)) >= 0.5 && open(RATES[rate], len(s) * 1.08) < 0.5;
  const pct = (v) => Math.round(100 * v) + "%";

  Lab("fig1", { h: 484, foot: true, label: "A film server, a laser that goes on and off, a drum of fibre and a receiver; below, the light the receiver sees, bit after bit and all laid on top of each other",
    say: (s) => "At " + RATES[+s.r] + " gigabits each second over " + km(len(s)) + " the eye is " + pct(open(RATES[+s.r], len(s))) + " open.",
    find: [["At 10 Gbit/s, find the longest line that keeps the eye half open.", (s) => longest(s, 1)],
      ["Do the same at 40 Gbit/s.", (s) => longest(s, 2)]],
    controls: [{ name: "r", label: "Rate", options: ["2.5 Gbit/s", "10 Gbit/s", "40 Gbit/s"], value: 1 },
      { name: "z", label: "Length", min: 0, max: 270, step: 1, value: 100, show: (v, s) => km(len(s)) }],
    draw(k, s) {
      const rate = RATES[+s.r], L = len(s), w = wave(spread(rate, L)), y = 84, light = "#c4586a";
      const sent = BITS.slice(SHOW, SHOW + 10), got = Array.from({ length: 10 }, (_, i) => (w.p[(SHOW + i) * SP + w.off] > w.mid ? "1" : "0"));
      /* ---- the set-up ---- */
      const box = (a, b, str) => { k.line([[a, y - 24], [b, y - 24], [b, y + 24], [a, y + 24], [a, y - 24]], k.ink, 2); k.text(str, (a + b) / 2, y + 6, { align: "center", size: 16 }); };
      box(20, 130, "film server"); k.line([[130, y], [170, y]], k.ink, 2); box(170, 260, "laser"); k.text("on and off", 215, y + 46, { align: "center", c: k.soft, size: 16 });
      k.line([[260, y], [310, y]], light, 4); for (const d of [0, 14, 28]) k.ring(350 + d, y, 40, k.soft, 4); k.line([[418, y], [640, y]], k.soft, 4);
      k.text(km(L) + " of fibre on a drum", 364, y - 52, { align: "center", c: k.soft, size: 16 });
      box(640, 750, "receiver"); k.line([[750, y], [778, y]], k.ink, 2);
      k.text("it reads", 830, y - 34, { align: "center", c: k.soft, size: 16 });
      got.forEach((b, i) => k.text(b, 788 + 9.4 * i, y + 6, { align: "center", size: 17, bold: true, c: b === sent[i] ? k.ink : k.red }));
      /* ---- what the receiver sees ---- */
      k.line([[550, y - 14], [584, y - 14], [584, y + 14], [550, y + 14], [550, y - 14]], k.ink, 1.5);
      k.line([[550, y + 14], [20, 176]], k.soft, 1.5); k.line([[584, y + 14], [880, 176]], k.soft, 1.5);
      k.line([[20, 176], [880, 176], [880, 478], [20, 478], [20, 176]], k.ink, 1.5);
      const top = 1.8, py = (v) => 436 - 190 * Math.min(top, v) / top;
      const ax = (i) => 46 + 46 * i / SP;      // ten bits, one after another
      k.text("the bits sent, and the light that arrives", 276, 204, { align: "center", c: k.soft, size: 16 });
      for (let b = 0; b < 10; b++) { k.text(sent[b], ax((b + 0.5) * SP), 236, { align: "center", size: 17, bold: true }); if (b) k.line([[ax(b * SP), 246], [ax(b * SP), 436]], k.line_, 1); }
      const run = Array.from({ length: 10 * SP + 1 }, (_, i) => [ax(i), py(w.p[SHOW * SP + i])]);
      k.area(run.concat([[ax(10 * SP), 436], [ax(0), 436]]), k.red, 0.22); k.line(run, k.red, 3);
      k.line([[46, 436], [506, 436]], k.soft, 1.5); k.text("time", 506, 460, { align: "right", c: k.soft, size: 15 });
      const ex = (i) => 560 + 9.2 * i;      // two bits wide, the sampling moment of one in the middle
      k.text("all 32 bits laid on top", 707, 204, { align: "center", c: k.soft, size: 16 });
      for (let b = 0; b < 32; b++) k.line(Array.from({ length: 2 * SP + 1 }, (_, i) => [ex(i), py(w.p[((b * SP + w.off - SP + i) % N + N) % N])]), k.violet, 1.4);
      k.line([[ex(SP), 246], [ex(SP), 436]], k.soft, 1.5, [6, 5]); k.line([[560, 436], [ex(2 * SP), 436]], k.soft, 1.5);
      k.text("the receiver looks here", ex(SP), 460, { align: "center", c: k.soft, size: 15 });
      k.text(w.open >= 0.5 ? "open" : w.open > 0.02 ? "closing" : "closed", 707, 234, { align: "center", size: 17, bold: true, c: w.open >= 0.5 ? k.ink : k.red });
      k.foot("eye " + pct(w.open) + " open", "one bit lasts " + Math.round(1000 / rate) + " ps", "careful limit " + km(+(1 / (16 * BETA * Math.pow(rate * 1e9, 2))).toPrecision(2)));
    } });

  /* ---- fig2: photons in each flash ---- */
  const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const draw1 = (mean, u) => { let p = Math.exp(-mean), sum = p, n = 0; while (u > sum && n < 200) { n++; p *= mean / n; sum += p; } return n; };
  const chance = (mean, n) => { let p = Math.exp(-mean); for (let i = 1; i <= n; i++) p *= mean / i; return p; };
  const many = (v) => { const f = (x) => (x < 10 ? x.toFixed(1) : Math.round(x)); return v < 1000 ? String(Math.round(v)) : v < 1e6 ? f(v / 1e3) + " thousand" : v < 1e9 ? f(v / 1e6) + " million" : v < 1e12 ? f(v / 1e9) + " thousand million" : ""; };
  const oneIn = (mean) => { const n = many(2 * Math.exp(mean)); return n ? "1 bit in " + n : "under 1 bit in a million million"; };
  const dark = (mean) => { if (Math.exp(-mean) >= 0.001) return (100 * Math.exp(-mean)).toPrecision(2) + "% of flashes"; const n = many(Math.exp(mean)); return n ? "1 flash in " + n : "under 1 in a million million"; };
  const SENT = "10110100111001011010";

  Lab("fig2", { h: 430, foot: true, animate: true, label: "Twenty bit slots with the photons counted in each, and below them how likely each count is",
    say: (s) => "With " + s.n + " photons on average in each flash, about " + oneIn(+s.n) + " is read wrongly.",
    find: [["Find the photons that leave about one wrong bit in a thousand million.", (s) => +s.n === 20 || +s.n === 21]],
    controls: [{ name: "n", label: "Photons", min: 1, max: 40, step: 1, value: 3, show: (v) => v + " in a flash" }],
    draw(k, s, t) {
      const mean = +s.n, round = Math.floor(t / 1.6);
      k.text("sent", 24, 36, { c: k.soft, size: 15 }); k.text("photons counted", 82, 66, { c: k.soft, size: 15 }); k.text("read", 24, 217, { c: k.soft, size: 15 });
      for (let i = 0; i < 20; i++) {
        const x = 80 + 40 * i, on = SENT[i] === "1", n = on ? draw1(mean, rnd(round * 20 + i + 1)) : 0, wrong = on && n === 0;
        k.text(SENT[i], x + 19, 36, { align: "center", size: 17, bold: true });
        k.box(x + 3, 76, 32, 100, wrong ? k.red : k.wash, wrong ? 0.28 : 1);
        for (let d = 0; d < Math.min(n, 60); d++) k.dot(x + 9 + 10 * (d % 3), 171 - 4.8 * Math.floor(d / 3), 2.4, k.gold);
        k.text(String(n), x + 19, 191, { align: "center", c: k.soft, size: 15 });
        k.text(n > 0 ? "1" : "0", x + 19, 217, { align: "center", size: 17, bold: true, c: wrong ? k.red : k.ink });
      }
      let high = 0; for (let n = 0; n <= 60; n++) high = Math.max(high, chance(mean, n));
      const P = k.plot({ x: 90, y: 254, w: 770, h: 116, xr: [-1, 61], yr: [0, 1.08 * high], xt: [0, 10, 20, 30, 40, 50, 60], yt: [], xl: "photons counted in one flash", yl: "how likely" });
      for (let n = 0; n <= 60; n++) { const v = chance(mean, n); k.box(P.X(n - 0.4), P.Y(v), P.X(n + 0.4) - P.X(n - 0.4), P.Y(0) - P.Y(v), n === 0 ? k.red : k.gold); }
      if (chance(mean, 0) < 0.03 * high) k.dot(P.X(0), P.Y(0) - 4, 4, k.red);
      k.text("none", P.X(0) - 20, P.Y(0) - 4, { align: "right", c: k.red, size: 15, bold: true });      // beside its bar, clear of the others
      k.foot("wrong: " + oneIn(mean), "", "no photon: " + dark(mean));
    } });
})();
