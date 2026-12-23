(function () {
  "use strict";
  const K = 0.02, R = 2, RL = 10, LOSS = 7e-6, J = 3e-4, SLOW = 40, TAU = 2 * Math.PI;      // K: NBA of 100 turns of 20 cm² in 0.10 T
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const peak = (s) => K * TAU * s.n;                                            // largest voltage turned by hand
  /* The side of the coil now at angle th (from +x towards +z). The field points along +x, the axle lies along y.
     Returns the current in that side (positive along +y) and the force on it, worked out from the vectors. */
  const side = (s) => {
    const th = s.th, v = [-Math.sin(th), 0, Math.cos(th)], B = [1, 0, 0], emf = cross(v, B)[1];          // v × B, along the wire
    const I = s.m === 0 ? (s.lamp ? peak(s) / (R + RL) * emf : 0) : -Math.sign(emf) * (s.V - K * s.w) / R;       // the split ring reverses the battery's current
    return { I, F: cross([0, I, 0], B), emf };                                                              // I L × B
  };
  Lab("fig1", { h: 650, animate: true, turn: true, label: "A coil turning between the poles of a magnet",
    say: (s) => { if (s.m === 0) return "Turned by hand at " + s.n + " turns a second. The coil makes up to " + peak(s).toFixed(1) + " volts, forwards and back. " + (s.lamp ? "The lamp takes up to " + (peak(s) / (R + RL)).toFixed(2) + " amperes, and the force on the coil works against your hand." : "The lamp is not connected, so no current flows and there is no force.");
      return "A battery of " + s.V + " volts. The coil turns " + (s.w / TAU).toFixed(0) + " times a second and makes " + (K * s.w).toFixed(1) + " volts against the battery. The current is " + ((s.V - K * s.w) / R).toFixed(2) + " amperes."; },
    find: [["Connect the lamp and light it brightly.", (s) => s.m === 0 && s.lamp === 1 && s.n >= 40], ["Run the motor until its current is below 0.5 A.", (s) => s.m === 1 && s.V >= 3 && (s.V - K * s.w) / R < 0.5]],
    controls: [{ name: "m", options: ["Turn it by hand", "Connect a battery"], value: 0 }, { name: "lamp", label: "Lamp", options: ["Not connected", "Connected"], value: 0, when: (s) => s.m === 0 },
      { name: "n", label: "Turning speed", min: 0, max: 50, step: 1, value: 25, show: (v) => v + " turns/s", when: (s) => s.m === 0 }, { name: "V", label: "Battery", min: 0, max: 6, step: 0.5, value: 6, show: (v) => v.toFixed(1) + " V", when: (s) => s.m === 1 }],
    init(s) { s.th = -0.9; s.w = 0; s.h = []; s.t = 0; s.yaw = 0.6; s.pitch = 0.45; },
    change(s, name) { if (name === "m") { s.w = 0; s.h = []; s.t = 0; } },
    step(s, dt) {
      if (s.m === 1) { const I = (s.V - K * s.w) / R; s.w += dt * (K * I - LOSS * s.w) / J; s.th += dt * s.w / SLOW; s.t += dt; s.h.push([s.t, K * s.w]); while (s.h[0][0] < s.t - 6) s.h.shift(); }
      else s.th += dt * TAU * s.n / SLOW;
    },
    draw(k, s) {
      const at = k.camera(470, 205, 112, s.yaw, s.pitch, 14), P = (x, y, z) => at(x, y, z).slice(0, 2), q = side(s), c = Math.cos(s.th), sn = Math.sin(s.th);
      const face = (x, col, name) => { k.area([P(x, -1.1, -0.75), P(x, 1.1, -0.75), P(x, 1.1, 0.75), P(x, -1.1, 0.75)], col, 0.3); k.line([P(x, -1.1, -0.75), P(x, 1.1, -0.75), P(x, 1.1, 0.75), P(x, -1.1, 0.75), P(x, -1.1, -0.75)], col, 2); const m = P(x, 0, 0.95); k.text(name, m[0], m[1], { align: "center", bold: true, size: 30 }); };
      face(-1.75, k.red, "N"); face(1.75, k.cyan, "S");
      for (const y of [-0.8, 0.8]) for (const z of [-0.55, 0.55]) { const a = P(-1.7, y, z), b = P(1.7, y, z); k.arrow(a[0], a[1], b[0], b[1], k.line_, 3); }
      k.text("field: from N to S", 880, 62, { c: k.soft, size: 18, align: "right" });
      const ends = [[c, 0, sn], [-c, 0, -sn]].map(([x, , z]) => [x, z]);
      k.line([P(0, -2.6, 0), P(0, 1.45, 0)], k.soft, 3);
      const corner = (i, y) => P(ends[i][0], y, ends[i][1]);
      const gap = (i) => P(0.2 * ends[i][0], -1.1, 0.2 * ends[i][1]);                       // the coil is open here, one lead to each ring
      k.line([gap(0), corner(0, -1.1), corner(0, 1.1), corner(1, 1.1), corner(1, -1.1), gap(1)], k.ink, 5);
      const rim = (i, y, r = 0.24) => P(r * ends[i][0], y, r * ends[i][1]);
      /* the arc that shows which way it turns */
      const arc = Array.from({ length: 25 }, (_, i) => { const u = 0.3 + i * 0.07; return P(0.5 * Math.cos(u), 1.45, 0.5 * Math.sin(u)); }); k.line(arc, k.soft, 3); k.arrow(arc[18][0], arc[18][1], arc[24][0], arc[24][1], k.soft, 4);
      if (Math.abs(q.I) > 0.02) [0, 1].forEach((i) => {
        const d = i ? -1 : 1, I = d * q.I, len = 0.25 + 0.4 * Math.min(1, Math.abs(q.I) / 3), a = corner(i, -Math.sign(I) * len), b = corner(i, Math.sign(I) * len); k.arrow(a[0], a[1], b[0], b[1], k.gold, 6);
        const F = d * q.F[2], L = Math.sign(F) * (0.3 + 0.7 * Math.min(1, Math.abs(q.I) / 1.5)), m = corner(i, 0), e = P(ends[i][0], 0, ends[i][1] + L); k.arrow(m[0], m[1], e[0], e[1], k.red, 5);
      });
      /* rings, brushes and what they connect to */
      const ring = (y, a0, a1, col) => k.line(Array.from({ length: 21 }, (_, i) => { const u = a0 + (a1 - a0) * i / 20; return P(0.24 * Math.cos(u), y, 0.24 * Math.sin(u)); }), col, 6);
      let b1, b2;
      if (s.m === 0) { ring(-1.35, 0, TAU, k.soft); ring(-1.7, 0, TAU, k.soft); b1 = P(-0.24, -1.35, 0); b2 = P(-0.24, -1.7, 0); }
      else { ring(-1.5, s.th - 1.4, s.th + 1.4, k.gold); ring(-1.5, s.th + Math.PI - 1.4, s.th + Math.PI + 1.4, k.soft); b1 = P(-0.24, -1.5, 0); b2 = P(0.24, -1.5, 0); }
      if (s.m === 0) { k.line([gap(0), rim(0, -1.35)], k.ink, 4); k.line([gap(1), rim(1, -1.4, 0.12), rim(1, -1.7)], k.ink, 4); }
      else [0, 1].forEach((i) => k.line([gap(i), rim(i, -1.5)], k.ink, 4));
      k.dot(b1[0], b1[1], 7, k.ink); k.dot(b2[0], b2[1], 7, k.ink);
      const h = P(0.42 * c, -2.6, 0.42 * sn), hub = P(0, -2.6, 0); if (s.m === 0) { k.line([hub, h], k.soft, 6); k.dot(h[0], h[1], 11, k.ink); k.text("handle", hub[0] - 62, hub[1] + 8, { c: k.soft, align: "right" }); }
      const X = 90, Y = 150, on = s.m === 1 || s.lamp;                                        // the lamp or battery, wired from the two brushes
      const wire = (b, x, y, end) => k.line([b, [x, b[1]], [x, y], ...end], k.ink, 2.5);
      if (s.m === 1) {
        wire(b1, 215, Y - 48, [[X, Y - 48], [X, Y - 16]]); wire(b2, 195, Y + 48, [[X, Y + 48], [X, Y + 16]]);
        k.line([[X - 26, Y - 16], [X + 26, Y - 16]], k.ink, 4); k.line([[X - 13, Y + 16], [X + 13, Y + 16]], k.ink, 8); k.text("+", X - 46, Y - 9, { bold: true, size: 24 }); k.text("battery", X, Y + 82, { align: "center" });
        k.text("split ring →", 248, Math.max(b1[1], b2[1]) + 24, { align: "center", c: k.soft, size: 18 });      // under the wire, where the turning coil never reaches
      } else {
        wire(b1, 215, Y - 14, [[on ? X + 26 : X + 66, Y - 14]]); wire(b2, 195, Y + 14, [[on ? X + 26 : X + 66, Y + 14]]);
        const glow = s.lamp ? (q.I * RL / 5.2) ** 2 : 0; k.dot(X, Y, 44, k.gold, 0.45 * Math.min(1, glow)); k.dot(X, Y, 26, k.gold, Math.min(1, glow)); k.ring(X, Y, 28, k.ink, 3); k.line([[X - 18, Y - 18], [X + 18, Y + 18]], k.ink, 2); k.line([[X - 18, Y + 18], [X + 18, Y - 18]], k.ink, 2); k.text("lamp", X, Y - 44, { align: "center" });
      }
      k.text("gold: current.  red: force on the coil.", 880, 30, { align: "right", c: k.soft, size: 18 });
      if (s.m === 0) {
        const p = k.plot({ x: 90, y: 460, w: 790, h: 130, xr: [-6, 0], yr: [-7, 7], xl: "time (s), slowed down", yl: "voltage of the coil (V)", xt: [-6, -4, -2, 0], yt: [-6, 0, 6] });
        p.curve((u) => peak(s) * Math.cos(s.th + u * TAU * s.n / SLOW), k.violet); k.dot(p.X(0), p.Y(peak(s) * q.emf), 8, k.violet);
        k.text(s.lamp ? "you must push: up to " + (K * peak(s) / (R + RL) * 1000).toFixed(1) + " mN m" : "no current: the coil turns freely", 30, 415, { bold: true });
      } else {
        const p = k.plot({ x: 90, y: 460, w: 790, h: 130, xr: [-6, 0], yr: [0, 7], xl: "time (s), slowed down", yl: "volts (dashed: battery)", xt: [-6, -4, -2, 0], yt: [0, 2, 4, 6] }), I = (s.V - K * s.w) / R;
        k.line([[p.X(-6), p.Y(s.V)], [p.X(0), p.Y(s.V)]], k.ink, 2, [9, 7]); if (s.h.length > 1) k.line(s.h.map(([t, v]) => [p.X(t - s.t), p.Y(v)]), k.violet, 3.5); k.dot(p.X(0), p.Y(K * s.w), 8, k.violet);
        k.text("back voltage " + (K * s.w).toFixed(1) + " V,  current " + I.toFixed(2).replace("-", "−") + " A", 30, 415, { bold: true });
      }
    } });

  const BV = 6, speed = (s) => BV / K + R * s.p / (K * K), amps = (s) => -s.p / K + 0;
  Lab("fig2", { h: 500, animate: true, label: "A motor on a battery, with a push on its axle",
    say: (s) => { const w = speed(s), I = amps(s); return "Push on the axle " + s.p.toFixed(3) + " newton metres. It turns at " + w.toFixed(0) + " radians a second and takes " + I.toFixed(2) + " amperes. " + (I > 0 ? "The battery gives " + (BV * I).toFixed(1) + " watts, " + (I * I * R).toFixed(1) + " become heat and the axle gives " + (K * w * I).toFixed(1) + "." : I < 0 ? "You put in " + (-K * w * I).toFixed(1) + " watts, " + (-BV * I).toFixed(1) + " charge the battery and " + (I * I * R).toFixed(1) + " become heat." : "No current flows."); },
    find: [["Charge the battery.", (s) => amps(s) < 0], ["Get the most work out of the axle.", (s) => Math.abs(s.p + 0.03) < 0.001]],
    controls: [{ name: "p", label: "Push on the axle", min: -0.06, max: 0.06, step: 0.005, value: -0.015, show: (v) => (v > 0.0001 ? "+" : "") + v.toFixed(3).replace("-", "−") + " N m" }],
    init(s) { s.a = 0; }, step(s, dt) { s.a += dt * speed(s) / SLOW; },
    draw(k, s) {
      const w = speed(s), I = amps(s), flows = Math.abs(I) > 0.01;
      k.line([[100, 105], [100, 60], [340, 60], [340, 95]], k.ink, 3); k.line([[100, 137], [100, 185], [340, 185], [340, 148]], k.ink, 3);
      k.line([[72, 105], [128, 105]], k.ink, 4); k.line([[86, 137], [114, 137]], k.ink, 9); k.text("+", 56, 112, { bold: true, size: 24 }); k.text("6 V", 24, 148);
      if (flows) { const d = Math.sign(I), L = 26 + 34 * Math.min(1, Math.abs(I) / 3); k.arrow(220 - d * L, 40, 220 + d * L, 40, k.gold, 6); k.arrow(220 + d * L, 205, 220 - d * L, 205, k.gold, 6); }
      k.text(flows ? Math.abs(I).toFixed(2) + " A" + (I > 0 ? ", out of the battery" : ", into the battery") : "no current", 220, 240, { align: "center", bold: true, size: 19 });
      k.ring(340, 122, 36, k.ink, 3); k.text("M", 340, 132, { align: "center", bold: true, size: 30 });
      k.line([[376, 122], [640, 122]], k.soft, 8); k.ring(640, 122, 58, k.ink, 4);
      for (let i = 0; i < 3; i++) { const a = s.a + i * 2.0944; k.line([[640, 122], [640 + 58 * Math.cos(a), 122 - 58 * Math.sin(a)]], k.soft, 4); }
      const force = Math.abs(s.p) / 0.06; if (force > 0.01) { const d = s.p > 0 ? -1 : 1, L = 40 + 80 * force; k.arrow(640 - d * L / 2, 46, 640 + d * L / 2, 46, k.red, 7); }
      k.text(s.p > 0.0001 ? "you help it turn" : s.p < -0.0001 ? "you hold it back" : "you let it be", 640, 26, { align: "center", bold: true });
      k.text("turns " + (w / TAU).toFixed(0) + " times a second", 640, 208, { align: "center" }); k.text("(" + w.toFixed(0) + " radians a second)", 640, 232, { align: "center", c: k.soft, size: 17 });
      const rows = [[I >= 0 ? "battery gives" : "battery is charged with", BV * I, k.gold], ["becomes heat", I * I * R, k.red], [K * w * I >= 0 ? "axle gives out as work" : "you put into the axle", K * w * I, k.violet]];
      rows.forEach(([name, v, col], i) => { const y = 284 + 70 * i, len = 10 * v; k.text(name + ":  " + Math.abs(v).toFixed(1) + " W", 90, y, { bold: true }); k.box(90, y + 10, 720, 24, k.wash); k.box(450 + Math.min(0, len), y + 10, Math.abs(len), 24, col); k.line([[450, y + 6], [450, y + 38]], k.ink, 2); });
      k.text("← the other way round", 90, 490, { c: k.soft, size: 17 }); k.text("the way a motor works →", 810, 490, { c: k.soft, size: 17, align: "right" });
    } });
})();
