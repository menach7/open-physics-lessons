(function () {
  "use strict";
  const E1 = 0.37603, top = 12, level = (n, L) => E1 * n * n / (L * L);         // eV, with L in nm
  const waves = (s) => Math.sqrt(s.E / E1) * s.L;                               // how many half waves fit in the box
  Lab("fig1", { h: 470, label: "A wave in a box as long as a chain molecule, and the ladder of energies that fit",
    say: (s) => { const n = waves(s), near = Math.round(n), fits = near > 0 && Math.abs(n - near) < 0.02; return "Box " + s.L.toFixed(2) + " nanometres wide, energy " + s.E.toFixed(2) + " electronvolts. " + n.toFixed(2) + " half waves fit. " + (fits ? "This is step " + near + ": the wave is zero at both walls." : "The wave does not end at zero at the right wall, so this energy is not allowed."); },
    find: [["Reach step 4.", (s) => Math.abs(waves(s) - 4) < 0.02], ["Make a box with only two steps below 12 eV.", (s) => level(2, s.L) <= top && level(3, s.L) > top]],
   
    controls: [{ name: "E", label: "Energy", min: 0.02, max: top, value: 0.9, show: (v) => v.toFixed(2) + " eV" },
      { name: "L", label: "Width of the box", min: 0.4, max: 2, step: 0.01, value: 1, show: (v) => v.toFixed(2) + " nm" },
      { label: "Go to the next step", press(s) { const n = Math.floor(waves(s) + 1.0001); if (level(n, s.L) <= top) s.E = level(n, s.L); else s.E = level(1, s.L); } }],
    draw(k, s) {
      const n = waves(s), near = Math.round(n), fits = near > 0 && Math.abs(n - near) < 0.02, w = 260 * s.L, x0 = 300 - w / 2, y = 235;
      // above the box, a molecule it is roughly like: about 0.14 nm for each bond (benzene's bonds, Wikipedia "Benzene"; a chain
      // of alternating bonds as a box: Wikipedia "Particle in a box", "Conjugated polyenes", which also says it is not perfect)
      k.text("a chain molecule, as long as the box", 300, 32, { align: "center", size: 18, c: k.soft });
      Lab.parts.chain(k, x0, x0 + w, 66, Math.round(s.L / 0.14));
      for (const x of [x0, x0 + w]) k.line([[x, 86], [x, 100]], k.soft, 1.5, [3, 4]);
      k.box(x0 - 14, 100, 14, 310, k.ink); k.box(x0 + w, 100, 14, 310, k.ink);
      k.line([[x0, y], [x0 + w, y]], k.soft, 1.5, [4, 5]);
      const c = fits ? k.violet : k.red;
      k.line(Array.from({ length: 401 }, (_, i) => [x0 + w * i / 400, y - 110 * Math.sin(n * Math.PI * i / 400)]), c, 4);
      const end = Math.sin(n * Math.PI); if (!fits) { k.line([[x0 + w, y], [x0 + w, y - 110 * end]], k.red, 6); k.dot(x0 + w, y - 110 * end, 7); }
      k.box(0, 422, 900, 48, k.wash); k.text(fits ? "It fits: " + near + (near === 1 ? " half wave" : " half waves") : "It does not fit", 24, 453, { bold: true });
      const p = k.plot({ x: 690, y: 50, w: 180, h: 360, xr: [0, 1], yr: [0, top], yl: "energy (eV)", yt: [0, 3, 6, 9, 12] });
      const at = []; for (let i = 1; level(i, s.L) <= top; i++) { at[i] = p.Y(level(i, s.L)); k.line([[700, at[i]], [835, at[i]]], k.violet, 4); }
      for (let i = Math.min(5, at.length - 1), over = -1e9; i > 0; i--) if (at[i] - over >= 18 && p.Y(0) - at[i] >= 9) { k.text(String(i), 845, at[i] + 6, { size: 17 }); over = at[i]; }
      k.line([[690, p.Y(s.E)], [838, p.Y(s.E)]], c, 2, [6, 5]); k.dot(690, p.Y(s.E), 7, c);
    } });

  Lab("fig2", { h: 380, label: "The chance of finding the electron at each place in the box",
    say: (s) => "Step " + s.n + ". The chance has " + s.n + (s.n === 1 ? " hump" : " equal humps") + " and " + (s.n - 1) + " places inside the box where it is zero.",
    find: [["Find the step with exactly six places inside where the electron is never found.", (s) => s.n === 7]],
   
    controls: [{ name: "n", label: "Step", min: 1, max: 30, step: 1, value: 1 }],
    draw(k, s) {
      const p = k.plot({ x: 60, y: 50, w: 780, h: 260, xr: [0, 1], yr: [0, 2.2], xl: "place in the box", yl: "chance of finding the electron there" });
      const f = (x) => 2 * Math.sin(s.n * Math.PI * x) ** 2, pts = Array.from({ length: 1201 }, (_, i) => [p.X(i / 1200), p.Y(f(i / 1200))]);
      k.area([[60, p.Y(0)], ...pts, [840, p.Y(0)]], k.violet, 0.25); k.line(pts, k.violet, s.n > 12 ? 2 : 3);
      k.line([[60, p.Y(1)], [840, p.Y(1)]], k.red, 2, [8, 6]); k.line([[610, 30], [650, 30]], k.red, 2, [8, 6]); k.text("a bouncing ball", 664, 36, { size: 18 });
    } });
})();
