(function () {
  "use strict";
  let GOLD, CYAN, RED;      // the kit's colours, taken at the start of each picture: they differ between a light and a dark page
  const PI = Math.PI, RAD = PI / 180;
  const STUFF = [{ name: "water", n: 1.333 }, { name: "window glass", n: 1.5 }, { name: "diamond", n: 2.42 }];
  /* light in air meeting a surface of index n at i degrees from straight on. s: the field swings out of the page; p: in it.
     r and t are the heights of the returning and the passing field, for a height of 1 going in. */
  function meet(n, i) {
    const ci = Math.cos(i * RAD), st = Math.sin(i * RAD) / n, ct = Math.sqrt(1 - st * st);
    const rs = (ci - n * ct) / (ci + n * ct), rp = (n * ci - ct) / (n * ci + ct);
    return { ci, si: Math.sin(i * RAD), ct, st, rs, rp, ts: 1 + rs, tp: 2 * ci / (n * ci + ct), Rs: rs * rs, Rp: rp * rp };
  }
  const pct = (v) => (v < 0.0001 ? "0" : v < 0.001 ? "under 0.1" : v < 0.1 ? (100 * v).toFixed(1) : Math.round(100 * v)) + "%";

  Lab("fig1", { h: 470, foot: true, label: "A lamp, a surface and an eye seen from the side; and at the surface the fields going in, coming back and going through, with the electrons that swing below",
    say: (s) => { const q = meet(STUFF[+s.m].n, +s.a), R = +s.w ? q.Rs : q.Rp; return STUFF[+s.m].name + " at " + s.a + " degrees from straight on: " + pct(R) + " of the light comes back."; },
    find: [["Send no light back at all.", (s) => !+s.w && meet(STUFF[+s.m].n, +s.a).Rp < 0.0001],
      ["Send more than half of the light back.", (s) => { const q = meet(STUFF[+s.m].n, +s.a); return (+s.w ? q.Rs : q.Rp) > 0.5; }]],
    controls: [{ name: "m", label: "Surface", options: STUFF.map((q) => q.name), value: 1 },
      { name: "w", label: "Field swings", options: ["in the page", "out of the page"], value: 0 },
      { name: "a", label: "Angle", min: 0, max: 89, step: 1, value: 30, show: (v) => v + "° from straight on" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const q = meet(STUFF[+s.m].n, +s.a), out = +s.w === 1, R = out ? q.Rs : q.Rp;
      /* ---- the set-up ---- */
      const ox = 190, oy = 250, L = 165;
      k.box(30, oy, 320, 150, CYAN, 0.1 + 0.05 * +s.m); k.line([[30, oy], [350, oy]], k.ink, 2);
      k.line([[ox, oy - 200], [ox, oy + 130]], k.soft, 1.5, [5, 5]);
      const lamp = [ox - L * q.si, oy - L * q.ci], eye = [ox + L * q.si, oy - L * q.ci];
      k.line([lamp, [ox, oy]], GOLD, 5); if (R > 0.0005) k.line([[ox, oy], eye], GOLD, 1 + 5 * Math.sqrt(R));
      k.line([[ox, oy], [ox + 130 * q.st, oy + 130 * q.ct]], GOLD, 1 + 5 * Math.sqrt(1 - R));
      k.dot(...lamp, 13, GOLD); k.ring(...lamp, 17, k.ink, 2);
      k.ring(...eye, 14, k.ink, 2.5); k.dot(...eye, 5, k.ink);
      if (+s.a < 10) k.text("lamp and eye", ox + 30, lamp[1] + 6, { size: 16 }); else { k.text("lamp", Math.max(60, lamp[0]), lamp[1] - 26, { align: "center", size: 16 }); k.text("eye", Math.min(330, eye[0]), eye[1] - 24, { align: "center", size: 16 }); }
      k.text("air", 34, 64, { c: k.soft, size: 16 }); k.text(STUFF[+s.m].name, 40, oy + 140, { c: k.soft, size: 16 });
      Lab.parts.frame(k, [ox - 18, oy - 18, ox + 18, oy + 18], [420, 20], [420, 456]);
      /* ---- at the surface ---- */
      k.box(420, 20, 465, 436, k.paper); k.line([[420, 20], [885, 20], [885, 456], [420, 456], [420, 20]], k.ink, 2);
      k.text("at the surface", 652, 44, { align: "center", bold: true, size: 17 });
      const X = 652, Y = 214;
      k.box(421, Y, 463, 130, CYAN, 0.1 + 0.05 * +s.m); k.line([[421, Y], [884, Y]], k.ink, 2);
      const rays = [{ d: [q.si, q.ci], from: -1, amp: 1, e: [q.ci, -q.si], c: GOLD, name: "going in" },
        { d: [q.si, -q.ci], from: 1, amp: out ? q.rs : q.rp, e: [-q.ci, -q.si], c: RED, name: "coming back" },
        { d: [q.st, q.ct], from: 1, amp: out ? q.ts : q.tp, e: [q.ct, -q.st], c: k.ink, name: "going through" }];
      rays.forEach((r, j) => { const len = j === 2 ? 120 : 140, a = [X + r.from * r.d[0] * len, Y + r.from * r.d[1] * len], mid = [X + r.from * r.d[0] * len * 0.58, Y + r.from * r.d[1] * len * 0.58];
        const shown = Math.abs(r.amp) > 0.02;
        if (r.from < 0) k.arrow(...a, X, Y, r.c, 2); else if (shown) k.arrow(X, Y, ...a, r.c, 2); else k.line([[X, Y], a], k.soft, 1.5, [4, 6]);
        if (out) { const rad = 4 + 11 * Math.abs(r.amp); if (shown) { k.ring(...mid, rad, r.c, 2.5); if (r.amp > 0) k.dot(...mid, 3.5, r.c); else for (const g of [-1, 1]) k.line([[mid[0] - 0.6 * rad, mid[1] - 0.6 * g * rad], [mid[0] + 0.6 * rad, mid[1] + 0.6 * g * rad]], r.c, 2); } }
        else if (shown) k.arrow(mid[0], mid[1], mid[0] + 52 * r.amp * r.e[0], mid[1] + 52 * r.amp * r.e[1], r.c, 4);
      });
      /* electrons just below the surface swing along the passing field */
      for (const [x, y] of [[560, 300], [610, 322], [760, 312], [815, 288]]) {
        if (out) { k.ring(x, y, 8, CYAN, 2); k.dot(x, y, 3, CYAN); }
        else { const [ex, ey] = rays[2].e; k.line([[x - 16 * ex, y - 16 * ey], [x + 16 * ex, y + 16 * ey]], CYAN, 2.5); k.dot(x, y, 5, CYAN); } }
      k.text("blue: electrons swinging", 434, Y + 26, { c: k.soft, size: 15 });
      k.text("gold: going in · red: coming back", 652, 68, { align: "center", c: k.soft, size: 15 });
      /* what joins at the surface: the parts of the field that lie along it */
      const inn = out ? 1 : q.ci, back = out ? q.rs : -q.rp * q.ci, on = out ? q.ts : q.tp * q.ct;
      k.text("the field along the surface must join:", 652, 374, { align: "center", bold: true, size: 16 });
      k.text("above: " + inn.toFixed(2) + (back < 0 ? " − " : " + ") + Math.abs(back).toFixed(2) + " = " + (inn + back).toFixed(2), 652, 406, { align: "center", size: 18 });
      k.text("below: " + on.toFixed(2), 652, 436, { align: "center", size: 18 });
      k.foot(pct(R) + " comes back", pct(1 - R) + " goes through");
    } });

  /* ---- fig2: both swings against the angle ---- */
  const avg = (n, i) => { const q = meet(n, i); return (q.Rs + q.Rp) / 2; };
  Lab("fig2", { h: 390, foot: true, label: "The share of light that comes back against the angle, for each way of swinging and for their average",
    say: (s) => { const n = STUFF[+s.m].n, q = meet(n, +s.a); return STUFF[+s.m].name + " at " + s.a + " degrees: " + pct(q.Rs) + " swinging level with the surface, " + pct(q.Rp) + " the other way, " + pct((q.Rs + q.Rp) / 2) + " on average."; },
    find: [["Find where window glass sends back ten times as much, on average, as straight on.", (s) => +s.m === 1 && Math.abs(+s.a - 80.5) < 0.3]],
    controls: [{ name: "m", label: "Surface", options: STUFF.map((q) => q.name), value: 1 },
      { name: "a", label: "Angle", min: 0, max: 90, step: 0.5, value: 45, show: (v) => v + "°" }],
    draw(k, s) {
      ({ gold: GOLD, cyan: CYAN, red: RED } = k);
      const n = STUFF[+s.m].n, a = +s.a, q = meet(n, a);
      const p = k.plot({ x: 80, y: 56, w: 780, h: 270, xr: [0, 90], yr: [0, 1], xt: [0, 30, 60, 90], yt: [0, 0.25, 0.5, 0.75, 1], xl: "angle from straight on (degrees)", yl: "share that comes back" });
      p.curve((v) => meet(n, v).Rs, CYAN, 3); p.curve((v) => meet(n, v).Rp, GOLD, 3); p.curve((v) => avg(n, v), k.ink, 2, [7, 6]);
      k.line([[p.X(a), p.Y(0)], [p.X(a), p.Y(1)]], k.soft, 1.5);
      for (const [v, c] of [[q.Rs, CYAN], [q.Rp, GOLD], [(q.Rs + q.Rp) / 2, k.ink]]) k.dot(p.X(a), p.Y(v), 6, c);
      k.line([[110, 74], [140, 74]], CYAN, 3); k.text("swing level with the surface", 148, 80, { size: 16 });
      k.line([[110, 100], [140, 100]], GOLD, 3); k.text("swing in the page", 148, 106, { size: 16 });
      k.line([[110, 126], [140, 126]], k.ink, 2, [7, 6]); k.text("average", 148, 132, { size: 16 });
      k.foot("average " + pct((q.Rs + q.Rp) / 2), ["level: " + pct(q.Rs), CYAN], ["in the page: " + pct(q.Rp), GOLD]);
    } });
})();
