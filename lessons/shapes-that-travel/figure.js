(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const PI = Math.PI;
  const NA = 0.12, NGLASS = 1.46, LAMS = [633, 850, 1310, 1550];
  const Vof = (a, l) => 2 * PI * a * NA / (l / 1000);

  /* ---- the patterns of a step fibre (weakly guiding): inside J_l(u r/a), outside K_l(w r/a), u² + w² = V², slopes joined ---- */
  const J = (n, x) => { let t = 1; for (let i = 1; i <= n; i++) t *= x / 2 / i; let s = t; for (let k = 1; k < 45; k++) { t *= -x * x / 4 / (k * (k + n)); s += t; } return s; };
  const K = (n, x) => {      // K0 and K1 from their integral, then upwards
    const T = Math.acosh(1 + 45 / x), N = 100, h = T / N; let a = 0, b = 0;
    for (let i = 0; i <= N; i++) { const c = Math.cosh(i * h), e = Math.exp(-x * c) * (i === 0 || i === N ? 0.5 : 1); a += e; b += e * c; }
    a *= h; b *= h; if (n === 0) return a; for (let m = 1; m < n; m++) { const c = a + 2 * m / x * b; a = b; b = c; } return b;
  };
  const join = (l, u, V) => { const w = Math.sqrt(V * V - u * u); return u * J(l + 1, u) * K(l, w) - w * K(l + 1, w) * J(l, u); };
  const found = {};
  function modes(V) {
    const key = V.toFixed(3); if (found[key]) return found[key];
    const out = [], top = Math.sqrt(V * V - 1e-6);
    for (let l = 0; l < 16; l++) {
      let lo = 0.3, prev = join(l, lo, V), m = 0;
      for (let i = 1; i <= 240; i++) {
        const u = 0.3 + (top - 0.3) * i / 240, v = join(l, u, V);
        if (prev * v < 0) { let a = lo, b = u, fa = prev; for (let j = 0; j < 26; j++) { const c = (a + b) / 2, fc = join(l, c, V); if (fa * fc <= 0) b = c; else { a = c; fa = fc; } } out.push({ l, m: ++m, u: (a + b) / 2, V }); }
        lo = u; prev = v;
      }
      if (!m && l > 0) break;
    }
    return (found[key] = out.sort((p, q) => p.u - q.u));
  }
  const shape = (q) => {      // the wave against r / a, and 1 at the edge of the core
    const w = Math.sqrt(q.V * q.V - q.u * q.u), j = J(q.l, q.u), k = K(q.l, w);
    return (r) => (r < 1 ? J(q.l, q.u * r) / j : K(q.l, w * r) / k);
  };
  function table(q, far) {      // the wave on 500 steps from the middle out to "far" core radii, scaled so that its strongest place is 1
    const f = shape(q), t = Array.from({ length: 501 }, (_, i) => f(far * i / 500 || 1e-9)), most = Math.max(...t.map(Math.abs));
    return { at: (r) => { const p = r / far * 500; if (p >= 500) return 0; const i = Math.floor(p); return (t[i] + (t[i + 1] - t[i]) * (p - i)) / most; }, t, most, far };
  }
  function share(q) {      // how much of the pattern's light is inside the core
    const f = shape(q), w = Math.sqrt(q.V * q.V - q.u * q.u), R = 1 + 30 / Math.max(w, 0.05); let inner = 0, outer = 0;
    for (let i = 0; i < 100; i++) { const r = (i + 0.5) / 100; inner += f(r) ** 2 * r / 100; }
    for (let i = 0; i < 200; i++) { const v = (i + 0.5) / 200, r = 1 + (R - 1) * v * v; outer += f(r) ** 2 * r * 2 * v * (R - 1) / 200; }
    return inner / (inner + outer);
  }
  /* a picture of light on a grid, drawn from paper colour to full */
  function picture(k, buf, f, x, y, w, h) {
    const g = buf.getContext("2d"), img = g.createImageData(buf.width, buf.height);
    for (let j = 0, p = 0; j < buf.height; j++) for (let i = 0; i < buf.width; i++, p += 4) Lab.tone(img.data, p, Math.max(0, Math.min(1, f((i + 0.5) / buf.width, (j + 0.5) / buf.height))), 0);
    g.putImageData(img, 0, 0); k.g.drawImage(buf, x, y, w, h);
  }
  const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

  /* ---- fig1 ---- */
  const big = canvas(140, 140), spot = canvas(60, 60), HALF = 14;      // the picture of the end spans 14 µm each way
  const pick = (s) => { const a = +s.a, all = modes(Vof(a, LAMS[+s.w])), n = Math.min(all.length, Math.max(1, +s.m)); return { a, all, n, q: all[n - 1] }; };
  const kept = {};
  const state = (s) => { const key = s.a + "," + s.w + "," + s.m; if (kept.key !== key) { const p = pick(s); Object.assign(kept, p, { key, t: table(p.q, 6), share: share(p.q) }); } return kept; };
  const count = (s) => modes(Vof(+s.a, LAMS[+s.w])).length;

  Lab("fig1", { h: 524, foot: true, label: "A laser, a fibre and a screen; the end of the fibre enlarged with the pattern of light on it; and the light's strength across the middle",
    say: (s) => { const p = state(s); return "A core of radius " + (+s.a).toFixed(1) + " micrometres at " + LAMS[+s.w] + " nanometres carries " + p.all.length + (p.all.length === 1 ? " pattern. " : " patterns. ") + Math.round(100 * p.share) + " percent of the light of this one is in the core."; },
    find: [["At 1310 nm, find the thickest core that still carries only one pattern.", (s) => +s.w === 2 && Math.abs(+s.a - 4.1) < 0.05],
      ["With a core of radius 4.1 µm, send in red light at 633 nm and show the fourth pattern.", (s) => +s.w === 0 && Math.abs(+s.a - 4.1) < 0.05 && +s.m === 4]],
    controls: [{ name: "w", label: "Colour", options: LAMS.map((l) => l + " nm"), value: 3 },
      { name: "a", label: "Core radius", min: 2, max: 10, step: 0.1, value: 4.1, show: (v) => (+v).toFixed(1) + " µm" },
      { name: "m", label: "Pattern", min: 1, max: 6, step: 1, value: 1, show: (v, s) => Math.min(+v, count(s)) + " of " + count(s), when: (s) => count(s) > 1 }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const p = state(s), lam = LAMS[+s.w], light = lam < 700 ? RED : "#c4586a", Y = 96;
      const at = (x, y) => { const r = Math.hypot(x, y) / p.a, c = r > 0 ? Math.cos(p.q.l * Math.atan2(y, x)) : 1; return (p.t.at(r) * c) ** 2; };
      /* ---- the set-up ---- */
      k.box(20, Y - 24, 90, 48, k.paper); k.line([[20, Y - 24], [110, Y - 24], [110, Y + 24], [20, Y + 24], [20, Y - 24]], k.ink, 2);
      k.text("laser", 65, Y + 6, { align: "center", size: 16 }); k.text(lam + " nm", 65, Y + 46, { align: "center", c: k.soft, size: 16 });
      k.line([[110, Y], [190, Y]], light, 4);
      k.line([[190, Y], [250, Y]], k.soft, 4);
      for (const d of [0, 14, 28]) k.ring(300 + d, Y, 50, k.soft, 4);
      k.line([[378, Y], [560, Y]], k.soft, 4);
      k.text("fibre on a drum", 314, Y + 78, { align: "center", c: k.soft, size: 16 });
      k.line([[560, Y], [700, Y - 36]], light, 1.5); k.line([[560, Y], [700, Y + 36]], light, 1.5);
      picture(k, spot, (x, y) => at((x - 0.5) * 2 * HALF, (0.5 - y) * 2 * HALF), 702, Y - 45, 90, 90);
      k.line([[702, Y - 45], [792, Y - 45], [792, Y + 45], [702, Y + 45], [702, Y - 45]], k.ink, 2);
      k.text("screen", 747, Y - 54, { align: "center", c: k.soft, size: 16 });
      k.line([[528, Y - 18], [564, Y - 18], [564, Y + 18], [528, Y + 18], [528, Y - 18]], k.ink, 1.5); k.line([[528, Y + 18], [560, 206]], k.soft, 1.5); k.line([[564, Y + 18], [840, 206]], k.soft, 1.5);
      /* ---- the end of the fibre ---- */
      const side = 280, x0 = 560, y0 = 206, U = side / (2 * HALF), cx = x0 + side / 2, cy = y0 + side / 2;
      picture(k, big, (x, y) => at((x - 0.5) * 2 * HALF, (0.5 - y) * 2 * HALF), x0, y0, side, side);
      k.line([[x0, y0], [x0 + side, y0], [x0 + side, y0 + side], [x0, y0 + side], [x0, y0]], k.ink, 2);
      k.ring(cx, cy, p.a * U, k.ink, 2);
      k.text("the end of the fibre, enlarged", cx, y0 + side + 24, { align: "center", c: k.soft, size: 16 });
      k.text("ring: edge of the core", x0 + 10, y0 + 22, { size: 15 });
      /* ---- the light across the middle ---- */
      const P = k.plot({ x: 70, y: 232, w: 430, h: 232, xr: [-HALF, HALF], yr: [0, 1.15], xt: [-10, -5, 0, 5, 10], yt: [0, 0.5, 1], xl: "distance from the middle (µm)", yl: "light strength, level line through the middle" });
      k.box(P.X(-p.a), P.Y(1.15), P.X(p.a) - P.X(-p.a), P.Y(0) - P.Y(1.15), k.wash);
      k.line(Array.from({ length: 281 }, (_, i) => { const x = -HALF + i / 10; return [P.X(x), P.Y((p.t.at(Math.abs(x) / p.a)) ** 2)]; }), RED, 3.5);
      k.text("core", P.X(0), P.Y(1.15) + 16, { align: "center", size: 16 });
      k.foot(p.all.length + (p.all.length === 1 ? " pattern fits" : " patterns fit"), Math.round(100 * p.share) + "% of this one is in the core", "V = " + Vof(p.a, lam).toFixed(2));
    } });

  /* the first four patterns' shares for V from 1 to 6, worked out once */
  const CURVES = [[0, 1, "gold"], [1, 1, "cyan"], [2, 1, "soft"], [0, 2, "red"]].map(([l, m, c]) => {
    const pts = [];
    for (const V of [2.41, 2.43, 2.46, 3.84, 3.86, ...Array.from({ length: 51 }, (_, i) => 1 + i / 10)].sort((a, b) => a - b)) { const q = modes(V).find((p) => p.l === l && p.m === m); if (q) pts.push([V, share(q)]); }
    return [pts, c];
  });

  /* ---- fig2: two patterns together, red light in the 4.1 µm core ---- */
  const strip = canvas(400, 60), face = canvas(100, 100), LAM = 0.633, AC = 4.1, FAR = 2;      // FAR: millimetres of fibre shown
  let two = null;
  function setUp() {
    if (two) return two;
    const [p0, p1] = modes(Vof(AC, 633)), t0 = table(p0, 6), t1 = table(p1, 6);
    const power = (t, half) => { let v = 0; for (let i = 0; i <= 600; i++) { const r = 6 * i / 600; v += (t.at(r)) ** 2 * r; } return v * (half ? 0.5 : 1); };
    const c0 = 1 / Math.sqrt(power(t0, false)), c1 = 1 / Math.sqrt(power(t1, true)), most = c0 + c1 * 0.8;
    const b = (q) => 1 - (q.u / q.V) ** 2, dn = (b(p0) - b(p1)) * NA * NA / (2 * NGLASS), beat = LAM / dn / 1000;      // mm
    two = { beat, I: (x, y, z) => { const r = Math.hypot(x, y) / AC, c = r > 0 ? x / (r * AC) : 0, u = c0 * t0.at(r), v = c1 * t1.at(r) * c; return (u * u + v * v + 2 * u * v * Math.cos(2 * PI * z / beat)) / (most * most); } };
    return two;
  }
  const off = (z) => { const b = setUp().beat, f = (z / b) % 1; return 2 * PI * Math.min(f, 1 - f); };
  Lab("fig2", { h: 446, foot: true, label: "Two patterns of red light together in one core: the light along two millimetres of fibre, the end face at the chosen length, and each pattern's share in the core against V",
    say: (s) => "At " + (+s.z).toFixed(2) + " millimetres the light leans " + (Math.cos(2 * PI * s.z / setUp().beat) > 0.3 ? "one way." : Math.cos(2 * PI * s.z / setUp().beat) < -0.3 ? "the other way." : "neither way."),
    find: [["Find a length, past the first, at which the end of the fibre looks as it did at the start.", (s) => +s.z > 0.25 && off(+s.z) < 0.2]],
    controls: [{ name: "z", label: "Length", min: 0, max: FAR, step: 0.01, value: 0.13, show: (v) => (+v).toFixed(2) + " mm" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const q = setUp(), z = +s.z, X = (v) => 60 + 400 * v, Yc = 100, U = 6, HALFW = 10;
      k.text("red light in the 4.1 µm core, seen from the side", 60, 26, { bold: true, size: 17 });
      picture(k, strip, (x, y) => q.I((0.5 - y) * 2 * HALFW, 0, x * FAR), 60, Yc - HALFW * U, 800, 2 * HALFW * U);
      for (const g of [-1, 1]) k.line([[60, Yc + g * AC * U], [860, Yc + g * AC * U]], k.ink, 1.5, [7, 5]);
      k.line([[X(z), Yc - 66], [X(z), Yc + 66]], k.ink, 3);
      for (const v of [0, 0.5, 1, 1.5, 2]) k.text(v + " mm", X(v), Yc + 86, { align: "center", c: k.soft, size: 15 });
      k.text("dashed: edges of the core", 860, Yc - 70, { align: "right", c: k.soft, size: 15 });
      picture(k, face, (x, y) => q.I((x - 0.5) * 2 * HALFW, (0.5 - y) * 2 * HALFW, z), 70, 222, 180, 180);
      k.ring(160, 312, AC * 9, k.ink, 2); k.line([[70, 222], [250, 222], [250, 402], [70, 402], [70, 222]], k.ink, 2);
      k.text("cut at the line", 160, 424, { align: "center", c: k.soft, size: 16 });
      /* ---- the shares against V ---- */
      const P = k.plot({ x: 360, y: 232, w: 500, h: 160, xr: [1, 6], yr: [0, 1], xt: [1, 2, 3, 4, 5, 6], yt: [0, 0.5, 1], xl: "V (grows with a thicker core or bluer light)", yl: "share of a pattern's light in the core" });
      CURVES.forEach(([pts, c]) => k.line(pts.map(([v, y]) => [P.X(v), P.Y(y)]), k[c], 2.5));
      const V = Vof(AC, 633); k.line([[P.X(V), P.Y(0)], [P.X(V), P.Y(1)]], k.soft, 1.5, [5, 5]);
      for (const [v, y, str, c] of [[1.55, 0.34, "1st", GOLD], [3.0, 0.24, "2nd", CYAN], [4.45, 0.33, "3rd", k.soft], [5.45, 0.22, "4th", RED]]) k.text(str, P.X(v), P.Y(y), { align: "center", c, size: 16, bold: true });
      k.foot("repeats every " + q.beat.toFixed(2) + " mm", "here: " + (Math.cos(2 * PI * z / q.beat) > 0.3 ? "leaning right" : Math.cos(2 * PI * z / q.beat) < -0.3 ? "leaning left" : "even"), "");
    } });
})();
