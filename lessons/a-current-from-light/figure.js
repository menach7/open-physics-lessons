(function () {
  "use strict";
  const VT = 0.02585, J0 = 1e-12, JL = 0.040, GAP = 1.12, EDGE = 1239.84 / GAP;               // amperes per cm², full sun
  const out = (V, light) => light - J0 * Math.expm1(V / VT);                                   // current leaving the cell
  const VOC = VT * Math.log(JL / J0 + 1);
  const lit = (s) => (s.l < EDGE ? JL : 0);
  const back = (V) => J0 * Math.expm1(V / VT) / JL;                                            // electrons running back, as a share of those the slope sorts in full sun
  const E = 170, VB = 0.75, low = 420, g = GAP * E;
  const up = (x, V) => low - g - (VB - V) * E * (1 - 1 / (1 + Math.exp(-(x - 360) / 26))), dn = (x, V) => up(x, V) + g;
  const colour = (l) => (l > 730 ? "#c4586a" : Lab.colour(l));
  Lab("fig1", { h: 560, animate: true, warm: 4, label: "Light on a junction, with the wire open or joined",
    say: (s) => "Light of " + s.l + " nanometres, wire " + (s.wire ? "joined" : "open") + ". " + (s.l > EDGE ? "Each photon has less energy than the gap and passes straight through. " : "Photons lift electrons and leave holes. The slope sorts them. ") + "The voltage is " + s.V.toFixed(2) + " volts" + (!s.wire && back(s.V) > 0.05 ? ", with electrons running back over the slope," : "") + " and the current in the wire " + (s.wire ? (1000 * out(s.V, lit(s))).toFixed(0) : "0") + " milliamperes.",
    find: [["Find light that passes straight through.", (s) => s.l > EDGE], ["Let the voltage climb to its full value.", (s) => !s.wire && s.V > 0.62]],
    controls: [{ name: "l", label: "Colour of the light", min: 400, max: 1300, step: 10, value: 600, show: (v) => v + " nm" }, { name: "wire", label: "Wire", options: ["Open", "Joined"], value: 0 }],
    init(s) { s.V = 0; s.ph = []; s.due = 0; s.go = 0; s.ran = []; s.owed = 0; },
    change(s, name) { if (name === "wire") { s.ran = []; s.owed = 0; } },
    step(s, dt) {
      if (s.wire) s.V *= Math.exp(-4 * dt); else s.V = Math.max(0, s.V + dt * 0.2 * out(s.V, lit(s)) / JL);
      s.go += dt * (s.wire ? out(s.V, lit(s)) / JL : 0);
      s.due += 3.5 * dt; while (s.due > 1) { s.due--; const near = Math.random() < 0.7; s.ph.push({ x: near ? 290 + 140 * Math.random() : (Math.random() < 0.5 ? 60 + 140 * Math.random() : 520 + 140 * Math.random()), near, a: 0 }); }
      s.ph.forEach((p) => { p.a += dt; }); s.ph = s.ph.filter((p) => p.a < 2.2);
      s.owed += s.wire ? 0 : 3.5 * 0.7 * back(s.V) * dt; while (s.owed >= 1) { s.owed--; s.ran.push({ to: 90 + 140 * Math.random(), a: 0 }); }      // 3.5 photons a second, 7 in 10 sorted
      s.ran.forEach((p) => { p.a += dt; }); s.ran = s.ran.filter((p) => p.a < (500 - p.to) / 260 + 0.4);
    },
    draw(k, s) {
      const V = s.V, xs = Array.from({ length: 141 }, (_, i) => 20 + 5 * i), c = colour(s.l);
      k.area([...xs.map((x) => [x, up(x, V)]), [720, 20], [20, 20]], k.cyan, 0.07); k.area([...xs.map((x) => [x, dn(x, V)]), [720, 470], [20, 470]], k.cyan, 0.2);
      k.line(xs.map((x) => [x, up(x, V)]), k.ink, 3); k.line(xs.map((x) => [x, dn(x, V)]), k.ink, 3);
      const n = Math.round(14 * V / VOC);                                                       // the pile that makes the voltage
      for (let i = 0; i < 6 + n; i++) { const x = 705 - (i % 10) * 22, y = up(x, V) - 9 - 16 * Math.floor(i / 10); k.dot(x, y, 7, k.violet); const x2 = 35 + (i % 10) * 22; k.ring(x2, dn(x2, V) + 10 + 16 * Math.floor(i / 10), 7, k.violet, 2.5); }
      s.ph.forEach((p) => {
        const wave = (y1) => k.line(Array.from({ length: 30 }, (_, i) => [p.x + 6 * Math.sin(i * 0.9), y1 - 90 + i * 3]), c, 3);
        const T = 0.35;
        if (p.a < T) { const u = p.a / T; wave(s.l > EDGE ? 100 + 400 * u : 100 + (dn(p.x, V) - 100) * u); return; }
        if (s.l > EDGE) { if (p.a < 2 * T) wave(500); return; }
        const a = p.a - T, high = Math.max(34, dn(p.x, V) - 1239.84 / s.l * E);
        if (a < 0.4) { const u = a / 0.4; k.dot(p.x, high + (up(p.x, V) - 9 - high) * u * u, 7, k.violet); k.ring(p.x, dn(p.x, V) + 10, 7, k.violet, 2.5); return; }
        const b = a - 0.4;
        if (p.near) { const ex = Math.min(690, p.x + 260 * b), hx = Math.max(50, p.x - 260 * b); if (ex < 690) k.dot(ex, up(ex, V) - 9, 7, k.violet); if (hx > 50) k.ring(hx, dn(hx, V) + 10, 7, k.violet, 2.5); }
        else { const u = Math.min(1, b / 0.7), y = up(p.x, V) - 9 + (dn(p.x, V) + 10 - up(p.x, V) + 9) * u * u; if (b < 0.8) { k.dot(p.x, y, 7, k.violet); k.ring(p.x, dn(p.x, V) + 10, 7, k.violet, 2.5); } }
      });
      s.ran.forEach((p) => {                                                                    // left over the slope, then down into a hole
        const t0 = (500 - p.to) / 260, x = Math.max(p.to, 500 - 260 * p.a), u = Math.max(0, (p.a - t0) / 0.4), top = up(x, V) - 24, hole = dn(x, V) + 10;
        if (u > 0) k.ring(x, hole, 7, k.violet, 2.5); k.dot(x, top + (hole - top) * u * u, 7, k.gold);
      });
      if (s.ran.length) k.text("← running back", 215, up(250, V) - 46, { align: "center", c: k.gold, size: 18 });
      k.text("holes collect", 30, 455, { c: k.soft }); k.text("electrons collect", 710, 455, { c: k.soft, align: "right" }); k.text("slope", 360, 455, { c: k.soft, align: "center" });
      k.line([[40, 470], [40, 510], [320, 510]], k.ink, 3); k.line([[420, 510], [700, 510], [700, 470]], k.ink, 3);
      k.line([[320, 510], s.wire ? [420, 510] : [405, 478]], k.ink, 4); k.dot(320, 510, 5, k.ink); k.dot(420, 510, 5, k.ink); k.text(s.wire ? "wire joined" : "wire open", 370, 545, { align: "center", bold: true });
      if (s.wire && lit(s)) for (let i = 0; i < 8; i++) { const u = ((s.go * 0.5 + i / 8) % 1) * 740; const q = u < 40 ? [700, 470 + u] : u < 700 ? [700 - (u - 40), 510] : [40, 510 - (u - 700)]; k.dot(q[0], q[1], 6, k.violet); }
      const bar = (x, v, top, col, name, text) => { k.box(x, 90, 36, 300, k.wash); k.box(x, 390 - 300 * v / top, 36, 300 * v / top, col); k.line([[x, 90], [x, 390], [x + 36, 390]], k.soft, 2); k.text(name, x + 18, 70, { align: "center", c: k.soft }); k.text(text, x + 18, 420, { align: "center", bold: true }); };
      bar(760, V, 0.7, k.violet, "volts", V.toFixed(2)); bar(840, s.wire ? 1000 * out(V, lit(s)) : 0, 45, k.gold, "mA", (s.wire ? 1000 * out(V, lit(s)) : 0).toFixed(0));
      k.text(s.l > EDGE ? "too little energy: the light passes through" : "photon energy " + (1239.84 / s.l).toFixed(2) + " eV, gap " + GAP + " eV", 30, 34, { bold: true });
    } });

  const R = (s) => 10 ** s.u, J = (s) => JL * s.b / 100;
  const point = (s) => { let a = 0, b = 0.7; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (out(m, J(s)) > m / R(s)) a = m; else b = m; } return { V: a, I: a / R(s), P: a * a / R(s) }; };
  const ohms = (v) => (v < 10 ? v.toFixed(1) : v.toFixed(0));
  Lab("fig2", { h: 500, label: "Current and voltage of a solar cell with a load",
    say: (s) => { const q = point(s); return "Load " + ohms(R(s)) + " ohms, brightness " + s.b + " percent of full sun. The cell gives " + q.V.toFixed(3) + " volts and " + (1000 * q.I).toFixed(1) + " milliamperes, which is " + (1000 * q.P).toFixed(2) + " milliwatts."; },
    find: [["In full sun, get the most power.", (s) => s.b === 100 && 1000 * point(s).P >= 20.95], ["At a tenth of full sun, find the new best load.", (s) => s.b === 10 && 1000 * point(s).P >= 1.86]],
    controls: [{ name: "u", label: "Load", min: 0, max: 3, step: 0.01, value: 2, show: (v) => ohms(10 ** v) + " Ω" }, { name: "b", label: "Brightness", min: 10, max: 100, step: 5, value: 100, show: (v) => v + "% of full sun" }],
    draw(k, s) {
      const p = k.plot({ x: 80, y: 60, w: 560, h: 350, xr: [0, 0.7], yr: [0, 45], xl: "voltage (V)", yl: "current (mA)", xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7], yt: [0, 10, 20, 30, 40] }), q = point(s);
      k.box(p.X(0), p.Y(1000 * q.I), p.X(q.V) - p.X(0), p.Y(0) - p.Y(1000 * q.I), k.red, 0.25);
      p.curve((v) => 1000 * out(v, J(s)), k.gold); p.curve((v) => 1000 * v / R(s), k.soft, 2, [8, 7]); k.dot(p.X(q.V), p.Y(1000 * q.I), 9, k.red);
      [["load", ohms(R(s)) + " Ω"], ["voltage", q.V.toFixed(3) + " V"], ["current", (1000 * q.I).toFixed(1) + " mA"], ["power (red area)", (1000 * q.P).toFixed(2) + " mW"], ["share of the light", (100 * 1000 * q.P / s.b).toFixed(1) + "%"]].forEach(([n, v], i) => { const y = 80 + 74 * i; k.text(n, 680, y, { c: k.soft, size: 18 }); k.text(v, 680, y + 32, { bold: true, size: 27 }); });
      k.text("dashed: what the load takes.  gold: what the cell can give.", 80, 486, { c: k.soft, size: 18 });
    } });
})();
