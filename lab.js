/* The drawing kit behind the lesson figures.
   Lab(id, { h, controls, animate, init(s), step(s, dt), change(s, name), paint(s), draw(k, s, t) })
   say(s): one or two sentences that describe the picture as it is now, read out by screen readers after each change.
   find: [[task, (s) => reached]]: small tasks under the figure that tick themselves off.
   init(s): gives the figure a button that starts it from the beginning, "Start again" unless again: "..." names it.
   warm: seconds to run before the first picture. turn: true lets the reader turn a 3D picture by dragging or with the arrow keys (s.yaw, s.pitch).
   Every figure is 900 units wide. s holds the control values.
   split: x, where nothing crosses the line x (a box along the foot may): on a phone the kit paints the picture twice, what is left
   of x above and the rest below, each filling the width, instead of letting it slide sideways. Look at it at 390 px.
   The stage follows the page: light on a light page, dark on a dark page, white on paper. So take colours from k (k.ink, k.soft,
   k.paper, k.violet, ...), never fixed ones. A thing made of copper, aluminium, steel, glass, plastic or water takes that
   colour (k.copper) and its edge (k.copperEdge); a fixed colour is only for real light and for a stuff that has its own. Strips of real colour are areas (k.area), not lines:
   the kit gives a pale line a dark edge on a light page. For a picture painted pixel by pixel, Lab.tone(d, j, a, b) writes one pixel at d[j]:
   the stage colour tinted by a (violet) and b (cyan), each 0 to 1. A picture of real light on a screen in a dark room may stay
   dark, as a small window in the stage, never as the whole stage.
   paint(s): remakes pictures kept outside draw() (a canvas of the figure's own) when the colours change. It must not reset
   anything the reader set or counted.

   draw() does not paint. It fills a list of shapes (k.line, k.dot, k.text, ...). The kit paints the list. That is why every
   figure can draw itself in when it first appears, and can flow from the old picture to the new one when a control changes. */
(function () {
  "use strict";
  let tones = null, toned = null;      // the page's three colours as numbers, read once: this runs for every pixel of a painted picture
  function Lab_tone(d, j, a, b) { if (toned !== colours) { toned = colours; tones = [colours.paper, colours.violet, colours.cyan].map(rgb); } const [P, V, C] = tones, u = Math.min(1, a), v = Math.min(1, b); for (let i = 0; i < 3; i++) d[j + i] = (P[i] * (1 - u) + V[i] * u) * (1 - v) + C[i] * v; d[j + 3] = 255; }
  const W = 900, FONT = '"Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", Arial, sans-serif', MATH = '"STIX Two Text", "Latin Modern Roman", "Cambria Math", Cambria, Georgia, serif', labs = window.Labs = [];
  const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const ask = document.createElement("canvas").getContext("2d");      // only to measure words
  const STAGE = { paper: "#161a33", ink: "#f4f5ff", soft: "#bcc2de", line: "#3d4570", wash: "#242a4e", red: "#ff6177", cyan: "#39c5e3", violet: "#a093ff", gold: "#ffd166", green: "#5fd99a",
    orange: "#f08a30", copper: "#c4763a", copperEdge: "#8a4f22", copperLit: "#ecaa72", aluminium: "#9aa3b5", aluminiumEdge: "#dce1ee", steel: "#8a8f9e", steelEdge: "#c3c7d6",
    glass: "#39c5e3", glassEdge: "#bcc2de", plastic: "#e3b44c", plasticEdge: "#ffe0a0", water: "#3f93bd", waterEdge: "#9bd6f2" };
  const PRINT = { paper: "#ffffff", ink: "#14162b", soft: "#565b73", line: "#d5d9e6", wash: "#f2f4fa", red: "#c4122f", cyan: "#007a9e", violet: "#4b3cc9", gold: "#8a6100", green: "#1d7a46",
    orange: "#a94f00", copper: "#c4763a", copperEdge: "#8a4f22", copperLit: "#ecaa72", aluminium: "#9aa3b5", aluminiumEdge: "#5d6579", steel: "#8a8f9e", steelEdge: "#4d5263",
    glass: "#007a9e", glassEdge: "#565b73", plastic: "#e3b44c", plasticEdge: "#8a6100", water: "#4aa3c9", waterEdge: "#1f6a8a" };
  const still = matchMedia("(prefers-reduced-motion: reduce)"), phone = matchMedia("(max-width: 640px)"), clamp = (v) => Math.max(0, Math.min(1, v)), flow = (p) => p * p * p * (p * (6 * p - 15) + 10), out = (p) => 1 - (1 - p) ** 3;
  const LIGHT = { ...PRINT, paper: "#f4f6fc", wash: "#e6eaf6", line: "#ccd3e6" }, page = () => (document.documentElement.dataset.theme === "dark" ? STAGE : LIGHT);
  let colours = page();
  /* A pixel for painted pictures: the page's own stage colour, tinted by a (violet) and b (cyan), each 0 to 1. */
  const tone = Lab_tone;

  /* A list of shapes, filled by draw(). k.see(colour, a) is that colour, see-through: a from 0 to 1. k.g is a stand-in for the canvas: whatever a figure does with it is written down in order too. */
  function kit(H, px = 1) {
    const list = [], k = { W, H, px, list, ...colours, line_: colours.line, see: (c, a) => `rgba(${rgb(c)},${a})` }; let ga = 1; const ask = document.createElement("canvas").getContext("2d");
    k.g = new Proxy({}, { get: (_, n) => (n === "globalAlpha" ? ga : typeof ask[n] !== "function" ? ask[n] : /^(measure|create|is|get)/.test(n) ? ask[n].bind(ask) : (...v) => { list.push({ t: n, v }); }),
      set: (_, n, v) => { if (n === "globalAlpha") ga = v; else if (typeof v === "string" || typeof v === "number") ask[n] = v; list.push({ t: "set", n, v }); return true; } });
    k.line = (p, c = k.ink, w = 2, dash = []) => { list.push({ t: "line", p, c, w, dash, a: ga }); };
    k.area = (p, c, a = 1) => { list.push({ t: "area", p, c, a }); };
    k.box = (x, y, w, h, c, a = 1) => { list.push({ t: "box", p: [[x, y], [w, h]], c, a }); };
    /* A band of colour whose strength changes along it (down: from top to bottom, else from left to right), in n steps. of(u),
       u from 0 to 1 along the band, is the strength there, 0 to 1. The colour is see-through, or mixed with the solid colour
       `on`. It is painted as one picture one pixel thick, stretched to size: bars side by side or overlapping leave false lines,
       and in these figures a line means something. */
    k.shade = (x, y, w, h, c, of, n, { down = false, on = "" } = {}) => { list.push({ t: "shade", p: [[x, y], [w, h]], c, a: 1, f: Array.from({ length: n }, (_, i) => Math.max(0, Math.min(1, of((i + 0.5) / n)))), down, on }); };
    k.dot = (x, y, r = 6, c = k.red, a = 1) => { list.push({ t: "dot", p: [[x, y]], w: r, c, a }); };
    k.ring = (x, y, r, c = k.ink, w = 2, dash = []) => { list.push({ t: "ring", p: [[x, y], [r, 0]], c, w, dash, a: ga }); };
    k.arrow = (x0, y0, x1, y1, c = k.ink, w = 3) => { list.push({ t: "arrow", p: [[x0, y0], [x1, y1]], c, w, a: ga }); };
    k.text = (s, x, y, { c = k.ink, size = 20, align = "left", bold = false, math = false } = {}) => { list.push({ t: "text", s: String(s).replace(/(^|[^\d\w])-(?=\d)/g, "$1−"), p: [[x, y]], w: Math.max(size, Math.min(size * 1.25, 14.5 / px), 13 / px), c, align, font: `${math ? "italic " : bold ? "600 " : ""}`, face: math ? MATH : FONT, a: 1 }); };
    /* The result bar under the picture (foot: true makes room for it): the first entry bold, three at most. An entry is words, or
       [words, colour]. The entries shrink together if they would touch. */
    k.foot = (...entries) => {
      k.box(0, H, W, 48, k.wash); const from = list.length, y = H + 31;
      entries.filter(Boolean).forEach((e, i) => { const [s, c = k.ink] = [].concat(e); k.text(s, 24, y, { c, bold: !i }); });
      const own = list.slice(from), wide = own.map((q) => { ask.font = q.font + q.w + "px " + q.face; return ask.measureText(q.s).width; });
      const f = Math.min(1, (W - 48 - 28 * (own.length - 1)) / wide.reduce((a, b) => a + b, 0)), n = own.length;
      own.forEach((q, i) => { q.w *= f; wide[i] *= f; });
      if (n > 1) { own[n - 1].p = [[W - 24, y]]; own[n - 1].align = "right"; }
      if (n > 2) { own[1].p = [[(24 + wide[0] + W - 24 - wide[2]) / 2, y]]; own[1].align = "center"; }
    };
    /* Axes in the box x, y, w, h (y is the top). Returns the two maps and a curve drawer. */
    k.plot = ({ x, y, w, h, xr, yr, xl = "", yl = "", xt = [], yt = [] }) => {
      const X = (v) => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = (v) => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h, from = list.length;
      for (const v of xt) if (X(v) > x + 2) k.line([[X(v), y], [X(v), y + h]], k.line_, 1); for (const v of yt) if (Y(v) < y + h - 2) k.line([[x, Y(v)], [x + w, Y(v)]], k.line_, 1);
      k.line([[x, y], [x, y + h], [x + w, y + h]], k.soft, 2);
      for (const v of xt) k.text(v, X(v), y + h + 24, { c: k.soft, size: 17, align: "center" }); for (const v of yt) k.text(v, x - 10, Y(v) + 6, { c: k.soft, size: 17, align: "right" });
      k.text(xl, x + w, y + h + (xt.length ? 48 : 26), { c: k.soft, size: 18, align: "right" }); k.text(yl, x, y - 12, { c: k.soft, size: 18 });
      for (let i = from; i < list.length; i++) list[i].atOnce = true;      // the grid, the axes and their words are read before the curve: they do not draw themselves in
      return { X, Y, curve(f, c = k.violet, lw = 3.5, dash = [], n = 300) {
        k.g.save(); k.g.beginPath(); k.g.rect(x, y - 3, w, h + 6); k.g.clip();
        k.line(Array.from({ length: n + 1 }, (_, i) => { const v = xr[0] + (xr[1] - xr[0]) * i / n; return [X(v), Y(f(v))]; }), c, lw, dash); k.g.restore();
      } };
    };
    /* A camera for 3D: at(x, y, z) gives the place on the stage and the depth (larger is nearer). z is up. */
    k.camera = (cx, cy, scale, yaw, pitch, far = 9) => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch); return (x, y, z) => { const u = a * x + b * y, v = -b * x + a * y, e = c * z + d * v, n = d * z - c * v, m = scale * far / (far - n); return [cx + u * m, cy - e * m, n]; }; };
    return k;
  }

  /* Halfway pictures: every point, size and colour of the old list moves to its place in the new one. */
  const rgb = (c) => { if (c[0] === "#") { const h = c.length < 6 ? c.replace(/[^#]/g, "$&$&") : c; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); } const m = c.match(/[\d.]+/g); return m && m.length > 2 ? m.slice(0, 3).map(Number) : null; };
  function blend(A, B, u) {
    const mix = (a, b) => a + (b - a) * u, tint = (a, b) => { if (a === b || !a || !b || typeof a !== "string" || typeof b !== "string") return b; const p = rgb(a), q = rgb(b); return p && q ? `rgb(${p.map((v, i) => Math.round(mix(v, q[i])))})` : b; };
    return B.map((b, i) => { const a = A[i];
      if (!b.p) return b.v && b.v.every && b.v.length === a.v.length ? { ...b, was: a.keep, v: b.v.map((v, j) => (typeof v === "number" && typeof a.v[j] === "number" ? mix(a.v[j], v) : v)) } : b;
      const n = b.p.length, m = a.p.length; if (!n || !m) return b;
      return { ...b, c: tint(a.c, b.c), w: mix(a.w || 0, b.w || 0), a: mix(a.a, b.a), ...(b.f && a.f && { f: b.f.map((v, j) => mix(a.f[Math.min(j, a.f.length - 1)], v)) }), p: b.p.map((q, j) => { const r = n === m ? a.p[j] : a.p[Math.round(j * (m - 1) / Math.max(1, n - 1))]; return [mix(r[0], q[0]), mix(r[1], q[1])]; }) }; });
  }
  /* How light a colour looks, 0 to 1: a ray or dot of real light can be almost the colour of the stage, and then gets an edge. */
  const seenAs = new Map(), light = (c) => { if (!seenAs.has(c)) { const v = rgb(c); seenAs.set(c, v ? v.reduce((sum, u, i) => sum + [0.2126, 0.7152, 0.0722][i] * (u <= 10 ? u / 3294.6 : ((u / 255 + 0.055) / 1.055) ** 2.4), 0) : null); } return seenAs.get(c); };
  const alike = (A, B) => A.length === B.length && B.every((b, i) => b.t === A[i].t);

  const bands = new WeakMap();                  // the picture of a band, made once for each place in a list
  function band(q) {
    if (!bands.has(q)) { const c = document.createElement("canvas"), n = q.f.length, full = rgb(q.c); c.width = q.down ? 1 : n; c.height = q.down ? n : 1;
      const g = c.getContext("2d"), img = g.createImageData(c.width, c.height), base = q.on && rgb(q.on);
      q.f.forEach((v, i) => img.data.set(base ? [...base.map((b, j) => Math.round(b + (full[j] - b) * v)), 255] : [full[0], full[1], full[2], Math.round(255 * v)], 4 * i)); g.putImageData(img, 0, 0); bands.set(q, c); }
    return bands.get(q);
  }
  /* Paint a list. shown: 0 to 1 while a figure draws itself in, line by line. */
  function paint(g, list, shown, old, lo = 0, hi = W) {      // lo, hi: the part that is shown, where a phone shows the picture in two
    const home = g.getTransform().e, whole = lo === 0 && hi === W;
    const N = list.length; let near = 1; const quiet = new Set([colours.ink, colours.soft, colours.line, colours.paper, colours.wash]), glow = colours === STAGE;
    const trace = (p, part = 1) => { const n = p.length, end = (n - 1) * part, whole = Math.floor(end); g.beginPath(); for (let i = 0; i <= whole; i++) i ? g.lineTo(p[i][0], p[i][1]) : g.moveTo(p[i][0], p[i][1]); if (whole < n - 1 && end > whole) { const a = p[whole], b = p[whole + 1], f = end - whole; g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } };
    const ink = (q, w = q.w) => { g.strokeStyle = q.c; g.lineWidth = w; g.setLineDash(q.dash || []); g.lineJoin = "round"; g.lineCap = q.dash && q.dash.length ? "butt" : "round"; };
    const stage = light(colours.paper), faint = (c) => { const v = quiet.has(c) ? null : light(c); return v !== null && (Math.max(v, stage) + 0.05) / (Math.min(v, stage) + 0.05) < 1.8; };
    const halo = (q, go) => { if (!glow || q.w < 2.5 || quiet.has(q.c) || (q.dash && q.dash.length)) return; g.globalAlpha = q.a * near * 0.13; ink(q, q.w + 11); go(); ink(q, q.w + 5); go(); };
    list.forEach((q, i) => {
      if (shown < 1) near = q.t === "text" || q.atOnce ? 1 : flow(clamp((shown - 0.55 * i / N) / 0.45));      /* words and axes are there at once; only curves and drawings draw themselves in */
      if (near <= 0 && q.p) return; const p = q.p; if (q.a !== undefined) g.globalAlpha = q.a * near;
      if (q.t === "line") { if (p.length < 2) return; trace(p, near); halo(q, () => g.stroke()); if (faint(q.c)) { g.globalAlpha = q.a * 0.45; ink(q, q.w + 2.5); g.strokeStyle = colours.ink; g.stroke(); } g.globalAlpha = q.a; ink(q); g.stroke(); }
      else if (q.t === "area") { if (!p.length) return; g.beginPath(); for (const [x, y] of p) g.lineTo(x, y);
        if (p.length > 40) { let lo = 1e9, hi = -1e9; for (const [, y] of p) { lo = Math.min(lo, y); hi = Math.max(hi, y); } const c = rgb(q.c); if (c && hi - lo > 4) { const f = g.createLinearGradient(0, lo, 0, hi); f.addColorStop(0, `rgba(${c},1)`); f.addColorStop(1, `rgba(${c},.45)`); g.fillStyle = f; } else g.fillStyle = q.c; } else g.fillStyle = q.c;
        g.fill(); }
      else if (q.t === "box") { g.fillStyle = q.c; g.fillRect(p[0][0], p[0][1], p[1][0], p[1][1]); }
      else if (q.t === "shade") g.drawImage(band(q), p[0][0], p[0][1], p[1][0], p[1][1]);
      else if (q.t === "dot") { const [x, y] = p[0], r = Math.max(0, q.w); g.fillStyle = q.c; if (glow && r >= 6 && !quiet.has(q.c)) { g.globalAlpha *= 0.16; g.beginPath(); g.arc(x, y, Math.min(r * 1.9, r + 9), 0, 7); g.fill(); g.globalAlpha = q.a * near; } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (faint(q.c)) { g.globalAlpha = q.a * near * 0.45; g.strokeStyle = colours.ink; g.lineWidth = 1.5; g.setLineDash([]); g.stroke(); } }
      else if (q.t === "ring") { const go = () => g.stroke(); g.beginPath(); g.arc(p[0][0], p[0][1], Math.max(0, p[1][0]), 0, 7); halo(q, go); g.globalAlpha = q.a * near; ink(q); go(); }
      else if (q.t === "arrow") { const [[x0, y0], [xe, ye]] = p, x1 = x0 + (xe - x0) * near, y1 = y0 + (ye - y0) * near, L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; const u = (x1 - x0) / L, v = (y1 - y0) / L, h = Math.min(4.2 * q.w, 0.6 * L), go = () => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - u * h * 0.8, y1 - v * h * 0.8); g.stroke(); };
        halo(q, go); g.globalAlpha = q.a * near; ink(q); go(); g.fillStyle = q.c; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - u * h - v * h * 0.45, y1 - v * h + u * h * 0.45); g.lineTo(x1 - u * h * 0.78, y1 - v * h * 0.78); g.lineTo(x1 - u * h + v * h * 0.45, y1 - v * h - u * h * 0.45); g.fill(); }
      else if (q.t === "text") { g.fillStyle = q.c; g.font = q.font + q.w.toFixed(1) + "px " + q.face; g.textAlign = q.align; let x = p[0][0]; const t = g.getTransform(); if (!t.b && Math.abs(t.e - home) < 0.5 && (whole || (x >= lo && x < hi))) { const wide = g.measureText(q.s).width, left = x - wide * ({ right: 1, center: 0.5 }[q.align] || 0); x += Math.max(lo + 2, Math.min(left, hi - 2 - wide)) - left; } g.fillText(q.s, x, p[0][1]); g.textAlign = "left"; }
      else if (q.t === "set") { g[q.n] = q.n === "globalAlpha" ? q.v * near : q.v; return; }
      else { if (shown < 1 && !/save|restore|clip|Path|rect$/.test(q.t)) g.globalAlpha = /Text$/.test(q.t) ? 1 : near; g[q.t](...q.v); if (q.t === "drawImage" && q.was && old < 1) { g.globalAlpha = 1 - old; g.drawImage(q.was, ...q.v.slice(1)); } if (/^(drawImage|fill|stroke)/.test(q.t)) g.globalAlpha = 1; return; }
      g.globalAlpha = 1; g.setLineDash([]);
    });
  }
  const copy = (c) => { const d = document.createElement("canvas"); d.width = c.width; d.height = c.height; d.getContext("2d").drawImage(c, 0, 0); return d; };

  /* Near enough to the eye's colour for one pure wavelength in nm. Grey outside what the eye can see. */
  function colour(l) {
    if (l < 390 || l > 730) return "#8a8fa8";
    const [r, g, b] = l < 440 ? [(440 - l) / 60 * 0.7 + 0.15, 0, 1] : l < 490 ? [0, (l - 440) / 50, 1] : l < 510 ? [0, 1, (510 - l) / 20] : l < 580 ? [(l - 510) / 70, 1, 0] : l < 645 ? [1, (645 - l) / 65, 0] : [1, 0, 0];
    const f = l < 420 ? 0.55 + (l - 400) / 45 : l > 670 ? 1 - (l - 670) / 75 : 1; return `rgb(${[r, g, b].map((q) => Math.round(255 * q * f))})`;
  }

  /* What show() writes, taken apart: what stands before the number, the number, and what stands after it (the unit). */
  const NUMBER = /^(\D*?)([+−-]?\d+(?:[ \u00a0\u2009\u202f]\d{3})*(?:\.\d+)?)([\s\S]*)$/;
  const read = (text) => { const m = NUMBER.exec(text); return m && { pre: m[1], text: m[2], post: m[3], num: +m[2].replace("−", "-").replace(/\s/g, ""), dec: (m[2].split(".")[1] || "").length }; };
  const snap = (c, v) => { if (c.step) v = c.min + Math.round((v - c.min) / c.step) * c.step; return Math.min(c.max, Math.max(c.min, +v.toPrecision(12))); };
  /* A slider's value can be typed where show() writes the value itself, or a fixed number of times it: this gives that number of
     times, found by trying five places on the range. Where show() writes words or a bent scale it gives 0, and the value stays text. */
  function factor(c, s) {
    if (!c.show) return 1;
    const at = [0, 0.23, 0.5, 0.77, 1].map((u) => snap(c, c.min + (c.max - c.min) * u)), q = at.map((v) => read(String(c.show(v, s))));
    if (q.some((x) => !x)) return 0;
    if (["pre", "post"].some((side) => new Set(q.map((x) => x[side])).size > 1 && q.some((x) => /\d/.test(x[side])))) return 0;
    const far = Math.abs(at[0]) > Math.abs(at[4]) ? 0 : 4, rough = q[far].num / at[far], fits = (k) => q.every((x, i) => Math.abs(x.num - k * at[i]) <= 0.51 * 10 ** -x.dec + 1e-9);
    for (let digits = 1; digits <= 6; digits++) { const k = +rough.toPrecision(digits); if (k && fits(k)) return k; }
    return 0;
  }

  window.Lab = function (id, o) {
    const host = document.getElementById(id), H = o.h || 500, tall = H + (o.foot ? 48 : 0), s = {}, shown = [], top = el("div", { className: "row" }), low = el("div", { className: "panel" });      // choices above the figure; sliders and buttons below
    const sliders = el("div", { className: "sliders" }), buttons = el("div", { className: "buttons" }), ranges = [], presses = [];
    const cv = el("canvas"), g = cv.getContext("2d"), lab = { id, s, o, draw, set }, view = el("div", { className: "view", tabIndex: 0 }, cv);
    const live = el("p", { className: "hide" }), tasks = (o.find || []).map(([text, test]) => ({ text, test, li: el("li", { textContent: text }) }));
    let timer = 0, kept = ""; live.setAttribute("role", "status"); cv.setAttribute("role", "img"); view.setAttribute("role", "group"); view.setAttribute("aria-label", "Figure: " + (o.label || "interactive picture")); cv.style.aspectRatio = `${W} / ${tall}`;
    let t = 0, last = null, playing = !!o.animate && !still.matches, waiting = false;
    let now = null, from = null, ghost = null, p = 1, pace = 1, soft = out, seen = still.matches ? 1 : 0, looked = false;      // now: the list on screen; p: how far from the old picture to the new; seen: how much has been drawn in

    for (const c of o.controls || []) {
      if (c.name) s[c.name] = c.value;
      if (c.options) {
        const group = el("div", { className: "row pick" }, ...(c.label ? [c.label] : [])), bs = c.options.map((name, i) => el("button", { type: "button", textContent: name, onclick: () => set(c.name, i) }));
        group.setAttribute("role", "group"); group.setAttribute("aria-label", c.label || "Show"); group.append(...bs); top.append(group);
        shown.push(() => { bs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === s[c.name]))); group.hidden = !!(c.when && !c.when(s)); });
      } else if (c.press) presses.push(el("button", { type: "button", textContent: c.label, onclick: () => { leave(0.6, flow); c.press(s); draw(); told(); } }));
      else {
        const uid = id + "-" + c.name, input = el("input", { type: "range", id: uid, min: c.min, max: c.max, step: c.step || "any", value: c.value, oninput: () => { note(); set(c.name, +input.value, true); } }), val = el("span", { className: "val" });
        const name = el("label", { id: uid + "-name", htmlFor: uid, textContent: c.label }), wrap = el("div", { className: "slider" }, name, input, val); sliders.append(wrap);
        /* The value as a field, with the words round the number outside it. */
        const field = el("input", { type: "text", className: "num", autocomplete: "off", spellcheck: false }), pre = el("span"), unit = el("span", { id: uid + "-unit" });
        field.setAttribute("aria-labelledby", uid + "-name"); field.setAttribute("aria-describedby", uid + "-unit"); ranges.push([c, val, field]);
        let text = null, part = null, typing = false, fresh = false, timer = 0;
        const note = (words) => { clearTimeout(timer); if (words) { wrap.dataset.kept = words; timer = setTimeout(() => { delete wrap.dataset.kept; }, 4000); } else delete wrap.dataset.kept; };
        /* The field is as wide as the number in it, so that the unit follows and the numbers of a figure start at one left edge. Under
           24 px it stays 24 px to point at, and the unit is drawn over its empty end. */
        const room = (t, least = 0) => { const w = Math.max(least, Math.min(+field.dataset.most, Math.ceil(ask.measureText(t.replace(/\d/g, "0")).width) + 7)); field.style.width = w + "px"; field.style.marginRight = Math.min(0, w - 24) + "px"; };
        const back = () => { typing = false; if (part) { field.value = part.text; room(part.text); } };
        /* Take what was typed: a comma is a point, the unit may be typed too, and the value keeps to the range and the steps. */
        const take = () => {
          if (!typing) return;
          const k = factor(c, s), said = field.value.replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s/g, ""), tail = part.post.replace(/\s/g, "");
          const typed = tail && said.endsWith(tail) ? said.slice(0, -tail.length) : said;
          if (!k || !/^[+-]?(\d+\.?\d*|\.\d+)$/.test(typed)) return back();
          const [lo, hi] = [c.min, c.max].map((v) => read(String(c.show ? c.show(v, s) : v))).sort((a, b) => a.num - b.num);
          if (+typed < lo.num - 1e-9 || +typed > hi.num + 1e-9) { kept = "Kept to " + lo.text + " to " + hi.text + hi.post + "."; note(kept); } else note();
          typing = false; set(c.name, snap(c, +typed / k), true); back();
        };
        field.oninput = () => { typing = true; note(); room(field.value, parseFloat(field.style.width)); };
        field.onblur = take;
        field.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); take(); field.select(); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); back(); field.select(); } };
        field.onpointerdown = () => { fresh = document.activeElement !== field; };      // the first click takes the whole number
        field.onmouseup = (e) => { if (fresh) { e.preventDefault(); field.select(); fresh = false; } };
        shown.push(() => {
          input.value = s[c.name]; input.style.setProperty("--at", 100 * (s[c.name] - c.min) / (c.max - c.min) + "%"); wrap.hidden = !!(c.when && !c.when(s));
          const v = String(c.show ? c.show(s[c.name], s) : s[c.name]); if (v === text) return;
          text = v; input.setAttribute("aria-valuetext", v); part = factor(c, s) ? read(v) : null;
          if (!part) { typing = false; val.textContent = v; return; }
          if (field.parentNode !== val) val.replaceChildren(pre, field, unit);
          pre.textContent = part.pre; unit.textContent = part.post; field.inputMode = c.min < 0 ? "text" : "decimal"; if (!typing) back();
        });
      }
    }
    if (o.animate) {
      const b = el("button", { type: "button", onclick: () => { playing = !playing; draw(); } });
      buttons.append(b); shown.push(() => { b.textContent = playing ? "Pause" : "Play"; });
    }
    if (o.init) buttons.append(el("button", { type: "button", textContent: o.again || "Start again", onclick: () => { t = 0; o.init(s); draw(); told(); } }));
    buttons.append(...presses);      // Pause and Start again stay together at the left
    if (sliders.children.length) low.append(sliders); if (buttons.children.length) low.append(buttons);
    if (top.children.length) host.append(top);
    host.append(view); if (low.children.length) host.append(low);
    if (tasks.length) host.append(el("p", { className: "tasks", textContent: "Try to:" }), el("ul", { className: "find" }, ...tasks.map((q) => q.li)));
    host.append(live);
    if (o.turn) { s.yaw = s.yaw ?? 0.6; s.pitch = s.pitch ?? 0.35; cv.style.cursor = "grab"; cv.style.touchAction = "pan-y";
      cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); s.held = true; }); cv.addEventListener("pointerup", () => { s.held = false; }); cv.addEventListener("pointercancel", () => { s.held = false; });
      cv.addEventListener("pointermove", (e) => { if (!s.held) return; s.yaw -= e.movementX / 160; s.pitch = Math.max(-0.2, Math.min(1.4, s.pitch + e.movementY / 220)); draw(); });
      view.setAttribute("aria-label", view.getAttribute("aria-label") + ". Arrow keys turn it.");
      view.addEventListener("keydown", (e) => { const q = { ArrowLeft: [0.15, 0], ArrowRight: [-0.15, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key]; if (!q) return; e.preventDefault(); s.yaw += q[0]; s.pitch = Math.max(-0.2, Math.min(1.4, s.pitch + q[1])); draw(); }); }
    /* Room for the longest name and the longest value, so that sliders stand in line and none moves when a value changes. */
    function size() {
      if (!ranges.length) return;
      ask.font = "16px " + getComputedStyle(document.body).fontFamily;
      const wide = (q) => ask.measureText(q).width; let name = 0, value = 0;
      for (const [c, , field] of ranges) {
        name = Math.max(name, wide(c.label)); let number = 0;
        const at = Array.from({ length: 41 }, (_, i) => c.min + (c.max - c.min) * i / 40); if (c.step) at.push(c.min + c.step, c.max - c.step);      // where the 41 are all whole, these show the steps' decimals
        for (let v of at) { if (c.step) v = c.min + Math.round((v - c.min) / c.step) * c.step; v = +v.toFixed(4);
          const text = String(c.show ? c.show(v, s) : v), q = read(text); value = Math.max(value, wide(text));
          if (q) number = Math.max(number, wide(q.text.replace(/\d/g, "0"))); }      // digits of one width, as they are shown
        field.dataset.most = Math.ceil(number) + 7;
      }
      sliders.style.setProperty("--name", Math.ceil(name) + 2 + "px"); sliders.style.setProperty("--val", Math.ceil(value) + 6 + "px");
      sliders.style.setProperty("--col", Math.ceil(name + value) + 140 + "px");      // the narrowest column that leaves a slider worth having
    }
    /* On a computer the opening figure and all its controls fit on one screen: a short window gets the picture a little smaller. */
    function fit() {
      cv.style.maxWidth = ""; if (!phone.matches) cv.style.aspectRatio = `${W} / ${tall}`; if (!host.closest(".open") || !matchMedia("(min-width: 901px)").matches) return;
      const all = [...sliders.children], was = all.map((q) => q.hidden); all.forEach((q) => { q.hidden = false; });      // room for every slider, so that nothing moves later
      const over = Math.ceil((low.children.length ? low : view).getBoundingClientRect().bottom + scrollY) - innerHeight;
      all.forEach((q, i) => { q.hidden = was[i]; });
      if (over > 0 && over < 0.2 * cv.clientHeight) cv.style.maxWidth = Math.floor(cv.clientWidth - over * W / tall) + "px";
    }
    const words = () => (o.label || "Interactive figure") + "." + (o.say ? " " + o.say(s) : "");

    /* Keep the present picture, so that the next one can grow out of it. */
    function leave(seconds, ease) { if (still.matches || document.hidden || seen < 1 || !now) return; from = now.map((q) => (q.t === "drawImage" && q.v[0].getContext ? { ...q, keep: copy(q.v[0]) } : q)); ghost = null; p = 0; pace = seconds; soft = ease; }
    function set(name, v, slide) { if (slide) leave(0.22, out); else leave(0.75, flow); s[name] = v; if (o.change) o.change(s, name); draw(); told(); }
    function told() { lab.used = true;                               // after a reader's change: tick tasks, then describe the new picture
      let news = kept ? kept + " " : ""; kept = "";
      for (const q of tasks) if (!q.done && q.test(s)) { q.done = true; q.li.className = "done"; q.li.append(el("span", { className: "hide", textContent: " (done)" })); news += "Done: " + q.text + " "; }
      cv.setAttribute("aria-label", words()); clearTimeout(timer); timer = setTimeout(() => { live.textContent = news + (o.say ? o.say(s) : ""); }, 500);
    }
    function draw() {
      // on a phone a figure with `split` is painted twice, what is left of that line above and the rest below, each filling the width
      const room = view.clientWidth - 28, two = !!o.split && phone.matches && room > 0 && room < 560; view.classList.toggle("two-up", two); if (!two) cv.style.aspectRatio = `${W} / ${tall}`;      // before the canvas is measured
      view.tabIndex = o.turn || view.scrollWidth > view.clientWidth + 1 ? 0 : -1;    // a stop for the Tab key only when it can slide sideways
      const parts = two ? [[0, o.split], [o.split, W]] : [[0, W]], px = two ? room / Math.max(o.split, W - o.split) : (Math.max(cv.clientWidth, cv.clientHeight * W / tall) || 700) / W;
      const dpr = Math.min(3, (devicePixelRatio || 1)), ups = two ? parts.map(([a, b]) => dpr * room / (b - a)) : [dpr * px], w = Math.round(two ? dpr * room : W * ups[0]), k = kit(H, px);
      o.draw(k, s, t); shown.forEach((f) => f()); sliders.classList.toggle("one", [...sliders.children].filter((q) => !q.hidden).length === 1);      // one slider alone takes the width
      let list = k.list; if (from && p < 1) { if (alike(from, list)) list = blend(from, list, soft(p)); else if (pace < 0.5) { from = null; p = 1; } else if (!ghost) ghost = copy(cv); }
      // in two parts, a strip along the bottom that has no words for one of them is left out of it
      const strip = two && list.find((q) => q.t === "box" && q.p[0][0] < 1 && q.p[1][0] > W - 2 && q.p[0][1] + q.p[1][1] > tall - 2);
      const ends = parts.map(([a, b]) => (strip && !list.some((q) => q.t === "text" && q.p[0][1] > strip.p[0][1] && q.p[0][0] >= a && q.p[0][0] < b) ? strip.p[0][1] : tall));
      const tops = ends.map((_, i) => ends.slice(0, i).reduce((n, v, j) => n + v * ups[j], 0)), h = Math.round(ends.reduce((n, v, i) => n + v * ups[i], 0));
      if (two) cv.style.aspectRatio = `${w} / ${h}`;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
      parts.forEach(([a, b], i) => { const u = ups[i]; g.save(); g.setTransform(u, 0, 0, u, -a * u, tops[i]); if (two) { g.beginPath(); g.rect(a, 0, b - a, ends[i]); g.clip(); } paint(g, list, seen, from ? soft(p) : 1, a, b); g.restore(); });
      if (ghost && p < 1) { const u = soft(p); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = u; g.globalCompositeOperation = "destination-in"; g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "lighter"; g.globalAlpha = 1 - u; g.drawImage(ghost, 0, 0, w, h); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
      now = list; wake();
    }
    const busy = () => (looked && seen < 1) || p < 1 || (playing && looked);
    function wake() { if (!waiting && busy()) { waiting = true; requestAnimationFrame(frame); } }
    function frame(time) {
      waiting = false; const real = last === null ? 0 : Math.min(0.4, (time - last) / 1000), dt = Math.min(0.05, real); last = time;
      if (seen < 1) seen = clamp(seen + real / 0.9); if (p < 1) { p = clamp(p + real / pace); if (p >= 1) from = ghost = null; }
      if (playing) { t += dt; if (o.step) o.step(s, dt, t); if (lab.used && tasks.some((q) => !q.done && q.test(s))) told(); }
      draw(); if (!busy()) last = null;
    }
    lab.run = (sec) => { for (let i = 0; i < sec * 30; i++) { t += 1 / 30; if (o.step) o.step(s, 1 / 30, t); } seen = 1; p = 1; from = ghost = null; draw(); };
    if (o.init) o.init(s);
    if (o.change) o.change(s, "");
    size();
    for (let i = 0; i < (o.warm || 0) * 30; i++) { t += 1 / 30; if (o.step) o.step(s, 1 / 30, t); }
    draw(); fit(); draw(); cv.setAttribute("aria-label", words()); labs.push(lab);
    addEventListener("resize", () => { fit(); draw(); });
    new IntersectionObserver(([e]) => { looked = e.isIntersecting; last = null; if (looked) draw(); }, { threshold: 0.15 }).observe(cv);
    lab.repaint = () => { from = ghost = null; p = 1; if (o.paint) o.paint(s); draw(); };
    lab.show = () => { seen = 1; draw(); };
    return lab;
  };
  Lab.colour = colour; Lab.tone = Lab_tone; Lab.now = () => colours;      // the stage's colours as they are now, the materials among them

  /* Water-like waves in a w by h picture. set(f): f(x, y) gives the wave there as [real, imaginary] or null for a wall. paint(phase) returns the picture. */
  Lab.ripples = (w, h) => {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h }), g = c.getContext("2d"), img = g.createImageData(w, h), d = img.data, re = new Float32Array(w * h), im = new Float32Array(w * h);
    return { set(f) { for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const v = f(x + 0.5, y + 0.5); re[i] = v ? v[0] : NaN; im[i] = v ? v[1] : 0; } },
      paint(ph) { const a = Math.cos(ph), b = Math.sin(ph);
        for (let i = 0, j = 0; i < re.length; i++, j += 4) { const v = re[i] * a + im[i] * b; if (v !== v) { const w = rgb(colours.soft); d[j] = w[0]; d[j + 1] = w[1]; d[j + 2] = w[2]; d[j + 3] = 255; } else tone(d, j, Math.max(0, v), Math.max(0, -v)); }
        g.putImageData(img, 0, 0); return c; } };
  };

  /* Hydrogen: radial(n, l) and angle["l,m"] are the two parts of the wave. scatter() draws places at random from the chance.
     sky(size) paints such places as a glowing cloud, coloured by the wave there. */
  const atom = Lab.atom = {}, fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
  function radial(n, l) {                                           // R_nl, Bohr radii
    const c = Math.sqrt((2 / n) ** 3 * fact(n - l - 1) / (2 * n * fact(n + l))), al = 2 * l + 1;
    return (r) => { const x = 2 * r / n; let a = 1, b = 1 + al - x, L = n - l - 1 === 0 ? a : b;
      for (let j = 1; j < n - l - 1; j++) { L = ((2 * j + 1 + al - x) * b - (j + al) * a) / (j + 1); a = b; b = L; }
      return c * Math.exp(-x / 2) * x ** l * L; };
  }
  const angle = { "0,0": () => 1, "1,0": (c) => c, "1,1": (c, s) => s, "2,0": (c) => 3 * c * c - 1, "2,1": (c, s) => s * c, "2,2": (c, s) => s * s,
    "3,0": (c) => 5 * c ** 3 - 3 * c, "3,1": (c, s) => s * (5 * c * c - 1), "3,2": (c, s) => s * s * c, "3,3": (c, s) => s ** 3 };
  Object.assign(atom, { radial, angle, half: (n) => 2.2 * n * n + 4 * n });
  atom.scatter = (n, l, m, count) => {
    const R = radial(n, l), A = angle[l + "," + m], half = atom.half(n), pick = (f, lo, hi) => { const N = 1500, c = [0]; for (let i = 0; i < N; i++) c.push(c[i] + f(lo + (hi - lo) * (i + 0.5) / N)); return () => { const u = Math.random() * c[N]; let a = 0, b = N; while (b - a > 1) { const q = (a + b) >> 1; c[q] > u ? b = q : a = q; } return lo + (hi - lo) * (a + Math.random()) / N; }; };
    const far = pick((r) => (r * R(r)) ** 2, 0, half * 1.5), tilt = pick((c) => A(c, Math.sqrt(1 - c * c)) ** 2, -1, 1);
    return Array.from({ length: count }, () => { const r = far(), c = tilt(), q = Math.sqrt(1 - c * c), f = Math.random() * 2 * Math.PI; return [r * q * Math.cos(f) / half, r * q * Math.sin(f) / half, r * c / half, f * m + (R(r) * A(c, q) > 0 ? 0 : Math.PI)]; });
  };
  atom.sky = (Z) => {
    const c = Object.assign(document.createElement("canvas"), { width: Z, height: Z }), g = c.getContext("2d"), img = g.createImageData(Z, Z), d = img.data, out = new Float32Array(3 * Z * Z), bins = Array.from({ length: 32 }, () => []);
    return (pts, cam, t) => {      // one dot for each place, the far ones first; a near one is larger and stronger
      const [P, V, C] = [colours.paper, colours.violet, colours.cyan].map(rgb);
      for (let i = 0; i < out.length; i += 3) { out[i] = P[0]; out[i + 1] = P[1]; out[i + 2] = P[2]; }
      for (const b of bins) b.length = 0;
      for (const [x, y, z, f] of pts) {
        const [u, v, n] = cam(x, y, z); if (u < 3 || v < 3 || u > Z - 4 || v > Z - 4) continue;
        const near = clamp(0.5 + 0.8 * n); bins[Math.min(31, Math.floor(near * 32))].push(u, v, near, f);
      }
      for (const b of bins) for (let k = 0; k < b.length; k += 4) {
        const u = b[k], v = b[k + 1], near = b[k + 2], w = Math.cos(b[k + 3] - 1.2 * t), col = w < 0 ? C : V, r = 0.45 + 1.35 * near, a = (0.14 + 0.46 * near) * (0.35 + 0.65 * Math.abs(w));      // see-through enough for the shells inside to show
        for (let y = Math.ceil(v - r - 0.5); y <= v + r + 0.5; y++) for (let x = Math.ceil(u - r - 0.5); x <= u + r + 0.5; x++) {
          const cover = r + 0.5 - Math.sqrt((x - u) * (x - u) + (y - v) * (y - v)); if (cover <= 0) continue;
          const m = a * Math.min(1, cover), o = 3 * (y * Z + x); out[o] += (col[0] - out[o]) * m; out[o + 1] += (col[1] - out[o + 1]) * m; out[o + 2] += (col[2] - out[o + 2]) * m;
        }
      }
      for (let i = 0, j = 0; i < out.length; i += 3, j += 4) { d[j] = out[i]; d[j + 1] = out[i + 1]; d[j + 2] = out[i + 2]; d[j + 3] = 255; }
      g.putImageData(img, 0, 0); return c;
    };
  };

  const recolour = (c) => { colours = c; labs.forEach((l) => l.repaint()); };
  addEventListener("beforeprint", () => { labs.forEach((l) => l.show()); recolour(PRINT); });
  new MutationObserver(() => recolour(page())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("afterprint", () => recolour(page()));
})();
