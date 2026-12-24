"""The pictures on the page "Do it yourself", one for each project: (title, what it shows, the inside of an <svg viewBox="0 0 320 200">).

Colours are the page's own variables, so that a picture shows on the light and on the dark page. Curves are worked out, not drawn by hand.
Words are 12 or 13 units high: about 16 px on a wide page, 14 px on a phone."""
import math
I, S, R, C, V, G, W, L, P = (f"var(--{n})" for n in "ink soft red cyan violet gold wash line paper".split())
n = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
def path(pts, c=I, w=2, more=""): return f'<path d="M{"L".join(n(x) + " " + n(y) for x, y in pts)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {more}/>'
def area(pts, c, o=0.25): return f'<path d="M{"L".join(n(x) + " " + n(y) for x, y in pts)}Z" fill="{c}" opacity="{o}"/>'
def box(x, y, w, h, fill=W, c=I, r=3, sw=2, more=""): return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{r}" fill="{fill}" stroke="{c}" stroke-width="{sw}" {more}/>'
def dot(x, y, r, fill=I, more=""): return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{fill}" {more}/>'
def say(x, y, t, at="middle", c=S, size=12, bold=False): return f'<text x="{n(x)}" y="{n(y)}" text-anchor="{at}" font-size="{size}" fill="{c}"{" font-weight=" + chr(34) + "600" + chr(34) if bold else ""}>{t}</text>'
dash = 'stroke-dasharray="4 4"'
def gauge(x0, y0, x1, y1, c=I):            # a measured length, with a short bar at each end
    d = math.hypot(x1 - x0, y1 - y0); a, b = -(y1 - y0) / d * 4, (x1 - x0) / d * 4
    return path([(x0, y0), (x1, y1)], c, 1.5) + "".join(path([(x - a, y - b), (x + a, y + b)], c, 1.5) for x, y in ((x0, y0), (x1, y1)))
sinc2 = lambda u: 1 if abs(u) < 1e-9 else (math.sin(math.pi * u) / (math.pi * u)) ** 2

def hair():
    y, mid, step = 62, 160, 34                 # above: seen from above. Below: the wall, seen from the front
    o = say(8, 16, "from above", "start") + box(8, y - 9, 50, 18) + say(33, y + 26, "laser")
    o += path([(58, y), (300, y)], R, 2.5) + "".join(path([(76, y), (300, y + s)], R, 1.2, dash) for s in (-24, 24))
    o += dot(76, y, 4, I) + say(76, y - 14, "hair") + path([(301, 26), (301, 98)], I, 4) + say(294, 20, "wall", "end")
    o += gauge(76, 96, 299, 96, S) + box(172, 86, 32, 18, P, "none", 0, 0) + say(188, 100, "L", c=I, size=13, bold=True)
    o += say(8, 128, "the wall, from the front", "start")
    for k in range(-136, 137, 2):              # bright and dark patches: (sin u / u) squared, drawn stronger so that the faint ones show
        s = sinc2(k / step) ** 0.45
        if s > 0.06: o += f'<rect x="{mid + k - 1}" y="140" width="2" height="16" fill="{R}" opacity="{s:.2f}" shape-rendering="crispEdges"/>'
    o += "".join(path([(mid + s, 134), (mid + s, 168)], S, 1, 'stroke-dasharray="2 3"') for s in (0, step))
    return o + gauge(mid, 173, mid + step, 173) + say(mid + step / 2, 191, "y", c=I, size=13, bold=True) + say(mid - 8, 177, "middle to first dark gap", "end")

def lamps():
    o = box(8, 66, 46, 62) + say(31, 84, "0 to", c=I) + say(31, 98, "5 V", c=I) + dot(31, 114, 7, P, f'stroke="{I}" stroke-width="2"') + path([(31, 114), (35, 109)], I, 2) + say(31, 146, "supply")
    zig = [(70, 46)] + [(74 + 5 * i, 46 + (-6 if i % 2 == 0 else 6)) for i in range(6)] + [(103, 46)]
    o += path([(31, 66), (31, 46)] + zig + [(136, 46), (136, 78)]) + path([(136, 96), (136, 160), (62, 160), (62, 120), (54, 120)])
    o += say(86, 30, "470 ohm") + path([(126, 78), (146, 78), (136, 95), (126, 78)], I, 2, f'style="fill:{G}"') + path([(126, 96), (146, 96)]) + say(120, 91, "lamp", "end")
    o += path([(136, 64), (172, 64), (172, 76)], I, 1.5) + path([(172, 98), (172, 110), (136, 110)], I, 1.5) + dot(136, 64, 2.5) + dot(136, 110, 2.5)
    o += dot(172, 87, 11, P, f'stroke="{I}" stroke-width="2"') + say(172, 91.5, "V", c=I, size=13, bold=True) + say(142, 128, "voltmeter", "start")
    X, Y = (lambda f: 212 + (f - 420) / 260 * 96), (lambda v: 158 - (v - 1.3) / 1.4 * 108)
    o += path([(212, 44), (212, 160), (314, 160)], S, 1.5) + say(212, 34, "volts", "middle") + say(314, 177, "frequency", "end")
    line = lambda f: 4.136e-3 * f - 0.3        # the slope is h/e; the lamp is seen a little below hf/e
    o += path([(X(435), Y(line(435))), (X(665), Y(line(665)))], V, 2) + say(314, 148, "slope h/e", "end", I, 13, True)
    for nm, col in ((650, "#d9203a"), (590, "#e8b400"), (525, "#1f9d4d"), (470, "#2f6fe0")):
        f = 299792.458 / nm; o += dot(X(f), Y(line(f)), 5, col, f'stroke="{I}" stroke-width="1.2"')
    return o

def chocolate():
    cm, x0 = 14, 34                            # 14 units for 1 cm
    half = 29.979 / 2.45 / 2 * cm              # half a wave at 2.45 GHz: 6.1 cm
    hot = [160 + k * half for k in (-1, 0, 1)]
    wave = lambda s: [(x, 58 + s * 24 * math.cos(math.pi * (x - 160) / half)) for x in range(x0, 287, 3)]
    o = box(12, 6, 296, 156, W, I, 8) + say(22, 24, "microwave oven", "start") + path(wave(1), C, 2.2) + path(wave(-1), C, 1.6, dash)
    o += box(x0, 98, 252, 46, "#6b4226", I, 3, 1.5) + "".join(path([(x0 + 252 * k / 9, 98), (x0 + 252 * k / 9, 144)], "#4a2c18", 1.5) for k in range(1, 9)) + path([(x0, 121), (x0 + 252, 121)], "#4a2c18", 1.5)
    for h in hot: o += f'<ellipse cx="{n(h)}" cy="121" rx="15" ry="13" fill="#2b170b" stroke="{G}" stroke-width="1.6"/>' + path([(h, 86), (h, 106)], S, 1, 'stroke-dasharray="2 3"')
    return o + gauge(hot[0], 176, hot[1], 176) + "".join(path([(h, 136), (h, 172)], S, 1, 'stroke-dasharray="2 3"') for h in hot[:2]) + say((hot[0] + hot[1]) / 2, 194, "half a wave", c=I, size=13, bold=True) + say(hot[1] + 14, 180, "melted spots, from above", "start")

def magnets():
    def disc(y, top, low):
        o = ""
        for k, q in enumerate((top, low)): o += box(125, y + 13 * k, 60, 13, R if q == "N" else C, "none", 0, 0) + say(155, y + 13 * k + 10.5, q, c=P, size=11, bold=True)
        return o + box(125, y, 60, 26, "none", I, 2, 1.5)
    o = "".join(box(x, 86 + 25.5 * k, 56, 25.5, W, I, 2, 1.5) for x in (6, 256) for k in range(4)) + say(34, 178, "books") + say(284, 178, "books")
    o += "".join(box(20, 74 + 4 * k, 280, 4, P, I, 0, 1) for k in range(3)) + say(284, 66, "cards")
    o += disc(48, "S", "N") + disc(120, "N", "S") + box(115, 146, 80, 20, "#c89a62", I, 2, 1.5) + say(155, 160.5, "wood", c="#14162b")
    o += box(98, 166, 114, 22, W, I, 4) + box(134, 170, 42, 14, P, S, 2, 1) + say(155, 181, "grams", c=I, size=11)
    o += path([(188, 61), (200, 61)], S, 1) + path([(188, 133), (200, 133)], S, 1) + gauge(197, 61, 197, 133)
    return o + say(155, 40, "N faces N: they push apart") + say(204, 112, "distance", "start", I, 12, True)

def filters():
    y, turn = 92, 40                           # second filter turned by 40 degrees
    def disc(x, a):
        o, q = dot(x, y, 34, W, f'stroke="{I}" stroke-width="2"'), math.radians(a)
        for k in range(-3, 4):
            d = 9 * k; h = math.sqrt(31 ** 2 - d * d); u, v = math.sin(q), -math.cos(q)
            o += path([(x + d * -v - h * u, y - d * -u - h * v), (x + d * -v + h * u, y - d * -u + h * v)], C, 1.6)
        return o
    o = path([(34, y), (78, y)], G, 9) + path([(146, y), (170, y)], G, 9, 'opacity="0.6"') + path([(238, y), (268, y)], G, 9, f'opacity="{n(0.6 * math.cos(math.radians(turn)) ** 2)}"')
    o += dot(22, y, 13, G, f'stroke="{I}" stroke-width="2"') + say(22, y + 32, "lamp") + disc(112, 0) + disc(204, turn)
    o += path([(204, y + 34), (204, y - 56)], I, 1.5, dash) + path([(204, y), (204 + 56 * math.sin(math.radians(turn)), y - 56 * math.cos(math.radians(turn)))], I, 1.8)
    o += path([(204 + 48 * math.sin(math.radians(t)), y - 48 * math.cos(math.radians(t))) for t in range(0, turn + 1, 4)], V, 2.4) + say(226, y - 58, "angle", "start", I, 13, True)
    o += box(268, y - 28, 34, 56, W, I, 5) + box(273, y - 21, 24, 30, P, S, 2, 1) + say(285, y - 2, "lux", c=I) + say(285, y + 46, "light meter")
    return o + say(112, y + 52, "first filter") + say(204, y + 52, "second filter,") + say(204, y + 66, "turned")

def sound():
    o, x0, per = "", 12, 4400                  # 4400 units for 1 s; the spectrum: 0.2 units for 1 Hz
    f0 = 246; F = lambda f: f0 + (f - 1000) * 0.2
    o += say(x0, 16, "the tone", "start") + say(f0, 16, "its spectrum")
    for T, y, c in ((0.03, 62, C), (0.01, 142, V)):
        o += path([(x0, y), (x0 + 0.03 * per + 12, y)], L, 1.5) + path([(x0 + t * per, y - 17 * math.sin(2 * math.pi * 1000 * t)) for t in (i * T / 400 for i in range(401))], c, 1.6)
        o += say(x0, y + 36, f"1000 Hz for {T:g} s", "start", I)
        pts = [(F(f), y + 20 - 46 * sinc2((f - 1000) * T)) for f in range(700, 1301, 3)]
        o += area([(F(700), y + 20)] + pts + [(F(1300), y + 20)], c) + path(pts, c, 2) + path([(F(700), y + 20), (F(1300), y + 20)], S, 1.2)
        w = 0.886 / T / 2; o += gauge(F(1000 - w), y - 3, F(1000 + w), y - 3) + say(F(1000 + w) + 9, y + 1, "width", "start", I)
    return o + path([(f0, 26), (f0, 170)], S, 1, 'stroke-dasharray="2 3"') + say(f0, 184, "1000 Hz")

PROJECT_PICTURES = [
    ("The width of a hair", "Seen from above, a laser shines past a hair at a wall at the distance L. Below, the wall from the front: a row of red patches. The length y goes from the middle to the first dark gap.", hair()),
    ("Planck's constant from four lamps", "A supply with a knob, a 470 ohm resistor and a lamp in line, and a voltmeter across the lamp. Beside it a graph: volts against frequency, four points on a line whose slope is h over e.", lamps()),
    ("The speed of light from chocolate", "A standing wave in a microwave oven above a bar of chocolate. The spots melt where the wave is strongest, half a wave apart.", chocolate()),
    ("How does the push of a magnet fade?", "One magnet on a wooden block on a kitchen scale, the other above it on a bridge of cards between two stacks of books. North faces north. The distance is measured between the middles.", magnets()),
    ("The rule of two filters", "A lamp, a first filter, a second filter that is turned by an angle, and a light meter, all in one line. Less light passes after each filter.", filters()),
    ("A short sound has no pitch", "Two tones of 1000 hertz. The one that lasts 0.03 seconds has a narrow peak in its spectrum, the one that lasts 0.01 seconds a peak three times as wide, at the same place.", sound()),
]
def picture(i):
    from html import escape
    t, d, s = PROJECT_PICTURES[i]
    return f'<svg class="project" viewBox="0 0 320 200" role="img" aria-label="{escape(d, quote=True)}">{s}</svg>'
