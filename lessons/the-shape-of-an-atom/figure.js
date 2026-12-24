(function () {
  "use strict";
  const { radial, angle, scatter } = Lab.atom, sky = Lab.atom.sky(520);
  const N = 260, buf = Object.assign(document.createElement("canvas"), { width: N, height: N }), bg = buf.getContext("2d"), img = bg.createImageData(N, N);
  const tidy = (s) => { s.l = Math.min(s.l, s.n - 1); if ("m" in s) s.m = Math.min(s.m, s.l); };

  const many = (k, one, more = one + "s") => (k || "no") + " " + (k === 1 ? one : more);
  function paint(s) {                                            // the slice as a picture, in the colours of the page
    const d = img.data;
    s.v.forEach((u, i) => {
      const b = Math.pow(Math.abs(u) / s.max, s.wave > 1 ? 0.6 : 0.7);
      Lab.tone(d, 4 * i, s.wave < 2 || u > 0 ? b : 0, s.wave < 2 || u > 0 ? 0 : b);
    });
    bg.putImageData(img, 0, 0);
  }
  /* A thin ring round the middle, across the axis: solid on the near side, dashed on the far side. */
  function equator(k, cam, e) {
    const all = Array.from({ length: 96 }, (_, i) => cam(0.93 * Math.cos(2 * Math.PI * i / 96), 0.93 * Math.sin(2 * Math.PI * i / 96), 0)), at = Math.max(0, all.findIndex((q, i) => q[2] >= 0 && all[(i + 95) % 96][2] < 0));
    const ring = [...all.slice(at), ...all.slice(0, at)], back = ring.findIndex((q) => q[2] < 0), path = (p) => p.map(([u, v]) => [u * e, v * e]);
    k.g.globalAlpha = 0.6; k.line(path(back < 0 ? [...ring, ring[0]] : ring.slice(0, back + 1)), k.soft, 1.5);
    if (back >= 0) { k.g.globalAlpha = 0.45; k.line(path([...ring.slice(back), ring[0]]), k.soft, 1.5, [7, 9]); }
    k.g.globalAlpha = 1;
  }
  Lab("fig1", { h: 560, animate: true, turn: true, label: "A state of the hydrogen atom",
    say: (s) => "State n = " + s.n + ", l = " + s.l + ", m = " + s.m + ". It has " + many(s.n - s.l - 1, "empty shell") + " and " + many(s.l - s.m, "empty cone or plane", "empty cones or planes") + " across the axis. " + (s.m ? "The wave makes " + many(s.m, "full turn") + " round the axis." : "It is the same all the way round."),
    find: [["Find a state with two empty shells.", (s) => s.n - s.l - 1 === 2], ["Find the flattest ring with n = 4.", (s) => s.n === 4 && s.m === 3]],
   
    controls: [{ name: "wave", options: ["In 3D", "A slice, chance", "A slice, wave"], value: 0 },
      { name: "n", label: "n", min: 1, max: 4, step: 1, value: 2 }, { name: "l", label: "ℓ", min: 0, max: 3, step: 1, value: 1 }, { name: "m", label: "m", min: 0, max: 3, step: 1, value: 0 }],
    step(s, dt) { if (!s.held) s.yaw += 0.25 * dt; },
    paint,
    change(s) {
      tidy(s); s.half = Lab.atom.half(s.n); const R = radial(s.n, s.l), A = angle[s.l + "," + s.m], v = new Float32Array(N * N); let max = 0;
      for (let j = 0, i = 0; j < N; j++) for (let q = 0; q < N; q++, i++) {
        const x = ((q + 0.5) / N * 2 - 1) * s.half, z = (1 - (j + 0.5) / N * 2) * s.half, r = Math.hypot(x, z);
        v[i] = R(r) * A(z / r, Math.abs(x) / r) * (x < 0 && s.m % 2 ? -1 : 1); max = Math.max(max, Math.abs(v[i]));
      }
      s.v = v; s.max = max; paint(s); s.pts = scatter(s.n, s.l, s.m, 16000);
    },
    draw(k, s, t) {
      if (s.wave) k.g.drawImage(buf, 0, 0, 560, 560);
      else { const cam = k.camera(260, 260, 255, s.yaw, s.pitch); k.g.drawImage(sky(s.pts, cam, t), 0, 0, 560, 560); const e = 560 / 520, [a, b] = cam(0, 0, 0.93), [c, d] = cam(0, 0, -0.93); k.g.globalAlpha = 0.5; k.arrow(c * e, d * e, a * e, b * e, k.soft, 1.5); k.g.globalAlpha = 1; equator(k, cam, e); k.text("drag, or use the arrow keys", 8, 550, { c: k.soft, size: 17 }); }
      { // a size bar on the picture: the largest round length that stays short
        const ppn = (s.wave ? 280 : 274.6) / (s.half * 0.0529), len = [0.1, 0.2, 0.5, 1, 2].filter((v) => v * ppn <= 170).pop(), x1 = 546, x0 = x1 - len * ppn;
        k.line([[x0, 530], [x1, 530]], k.ink, 2.5); for (const x of [x0, x1]) k.line([[x, 522], [x, 538]], k.ink, 2.5); k.text(len + " nm", (x0 + x1) / 2, 514, { align: "center", size: 18 });
      }
      k.text(s.n + "spdf"[s.l] + (s.l ? ", m = " + s.m : ""), 600, 48, { size: 30, bold: true });
      k.text("energy " + (-13.6057 / s.n ** 2).toFixed(2) + " eV", 600, 88);
      k.text("empty shells: " + (s.n - s.l - 1), 600, 128); k.text("cuts through the middle: " + s.l, 600, 156);
      k.text("picture is " + Math.round(2 * s.half * 0.0529 * 10) / 10 + " nm wide", 600, 196, { c: k.soft, size: 18 });
      for (let i = 0; i < 120; i++) {                              // the wave on a circle round the axis
        const a = i / 120 * 2 * Math.PI, v = Math.cos(s.m * a - 1.2 * t), g = k.g;
        g.strokeStyle = v > 0 ? k.violet : k.cyan; g.globalAlpha = 0.15 + 0.85 * Math.abs(v); g.lineWidth = 26; g.beginPath(); g.arc(720, 390, 90, -a - 0.056, -a); g.stroke(); g.globalAlpha = 1;
      }
      k.text("the wave, seen from above", 720, 530, { align: "center", c: k.soft, size: 18 });
    } });

  Lab("fig2", { h: 464, foot: true, label: "The valley an electron lives in, and its cloud",
    say: (s) => "n = " + s.n + ", l = " + s.l + ". Energy " + (-13.6057 / s.n ** 2).toFixed(2) + " electronvolts. " + (s.l ? "The valley has a wall near the nucleus that keeps the electron away from it." : "The valley has no wall near the nucleus, so the electron can be found right at it."),
    find: [["Raise a wall that keeps the electron away from the nucleus.", (s) => s.l > 0]],
   
    controls: [{ name: "n", label: "n", min: 1, max: 4, step: 1, value: 1 }, { name: "l", label: "ℓ", min: 0, max: 3, step: 1, value: 0 }],
    change: tidy,
    draw(k, s) {
      const { n, l } = s, R = radial(n, l), rmax = 2.2 * n * n + 6 * n, E = -13.6057 / n ** 2, root = Math.sqrt(1 - l * (l + 1) / n ** 2), a = n * n * (1 - root), b = n * n * (1 + root);
      const lo = l ? -13.6057 / (l * (l + 1)) * 1.25 : 2.6 * E, up = -0.9 * E, p = k.plot({ x: 70, y: 40, w: 790, h: 230, xr: [0, rmax], yr: [lo, up], yl: "energy (eV)", yt: [0, +E.toFixed(2)] });
      k.box(p.X(a), 40, p.X(b) - p.X(a), 390, k.violet, 0.1);
      p.curve((r) => -27.2114 / r + 13.6057 * l * (l + 1) / (r * r), k.soft, 3); k.line([[70, p.Y(E)], [860, p.Y(E)]], k.ink, 2, [8, 6]);
      const M = 900, P = Array.from({ length: M + 1 }, (_, i) => { const r = rmax * i / M; return (r * R(r)) ** 2; }), top = Math.max(...P); let out = 0, all = 0;
      const pt = (i) => [70 + 790 * i / M, 430 - 130 * P[i] / top];
      for (let i = 0; i < M; i++) { const r = rmax * (i + 0.5) / M, far = r < a || r > b; all += P[i]; if (far) out += P[i]; k.area([[pt(i)[0], 430], pt(i), pt(i + 1), [pt(i + 1)[0], 430]], far ? k.red : k.violet, far ? 0.75 : 0.45); }
      k.line([[70, 430], [860, 430]], k.soft, 1.5);
      k.text("distance from the nucleus: 0 to " + rmax.toFixed(0) + " Bohr radii", 860, 452, { c: k.soft, size: 17, align: "right" });
      k.foot("Outside the crossings: " + (100 * out / all).toFixed(0) + "% of the time");
    } });
})();
