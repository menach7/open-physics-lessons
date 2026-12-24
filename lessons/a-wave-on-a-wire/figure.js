(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const C = 2.998e8, LEN = 20;
  const insulation = [{ name: "air", e: 1, c: null }, { name: "foam", e: 1.5, c: 0.28 }, { name: "solid plastic", e: 2.25, c: 0.55 }];
  const speed = (m) => C / Math.sqrt(insulation[m].e);                             // metres each second
  const arrive = (m) => LEN / speed(m) * 1e9;                                      // nanoseconds

  Lab("fig1", { h: 589, foot: true, label: "A battery, a switch, twenty metres of cable and a resistor; the cable cut open where the front is; and the front's place along the cable",
    say: (s) => { const x = speed(+s.m) * s.t * 1e-9; return insulation[+s.m].name + " insulation, " + s.t + " nanoseconds after closing the switch: " + (s.t >= Math.round(arrive(+s.m)) ? "the front has reached the far end." : "the front is " + x.toFixed(1) + " metres along."); },
    find: [["With solid plastic, find the moment the far end first knows.", (s) => +s.m === 2 && +s.t >= 100 && +s.t <= 101], ["Choose the fastest insulation, and find when its front arrives.", (s) => +s.m === 0 && +s.t >= 67 && +s.t <= 69]],
    controls: [{ name: "m", label: "Insulation", options: insulation.map((x) => x.name), value: 2 },
      { name: "t", label: "Time", min: 0, max: 120, step: 1, value: 40, show: (v) => v + " ns" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const m = +s.m, there = s.t >= Math.round(arrive(m)), x = there ? LEN : Math.min(LEN, speed(m) * s.t * 1e-9), e = insulation[m].e;      // to the whole nanosecond the slider shows
      /* ---- the set-up ---- */
      const X0 = 110, X1 = 330, Y = 120, at = X0 + (X1 - X0) * x / LEN;
      Lab.parts.battery(k, 50, 180, "9 V");
      k.line([[50, 158], [50, Y], [72, Y]], k.ink, 2.5); k.line([[72, Y], [96, +s.t > 0 ? Y : Y - 20]], k.ink, 2.5); k.line([[96, Y], [X0, Y]], k.ink, 2.5);
      Lab.parts.coax(k, X0, X1, Y, 9, insulation[m].c && k.see(k.plastic, insulation[m].c));
      if (x > 0 && !there) k.line([[at, Y - 24], [at, Y + 24]], RED, 2.5);
      k.line([[X0, Y], [at, Y]], RED, 3);
      k.line([[X1, Y], [X1 + 28, Y], [X1 + 28, Y + 10]], k.ink, 2.5); k.line([[X1 + 28, Y + 36], [X1 + 28, Y + 46], [X1 - 8, Y + 46], [X1 - 8, Y + 9]], k.ink, 2.5);      // the lamp, between core and shield
      k.box(X1 + 17, Y + 10, 22, 26, there ? GOLD : k.paper); k.line([[X1 + 17, Y + 10], [X1 + 39, Y + 10], [X1 + 39, Y + 36], [X1 + 17, Y + 36], [X1 + 17, Y + 10]], k.ink, 2);
      k.line([[50, 202], [50, 214], [X0 + 8, 214], [X0 + 8, Y + 9]], k.ink, 2.5);      // back through the shield
      if (there) for (let i = 0; i < 5; i++) { const a = -1 + i * 0.5; k.line([[X1 + 28 + 18 * Math.cos(a), Y + 23 + 18 * Math.sin(a)], [X1 + 28 + 30 * Math.cos(a), Y + 23 + 30 * Math.sin(a)]], GOLD, 3); }
      k.text("switch", 70, 76, { align: "center", c: k.soft, size: 16 }); k.text("20 m of cable, then a 50 Ω lamp", 205, 28, { align: "center", c: k.soft, size: 16 });
      k.text("clock: " + s.t + " ns", 180, 282, { align: "center", bold: true, size: 19 });
      const zx = Math.max(X0 + 12, Math.min(X1 - 12, at));
      Lab.parts.frame(k, [zx - 12, Y - 14, zx + 12, Y + 14], [420, 40], [420, 300]);
      /* ---- the cable cut open at the front ---- */
      k.box(420, 40, 460, 260, k.paper); k.line([[420, 40], [880, 40], [880, 300], [420, 300], [420, 40]], k.ink, 2);
      k.text("the cable cut open, at the front", 650, 30, { align: "center", bold: true, size: 18 });
      const mid = 170, F = x <= 0 ? 432 : there ? 868 : 660;
      if (insulation[m].c) k.box(436, mid - 74, 428, 148, k.see(k.plastic, insulation[m].c));
      k.box(436, mid - 92, 428, 18, k.soft); k.box(436, mid + 74, 428, 18, k.soft); k.box(436, mid - 13, 390, 26, GOLD);
      if (insulation[m].c) for (let i = 0; i < 24; i++) {                              // bound charges: pulled apart behind the front, together ahead of it
        const col = i % 12, up = i < 12 ? -1 : 1, px = 454 + 36 * col, py = mid + up * 44;
        if (px >= F) { k.dot(px, py, 4, k.soft); continue; }
        const dx = 0, dy = 11 * up;
        k.line([[px - dx, py - dy], [px + dx, py + dy]], k.soft, 3); k.dot(px + dx, py + dy, 4, RED); k.dot(px - dx, py - dy, 4, CYAN);
      }
      const gap = 36 / e;                                                              // the more the insulation can give, the more charge a length holds
      for (let px = 446; px < Math.min(F, 820); px += gap) { k.text("+", px, mid + 6, { align: "center", bold: true, size: 17 }); k.text("−", px, mid - 77, { align: "center", bold: true, size: 17, c: k.paper }); k.text("−", px, mid + 89, { align: "center", bold: true, size: 17, c: k.paper }); }
      for (let px = 472; px < Math.min(F, 820); px += 36) { k.arrow(px, mid - 15, px, mid - 72, CYAN, 2); k.arrow(px, mid + 15, px, mid + 72, CYAN, 2); }
      if (x > 0 && !there) { k.line([[F, mid - 92], [F, mid + 92]], RED, 3, [6, 5]); k.arrow(F, mid + 108, F + 56, mid + 108, RED, 4); k.text("front", F - 8, mid + 114, { align: "right", bold: true, size: 16 }); }
      k.text("shield", 446, 66, { size: 15 }); k.text("core", 834, mid + 5, { size: 15 }); k.text("arrows: electric field", 862, 66, { align: "right", size: 15 });
      /* ---- where the front is ---- */
      const g = k.plot({ x: 80, y: 364, w: 780, h: 160, xr: [0, LEN], yr: [0, 9], xt: [0, 5, 10, 15, 20], yt: [0, 3, 6, 9], xl: "distance along the cable (m)", yl: "voltage (V)" });
      const V = x <= 0 ? [[g.X(0), g.Y(0)], [g.X(LEN), g.Y(0)]] : there ? [[g.X(0), g.Y(9)], [g.X(LEN), g.Y(9)]] : [[g.X(0), g.Y(9)], [g.X(x), g.Y(9)], [g.X(x), g.Y(0)], [g.X(LEN), g.Y(0)]];
      k.line(V, RED, 3.5);
      if (there) k.foot("the lamp lights: the front took " + Math.round(arrive(m)) + " ns"); else if (x <= 0) k.foot("switch open: nothing yet"); else k.foot("front at " + x.toFixed(1) + " m", "the far end knows nothing");
    } });

  /* ---- fig2: the cable as coils and capacitors ---- */
  Lab("fig2", { h: 420, foot: true, animate: true, warm: 1.6, label: "A cable drawn as a chain of coils and capacitors, with a pulse running along it",
    say: (s) => { const v = 1 / Math.sqrt(s.L * 1e-9 * s.C * 1e-12), z = Math.sqrt(s.L * 1e-9 / (s.C * 1e-12)); return "Speed " + (v / 1e8).toFixed(2) + " times ten to the eighth metres a second, " + Math.round(z) + " ohms."; },
    find: [["Keep the speed and double the ohms the battery sees.", (s) => +s.L === 500 && +s.C === 50]],
    controls: [{ name: "L", label: "Coil (per metre)", min: 250, max: 500, step: 25, value: 250, show: (v) => v + " nH" }, { name: "C", label: "Capacitor (per metre)", min: 50, max: 200, step: 10, value: 100, show: (v) => v + " pF" }],
    draw(k, s, t) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const v = 1 / Math.sqrt(s.L * 1e-9 * s.C * 1e-12), Z = Math.sqrt(s.L * 1e-9 / (s.C * 1e-12)), at = (t * v / 2e8 * 2.6) % 12 - 1;
      const g = k.plot({ x: 80, y: 46, w: 780, h: 180, xr: [0, 10], yr: [0, 2.4], xt: [0, 2, 4, 6, 8, 10], yt: [0, 1, 2], xl: "distance (m)", yl: "strength (at 50 Ω the two match)" });
      const bump = (x) => Math.exp(-(((x - at) / 0.7) ** 2));
      for (const [f, c, dash] of [[1, RED, null], [50 / Z, CYAN, [7, 5]]]) k.line(Array.from({ length: 401 }, (_, i) => { const x = i / 40; return [g.X(x), g.Y(f * bump(x))]; }), c, 3, dash);
      k.line([[610, 62], [640, 62]], RED, 3); k.text("voltage", 648, 68, { size: 16 }); k.line([[730, 62], [760, 62]], CYAN, 3, [7, 5]); k.text("current", 768, 68, { size: 16 });
      /* ten short pieces: a coil along the top wire, a capacitor down to the bottom wire */
      const top = 300, bot = 372, loops = Math.round(s.L / 125), plate = 6 + s.C / 8;
      k.line([[80, bot], [860, bot]], k.ink, 2);
      for (let i = 0; i < 10; i++) {
        const x0 = 80 + 78 * i, x1 = x0 + 50, w = (x1 - x0 - 10) / loops, hot = bump(i + 64 / 78);
        k.line([[x0, top], [x0 + 5, top]], k.ink, 2);
        for (let j = 0; j < loops; j++) k.line(Array.from({ length: 13 }, (_, n) => [x0 + 5 + w * j + w * (1 - Math.cos(Math.PI * n / 12)) / 2, top - (w / 2 + 3) * Math.sin(Math.PI * n / 12)]), k.ink, 2);
        k.line([[x1 - 5, top], [x0 + 78, top]], k.ink, 2);
        const xc = x0 + 64; k.line([[xc, top], [xc, top + 30]], k.ink, 2); k.line([[xc, bot], [xc, top + 42]], k.ink, 2);
        k.box(xc - plate, top + 30, 2 * plate, 4, k.ink); k.box(xc - plate, top + 38, 2 * plate, 4, k.ink);
        if (hot > 0.05) k.box(xc - plate, top + 30, 2 * plate, 12, "rgba(230, 50, 50, " + (0.7 * hot).toFixed(2) + ")");
      }
      k.text("each metre: coils (the wire's own) and capacitors (the two metals)", 470, 402, { align: "center", c: k.soft, size: 16 });
      k.foot("speed " + (v / 1e8).toFixed(2) + " × 10⁸ m/s", "impedance " + Math.round(Z) + " Ω");
    } });
})();
