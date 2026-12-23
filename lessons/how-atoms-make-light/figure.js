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
  function cloud(id, label, find, choices, start) {
    const buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N);
    let c, A, B, cosA, sinA;
    const share = (s) => (c.states[1] ? s.mix / 100 : 0), swing = (s) => 2 * Math.sqrt(share(s) * (1 - share(s))) * c.swing;
    Lab(id, { h: 560, animate: true, label, find,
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
        const a = Math.sqrt(1 - share(s)), b = Math.sqrt(share(s)), C = Math.cos(W * t), D = Math.sin(W * t), d = img.data, S = 560, mid = S / 2;
        for (let q = 0; q < A.length; q++) {
          const u = a * A[q], v = b * B[q], w = Math.sqrt(Math.min(1, Math.max(0, u * u + v * v + 2 * u * v * (C * cosA[q] + D * sinA[q])) / c.top));
          d[4 * q] = 14 + 200 * w * w; d[4 * q + 1] = 16 + 214 * w; d[4 * q + 2] = 34 + 221 * Math.pow(w, 0.8); d[4 * q + 3] = 255;
        }
        bg.putImageData(img, 0, 0); k.g.drawImage(buf, 0, 0, S, S);
        const px = swing(s) * S / (2 * c.half), high = (time) => mid - px * (c.round ? Math.sin(W * time) : Math.cos(W * time)), x = mid + (c.round ? px * C : 0), y = high(t), x0 = S + 40, x1 = 876;
        k.line([[x0, mid], [x1, mid]], k.line_, 1.5);
        if (c.round) k.ring(mid, mid, px, "#ff6b7d", 2);
        k.line(Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, high(t - i / (x1 - x0) * 2 * PERIOD)]), k.red, 3);
        k.line([[x, y], [S, y]], "#ff6b7d", 1, [3, 5]); k.line([[S, y], [x0, y]], k.red, 1, [3, 5]);
        k.dot(x, y, 9, "#fff"); k.dot(x, y, 7, "#ff3b52");
        k.text(c.round ? "Seen from above" : "Seen from the side", 20, 34, { c: "#eceefa", size: 19 }); k.text(c.round ? "Centre, up the screen" : "Height of the centre", x0, 34, { size: 19 });
        k.text("now", x0, S - 24, { c: k.soft, size: 18 }); k.text("earlier", x1, S - 24, { c: k.soft, size: 18, align: "right" });
      } });
  }

  cloud("fig1", "Electron cloud of hydrogen and the movement of its centre", [["Find a mix that moves but cannot shine.", (s) => s.c === 3 && s.mix > 5 && s.mix < 95], ["Stop the swing of 1s + 2p without changing the states.", (s) => s.c === 2 && (s.mix === 0 || s.mix === 100)]], [
    { name: "1s", states: ["1s"], top: 0.12, swing: 0, half: 7 },
    { name: "2p", states: ["2p"], top: 0.0054, swing: 0, half: 7 },
    { name: "1s + 2p", states: ["1s", "2p"], top: 0.12, swing: Z12, half: 7 },
    { name: "1s + 2s", states: ["1s", "2s"], top: 0.12, swing: 0, half: 7 },
  ], 2);
  cloud("fig2", "Two more mixes of hydrogen states", [["Make the largest swing up and down.", (s) => s.c === 1 && Math.abs(s.mix - 50) < 4]], [
    { name: "1s + 2p, m = 1", states: ["1s", "ring"], top: 0.12, swing: Z12 / Math.SQRT2, half: 7, round: true },
    { name: "2p + 3d", states: ["2p", "3d"], top: 0.0045, swing: R3, half: 14 },
  ], 0);
})();
