(function () {
  "use strict";
  function psi(n, x) { let a = Math.PI ** -0.25 * Math.exp(-x * x / 2), b = Math.SQRT2 * x * a; if (!n) return a; for (let j = 1; j < n; j++) [a, b] = [b, Math.sqrt(2 / (j + 1)) * x * b - Math.sqrt(j / (j + 1)) * a]; return b; }
  function beyond(n) { const e = Math.sqrt(2 * n + 1); let out = 0; for (let x = e + 0.005; x < e + 8; x += 0.01) out += 2 * psi(n, x) ** 2 * 0.01; return out; }
  const u = 1.66054e-27, hb = 1.054572e-34, M = [["Hydrogen", 0.504, 4161, 74.1], ["Hydrogen chloride", 0.980, 2886, 127.5], ["Carbon monoxide", 6.860, 2143, 112.8], ["Iodine", 63.45, 213.3, 266.6]];     // reduced mass, step in 1/cm, length in pm
  const jit = (m) => 1e12 * Math.sqrt(hb / (2 * m[1] * u * 2 * Math.PI * 2.997925e10 * m[2]));      // the tremble on the lowest step, pm

  const smear = Object.assign(document.createElement("canvas"), { width: 221, height: 1 });
  Lab("fig1", { h: 520, label: "Hydrogen chloride, two atoms on a spring, and its steps",
    say: (s) => "Step " + s.n + ", energy " + (s.n + 0.5) + " times the size of a step. The chance has " + (s.n + 1) + (s.n ? " humps." : " hump, highest in the middle.") + " The particle is beyond the ends of an ordinary swing " + (100 * beyond(s.n)).toFixed(0) + " percent of the time. In hydrogen chloride the hydrogen then trembles by " + (jit(M[1]) * Math.sqrt(2 * s.n + 1)).toFixed(1) + " picometres.",
    find: [["Find the step with exactly four places where it is never found.", (s) => s.n === 4], ["Bring the time spent beyond the ends below 6%.", (s) => beyond(s.n) < 0.06]],
    controls: [{ name: "n", label: "Step", min: 0, max: 14, step: 1, value: 0 }],
    draw(k, s) {
      const X = (x) => 450 + 68 * x, Y = (E) => 330 - 14 * E, e = Math.sqrt(2 * s.n + 1), xs = Array.from({ length: 701 }, (_, i) => -6.4 + i * 12.8 / 700);
      k.g.save(); k.g.beginPath(); k.g.rect(0, 112, 900, 228); k.g.clip(); k.line(xs.map((x) => [X(x), Y(x * x / 2)]), k.soft, 2.5); k.g.restore();
      for (let n = 0; n < 15; n++) { const w = Math.sqrt(2 * n + 1); k.line([[X(-w), Y(n + 0.5)], [X(w), Y(n + 0.5)]], n === s.n ? k.violet : k.line_, n === s.n ? 4 : 2); }
      // above the valley: hydrogen chloride. The distance and the blur are to scale (127.5 pm and 2886 per cm, as in figure 2)
      const m = M[1], CX = 250, HX = 650, PM = (HX - CX) / m[3], unit = jit(m) * Math.SQRT2, spring = Array.from({ length: 29 }, (_, i) => [282 + (HX - 282) * i / 28, 62 + (i % 2 ? -9 : 9) * (i > 0 && i < 28)]);
      k.text("hydrogen chloride", 14, 30, { size: 18, c: k.soft }); k.line(spring, k.soft, 2);
      const dens = Array.from({ length: 221 }, (_, i) => psi(s.n, (i - 110) * 2 / PM / unit) ** 2), most = Math.max(...dens);
      const row = smear.getContext("2d"), img = row.createImageData(221, 1); dens.forEach((p, i) => { Lab.tone(img.data, 4 * i, 1, 0); img.data[4 * i + 3] = Math.round(235 * p / most); }); row.putImageData(img, 0, 0); k.g.drawImage(smear, HX - 221, 42, 442, 42);
      k.dot(CX, 62, 34, k.green); k.text("Cl", CX, 69, { align: "center", bold: true, size: 20, c: k.paper }); k.text("H", HX + 16, 108, { bold: true, size: 20 });
      for (const [p, q] of [[CX, 396], [504, HX]]) k.line([[p, 100], [q, 100]], k.soft, 1.5); for (const x of [CX, HX]) k.line([[x, 94], [x, 106]], k.soft, 1.5);
      k.text(m[3] + " pm", 450, 106, { align: "center", size: 18, c: k.soft }); k.text("tremble ±" + (jit(m) * Math.sqrt(2 * s.n + 1)).toFixed(1) + " pm", HX, 30, { align: "center", size: 18 });
      k.text("energy", 12, 136, { c: k.soft, size: 18 }); k.text("step " + s.n, Math.min(X(e) + 12, 810), Y(s.n + 0.5) + (X(e) + 12 > 810 ? -8 : 11), { bold: true });
      const b = 470, h = 200, pts = xs.map((x) => [X(x), b - Math.min(118, h * psi(s.n, x) ** 2)]);
      for (const [d, c] of [[-1, k.red], [0, k.violet], [1, k.red]]) { const q = pts.filter((_, i) => (d ? d * xs[i] > e : Math.abs(xs[i]) <= e + 0.02)); if (q.length > 1) k.area([[q[0][0], b], ...q, [q[q.length - 1][0], b]], c, d ? 0.7 : 0.35); }
      k.line(pts, k.violet, 3); k.line([[X(-6.4), b], [X(6.4), b]], k.soft, 1.5);
      const cl = xs.filter((x) => Math.abs(x) < e - 0.005).map((x) => [X(x), b - h / (Math.PI * Math.sqrt(e * e - x * x))]); k.g.save(); k.g.beginPath(); k.g.rect(0, b - 118, 900, 120); k.g.clip(); k.line(cl, k.soft, 2, [7, 6]); k.g.restore();
      k.text("beyond the ends of a ball's swing: " + (100 * beyond(s.n)).toFixed(0) + "% of the time (red)", 450, 508, { align: "center", bold: true });
    } });

  const eV = (m) => m[2] * 1.239842e-4, up = (s) => Math.exp(-eV(M[s.m]) / (8.61733e-5 * s.T));
  Lab("fig2", { h: 440, label: "Molecules shared out among their steps",
    say: (s) => { const m = M[s.m]; return m[0] + " at " + s.T + " kelvin. One step is " + eV(m).toFixed(3) + " electronvolts, or light of " + (1e4 / m[2]).toFixed(1) + " micrometres" + (s.m === 0 || s.m === 3 ? ", but it takes in none. " : ". ") + (100 * (1 - up(s))).toFixed(up(s) < 0.001 ? 2 : 0) + " percent are on the lowest step. The atoms tremble by " + (100 * jit(m) / m[3]).toFixed(1) + " percent of their distance."; },
    find: [["Find a molecule with a third of its members above the lowest step at room temperature.", (s) => Math.abs(s.T - 300) <= 20 && up(s) > 0.3], ["Heat carbon monoxide until one in ten has climbed.", (s) => s.m === 2 && Math.abs(up(s) - 0.1) < 0.012]],
    controls: [{ name: "m", label: "Molecule", options: M.map((q) => q[0]), value: 2 }, { name: "T", label: "Temperature", min: 20, max: 3000, step: 10, value: 300, show: (v) => v + " K" }],
    draw(k, s) {
      const m = M[s.m], q = up(s); let left = 100;
      for (let n = 0; n < 8; n++) { const y = 370 - 44 * n, c = n === 7 ? left : Math.min(left, Math.round(100 * (1 - q) * q ** n)); left -= c; k.line([[40, y], [520, y]], k.soft, 2); for (let i = 0; i < c; i++) k.dot(48 + (i % 50) * 9.5, y - 9 - 11 * Math.floor(i / 50), 4, k.violet); }
      k.text("lowest step", 40, 396, { c: k.soft, size: 18 }); k.text("8th step and above", 40, 32, { c: k.soft, size: 18 });
      const row = (y, a, b) => { k.text(a, 570, y, { c: k.soft, size: 18 }); k.text(b, 570, y + 28, { bold: true, size: 22 }); };
      const two = s.m === 0 || s.m === 3; row(70, two ? "size of one step, as light" : "light that lifts it one step", (1e4 / m[2]).toFixed(1) + (two ? " µm (but it takes in none)" : " µm, infrared")); row(150, "distance between the atoms", m[3].toFixed(0) + " pm"); row(230, "tremble on the lowest step", jit(m).toFixed(1) + " pm, or " + (100 * jit(m) / m[3]).toFixed(1) + "%"); row(310, "on the lowest step", (100 * (1 - q)).toFixed(q < 0.001 ? 2 : 0) + "%");
    } });
})();
