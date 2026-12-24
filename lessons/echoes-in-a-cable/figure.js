(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const V = 200;      // metres each microsecond
  const ends = [{ name: "cut", g: 1 }, { name: "crushed", g: -1 }, { name: "50 Ω", g: 0 }, { name: "75 Ω", g: 0.2 }];
  const pulse = (u) => Math.exp(-((u / 0.022) ** 2));                              // u in microseconds
  const hidden = (s) => s.secret > 0;
  const fault = (s) => hidden(s) ? { d: s.secret, g: s.kind } : { d: s.d, g: ends[+s.e].g };

  Lab("fig1", { h: 593, foot: true, label: "A test box sends a pulse down a buried cable; the end of the cable enlarged; and the box's screen",
    say: (s) => { const { d, g } = fault(s), back = 2 * d / V; return s.t < back ? "The pulse left " + s.t.toFixed(2) + " microseconds ago. No echo yet." : g === 0 ? "No echo comes back." : "An echo " + (g > 0 ? "the same way up" : "upside down") + " after " + back.toFixed(2) + " microseconds."; },
    find: [["Find an end that sends nothing back, and wait long enough to be sure.", (s) => !hidden(s) && +s.e === 2 && s.t >= 2 * s.d / V + 0.1],
      ["Hide a fault, read its echo, set the distance and check.", (s) => hidden(s) && s.checked && Math.abs(s.d - s.secret) <= 1.5]],
    controls: [{ name: "e", label: "The end", options: ends.map((x) => x.name), value: 0 },
      { name: "d", label: "Distance", min: 10, max: 120, step: 1, value: 60, show: (v) => v + " m" },
      { name: "t", label: "Time", min: 0, max: 1.5, step: 0.01, value: 0.25, show: (v) => v.toFixed(2) + " µs" },
      { label: "Hide a fault", press: (s) => { s.e = -1;                                       // no end stays chosen: the fault is unknown
        let x = s.d; while (Math.abs(x - s.d) < 10) x = 15 + Math.floor(Math.random() * 101); s.secret = x; s.kind = Math.random() < 0.5 ? 1 : -1; s.checked = false; s.t = 1.5; } },
      { label: "Check my distance", press: (s) => { s.checked = hidden(s); } }],
    change: (s, name) => { if (name === "e" || name === "") s.secret = 0; if (name === "d") s.checked = false; },
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const { d, g } = fault(s), t = s.t, secret = hidden(s), far = V * t, back = 2 * d / V;
      /* ---- the set-up ---- */
      const X = (m) => 116 + 230 * m / 120, Y = 150;
      k.box(118, 130, 260, 62, "rgba(150, 110, 60, 0.18)"); k.line([[118, 130], [378, 130]], k.soft, 2);
      k.box(40, 114, 74, 76, k.paper); k.line([[40, 114], [114, 114], [114, 190], [40, 190], [40, 114]], k.ink, 2.5);
      k.box(50, 124, 54, 34, k.line_); k.line([[53, 150], [62, 150], [66, 130], [70, 150], [101, 150]], RED, 2); k.dot(62, 174, 4, k.soft); k.dot(92, 174, 4, k.soft);
      Lab.parts.coax(k, 114, secret ? X(120) : X(d), Y, 7);
      const bump = (m, h, c) => { if (h > 0.02) for (let i = -3; i <= 3; i++) { const x = X(m + 2.4 * i); if (x >= 116 && x <= X(secret ? 120 : d)) k.box(x - 2, Y - 3 - 9 * h * Math.exp(-i * i / 3), 4, 6 + 18 * h * Math.exp(-i * i / 3), c); } };
      if (!secret) { if (far <= d) bump(far, 1, RED); else if (2 * d - far >= 0) bump(2 * d - far, Math.abs(g), g > 0 ? RED : CYAN); }
      k.text("test box, and a cable under the street", 205, 28, { align: "center", c: k.soft, size: 16 });
      if (secret) k.text("?", X(70), Y - 30, { align: "center", bold: true, size: 30 });
      else Lab.parts.frame(k, [X(d) - 10, Y - 15, X(d) + 10, Y + 15], [420, 40], [420, 300]);
      /* ---- the end of the cable ---- */
      k.box(420, 40, 460, 260, k.paper); k.line([[420, 40], [880, 40], [880, 300], [420, 300], [420, 40]], k.ink, 2);
      k.text(secret ? "under the ground: you cannot look" : "the last metres of the cable", 650, 30, { align: "center", bold: true, size: 18 });
      if (!secret) {
        const mid = 160, end = 800, px = (m) => end - (d - m) * 24;                    // 24 picture units to a metre, the last 15 m
        k.box(436, mid - 82, 372, 14, k.soft); k.box(436, mid + 68, 372, 14, k.soft); k.box(436, mid - 11, end - 436, 22, GOLD);
        for (let i = 0; i < 15; i++) {
          const m = d - 0.5 - i, a = pulse(t - m / V), b = g * pulse(t - (2 * d - m) / V), v = a + b, c = a - b, x = px(m), h = 24 * v;
          if (Math.abs(v) > 0.12) for (const up of [-1, 1]) { k.arrow(x, mid + up * (v > 0 ? 13 : 13 + Math.abs(h)), x, mid + up * (v > 0 ? 13 + h : 13), CYAN, 2.5); }
          if (Math.abs(v) > 0.2) { k.text(v > 0 ? "+" : "−", x, mid + 6, { align: "center", bold: true, size: 18 }); }
          if (Math.abs(c) > 0.12) k.arrow(x - 10 * c, 262, x + 10 * c, 262, RED, 3);
        }
        k.box(436, 261, 372, 2, k.line_);
        if (ends[+s.e].name === "crushed") k.line([[end + 4, mid - 68], [end - 10, mid - 20], [end + 12, mid + 4], [end - 6, mid + 26], [end + 4, mid + 68]], GOLD, 7);
        if (+s.e >= 2) { for (const up of [-1, 1]) { k.line([[end, mid + up * 11], [end, mid + up * 24]], k.ink, 2); k.box(end - 8, mid + up * 46 - 22, 16, 44, k.paper); k.line([[end - 8, mid + up * 24], [end + 8, mid + up * 24], [end + 8, mid + up * 68], [end - 8, mid + up * 68], [end - 8, mid + up * 24]], k.ink, 2); }
          k.text(ends[+s.e].name, 846, mid + 5, { align: "center", bold: true, size: 17 }); }
        if (+s.e === 0) k.text("cut", 842, mid + 5, { align: "center", bold: true, size: 17 });
        k.text("blue arrows: electric field", 446, 62, { size: 15 }); k.text("red arrows: current in the core", 446, 290, { size: 15 });
      } else { k.text("A fault somewhere between 0 and 120 m.", 650, 165, { align: "center", size: 18 }); k.text("Only the echo can tell where.", 650, 195, { align: "center", size: 18 }); }
      /* ---- the screen ---- */
      const q = k.plot({ x: 80, y: 362, w: 780, h: 166, xr: [-0.1, 1.5], yr: [-1.2, 1.4], xt: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5], yt: [-1, 0, 1], xl: "time since the pulse left (µs)", yl: "what the box's screen shows" });
      const pts = []; for (let u = -0.1; u <= t + 1e-9; u += 0.004) pts.push([q.X(u), q.Y(pulse(u) + g * pulse(u - back))]);
      if (pts.length > 1) k.line(pts, RED, 3);
      let line = "";
      if (secret) line = !s.checked ? "read the echo's time, then set the distance" : Math.abs(s.d - d) <= 1.5 ? "dig at " + s.d + " m: the " + (g > 0 ? "break" : "crushed place") + " is there" : "not at " + s.d + " m: read the time again";
      else if (t < d / V - 0.03) line = "the pulse is on its way to the end";
      else if (t < d / V + 0.03 && g !== 0) line = "the pulse is at the end now";
      else if (t < back - 0.03) line = g === 0 ? "the resistor takes the pulse: nothing turns back" : "turned back at the end, on its way home";
      else line = g === 0 ? "no echo: nothing came back" : "echo after " + back.toFixed(2) + " µs, " + (g > 0 ? "same way up" : "upside down") + (Math.abs(g) < 1 ? ", only 0.2 as high" : "");
      k.foot(line);
    } });

  /* ---- fig2: switching on ---- */
  const steps = (s) => { const Z = 50, a = Z / (s.Rs + Z), gl = (s.R - Z) / (s.R + Z), gs = (s.Rs - Z) / (s.Rs + Z), out = []; let v = 0, add = a * (1 + gl);
    for (let n = 0; n < 7; n++) { v += add; out.push(v); add *= gl * gs; } return { out, gl, gs, last: s.R / (s.R + s.Rs) }; };
  Lab("fig2", { h: 427, foot: true, label: "A source, a 50 ohm cable and a resistor at the far end; the voltage at the far end climbs in steps",
    say: (s) => { const q = steps(s); return "Far end: first " + q.out[0].toFixed(2) + " volts, then " + q.out[1].toFixed(2) + ", settling at " + q.last.toFixed(2) + " volts."; },
    find: [["Make the far end reach its last value in one step.", (s) => s.R === 50 || s.Rs === 50], ["Make it climb to its last value in several steps, never going past.", (s) => { const q = steps(s); return q.gl * q.gs > 0.05; }]],
    controls: [{ name: "Rs", label: "Source", min: 5, max: 200, step: 5, value: 10, show: (v) => v + " Ω" }, { name: "R", label: "Far end", min: 10, max: 400, step: 10, value: 200, show: (v) => v + " Ω" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const q = steps(s), Y = 54;
      k.line([[90, Y], [180, Y]], k.ink, 2.5); k.box(120, Y - 10, 44, 20, k.paper); k.line([[120, Y - 10], [164, Y - 10], [164, Y + 10], [120, Y + 10], [120, Y - 10]], k.ink, 2);
      Lab.parts.coax(k, 180, 700, Y, 9);
      k.line([[700, Y], [760, Y], [760, Y + 8]], k.ink, 2.5); k.line([[752, Y + 8], [768, Y + 8], [768, Y + 46], [752, Y + 46], [752, Y + 8]], k.ink, 2);
      k.line([[760, Y + 46], [760, Y + 60], [694, Y + 60], [694, Y + 9]], k.ink, 2.5); k.line([[90, Y + 56], [90, Y + 66], [186, Y + 66], [186, Y + 9]], k.ink, 2.5);      /* both ends return through the shield */ Lab.parts.battery(k, 90, Y + 34, "1 V"); k.line([[90, Y + 12], [90, Y]], k.ink, 2.5);
      k.text("source: " + s.Rs + " Ω", 142, 28, { align: "center", size: 16 }); k.text("50 Ω cable", 440, 28, { align: "center", size: 16 }); k.text("far end: " + s.R + " Ω", 760, 28, { align: "center", size: 16 });
      const top = [0.1, 0.25, 0.5, 1, 1.5, 2].find((x) => x >= Math.max(...q.out) * 1.08) || 2.5;
      const g = k.plot({ x: 80, y: 182, w: 780, h: 180, xr: [0, 13], yr: [0, top], xt: [1, 3, 5, 7, 9, 11, 13], yt: [0, top / 2, top], xl: "time, in crossings of the cable", yl: "voltage at the far end (V)" });
      k.line([[g.X(0), g.Y(q.last)], [g.X(13), g.Y(q.last)]], k.soft, 2, [7, 6]);
      const pts = [[g.X(0), g.Y(0)], [g.X(1), g.Y(0)]];
      q.out.forEach((v, i) => { const a = 2 * i + 1; pts.push([g.X(a), g.Y(v)], [g.X(Math.min(13, a + 2)), g.Y(v)]); });
      k.line(pts, RED, 3.5);
      k.foot("first " + q.out[0].toFixed(2) + " V", "then " + q.out[1].toFixed(2) + " V", "settles at " + q.last.toFixed(2) + " V");
    } });
})();
