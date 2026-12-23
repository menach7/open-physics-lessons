(function () {
  "use strict";
  const HC = 1239.84, H = 4.13567, metals = [["Sodium", 2.46], ["Zinc", 4.31], ["Copper", 4.70]];
  const hue = (nm) => (nm < 380 ? "#8b5cf6" : nm < 440 ? "#6d4cff" : nm < 490 ? "#2f7bff" : nm < 510 ? "#12a5a0" : nm < 570 ? "#2f9e44" : nm < 590 ? "#d9a400" : nm < 620 ? "#f07818" : "#e03131");

  Lab("fig1", { h: 480, animate: true, warm: 1.5, label: "Light falls on metal and electrons may leave",
    say: (s) => { const K = HC / s.nm - metals[s.m][1]; return metals[s.m][0] + " under light of " + s.nm + " nanometres, brightness " + s.b + ". " + (K > 0 ? "Electrons leave with up to " + K.toFixed(2) + " electronvolts." : "Each photon is " + (-K).toFixed(2) + " electronvolts too weak. No electrons leave."); },
    find: [["Find the longest wavelength that frees electrons from sodium.", (s) => s.m === 0 && s.nm >= 500 && s.nm <= 504], ["Free electrons from copper.", (s) => s.m === 2 && HC / s.nm > 4.7]],
   
    controls: [{ name: "m", label: "Metal", options: metals.map((x) => x[0]), value: 0 },
      { name: "nm", label: "Wavelength", min: 200, max: 700, step: 1, value: 650, show: (v) => v + " nm" },
      { name: "b", label: "Brightness", min: 1, max: 10, step: 1, value: 4 }],
    init(s) { s.ph = []; s.el = []; s.due = 0; s.out = 0; },
    change(s) { s.el = []; s.ph = []; },
    step(s, dt) {
      const K = HC / s.nm - metals[s.m][1];
      s.due += dt * s.b * 1.6;
      while (s.due > 1) { s.due--; s.ph.push({ x: 150 + Math.random() * 500, y: -60 }); }
      s.ph.forEach((p) => { p.y += 420 * dt; p.x += 150 * dt; if (p.y > 385) { p.gone = true; if (K > 0) s.el.push({ x: p.x, y: 385, v: 190 * Math.sqrt(K), a: 0.5 - Math.random() }); } });
      s.el.forEach((e) => { e.y -= e.v * Math.cos(e.a) * dt; e.x += e.v * Math.sin(e.a) * dt; });
      s.ph = s.ph.filter((p) => !p.gone); s.el = s.el.filter((e) => e.y > 90 && e.x > 0 && e.x < 900);
    },
    draw(k, s) {
      const E = HC / s.nm, phi = metals[s.m][1], K = E - phi, c = hue(s.nm);
      k.box(0, 390, 900, 90, k.soft, 0.35); k.text(metals[s.m][0] + ": leaving costs " + phi.toFixed(2) + " eV", 24, 442);
      s.ph.forEach((p) => k.line(Array.from({ length: 22 }, (_, i) => { const u = i * 2.6, w = 6 * Math.sin(i * 60 / (s.nm / 11)); return [p.x - 0.336 * u + 0.94 * w, p.y - 0.94 * u - 0.336 * w]; }), c, 3));
      s.el.forEach((e) => k.dot(e.x, e.y, 7, k.ink));
      k.box(0, 0, 900, 78, k.wash);
      k.text("One photon brings " + E.toFixed(2) + " eV" + (s.nm < 380 ? " (ultraviolet)" : ""), 24, 32);
      k.text(K > 0 ? "Fastest electrons keep " + K.toFixed(2) + " eV" : "Too little. Nothing comes out.", 24, 62, { bold: true });
    } });

  Lab("fig2", { h: 440, label: "Energy of the fastest electrons against frequency",
    say: (s) => "At " + s.f + " terahertz: " + metals.map(([n, phi]) => { const K = H * s.f / 1000 - phi; return n + (K > 0 ? " gives electrons up to " + K.toFixed(2) + " electronvolts" : " gives none"); }).join(", ") + ". The three lines have the same slope.",
    find: [["Find the lowest frequency that works for zinc.", (s) => s.f >= 1040 && s.f <= 1050]],
   
    controls: [{ name: "f", label: "Frequency", min: 400, max: 1500, step: 5, value: 900, show: (v) => v + " THz" }],
    draw(k, s) {
      const p = k.plot({ x: 70, y: 50, w: 620, h: 310, xr: [400, 1500], yr: [0, 4], xl: "frequency of the light (THz)", yl: "energy of the fastest electrons (eV)", xt: [400, 700, 1000, 1300], yt: [0, 1, 2, 3, 4] });
      const cs = [k.violet, k.cyan, k.red];
      k.line([[p.X(s.f), 50], [p.X(s.f), 360]], k.soft, 1.5, [4, 5]);
      metals.forEach(([n, phi], i) => {
        const K = (f) => H * f / 1000 - phi;
        p.curve((f) => (K(f) < 0 ? NaN : K(f)), cs[i]);
        k.text(n, 706, Math.max(70, p.Y(K(1500))) + [0, 0, 14][i], { bold: true });
        if (K(s.f) > 0) { k.dot(p.X(s.f), p.Y(K(s.f)), 7, cs[i]); }
        k.text(K(s.f) > 0 ? K(s.f).toFixed(2) + " eV" : "nothing", 808, Math.max(70, p.Y(K(1500))) + [0, 0, 14][i], { c: k.soft });
      });
    } });
})();
