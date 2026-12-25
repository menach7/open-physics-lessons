(function () {
  "use strict";
  /* The formula with Rohlf's numbers, in MeV. Z protons, N neutrons. Each entry is for each part. */
  function shares(Z, N) {
    const A = Z + N;
    if (A < 2) return { glue: 0, push: 0, mix: 0, pair: 0, all: 0 };      // one part alone holds on to nothing
    const glue = 15.75 - 17.8 * A ** (-1 / 3), push = 0.711 * Z * (Z - 1) / A ** (4 / 3), mix = 23.7 * ((A - 2 * Z) / A) ** 2;
    const pair = (Z % 2 === 0 && N % 2 === 0 ? 11.18 : Z % 2 && N % 2 ? -11.18 : 0) / A ** 1.5;
    return { glue, push, mix, pair, all: glue - push - mix + pair };
  }
  const NAMES = "hydrogen helium lithium beryllium boron carbon nitrogen oxygen fluorine neon sodium magnesium aluminium silicon phosphorus sulfur chlorine argon potassium calcium scandium titanium vanadium chromium manganese iron cobalt nickel copper zinc gallium germanium arsenic selenium bromine krypton rubidium strontium yttrium zirconium niobium molybdenum technetium ruthenium rhodium palladium silver cadmium indium tin antimony tellurium iodine xenon caesium barium lanthanum cerium praseodymium neodymium promethium samarium europium gadolinium terbium dysprosium holmium erbium thulium ytterbium lutetium hafnium tantalum tungsten rhenium osmium iridium platinum gold mercury thallium lead bismuth polonium astatine radon francium radium actinium thorium protactinium uranium neptunium plutonium americium curium berkelium californium einsteinium fermium".split(" ");
  const name = (Z, N) => NAMES[Z - 1] + "-" + (Z + N);
  const num = (v, d = 1) => (Math.abs(v) < 0.05 ? 0 : v).toFixed(d).replace("-", "−");
  const many = (n, one) => n + " " + one + (n === 1 ? "" : "s");

  /* ---- fig1: build a nucleus ---- */
  Lab("fig1", { split: 409, h: 430, foot: true, label: "On the left a nucleus built of the chosen protons and neutrons. On the right bars for the energy of the glue, and for what the push of the protons and an uneven mix take away, for each part",
    say: (s) => { const q = shares(+s.Z, +s.N); return name(+s.Z, +s.N) + ": " + many(+s.Z, "proton") + " and " + many(+s.N, "neutron") + ". For each part the glue gives " + num(q.glue) + " MeV, the push takes " + num(q.push) + ", the uneven mix takes " + num(q.mix) + ". " + (q.all > 0 ? "It holds with " + num(q.all) + " MeV for each part" + (q.pair >= 0.1 ? ", with " + num(q.pair) + " of that for pairs." : ".") : +s.Z + +s.N < 2 ? "One part alone has nothing to hold on to." : "It comes apart."); },
    find: [["Build one that holds with more than 8.8 MeV for each part.", (s) => shares(+s.Z, +s.N).all > 8.8],
      ["Take only protons, ten or more. What happens?", (s) => +s.N === 0 && +s.Z >= 10]],
    controls: [{ name: "Z", label: "Protons", min: 1, max: 100, step: 1, value: 6 }, { name: "N", label: "Neutrons", min: 0, max: 150, step: 1, value: 6 }],
    draw(k, s) {
      const Z = +s.Z, N = +s.N, A = Z + N, q = shares(Z, N), C = [182, 222];
      k.text(name(Z, N), 16, 28, { bold: true });
      k.text(many(Z, "proton") + ", " + many(N, "neutron"), 16, 52, { c: k.soft, size: 17 });
      k.ring(C[0], C[1], 150, k.ink, 2);
      Lab.parts.nucleus(k, C[0], C[1], Z, N, 17);
      k.text("enlarged about a million million times", C[0], 396, { c: k.soft, size: 16, align: "center" });
      k.dot(30, 415, 9, parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230"); k.text("proton", 46, 421, { c: k.soft, size: 16 });
      k.ring(130, 415, 9, k.ink, 2); k.text("neutron", 146, 421, { c: k.soft, size: 16 });

      const x0 = 420, U = 18, right = x0 + 24 * U;
      k.text("for each part, in MeV", x0, 28, { bold: true });
      for (let v = 0; v <= 24; v += 4) { k.line([[x0 + v * U, 56], [x0 + v * U, 366]], k.line_, 1); k.text(String(v), x0 + v * U, 390, { c: k.soft, size: 15, align: "center" }); }
      const row = (y, label, v, colour, from) => {      // a bar from `from` to `from` + v (v may be below zero: it goes back)
        k.text(label, x0 + 8, y - 8, { size: 18 });
        const a = x0 + from * U, b = x0 + (from + v) * U;
        if (Math.abs(b - a) > 0.5) k.box(Math.min(a, b), y, Math.abs(b - a), 26, colour, 0.85);
      };
      const glue = Math.max(0, q.glue);
      row(86, "glue between neighbours: " + num(glue), glue, k.violet, 0);
      row(160, "push of the protons takes: " + num(q.push), Math.min(q.push, 24), k.red, 0);
      row(234, "an uneven mix takes: " + num(q.mix), Math.min(q.mix, 24), k.gold, 0);
      row(326, A < 2 ? "one part alone: nothing to hold on to" : q.all > 0 ? "what is left holds it: " + num(q.all) + (q.pair >= 0.1 ? " (with " + num(q.pair) + " for pairs)" : q.pair <= -0.1 ? " (less " + num(-q.pair) + " for odd ones)" : "") : "nothing left: it comes apart", Math.max(0, Math.min(q.all, 24)), k.ink, 0);
      k.line([[x0, 286], [right, 286]], k.soft, 1.5, [4, 4]);
      k.line([[x0, 56], [x0, 366]], k.soft, 2);
      k.foot(A < 2 ? "one part alone" : q.all > 0 ? "holds with " + num(q.all) + " MeV for each part" : "it comes apart", name(Z, N), A > 1 && q.all > 0 ? "in all " + (q.all * A < 100 ? num(q.all * A) : Math.round(q.all * A)) + " MeV" : "");
    } });

  /* ---- fig2: the curve ---- */
  const best = (A) => {      // the formula without its small odd-and-even part, with as many protons as holds best
    const t = A ** (-1 / 3), Z = (4 * 23.7 + 0.711 * t) / (8 * 23.7 / A + 2 * 0.711 * t);
    return 15.75 - 17.8 * t - 0.711 * Z * (Z - 1) * t / A - 23.7 * ((A - 2 * Z) / A) ** 2;
  };
  /* measured, in MeV for each part, worked out from NIST's atomic masses (check.py does it again) */
  /* [parts, value, name, where the name stands: parts and MeV]. The three light ones stand under the curve, with a line to their dot. */
  const DOTS = [[4, 7.07, "helium-4", 24, 6.55], [12, 7.68, "carbon-12", 27, 7.15], [16, 7.98, "oxygen-16", 30, 7.75], [56, 8.79, "iron-56", 56, 9.2], [120, 8.50, "tin-120", 120, 8.9], [208, 7.87, "lead-208", 208, 8.27], [238, 7.57, "uranium-238", 232, 6.8]];
  Lab("fig2", { h: 420, foot: true, label: "A graph of the energy for each part against the number of parts, with measured points for seven nuclei. It rises steeply, peaks near sixty and falls slowly",
    say: (s) => "For a nucleus of " + s.A + " parts the formula gives " + num(best(+s.A)) + " MeV for each part.",
    find: [["Find the top of the curve.", (s) => Math.abs(+s.A - 61) <= 6]],
    controls: [{ name: "A", label: "Number of parts", min: 4, max: 250, step: 1, value: 16 }],
    draw(k, s) {
      const A = +s.A;
      const P = k.plot({ x: 70, y: 60, w: 790, h: 300, xr: [0, 250], yr: [4, 10], xl: "parts in the nucleus", yl: "energy that holds each part (MeV)", xt: [0, 50, 100, 150, 200, 250], yt: [4, 6, 8, 10] });
      P.curve((x) => (x < 4 ? NaN : best(x)), k.violet, 3.5, [], 600);
      for (const [a, v, label, at, up] of DOTS) {
        if (a < 20) k.line([[P.X(a), P.Y(v)], [P.X(at) - 3, P.Y(up) - 5]], k.soft, 1);
        k.dot(P.X(a), P.Y(v), 6, k.ink); k.text(label, P.X(at), P.Y(up), { c: k.soft, size: 16, align: a < 20 ? "left" : "center" });
      }
      /* both ways lead up */
      k.arrow(P.X(22), P.Y(5.6), P.X(58), P.Y(5.6), k.cyan, 4); k.text("joining light ones climbs", P.X(22), P.Y(5.6) + 28, { c: k.cyan, size: 17 });
      k.arrow(P.X(236), P.Y(5.6), P.X(130), P.Y(5.6), k.red, 4); k.text("splitting heavy ones climbs", P.X(236), P.Y(5.6) + 28, { c: k.red, size: 17, align: "right" });
      k.line([[P.X(A), 60], [P.X(A), 360]], k.gold, 1.5, [5, 5]);
      k.ring(P.X(A), P.Y(best(A)), 10, k.gold, 3.5);
      k.foot(num(best(A)) + " MeV for each part", A + " parts", "line: formula · dots: measured");
    } });
})();
