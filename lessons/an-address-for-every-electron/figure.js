(function () {
  "use strict";
  const SYM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ");
  const NAME = ("hydrogen helium lithium beryllium boron carbon nitrogen oxygen fluorine neon sodium magnesium aluminium silicon phosphorus sulfur chlorine argon potassium calcium scandium titanium " +
    "vanadium chromium manganese iron cobalt nickel copper zinc gallium germanium arsenic selenium bromine krypton rubidium strontium yttrium zirconium niobium molybdenum technetium " +
    "ruthenium rhodium palladium silver cadmium indium tin antimony tellurium iodine xenon").split(" ");
  /* the order of filling up to element 54: [shell, shape], and the eight atoms that move electrons from the outer s to the d below */
  const ORDER = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1], [5, 0], [4, 2], [5, 1]];
  const MOVED = { 24: 1, 29: 1, 41: 1, 42: 1, 44: 1, 45: 1, 46: 2, 47: 1 };
  const room = (l) => 2 * (2 * l + 1);
  function config(Z) {      // the parts in the order of filling, each { n, l, k }
    let left = Z; const parts = [];
    for (const [n, l] of ORDER) { if (!left) break; const k = Math.min(left, room(l)); parts.push({ n, l, k }); left -= k; }
    if (MOVED[Z]) {
      const d = parts.filter((p) => p.l === 2).pop(), s = parts.find((p) => p.l === 0 && p.n === d.n + 1);
      s.k -= MOVED[Z]; d.k += MOVED[Z];
    }
    return parts.filter((p) => p.k);
  }
  const noble = (Z) => [2, 10, 18, 36].filter((c) => c < Z).pop() || 0;
  const coreLength = (parts, core) => { let n = 0, i = 0; while (n < core) n += parts[i++].k; return i; };
  const label = (p) => p.n + "spdf"[p.l];
  const spoken = (Z) => { const parts = config(Z), core = noble(Z); return (core ? "[" + SYM[core - 1] + "] " : "") + parts.slice(coreLength(parts, core)).map((p) => label(p) + " " + p.k).join(", "); };
  const chosen = (s) => { const parts = config(+s.z); return parts[Math.min(s.part, parts.length - 1)]; };

  /* one cloud of each part, as a flat slice, painted when first asked for */
  const N = 200, buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N);
  let painted = "";
  function cloud(p) {
    const key = label(p); if (key === painted) return; painted = key;
    const R = Lab.atom.radial(p.n, p.l), A = Lab.atom.angle[p.l + ",0"], half = Lab.atom.half(p.n), v = new Float32Array(N * N); let max = 0;
    for (let j = 0, i = 0; j < N; j++) for (let q = 0; q < N; q++, i++) {
      const x = ((q + 0.5) / N * 2 - 1) * half, z = (1 - (j + 0.5) / N * 2) * half, r = Math.hypot(x, z);
      v[i] = R(r) * A(z / r, Math.abs(x) / r); max = Math.max(max, Math.abs(v[i]));
    }
    v.forEach((u, i) => Lab.tone(img.data, 4 * i, Math.pow(Math.abs(u) / max, 0.55), 0));
    bg.putImageData(img, 0, 0);
  }

  Lab("fig1", { h: 500, foot: true, label: "The electrons of an element written out in full and in short, one part of the list chosen, with a flat slice of one of its clouds and its boxes filled with spins",
    say: (s) => { const p = chosen(s); return NAME[s.z - 1] + ", element " + s.z + ": " + spoken(+s.z) + ". The chosen part is " + label(p) + ": shell " + p.n + ", kind " + "spdf"[p.l] + ", " + p.k + " of " + room(p.l) + " places taken."; },
    find: [["Find the element whose short form ends in 4p³.", (s) => +s.z === 33],
      ["Find the first element with ten electrons in d.", (s) => +s.z === 29]],
    controls: [{ name: "z", label: "Element", min: 1, max: 54, step: 1, value: 11 },
      { label: "previous part", press: (s) => { s.part = Math.max(0, Math.min(s.part, config(+s.z).length - 1) - 1); } },
      { label: "next part", press: (s) => { s.part = Math.min(config(+s.z).length - 1, s.part + 1); } }],
    change: (s) => { s.part = config(+s.z).length - 1; },
    paint() { painted = ""; },
    draw(k, s) {
      const Z = +s.z, parts = config(Z), at = Math.min(s.part, parts.length - 1), p = parts[at], core = noble(Z), c = core ? coreLength(parts, core) : 0;
      k.text(Z + "  " + NAME[Z - 1] + "  " + SYM[Z - 1], 12, 38, { size: 28, bold: true });
      const X = (i) => 92 + 73 * i, W = 70;
      const frame = (x, y, w, chosen) => k.line([[x, y], [x + w, y], [x + w, y + 46], [x, y + 46], [x, y]], chosen ? k.violet : k.line_, chosen ? 3.5 : 1.2);
      const chip = (i, y, q, on) => {
        frame(X(i), y, W, on);
        k.text(label(q), X(i) + 40, y + 32, { align: "right", size: 22, bold: on }); k.text(String(q.k), X(i) + 42, y + 22, { size: 15, bold: on });
      };
      k.text("in full", 12, 106, { c: k.soft, size: 17 }); k.text("in short", 12, 168, { c: k.soft, size: 17 });
      if (c) for (const y of [76, 138]) k.box(X(0), y, 73 * c - 3, 46, k.gold, 0.28);      // the same atoms, shaded alike in both lines
      parts.forEach((q, i) => chip(i, 76, q, i === at));
      if (c) { frame(X(0), 138, 73 * c - 3, at < c); k.text("[" + SYM[core - 1] + "]", X(0) + (73 * c - 3) / 2, 170, { align: "center", size: 22, bold: true }); }
      parts.slice(c).forEach((q, i) => chip(i + c, 138, q, i + c === at));
      /* the chosen part: a cloud, and a box for each cloud of this shape */
      cloud(p); k.g.drawImage(buf, 24, 208, 262, 262);
      k.line([[24, 208], [286, 208], [286, 470], [24, 470], [24, 208]], k.line_, 1.2);
      k.text("one cloud of part " + label(p), 155, 492, { align: "center", c: k.soft, size: 15 });
      const boxes = 2 * p.l + 1, bx = 360;
      k.text("shell " + p.n + ", kind " + "spdf"[p.l], bx, 248, { size: 28, bold: true });
      k.text("room for " + room(p.l) + ", " + p.k + " here", bx, 286, { size: 22 });
      for (let i = 0; i < boxes; i++) {
        const x = bx + 66 * i;
        k.line([[x, 314], [x + 58, 314], [x + 58, 372], [x, 372], [x, 314]], k.ink, 1.8);
        const up = i < p.k, down = i < p.k - boxes;
        if (up) k.arrow(x + 20, 362, x + 20, 324, k.violet, 3.5);
        if (down) k.arrow(x + 38, 324, x + 38, 362, k.cyan, 3.5);
      }
      k.text(boxes === 1 ? "one cloud, so one box" : boxes + " clouds of kind " + "spdf"[p.l] + ", so " + boxes + " boxes", bx, 404, { c: k.soft, size: 17 });
      k.text("a box holds two, one spin ↑ and one ↓", bx, 430, { c: k.soft, size: 17 });
      k.foot("shell " + p.n + ", kind " + "spdf"[p.l], p.k + " of " + room(p.l) + " places taken", Z + (Z === 1 ? " electron" : " electrons") + " in all");
    } });

  /* ---- fig2: the table as an address book ---- */
  const BLOCK = ["s", "p", "d", "f"];
  /* where element z stands: [row, column], and which block its address puts it in */
  const place = (z) => {
    const ends = [0, 2, 10, 18, 36, 54, 86, 118];
    const row = ends.findIndex((e) => z <= e), i = z - ends[row - 1];
    if (z === 1) return [1, 1, 0];
    if (z === 2) return [1, 18, 0];
    if (row < 4) return i <= 2 ? [row, i, 0] : [row, i + 10, 1];
    if (row < 6) return [row, i, i <= 2 ? 0 : i <= 12 ? 2 : 1];
    if (i <= 2) return [row, i, 0];
    if (i <= 16) return [row + 2.55, i, 3];
    return [row, i - 14, i <= 26 ? 2 : 1];
  };
  Lab("fig2", { h: 372, foot: true, label: "The table of elements with one of its four blocks lit",
    say: (s) => "The " + BLOCK[s.b] + " block is " + room(+s.b) + " boxes wide.",
    find: [["Light the block that is ten boxes wide.", (s) => +s.b === 2]],
    controls: [{ name: "b", label: "Block", options: BLOCK, value: 0 }],
    draw(k, s) {
      const b = +s.b;
      for (let z = 1; z <= 118; z++) {
        const [row, col, block] = place(z), x = 30 + 47 * (col - 1), y = 8 + 34 * (row - 1), on = block === b;
        k.box(x, y, 44, 31, on ? k.violet : k.wash, on ? 0.3 : 1);
        k.line([[x, y], [x + 44, y], [x + 44, y + 31], [x, y + 31], [x, y]], on ? k.violet : k.line_, on ? 2 : 1);
        k.text(z <= 54 ? SYM[z - 1] : String(z), x + 22, y + 21, { align: "center", size: z <= 54 ? 17 : 13, c: on ? k.ink : k.soft, bold: on });
      }
      k.foot(BLOCK[b] + " block: " + room(b) + " boxes wide", "2 × (2ℓ + 1) with ℓ = " + b, (2 * b + 1) + (b ? " clouds" : " cloud") + ", 2 spins");
    } });
})();
