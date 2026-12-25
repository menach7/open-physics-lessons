(function () {
  "use strict";
  const El = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");
  const names = "Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton".split(" ");
  const I = [13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76, 4.341, 6.113, 6.561, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.64, 7.726, 9.394, 5.999, 7.899, 9.789, 9.752, 11.814, 14];
  const S = [["1s", 1, 0], ["2s", 1, 1], ["2p", 3, 1.75], ["3s", 1, 3], ["3p", 3, 3.75], ["4s", 1, 5], ["3d", 5, 5.6], ["4p", 3, 6.4]];                  // name, boxes, height in the drawing
  /* The element as you would meet it at room temperature: how it is drawn, its colour, and the words. Colours and states from
     the "Appearance" line of each element's Wikipedia article, H to Kr. A gas with a stated glow is drawn glowing. */
  const G = "#b9bec9", SEEN = [
    ["glow", "#c65fd0", "colourless gas; glows purple in a spark"], ["glow", "#b8b4c0", "colourless gas; glows grey in a spark"],
    ["lump", "#d9dde3", "silvery-white metal"], ["lump", "#c3c6c4", "white-grey metal"], ["powder", "#3d3029", "black-brown solid"], ["lump", "#33343a", "black (graphite); clear as diamond"],
    ["gas", "#dfe7f2", "colourless gas"], ["gas", "#dfe7f2", "colourless gas"], ["gas", "#f3f0b8", "very pale yellow gas"], ["glow", "#ff5a2c", "colourless gas; glows orange-red"],
    ["lump", "#d6d8d4", "silvery-white metal"], ["lump", "#b4b7b9", "shiny grey metal"], ["lump", "#c5cad1", "silvery-grey metal"], ["crystal", "#77849a", "shiny crystals, bluish faces"],
    ["lump", "#e9e4cf", "waxy and white (or red, violet, black)"], ["powder", "#f2dc2e", "lemon-yellow crystals"], ["gas", "#d8e68a", "pale yellow-green gas"], ["glow", "#a879e8", "colourless gas; glows lilac"],
    ["lump", "#cfcbd8", "silvery-white metal, bluish in air"], ["lump", "#dad8c6", "silver-white, pale yellow tint"], ["lump", "#d5d8dc", "silvery-white metal"], ["lump", "#b7bbbd", "silvery grey-white metal"],
    ["lump", "#93a2b3", "blue-silver-grey metal"], ["lump", "#cdd3da", "silvery metal"], ["lump", "#bdbcb8", "silvery metal"], ["lump", "#96938f", "shiny metal, greyish"],
    ["lump", "#8793a8", "hard, shiny, bluish-grey metal"], ["lump", "#c9c4ae", "silvery metal, a touch of gold"], ["lump", "#c9663f", "red-orange metal"], ["lump", "#aab0b6", "silver-grey metal"],
    ["lump", "#a9bdd2", "silvery-blue metal"], ["crystal", "#c4c3bd", "greyish-white solid"], ["crystal", "#83868a", "metallic grey solid"], ["lump", "#6d7076", "grey (or red, or black) solid"],
    ["liquid", "#8a2f14", "reddish-brown liquid"], ["glow", "#e6ecff", "colourless gas; glows whitish"]];
  function seen(k, Z, x, y) {      // in a box 92 wide and 92 high at x, y
    const [how, c] = SEEN[Z - 1], at = (pts) => pts.map(([a, b]) => [x + a, y + b]), shape = (pts, col, al) => { k.area(at(pts), col, al); k.line(at([...pts, pts[0]]), k.ink, 2); };
    if (how === "gas" || how === "glow") {
      const round = (cx, from) => Array.from({ length: 9 }, (_, i) => { const u = from + Math.PI * i / 8; return [cx + 20 * Math.cos(u), 46 + 20 * Math.sin(u)]; }), tube = [...round(70, -Math.PI / 2), ...round(22, Math.PI / 2)];
      shape(tube, how === "glow" ? "#20233a" : c, how === "glow" ? 1 : 0.6); if (how === "glow") k.area(at(tube.map(([a, b]) => [46 + (a - 46) * 0.86, 46 + (b - 46) * 0.62])), c, 0.95);
      for (const l of [8, 76]) k.box(x + l, y + 39, 8, 14, G);
    } else if (how === "liquid") {
      const flask = [[36, 8], [56, 8], [56, 34], [80, 80], [74, 88], [18, 88], [12, 80], [36, 34]]; k.area(at(flask), k.paper);
      k.area(at([[24, 58], [68, 58], [80, 80], [74, 88], [18, 88], [12, 80]]), c, 1); k.area(at([[36, 34], [56, 34], [68, 58], [24, 58]]), c, 0.2); k.line(at([...flask, flask[0]]), k.ink, 2); k.line(at([[30, 8], [62, 8]]), k.ink, 3);
    } else if (how === "powder") {
      shape([[6, 84], [22, 64], [34, 50], [46, 40], [58, 50], [70, 62], [86, 84]], c);
      for (let i = 0; i < 24; i++) k.dot(x + 18 + (i * 37) % 58, y + 62 + (i * 17) % 20, 2, "#ffffff", 0.35);
    } else if (how === "crystal") {
      shape([[18, 84], [8, 56], [30, 22], [44, 36], [58, 10], [78, 40], [86, 72], [66, 86]], c);
      for (const q of [[[30, 22], [36, 84]], [[58, 10], [60, 58]], [[60, 58], [86, 72]], [[60, 58], [36, 84]], [[8, 56], [36, 84]]]) k.line(at(q), k.ink, 1);
      k.area(at([[30, 22], [44, 36], [60, 58], [36, 84], [18, 84], [8, 56]]), "#ffffff", 0.18);
    } else {
      const lump = [[10, 70], [16, 40], [34, 24], [58, 20], [78, 36], [86, 62], [72, 82], [32, 86]]; shape(lump, c);
      k.area(at([[16, 40], [34, 24], [58, 20], [52, 44], [30, 52]]), "#ffffff", 0.35); k.area(at([[52, 44], [78, 36], [86, 62], [72, 82], [56, 66]]), "#000000", 0.18);
    }
  }
  function fill(Z) { let left = Z; const n = {}; for (const [q, b] of S) { n[q] = Math.min(left, 2 * b); left -= n[q]; } if (Z === 24 || Z === 29) { n["4s"]--; n["3d"]++; } return n; }
  const arrows = (n, b) => Array.from({ length: b }, (_, i) => +(i < n) + +(i < n - b)), lone = (Z) => { const n = fill(Z); return S.reduce((s, [q, b]) => s + arrows(n[q], b).filter((x) => x === 1).length, 0); };
  Lab("fig1", { split: 451, h: 560, label: "Electrons filling the places of an atom, and the element as you would meet it",
    say: (s) => { const n = fill(s.Z); return names[s.Z - 1] + ", " + s.Z + (s.Z > 1 ? " electrons: " : " electron: ") + S.filter(([q]) => n[q]).map(([q]) => n[q] + " in " + q).join(", ") + ". " + lone(s.Z) + " unpaired. Pulling off the loosest takes " + I[s.Z - 1].toFixed(1) + " electronvolts. At room temperature: " + SEEN[s.Z - 1][2] + "."; },
    find: [["Find the element here that gives up an electron most easily.", (s) => s.Z === 19], ["Find an atom with six lonely arrows.", (s) => lone(s.Z) === 6]],
    controls: [{ name: "Z", label: "Electrons", min: 1, max: 36, step: 1, value: 2 }, { label: "Add one", press(s) { s.Z = s.Z % 36 + 1; } }],
    draw(k, s) {
      const n = fill(s.Z), c = 34;
      for (const [q, b, h] of S) { const x0 = q[1] === "s" ? 70 : q[1] === "p" ? 130 : 260, y = 505 - 68 * h, a = arrows(n[q], b); k.text(q, x0 - 8, y + 24, { align: "right", size: 18, c: n[q] ? k.ink : k.soft });
        a.forEach((m, i) => { const x = x0 + i * (c + 3); k.box(x, y, c, c, k.wash); k.line([[x, y], [x + c, y], [x + c, y + c], [x, y + c], [x, y]], k.soft, 1.5); if (m) k.arrow(x + 11, y + 29, x + 11, y + 5, k.violet, 3); if (m > 1) k.arrow(x + 23, y + 5, x + 23, y + 29, k.cyan, 3); }); }
      k.arrow(18, 520, 18, 70, k.line_, 3); k.text("energy", 12, 50, { c: k.soft, size: 18 });
      k.text(El[s.Z - 1], 480, 74, { size: 54, bold: true }); k.text(names[s.Z - 1], 566, 54, { size: 24, bold: true }); k.text(s.Z + (s.Z > 1 ? " electrons, " : " electron, ") + lone(s.Z) + " unpaired", 566, 82, { c: k.soft });
      seen(k, s.Z, 806, 6); k.text("at room temperature:", 892, 116, { align: "right", size: 18, c: k.soft }); k.text(SEEN[s.Z - 1][2], 892, 140, { align: "right", size: 18 });
      const p = k.plot({ x: 520, y: 196, w: 350, h: 264, xr: [0, 37], yr: [0, 26], yl: "energy to pull one off", xl: "number of electrons", xt: [2, 10, 18, 36], yt: [0, 5, 10, 15, 20, 25] });
      k.line(I.map((e, i) => [p.X(i + 1), p.Y(e)]), k.soft, 2); I.forEach((e, i) => k.dot(p.X(i + 1), p.Y(e), 3.5, k.soft)); k.dot(p.X(s.Z), p.Y(I[s.Z - 1]), 9, k.red); k.text(I[s.Z - 1].toFixed(1) + " eV", 870, 184, { align: "right", bold: true, size: 20 });      // beside the title, so that it never lies on the line
    } });

  const N = 160, buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N), kinds = ["Two different particles", "Electrons, same spin", "Like photons"], far = [0.32, 0.41, 0.2];
  function paint(s) { const f = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x), d = img.data, sg = [0, -1, 1][s.q];
      for (let j = 0, i = 0; j < N; j++) for (let m = 0; m < N; m++, i++) { const x = (m + 0.5) / N, y = 1 - (j + 0.5) / N, a = f(1, x) * f(2, y), b = f(2, x) * f(1, y), P = sg ? (a + sg * b) ** 2 / 2 : (a * a + b * b) / 2, u = Math.min(1, Math.sqrt(P / 5)); Lab.tone(d, 4 * i, u, 0); } bg.putImageData(img, 0, 0); }
  Lab("fig2", { split: 454, h: 470, label: "Where two particles are found together",
    say: (s) => kinds[s.q] + ". Their typical distance is " + far[s.q] + " of the width of the box. " + ["They can be at the same place.", "They are never at the same place.", "They are found together more often than chance alone would give."][s.q],
    find: [["Find the kind that is never at the same place.", (s) => s.q === 1]],
    controls: [{ name: "q", options: kinds, value: 0 }],
    change: paint, paint,
    draw(k, s) {
      k.g.drawImage(buf, 70, 30, 380, 380); k.line([[70, 30], [450, 30], [450, 410], [70, 410], [70, 30]], k.line_, 1.5); k.line([[70, 410], [450, 30]], k.paper, 5, [8, 8]); k.line([[70, 410], [450, 30]], k.ink, 2, [8, 8]); k.text("place of the first", 450, 436, { align: "right", c: k.soft, size: 18 }); k.g.save(); k.g.translate(56, 30); k.g.rotate(-Math.PI / 2); k.text("place of the second", 0, 0, { align: "right", c: k.soft, size: 18 }); k.g.restore();
      k.text("typical distance apart", 520, 130, { c: k.soft }); k.text(far[s.q].toFixed(2) + " of the box", 520, 166, { bold: true, size: 28 }); k.line([[520, 230], [860, 230]], k.ink, 4); k.dot(690 - 170 * far[s.q], 230, 12, k.violet); k.dot(690 + 170 * far[s.q], 230, 12, s.q ? k.violet : k.cyan);
      [["No rule between them"], ["The wave changes sign", "when they swap"], ["The wave stays the same", "when they swap"]][s.q].forEach((l, i) => k.text(l, 520, 300 + 28 * i, { size: 18 }));
    } });
})();
