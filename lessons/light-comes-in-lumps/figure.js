(function () {
  "use strict";
  const HC = 1239.84, H = 4.13567, metals = [["Sodium", 2.46], ["Zinc", 4.31], ["Copper", 4.70]];
  const hue = (nm) => (nm < 380 ? "#8b5cf6" : nm < 440 ? "#6d4cff" : nm < 490 ? "#2f7bff" : nm < 510 ? "#12a5a0" : nm < 570 ? "#2f9e44" : nm < 590 ? "#d9a400" : nm < 620 ? "#f07818" : "#e03131");

  /* Figure 1: the whole set-up at the left, the metal's surface enlarged at the right. One simulation drives both. It is worked
     out with the metal at the left and the light and electrons moving to the right; both pictures are drawn mirrored.

     The enlarged surface is a real cut through each crystal, straight down from the surface, in ångström. row: distance between
     atoms along the surface; layer: distance between layers; shift: how far every second layer is moved along the surface;
     r: radius of an atom; free: free electrons for each atom; c: the metal's colour.
     Sodium: body-centred cubic, a = 4.29, surface (110), cut (110). Zinc: hexagonal, a = 2.665, c = 4.947, surface (0001),
     cut (11-20). Copper: face-centred cubic, a = 3.615, surface (100), cut (001). */
  const crystal = [{ row: 4.29, layer: 3.03, shift: 2.145, r: 1.86, free: 1, c: "#c9ced8" }, { row: 4.616, layer: 2.473, shift: 1.539, r: 1.33, free: 2, c: "#8299b8" }, { row: 3.615, layer: 1.808, shift: 1.808, r: 1.28, free: 1, c: "#d07a45" }];
  const DIR = [-0.872, 0.490], EX = 240, EY = 220, GAP = 424, SPEED = 210, LOW = 0.15;      // the light's direction; the middle of the plate's face; plate to collector
  const fastest = (s) => HC / s.nm - metals[s.m][1];                                        // energy of the fastest electrons, eV
  /* Share of the freed electrons that reach the collector. Their energies are spread evenly from LOW to 1 of the fastest. */
  const share = (s) => { const K = fastest(s); return K <= 0 ? 0 : s.v >= 0 ? 1 : Math.max(0, (1 - Math.max(LOW, -s.v / K)) / (1 - LOW)); };
  const volts = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) + " V";
  const verdict = (s) => { const K = fastest(s), w = share(s); return K <= 0 ? "Too little. No electron leaves." : w <= 0 ? "Electrons leave, but all are turned back." : w < 1 ? "Electrons leave. The slow ones turn back." : "Electrons leave and cross. A current flows."; };
  const wiggle = (x, y, nm, size) => Array.from({ length: 25 }, (_, i) => { const u = (i / 24 - 0.5) * 3.2 * size, w = 0.42 * size * Math.exp(-(((i / 24 - 0.5) * 2.7) ** 2)) * Math.sin(i / 24 * 2 * Math.PI * Math.min(5.5, 1700 / nm)); return [x - DIR[0] * u - DIR[1] * w, y + DIR[1] * u - DIR[0] * w]; });
  const circle = (x, y, r, a = 0, b = 2 * Math.PI, n = 24) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(a + (b - a) * i / n), y + r * Math.sin(a + (b - a) * i / n)]);

  const random = (s) => (s.seed = s.seed * 16807 % 2147483647) / 2147483647;                // the same still picture every time
  const clear = (s) => { s.ph = []; s.el = []; s.hit = []; s.due = 0; s.seed = 12345; s.at = 0; };     // photons and electrons in flight, and photons that hit
  function move(s, dt) {
    const K = fastest(s); s.due += dt * s.b * 1.3;
    while (s.due > 1) { s.due--; s.at = (s.at + 0.618034) % 1; s.ph.push({ q: 0, o: 2 * s.at - 1 }); }      // landing places spread evenly
    for (const p of s.ph) {
      p.q += dt / 1.25; if (p.q < 1) continue;
      p.gone = true; s.hit.push({ t: 0, o: p.o });
      if (K > 0) { const E = K * (LOW + (1 - LOW) * random(s)), w = SPEED * Math.sqrt(E); s.el.push({ t: 0, o: p.o, E, x: 0, y: 34 * p.o, vx: w, vy: 0.10 * w * (2 * random(s) - 1) }); }
    }
    for (const e of s.el) { e.t += dt; const a = SPEED * SPEED * s.v / (2 * GAP); e.x += e.vx * dt + a * dt * dt / 2; e.vx += a * dt; e.y += e.vy * dt; if (e.x >= GAP || e.x < 0) e.gone = true; }
    s.ph = s.ph.filter((p) => !p.gone); s.el = s.el.filter((e) => !e.gone);
    s.I += (s.b * share(s) - s.I) * Math.min(1, 4 * dt); for (const h of s.hit) h.t += dt; s.hit = s.hit.filter((h) => h.t < 0.7);
  }

  /* The whole set-up, drawn in its own 900 x 480 units, moved by ox, oy and scaled by f. Gives back the middle of the plate's face. */
  function setup(k, s, ox, oy, f) {
    const M = (x, y) => [ox + f * (900 - x), oy + f * y], P = (list) => list.map(([x, y]) => M(x, y)), c = hue(s.nm), w = (v) => Math.max(1.5, v * Math.sqrt(f));
    const tube = [...circle(240, 220, 90, Math.PI / 2, 1.5 * Math.PI, 18), ...circle(660, 220, 90, -Math.PI / 2, Math.PI / 2, 18)];
    k.line(P([[232, 274], [232, 420], [672, 420], [672, 274]]), k.soft, w(4));                                   // wires
    k.area(P(tube), k.cyan, 0.10); k.line(P([...tube, tube[0]]), k.cyan, w(4));                                  // sealed tube
    const n = [-DIR[1], DIR[0]], at = (a, b) => [560 + DIR[0] * a + n[0] * b, 40.2 + DIR[1] * a + n[1] * b];     // the lamp's own directions
    k.area(P([at(14, 21), at(14, -21), [EX, EY + 44], [EX, EY - 44]]), c, 0.10 + 0.022 * s.b);                   // the beam
    k.area(P([at(-52, 24), at(-52, -24), at(10, -30), at(10, 30)]), k.ink, 1); k.area(P([at(10, 27), at(10, -27), at(17, -27), at(17, 27)]), c, 1);
    const plate = [[218, 160], [EX, 160], [EX, 280], [218, 280]]; k.area(P(plate), crystal[s.m].c, 1); k.line(P([...plate, plate[0]]), k.ink, 1.5);
    k.area(P([[664, 162], [682, 162], [682, 278], [664, 278]]), k.ink, 1);                                       // collector
    const L = Math.hypot(560 - EX, 180) - 30;
    for (const p of s.ph) { const [x, y] = M(EX - DIR[0] * L * (1 - p.q), EY + 34 * p.o * (0.55 + 0.45 * p.q) - DIR[1] * L * (1 - p.q)); k.line(wiggle(x, y, s.nm, 17 * Math.sqrt(f)), c, 2.5); }
    for (const e of s.el) { const [x, y] = M(EX + 5 + e.x * (GAP - 10) / GAP, EY + Math.max(-52, Math.min(52, e.y))); k.dot(x, y, 6.5 * Math.sqrt(f), e.vx < 0 ? k.red : k.ink); }
    const [bx, by] = M(555, 420), [mx, my] = M(350, 420), R = 34;                                                // battery whose voltage can be set, and current meter
    const box = [[bx - 47, by - 20], [bx + 47, by - 20], [bx + 47, by + 20], [bx - 47, by + 20]]; k.area(box, k.paper); k.line([...box, box[0]], k.ink, 2.5); k.text(volts(s.v), bx, by + 7, { align: "center", bold: true, size: 19 });
    k.dot(mx, my, R, k.paper); k.ring(mx, my, R, k.ink, 2.5);
    const base = my + R * 0.45, turn = (q) => [Math.cos(Math.PI * (1.25 + 0.5 * q)), Math.sin(Math.PI * (1.25 + 0.5 * q))];
    for (let i = 0; i <= 4; i++) { const [a, b] = turn(i / 4); k.line([[mx + R * 1.02 * a, base + R * 1.02 * b], [mx + R * 1.17 * a, base + R * 1.17 * b]], k.soft, 2); }
    const [a, b] = turn(Math.min(1, s.I / 10)); k.line([[mx, base], [mx + R * 1.05 * a, base + R * 1.05 * b]], k.red, 3); k.dot(mx, base, 3.5, k.ink);
    const name = (str, x, y, align = "center") => { const [u, v] = M(x, y); k.text(str, u, v, { c: k.soft, size: 19, align }); };
    name("lamp", 632, 62, "right"); name("collector", 672, 118); name("metal", 232, 118); name("sealed tube, no air inside", 450, 342);
    k.text("battery", bx, by + 42, { align: "center", c: k.soft, size: 19 }); k.text("current meter", mx, my + R + 21, { align: "center", c: k.soft, size: 19 });
    return M(EX, EY);
  }

  /* The metal's surface: metal from x = sx to the right, no air to the left. U: stage units for one ångström. */
  function surface(k, s, t, sx, cy, left, right, h, U) {
    const c = hue(s.nm), K = fastest(s), m = crystal[s.m], r = m.r * U;
    const atoms = (each) => { for (let j = 0, x = sx + r; x < right + r; x += m.layer * U, j++) for (let i = -Math.ceil(h / (m.row * U)) - 1; i * m.row * U < h + r; i++) each(x, cy + (i * m.row + (j % 2) * m.shift) * U); };
    k.box(sx, cy - h, right - sx, 2 * h, m.c, 0.28);
    atoms((x, y) => { const ball = circle(x, y, r * 0.92, 0, 2 * Math.PI, 20); k.area(ball, m.c, 1); k.g.globalAlpha = 0.5; k.line(ball, k.ink, 1.2); k.g.globalAlpha = 1; });
    let n = 0;
    atoms((x, y) => { for (let e = 0; e < m.free; e++, n++) {      // free electrons wander between the atoms
      const a = 2.4 * n, b = 0.5 + 0.23 * (n % 5), u = Math.max(sx + 6, x + m.layer * U * (0.5 + 0.5 * Math.sin(b * t + a))), v = y + m.row * (0.5 + 0.45 * Math.sin(1.3 * b * t + 2 * a)) * U;
      k.dot(u, v, 5, k.paper); k.dot(u, v, 3.5, k.ink);
    } });
    k.line([[sx, cy - h], [sx, cy + h]], k.ink, 2.5);
    if (K <= 0) for (const q of s.hit) { const u = q.t / 0.7, x = sx + 16 + 26 * u, y = cy + h * 0.6 * q.o + 10 * u; k.ring(x, y, 6 + 5 * u, k.ink, 4 * (1 - u) + 0.5); k.dot(x, y, 5, k.ink); }   // too weak: an electron is stirred and stays (ink, since red means turned back)
    for (const p of s.ph) { const u = (1 - p.q) * 2.6; if (u < 1.7) k.line(wiggle(sx + DIR[0] * 330 * u, cy + h * 0.6 * p.o - DIR[1] * 330 * u, s.nm, 40), c, 4); }
    for (const e of s.el) { const x = sx - 1.25 * SPEED * Math.sqrt(e.E) * e.t; if (x > left - 20) k.dot(x, cy + h * 0.6 * e.o + 1.25 * e.vy * e.t, 7.5, k.ink); }
  }

  Lab("fig1", { h: 500, animate: true, warm: 2.5, label: "The whole experiment, with the metal's surface enlarged",
    say: (s) => metals[s.m][0] + " under light of " + s.nm + " nanometres, brightness " + s.b + ", collector at " + volts(s.v) + ". " + verdict(s),
    find: [["Find the longest wavelength that frees electrons from sodium.", (s) => s.m === 0 && s.nm >= 500 && s.nm <= 504], ["Free electrons, then stop the current with the voltage.", (s) => fastest(s) > 0.3 && share(s) === 0]],
    controls: [{ name: "m", label: "Metal", options: metals.map((x) => x[0]), value: 0 },
      { name: "nm", label: "Wavelength", min: 200, max: 700, step: 1, value: 650, show: (v) => v + " nm" },
      { name: "b", label: "Brightness", min: 1, max: 10, step: 1, value: 4 },
      { name: "v", label: "Voltage", min: -3, max: 3, step: 0.05, value: 0, show: volts }],
    change(s, name) {
      if (!name) { clear(s); s.I = 0; return; }
      if (name === "nm" || name === "m") clear(s);        // what is in flight belongs to the old light or metal
      if (performance.now() - s.moved < 200) return;      // playing: the picture and the meter follow by themselves
      clear(s); for (let i = 0; i < 240; i++) move(s, 1 / 30); s.I = s.b * share(s);     // standing still: work out a new picture, long enough (8 s) for electrons to turn back
    },
    step(s, dt) { move(s, dt); s.moved = performance.now(); },
    draw(k, s, t) {
      const X = 690, Y = 210, R = 200, q = 15, W = 390, u = W / 6.4, E = HC / s.nm, phi = metals[s.m][1], m = crystal[s.m];
      const [px, py] = setup(k, s, -88, 20, 0.68);
      k.line([[px + q, py - q], [X - R * 0.5, Y - R * 0.866]], k.soft, 1.5); k.line([[px + q, py + q], [X - R * 0.5, Y + R * 0.866]], k.soft, 1.5);      // where the enlarged circle comes from
      k.line([[px - q, py - q], [px + q, py - q], [px + q, py + q], [px - q, py + q], [px - q, py - q]], k.ink, 2);
      k.dot(X, Y, R, k.paper); k.g.save(); k.g.beginPath(); k.g.arc(X, Y, R, 0, 7); k.g.clip(); surface(k, s, t, X + 12, Y, X - R, X + R, R, 11); k.g.restore(); k.ring(X, Y, R, k.ink, 3);
      k.text(metals[s.m][0] + ", enlarged", X, 440, { align: "center", bold: true, size: 19 }); k.text(m.free === 1 ? "one free electron for each atom" : "two free electrons for each atom", X, 465, { align: "center", c: k.soft, size: 18 });
      const bar = (y, name, v, c) => { k.text(name, 24, y, { c: k.soft, size: 18 }); k.text(v.toFixed(2) + " eV", 24 + W, y, { align: "right", bold: true, size: 18 }); const b = [[24, y + 7], [24 + u * v, y + 7], [24 + u * v, y + 18], [24, y + 18]]; k.area(b, c, 1); k.line([...b, b[0]], k.soft, 1); };
      bar(396, "one photon brings", E, hue(s.nm)); bar(437, "leaving costs", phi, m.c); k.text(verdict(s), 24, 486, { bold: true });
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
