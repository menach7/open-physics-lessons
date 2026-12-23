(function () {
  "use strict";
  const A = [-5, 2], beta = (i, a) => [1.5 * Math.exp(-(a - 0.3) / 0.09), 2 * Math.exp(-(a - 0.3) / 0.11)][i];
  const level = (i, q, N, a) => A[i] + 2 * beta(i, a) * Math.cos(Math.PI * q / (N + 1));
  /* Figure 1: a rod in a lamp's circuit, and the atoms inside it. The numbers:
     copper: 8.34e28 free electrons per cubic metre (OpenStax, University Physics, volume 2, section 9.2), resistivity 1.68e-8 ohm m;
     glass: resistivity 1e11 ohm m or more (both resistivities as in Wikipedia, "Electrical resistivity and conductivity");
     silicon, pure, at a temperature of T kelvin, below 700 K: F. J. Morin and J. P. Maita, Phys. Rev. 96, 28 (1954), give
     n p = 1.5e33 T^3 exp(-1.21 eV / kT) per cm^6, so n = 3.87e16 T^1.5 exp(-1.21 eV / 2kT) free electrons per cm^3 (and as many
     holes), and mobilities that fall as T^-2.6 for electrons and T^-2.3 for holes. Their values at 300 K, 1400 and 450 cm^2/Vs,
     are from the Ioffe Institute's data on silicon. */
  const NI = 3.87e16, EG = 1.21, KB = 8.617333e-5, MU = [1400, 450], FALL = [2.6, 2.3], CHARGE = 1.602e-19, SI = 8 / 5.431e-8 ** 3;      // SI: silicon atoms per cm^3
  const RHO = [1.68e-8, 1e11];                                                                // ohm m: copper, glass
  const VOLTS = 6, LAMP = 60, LONG = 0.05, THICK = 0.005;                                     // the battery; the lamp, ohms; the rod, m
  const carriers = (T) => NI * T ** 1.5 * Math.exp(-EG / (2 * KB * T));                        // per cm^3, T in kelvin
  const rho = (s) => (s.m < 2 ? RHO[s.m] : 0.01 / (CHARGE * carriers(s.c + 273) * (MU[0] * ((s.c + 273) / 300) ** -FALL[0] + MU[1] * ((s.c + 273) / 300) ** -FALL[1])));      // s.c: °C
  const current = (s) => VOLTS / (LAMP + rho(s) * LONG / (Math.PI * THICK * THICK / 4));      // amperes
  const glow = (s) => Math.max(0, Math.min(1, (current(s) - 0.01) / 0.06));                    // dark up to 10 mA, full from 70 mA
  const NAMES = ["Copper", "Glass", "Silicon"];
  const reads = (s) => { const I = current(s); if (s.m === 1) return "0 A"; if (I < 1e-3) return Number((I * 1e6).toPrecision(I < 1e-5 ? 1 : 2)) + " µA"; return (I < 0.01 ? (I * 1000).toFixed(1) : Math.round(I * 1000)) + " mA"; };
  const many = (s) => { const n = SI / carriers(s.c + 273), [unit, word] = n >= 1e12 ? [1e12, " thousand billion"] : n >= 1e9 ? [1e9, " billion"] : [1e6, " million"], v = n / unit; return Number(v.toPrecision(v < 2 ? 2 : 1)) + word; };      // atoms for each free electron, in words
  const state = (s) => (glow(s) < 0.1 ? "The lamp stays dark." : glow(s) < 0.75 ? "The lamp glows dully." : "The lamp is bright.");

  /* The atoms of silicon and of glass, in ångström around the middle of the circle. Each net: atoms [x, y, kind], bonds [i, j]. */
  const U = 24, REACH = 9.5;
  /* Silicon (diamond structure, a = 5.431 Å) seen along a face diagonal: pairs of atoms on a centred rectangle, every bond shown. */
  const silicon = (() => {
    const a = 5.431, dx = a / (2 * Math.SQRT2), dy = a / 2, atoms = [], bonds = [], id = new Map();
    for (let q = -5; q <= 5; q++) for (let p = -8; p <= 8; p++) if ((p + q) % 2 === 0 && Math.hypot(p * dx, q * dy) < REACH) {
      id.set(p + "," + q, atoms.length); const x = p * dx, y = q * dy + a / 8; atoms.push([x, y, "Si"], [x, y - a / 4, "Si"]); bonds.push([atoms.length - 2, atoms.length - 1]);
    }
    for (const [key, i] of id) { const [p, q] = key.split(",").map(Number); for (const s of [-1, 1]) { const j = id.get(p + s + "," + (q + 1)); if (j !== undefined) bonds.push([i, j + 1]); } }
    return { atoms, bonds };
  })();
  /* Glass, drawn flat: a net in which each silicon is tied to three oxygens here (the fourth bond points out of the picture) and
     each oxygen joins two silicons, in rings of different sizes. Si to O 1.61 Å, bent at the oxygen (144°). */
  const glass = (() => {
    const d = 3.06, P = [], near = [];
    for (let q = -6; q <= 6; q++) for (let p = -8; p <= 8; p++) for (const up of [0, 1]) { const x = d * Math.sqrt(3) * (p + q / 2), y = d * 1.5 * q + up * d; if (Math.hypot(x, y) < REACH + 5) P.push([x, y]); }
    P.forEach((a, i) => near.push(P.map((b, j) => j).filter((j) => j !== i && Math.hypot(P[j][0] - a[0], P[j][1] - a[1]) < d * 1.1)));
    const fixed = P.map((a, i) => near[i].length < 3 || Math.hypot(...a) > REACH + 2);
    for (const [u, v] of [[-5.5, 3], [-0.5, -5.5], [-1.5, 1], [-3.5, -0.5], [3.5, -3.5], [-1, -2.5]]) {      // turn a few bonds: rings of 5 and 7
      let best = null; P.forEach((a, i) => near[i].forEach((j) => { const far = Math.hypot((a[0] + P[j][0]) / 2 - u, (a[1] + P[j][1]) / 2 - v); if (!fixed[i] && !fixed[j] && near[i].length === 3 && near[j].length === 3 && (!best || far < best[0])) best = [far, i, j]; }));
      const [, i, j] = best, mx = (P[i][0] + P[j][0]) / 2, my = (P[i][1] + P[j][1]) / 2, ax = -(P[j][1] - P[i][1]) / 2, ay = (P[j][0] - P[i][0]) / 2;
      const four = [...near[i].filter((n) => n !== j), ...near[j].filter((n) => n !== i)]; if (new Set(four).size < 4) continue;
      P[i] = [mx - ax, my - ay]; P[j] = [mx + ax, my + ay]; four.sort((m, n) => ((P[m][0] - mx) * ax + (P[m][1] - my) * ay) - ((P[n][0] - mx) * ax + (P[n][1] - my) * ay));
      for (const n of four) near[n] = near[n].filter((m) => m !== i && m !== j);
      near[i] = [four[0], four[1], j]; near[j] = [four[2], four[3], i]; near[four[0]].push(i); near[four[1]].push(i); near[four[2]].push(j); near[four[3]].push(j);
    }
    for (let step = 0; step < 300; step++) P.forEach((a, i) => {                                 // let the bonds settle
      if (fixed[i]) return; let fx = 0, fy = 0;
      const pull = (j, want, hard) => { const x = P[j][0] - a[0], y = P[j][1] - a[1], r = Math.hypot(x, y) || 1; fx += hard * (r - want) * x / r; fy += hard * (r - want) * y / r; };
      near[i].forEach((j) => { pull(j, d, 0.2); near[j].forEach((n) => { if (n !== i) pull(n, d * Math.sqrt(3), 0.02); }); });
      P.forEach((b, j) => { if (j !== i && !near[i].includes(j) && Math.hypot(b[0] - a[0], b[1] - a[1]) < 4.2) pull(j, 4.2, 0.08); });      // keep strangers apart
      P[i] = [a[0] + fx, a[1] + fy];
    });
    const atoms = P.map(([x, y]) => [x, y, "Si"]), bonds = [];
    near.forEach((list, i) => list.forEach((j) => { if (j < i) return; const x = P[j][0] - P[i][0], y = P[j][1] - P[i][1], r = Math.hypot(x, y), side = (i * 7 + j * 3) % 2 ? 0.5 : -0.5; atoms.push([(P[i][0] + P[j][0]) / 2 - y / r * side, (P[i][1] + P[j][1]) / 2 + x / r * side, "O"]); bonds.push([i, atoms.length - 1], [atoms.length - 1, j]); }));
    return { atoms, bonds };
  })();
  const KIND = { Si: [0.5, "#8d96ab"], O: [0.38, "#cf6a62"] };

  const X = 558, Y = 250, R = 170;                                                            // the enlarged circle
  const way = [[123, 420], [60, 420], [60, 108], [304, 108], [304, 420], [217, 420]];         // electrons: from the battery's minus end, round, to its plus end

  function inside(k, s) {
    if (s.m === 0) {
      const m = Lab.parts.copper, at = Lab.parts.atoms(k, m, X - R - 40, X + R, Y, R, U), P = 2 * R + 60;
      at.forEach(([x, y], n) => {                                                             // each jiggles about, and all drift down, towards the plus end
        const a = 2.4 * n, b = 1.1 + 0.37 * (n % 5), u = x + m.layer * U * (0.5 + 0.45 * Math.sin(b * s.t + a)), v = y + m.row * U * 0.4 * Math.sin(1.3 * b * s.t + 2 * a);
        Lab.parts.electron(k, u, Y - P / 2 + (((v - Y + P / 2 + 22 * s.t) % P) + P) % P);
      });
      return;
    }
    const net = s.m === 1 ? glass : silicon, shake = s.m === 2 ? 1.8 * Math.sqrt((s.c + 273) / 300) : 0;      // silicon's atoms shake more the hotter they are
    const at = net.atoms.map(([x, y], n) => [X + U * x + shake * Math.sin(7 * s.t + 2.4 * n), Y + U * y + shake * Math.cos(6 * s.t + 3.9 * n)]);
    for (const [i, j] of net.bonds) k.line([at[i], at[j]], k.soft, 4);
    net.atoms.forEach(([, , kind], i) => Lab.parts.atom(k, ...at[i], KIND[kind][0] * U, KIND[kind][1]));
    net.bonds.forEach(([i, j], n) => {                                                        // two electrons in every bond, quivering where they are
      const [a, b] = [at[i], at[j]], x = b[0] - a[0], y = b[1] - a[1], r = Math.hypot(x, y), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      for (const off of s.m === 2 && Math.abs(net.atoms[j][0] - net.atoms[i][0]) < 0.01 ? [-14, -6, 6, 14] : [-5, 5]) Lab.parts.electron(k, mx - y / r * off + 1.2 * Math.sin(5 * s.t + n + off), my + x / r * off + 1.2 * Math.cos(4 * s.t + 2 * n));
    });
  }

  /* The set-up: a battery, a lamp, a current meter, and the rod clamped into a gap. */
  function circuit(k, s) {
    const g = glow(s), rod = [Lab.parts.copper.c, "#9fd3e6", "#6f7687"][s.m];
    k.line(way.slice(0, 4).concat([[304, 186]]), k.soft, 3); k.line([[304, 330], [304, 420], [217, 420]], k.soft, 3);
    const body = [[292, 200], [316, 200], [316, 316], [292, 316]]; k.area(body, rod, s.m === 1 ? 0.55 : 1); k.line([...body, body[0]], k.ink, 2);
    for (const y of [186, 314]) k.area([[286, y], [322, y], [322, y + 16], [286, y + 16]], k.ink, 1);                         // the clamps
    if (current(s) > 0.001) { const len = way.slice(1).map((q, i) => Math.hypot(q[0] - way[i][0], q[1] - way[i][1])), all = len.reduce((a, b) => a + b, 0);      // below 1 mA nothing would be seen to move
      for (let i = 0; i < 18; i++) { let d = ((s.q * 0.06 + i / 18) % 1) * all, j = 0; while (d > len[j]) d -= len[j++]; const x = way[j][0] + (way[j + 1][0] - way[j][0]) * d / len[j], y = way[j][1] + (way[j + 1][1] - way[j][1]) * d / len[j]; if (!(x > 290 && y > 184 && y < 332)) k.dot(x, y, 5, k.violet); } }
    const ball = (x, y, r) => Array.from({ length: 33 }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / 32), y + r * Math.sin(2 * Math.PI * i / 32)]);
    if (g > 0) for (const [r, a] of [[74, 0.1], [56, 0.16], [42, 0.3]]) k.area(ball(170, 108, 32 + (r - 32) * g), k.gold, a * g);
    k.area(ball(170, 108, 32), k.paper); if (g > 0) k.area(ball(170, 108, 32), k.gold, 0.55 * g); k.ring(170, 108, 32, k.ink, 2.5);
    k.line([[138, 108], [153, 108], [160, 94], [167, 122], [174, 94], [181, 122], [187, 108], [202, 108]], g > 0 ? k.ink : k.soft, 2.5);
    Lab.parts.battery(k, 170, 420, VOLTS + " V"); Lab.parts.battery(k, 60, 262, reads(s));
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o });
    name("lamp", 170, 30); name("current", 116, 268, { align: "left" }); name("battery", 170, 462); name("−", 112, 394, { c: k.ink, bold: true, size: 22 }); name("+", 228, 394, { c: k.ink, bold: true, size: 22 });
    name((s.m === 2 ? "pure silicon" : NAMES[s.m].toLowerCase()) + " rod", 280, 320, { align: "right", c: k.ink, bold: true }); name(s.m === 2 ? "in clamps, at " + s.c + " °C" : "in clamps", 280, 344, { align: "right" });
    k.text(state(s), 170, 500, { align: "center", bold: true });
    k.text(s.m === 0 ? "Its electrons are free to drift." : s.m === 1 ? "No electron is free to move." : glow(s) < 0.1 ? "Too few free electrons." : "Heat has freed many electrons.", 170, 526, { align: "center", c: k.soft, size: 18 });
    Lab.parts.frame(k, [290, 236, 318, 268], [X - R * 0.5, Y - R * 0.866], [X - R * 0.5, Y + R * 0.866]);
  }

  /* The energy ladder of the rod's stuff: gaps to scale, 28 units for one electronvolt; the bands' own widths are not. */
  function ladder(k, s) {
    const x0 = 752, x1 = 892, mid = (x0 + x1) / 2, top = 400, gap = [0, 9, 1.12][s.m] * 28;
    k.box(x0, 40, x1 - x0, 450, k.paper); k.line([[x0, 40], [x1, 40], [x1, 490], [x0, 490], [x0, 40]], k.soft, 1.5);
    const band = (y0, y1, full) => { const q = [[x0 + 12, y0], [x1 - 12, y0], [x1 - 12, y1], [x0 + 12, y1]]; if (full) k.area(q, k.violet, 0.5); k.line([...q, q[0]], k.ink, 1.5); };
    const word = (str, y, o) => k.text(str, mid, y, { align: "center", size: 18, ...o });
    k.text("energy ladder", mid, 28, { align: "center", bold: true, size: 19 });
    band(top, 470, true); word("full", 442, { bold: true });
    if (!s.m) { band(330, top, false); word("empty", 372); word("one band,", 280, { c: k.soft }); word("half full", 304, { c: k.soft }); return; }
    band(top - gap - 70, top - gap, false); word("empty", top - gap - 28);
    word(s.m === 1 ? "gap 9 eV" : "gap 1.1 eV", top - gap / 2 + 6, { bold: true });
  }

  Lab("fig1", { h: 540, animate: true, label: "A rod of copper, glass or silicon in a lamp's circuit, and the atoms inside it",
    say: (s) => [
      "Copper rod. The lamp is bright: " + reads(s) + ". In the copper each atom has given one electron to the whole rod, and they drift towards the battery's plus end. Its ladder: one band, half full.",
      "Glass rod. The lamp stays dark: less than a millionth of a millionth of an ampere. Silicon and oxygen atoms in an irregular net. Every electron is held in a bond. Its ladder: a full band, a gap of about 9 electronvolts, an empty band.",
      "Pure silicon rod at " + s.c + " degrees Celsius. " + state(s) + " The current is " + reads(s).replace("µA", "microamperes").replace("mA", "milliamperes") + ". There is one free electron for every " + many(s) + " atoms, so none shows in a patch this small. The atoms shake, more when hotter. Its ladder: a full band, a gap of 1.1 electronvolts, an empty band."][s.m],
    find: [["Light the lamp with the silicon rod.", (s) => s.m === 2 && glow(s) >= 0.75]],
    controls: [{ name: "m", label: "Rod", options: NAMES, value: 0 }, { name: "c", label: "Temperature of the rod", min: 27, max: 427, step: 10, value: 27, when: (s) => s.m === 2, show: (v) => v + " °C" }],
    init(s) { s.t = 0; s.q = 0; },
    step(s, dt) { s.t += dt; s.q += dt * current(s) / 0.1; },      // q: how far the wire's electrons have gone, at the current's own rate
    draw(k, s) {
      circuit(k, s);
      k.dot(X, Y, R, k.paper); k.g.save(); k.g.beginPath(); k.g.arc(X, Y, R, 0, 7); k.g.clip(); inside(k, s); k.g.restore(); k.ring(X, Y, R, k.ink, 3);
      k.text(NAMES[s.m].toLowerCase() + ", enlarged", X, 452, { align: "center", bold: true, size: 19 });
      const under = [["one free electron from each atom,", "all drifting down, towards +"], ["silicon (grey) and oxygen (red)", "electrons held in the bonds"], ["one free electron for every", s.m === 2 ? many(s) + " atoms" : ""]][s.m];
      under.forEach((line, i) => k.text(line, X, 478 + 25 * i, { align: "center", c: k.soft, size: 18 }));
      ladder(k, s);
    } });

  Lab("fig2", { h: 520, label: "Levels of a row of atoms spread into bands",
    say: (s) => { const gap = A[1] - 2 * beta(1, s.a) - A[0] - 2 * beta(0, s.a); return s.N + (s.N === 1 ? " atom" : " atoms " + s.a.toFixed(3) + " nanometres apart") + ", " + (s.e ? "two electrons" : "one electron") + " from each. " + (s.N === 1 ? "Two sharp levels. " : "Each sharp level has become " + s.N + ". ") + (s.N < 8 ? "Too few atoms to call it a solid." : !s.e ? "The lower band is half full, so it conducts." : gap > 0 ? "The lower band is full, with a gap of " + gap.toFixed(1) + " electronvolts above it. It does not conduct." : "The two bands overlap, so it conducts."); },
    find: [["Build an insulator with a gap of more than 5 eV.", (s) => s.N >= 8 && s.e && A[1] - 2 * beta(1, s.a) - A[0] - 2 * beta(0, s.a) > 5], ["Make a solid conduct with two electrons from each atom.", (s) => s.N >= 8 && s.e && A[1] - 2 * beta(1, s.a) < A[0] + 2 * beta(0, s.a)]],
   
    controls: [{ name: "e", label: "Electrons from each atom", options: ["One", "Two"], value: 0 },
      { name: "N", label: "Atoms", min: 1, max: 40, step: 1, value: 1 }, { name: "a", label: "Spacing", min: 0.24, max: 0.7, step: 0.005, value: 0.4, show: (v) => v.toFixed(3) + " nm" }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 480, h: 380, xr: [0.24, 0.7], yr: [-12, 10], xl: "distance between atoms (nm)", yl: "energy (eV)", xt: [0.3, 0.4, 0.5, 0.6, 0.7], yt: [-10, -5, 0, 5, 10] });
      for (const i of [0, 1]) for (let q = 1; q <= s.N; q++) p.curve((a) => level(i, q, s.N, a), i ? k.cyan : k.violet, s.N > 12 ? 1 : 2, [], 120);
      k.line([[p.X(s.a), 50], [p.X(s.a), 430]], k.ink, 2, [6, 5]);
      const all = [0, 1].flatMap((i) => Array.from({ length: s.N }, (_, q) => level(i, q + 1, s.N, s.a))).sort((a, b) => a - b), full = s.N * (s.e + 1);
      all.forEach((E, i) => { const n = Math.max(0, Math.min(2, full - 2 * i)); k.line([[620, p.Y(E)], [820, p.Y(E)]], n ? k.red : k.soft, n ? (s.N > 12 ? 3 : 5) : 1.5); });
      k.text("filled", 830, p.Y(all[0]) + 6, { size: 17 }); k.text("empty", 830, p.Y(all[all.length - 1]) + 6, { size: 17, c: k.soft });
      const bottom2 = A[1] - 2 * beta(1, s.a), top1 = A[0] + 2 * beta(0, s.a), metal = s.e === 0 || bottom2 < top1;
      k.text(s.N < 8 ? "Too few atoms to call it a solid" : metal ? "Free places right above: it conducts" : "Full band, gap of " + (bottom2 - top1).toFixed(1) + " eV: it does not", 450, 508, { align: "center", bold: true, size: 22 });
    } });

  Lab("fig3", { h: 430, label: "Share of electrons that heat lifts across a gap",
    say: (s) => "At " + s.T + " kelvin, heat lifts one electron in ten to the power " + [["germanium", 0.66], ["silicon", 1.12], ["diamond", 5.5]].map(([n, g]) => (g / (2 * 8.61733e-5 * s.T) / Math.LN10).toFixed(1) + " in " + n).join(", ") + ".",
    find: [["Find the temperature at which silicon lifts one electron in a million.", (s) => Math.abs(1.12 / (2 * 8.61733e-5 * s.T) / Math.LN10 - 6) < 0.15]],
   
    controls: [{ name: "T", label: "Temperature", min: 100, max: 1000, step: 10, value: 300, show: (v) => v + " K" }],
    draw(k, s) {
      const lg = (g) => -g / (2 * 8.61733e-5 * s.T) / Math.LN10, p = k.plot({ x: 80, y: 50, w: 560, h: 300, xr: [0, 10], yr: [-80, 0], xl: "gap (eV)", yl: "share lifted across, as a power of ten", xt: [0, 2, 4, 6, 8, 10], yt: [-80, -60, -40, -20, 0] });
      p.curve(lg);
      [["Germanium", 0.66], ["Silicon", 1.12], ["Diamond", 5.5], ["Silica glass", 9]].forEach(([n, g], i) => {
        if (lg(g) > -80) k.dot(p.X(g), p.Y(lg(g)), 7); k.text(n, 670, 90 + 62 * i, { bold: true }); k.text("1 in 10 to the " + (-lg(g)).toFixed(lg(g) > -20 ? 1 : 0), 670, 114 + 62 * i, { c: k.soft, size: 18 });
      });
    } });
})();
