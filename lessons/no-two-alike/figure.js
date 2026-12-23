(function () {
  "use strict";
  const El = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");
  const names = "Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton".split(" ");
  const I = [13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76, 4.341, 6.113, 6.561, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.64, 7.726, 9.394, 5.999, 7.899, 9.789, 9.752, 11.814, 14];
  const S = [["1s", 1, 0], ["2s", 1, 1], ["2p", 3, 1.75], ["3s", 1, 3], ["3p", 3, 3.75], ["4s", 1, 5], ["3d", 5, 5.6], ["4p", 3, 6.4]];                  // name, boxes, height in the drawing
  function fill(Z) { let left = Z; const n = {}; for (const [q, b] of S) { n[q] = Math.min(left, 2 * b); left -= n[q]; } if (Z === 24 || Z === 29) { n["4s"]--; n["3d"]++; } return n; }
  const arrows = (n, b) => Array.from({ length: b }, (_, i) => +(i < n) + +(i < n - b)), lone = (Z) => { const n = fill(Z); return S.reduce((s, [q, b]) => s + arrows(n[q], b).filter((x) => x === 1).length, 0); };
  Lab("fig1", { h: 560, label: "Electrons filling the places of an atom",
    say: (s) => { const n = fill(s.Z); return names[s.Z - 1] + ", " + s.Z + (s.Z > 1 ? " electrons: " : " electron: ") + S.filter(([q]) => n[q]).map(([q]) => n[q] + " in " + q).join(", ") + ". " + lone(s.Z) + " unpaired. Pulling off the loosest takes " + I[s.Z - 1].toFixed(1) + " electronvolts."; },
    find: [["Find the element here that gives up an electron most easily.", (s) => s.Z === 19], ["Find an atom with six lonely arrows.", (s) => lone(s.Z) === 6]],
    controls: [{ name: "Z", label: "Electrons", min: 1, max: 36, step: 1, value: 2 }, { label: "Add one", press(s) { s.Z = s.Z % 36 + 1; } }],
    draw(k, s) {
      const n = fill(s.Z), c = 34;
      for (const [q, b, h] of S) { const x0 = q[1] === "s" ? 70 : q[1] === "p" ? 130 : 260, y = 505 - 68 * h, a = arrows(n[q], b); k.text(q, x0 - 8, y + 24, { align: "right", size: 18, c: n[q] ? k.ink : k.soft });
        a.forEach((m, i) => { const x = x0 + i * (c + 3); k.box(x, y, c, c, k.wash); k.line([[x, y], [x + c, y], [x + c, y + c], [x, y + c], [x, y]], k.soft, 1.5); if (m) k.arrow(x + 11, y + 29, x + 11, y + 5, k.violet, 3); if (m > 1) k.arrow(x + 23, y + 5, x + 23, y + 29, k.cyan, 3); }); }
      k.arrow(18, 520, 18, 70, k.line_, 3); k.text("energy", 12, 50, { c: k.soft, size: 18 });
      k.text(El[s.Z - 1], 480, 74, { size: 54, bold: true }); k.text(names[s.Z - 1], 580, 54, { size: 24, bold: true }); k.text(s.Z + (s.Z > 1 ? " electrons, " : " electron, ") + lone(s.Z) + " unpaired", 580, 82, { c: k.soft });
      const p = k.plot({ x: 520, y: 150, w: 350, h: 310, xr: [0, 37], yr: [0, 26], yl: "energy to pull one off (eV)", xl: "number of electrons", xt: [2, 10, 18, 36], yt: [0, 5, 10, 15, 20, 25] });
      k.line(I.map((e, i) => [p.X(i + 1), p.Y(e)]), k.soft, 2); I.forEach((e, i) => k.dot(p.X(i + 1), p.Y(e), 3.5, k.soft)); k.dot(p.X(s.Z), p.Y(I[s.Z - 1]), 9, k.red); k.text(I[s.Z - 1].toFixed(1) + " eV", Math.min(p.X(s.Z) + 14, 800), Math.max(p.Y(I[s.Z - 1]) + (s.Z < 3 ? 6 : -12), 170), { bold: true });
    } });

  const N = 160, buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N), kinds = ["Two different particles", "Electrons, same spin", "Like photons"], far = [0.32, 0.41, 0.2];
  function paint(s) { const f = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x), d = img.data, sg = [0, -1, 1][s.q];
      for (let j = 0, i = 0; j < N; j++) for (let m = 0; m < N; m++, i++) { const x = (m + 0.5) / N, y = 1 - (j + 0.5) / N, a = f(1, x) * f(2, y), b = f(2, x) * f(1, y), P = sg ? (a + sg * b) ** 2 / 2 : (a * a + b * b) / 2, u = Math.min(1, Math.sqrt(P / 5)); Lab.tone(d, 4 * i, u, 0); } bg.putImageData(img, 0, 0); }
  Lab("fig2", { h: 470, label: "Where two particles are found together",
    say: (s) => kinds[s.q] + ". Their typical distance is " + far[s.q] + " of the width of the box. " + ["They can be at the same place.", "They are never at the same place.", "They are found together more often than chance alone would give."][s.q],
    find: [["Find the kind that is never at the same place.", (s) => s.q === 1]],
    controls: [{ name: "q", options: kinds, value: 0 }],
    change: paint, paint,
    draw(k, s) {
      k.g.drawImage(buf, 70, 30, 380, 380); k.line([[70, 30], [450, 30], [450, 410], [70, 410], [70, 30]], k.line_, 1.5); k.line([[70, 410], [450, 30]], k.paper, 5, [8, 8]); k.line([[70, 410], [450, 30]], k.ink, 2, [8, 8]); k.text("place of the first", 450, 436, { align: "right", c: k.soft, size: 18 }); k.g.save(); k.g.translate(56, 30); k.g.rotate(-Math.PI / 2); k.text("place of the second", 0, 0, { align: "right", c: k.soft, size: 18 }); k.g.restore();
      k.text("typical distance apart", 520, 130, { c: k.soft }); k.text(far[s.q].toFixed(2) + " of the box", 520, 166, { bold: true, size: 28 }); k.line([[520, 230], [860, 230]], k.ink, 4); k.dot(690 - 170 * far[s.q], 230, 12, k.violet); k.dot(690 + 170 * far[s.q], 230, 12, s.q ? k.violet : k.cyan);
      [["No rule between them"], ["The wave changes sign", "when they swap"], ["The wave stays the same", "when they swap"]][s.q].forEach((l, i) => k.text(l, 520, 300 + 28 * i, { size: 19 }));
    } });
})();
