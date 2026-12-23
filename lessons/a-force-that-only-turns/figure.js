(function () {
  "use strict";
  const D = Math.PI / 180, r0 = (s) => 0.337213 * Math.sqrt(s.V) / s.B, PX = 23;                              // cm: 100 V at 1 mT gives 3.37 cm
  Lab("fig1", { h: 540, animate: true, turn: true, label: "A charge in an even magnetic field",
    say: (s) => (s.pos ? "Positron" : "Electron") + " after " + s.V + " volts, field " + s.B.toFixed(1) + " millitesla, path at " + s.a + " degrees to the field. " + (s.a === 0 ? "It flies straight along the field and feels no force." : "Circles " + (2 * r0(s) * Math.sin(s.a * D)).toFixed(1) + " centimetres wide, one turn in " + (35.72 / s.B).toFixed(0) + " nanoseconds" + (s.a < 90 ? ", while it also moves on along the field." : ".")),
    find: [["Make a circle 10 cm wide.", (s) => s.a === 90 && Math.abs(2 * r0(s) - 10) < 0.25], ["Find a path that feels no force.", (s) => s.a === 0], ["Make one turn take 18 ns.", (s) => s.a > 0 && Math.abs(35.72 / s.B - 18) < 0.8]],
    controls: [{ name: "pos", options: ["Electron (−)", "Positron (+)"], value: 0 }, { name: "V", label: "Sped up by", min: 20, max: 300, step: 5, value: 100, show: (v) => v + " V" }, { name: "B", label: "Field", min: 0.5, max: 3, step: 0.1, value: 1, show: (v) => v.toFixed(1) + " mT" }, { name: "a", label: "Angle to the field", min: 0, max: 90, step: 5, value: 90, show: (v) => v + "°" }],
    init(s) { s.f = 0; s.yaw = 0.6; s.pitch = 0.5; }, step(s, dt) { s.f += 2 * s.B * dt; },
    draw(k, s) {
      const at = k.camera(450, 246, PX, s.yaw, s.pitch, 70), H = 10, R = r0(s) * Math.sin(s.a * D), rise = r0(s) * Math.cos(s.a * D), sg = s.pos ? -1 : 1, full = s.a === 0 ? 1 : rise > 1e-6 ? 2 * H / rise : 0;
      for (const [x, y] of [[-12, -12], [-12, 0], [-12, 12], [0, -12], [0, 12], [12, -12], [12, 0], [12, 12]]) { const a = at(x, y, -H), b = at(x, y, H); k.arrow(a[0], a[1], b[0], b[1], k.line_, 4); }
      const pt = (f, z) => at(R * Math.cos(sg * f), R * Math.sin(sg * f), z);
      if (s.a === 0) { const z = -H + (s.f * r0(s) * 0.5) % (2 * H), a = at(0, 0, -H), b = at(0, 0, H), p = at(0, 0, z), q = at(0, 0, z + 3); k.line([[a[0], a[1]], [b[0], b[1]]], k.cyan, 2, [6, 6]); k.arrow(p[0], p[1], q[0], q[1], k.violet, 5); k.dot(p[0], p[1], 10, k.ink); }
      else {
        const f = rise > 1e-6 ? s.f % full : s.f, z = rise > 1e-6 ? -H + rise * f : 0, turns = rise > 1e-6 ? full : 2 * Math.PI;
        k.line(Array.from({ length: 401 }, (_, i) => { const u = turns * i / 400; return pt(u, rise > 1e-6 ? -H + rise * u : 0).slice(0, 2); }), k.cyan, 2.5);
        const x = R * Math.cos(sg * f), y = R * Math.sin(sg * f), p = at(x, y, z), L = 4 * Math.sqrt(s.V / 100), vp = L * Math.sin(s.a * D), v = at(x - sg * vp * Math.sin(sg * f), y + sg * vp * Math.cos(sg * f), z + L * Math.cos(s.a * D)), q = Math.min(6, 2.7 * s.B * Math.sin(s.a * D) * Math.sqrt(s.V / 100)), F = at(x - q * Math.cos(sg * f), y - q * Math.sin(sg * f), z);
        k.arrow(p[0], p[1], v[0], v[1], k.violet, 5); k.arrow(p[0], p[1], F[0], F[1], k.red, 5); k.dot(p[0], p[1], 10, k.ink); k.text(s.pos ? "+" : "−", p[0], p[1] + 6, { align: "center", bold: true, size: 18, c: k.paper });
      }
      const top = at(12, 0, H); k.text("field", top[0] + 10, top[1] + 4, { size: 18, c: k.soft });
      k.box(0, 492, 900, 48, k.wash); k.text(s.a === 0 ? "no force, no turn" : "circle: " + (2 * R).toFixed(1) + " cm wide", 24, 523); k.text(s.a === 0 ? "" : "one turn: " + (35.72 / s.B).toFixed(0) + " ns", 330, 523); k.text("speed: " + (0.593 * Math.sqrt(s.V / 100)).toFixed(2) + " × 10⁷ m/s, constant", 876, 523, { align: "right" });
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
