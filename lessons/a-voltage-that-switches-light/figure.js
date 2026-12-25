(function () {
  "use strict";
  const VP = 3.5;                                                    // volts for half a wave between the arms
  const out = (s) => s.m ? 1 : Math.pow(Math.cos(Math.PI * s.V / (2 * VP)), 2);
  const hash = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };

  Lab("fig1", { h: 560, animate: true, label: "A laser, a chip that splits light in two arms with metal strips beside them, a detector; the atoms in the crystal, the two waves and their sum",
    say: (s) => (s.m ? "Glass" : "Lithium niobate") + ", " + (+s.V).toFixed(2) + " volts. " + Math.round(100 * out(s)) + " percent of the light comes out.",
    find: [["Make the output dark.", (s) => out(s) < 0.02], ["Let just half of the light through.", (s) => Math.abs(out(s) - 0.5) < 0.04]],
    controls: [{ name: "m", label: "Material", options: ["Lithium niobate", "Glass"], value: 0 },
      { name: "V", label: "Voltage", min: -6, max: 6, step: 0.05, value: 0, show: (v) => (+v).toFixed(2) + " V" }],
    draw(k, s, t) {
      const P = out(s), turn = s.m ? 0 : s.V / (4 * VP);             // waves: the upper arm is this much late, the lower early; half a wave apart at VP
      /* ---- the set-up ---- */
      const Y = 130;
      k.box(16, Y - 22, 60, 44, k.ink, 0.85); k.text("laser", 46, Y + 46, { align: "center", c: k.soft, size: 17 });
      k.box(150, 40, 490, 180, k.cyan, 0.12); k.text(s.m ? "a chip of glass" : "a chip of lithium niobate", 160, 30, { c: k.soft, size: 17 });
      k.line([[76, Y], [170, Y]], k.red, 5);
      const arm = (sg) => [[170, Y], [220, Y], [280, Y + sg * 40], [500, Y + sg * 40], [560, Y], [620, Y]];
      k.line(arm(-1), k.red, 4); k.line(arm(1), k.red, 4);
      k.box(300, Y - 12, 180, 24, k.gold); k.box(300, Y - 76, 180, 18, k.ink, 0.6); k.box(300, Y + 58, 180, 18, k.ink, 0.6);
      k.line([[440, Y + 12], [440, 250]], k.gold, 2.5);
      k.line([[408, 250], [472, 250], [472, 282], [408, 282], [408, 250]], k.ink, 2); k.text((+s.V).toFixed(1) + " V", 440, 272, { align: "center", size: 17, bold: true });
      k.text("voltage source", 482, 272, { c: k.soft, size: 16 }); k.text("metal strips", 500, Y - 62, { c: k.soft, size: 16 });
      k.line([[620, Y], [760, Y]], k.red, 1 + 5 * P); if (P < 0.99) for (const q of [-1, 1]) k.arrow(566, Y + q * 4, 606, Y + q * 44, k.soft, 1 + 3 * (1 - P));
      if (P < 0.99) k.text("the rest leaves", 736, Y + 70, { align: "right", c: k.soft, size: 16 }), k.text("sideways", 736, Y + 90, { align: "right", c: k.soft, size: 16 });
      k.text("fibre", 690, Y - 14, { align: "center", c: k.soft, size: 16 });
      k.box(760, Y - 28, 50, 56, "rgba(230, 40, 60, " + (0.08 + 0.92 * P) + ")"); k.line([[760, Y - 28], [810, Y - 28], [810, Y + 28], [760, Y + 28], [760, Y - 28]], k.ink, 2);
      k.text("detector", 785, Y + 50, { align: "center", c: k.soft, size: 17 });
      k.text(P > 0.9 ? "bright: a 1" : P < 0.1 ? "dark: a 0" : "in between", 785, Y - 44, { align: "center", bold: true, size: 20 });
      Lab.parts.frame(k, [316, Y - 54, 344, Y - 26], [20, 316], [300, 316]);
      /* ---- the atoms: each sits in a lopsided seat; the field moves them all one way ---- */
      k.box(20, 316, 280, 210, k.paper);
      let sum = 0;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
        const x = 58 + 68 * i, y = 356 + 62 * j, a = s.m ? 2 * Math.PI * hash(i * 3 + j + 2) : 0, ux = Math.sin(a), uy = -Math.cos(a), dv = s.V * Math.cos(a);     // up the page is from strip to strip
        sum += dv;
        if (Math.abs(dv) > 0.05) k.box(x - 30, y - 28, 60, 56, dv > 0 ? k.red : k.cyan, Math.min(0.4, Math.abs(dv) / 14));
        k.ring(x - 8 * ux, y - 8 * uy, 20, k.soft, 1.5);
        k.dot(x + 4 * ux, y + 4 * uy - 1.6 * s.V, 7, k.ink);
      }
      k.line([[20, 316], [300, 316], [300, 526], [20, 526], [20, 316]], k.ink, 2);
      if (Math.abs(s.V) > 0.1) { k.arrow(318, 421 + 9 * s.V, 318, 421 - 9 * s.V, k.gold, 3); k.text("field", 324, 421 - 9 * Math.abs(s.V) - 10, { align: "center", c: k.soft, size: 15 }); }
      k.text("inside the upper arm", 160, 306, { align: "center", bold: true, size: 18 });
      k.text(Math.abs(s.V) < 0.1 ? "no field: no change" : s.m ? "changes cancel" : s.V > 0 ? "all slow the light" : "all speed it up", 160, 546, { align: "center", size: 16 });
      /* ---- the two waves at the join ---- */
      const wave = (yc, amp, lag, c, lw) => { const q = []; for (let px = 0; px <= 261; px += 3) q.push([350 + px, yc - amp * Math.cos(2 * Math.PI * (px / 90 - t * 0.7 + lag))]); k.line(q, c, lw); };
      wave(356, 20, turn, k.red, 3); wave(420, 20, -turn, k.violet, 3);
      k.line([[350, 448], [611, 448]], k.ink, 1);
      const two = []; for (let px = 0; px <= 261; px += 3) { const p = 2 * Math.PI * (px / 90 - t * 0.7); two.push([350 + px, 503 - 15 * (Math.cos(p - 2 * Math.PI * turn) + Math.cos(p + 2 * Math.PI * turn))]); }
      k.line(two, k.ink, 3);
      k.text("upper arm", 350, 328, { c: k.soft, size: 16 }); k.text("lower arm", 350, 394, { c: k.soft, size: 16 }); k.text("joined", 350, 466, { c: k.soft, size: 16 });
      k.text("the two waves", 475, 306, { align: "center", bold: true, size: 18 });
      k.text(Math.abs(2 * turn).toFixed(2) + " of a wave apart", 480, 556, { align: "center", size: 17 });
      /* ---- what comes out, against the voltage ---- */
      const g = k.plot({ x: 670, y: 340, w: 200, h: 156, xr: [-6, 6], yr: [0, 1], xt: [-6, -3, 0, 3, 6], yt: [0, 0.5, 1], xl: "voltage (V)", yl: "light out" });
      g.curve((V) => out({ m: s.m, V }), k.red, 3, null, 200); k.dot(g.X(+s.V), g.Y(P), 7, k.ink);
    } });

  /* ---- fig2: writing 1 0 1 1 0 ---- */
  const BITS = [1, 0, 1, 1, 0];
  const volt = (s, bit) => +s.b + (bit ? 0.5 : -0.5) * s.sw;
  const light = (V) => Math.pow(Math.cos(Math.PI * V / (2 * VP)), 2);
  Lab("fig2", { split: 382, h: 470, label: "The curve of light against voltage, the voltage in time, and the light in time",
    say: (s) => "A 1 comes out " + Math.round(100 * light(volt(s, 1))) + " percent bright and a 0 " + Math.round(100 * light(volt(s, 0))) + " percent bright.",
    find: [["Write clean bits: every 1 bright and every 0 dark.", (s) => light(volt(s, 1)) > 0.97 && light(volt(s, 0)) < 0.03],
      ["Turn the message upside down: every 0 bright and every 1 dark.", (s) => light(volt(s, 0)) > 0.97 && light(volt(s, 1)) < 0.03]],
    controls: [{ name: "b", label: "Resting voltage", min: -6, max: 6, step: 0.05, value: 0, show: (v) => (+v).toFixed(2) + " V" },
      { name: "sw", label: "Swing of the signal", min: 0, max: 7, step: 0.05, value: 2, show: (v) => (+v).toFixed(2) + " V" }],
    draw(k, s) {
      const V = (u) => { let v = volt(s, BITS[0]); for (let i = 1; i < 5; i++) v += (volt(s, BITS[i]) - volt(s, BITS[i - 1])) / (1 + Math.exp(-(u - i) * 18)); return v; };
      const a = k.plot({ x: 70, y: 50, w: 250, h: 160, xr: [-10, 10], yr: [0, 1], xt: [-7, -3.5, 0, 3.5, 7], yt: [0, 1], xl: "voltage (V)", yl: "light out" });
      a.curve(light, k.red, 2.5, null, 300);
      k.dot(a.X(volt(s, 1)), a.Y(light(volt(s, 1))), 8, k.violet); k.dot(a.X(volt(s, 0)), a.Y(light(volt(s, 0))), 8, k.soft);
      k.dot(100, 290, 8, k.violet); k.text("where a 1 sits", 116, 296, { size: 17 }); k.dot(100, 320, 8, k.soft); k.text("where a 0 sits", 116, 326, { size: 17 });
      const up = k.plot({ x: 440, y: 50, w: 440, h: 160, xr: [0, 5], yr: [-10, 10], xt: [], yt: [-7, 0, 7], xl: "", yl: "voltage on the strips (V)" });
      up.curve(V, k.gold, 3, null, 400);
      const dn = k.plot({ x: 440, y: 270, w: 440, h: 140, xr: [0, 5], yr: [0, 1], xt: [], yt: [0, 1], xl: "time →", yl: "light out" });
      dn.curve((u) => light(V(u)), k.red, 3, null, 600);
      BITS.forEach((bit, i) => { k.text(String(bit), up.X(i + 0.5), 236, { align: "center", bold: true, size: 24 });
        const P = light(volt(s, bit)); k.box(dn.X(i + 0.5) - 26, 440, 52, 22, "rgba(230, 40, 60, " + (0.06 + 0.94 * P) + ")"); });
      k.text("sent:", 436, 236, { align: "right", c: k.soft, size: 17 }); k.text("seen:", 436, 457, { align: "right", c: k.soft, size: 17 });
    } });
})();
