/* Electron clouds of hydrogen: a slice of |psi|^2 and the path of its centre. Lengths in Bohr radii. */
(function () {
  "use strict";
  const N = 280, PERIOD = 4, W = 2 * Math.PI / PERIOD, Z12 = 128 * Math.SQRT2 / 243, R3 = 2.4519;   // z between 1s and 2p, and between 2p and 3d
  const p2 = 4 * Math.sqrt(2 * Math.PI);
  const psi = {                                                            // on the plane x, z (z up)
    "1s": (r) => Math.exp(-r) / Math.sqrt(Math.PI),
    "2s": (r) => (2 - r) * Math.exp(-r / 2) / p2,
    "2p": (r, z) => z * Math.exp(-r / 2) / p2,
    "3d": (r, z) => (3 * z * z - r * r) * Math.exp(-r / 3) / (81 * Math.sqrt(6 * Math.PI)),
    "ring": (r) => r * Math.exp(-r / 2) / (8 * Math.sqrt(Math.PI)),        // size of 2p, m = 1, on the plane z = 0
  };

  /* choice: name, states, top (density drawn brightest), swing (size of the dipole integral),
     half (half width shown), round (true: seen from above, the cloud turns) */
  /* Left of figure 1: the lamp the atom sits in, and a detector for its ultraviolet. Light of 122 nm (the 1s + 2p beat) is
     stopped by air and by ordinary glass; magnesium fluoride lets it through (Wikipedia, "Lyman-alpha", "Magnesium fluoride").
     So the detector sits behind such a window with the air pumped out. */
  function setUp(k, s, t, cx, oy) {
    const name = (str, x, y, o) => k.text(str, x, y, { c: k.soft, size: 18, align: "center", ...o }), R = 200, mid = oy + R;
    const on = s.c === 2 ? 4 * (s.mix / 100) * (1 - s.mix / 100) : 0;
    Lab.parts.hydrogenLamp(k, 70, 290, 180, { drop: 92 });
    // the pumped side arm with its window, and the detector
    const arm = [[132, 270], [132, 150], [188, 150], [188, 270]]; k.line(arm, k.ink, 2); k.box(134, 257, 52, 9, k.cyan, 0.8); k.line([[132, 257], [188, 257]], k.ink, 1.2); k.line([[132, 266], [188, 266]], k.ink, 1.2);
    if (on > 0.02) { k.g.globalAlpha = 0.35 + 0.65 * on; for (const x of [148, 172]) k.line(Array.from({ length: 51 }, (_, i) => [x + 6 * Math.sin(i * 0.75 + 9 * t), 254 - i * 1.9]), k.violet, 2.5); k.g.globalAlpha = 1; }
    const det = [[102, 92], [218, 92], [218, 156], [102, 156]]; k.area(det, k.paper); k.line([...det, det[0]], k.ink, 2.5);
    name("UV detector", 160, 80, { c: k.ink }); k.text(on > 0.02 ? "122 nm" : "nothing", 160, 132, { align: "center", bold: true, size: 20, c: on > 0.02 ? k.violet : k.soft });
    name("no air", 196, 196, { align: "left" }); name("in here", 196, 217, { align: "left" });
    name("window that", 124, 232, { align: "right" }); name("passes UV", 124, 253, { align: "right" });
    name("hydrogen lamp", 160, 430, { c: k.ink });
    Lab.parts.frame(k, [212, 278, 236, 302], [cx - R * 0.985, mid - R * 0.17], [cx - R * 0.8, mid + R * 0.6]);
  }

  function cloud(id, label, find, choices, start, lamp) {
    const buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N);
    let c, A, B, cosA, sinA;
    const share = (s) => (c.states[1] ? s.mix / 100 : 0), swing = (s) => 2 * Math.sqrt(share(s) * (1 - share(s))) * c.swing;
    Lab(id, { h: lamp ? 470 : 560, animate: true, label, find,
      say: (s) => c.name + (c.states[1] ? ", " + s.mix + " percent of the second state. " : ". ") + (!c.states[1] || !s.mix || s.mix === 100 ? "The cloud stands still, and so does its centre." : swing(s) < 0.01 ? "The cloud changes, but its centre does not move." : "The centre " + (c.round ? "goes round in a circle of radius " : "swings up and down by ") + swing(s).toFixed(2) + " Bohr radii."),
      controls: [{ name: "c", options: choices.map((q) => q.name), value: start }, { name: "mix", label: "Share of the second state", min: 0, max: 100, step: 1, value: 50, show: (v) => v + "%", when: (s) => choices[s.c].states[1] }],
      change(s, name) {
        if (name === "mix") return;
        c = choices[s.c]; [A, B, cosA, sinA] = [0, 0, 0, 0].map(() => new Float32Array(N * N));
        for (let j = 0, k = 0; j < N; j++) for (let n = 0; n < N; n++, k++) {
          const x = ((n + 0.5) / N * 2 - 1) * c.half, y = (1 - (j + 0.5) / N * 2) * c.half, r = Math.hypot(x, y);
          A[k] = psi[c.states[0]](r, y);
          B[k] = c.states[1] ? psi[c.states[1]](r, y) : 0;
          cosA[k] = c.round ? x / r : 1; sinA[k] = c.round ? y / r : 0;
        }
      },
      draw(k, s, t) {
        const a = Math.sqrt(1 - share(s)), b = Math.sqrt(share(s)), C = Math.cos(W * t), D = Math.sin(W * t), d = img.data;
        const S = lamp ? 400 : 560, ox = lamp ? 284 : 0, oy = lamp ? 44 : 0, cx = ox + S / 2, mid = oy + S / 2;      // where the slice is drawn
        for (let q = 0; q < A.length; q++) {
          const u = a * A[q], v = b * B[q], w = Math.sqrt(Math.min(1, Math.max(0, u * u + v * v + 2 * u * v * (C * cosA[q] + D * sinA[q])) / c.top));
          Lab.tone(d, 4 * q, w, 0);
        }
        bg.putImageData(img, 0, 0);
        if (lamp) { k.g.save(); k.g.beginPath(); k.g.arc(cx, mid, S / 2, 0, 7); k.g.clip(); k.g.drawImage(buf, ox, oy, S, S); k.g.restore(); k.ring(cx, mid, S / 2, k.ink, 2); setUp(k, s, t, cx, oy); }
        else k.g.drawImage(buf, 0, 0, S, S);
        const px = swing(s) * S / (2 * c.half), high = (time) => mid - px * (c.round ? Math.sin(W * time) : Math.cos(W * time)), x = cx + (c.round ? px * C : 0), y = high(t), x0 = lamp ? 710 : S + 40, x1 = lamp ? 888 : 876, edge = ox + S;
        k.line([[x0, mid], [x1, mid]], k.line_, 1.5);
        if (c.round) k.ring(cx, mid, px, k.red, 2);
        k.line(Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, high(t - i / (x1 - x0) * 2 * PERIOD)]), k.red, 3);
        k.line([[x, y], [edge, y]], k.red, 1.5, [3, 5]); k.line([[edge, y], [x0, y]], k.red, 1, [3, 5]);
        k.dot(x, y, 9, k.paper); k.dot(x, y, 7, k.red);
        if (lamp) { k.text("one atom, seen from the side", cx, 28, { align: "center", bold: true, size: 18 }); k.text("its centre", x0, mid - 92, { size: 18 }); k.text("(height)", x0, mid - 68, { c: k.soft, size: 18 }); }
        else { k.text(c.round ? "Seen from above" : "Seen from the side", 20, 34, { size: 18 }); k.text(c.round ? "Centre, up the screen" : "Height of the centre", x0, 34, { size: 18 }); }
        const low = lamp ? mid + 96 : S - 24; k.text("now", x0, low, { c: k.soft, size: 18 }); k.text("earlier", x1, low, { c: k.soft, size: 18, align: "right" });
      } });
  }

  cloud("fig1", "A hydrogen lamp with an ultraviolet detector, the electron cloud of one atom enlarged, and the movement of its centre", [["Find a mix that moves but cannot shine.", (s) => s.c === 3 && s.mix > 5 && s.mix < 95], ["Stop the swing of 1s + 2p without changing the states.", (s) => s.c === 2 && (s.mix === 0 || s.mix === 100)]], [
    { name: "1s", states: ["1s"], top: 0.12, swing: 0, half: 7 },
    { name: "2p", states: ["2p"], top: 0.0054, swing: 0, half: 7 },
    { name: "1s + 2p", states: ["1s", "2p"], top: 0.12, swing: Z12, half: 7 },
    { name: "1s + 2s", states: ["1s", "2s"], top: 0.12, swing: 0, half: 7 },
  ], 2, true);
  cloud("fig2", "Two more mixes of hydrogen states", [["Make the largest swing up and down.", (s) => s.c === 1 && Math.abs(s.mix - 50) < 4]], [
    { name: "1s + 2p, m = 1", states: ["1s", "ring"], top: 0.12, swing: Z12 / Math.SQRT2, half: 7, round: true },
    { name: "2p + 3d", states: ["2p", "3d"], top: 0.0045, swing: R3, half: 14 },
  ], 0);
})();
