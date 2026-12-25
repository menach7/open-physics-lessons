(function () {
  "use strict";
  const RAD = Math.PI / 180;
  /* angles here are in degrees, clockwise from straight up */
  const at = ([x, y], deg, r) => [x + r * Math.sin(deg * RAD), y - r * Math.cos(deg * RAD)];
  const arc = (k, o, r, a0, a1, c, w, dash) => k.line(Array.from({ length: 41 }, (_, i) => at(o, a0 + (a1 - a0) * i / 40, r)), c, w, dash);
  const arrow = (k, o, deg, r, c, w) => { const p = at(o, deg, r); k.arrow(o[0], o[1], p[0], p[1], c, w); };
  /* a word beside a point, off to one side of a direction: side +1 is clockwise */
  const beside = (k, s, [x, y], deg, side, far, opt) => {
    const px = side * Math.cos(deg * RAD), py = side * Math.sin(deg * RAD);
    k.text(s, x + far * px, y + far * py + 6, Object.assign({ align: px > 0.4 ? "left" : px < -0.4 ? "right" : "center" }, opt));
  };
  const num = (n) => (Math.abs(n) < 1e-9 ? 0 : n).toFixed(2).replace("-", "−");
  const chance = (n) => { const p = 100 * n * n; return (p > 99.5 && p < 99.99999 ? "over 99" : p < 0.5 && p > 1e-9 ? "under 1" : Math.round(p)) + "%"; };

  /* ---- fig1: the room and the diagram ---- */
  const lean = (s) => Math.cos((+s.a - +s.b) * RAD / 2);
  Lab("fig1", { split: 457, h: 430, foot: true, label: "On the left an electron with its spin arrow and a magnet turned to ask about one direction. On the right the same two states as arrows of length one, at half the angle",
    say: (s) => "The spin leans " + s.a + " degrees and the magnet " + s.b + " degrees. In the diagram the two arrows are " + Math.abs(s.a - s.b) / 2 + " degrees apart, the number is " + num(lean(s)) + " and the chance of yes is " + chance(lean(s)) + ".",
    find: [["Find a chance of exactly one in four.", (s) => Math.abs(s.a - s.b) === 120],
      ["Find two states that never answer “yes” to each other.", (s) => Math.abs(s.a - s.b) === 180]],
    controls: [{ name: "a", label: "The spin leans", min: 0, max: 180, step: 5, value: 60, show: (v) => v + "°" },
      { name: "b", label: "The magnet leans", min: 0, max: 180, step: 5, value: 0, show: (v) => v + "°" }],
    draw(k, s) {
      const a = +s.a, b = +s.b, d = Math.abs(a - b), n = lean(s);
      /* the room */
      const O = [110, 225];
      k.text("in the room", 16, 26, { bold: true });
      k.line([O, at(O, 0, 172)], k.soft, 1.5, [5, 5]); k.text("up", O[0] + 20, 50, { c: k.soft, size: 16 });
      k.line([O, at(O, b, 122)], k.violet, 2, [7, 6]);
      const side = a > b ? 1 : -1;      // each name stands on its own side, outside the angle between the two
      const m = at(O, b, 150); Lab.parts.magnet(k, m[0], m[1], 60, 22, b - 90, true);
      beside(k, "magnet", m, b, -side, 26, { c: k.violet, bold: true, size: 17 });
      arrow(k, O, a, 108, k.cyan, 5);
      beside(k, "spin", at(O, a, 100), a, side, 16, { c: k.cyan, bold: true, size: 17 });
      Lab.parts.electron(k, O[0], O[1]);
      if (d >= 30) { arc(k, O, 44, Math.min(a, b), Math.max(a, b), k.soft, 1.5); const t = at(O, (a + b) / 2, 68); k.text(d + "°", t[0], t[1] + 5, { align: "center", size: 16 }); }
      /* the diagram: up along the upright axis, down along the level one */
      const Q = [520, 340], U = 236, A = a / 2, B = b / 2;
      k.text("the diagram", 882, 26, { align: "right", bold: true });
      k.line([Q, at(Q, 0, U + 26)], k.ink, 1.5); k.line([Q, at(Q, 90, U + 26)], k.ink, 1.5);
      k.text("|up⟩", Q[0], Q[1] - U - 34, { align: "center", bold: true });
      k.text("|down⟩", Q[0] + U + 34, Q[1] + 6, { bold: true });
      arc(k, Q, U, 0, 90, k.line_, 1.5, [5, 5]);
      const foot = at(Q, B, U * n), tip = at(Q, A, U);
      if (n > 0.005) k.line([Q, foot], k.gold, 13);
      if (d && d < 180) k.line([tip, foot], k.soft, 1.5, [4, 4]);
      arrow(k, Q, A, U, k.cyan, 5);
      k.line([Q, at(Q, B, U - 10)], k.violet, 3, [9, 7]);      // the question is dashed, so both show when they lie together
      const end = at(Q, B, U - 16), far = at(Q, B, U); k.arrow(end[0], end[1], far[0], far[1], k.violet, 3);
      const off = (deg) => (Math.abs(Math.cos(deg * RAD)) < 0.4 ? 26 : 16);      // above or below the tip, the name needs more room
      beside(k, "|ψ⟩", tip, A, side, off(A), { c: k.cyan, bold: true, size: 22 });
      beside(k, "|φ⟩", at(Q, B, U), B, -side, off(B), { c: k.violet, bold: true, size: 22 });
      if (d >= 30) { arc(k, Q, 66, Math.min(A, B), Math.max(A, B), k.soft, 1.5); const t = at(Q, (A + B) / 2, d < 50 ? 175 : 92);      /* a narrow angle: further out, off the gold bar */ k.text(d / 2 + "°", t[0], t[1] + 5, { align: "center", size: 16 }); }
      k.foot("chance of yes: " + chance(n), "⟨φ|ψ⟩ = " + num(n), d + "° in the room, " + d / 2 + "° in the diagram");
    } });

  /* ---- fig2: a sentence in three parts ---- */
  const NAMES = ["up", "down", "right"], STATES = [[1, 0], [0, 1], [Math.SQRT1_2, Math.SQRT1_2]], TURNS = [0, 90, 180];
  const turned = ([u, d], deg) => { const c = Math.cos(deg * RAD / 2), s = Math.sin(deg * RAD / 2); return [c * u - s * d, s * u + c * d]; };
  const sentence = (s) => {
    const start = STATES[s.start], turn = TURNS[s.turn], ask = STATES[s.ask], after = turned(start, turn);
    return { start, turn, ask, after, n: ask[0] * after[0] + ask[1] * after[1] };
  };
  const written = (s) => "⟨" + NAMES[s.ask] + "|" + (TURNS[s.turn] ? "R(" + TURNS[s.turn] + "°)|" : "") + NAMES[s.start] + "⟩";
  const bearing = ([u, d]) => Math.atan2(d, u) / RAD;
  Lab("fig2", { h: 370, foot: true, label: "A sentence in quantum signs built from a start, a turn and a question, with each part said in words under it, and the same three states in the diagram",
    say: (s) => { const q = sentence(s); return "Start with " + NAMES[s.start] + ", " + (q.turn ? "turn it by " + q.turn + " degrees" : "do nothing") + ", is it now " + NAMES[s.ask] + "? The number is " + num(q.n) + " and the chance of yes is " + chance(q.n) + "."; },
    find: [["Build a sentence with a turn whose answer is surely “yes”.", (s) => s.turn > 0 && Math.abs(Math.abs(sentence(s).n) - 1) < 1e-9],
      ["Build a sentence with a turn whose answer is never “yes”.", (s) => s.turn > 0 && Math.abs(sentence(s).n) < 1e-9]],
    controls: [{ name: "start", label: "1. Start with", options: ["|up⟩", "|down⟩", "|right⟩"], value: 0 },
      { name: "turn", label: "2. Do", options: ["nothing", "turn 90°", "turn 180°"], value: 1 },
      { name: "ask", label: "3. Ask", options: ["⟨up|", "⟨down|", "⟨right|"], value: 0 }],
    draw(k, s) {
      const q = sentence(s), x = [92, 280, 468];
      ["3. then ask", "2. then do", "1. start here"].forEach((w, i) => k.text(w, x[i], 62, { align: "center", c: k.soft, size: 15 }));
      k.text("⟨" + NAMES[s.ask] + "|", x[0], 132, { align: "center", c: k.violet, size: 38 });
      if (q.turn) k.text("R(" + q.turn + "°)", x[1], 132, { align: "center", size: 38 });
      else k.line([[x[1] - 46, 100], [x[1] + 46, 100], [x[1] + 46, 142], [x[1] - 46, 142], [x[1] - 46, 100]], k.line_, 1.5, [5, 5]);
      k.text("|" + NAMES[s.start] + "⟩", x[2], 132, { align: "center", c: k.cyan, size: 38 });
      k.text("Is it now “" + NAMES[s.ask] + "”?", x[0], 188, { align: "center", c: k.violet, bold: true, size: 17 });
      k.text(q.turn ? "Turn it by " + q.turn + "°." : "Do nothing.", x[1], 188, { align: "center", bold: true, size: 17 });
      k.text("Start with “" + NAMES[s.start] + "”.", x[2], 188, { align: "center", c: k.cyan, bold: true, size: 17 });
      k.arrow(540, 240, 30, 240, k.ink, 3);
      k.text("read from right to left", 285, 272, { align: "center", bold: true });
      /* the diagram, all the way round */
      const C = [748, 184], R = 96;
      k.text("the diagram", C[0], 26, { align: "center", bold: true });
      k.ring(C[0], C[1], R, k.line_, 1.5);
      k.line([[C[0] - R, C[1]], [C[0] + R, C[1]]], k.line_, 1.5); k.line([[C[0], C[1] - R], [C[0], C[1] + R]], k.line_, 1.5);
      k.text("up", C[0], C[1] - R - 12, { align: "center", size: 16 }); k.text("−up", C[0], C[1] + R + 22, { align: "center", c: k.soft, size: 16 });
      k.text("down", C[0] + R + 10, C[1] + 5, { size: 16 }); k.text("−down", C[0] - R - 10, C[1] + 5, { align: "right", c: k.soft, size: 16 });
      if (Math.abs(q.n) > 0.005) k.line([C, at(C, bearing(q.ask), R * q.n)], k.gold, 12);
      if (q.turn) { arrow(k, C, bearing(q.start), R, k.soft, 2.5); arc(k, C, 36, bearing(q.start), bearing(q.start) + q.turn / 2, k.ink, 1.5); }
      arrow(k, C, bearing(q.after), R, k.cyan, 5);
      k.line([C, at(C, bearing(q.ask), R + 6)], k.violet, 3, [7, 6]);      // on top, so it shows when it lies along an arrow
      k.dot(C[0], C[1], 4, k.ink);
      k.text(q.turn ? "thin: start, thick: turned" : "thick: start", C[0], 336, { align: "center", c: k.cyan, size: 15, bold: true });
      k.text("dashed: asked", C[0], 359, { align: "center", c: k.violet, size: 15, bold: true });
      k.foot("chance of yes: " + chance(q.n), written(s) + " = " + num(q.n), "");
    } });
})();
