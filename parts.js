/* Parts of a set-up that more than one lesson's figure draws. build.py loads this file, after lab.js, only for a figure.js that
   uses Lab.parts. Everything is in the figure's own 900-wide units. */
(function () {
  "use strict";
  Lab.parts = {
    /* Copper, cut along a face of its cube: face-centred cubic, a = 3.615 Å, surface (100), cut (001). In ångström: row, between
       atoms in a column; layer, between columns; shift, how far every second column is moved; r, an atom's radius. free: free
       electrons for each atom. */
    copper: { row: 3.615, layer: 1.808, shift: 1.808, r: 1.28, free: 1, c: "#d07a45" },
    /* One atom: a ball of radius r, in the colour c. */
    atom(k, x, y, r, c) {
      const ball = Array.from({ length: 21 }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / 20), y + r * Math.sin(2 * Math.PI * i / 20)]);
      k.area(ball, c, 1); k.g.globalAlpha = 0.5; k.line(ball, k.ink, 1.2); k.g.globalAlpha = 1;
    },
    /* The atoms of a crystal m (as copper above), from x = left to right and h above and below cy, U units for one ångström.
       Draws them, on a pale ground of their own colour, and gives back their middles. */
    atoms(k, m, left, right, cy, h, U) {
      const r = m.r * U, at = [];
      k.box(left, cy - h, right - left, 2 * h, m.c, 0.28);
      for (let j = 0, x = left + r; x < right + r; x += m.layer * U, j++) for (let i = -Math.ceil(h / (m.row * U)) - 1; i * m.row * U < h + r; i++) at.push([x, cy + (i * m.row + (j % 2) * m.shift) * U]);
      for (const [x, y] of at) this.atom(k, x, y, r * 0.92, m.c);
      return at;
    },
    /* A free electron. */
    electron(k, x, y) { k.dot(x, y, 5, k.paper); k.dot(x, y, 3.5, k.ink); },
    /* A battery whose voltage can be set: a box centred on x, y with the voltage written in it. 94 wide, 40 high. */
    battery(k, x, y, label) {
      const box = [[x - 47, y - 20], [x + 47, y - 20], [x + 47, y + 20], [x - 47, y + 20]];
      k.area(box, k.paper); k.line([...box, box[0]], k.ink, 2.5); k.text(label, x, y + 7, { align: "center", bold: true, size: 19 });
    },
    /* A meter with a needle, centred on x, y, of radius R. q: from 0 (left) to 1 (right). */
    meter(k, x, y, R, q) {
      k.dot(x, y, R, k.paper); k.ring(x, y, R, k.ink, 2.5);
      const base = y + R * 0.45, turn = (v) => [Math.cos(Math.PI * (1.25 + 0.5 * v)), Math.sin(Math.PI * (1.25 + 0.5 * v))];
      for (let i = 0; i <= 4; i++) { const [a, b] = turn(i / 4); k.line([[x + R * 1.02 * a, base + R * 1.02 * b], [x + R * 1.17 * a, base + R * 1.17 * b]], k.soft, 2); }
      const [a, b] = turn(Math.max(0, Math.min(1, q))); k.line([[x, base], [x + R * 1.05 * a, base + R * 1.05 * b]], k.red, 3); k.dot(x, base, 3.5, k.ink);
    },
    /* Where an enlarged view comes from: a frame from (l, t) to (r, b), and a line from its right corners to the points a and z. */
    frame(k, [l, t, r, b], a, z) {
      k.line([[r, t], a], k.soft, 1.5); k.line([[r, b], z], k.soft, 1.5);
      k.line([[l, t], [r, t], [r, b], [l, b], [l, t]], k.ink, 2);
    },
    /* The colour the eye sees when white light goes through something that lets the share f(nm) of each wavelength through.
       Added up over the visible colours, so that f = 1 gives white and f = 0 gives black. */
    mix(f) {
      const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), sum = [0, 0, 0], white = [0, 0, 0];
      for (let l = 400; l <= 700; l += 5) Lab.colour(l).match(/\d+/g).forEach((v, i) => { const c = lin(v / 255); sum[i] += f(l) * c; white[i] += c; });
      return `rgb(${sum.map((v, i) => { const x = v / white[i]; return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)); })})`;
    },
  };
})();
