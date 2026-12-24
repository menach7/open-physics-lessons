/* Parts of a set-up that more than one lesson's figure draws. build.py loads this file, after lab.js, only for a figure.js that
   uses Lab.parts. Everything is in the figure's own 900-wide units. */
(function () {
  "use strict";
  let eyes = null, heap = null;
  /* A flat plate, len long and t thick, its middle at (x, y), turned by deg: 0 lies flat, 90 stands up. */
  const plate = (x, y, len, t, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + u * len / 2 * c - v * t / 2 * s, y + u * len / 2 * s + v * t / 2 * c]); };
  const closed = (p) => [...p, p[0]];
  /* Light and shade, from above and a little from the left. White and black are light and its lack, so they are the same on every
     page. They are areas and bands, never lines: a pale line gets a dark edge from the kit and would read as one more line. */
  const sheen = (k, x, y, w, h) => {      // a soft top light on a flat case
    k.shade(x, y, w, h, "#ffffff", (u) => 0.3 * (1 - 2.2 * u), 14, { down: true }); k.shade(x, y, w, h, "#000000", (u) => 0.16 * (2 * u - 1), 14, { down: true });
  };
  const round = (k, x, y, w, h, down) => {      // a round bar: light along one side, shade along the other
    k.shade(x, y, w, h, "#ffffff", (u) => 0.5 * (1 - Math.abs(u - 0.3) / 0.3), 14, { down }); k.shade(x, y, w, h, "#000000", (u) => 0.32 * (u - 0.45) / 0.55, 14, { down });
  };
  /* The light a glass edge catches: along the inner side of the line `p`, towards the point m, `from` px in and w(u) px wide at
     the share u of its length. It touches the edge it lies on: on its own it would be one more line, or a ray. */
  const catchLight = (k, p, m, from, w, night, day) => {
    const inner = [], outer = [];
    p.forEach((q, i) => {
      const [a, b] = [p[Math.max(0, i - 1)], p[Math.min(p.length - 1, i + 1)]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
      if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
      const e = from + w(i / (p.length - 1)); outer.push([q[0] + nx * from, q[1] + ny * from]); inner.push([q[0] + nx * e, q[1] + ny * e]);
    });
    k.area([...outer, ...inner.reverse()], "#ffffff", parseInt(k.paper.slice(1, 3), 16) < 128 ? night : day);      // a dark stage takes far less white
  };
  const box62 = (k, x, y, fill) => { const p = plate(x, y, 62, 44, 0); k.area(p, fill || k.paper); sheen(k, x - 31, y - 22, 62, 44); k.line(closed(p), k.ink, 2.5); };      // the case of a bench instrument
  Lab.parts = {
    /* A nucleus as a heap of balls, a picture only, drawn the same way all along "Follow the nucleus": protons filled, in that
       path's dark red; neutrons open. Z protons, N neutrons, each ball of radius r, the middle at (x, y). The balls sit on a close
       packing, the nearest to the middle first. Returns the radius of the heap. */
    nucleus(k, x, y, Z, N, r) {
      if (!heap) { heap = []; const c = [0.13, 0.21, 0.07]; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) for (let h = -8; h <= 8; h++) if (!((i + j + h) % 2)) heap.push([i - c[0], j - c[1], h - c[2]]); heap.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); }
      const A = Z + N, red = parseInt(k.paper.slice(1, 3), 16) < 128 ? "#ff8a9c" : "#7f1230", d = 1.75 * r / Math.SQRT2, c = Math.cos(0.5), s = Math.sin(0.5), C = Math.cos(0.35), S = Math.sin(0.35);
      let far = 0;
      heap.slice(0, A).map(([u, v, w], i) => { const a = u * c + w * s, b = w * c - u * s; far = Math.max(far, Math.hypot(u, v, w)); return { x: x + d * a, y: y + d * (v * C - b * S), z: v * S + b * C, p: Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A) }; })
        .sort((a, b) => a.z - b.z).forEach((q) => { k.dot(q.x, q.y, r, q.p ? red : k.paper); k.ring(q.x, q.y, r, q.p ? k.paper : k.ink, Math.max(0.5, r * (q.p ? 0.12 : 0.18))); });
      return d * far + r;
    },
    /* The things on a bench. Each has one look in every lesson: flat colour, at most one lighter side and one darker edge.
       A mirror is a grey plate, a half-mirror thin glass; `face` (1 or -1) is the side its coating is on. */
    mirror(k, x, y, len, deg, face = 1) {
      const p = plate(x, y, len, 11, deg), n = [-Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180)];
      k.area(p, k.soft); k.line(closed(p), k.ink, 1.5); k.line(plate(x + 5 * face * n[0], y + 5 * face * n[1], len, 0, deg).slice(0, 2), k.ink, 4);
    },
    halfMirror(k, x, y, len, deg, face = 1) {
      const p = plate(x, y, len, 10, deg), n = [-Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180)];
      k.area(p, k.glass, 0.25); k.line(closed(p), k.glass, 1.2); k.line(plate(x + 5 * face * n[0], y + 5 * face * n[1], len, 0, deg).slice(0, 2), k.glass, 4);
    },
    glass(k, p) {
      k.area(p, k.glass, 0.18);
      const m = [0, 1].map((i) => p.reduce((s, q) => s + q[i], 0) / p.length);
      const edges = p.map((a, i) => { const b = p[(i + 1) % p.length], mx = (a[0] + b[0]) / 2 - m[0], my = (a[1] + b[1]) / 2 - m[1]; return { a, b, lit: -(mx + my) / (Math.hypot(mx, my) || 1), long: Math.hypot(b[0] - a[0], b[1] - a[1]) }; })
        .filter((e) => e.lit > 0.3 && e.long > 30).sort((e, f) => f.lit - e.lit);      // the edges that face the light
      const along = (e, u0, u1) => Array.from({ length: 19 }, (_, i) => { const u = u0 + (u1 - u0) * i / 18; return [e.a[0] + (e.b[0] - e.a[0]) * u, e.a[1] + (e.b[1] - e.a[1]) * u]; });
      edges.forEach((e) => catchLight(k, along(e, 0.02, 0.98), m, 0.6, () => 2.6, 0.13, 0.65));
      if (edges.length) catchLight(k, along(edges[0], 0.12, 0.55), m, 0.6, (u) => 2.6 + 3.5 * Math.sin(Math.PI * u) ** 2, 0.1, 0.55);      // one glint
      k.line(closed(p), k.glassEdge, 1.5);
    },
    /* A bar magnet: N red, S blue, in every lesson. Middle at (x, y), len long and t thick; deg points from S to N. */
    magnet(k, x, y, len, t, deg = -90, letters = false) {
      const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
      for (const [way, col, name] of [[1, k.red, "N"], [-1, k.cyan, "S"]]) {
        const u = x + way * len / 4 * c, v = y + way * len / 4 * s; k.area(plate(u, v, len / 2, t, deg), col);
        if (letters) k.text(name, u, v + 7, { align: "center", bold: true, size: 18, c: k.paper });
      }
      const up = c - s > 0 ? -1 : 1;      // the long side that faces the light
      k.area(plate(x - up * s * t / 4, y + up * c * t / 4, len, t / 2, deg), "#ffffff", 0.16);
      k.line(closed(plate(x, y, len, t, deg)), k.ink, 1.2);
    },
    /* A lamp; glow from 0 (dark) to 1. */
    lamp(k, x, y, r, glow = 0) {
      const g = Math.max(0, Math.min(1, glow)); if (g) { k.dot(x, y, r * 1.6, k.gold, 0.35 * g); }
      k.dot(x, y - 3, r, k.paper); if (g) k.dot(x, y - 3, r, k.gold, g); k.ring(x, y - 3, r, k.ink, 2.5);
      for (const d of [-1, 1]) k.line([[x + d * r * 0.3, y + r - 6], [x + d * r * 0.3, y - 3]], k.ink, 1.5);
      for (const d of [-1, 0, 1]) k.ring(x + d * r * 0.2, y - 3, r * 0.13, k.ink, 1.5);      // the filament, wound small
      k.box(x - r * 0.45, y + r - 4, r * 0.9, r * 0.55, k.soft); for (const d of [3, 8]) k.line([[x - r * 0.45, y + r - 4 + d], [x + r * 0.45, y + r - 4 + d]], k.ink, 1);
    },
    /* A coil of copper wire seen edge on: n turns, the first with its top at y, w wide, `gap` apart. */
    winding(k, x, y, w, n, gap) {
      for (let i = 0; i < n; i++) { const top = y + gap * i; k.box(x - w / 2, top, w, 14, k.copper); round(k, x - w / 2, top, w, 14, true); k.line([[x - w / 2, top + 14], [x + w / 2, top + 14]], k.copperEdge, 2); }
    },
    /* Half of one turn of copper wire, or of a metal ring, seen a little from above: rx wide, ry deep, w thick. front: the half nearer to us. */
    turn(k, x, y, rx, ry, front, w = 8) {
      const g = k.g, [from, to] = front ? [0, Math.PI] : [Math.PI, 2 * Math.PI], arc = (dy, width, c) => { g.beginPath(); g.ellipse(x, y + dy, rx, ry, 0, from, to); g.strokeStyle = c; g.lineWidth = width; g.stroke(); };
      g.globalAlpha = front ? 1 : 0.5; arc(0, w, k.copper); if (front) arc(-w / 4, w / 4, k.copperLit); g.globalAlpha = 1;      // set back by hand: a figure's list does not undo it
    },
    /* A pipe cut along its length, from y0 to y1: its middle at x, r to the inner side of each wall, walls w thick, of the colour c. */
    pipe(k, x, y0, y1, r, w, c, edge = k.soft) {
      for (const l of [x - r - w, x + r]) { k.box(l, y0, w, y1 - y0, c); round(k, l, y0, w, y1 - y0, false); k.line([[l, y0], [l + w, y0], [l + w, y1], [l, y1], [l, y0]], edge, 1); }
    },
    /* A lens that gathers light, h tall, its middle at (x, y), bulging b to each side. */
    lens(k, x, y, h, b = 17) {
      const arc = (sg) => Array.from({ length: 41 }, (_, i) => { const u = i / 20 - 1; return [x + sg * b * (1 - u * u), y + u * h / 2]; });
      k.area([...arc(1), ...arc(-1).reverse()], k.glass, 0.25);
      const rim = arc(-1).slice(2, 27);      // the side that faces the light; widest above the middle: one glint
      catchLight(k, rim, [x, y], 0.8, (u) => 5 * Math.sin(Math.PI * u) ** 2, 0.2, 0.75);
      k.line(arc(1), k.glass, 2); k.line(arc(-1), k.glass, 2);
    },
    /* A screen seen edge on, from y0 to y1; the light falls on its darker side, `face` -1 left or 1 right. */
    screen(k, x, y0, y1, face = -1) { k.box(x - 4, y0, 8, y1 - y0, k.line_); k.line([[x + 4 * face, y0], [x + 4 * face, y1]], k.ink, 2.5); },
    /* A laser whose light leaves to the right (dir 1) or the left (-1), in the colour c. */
    laser(k, x, y, c = k.gold, dir = 1) { box62(k, x, y); k.box(x + (dir > 0 ? 31 : -38), y - 6, 7, 12, k.ink); k.dot(x, y, 9, c); },
    /* A detector of light; `from` is the side the light comes from, in degrees: 180 from the left, 90 from below. */
    detector(k, x, y, from = 180, lit = false) {
      box62(k, x, y, lit ? k.gold : ""); const a = from * Math.PI / 180, cx = x - 2 * Math.cos(a), cy = y - 2 * Math.sin(a);
      k.area(Array.from({ length: 17 }, (_, i) => { const u = a - Math.PI / 2 + Math.PI * i / 16; return [cx + 14 * Math.cos(u), cy + 14 * Math.sin(u)]; }), k.ink, 1);
    },
    /* Copper, cut along a face of its cube: face-centred cubic, a = 3.615 Å, surface (100), cut (001). In ångström: row, between
       atoms in a column; layer, between columns; shift, how far every second column is moved; r, an atom's radius. free: free
       electrons for each atom. */
    copper: { row: 3.615, layer: 1.808, shift: 1.808, r: 1.28, free: 1, get c() { return Lab.now().copper; } },
    /* One atom: a ball of radius r, in the colour c. */
    atom(k, x, y, r, c) {
      const ball = Array.from({ length: 21 }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / 20), y + r * Math.sin(2 * Math.PI * i / 20)]);
      k.area(ball, c, 1); k.g.globalAlpha = 0.5; k.line(ball, k.ink, 1.2); k.g.globalAlpha = 1;
    },
    /* The atoms of a crystal m (as copper above), from x = left to right and h above and below cy, U units for one ångström.
       Draws them, on a pale ground of their own colour, and gives back their middles. */
    atoms(k, m, left, right, cy, h, U) {
      const r = m.r * U, at = [];
      k.box(left, cy - h, right - left, 2 * h, m.c, 0.28);
      for (let j = 0, x = left + r; x < right + r; x += m.layer * U, j++) for (let i = -Math.ceil(h / (m.row * U)) - 1; i * m.row * U < h + r; i++) at.push([x, cy + (i * m.row + (j % 2) * m.shift) * U]);
      for (const [x, y] of at) this.atom(k, x, y, r * 0.92, m.c);
      return at;
    },
    /* A free electron. */
    electron(k, x, y) { k.dot(x, y, 5, k.paper); k.dot(x, y, 3.5, k.ink); },
    /* A battery whose voltage can be set: a box centred on x, y with the voltage written in it. 94 wide, 40 high. */
    battery(k, x, y, label) {
      const box = [[x - 47, y - 20], [x + 47, y - 20], [x + 47, y + 20], [x - 47, y + 20]];
      k.area(box, k.paper); sheen(k, x - 47, y - 20, 94, 40); k.line([...box, box[0]], k.ink, 2.5); k.text(label, x, y + 7, { align: "center", bold: true, size: 19 });
    },
    /* A meter with a needle, centred on x, y, of radius R. q: from 0 (left) to 1 (right). */
    meter(k, x, y, R, q) {
      k.dot(x, y, R, k.paper); k.ring(x, y, R, k.ink, 2.5);
      const base = y + R * 0.45, turn = (v) => [Math.cos(Math.PI * (1.25 + 0.5 * v)), Math.sin(Math.PI * (1.25 + 0.5 * v))];
      for (let i = 0; i <= 4; i++) { const [a, b] = turn(i / 4); k.line([[x + R * 1.02 * a, base + R * 1.02 * b], [x + R * 1.17 * a, base + R * 1.17 * b]], k.soft, 2); }
      const [a, b] = turn(Math.max(0, Math.min(1, q))); k.line([[x, base], [x + R * 1.05 * a, base + R * 1.05 * b]], k.red, 3); k.dot(x, base, 3.5, k.ink);
    },
    /* The set-up of the ring lessons, drawn as in Getting light into a ring: a laser whose colour can be tuned, a thin fibre,
       a glass ring beside it and a detector at the far end. (x, y): the middle of the ring, of radius R; the whole set-up reaches
       from x0 to x1. held: light in the ring, 0 to 1. into: light arriving, 0 to 1. left: the share of it that goes on past the
       ring. warm: how warm the ring is, 0 to 1. wt: moves the waves. Gives back the middle of the fibre. */
    ringSetup(k, { x, y, R, x0, x1, held, into = 1, left, warm = 0, wt = 0, more = [], name = "glass ring", wave = true }) {      // more: colours that join the pump after the ring
      const top = y + R + 6, mid = top + 12, a = x0 + 62, b = x1 - 62;
      const ball = Array.from({ length: 49 }, (_, i) => [x + R * Math.cos(2 * Math.PI * i / 48), y + R * Math.sin(2 * Math.PI * i / 48)]);
      k.area(ball, k.cyan, 0.12); k.area(ball, k.red, 0.7 * warm); k.area(ball, k.gold, 0.16 * held); k.ring(x, y, R, k.line_, 2);
      const amp = 9 * Math.sqrt(held);
      if (wave) k.line(Array.from({ length: 361 }, (_, i) => { const u = i * Math.PI / 180, r = R - 15 + amp * Math.cos(16 * u + wt); return [x + r * Math.cos(u), y + r * Math.sin(u)]; }), k.gold, 2.5);
      k.box(a, top, b - a, 24, k.cyan, 0.16); k.line([[a, top], [b, top]], k.line_, 1.5); k.line([[a, top + 24], [b, top + 24]], k.line_, 1.5);
      const run = (from, to, size, c, len = 7, w = 3) => k.line(Array.from({ length: 201 }, (_, i) => { const u = from + (to - from) * i / 200; return [u, mid - 9 * size * Math.cos((u - x) / len - wt)]; }), c, w);
      run(a, x, Math.sqrt(into), k.gold); run(x, b, Math.sqrt(into * left), k.gold);
      more.forEach((c, i) => run(x, b, 0.8, c, 3.2 + 1.4 * i, 1.8));
      for (const [l, name] of [[x0, "laser"], [b, "detector"]]) {
        const box = [[l, mid - 22], [l + 62, mid - 22], [l + 62, mid + 22], [l, mid + 22]];
        k.area(box, k.paper); sheen(k, l, mid - 22, 62, 44); k.line([...box, box[0]], k.ink, 2.5); k.text(name, l + 31, mid + 46, { align: "center", c: k.soft, size: 18 });
      }
      k.dot(x0 + 31, mid, 9, k.gold);
      k.area(Array.from({ length: 17 }, (_, i) => { const u = Math.PI * (0.5 + i / 16); return [b + 30 + 15 * Math.cos(u), mid + 15 * Math.sin(u)]; }), k.ink, 1); k.line([[b + 30, mid], [b + 48, mid]], k.ink, 2.5);      // a light sensor, facing the fibre
      k.text("fibre", x, mid + 34, { align: "center", c: k.soft, size: 18 }); k.text(name, x, y - R - 14, { align: "center", c: k.soft, size: 18 });
      return mid;
    },
    /* A ball for a spin, of radius R round (cx, cy). see(v) gives the place on the stage of the point v of the unit ball, and its
       depth (0 or more: the near half). A soft shade, and the equator, solid in front and dashed behind. */
    ball(k, cx, cy, R, see) {
      const g = k.g, night = parseInt(k.paper.slice(1, 3), 16) < 128, shade = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, 0, cx, cy, R);
      shade.addColorStop(0, `rgba(255,255,255,${night ? 0.13 : 0.9})`); shade.addColorStop(0.55, "rgba(255,255,255,0)"); shade.addColorStop(1, `rgba(0,0,0,${night ? 0.25 : 0.1})`);
      g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = shade; g.fill(); k.ring(cx, cy, R, k.soft, 1.5);
      const all = Array.from({ length: 96 }, (_, i) => see([Math.cos(2 * Math.PI * i / 96), Math.sin(2 * Math.PI * i / 96), 0])), at = Math.max(0, all.findIndex((q, i) => q[2] >= 0 && all[(i + 95) % 96][2] < 0));
      const ring = [...all.slice(at), ...all.slice(0, at)], back = ring.findIndex((q) => q[2] < 0);
      k.g.globalAlpha = 0.75; k.line(back < 0 ? [...ring, ring[0]] : ring.slice(0, back + 1), k.soft, 2);
      if (back >= 0) { k.g.globalAlpha = 0.5; k.line([...ring.slice(back), ring[0]], k.soft, 1.5, [6, 8]); }
      k.g.globalAlpha = 1;
    },
    /* The trail of a moving tip: the places it has been, oldest first; the longer ago, the fainter and thinner. */
    trail(k, pts, c, w = 3) {
      const n = pts.length - 1;
      for (let j = 0; j < 5; j++) { const a = Math.floor(n * j / 5), b = Math.floor(n * (j + 1) / 5); if (b > a) { k.g.globalAlpha = 0.2 + 0.2 * j; k.line(pts.slice(a, b + 1), c, w * (0.6 + 0.1 * j)); } }
      k.g.globalAlpha = 1;
    },
    /* The colour of a black body at T kelvin, as bright as the screen allows. From fits of the eye's response (Wyman, Sloan
       and Shirley 2013). */
    blackbody(T) {
      const lob = (l, m, a, b) => Math.exp(-0.5 * ((l - m) * (l < m ? a : b)) ** 2);
      eyes = eyes || Array.from({ length: 81 }, (_, i) => { const l = 380 + 5 * i; return [l, 0.362 * lob(l, 442, 0.0624, 0.0374) + 1.056 * lob(l, 599.8, 0.0264, 0.0323) - 0.065 * lob(l, 501.1, 0.049, 0.0382), 0.821 * lob(l, 568.8, 0.0213, 0.0247) + 0.286 * lob(l, 530.9, 0.0613, 0.0322), 1.217 * lob(l, 437, 0.0845, 0.0278) + 0.681 * lob(l, 459, 0.0385, 0.0725)]; });
      const s = eyes.reduce((q, [l, x, y, z]) => { const r = (1000 / l) ** 5 / Math.expm1(1.438777e7 / (l * T)); return [q[0] + r * x, q[1] + r * y, q[2] + r * z]; }, [0, 0, 0]), [X, Y, Z] = s, m = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v)), top = Math.max(...m); return "rgb(" + m.map((v) => { v /= top; return Math.round(255 * (v < 0.0031 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)); }).join(",") + ")";
    },
    /* A hydrogen lamp, drawn: a glass tube from x to x + w at height y, a metal end at each side, wired to a high voltage
       under it. Its glow is the pink-purple of hydrogen in a spark. */
    hydrogenLamp(k, x, y, w, { h = 40, drop = 70 } = {}) {
      const r = h / 2, side = (cx, from) => Array.from({ length: 13 }, (_, i) => { const u = from + Math.PI * i / 12; return [cx + r * Math.cos(u), y + r * Math.sin(u)]; }), tube = [...side(x + w - r, -Math.PI / 2), ...side(x + r, Math.PI / 2)];
      k.area(tube, "#d86bc8", 0.55); k.line([...tube, tube[0]], k.ink, 2);
      for (const [l, out] of [[x + 6, x - 10], [x + w - 16, x + w + 10]]) { k.box(l, y - r * 0.6, 10, r * 1.2, k.soft); k.line([[l + 5, y], [out, y], [out, y + drop], [x + w / 2 + (out < x + w / 2 ? -66 : 66), y + drop]], k.ink, 2); }
      const hv = [[x + w / 2 - 66, y + drop - 18], [x + w / 2 + 66, y + drop - 18], [x + w / 2 + 66, y + drop + 18], [x + w / 2 - 66, y + drop + 18]];
      k.area(hv, k.paper); k.line([...hv, hv[0]], k.ink, 2.5); k.text("high voltage", x + w / 2, y + drop + 6, { align: "center", size: 18 });
    },
    /* A chain molecule from x0 to x1: n bonds, every other one double, under a pale band where its outer electrons run. */
    chain(k, x0, x1, y, n) {
      const at = Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? -7 : 7)]);
      k.box(x0 - 7, y - 17, x1 - x0 + 14, 34, k.violet, 0.16);
      for (let i = 0; i < n; i++) {
        const [a, b] = [at[i], at[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 5, ny = dx / L * 5;
        k.line([a, b], k.ink, 2); if (i % 2 === 0) k.line([[a[0] + nx + dx * 0.14, a[1] + ny + dy * 0.14], [b[0] + nx - dx * 0.14, b[1] + ny - dy * 0.14]], k.ink, 2);
      }
      for (const [x, v] of at) k.dot(x, v, 5, k.ink);
    },
    /* A cable with a core inside a round shield, seen cut along its length from (x0, y) to (x1, y); r: half its width.
       fill: the colour of what lies between core and shield, or nothing for air. */
    coax(k, x0, x1, y, r, fill) {
      if (fill) k.box(x0, y - r, x1 - x0, 2 * r, fill);
      for (const v of [y - r, y + r]) k.line([[x0, v], [x1, v]], k.soft, 3.5);
      k.line([[x0, y], [x1, y]], k.gold, 3);
    },
    /* Where an enlarged view comes from: a frame from (l, t) to (r, b), and a line from its right corners to the points a and z. */
    frame(k, [l, t, r, b], a, z) {
      k.line([[r, t], a], k.soft, 1.5); k.line([[r, b], z], k.soft, 1.5);
      k.line([[l, t], [r, t], [r, b], [l, b], [l, t]], k.ink, 2);
    },
    /* The colour the eye sees when white light goes through something that lets the share f(nm) of each wavelength through.
       Added up over the visible colours, so that f = 1 gives white and f = 0 gives black. */
    mix(f) {
      const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), sum = [0, 0, 0], white = [0, 0, 0];
      for (let l = 400; l <= 700; l += 5) Lab.colour(l).match(/\d+/g).forEach((v, i) => { const c = lin(v / 255); sum[i] += f(l) * c; white[i] += c; });
      return `rgb(${sum.map((v, i) => { const x = v / white[i]; return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)); })})`;
    },
  };
})();
