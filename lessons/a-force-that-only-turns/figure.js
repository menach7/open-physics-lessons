(function () {
  "use strict";
  const D = Math.PI / 180, r0 = (s) => 0.337213 * Math.sqrt(s.V) / s.B, PX = 11.6;      // cm: 100 V at 1 mT gives 3.37 cm
  /* Figure 1: the tube, to scale in cm. RB: the bulb, wide enough for the largest circle (300 V, 0.5 mT: 23.4 cm); a school one
     is smaller. RC, ZC: two coils as wide as half their distance apart is (a Helmholtz pair). G: how far the gun stands from the
     middle; its circle goes from there towards the middle. H: how far a slanted path is followed up and down. */
  const RB = 14, RC = 17, ZC = 8.5, G = 11.7, H = 6.5;
  const GAS = (() => { let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, out = []; while (out.length < 70) { const p = [0, 1, 2].map(() => (rnd() * 2 - 1) * 13); if (Math.hypot(...p) < 13) out.push(p); } return out; })();
  const round = (x, y, r, n = 48) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / n), y + r * Math.sin(2 * Math.PI * i / n)]);
  /* Where the particle is after turning by u radians. sg: 1 electron (counter-clockwise seen from above), -1 positron. The
     positron's gun is turned round, so that its circle is the same one, gone round the other way. */
  function path(s) {
    const sg = s.pos ? -1 : 1, R = r0(s) * Math.sin(s.a * D), rise = r0(s) * Math.cos(s.a * D), flat = rise < 1e-6, z0 = s.a === 90 ? 0 : -H;
    const full = s.a === 0 ? 1 : flat ? 2 * Math.PI : 2 * H / rise;
    const at = (u) => (s.a === 0 ? [G, 0, z0 + 2 * H * u] : [G - R + R * Math.cos(u), sg * R * Math.sin(u), z0 + (flat ? 0 : rise * u)]);
    return { sg, R, rise, flat, z0, full, at };
  }
  const where = (s, p) => (s.a === 0 ? (s.f * r0(s) * 0.5 / (2 * H)) % 1 : p.flat ? s.f : s.f % p.full);      // the particle's u now

  function tube(k, s) {
    const see = k.camera(270, 244, PX, s.yaw, s.pitch, 70), flat2 = (p) => p.slice(0, 2), P = path(s);
    const copper = Lab.parts.copper.c, ring = (z, i, n) => see(RC * Math.cos(2 * Math.PI * i / n), RC * Math.sin(2 * Math.PI * i / n), z);
    // the two coils and the field between them, in two halves: what is behind the bulb, and what is in front of it
    const half = (front) => {
      for (const z of [-ZC, ZC]) {
        const runs = [[]]; for (let i = 0; i < 90; i++) { const a = ring(z, i, 90), b = ring(z, i + 1, 90), run = runs.at(-1); if ((a[2] + b[2] >= 0) === front) { if (!run.length) run.push(flat2(a)); run.push(flat2(b)); } else if (run.length) runs.push([]); }      // in unbroken pieces
        k.g.globalAlpha = front ? 1 : 0.45; for (const run of runs) if (run.length) k.line(run, copper, 7); k.g.globalAlpha = 1;
        for (let i = 0; i < 4; i++) { const u = 0.55 + i * Math.PI / 2, a = see(RC * Math.cos(u - 0.11), RC * Math.sin(u - 0.11), z), b = see(RC * Math.cos(u + 0.11), RC * Math.sin(u + 0.11), z); if ((a[2] + b[2] >= 0) === front) k.arrow(a[0], a[1], b[0], b[1], k.ink, 3); }      // the current
      }
      for (let i = 0; i < 4; i++) { const u = Math.PI / 4 + i * Math.PI / 2, a = see(15.5 * Math.cos(u), 15.5 * Math.sin(u), -5.5), b = see(15.5 * Math.cos(u), 15.5 * Math.sin(u), 5.5); if ((a[2] + b[2] >= 0) === front) k.arrow(a[0], a[1], b[0], b[1], k.soft, 3); }
    };
    half(false);
    const c = see(0, 0, 0), big = RB * PX * 70 / Math.sqrt(70 * 70 - RB * RB);
    k.area(round(c[0], c[1], big), k.cyan, 0.07); k.ring(c[0], c[1], big, k.soft, 2);
    k.line(Array.from({ length: 17 }, (_, i) => { const a = 3.5 + i / 16 * 0.9; return [c[0] + 0.88 * big * Math.cos(a), c[1] + 0.88 * big * Math.sin(a)]; }), k.soft, 3);      // a shine, so that it reads as glass
    for (const g of GAS) { const p = see(...g); k.dot(p[0], p[1], 1.8, k.cyan, 0.45); }
    // the beam glows where it hits the gas
    const trail = Array.from({ length: 241 }, (_, i) => flat2(see(...P.at(P.full * i / 240))));
    k.g.globalAlpha = 0.28; k.line(trail, k.cyan, 11); k.g.globalAlpha = 1; k.line(trail, k.cyan, 3);
    // the gun, along the way it fires
    const from = P.at(0), dir = [0, P.sg * Math.sin(s.a * D), Math.cos(s.a * D)], back = (d) => flat2(see(...from.map((v, i) => v - d * dir[i])));
    const gun = back(1.6), tail = back(3.2), foot = c[1] + big;
    k.line([tail, [c[0], foot]], k.soft, 3);
    k.line([back(3.2), back(0.2)], k.ink, 13); k.line([back(1.2), back(0.2)], k.soft, 7);
    k.box(c[0] - 15, foot - 5, 30, 17, k.soft);
    k.line([[c[0] - 6, foot + 12], [423, 462]], k.soft, 2); k.line([[c[0] + 6, foot + 12], [534, 436], [534, 462], [517, 462]], k.soft, 2);
    Lab.parts.battery(k, 470, 462, s.V + " V");
    // the one particle we follow
    const u = where(s, P), here = P.at(u), p = see(...here);
    if (s.a > 0) {
      const L = 4 * Math.sqrt(s.V / 100), vp = L * Math.sin(s.a * D), v = see(here[0] - vp * Math.sin(u), here[1] + P.sg * vp * Math.cos(u), here[2] + L * Math.cos(s.a * D));
      const q = Math.min(6, 2.7 * s.B * Math.sin(s.a * D) * Math.sqrt(s.V / 100)), F = see(here[0] - q * Math.cos(u), here[1] - P.sg * q * Math.sin(u), here[2]);
      k.arrow(p[0], p[1], v[0], v[1], k.violet, 4.5); k.arrow(p[0], p[1], F[0], F[1], k.red, 4.5);
    } else { const v = see(here[0], here[1], here[2] + 4); k.arrow(p[0], p[1], v[0], v[1], k.violet, 4.5); }
    k.dot(p[0], p[1], 8, k.ink);
    half(true);

    // names, at fixed places with a line to the part, so that they stay readable when the tube is turned
    const wide = (str) => str.length * Math.max(18, Math.min(22.5, 14.5 / k.px)) * 0.45;
    const name = (str, x, y, to, right, from) => { const w = wide(str); if (to) k.line([from || [right ? x - 40 : x + 40, to[1] > y ? y + 7 : y - 19], to], k.soft, 1.2); k.box((right ? x - w : x) - 4, y - 18, w + 8, 25, k.paper, 0.85); k.text(str, x, y, { c: k.ink, size: 18, align: right ? "right" : "left" }); };
    const most = (pts, f) => flat2(pts.reduce((a, b) => (f(b) > f(a) ? b : a)));
    const upper = Array.from({ length: 90 }, (_, i) => ring(ZC, i, 90)), lower = Array.from({ length: 90 }, (_, i) => ring(-ZC, i, 90));
    name("upper coil", 14, 30, most(upper, (q) => -q[0] - q[1]));
    name("lower coil", 14, 478, most(lower, (q) => -q[0] + q[1]));
    name("glass bulb with a little gas", 548, 30, [c[0] + big * 0.5, c[1] - big * 0.866], true, [430, 37]);
    name("glowing ring", 548, 66, most(trail.map((q) => [...q]), (q) => q[0] - q[1]), true);
    name("field", 14, 214, most([0, 1, 2, 3].map((i) => see(15.5 * Math.cos(Math.PI / 4 + i * Math.PI / 2), 15.5 * Math.sin(Math.PI / 4 + i * Math.PI / 2), 0)), (q) => -q[0]), false, [58, 208]);
    name(s.pos ? "positron gun" : "electron gun", 560, 372, gun, true);
    return flat2(p);
  }

  /* The particle enlarged, seen from above (along the field), where the two arrows are at a right angle on the screen too. */
  function zoom(k, s, p) {
    const X = 735, Y = 238, R = 130, P = path(s), u = where(s, P), q = P.sg;
    // two lines from the particle in the tube to the circle
    const dx = X - p[0], dy = Y - p[1], d = Math.hypot(dx, dy), mid = Math.atan2(dy, dx), r1 = 13;
    if (d > R - r1) { const off = Math.acos((r1 - R) / d); for (const sign of [-1, 1]) { const a = mid + sign * off; k.line([[p[0] + r1 * Math.cos(a), p[1] + r1 * Math.sin(a)], [X + R * Math.cos(a), Y + R * Math.sin(a)]], k.soft, 1.2); } }
    k.ring(p[0], p[1], r1, k.ink, 1.5);
    k.dot(X, Y, R, k.wash); k.ring(X, Y, R, k.ink, 2.5);
    k.text(s.pos ? "one positron, enlarged" : "one electron, enlarged", X, 64, { bold: true, size: 19, align: "center" });
    k.text("seen from above", X, 88, { c: k.soft, size: 18, align: "center" });
    if (s.a > 0) {
      const out = [Math.cos(u), -q * Math.sin(u)], v = [-Math.sin(u), -q * Math.cos(u)];      // on the screen (y down): away from the circle's middle, and along the path
      const Lv = (44 + 56 * Math.sqrt(s.V / 300)) * (0.35 + 0.65 * Math.sin(s.a * D)), Lf = 46 + 56 * Math.min(1, s.B * Math.sin(s.a * D) * Math.sqrt(s.V / 300) / 3);
      const c = (i, j) => [X + 24 * (i * v[0] - j * out[0]), Y + 24 * (i * v[1] - j * out[1])];
      k.line([c(1.6, 0), c(1.6, 1.6), c(0, 1.6)], k.soft, 2);                                   // the right angle
      k.arrow(X, Y, X + Lv * v[0], Y + Lv * v[1], k.violet, 6); k.arrow(X, Y, X - Lf * out[0], Y - Lf * out[1], k.red, 6);
    }
    k.dot(X, Y, 19, k.ink); k.text(s.pos ? "+" : "−", X, Y + 9, { align: "center", bold: true, size: 26, c: k.paper });
    if (s.a === 0) { k.text("flying towards you:", X, Y + 56, { align: "center", size: 18 }); k.text("no force", X, Y + 80, { align: "center", size: 18, bold: true }); }
    const slant = s.a > 0 && s.a < 90;      // seen from above, the violet arrow is then only the sideways part of the speed
    k.text(slant ? "speed, the sideways part" : "speed", X - (slant ? 40 : 62), 400, { c: k.violet, bold: true, align: "center", size: 19 }); k.text("force", X + (slant ? 112 : 62), 400, { c: k.red, bold: true, align: "center", size: 19 });
    // the field points out of this picture, towards the reader
    k.ring(X - 82, 432, 10, k.soft, 2); k.dot(X - 82, 432, 3.5, k.soft); k.text("field, towards you", X - 62, 438, { c: k.soft, size: 18 });
  }

  Lab("fig1", { h: 544, animate: true, turn: true, label: "An electron in an even magnetic field: a glass bulb with a gun between two coils, and the electron enlarged",
    say: (s) => (s.pos ? "Positron" : "Electron") + " after " + s.V + " volts, field " + s.B.toFixed(1) + " millitesla, path at " + s.a + " degrees to the field. " + (s.a === 0 ? "It flies straight along the field and feels no force." : "Circles " + (2 * r0(s) * Math.sin(s.a * D)).toFixed(1) + " centimetres wide, one turn in " + (35.72 / s.B).toFixed(0) + " nanoseconds" + (s.a < 90 ? ", while it also moves on along the field." : ".") + " Seen from above it goes " + (s.pos ? "clockwise." : "counter-clockwise.")),
    find: [["Make a circle 10 cm wide.", (s) => s.a === 90 && Math.abs(2 * r0(s) - 10) < 0.25], ["Find a path that feels no force.", (s) => s.a === 0], ["Make one turn take 18 ns.", (s) => s.a > 0 && Math.abs(35.72 / s.B - 18) < 0.8]],
    controls: [{ name: "pos", options: ["Electron (−)", "Positron (+)"], value: 0 }, { name: "V", label: "Sped up by", min: 20, max: 300, step: 5, value: 100, show: (v) => v + " V" }, { name: "B", label: "Field", min: 0.5, max: 3, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " mT" }, { name: "a", label: "Angle to the field", min: 0, max: 90, step: 5, value: 90, show: (v) => v + "°" }],
    init(s) { s.f = 0; s.yaw = 0.6; s.pitch = 0.5; }, step(s, dt) { s.f += 2 * s.B * dt; },
    draw(k, s) {
      const R = r0(s) * Math.sin(s.a * D);
      zoom(k, s, tube(k, s));
      k.box(0, 496, 900, 48, k.wash); k.text(s.a === 0 ? "no force, no turn" : "circle: " + (2 * R).toFixed(1) + " cm wide", 24, 527, { bold: true }); k.text(s.a === 0 ? "" : "one turn: " + (35.72 / s.B).toFixed(0) + " ns", 330, 527); k.text("speed: " + (0.593 * Math.sqrt(s.V / 100)).toFixed(2) + " × 10⁷ m/s, constant", 876, 527, { align: "right" });
    } });

  Lab("fig2", { h: 430, animate: true, label: "A charge in a magnetic bottle",
    say: (s) => { const hold = Math.sin(s.a * D) ** 2 > 1 / s.M; return "Ends " + s.M.toFixed(1) + " times as strong as the middle, path at " + s.a + " degrees to the field in the middle. " + (hold ? "The charge is held. It bounces between the ends." : "The charge gets out.") + " Angles above " + (Math.asin(Math.sqrt(1 / s.M)) / D).toFixed(0) + " degrees are held."; },
    find: [["Let the charge get out.", (s) => Math.sin(s.a * D) ** 2 < 1 / s.M], ["Hold a charge that starts at 35°, with ends as weak as possible.", (s) => s.a === 35 && s.M >= 3.05 && s.M < 3.35]],
    controls: [{ name: "M", label: "Field at the ends", min: 1.2, max: 10, step: 0.1, value: 4, show: (v) => v.toFixed(1) + " ×" }, { name: "a", label: "Angle in the middle", min: 5, max: 90, step: 5, value: 45, show: (v) => v + "°" }],
    init(s) { s.u = 0; }, change(s) { s.u = 0; }, step(s, dt) { s.u += 0.55 * dt; },
    draw(k, s) {
      const X = (z) => 450 + 390 * z, y0 = 205, B = (z) => 1 + (s.M - 1) * Math.min(1.15, z * z), sa = Math.sin(s.a * D), w = sa * Math.sqrt(s.M - 1), zm = Math.cos(s.a * D) / w, hold = zm <= 1;
      const zs = Array.from({ length: 121 }, (_, i) => -1.15 + i * 2.3 / 120); for (let i = 0; i < 9; i++) { const h = 150 * Math.cos(Math.PI * i / 8); k.line(zs.map((z) => [X(z), y0 - h / Math.sqrt(B(z))]), k.line_, 2.5); }
      const out = hold ? 1e9 : Math.asin(1 / zm) / w, tot = hold ? 0 : 2 * out + 0.5, T = hold ? s.u : (s.u % tot) - out, z = (t) => (hold || Math.abs(t) < out ? zm * Math.sin(w * t) : Math.sign(t) * (1 + (Math.abs(t) - out) * Math.sqrt(Math.max(0, 1 - sa * sa * s.M)))), r = (t) => 62 * sa / Math.sqrt(B(z(t)));
      // turning rate follows the field: ph = 12 × ∫B dt; past the ends it carries on at the rate it had there
      const turned = (t) => t + (s.M - 1) * zm * zm * (t / 2 - Math.sin(2 * w * t) / (4 * w)), ph = (t) => 12 * (hold || Math.abs(t) < out ? turned(t) : Math.sign(t) * (turned(out) + s.M * (Math.abs(t) - out)));
      const N = 1400, back = 2.2, tr = []; for (let i = 0; i <= N; i++) { const t = T - back + back * i / N; if (hold ? t >= 0 : t >= -out - 0.2) tr.push([X(z(t)) + 0.22 * r(t) * Math.sin(ph(t)), y0 - r(t) * Math.cos(ph(t))]); }
      k.line(tr, k.cyan, 2.5); const e = tr[tr.length - 1] || [X(z(T)), y0]; k.dot(e[0], e[1], 10, k.violet);
      if (hold) [-1, 1].forEach((d) => k.line([[X(d * zm), 60], [X(d * zm), 350]], k.gold, 2, [7, 7]));
      k.text("weak field", 450, 40, { align: "center", size: 18, c: k.soft }); k.text("strong", 866, 40, { align: "right", size: 18, c: k.soft }); k.text("strong", 34, 40, { size: 18, c: k.soft });
      k.box(0, 382, 900, 48, k.wash); k.text(hold ? "held: it turns back at the dashed lines" : "it gets out", 24, 413, { bold: true }); k.text("held above " + (Math.asin(Math.sqrt(1 / s.M)) / D).toFixed(0) + "°", 876, 413, { align: "right" });
    } });
})();
