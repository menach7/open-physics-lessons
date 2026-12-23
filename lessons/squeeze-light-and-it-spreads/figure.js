(function () {
  "use strict";
  const L = 2, I = (s, x) => { const b = Math.PI * s.w * 1e-6 * x * 1e-3 / Math.hypot(L, x * 1e-3) / (s.l * 1e-9); return Math.abs(b) < 1e-6 ? 1 : (Math.sin(b) / b) ** 2; }, band = (s) => 2 * s.l * 1e-9 * L / (s.w * 1e-6) * 1000;      // x and band in mm
  Lab("fig1", { h: 500, label: "Light on a screen behind a gap",
    say: (s) => "Gap " + s.w + " micrometres, light of " + s.l + " nanometres. The bright middle is " + band(s).toFixed(0) + " millimetres wide on the screen. Straight lines would give " + (s.w / 1000).toFixed(2) + " millimetres.",
    find: [["Make the bright middle 5 cm wide.", (s) => Math.abs(band(s) - 50) < 1.5], ["With a 40 µm gap, find the colour that spreads least.", (s) => s.w === 40 && s.l <= 405]],
    controls: [{ name: "w", label: "Gap", min: 10, max: 300, step: 2, value: 200, show: (v) => v + " µm" }, { name: "l", label: "Wavelength", min: 400, max: 700, step: 5, value: 630, show: (v) => v + " nm" }],
    draw(k, s) {
      const X = (x) => 450 + 5.2 * x, c = Lab.colour(s.l); k.box(30, 60, 840, 120, "#0b0d1c"); for (let x = -80.6; x < 80.6; x += 0.2) k.box(X(x), 60, 1.6, 120, c, Math.min(1, I(s, x) ** 0.5));
      k.line([[X(-s.w / 2000) - 1, 50], [X(-s.w / 2000) - 1, 190]], k.soft, 1.5); k.line([[X(s.w / 2000) + 1, 50], [X(s.w / 2000) + 1, 190]], k.soft, 1.5); k.text("what you see on the screen", 30, 40, { c: k.soft }); k.text("straight lines would stay in here", 462, 40, { c: k.soft, size: 18 });
      const p = k.plot({ x: 30.9, y: 230, w: 838.2, h: 170, xr: [-80.6, 80.6], yr: [0, 1.05], yl: "brightness", xl: "place on the screen (mm)", xt: [-80, -60, -40, -20, 0, 20, 40, 60, 80] }); p.curve((x) => I(s, x), k.violet, 3, [], 1200);
      const b = Math.min(80, band(s) / 2); k.text("bright middle: " + band(s).toFixed(0) + " mm wide", 450, 490, { bold: true, align: "center", size: 22 });
    } });

  const J = []; for (let i = 0; i <= 600; i++) { const u = i / 20; let v = 0; for (let j = 0; j < 80; j++) { const t = (j + 0.5) * Math.PI / 80; v += Math.cos(t - u * Math.sin(t)); } J.push(i ? (2 * v / 80 / u) ** 2 : 1); }
  const airy = (u) => { u = Math.abs(u) * 20; const i = Math.floor(u); return i >= 600 ? 0 : J[i] + (J[i + 1] - J[i]) * (u - i); }, limit = (s) => 1.22 * 550e-9 / (s.D * 1e-3), apart = (s) => 1.5 / (s.d * 1000);
  const N = 300, H = 120, buf = Object.assign(document.createElement("canvas"), { width: N, height: H }), bg = buf.getContext("2d"), img = bg.createImageData(N, H);
  Lab("fig2", { h: 500, label: "Two far headlights seen through a round opening",
    say: (s) => "Opening " + s.D.toFixed(1) + " millimetres, headlights " + s.d + (s.d === 1 ? " kilometre away. They are " : " kilometres away. They are ") + (apart(s) / limit(s)).toFixed(2) + " times the limit apart. " + (apart(s) >= limit(s) ? "You can tell them apart." : "They merge into one."),
    find: [["With an eye of 3 mm, find how far away they merge.", (s) => Math.abs(s.D - 3) < 0.06 && s.d >= 6.5 && s.d <= 7.1], ["Tell them apart from 30 km.", (s) => s.d >= 30 && apart(s) >= limit(s)]],
    controls: [{ name: "D", label: "Opening", min: 1, max: 40, step: 0.5, value: 3, show: (v) => v.toFixed(1) + " mm" }, { name: "d", label: "Distance", min: 1, max: 60, step: 0.1, value: 3, show: (v) => v.toFixed(1) + " km" }],
    draw(k, s) {
      const half = Math.max(1.4 * apart(s), 2.2 * limit(s)), q = Math.PI * s.D * 1e-3 / 550e-9, h = apart(s) / 2, one = (x, y) => airy(q * Math.hypot(x - h, y)) + airy(q * Math.hypot(x + h, y)), d = img.data, top = Math.max(one(h, 0), one(0, 0));
      for (let j = 0, i = 0; j < H; j++) for (let n = 0; n < N; n++, i++) { const v = Math.min(1, one((n + 0.5 - N / 2) / (N / 2) * half, (j + 0.5 - H / 2) / (N / 2) * half) / top) ** 0.6; d[4 * i] = 11 + 244 * v * v; d[4 * i + 1] = 13 + 236 * v; d[4 * i + 2] = 28 + 130 * v; d[4 * i + 3] = 255; }
      bg.putImageData(img, 0, 0); k.g.drawImage(buf, 125, 20, 650, 260); const p = k.plot({ x: 125, y: 300, w: 650, h: 130, xr: [-half, half], yr: [0, 1.05] }); p.curve((x) => airy(q * (x - h)) / top, k.cyan, 1.5, [5, 5]); p.curve((x) => airy(q * (x + h)) / top, k.cyan, 1.5, [5, 5]); p.curve((x) => one(x, 0) / top, k.violet);
      k.text(apart(s) >= limit(s) ? "Two lights" : apart(s) > 0.8 * limit(s) ? "Only just one" : "One light", 450, 476, { bold: true, align: "center", size: 24 }); k.text("each picture is scaled to fit", 880, 454, { c: k.soft, size: 17, align: "right" });
    } });

  const RW = 300, RH = 220, sea = Lab.ripples(RW, RH), PX = 2.9, LW = 14;    // seen from above; the wave is LW pixels long
  const at = (s, x, y) => { const n = Math.max(1, Math.round(s.g * 4)), w = s.g * LW; let a = 0, b = 0; for (let i = 0; i < n; i++) { const r = Math.hypot(x - 80, y - RH / 2 - ((i + 0.5) / n - 0.5) * w), f = 2 * Math.PI * r / LW, h = w / n * 0.27 * (x - 80) / Math.max(r, 2) / Math.sqrt(r + 2); a += h * Math.cos(f); b += h * Math.sin(f); } return [a, b]; };
  Lab("fig3", { h: 640, animate: true, label: "Waves going through a gap, seen from above",
    say: (s) => "The gap is " + s.g.toFixed(1) + " wavelengths wide. " + (s.g <= 1 ? "The wave fans out in half rings." : s.g < 4 ? "The wave spreads into a wide cone with still lines beside it." : "The wave goes on as a beam with nearly straight edges."),
    find: [["Turn the beam into half rings.", (s) => s.g <= 1], ["Make a beam that hardly spreads.", (s) => s.g >= 7]],
    controls: [{ name: "g", label: "Gap", min: 0.5, max: 9, step: 0.1, value: 5, show: (v) => v.toFixed(1) + " wavelengths" }],
    change(s) { sea.set((x, y) => (x < 78 ? [0.75 * Math.cos(2 * Math.PI * (x - 80) / LW), 0.75 * Math.sin(2 * Math.PI * (x - 80) / LW)] : x < 82 ? (Math.abs(y - RH / 2) < s.g * LW / 2 ? [0.75, 0] : null) : at(s, x, y))); },
    draw(k, s, t) { k.g.drawImage(sea.paint(3.2 * t), 15, 0, RW * PX, RH * PX); } });
})();
