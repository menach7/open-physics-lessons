(function () {
  "use strict";
  /* A bar 1 m long, 10 cm wide and 5 cm thick, its ends built in, with a weight on its middle.
     E in Pa and Poisson's ratio from the tables named in the lesson. mag: how much the zoom magnifies the change of shape. */
  const BAR = [
    { name: "steel", E: 200e9, nu: 0.29, mag: 30000, sag: 9 },
    { name: "aluminium", E: 68e9, nu: 0.32, mag: 30000, sag: 17 },
    { name: "rubber", E: 0.01e9, nu: 0.50, mag: 3, sag: 46 },
  ];
  const Z = 0.1 * 0.05 * 0.05 / 6;
  /* The strain along the underside, x centimetres from the left wall. Plus is stretch. */
  const strain = (s) => { const u = Math.min(s.x, 100 - s.x) / 100; return s.P * (4 * u - 1) / 8 / Z / BAR[s.m].E; };
  const count = (v) => Math.round(v).toLocaleString("en-US");
  const millionths = (e) => { const v = e * 1e6, a = Math.abs(v); return a < 0.05 ? "0" : (v > 0 ? "+" : "−") + (a < 10 ? a.toFixed(1) : count(a)); };

  const X0 = 44, X1 = 386, TOP = 176, THICK = 24;
  const droop = (s, u) => { const v = Math.min(u, 1 - u); return BAR[s.m].sag * s.P / 200 * 4 * v * v * (3 - 4 * v); };
  function setup(k, s) {
    const top = Array.from({ length: 61 }, (_, i) => [X0 + (X1 - X0) * i / 60, TOP + droop(s, i / 60)]);
    const bar = [...top, ...top.slice().reverse().map(([x, y]) => [x, y + THICK])];
    for (const x of [10, X1]) { k.box(x, 120, X0 - 10, 150, k.soft, 0.35); for (let y = 130; y < 270; y += 18) k.line([[x, y + 14], [x + X0 - 10, y - 4]], k.soft, 1.5); }
    k.area(bar, s.m === 2 ? k.ink : k.soft, s.m === 2 ? 0.75 : s.m ? 0.3 : 0.55); k.line([...bar, bar[0]], k.ink, 2.5);
    /* the weight */
    const yw = TOP + droop(s, 0.5), w = 36 + s.P * 0.25, h = 14 + s.P * 0.2;
    if (s.P) { k.box(215 - w / 2, yw - h, w, h, k.ink, 0.85); k.arrow(215, yw - h - 40, 215, yw - h - 4, k.ink, 4); }
    k.text("weight: " + s.P + " N", 215, 62, { align: "center", bold: true, size: 22 });
    k.text(BAR[s.m].name + " bar, 1 m long", 215, 32, { align: "center", c: k.soft, size: 18 });
    k.text("wall", 27, 294, { align: "center", c: k.soft, size: 18 });
    /* by the right wall the lines to the zoom would cross its name, so the name steps aside */
    if (s.x > 80) k.text("wall", 423, 232, { c: k.soft, size: 18 }); else k.text("wall", 403, 294, { align: "center", c: k.soft, size: 18 });
    /* the gauge under the bar, and its meter */
    const gx = X0 + (X1 - X0) * s.x / 100, gy = TOP + droop(s, s.x / 100) + THICK;
    k.line([[gx - 6, gy + 12], [gx - 6, 340], [190, 340], [190, 362]], k.ink, 1.5); k.line([[gx + 6, gy + 12], [gx + 6, 350], [240, 350], [240, 362]], k.ink, 1.5);
    k.box(gx - 14, gy, 28, 12, k.gold, 1);
    k.line([[gx - 11, gy + 2], [gx + 11, gy + 2], [gx + 11, gy + 6], [gx - 11, gy + 6], [gx - 11, gy + 10], [gx + 11, gy + 10]], k.ink, 1.5);
    k.box(90, 362, 250, 80, k.paper); k.line([[90, 362], [340, 362], [340, 442], [90, 442], [90, 362]], k.ink, 2);
    k.text("meter, in millionths", 215, 386, { align: "center", c: k.soft, size: 18 });
    k.text(millionths(strain(s)), 215, 426, { align: "center", bold: true, size: 30 });
    /* the gauge's name, clear of the two lines to the zoom: below and to the left, but below and to the right by the left wall */
    if (s.x < 20) k.text("gauge", gx + 10, gy + 58, { c: k.ink, size: 18 }); else k.text("gauge", gx - 12, gy + 42, { align: "right", c: k.ink, size: 18 });
    Lab.parts.frame(k, [gx - 18, gy - 8, gx + 18, gy + 18], [470, 56], [470, 416]);
  }

  /* ---- the spot under the gauge: a circle that was drawn on it, and the gauge's zigzag, both changed by the strain ---- */
  function spot(k, s) {
    const B = BAR[s.m], e = strain(s), R = 112, cx = 680, cy = 248, fa = 1 + B.mag * e, fb = 1 - B.nu * B.mag * e;
    k.box(470, 56, 420, 360, k.paper); k.line([[470, 56], [890, 56], [890, 416], [470, 416], [470, 56]], k.ink, 2);
    k.text("the spot under the gauge", 680, 38, { align: "center", bold: true, size: 21 });
    k.text("drawn " + count(B.mag) + " times too large", 680, 84, { align: "center", c: k.ink, size: 18 });
    const oval = Array.from({ length: 97 }, (_, i) => { const t = i * Math.PI / 48; return [cx + R * fa * Math.cos(t), cy + R * fb * Math.sin(t)]; });
    k.area(oval, k.violet, 0.14); k.line(oval, k.violet, 3.5);
    k.ring(cx, cy, R, k.soft, 2, [6, 6]);
    const zig = [[-84, -42]];
    for (let i = 0; i < 7; i++) { const y = -42 + 14 * i, to = i % 2 ? -56 : 56; zig.push([to, y]); if (i < 6) zig.push([to, y + 14]); }
    zig[0] = [-56, -42]; zig.push([84, 42]); zig.unshift([-84, -42]);
    k.line(zig.map(([x, y]) => [cx + x * fa, cy + y * fb]), k.gold, 5);
    const out = (dx, dy, r, grow) => { const a = r + 6, b = r + 38, p = [cx + dx * a, cy + dy * a], q = [cx + dx * b, cy + dy * b]; if (grow) k.arrow(...p, ...q, k.ink, 3.5); else k.arrow(...q, ...p, k.ink, 3.5); };
    if (Math.abs(e) > 1e-9) { out(1, 0, R * fa, e > 0); out(-1, 0, R * fa, e > 0); out(0, 1, R * fb, e < 0); out(0, -1, R * fb, e < 0); }
    else k.text(s.P ? "the circle stays a circle" : "no weight, no change", 680, 404, { align: "center", bold: true, size: 20 });
    k.text("along the bar: " + millionths(e) + " millionths", 890, 444, { align: "right", bold: true, size: 19 });
    k.text("across it: " + millionths(-B.nu * e) + " millionths", 890, 468, { align: "right", c: k.soft, size: 18 });
  }

  Lab("fig1", { h: 480, label: "A loaded bar with a strain gauge under it, and the gauge's spot drawn large",
    say: (s) => "A " + BAR[s.m].name + " bar carries " + s.P + " newtons. The gauge is " + s.x + " centimetres from the left wall. " + (Math.abs(strain(s)) < 1e-12 ? "The spot keeps its shape." : "Along the bar the spot is " + (strain(s) > 0 ? "stretched" : "squeezed") + " by " + millionths(Math.abs(strain(s))).slice(1) + " millionths, so the circle is an oval."),
    find: [["Find a spot where the loaded bar leaves the circle a circle.", (s) => s.P > 0 && Math.abs(strain(s)) < 1e-12], ["Find a spot where the underside is squeezed along the bar.", (s) => strain(s) < -1e-12]],
    controls: [{ name: "m", label: "Bar", options: ["Steel", "Aluminium", "Rubber"], value: 0 },
      { name: "P", label: "Weight", min: 0, max: 200, step: 10, value: 200, show: (v) => v + " N" },
      { name: "x", label: "Gauge place", min: 5, max: 95, step: 5, value: 50, show: (v) => v + " cm from the left wall" }],
    draw(k, s) { setup(k, s); spot(k, s); } });

  /* ---- fig2: any strain and turn of a flat square, and a small square turned by the angle a ---- */
  const ZOOM = 1000;
  const main = (s) => { const mean = (s.sx + s.sy) / 2, r = Math.hypot((s.sx - s.sy) / 2, s.g / 2), th = Math.atan2(s.g, s.sx - s.sy) / 2; return { one: mean + r, two: mean - r, r, th }; };
  const seen = (s) => {                                          // what a square turned by a degrees sees, in millionths
    const c = Math.cos(s.a * Math.PI / 180), n = Math.sin(s.a * Math.PI / 180);
    return [s.sx * c * c + s.sy * n * n + s.g * n * c, s.sx * n * n + s.sy * c * c - s.g * n * c, 2 * (s.sy - s.sx) * n * c + s.g * (c * c - n * n)];
  };
  const signed = (v) => (Math.abs(v) < 0.5 ? "0" : (v > 0 ? "+" : "−") + count(Math.abs(v)));

  Lab("fig2", { h: 470, label: "A square with a grid and a circle, strained and turned, and the stretches and slide of a small square in it",
    say: (s) => { const m = main(s), [x, y, g] = seen(s); return "In millionths: the small square at " + s.a + " degrees has stretches " + signed(x) + " and " + signed(y) + " and a slide " + signed(g) + ". The main stretches are " + signed(m.one) + " and " + signed(m.two) + "."; },
    find: [["Turn the small square until it does not slide.", (s) => Math.abs(s.g) >= 100 && Math.abs(seen(s)[2]) < 6], ["Move the block without changing its shape.", (s) => s.sx === 0 && s.sy === 0 && s.g === 0 && s.w !== 0]],
    controls: [{ name: "sx", label: "Stretch sideways", min: -400, max: 400, step: 50, value: 300, show: (v) => signed(v) + " millionths" },
      { name: "sy", label: "Stretch up", min: -400, max: 400, step: 50, value: -100, show: (v) => signed(v) + " millionths" },
      { name: "g", label: "Slide", min: -600, max: 600, step: 100, value: 300, show: (v) => signed(v) + " millionths" },
      { name: "w", label: "Turn", min: -400, max: 400, step: 50, value: 0, show: (v) => signed(v) + " millionths" },
      { name: "a", label: "Small square turned by", min: 0, max: 90, step: 0.5, value: 0, show: (v) => v + "°" }],
    draw(k, s) {
      const cx = 230, cy = 238, turn = s.w * ZOOM / 1e6, ex = s.sx * ZOOM / 1e6, ey = s.sy * ZOOM / 1e6, exy = s.g * ZOOM / 2e6;
      const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
      const still = (x, y) => [cx + x, cy - y];
      const to = (x, y) => still(...rot((1 + ex) * x + exy * y, exy * x + (1 + ey) * y, turn));      // strained, then turned
      const path = (f, pts) => pts.map(([x, y]) => f(x, y));
      const side = (x0, y0, x1, y1) => Array.from({ length: 2 }, (_, i) => [x0 + (x1 - x0) * i, y0 + (y1 - y0) * i]);
      const H = 120, square = [[-H, -H], [H, -H], [H, H], [-H, H], [-H, -H]], circle = Array.from({ length: 97 }, (_, i) => [104 * Math.cos(i * Math.PI / 48), 104 * Math.sin(i * Math.PI / 48)]);
      k.line(path(still, square), k.soft, 1.5, [6, 6]); k.line(path(still, circle), k.soft, 1.5, [6, 6]);
      k.g.globalAlpha = 0.45; for (let q = -80; q <= 80; q += 40) { k.line(path(to, side(q, -H, q, H)), k.soft, 1.5); k.line(path(to, side(-H, q, H, q)), k.soft, 1.5); } k.g.globalAlpha = 1;
      k.line(path(to, square), k.ink, 3); k.line(path(to, circle), k.violet, 4);
      const m = main(s);
      if (m.r > 1) for (const [th, v] of [[m.th, m.one], [m.th + Math.PI / 2, m.two]]) {
        const [x, y] = [104 * Math.cos(th), 104 * Math.sin(th)]; k.line([to(-x, -y), to(x, y)], k.gold, 3);
        const [tx, ty] = to(1.17 * x, 1.17 * y); k.text(signed(v), tx, ty + 6, { align: "center", bold: true, size: 18 });
      }
      /* the small square, red sides along its own x, blue sides along its own y */
      const h = 40, a = s.a * Math.PI / 180, c = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => rot(x, y, a));
      k.area(c.map(([x, y]) => to(x, y)), k.gold, 0.25);
      k.line(path(still, [...c, c[0]]), k.soft, 1.5, [4, 4]);
      [[0, 1, k.red], [1, 2, k.cyan], [2, 3, k.red], [3, 0, k.cyan]].forEach(([i, j, col]) => k.line([to(...c[i]), to(...c[j])], col, 4));
      k.text("main directions in gold", 230, 462, { align: "center", c: k.soft, size: 17 });
      /* what the small square sees */
      const v = seen(s), mid = 690, px = 0.16;
      [["stretch along the red sides", k.red], ["stretch along the blue sides", k.cyan], ["slide between them", k.ink]].forEach(([name, col], i) => {
        const y = 96 + 112 * i;
        k.text(name, mid, y - 24, { align: "center", size: 19 });
        k.line([[mid - 170, y + 8], [mid + 170, y + 8]], k.soft, 1);
        k.box(Math.min(mid, mid + v[i] * px), y - 6, Math.abs(v[i] * px), 28, col, 1);
        k.line([[mid, y - 12], [mid, y + 28]], k.ink, 2);
        k.text(signed(v[i]) + " millionths", mid, y + 54, { align: "center", bold: true, size: 20 });
      });
    } });
})();
