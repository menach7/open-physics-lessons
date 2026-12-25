(function () {
  "use strict";
  const C2 = 299792458 ** 2, UMEV = 931.494, H = 1.00782503, Nn = 1.00866492;
  /* name, protons, neutrons, mass of the atom in u (NIST) */
  const ATOMS = [["helium", 2, 2, 4.00260325], ["carbon", 6, 6, 12], ["iron", 26, 30, 55.93493633]];
  const parts = ([, Z, N]) => Z * H + N * Nn, missing = (a) => parts(a) - a[3], MEV = (a) => missing(a) * UMEV;
  const spaced = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const red = (k) => (parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230");

  /* ---- fig1: the balance ---- */
  Lab("fig1", { h: 420, foot: true, animate: true,
    label: "A balance. On the left the loose parts of an atom: hydrogen atoms and neutrons. On the right the same parts, which can be joined into one atom; then light flies off and that pan rises",
    say: (s) => { const a = ATOMS[s.a]; return a[1] + " hydrogen atoms and " + a[2] + " neutrons weigh " + parts(a).toFixed(5) + " atomic mass units. " + (s.joined ? "Joined into one " + a[0] + " atom they weigh " + a[3].toFixed(5) + ": " + missing(a).toFixed(5) + " is missing." : "They are not yet joined, and the balance is level."); },
    find: [["Join them. Which side is lighter now?", (s) => s.joined],
      ["Work out the energy that left, and set your answer to it.", (s) => s.joined && Math.abs(+s.E - MEV(ATOMS[s.a])) <= 1]],
    controls: [{ name: "a", label: "Atom", options: ["helium", "carbon", "iron"], value: 0 },
      { label: "join them, or take apart", press: (s) => { s.joined = !s.joined; s.t0 = null; } },
      { name: "E", label: "Your answer", min: 0, max: 600, step: 1, value: 0, show: (v) => v + " MeV" }],
    change: (s, name) => { if (name === "a" || name === "") { s.joined = false; s.t0 = null; } },
    draw(k, s, t) {
      const a = ATOMS[s.a], [nm, Z, N] = a;
      if (s.joined && s.t0 == null) s.t0 = t;
      const u = s.joined ? Math.min(1, Math.max(0, t - s.t0) / 1.2) : 0, tip = 34 * u * u * (3 - 2 * u);
      const piv = [450, 96], arm = 232, L = [piv[0] - arm, piv[1] + tip], R = [piv[0] + arm, piv[1] - tip], drop = 196;
      /* the balance */
      k.line([[450, 96], [450, 372]], k.soft, 8); k.line([[400, 374], [500, 374]], k.soft, 10);
      k.line([L, R], k.ink, 7); k.dot(piv[0], piv[1], 9, k.ink);
      for (const [x, y] of [L, R]) { k.dot(x, y, 6, k.ink); k.line([[x - 118, y + drop], [x, y], [x + 118, y + drop]], k.soft, 1.5); k.line([[x - 122, y + drop], [x + 122, y + drop]], k.ink, 6); }
      /* loose parts, laid in rows on a pan */
      const loose = (cx, base) => {
        const n = Z + N, per = n > 20 ? 10 : n > 6 ? 6 : 4, gap = n > 20 ? 22 : 34, r = n > 20 ? 6 : 9;
        for (let i = 0; i < n; i++) {
          const row = Math.floor(i / per), col = i % per, inRow = Math.min(per, n - row * per), x = cx + (col - (inRow - 1) / 2) * gap, y = base - r - 8 - row * gap * 0.82;
          if (i < Z) { k.ring(x, y, r + 4, k.cyan, 1); k.dot(x, y, r, red(k)); k.dot(x + r + 4, y, 2.2, k.cyan); }
          else { k.dot(x, y, r, k.paper); k.ring(x, y, r, k.ink, 2); }
        }
      };
      loose(L[0], L[1] + drop);
      const base = R[1] + drop;
      if (u < 0.5) loose(R[0], base);
      else {
        const c = [R[0], base - 58];
        k.ring(c[0], c[1], 52, k.cyan, 1.5, [5, 5]);
        Lab.parts.nucleus(k, c[0], c[1], Z, N, n3r(Z + N));
      }
      /* the light that leaves */
      if (s.joined) {
        const far = 40 + 100 * Math.min(1, Math.max(0, t - s.t0) / 1.6);
        for (const deg of [38, 14, -10]) {
          const c = Math.cos(deg * Math.PI / 180), q = -Math.sin(deg * Math.PI / 180), o = [R[0] + 56 * c, base - 58 + 56 * q];
          const wave = Array.from({ length: 40 }, (_, i) => { const d = far - 40 + i, w = 6 * Math.sin(i / 3); return [o[0] + d * c - w * q, o[1] + d * q + w * c]; });
          k.line(wave, k.gold, 2.5);
          const e = wave[wave.length - 1]; k.arrow(e[0], e[1], e[0] + 12 * c, e[1] + 12 * q, k.gold, 2.5);
        }
        k.text("light: energy leaving", 886, 28, { c: k.gold, bold: true, size: 17, align: "right" });
      }
      k.text("the parts, loose", L[0], L[1] + drop + 28, { align: "center" });
      k.text(parts(a).toFixed(5) + " u", L[0], L[1] + drop + 56, { align: "center", bold: true, size: 22 });
      k.text(s.joined ? "one " + nm + " atom" : "the same parts", R[0], base + 28, { align: "center" });
      k.text((s.joined ? a[3] : parts(a)).toFixed(5) + " u", R[0], base + 56, { align: "center", bold: true, size: 22 });
      k.text(Z + " hydrogen atoms, " + N + " neutrons", 16, 28, { c: k.soft, size: 17 });
      k.foot(s.joined ? "missing: " + missing(a).toFixed(5) + " u" : "level: join them", "1 u of mass is 931.5 MeV", "your answer: " + s.E + " MeV");
    } });
  const n3r = (n) => (n > 20 ? 8 : n > 6 ? 11 : 15);

  /* ---- fig2: what share of the weight can be had ---- */
  /* share of the mass that leaves as energy: coal with its oxygen (393.5 kJ for 44 g), uranium-235 (200 MeV), hydrogen to helium (26.7 MeV), matter with antimatter */
  const FUELS = [["coal, burning (with its oxygen)", 393.5e3 / 0.044 / C2, "1 in 10 000 million"], ["uranium, splitting", 200 / (235.04 * UMEV), "0.09%"],
    ["hydrogen, joining to helium", 26.73 / (4 * H * UMEV), "0.71%"], ["matter meeting antimatter", 1, "all of it"]];
  const DAY = 1e6;      // the town: a million kWh each day
  const kwh = (s) => 10 ** +s.g * 1e-3 * FUELS[s.p][1] * C2 / 3.6e6;
  const round2 = (v) => +v.toPrecision(2);
  const words = (v) => (v >= 1e12 ? spaced(round2(v / 1e12)) + " million million" : v >= 1e9 ? round2(v / 1e9) + " thousand million" : v >= 1e6 ? round2(v / 1e6) + " million" : v >= 100 ? spaced(round2(v)) : v >= 0.01 ? String(round2(v)) : "under 0.01");
  const weight = (g) => (g >= 1e6 ? spaced(round2(g / 1e6)) + " tonnes" : g >= 1000 ? spaced(round2(g / 1000)) + " kg" : g >= 1 ? round2(g) + " g" : round2(g * 1000) + " mg");
  /* coal is 12 of the 44 parts that burn, its oxygen 32: both in the unit the whole amount is given in */
  const split = (g) => { const u = g >= 1e6 ? 1e6 : g >= 1000 ? 1000 : g >= 1 ? 1 : 0.001; return " (" + spaced(round2(g * 12 / 44 / u)) + " of coal, " + spaced(round2(g * 32 / 44 / u)) + " of oxygen)"; };
  Lab("fig2", { h: 380, foot: true, label: "Bars on a scale of ten times steps for the share of the mass that leaves as energy: burning coal, splitting uranium, joining hydrogen and matter meeting antimatter",
    say: (s) => { const m = weight(10 ** +s.g), d = words(kwh(s) / DAY); return [m + " of coal with its oxygen, burned,", m + " of uranium, split,", m + " of hydrogen, joined to helium,", m + " of matter and antimatter, meeting,"][s.p] + " gives " + words(kwh(s)) + " kilowatt hours. That runs the town for " + d + (d === "1" ? " day." : " days."); },
    find: [["Run the town for one day on uranium.", (s) => s.p === 1 && Math.abs(kwh(s) / DAY - 1) < 0.1],
      ["Now run it for one day on coal.", (s) => s.p === 0 && Math.abs(kwh(s) / DAY - 1) < 0.1]],
    controls: [{ name: "p", label: "Fuel", options: ["coal", "uranium", "hydrogen", "antimatter"], value: 1 },
      { name: "g", label: "Amount", min: -2, max: 9, step: 0.01, value: 0, show: (v) => weight(10 ** +v) }],
    draw(k, s) {
      const x0 = 320, x1 = 860, X = (v) => x0 + (Math.log10(v) + 11) / 11 * (x1 - x0);
      k.text("share of the mass that leaves as energy (each line: a thousand times more)", 16, 28, { bold: true, size: 19 });
      for (const [e, label] of [[-9, "1 in 1 000 million"], [-6, "1 in a million"], [-3, "1 in 1 000"], [0, "all"]]) { k.line([[X(10 ** e), 50], [X(10 ** e), 300]], k.line_, 1); k.text(label, X(10 ** e), 324, { c: k.soft, size: 15, align: e === 0 ? "right" : "center" }); }
      FUELS.forEach(([label, share, said], i) => {
        const y = 66 + i * 60, on = i === s.p;
        k.text(label, x0 - 14, y + 20, { align: "right", size: 17, bold: on, c: on ? k.ink : k.soft });
        k.box(x0, y, X(share) - x0, 28, on ? red(k) : k.soft, on ? 0.9 : 0.35);
        const inside = X(share) > 640;
        k.text(said, inside ? X(share) - 10 : X(share) + 10, y + 20, { c: inside && on ? k.paper : k.ink, size: 17, align: inside ? "right" : "left", bold: on });
      });
      k.line([[x0, 50], [x0, 300]], k.soft, 2);
      k.text("The town uses a million kWh each day.", 16, 362, { c: k.soft, size: 17 });
      const days = kwh(s) / DAY;
      k.foot(weight(10 ** +s.g) + (s.p === 0 ? split(10 ** +s.g) : "") + " gives " + words(kwh(s)) + " kWh", "the town runs for " + words(days) + (days > 0.95 && days < 1.05 ? " day" : " days"));
    } });
})();
