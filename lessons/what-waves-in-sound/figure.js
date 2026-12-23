(function () {
  "use strict";
  const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STUFF = ["rock", "water", "air"], WAY = ["along", "across"];
  /* Real speeds in km/s: along, across. Rock: the upper crust. Water and air at 20 °C carry no across wave. */
  const REAL = [[6, 3.5], [1.48, 0], [0.343, 0]];
  /* The speeds in the pictures, in units a second: slowed a great deal, in the right order only. */
  const SHOWN = [[140, 90], [60, 0], [40, 0]];
  const speed = (s) => (s.w === 0 ? REAL[s.m][0] : REAL[s.m][1]);
  const text = (v) => (v >= 1 ? v + " km/s" : Math.round(v * 1000) + " m/s");
  const jig = (i, j, a) => a * Math.sin(12.9 * i + 78.2 * j + a);          // a fixed unevenness, the same every time
  const scatter = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };

  /* A bang only pushes outwards, so a sideways shake in water or air needs a shaker. */
  const source_ = (s) => (s.w === 1 && s.m > 0 ? (s.m === 1 ? "shaker under water" : "shaker") : ["quake", "bang under water", "bang"][s.m]);
  /* ---- the set-up, at the left ---- */
  const SITE = [
    { S: [62, 372], R: [338, 172], frame: [300, 248], quake: "quake" },
    { S: [62, 352], R: [338, 282], frame: [296, 282], quake: "bang under water" },
    { S: [66, 232], R: [338, 352], frame: [268, 318], quake: "bang" },
  ];
  const star = (k, x, y) => k.area(Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 7 : 17, a = i * Math.PI / 8; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), k.red, 1);
  const house = (k, x, y) => {                                              // x: left side, y: the ground it stands on
    const wall = [[x, y], [x, y - 36], [x + 70, y - 36], [x + 70, y]], roof = [[x - 8, y - 36], [x + 35, y - 66], [x + 78, y - 36]];
    k.area(wall, k.paper); k.area(roof, k.paper); k.line([...wall, wall[0]], k.ink, 2.5); k.line([...roof, roof[0]], k.ink, 2.5); k.box(x + 27, y - 22, 16, 22, k.ink, 0.8);
  };
  function setup(k, s) {
    const at = SITE[s.m], [sx, sy] = at.S, [rx, ry] = at.R, top = s.m === 2 ? 130 : 172, v = SHOWN[s.m][s.w];
    const region = [10, s.m === 2 ? 130 : top, 410, s.m === 2 ? 250 : 260];
    if (s.m === 0) { k.box(...region, k.gold, 0.2); for (let i = 0; i < 90; i++) k.dot(20 + scatter(i + 0.3) * 390, 182 + scatter(i + 41.7) * 240, 2 + (i % 3), k.soft, 0.3); k.line([[10, top], [420, top]], k.ink, 3); }
    else if (s.m === 1) { k.box(...region, k.cyan, 0.22); k.line(Array.from({ length: 83 }, (_, i) => [10 + 5 * i, top + 3 * Math.sin(i * 0.8 + 1.5 * s.t)]), k.cyan, 3); }
    else { k.box(10, 130, 410, 250, k.cyan, 0.07); k.box(10, 380, 410, 50, k.gold, 0.25); k.line([[10, 380], [420, 380]], k.ink, 3); }
    /* the waves leaving the source: smooth rings for the along wave, wavy rings for the across wave */
    k.g.save(); k.g.beginPath(); k.g.rect(...region); k.g.clip();
    const reach = s.w === 1 && s.m > 0 ? 62 : Math.min(440, (v || 0) * s.t), from = s.w === 1 && s.m > 0 ? 24 : (v * s.t) % 44;
    for (let r = from; r <= reach; r += s.w === 1 && s.m > 0 ? 15 : 44) if (r > 20) {
      const ring = Array.from({ length: 145 }, (_, i) => { const a = i * Math.PI / 72, q = r + (s.w ? 5 * Math.sin(18 * a) : 0); return [sx + q * Math.cos(a), sy + q * Math.sin(a)]; });
      k.g.globalAlpha = s.w === 1 && s.m > 0 ? 1 - (r - 20) / 50 : 0.8; k.line(ring, s.w ? k.red : k.violet, s.w ? 2.5 : 3.5); k.g.globalAlpha = 1;
    }
    k.g.restore();
    const source = source_(s);
    star(k, sx, sy); k.box(14, sy + 24, source.length * 10 + 12, 26, k.paper, 0.85); k.text(source, 20, sy + 43, { c: k.ink, bold: true, size: 18 });
    if (s.m === 0) { house(k, 300, top); k.text("house", 335, top - 76, { align: "center", c: k.soft, size: 18 }); }
    else if (s.m === 1) { const hull = [[300, 160], [384, 160], [370, 180], [314, 180]]; k.area(hull, k.paper); k.line([...hull, hull[0]], k.ink, 2.5); k.line([[342, 160], [342, 128], [370, 150], [342, 150]], k.ink, 2.5); k.line([[rx, 180], [rx, ry]], k.ink, 2); k.dot(rx, ry, 9, k.ink); k.text("boat", 342, 116, { align: "center", c: k.soft, size: 18 }); k.text("microphone", rx + 6, ry + 58, { align: "right", c: k.soft, size: 18 }); }
    else { house(k, 320, 380); k.line([[rx - 36, 380], [rx - 36, 352]], k.ink, 2); k.dot(rx - 36, 350, 8, k.ink); k.text("microphone", rx - 30, 406, { align: "center", c: k.soft, size: 18 }); }
    k.text(["the ground, cut open", "the sea, cut open", "the air"][s.m], 16, region[1] + region[3] + 26, { c: k.soft, size: 18 });
    /* the recorder: a line on paper, flat until the wave arrives */
    const x0 = 24, y0 = 62, wide = 262, span = 10, arrive = v ? Math.hypot(rx - sx, ry - sy) / v : Infinity, A = s.w ? 26 : 13;
    k.box(14, 20, 282, 84, k.paper); k.line([[14, 20], [296, 20], [296, 104], [14, 104], [14, 20]], k.soft, 1.5);
    k.text("recorder", 22, 40, { c: k.soft, size: 18 });
    const end = Math.min(span, s.t);
    k.line(Array.from({ length: 221 }, (_, i) => { const u = end * i / 220, d = u - arrive; return [x0 + wide * u / span, y0 + 12 - (d > 0 ? A * Math.sin(9 * d) * Math.exp(-d / 4) : 0)]; }), s.w ? k.red : k.violet, 2.5);
    if (s.w === 1 && s.m > 0 && s.t > 2) { k.text("nothing arrives", 288, 40, { align: "right", c: k.red, bold: true, size: 18 }); k.text("the across wave dies here", sx - 46, sy - 74, { c: k.ink, size: 18 }); }
    const [fx, fy] = at.frame; Lab.parts.frame(k, [fx - 14, fy - 14, fx + 14, fy + 14], [470, 56], [470, 416]);
  }

  /* ---- a small piece of the stuff, at the right: dots, and in rock the springs that hold them ---- */
  const GRID = [{ dx: 26, dy: 30, cols: 15, rows: 12, r: 5.5, jig: 0 }, { dx: 26, dy: 28, cols: 15, rows: 12, r: 9, jig: 3 }, { dx: 39, dy: 45, cols: 10, rows: 8, r: 4.5, jig: 6 }], LONG = 156, RED = [[6, 5], [6, 5], [4, 3]];
  function moved(s, d) {                                                     // how far a dot at distance d from the shaken side has moved: [along, across]
    const phase = (v) => 2 * Math.PI * (v * s.t - d) / LONG;
    if (s.w === 1 && s.m > 0) return [0, 22 * Math.sin(2 * Math.PI * s.t / 1.6) * Math.exp(-d / 12)];       // a fluid: the shake dies at once
    const v = SHOWN[s.m][s.w], u = v * s.t > d ? Math.sin(phase(v)) : 0;
    return s.w ? [0, 20 * u] : [(s.m === 2 ? 16 : 11) * u, 0];
  }
  function piece(k, s) {
    const G = GRID[s.m], x0 = 502, y0 = 68 + (330 - (G.rows - 1) * G.dy) / 2;
    k.box(470, 56, 420, 360, k.paper); k.line([[470, 56], [890, 56], [890, 416], [470, 416], [470, 56]], k.ink, 2);
    k.text("a small piece of the " + STUFF[s.m] + ", as a model", 680, 38, { align: "center", bold: true, size: 21 });
    const at = (i, j) => { const [a, b] = moved(s, i * G.dx); return [x0 + i * G.dx + a + jig(i, j, G.jig), y0 + j * G.dy + b + jig(j, i, G.jig)]; };
    k.g.save(); k.g.beginPath(); k.g.rect(471, 57, 418, 358); k.g.clip();
    const P = Array.from({ length: G.cols }, (_, i) => Array.from({ length: G.rows }, (_, j) => at(i, j)));
    if (s.m === 0) for (let i = 0; i < G.cols; i++) for (let j = 0; j < G.rows; j++) {
      if (i + 1 < G.cols) k.line([P[i][j], P[i + 1][j]], k.soft, 2); if (j + 1 < G.rows) k.line([P[i][j], P[i][j + 1]], k.soft, 2);
      if (i + 1 < G.cols && j + 1 < G.rows) { k.g.globalAlpha = 0.45; k.line([P[i][j], P[i + 1][j + 1]], k.soft, 1); k.line([P[i + 1][j], P[i][j + 1]], k.soft, 1); k.g.globalAlpha = 1; }
    }
    const [ri, rj] = RED[s.m], rest = [x0 + ri * G.dx + jig(ri, rj, G.jig), y0 + rj * G.dy + jig(rj, ri, G.jig)];
    for (let i = 0; i < G.cols; i++) for (let j = 0; j < G.rows; j++) k.dot(...P[i][j], G.r, s.m ? k.cyan : k.ink, 1);
    k.ring(...rest, 13, k.red, 2); k.dot(...P[ri][rj], Math.max(7, G.r), k.red, 1);
    k.g.restore();
    /* the shaker */
    const [a, b] = moved(s, 0), bx = 483 + a, by = 236 + b;
    k.box(bx - 4, 70 + b, 8, 332, k.ink, 0.85);
    if (s.w) { k.arrow(456, 236, 456, 196, k.ink, 3); k.arrow(456, 236, 456, 276, k.ink, 3); } else { k.arrow(462, 432, 438, 432, k.ink, 3); k.arrow(486, 432, 510, 432, k.ink, 3); }
    k.text("shaken " + WAY[s.w], 520, 438, { c: k.ink, bold: true, size: 18 });
    k.text(speed(s) ? "in real " + STUFF[s.m] + ": about " + text(speed(s)) : "real " + STUFF[s.m] + " has no such wave", 890, 466, { align: "right", c: k.ink, size: 18 });
  }

  Lab("fig1", { h: 480, animate: true, warm: 4, label: "A wave from a source to a house, and a small piece of the stuff it passes through",
    say: (s) => "A " + (s.m && s.w ? "shaker " + (s.m === 1 ? "under water" : "in air") : ["quake in rock", "bang under water", "bang in air"][s.m]) + ", with the " + WAY[s.w] + " shake. " + (s.m && s.w ? "Only the dots beside the shaker move. Nothing arrives at the far side." : "The wave crosses the piece. Each dot swings about its place" + (speed(s) ? "; in real " + STUFF[s.m] + " it travels at about " + text(speed(s)) + "." : ".")),
    find: [["Find a shake that does not travel.", (s) => s.m > 0 && s.w === 1 && s.t > 1.5], ["Send the slower of the two waves in rock.", (s) => s.m === 0 && s.w === 1 && s.t > 1.5]],
    controls: [{ name: "m", label: "Stuff", options: ["Rock", "Water", "Air"], value: 0 }, { name: "w", label: "Shake", options: ["Along", "Across"], value: 0 }],
    change(s, name) { s.t = name && STILL ? 8 : 0; },
    step(s, dt) { s.t += dt; },
    draw(k, s) { setup(k, s); piece(k, s); } });

  /* fig2: a quake d km from a town. Both waves start at once; the recorder's line against time, in seconds. */
  const tAlong = (d) => d / 6, tAcross = (d) => d / 3.5;
  Lab("fig2", { h: 444, label: "A recorder in a town: the along wave arrives first, the across wave later",
    say: (s) => "The quake is " + s.d + " kilometres away. The along wave arrives after " + tAlong(s.d).toFixed(0) + " seconds, the across wave after " + tAcross(s.d).toFixed(0) + " seconds. The wait between them is " + (tAcross(s.d) - tAlong(s.d)).toFixed(1) + " seconds.",
    find: [["Find where the wait is 25 seconds.", (s) => Math.abs(tAcross(s.d) - tAlong(s.d) - 25) < 0.5]],
    controls: [{ name: "d", label: "Distance to the quake", min: 0, max: 400, step: 5, value: 100, show: (v) => v + " km" }],
    draw(k, s) {
      const x = 90 + s.d * 1.8;
      k.line([[20, 110], [880, 110]], k.ink, 3); star(k, 90, 134); k.text("quake", 90, 172, { align: "center", bold: true, size: 18 });
      house(k, x - 35, 110); k.text("town", x, 34, { align: "center", c: k.soft, size: 18 });
      if (s.d > 40) { k.line([[112, 134], [x, 134]], k.soft, 2, [6, 5]); k.line([[x, 122], [x, 146]], k.soft, 2); }
      k.text(s.d + " km", Math.max(170, (90 + x) / 2), 162, { align: "center", bold: true });
      const X = (t) => 60 + t * 6.6, mid = 302, tL = tAlong(s.d), tT = tAcross(s.d);
      k.line([[60, 386], [880, 386]], k.soft, 2);
      for (let t = 0; t <= 120; t += 20) { k.line([[X(t), 386], [X(t), 380]], k.soft, 2); k.text(t, X(t), 408, { align: "center", c: k.soft, size: 17 }); }
      k.text("seconds after the quake", 880, 434, { align: "right", c: k.soft, size: 17 });
      const wave = (t) => (t < tL ? 0 : 10 * Math.sin(5 * (t - tL)) * Math.exp(-(t - tL) / 30)) + (t < tT ? 0 : 42 * Math.sin(3.6 * (t - tT)) * Math.exp(-(t - tT) / 9));
      k.line(Array.from({ length: 1201 }, (_, i) => { const t = i / 10; return [X(t), mid - wave(t)]; }), k.ink, 2);
      k.line([[X(tL), 236], [X(tL), 350]], k.violet, 2.5, [6, 4]); k.line([[X(tT), 236], [X(tT), 350]], k.red, 2.5);
      k.text("along wave", Math.max(60, X(tL) - 6), 372, { c: k.violet, bold: true, size: 18, align: X(tL) > 180 ? "right" : "left" });
      const alongEnd = X(tL) > 180 ? X(tL) - 6 : Math.max(60, X(tL) - 6) + 125;      // keep the two names apart
      k.text("across wave", Math.max(X(tT) + 6, alongEnd + 16), 372, { c: k.red, bold: true, size: 18, align: X(tT) > 740 ? "right" : "left" });
      const wait = tT - tL;
      if (wait > 1) { k.arrow((X(tL) + X(tT)) / 2, 226, X(tL), 226, k.ink, 2.5); k.arrow((X(tL) + X(tT)) / 2, 226, X(tT), 226, k.ink, 2.5); }
      k.text(wait < 0.1 ? "no wait at all" : "wait: " + wait.toFixed(wait < 9.95 ? 1 : 0) + " s", Math.max(130, (X(tL) + X(tT)) / 2), 212, { align: "center", bold: true, size: 22 });
    } });
})();
