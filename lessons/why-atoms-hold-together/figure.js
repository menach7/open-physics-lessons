(function () {
  "use strict";
  const HA = 27.2114, A0 = 0.0529177;                              // eV and nm
  function parts(R, sg, z) { const w = z * R, S = (1 + w + w * w / 3) * Math.exp(-w), J = 1 / w - Math.exp(-2 * w) * (1 + 1 / w), K = (1 + w) * Math.exp(-w); return { S, T: z * z * (0.5 + sg * (K - S / 2)) / (1 + sg * S), V: z * ((-1 - J - 2 * sg * K) / (1 + sg * S) + 1 / w) }; }
  const E = (R, sg, z) => { const p = parts(R, sg, z); return (p.T + p.V + 0.5) * HA; };          // against a lone atom, eV
  const w = 300, hh = 124, pic = Object.assign(document.createElement("canvas"), { width: w, height: hh }), g = pic.getContext("2d"), img = g.createImageData(w, hh);
  function cloud(R, sg) {
    const S = parts(R, sg, 1).S, N = 1 / Math.sqrt(2 * (1 + sg * S)), d = img.data;
    for (let j = 0, o = 0; j < hh; j++) for (let i = 0; i < w; i++, o += 4) {
      const x = (i + 0.5 - w / 2) / 15, y = (j + 0.5 - hh / 2) / 15, f = N * (Math.exp(-Math.hypot(x + R / 2, y)) + sg * Math.exp(-Math.hypot(x - R / 2, y))), u = Math.min(1, 1.25 * Math.abs(f));
      Lab.tone(d, o, f > 0 ? u : 0, f > 0 ? 0 : u);
    }
    g.putImageData(img, 0, 0); return N;
  }
  const slope = (s) => (E(s.R + 0.02, s.k ? -1 : 1, 1) - E(s.R - 0.02, s.k ? -1 : 1, 1)) / 0.04, verdict = (s) => (!s.k && Math.abs(s.R - 2.49) < 0.06 ? "balance" : Math.abs(slope(s)) < 0.1 ? "hardly any force" : slope(s) > 0 ? "pulled together" : "pushed apart");
  Lab("fig1", { h: 664, label: "A hydrogen lamp, and one of its molecules that lost an electron, enlarged: one electron shared by two nuclei",
    say: (s) => { const sg = s.k ? -1 : 1, e = E(s.R, sg, 1); return (s.k ? "Out of step" : "In step") + ", nuclei " + (s.R * A0).toFixed(3) + " nanometres apart. The energy is " + Math.abs(e).toFixed(2) + " electronvolts " + (e < 0 ? "below" : "above") + " that of separate atoms. " + { balance: "The pushes and pulls balance.", "hardly any force": "There is hardly any force.", "pulled together": "The nuclei are pulled together.", "pushed apart": "The nuclei are pushed apart." }[verdict(s)]; },
    find: [["Bring the nuclei closer until the arrows vanish.", (s) => !s.k && Math.abs(s.R - 2.5) < 0.06], ["Make the electron vanish from the middle.", (s) => s.k === 1]],
    controls: [{ name: "k", options: ["In step", "Out of step"], value: 0 }, { name: "R", label: "Distance", min: 1, max: 9, step: 0.05, value: 6, show: (v) => (v * A0).toFixed(3) + " nm" }],
    draw(k, s) {
      const sg = s.k ? -1 : 1, N = cloud(s.R, sg), X = (x) => 450 + 45 * x, y = 186;
      k.g.save(); k.g.translate(0, 14);
      /* on top: the lamp. In its spark some H2 molecules lose one electron; what is left is the thing below, H2+ */
      Lab.parts.hydrogenLamp(k, 30, 22, 190, { h: 34, drop: 44 }); Lab.parts.frame(k, [112, 10, 136, 34], [268, 10], [268, 62]);
      k.text("a hydrogen lamp. In its spark, some molecules", 282, 30, { size: 18 }); k.text("lose one electron. One of them, enlarged:", 282, 58, { size: 18 });
      k.g.save(); k.g.translate(0, 86); k.g.drawImage(pic, 0, 0, 900, 372);
      const F = -slope(s), L = 95 * Math.tanh(F / 1.6), a = X(-s.R / 2), b = X(s.R / 2);
      if (Math.abs(L) > 3) { const o = L > 0 ? 14 : 14 - L; k.arrow(a - o, y, a - o - L, y, k.gold, 5); k.arrow(b + o, y, b + o + L, y, k.gold, 5); }
      k.dot(a, y, 9, k.red); k.dot(b, y, 9, k.red); k.text("+", a, y + 6, { align: "center", bold: true, size: 18, c: k.paper }); k.text("+", b, y + 6, { align: "center", bold: true, size: 18, c: k.paper });
      const xs = Array.from({ length: 361 }, (_, i) => -9.9 + i * 0.055), rho = (x) => (N * (Math.exp(-Math.abs(x + s.R / 2)) + sg * Math.exp(-Math.abs(x - s.R / 2)))) ** 2, apart = (x) => (Math.exp(-2 * Math.abs(x + s.R / 2)) + Math.exp(-2 * Math.abs(x - s.R / 2))) / 2;
      k.area([[X(-9.9), 500], ...xs.map((x) => [X(x), 500 - 95 * rho(x)]), [X(9.9), 500]], k.violet, 0.45); k.line(xs.map((x) => [X(x), 500 - 95 * rho(x)]), k.violet, 3); k.line(xs.map((x) => [X(x), 500 - 95 * apart(x)]), k.soft, 2, [7, 6]); k.line([[0, 500], [900, 500]], k.line_, 1.5);
      k.text("chance along the line", 24, 404, { size: 18 }); k.text("dashed: at one or the other", 24, 428, { size: 18, c: k.soft });
      const e = E(s.R, sg, 1); k.box(0, 516, 900, 48, k.wash); k.text("energy: " + Math.abs(e).toFixed(2) + " eV " + (e < 0 ? "below" : "above") + " separate atoms", 24, 547, { bold: true }); k.text(verdict(s), 876, 547, { align: "right", c: k.gold });
      const bar = 0.1 / A0 * 45, bx = 876 - bar;      // 0.1 nm on the scale of the picture: 45 units to a Bohr radius
      k.line([[bx, 388], [876, 388]], k.ink, 3); for (const x of [bx, 876]) k.line([[x, 381], [x, 395]], k.ink, 2); k.text("0.1 nm", bx + bar / 2, 418, { align: "center" });
      k.g.restore(); k.g.restore();
    } });

  const deepest = (z) => { let b = [1e9, 0]; for (let R = 0.8; R < 6; R += 0.01) { const e = E(R, 1, z); if (e < b[0]) b = [e, R]; } return b; };
  Lab("fig2", { h: 492, label: "Energy of the bond against distance",
    say: (s) => { const [e, R] = deepest(s.z), p = parts(R, 1, s.z); return "Cloud " + s.z.toFixed(2) + " times as tight as in a lone atom. Deepest point " + (-e).toFixed(2) + " electronvolts below, at " + (R * A0).toFixed(3) + " nanometres. Compared with a lone atom, the energy of motion changes by " + ((p.T - 0.5) * HA).toFixed(1) + " and the attraction with the push by " + ((p.V + 1) * HA).toFixed(1) + " electronvolts."; },
    find: [["Find the tightness with the deepest valley.", (s) => Math.abs(s.z - 1.24) < 0.021]],
    controls: [{ name: "z", label: "Tightness of the cloud", min: 0.8, max: 1.6, step: 0.01, value: 1, show: (v) => v.toFixed(2) + " ×" }],
    draw(k, s) {
      const [e, R] = deepest(s.z), q = parts(R, 1, s.z), p = k.plot({ x: 70, y: 50, w: 520, h: 350, xr: [0, 0.4], yr: [-3.5, 6], xl: "distance between the nuclei (nm)", yl: "energy (eV)", xt: [0, 0.1, 0.2, 0.3, 0.4], yt: [-2, 0, 2, 4, 6] });
      k.line([[70, p.Y(0)], [590, p.Y(0)]], k.soft, 2, [7, 6]); p.curve((x) => (x < 0.02 ? 99 : E(x / A0, -1, s.z)), k.cyan); p.curve((x) => (x < 0.02 ? 99 : E(x / A0, 1, s.z)), k.violet);
      k.ring(p.X(0.106), p.Y(-2.79), 10, k.gold, 3); k.dot(p.X(R * A0), p.Y(e), 7, k.violet); k.text("out of step", 420, p.Y(3.2), { size: 18 }); k.dot(406, p.Y(3.2) - 6, 6, k.cyan); k.text("in step", 420, p.Y(-1.9), { size: 18 }); k.dot(406, p.Y(-1.9) - 6, 6, k.violet);
      k.text("deepest: " + (-e).toFixed(2) + " eV", 640, 74, { bold: true }); k.text("at " + (R * A0).toFixed(3) + " nm", 640, 100); k.ring(650, 128, 7, k.gold, 3); k.text("measured", 666, 134, { size: 18, c: k.soft });
      const bar = (x, v, c, n) => { const h = v * 7; k.box(x, 290 - Math.max(0, h), 60, Math.abs(h), c, 0.85); k.text((v > 0 ? "+" : "−") + Math.abs(v).toFixed(1), x + 30, h > 0 ? 282 - h : 308 - h, { align: "center", size: 18 }); n.forEach((l, i) => k.text(l, x + 30, 430 + 20 * i, { align: "center", size: 18, c: k.soft })); };
      k.line([[640, 290], [860, 290]], k.soft, 2); k.text("change (eV)", 750, 476, { align: "center", size: 18, c: k.soft }); bar(660, (q.T - 0.5) * HA, k.red, ["motion"]); bar(780, (q.V + 1) * HA, k.green, ["attraction", "and push"]);
    } });
})();
