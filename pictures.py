"""The pictures on the home page, one for each lesson folder: the inside of an <svg viewBox="0 0 240 150">.

A picture can be a few hand-written shapes:

    PICTURES["my-lesson"] = '<circle cx="120" cy="75" r="50" fill="var(--p)"/>'

Colours are variables, so that it shows on the light and on the dark page: var(--p) is the colour of the lesson's path,
var(--ink) apparatus, var(--cyan) glass or a second thing, var(--red) a third, var(--paper) the tile behind.
An id (of a gradient or clip) must start with the lesson's folder name, since all pictures share one page.
Most pictures below are computed, with the helpers at the top; fixed seeds give the same picture each time."""
import math, random
P, I, C, R = "var(--p)", "var(--ink)", "var(--cyan)", "var(--red)"
f = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
tenths = lambda v: round(float(f"{v:.1f}") * 10)
def num(v):                                   # v in tenths, written as short as SVG allows
    a, d = divmod(abs(v), 10)
    return ("-" if v < 0 else "") + (str(a) if not d else f"{a or ''}.{d}")
def nums(seq):
    out = ""
    for v in seq: s = num(v); out += s if not out or s[0] == "-" else " " + s
    return out
def line(pts):
    q = [(tenths(x), tenths(y)) for x, y in pts]
    steps = [(x - u, y - v) for (u, v), (x, y) in zip(q, q[1:]) if (x, y) != (u, v)]
    return "M" + nums(q[0]) + ("l" + nums(n for s in steps for n in s) if steps else "")
def path_of_dots(pts):                        # row by row, so that the steps between dots are short
    q = sorted(((tenths(x), tenths(y)) for x, y in pts), key=lambda p: (p[1] // 60, p[0] if p[1] // 60 % 2 == 0 else -p[0]))
    return "M" + nums(q[0]) + "h0" + "".join(f"m{nums((x - u, y - v))}h0" for (u, v), (x, y) in zip(q, q[1:]))
stroke = lambda d, c=P, w=4, o=1, more="": f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' + (f' opacity="{o}"' if o != 1 else "") + f'{more}/>'
dots = lambda pts, c=P, w=3, o=1: stroke(path_of_dots(pts), c, w, o)
dot = lambda x, y, r, c=P, o=1: f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" fill="{c}"' + (f' opacity="{o}"' if o != 1 else "") + "/>"
def packet(cx, cy, ang, a=11, s=13, lam=10, c=P, w=4, o=1):
    ca, sa = math.cos(ang), math.sin(ang); pts = []
    for k in range(-60, 61):
        u = k / 60 * 2.3 * s; v = a * math.exp(-(u / s) ** 2) * math.cos(2 * math.pi * u / lam); pts.append((cx + u * ca - v * sa, cy + u * sa + v * ca))
    return stroke(line(pts), c, w, o)
def arrow(x1, y1, x2, y2, c=P, w=5, o=1, h=None):
    h = h or 2.4 * w; a = math.atan2(y2 - y1, x2 - x1); bx, by = x2 - h * .9 * math.cos(a), y2 - h * .9 * math.sin(a); n = (-math.sin(a) * h * .62, math.cos(a) * h * .62)
    op = f' opacity="{o}"' if o != 1 else ""
    return f'<g{op}><path d="M{f(x1)} {f(y1)}L{f(bx)} {f(by)}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/><path d="M{f(x2)} {f(y2)}L{f(bx+n[0])} {f(by+n[1])}L{f(bx-n[0])} {f(by-n[1])}Z" fill="{c}"/></g>'
glow = lambda i, c=P, a=.55: f'<radialGradient id="{i}"><stop offset="0" style="stop-color:{c};stop-opacity:{a}"/><stop offset="1" style="stop-color:{c};stop-opacity:0"/></radialGradient>'
PICTURES = {}

def t():      # lumps of light hit metal, single electrons leave
    s = f'<rect y="104" width="240" height="46" fill="{I}" opacity=".16"/>' + dots([(14 + 24 * k + (12 if j else 0), 119 + 18 * j) for j in (0, 1) for k in range(10) if (j, k) != (0, 5)], P, 9, .45) + stroke("M-4 104H244", I, 5)
    s += "".join(packet(x, y, .72, 14, 7.5, 9, C, 4.5) for x, y in ((14, 7), (60, 47), (106, 87)))
    s += f'<circle cx="134" cy="119" r="5" fill="none" stroke="{P}" stroke-width="2"/>'
    for (x, y), (u, v) in (((160, 44), (142, 96)), ((214, 62), (154, 97))): s += stroke(f"M{u} {v}L{x} {y}", P, 3, .35) + dot(x, y, 11)
    return s
PICTURES["light-comes-in-lumps"] = t()
def t():      # rings from two slits, single dots build up stripes (true two-slit chances)
    rnd = random.Random(4); a, b = 59, 91; pts = []
    while len(pts) < 330:
        y = rnd.uniform(2, 148); u = y - 75
        if rnd.random() < math.cos(math.pi * u / 27) ** 2 * math.exp(-(u / 52) ** 2): pts.append((rnd.uniform(170, 236), y))
    s = "".join(f'<path d="M62 {y-r}A{r} {r} 0 0 1 62 {y+r}" fill="none" stroke="{C}" stroke-width="3" opacity="{f(.75 - r / 160)}"/>' for y in (a, b) for r in range(12, 97, 12))
    s = f'<clipPath id="two-ways-at-once-clip"><path d="M62 0H160V150H62Z"/></clipPath><g clip-path="url(#two-ways-at-once-clip)">{s}</g><path d="M165 0H240V150H165Z" fill="{P}" opacity=".1"/>' + dots(pts, P, 4)
    return s + f'<path d="M58 -4V{a-6}M58 {a+6}V{b-6}M58 {b+6}V154" stroke="{I}" stroke-width="9"/>' + dot(20, 75, 9)
PICTURES["two-ways-at-once"] = t()
def t():      # both roads carry the photon; one way out is lit, the other dark
    s = glow("one-photon-two-roads-glow") + stroke("M-4 112H178V38H206M62 112V38H178", P, 4, .45) + stroke("M178 32V2", I, 3, .35, ' stroke-dasharray="1 7"')
    s += packet(120, 38, 0, 14, 17, 10.5) + packet(120, 112, 0, 14, 17, 10.5)
    s += f'<circle cx="212" cy="38" r="34" fill="url(#one-photon-two-roads-glow)"/><path d="M206 20a18 18 0 0 1 0 36Z" fill="{P}"/>'
    m = lambda x, y, c, w, o=1: f'<path d="M{x-14} {y+14}L{x+14} {y-14}" stroke="{c}" stroke-width="{w}" opacity="{o}"/>'
    return s + m(62, 38, I, 8) + m(178, 112, I, 8) + m(62, 112, C, 8, .8) + m(178, 38, C, 8, .8)
PICTURES["one-photon-two-roads"] = t()
def t():      # wide wave, one speed; narrow wave, many speeds
    s = f'<rect y="75" width="240" height="75" fill="{P}" opacity=".1"/>' + packet(76, 38, 0, 20, 34, 13.5, P, 4) + arrow(166, 38, 222, 38, I, 5)
    s += packet(76, 112, 0, 25, 9, 13.5, P, 4) + stroke("M12 112H56M96 112H140", P, 4)
    return s + "".join(arrow(166, y, x, y, I, 4, 1, 10) for y, x in ((88, 200), (100, 230), (112, 186), (124, 216), (136, 236)))
PICTURES["you-cannot-pin-it-down"] = t()
def t():      # three standing waves at their true heights, 1 : 4 : 9
    s = f'<path d="M0 0H52V138H188V0H240V150H0Z" fill="{I}" opacity=".16"/>'
    for n in (1, 2, 3):
        y = 137 - 12 * n * n; w = [(52 + 136 * k / 60, y - 17 * math.sin(math.pi * n * k / 60)) for k in range(61)]
        s += f'<path d="{line(w)}L52 {y}Z" fill="{P}" opacity=".3"/><path d="M52 {y}H188" stroke="{I}" stroke-width="1.500" opacity=".5"/>' + stroke(line(w), P, 4)
    return s + stroke("M52 -4V138H188V-4", I, 6)
PICTURES["why-a-small-box-has-steps"] = t()
def t():      # hydrogen 3d, m = 0: dots drawn from the true cloud, coloured by sign, seen from the side
    rnd = random.Random(2); up, ring = [], []
    while len(up) + len(ring) < 900:
        x, y, z = (rnd.uniform(-24, 24) for _ in range(3)); r = math.sqrt(x * x + y * y + z * z) or 1; c = z / r
        if rnd.random() < (r * r * math.exp(-r / 3) * (3 * c * c - 1)) ** 2 / 95: (up if 3 * c * c > 1 else ring).append((120 + 3.5 * x, 75 - 3.5 * z))
    return dots(ring, "var(--red)", 3.4, .7) + dots(up, P, 3.4, .75) + dot(120, 75, 3.5, I)
PICTURES["the-shape-of-an-atom"] = t()
def t():      # the spin runs round the field; older places fade
    X, Y, a, b, y0 = 120, 132, 62, 17, 36; at = lambda q: (X + a * math.cos(q), y0 + b * math.sin(q)); s = f'<path d="M{X} {Y}L{X-a+1} {y0+5}A{a} {b} 0 0 0 {X+a-1} {y0+5}Z" fill="{P}" opacity=".16"/><ellipse cx="{X}" cy="{y0}" rx="{a}" ry="{b}" fill="{P}" opacity=".16"/>'
    s += arrow(X, 146, X, 4, I, 4, 1, 13)
    for k in range(5, 0, -1): x, y = at(.45 + .42 * k); s += stroke(f"M{X} {Y}L{f(x)} {f(y)}", P, 5, f(.5 - .08 * k))
    s += stroke(line([at(.45 + .1 * k) for k in range(8, 52)]), C, 4)
    x, y = at(.45); return s + arrow(X, Y, x + 4, y - 1, P, 9, 1, 22) + dot(X, Y, 13)
PICTURES["why-a-spin-goes-round"] = t()
def t():      # magnet over a superconductor: its field and that of its mirror image, so no line enters the metal
    h, G, W, H = 52, 114, 27, 12      # centre height, metal's surface, half width and half height of the magnet
    poles = [(x, y, q) for x in range(-26, 27, 4) for y, q in ((h + H, 1), (h - H, -1), (-h - H, 1), (-h + H, -1))]
    def B(x, y):
        o = [0, 0]
        for a, c, q in poles: u, v = x - a, y - c; d = u * u + v * v; o[0] += q * u / d; o[1] += q * v / d
        return o
    s = ""
    for x0 in (1.5, 5, 9.5, 14.5, 20):
        x, y, pts = x0, h + H + 1.5, []
        for _ in range(3000):
            bx, by = B(x, y); n = math.hypot(bx, by) or 1; x += .5 * bx / n; y += .5 * by / n; pts.append((x, y))
            if abs(x) > 260 or y > 260 or (abs(x) < W and abs(y - h) < H): break
        pts = pts[::7]; s += "".join(stroke(line([(120 + g * a, G - b) for a, b in pts]), P, 3.5, .8) for g in (1, -1))
    s = f'<path d="M0 {G}H240V150H0Z" fill="{P}" opacity=".28"/><ellipse cx="120" cy="{G+14}" rx="38" ry="5" fill="{I}" opacity=".25"/>' + s + stroke(f"M-4 {G}H244", P, 7)
    y = G - h
    return s + f'<path d="M{120-W} {y-H}h{2*W}v{H}H{120-W}Z" fill="{R}"/><path d="M{120-W} {y}h{2*W}v{H}H{120-W}Z" fill="{C}"/>'
PICTURES["metal-without-resistance"] = t()
def t():      # glass bends blue more than red
    col = ("#e23b2e", "#f08a1d", "#f2c21a", "#36a853", "#2f74e0", "#6b41cc"); n = len(col); e = (82, 80); s = ""
    ex = lambda k: (152 + 6.0 * k / n, 69.3 + 10.4 * k / n); far = lambda k: (244, 84 + 62 * k / n)
    for k, c in enumerate(col):
        p, q, u, v = ex(k), ex(k + 1), far(k), far(k + 1)
        s += f'<path d="M{e[0]} {e[1]}L{f(p[0])} {f(p[1])}L{f(u[0])} {f(u[1])}L{f(v[0])} {f(v[1])}L{f(q[0])} {f(q[1])}Z" fill="{c}" stroke="{c}" stroke-width=".5"/>'
    return f'<path d="M120 14L186 128H54Z" fill="{C}" opacity=".22"/>' + stroke("M-4 112L82 80", I, 6) + s + stroke("M120 14L186 128H54Z", I, 5)
PICTURES["why-glass-splits-colours"] = t()
def t():      # a whole number of waves fits round the ball
    X, Y, r, m = 120, 75, 56, 11; w = [(X + (r + 9 * math.cos(m * q)) * math.cos(q), Y + (r + 9 * math.cos(m * q)) * math.sin(q)) for q in (math.pi * k / 150 for k in range(301))]
    return f'<radialGradient id="light-in-circles-ball" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" style="stop-color:{C};stop-opacity:.25"/><stop offset="1" style="stop-color:{C};stop-opacity:.6"/></radialGradient>{glow("light-in-circles-rim", P, .5)}<circle cx="{X}" cy="{Y}" r="100" fill="url(#light-in-circles-rim)"/><circle cx="{X}" cy="{Y}" r="{r}" fill="url(#light-in-circles-ball)"/>' + stroke(line(w) + "Z", P, 5)
PICTURES["light-in-circles"] = t()
# ---- the rest, path by path, by tile-briefs.md ----
import cmath
pi = math.pi
sample = lambda g, a, b, n=80: [g(a + (b - a) * k / n) for k in range(n + 1)]
area = lambda pts, base, c=P, o=1: f'<path d="M{f(pts[0][0])} {f(base)}L{line(pts)[1:]}L{f(pts[-1][0])} {f(base)}Z" fill="{c}"' + (f' opacity="{o}"' if o != 1 else "") + "/>"
poly = lambda pts, c=P, o=1: f'<path d="{line(pts)}Z" fill="{c}"' + (f' opacity="{o}"' if o != 1 else "") + "/>"
rect = lambda x, y, w, h, c=I, o=1, r=0: f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" fill="{c}"' + (f' rx="{r}"' if r else "") + (f' opacity="{o}"' if o != 1 else "") + "/>"
curve = lambda d, c=P, w=5, h=None, ends=1, o=1: (lambda pts: stroke(line(pts[2 if ends == 2 else 0:-3]), c, w, o) + arrow(*pts[-5], *pts[-1], c, w, o, h) + (arrow(*pts[4], *pts[0], c, w, o, h) if ends == 2 else ""))(d)

def t():      # box with a mix of states 1 and 2: the lump on one side now, on the other side half a beat later
    floor, L, R_ = 128, 40, 200
    at = lambda s: sample(lambda u: (L + (R_ - L) * u, floor - 29 * (math.sin(pi * u) + s * math.sin(2 * pi * u)) ** 2), 0, 1)
    s = f'<path d="M0 0H{L}V{floor}H{R_}V0H240V150H0Z" fill="{I}" opacity=".16"/>'
    s += area(at(-1), floor, P, .18) + stroke(line(at(-1)), P, 2.5, .5, ' stroke-dasharray="5 6"') + area(at(1), floor, P, .9) + stroke(line(at(1)), P, 3)
    s += curve(sample(lambda q: (120 - 46 * math.cos(q), 33 - 20 * math.sin(q)), .2, pi - .2, 30), I, 4.5, 13, 2)
    return s + stroke(f"M{L} -4V{floor}H{R_}V-4", I, 6)
PICTURES["how-still-waves-move"] = t()
def t():      # spring: equal steps, the lowest half a step above the bottom, with its true bell
    X, bottom, d, k = 120, 142, 26, 110 / 88 ** 2      # parabola y = bottom - k x^2
    half = lambda n: math.sqrt((n + .5) * d / k); lev = lambda n: bottom - (n + .5) * d
    well = sample(lambda x: (X + x, bottom - k * x * x), -104, 104)
    s = f'<path d="{line(well)}Z" fill="{I}" opacity=".12"/>'
    s += "".join(stroke(f"M{f(X-half(n))} {f(lev(n))}H{f(X+half(n))}", I, 3, .75) for n in range(5))
    a = half(0); bell = sample(lambda x: (X + x, lev(0) - 62 * math.exp(-(x / a) ** 2)), -2.6 * a, 2.6 * a)
    return s + area(bell, lev(0), P, .85) + stroke(line(bell), P, 3.5) + stroke(line(well), I, 5)
PICTURES["a-spring-that-never-rests"] = t()
def t():      # exact solution for a flat wall: wave in, dying inside, a small wave out with the same length
    k, kap, x1, x2, mid, A = 2 * pi / 34, .046, 108, 148, 75, 30
    w = x2 - x1
    # match psi and its slope at both walls; transmitted amplitude T, inside c e^(-kap u) + d e^(kap u)
    q = 1j * k
    c_ = (1 - q / kap) / 2 * cmath.exp(kap * w); d_ = (1 + q / kap) / 2 * cmath.exp(-kap * w)      # per unit transmitted wave
    psi0, dpsi0 = c_ + d_, kap * (d_ - c_)
    inc = (psi0 + dpsi0 / q) / 2; ref = (psi0 - dpsi0 / q) / 2
    def psi(x):
        if x < x1: return (inc * cmath.exp(q * (x - x1)) + ref * cmath.exp(-q * (x - x1))) / inc
        if x > x2: return cmath.exp(q * (x - x2)) / inc
        u = x - x1; return (c_ * cmath.exp(-kap * u) + d_ * cmath.exp(kap * u)) / inc
    # pick the moment at which the wave is large where it meets the wall
    ph = -cmath.phase(psi(x1 + 2))
    peak = max(abs(psi(x)) for x in range(0, x1))
    pts = sample(lambda x: (x, mid - A * 1.55 / peak * (psi(x) * cmath.exp(1j * ph)).real), -2, 242, 260)
    s = rect(x1, -4, w, 158, I, .2) + stroke(f"M{x1} -4V154M{x2} -4V154", I, 5) + stroke(f"M0 {mid}H240", I, 1.5, .35)
    return s + stroke(line(pts), P, 5)
PICTURES["through-the-wall"] = t()
def cloud(psi, X, Y, s, n, seed, reach, power=1.0):
    """n dots drawn from |psi(x, z)|^(2*power) in a slice through the atom. x, z in Bohr radii, s pixels each, z upwards."""
    rnd = random.Random(seed); probe = [(rnd.uniform(-reach[0], reach[0]), rnd.uniform(-reach[1], reach[1])) for _ in range(4000)]
    top = max(abs(psi(x, z)) ** (2 * power) for x, z in probe + [(0, 0)]); out = []
    while len(out) < n:
        x, z = rnd.uniform(-reach[0], reach[0]), rnd.uniform(-reach[1], reach[1])
        if rnd.random() * top < abs(psi(x, z)) ** (2 * power): out.append((X + s * x, Y - s * z))
    return out

# ---- follow the atom ----
def t():      # 1s + 2p: the cloud leans up, half a beat later down, and light leaves sideways
    p1 = lambda x, z: math.exp(-math.hypot(x, z)) / math.sqrt(pi)
    p2 = lambda x, z: z * math.exp(-math.hypot(x, z) / 2) / (4 * math.sqrt(2 * pi))
    low = cloud(lambda x, z: p1(x, z) - p2(x, z), 72, 75, 10, 170, 5, (7, 8), .95)
    up = cloud(lambda x, z: p1(x, z) + p2(x, z), 72, 75, 10, 600, 6, (7, 8), .95)
    s = dots(low, P, 3.2, .22) + dots(up, P, 3.4, .85) + dot(72, 75, 4, I) + dot(72, 75 - 10 * .745, 6, R)
    return s + packet(172, 75, 0, 19, 22, 14, P, 4.5) + arrow(212, 75, 238, 75, P, 4.5, 1, 13)
PICTURES["how-atoms-make-light"] = t()
def t():      # s to p leans and shines; s to s cannot
    ball = lambda x, y, r, c=P: dot(x, y, r, c, .9)
    s = ball(30, 40, 19) + ball(30, 112, 19)
    s += arrow(58, 40, 78, 40, I, 4, 1, 10) + arrow(58, 112, 78, 112, I, 4, 1, 10)
    s += dot(108, 22, 17, P, .9) + dot(108, 58, 17, R, .9)                      # reach |cos| of a p state: two balls that touch
    s += f'<circle cx="108" cy="112" r="28" fill="{P}" opacity=".35"/>' + dot(108, 112, 13, P, .9)
    s += f'{glow("which-jumps-shine-glow", P, .45)}<circle cx="184" cy="40" r="50" fill="url(#which-jumps-shine-glow)"/>' + packet(182, 40, 0, 20, 20, 13, P, 4.5) + arrow(218, 40, 240, 40, P, 4.5, 1, 12)
    return s + stroke("M144 112H174", I, 4, .45, ' stroke-dasharray="1 9"') + stroke("M0 76H240", I, 1.5, .25)
PICTURES["which-jumps-shine"] = t()
def t():      # two to a place: the next one has to go up
    spin = lambda x, y, up, c=P: arrow(x, y if up else y - 30, x, y - 30 if up else y, c, 6, 1, 14)
    shelf = lambda x, y, w: stroke(f"M{x} {y}h{w}", I, 6)
    s = shelf(30, 138, 92) + shelf(30, 90, 92) + shelf(146, 46, 80)
    s += "".join(spin(56, y, True) + spin(96, y, False) for y in (132, 84))
    s += f'<circle cx="76" cy="31" r="25" fill="{R}" opacity=".13"/>' + spin(76, 47, True, R)
    return s + curve(sample(lambda u: (102 + 70 * u, 24 - 34 * u * (1 - u) + 2 * u), 0, 1, 30), R, 4, 12) + spin(186, 40, True, R).replace("<g>", '<g opacity=".3">')
PICTURES["no-two-alike"] = t()
def t():      # one electron shared by two nuclei, waves in step: more of it in between
    a, b = -1.0, 1.0; psi = lambda x, z: math.exp(-math.hypot(x - a, z)) + math.exp(-math.hypot(x - b, z))
    pts = cloud(psi, 120, 75, 36, 790, 3, (3.6, 2.2), 1.0)
    n = lambda x: dot(x, 75, 11, I) + f'<circle cx="{x}" cy="75" r="11" fill="none" stroke="var(--paper)" stroke-width="2"/>'
    def edge(level):          # where the wave has fallen to `level`, looking out from the middle
        out = []
        for k in range(72):
            c, s_, lo, hi = math.cos(2 * pi * k / 72), math.sin(2 * pi * k / 72), 0.0, 8.0
            for _ in range(30):
                m = (lo + hi) / 2; lo, hi = (m, hi) if psi(m * c, m * s_) > level else (lo, m)
            out.append((120 + 36 * lo * c, 75 - 36 * lo * s_))
        return out
    return poly(edge(.2), P, .16) + poly(edge(.45), P, .2) + dots(pts, P, 3.8, .8) + n(84) + n(156)
PICTURES["why-atoms-hold-together"] = t()
def t():      # half a band sloshes; a full band with a gap above it does not
    surf = sample(lambda x: (x, 80 - 9 * math.sin((x - 22) / 86 * 2.5 * pi)), 22, 108)
    s = area(surf, 136, P, .85) + stroke(line(surf), P, 3) + stroke("M22 18V136H108V18", I, 6)
    s += rect(142, 94, 76, 42, P, .85) + stroke("M142 94H218V136H142Z", I, 5)
    s += stroke("M142 16H218V58H142Z", I, 5)
    return s + arrow(46, 56, 86, 56, P, 5, 1, 13)
PICTURES["why-metal-conducts"] = t()
def band(y, left, right, c=I, o=.2, x1=78, x2=162, thick=20):
    """A band drawn as a slab: height `left` on the left, `right` on the right, a smooth slope between."""
    edge = lambda x: left if x < x1 else right if x > x2 else left + (right - left) * (1 - math.cos(pi * (x - x1) / (x2 - x1))) / 2
    top = sample(lambda x: (x, y + edge(x)), -4, 244, 62); bot = [(x, v + thick) for x, v in top]
    return poly(top + bot[::-1], c, o) + stroke(line(top), I, 3.5) + stroke(line(bot), I, 3.5)
hole = lambda x, y, r=7, c=P: f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" fill="var(--paper)" stroke="{c}" stroke-width="3.500"/>'
def t():      # forward voltage: electrons from the right meet holes on the left, fall, and each gives a photon
    s = band(12, 8, 34) + band(94, 8, 34)
    s += "".join(dot(x, 56, 7, P) for x in (178, 202, 226)) + "".join(hole(x, 112) for x in (16, 38)) + hole(92, 114)
    s += dot(92, 29, 8, P) + arrow(92, 40, 92, 100, P, 5, 1, 14)
    return s + packet(56, 72, pi, 14, 17, 11, R, 4.5) + arrow(28, 72, 3, 72, R, 4.5, 1, 12)
PICTURES["light-from-a-junction"] = t()
def t():      # light lifts an electron at the slope: it rolls down one way, the hole climbs the other
    s = band(36, 0, 40, x1=70, x2=170, thick=13) + band(108, -14, 26, x1=70, x2=170, thick=13)
    s += stroke("M119 103V62", I, 3, .55, ' stroke-dasharray="2 8"') + stroke("M122 49C144 60 158 66 200 68", P, 7) + arrow(194, 68, 224, 68, P, 7, 1, 18) + dot(120, 49, 9, P)
    s += stroke("M114 114C94 106 82 98 44 95", R, 7) + arrow(50, 95, 16, 95, R, 7, 1, 18) + hole(118, 115, 8, R)
    return s + packet(174, 14, pi * .82, 11, 17, 12, P, 4.5) + arrow(147, 30, 128, 42, P, 4.5, 1, 12)
PICTURES["a-current-from-light"] = t()
def t():      # Planck's law at three temperatures, true heights: hotter is higher and peaks at shorter waves
    u = lambda lam, T_: 0 if 14388 / (lam * T_) > 500 else lam ** -5 / math.expm1(14388 / (lam * T_))      # lam in micrometres
    top = u(2898 / 5000, 5000)
    X = lambda lam: 4 + 232 * (lam - .2) / 1.7
    s = ""
    for T_, c, fill in ((5000, "#eab208", "#ffd83d"), (4300, "#ee7d14", "#ff9a2e"), (3600, "#d9331f", "#e5432f")):
        pts = sample(lambda lam: (X(lam), 142 - 132 * u(lam, T_) / top), .12, 2.0, 90)
        s += area(pts, 142, fill, .9) + stroke(line(pts), c, 4)
    return s + stroke("M-4 143H244", I, 4)
PICTURES["why-hot-things-glow"] = t()
def t():      # one, then two, then four, all in step
    s = stroke("M7 4V146", I, 9) + stroke("M233 4V146", C, 9)
    for cx, ys in ((48, (75,)), (116, (48, 102)), (187, (21, 57, 93, 129))):
        s += "".join(packet(cx, y, 0, 12, 13, 12.5, P, 4) for y in ys)
    return s
PICTURES["light-that-copies-itself"] = t()
# ---- follow the spin ----
def t():      # a loop of current and its true field: up inside, down outside; anticlockwise seen from above, so north is on top
    R0, s_, tilt = 1.0, 52, .3
    seg = [(math.cos(a), math.sin(a), -math.sin(a), math.cos(a)) for a in (2 * pi * (k + .5) / 90 for k in range(90))]
    def B(x, z):
        bx = bz = 0.0
        for cx, cy, tx, ty in seg:                       # Biot-Savart in the plane y = 0: dl x r / r^3
            rx, ry, rz = x - cx, -cy, z; d = (rx * rx + ry * ry + rz * rz) ** 1.5
            bx += ty * rz / d; bz += (tx * ry - ty * rx) / d
        return bx, bz
    X = lambda x, z: (120 + s_ * x, 75 - s_ * z)
    def trace(x0, way):
        x, z, out = x0, 0.0, [(x0, 0.0)]
        for _ in range(700):
            bx, bz = B(x, z); n = math.hypot(bx, bz); h = .025 * way
            mx, mz = x + h / 2 * bx / n, z + h / 2 * bz / n; bx, bz = B(mx, mz); n = math.hypot(bx, bz); x += h * bx / n; z += h * bz / n; out.append((x, z))
            if abs(x) > 2.6 or abs(z) > 1.6 or (way > 0 and z < 0 and out[-2][1] >= 0) or (way < 0 and z > 0 and out[-2][1] <= 0): break
        return out
    field = stroke(f"M120 154V-4", I, 3, .7)
    for x0 in (-.56, -.26, .26, .56):
        pts = trace(x0, -1)[::-1] + trace(x0, 1)[1:]
        field += stroke(line([X(*q) for q in pts[::4] + [pts[-1]]]), I, 3, .7)
    field += "".join(arrow(x, 25 + 7, x, 25 - 7, I, 3, 1, 13) for x in (120,))
    a, b = s_ * R0, s_ * R0 * tilt
    back = stroke(f"M{f(120-a)} 75A{f(a)} {f(b)} 0 0 1 {f(120+a)} 75", P, 9, .55)
    front = stroke(f"M{f(120-a)} 75A{f(a)} {f(b)} 0 0 0 {f(120+a)} 75", P, 11)
    return back + field + front + arrow(132, 75 + b, 156, 75 + b - 1.6, P, 4, 1, 27)
PICTURES["a-current-is-a-magnet"] = t()
def t():      # even field to the right: the magnet is turned clockwise and not pulled
    s = "".join(stroke(f"M-4 {y}H244", I, 3, .4) + arrow(206, y, 230, y, I, 3, .55, 13) for y in (18, 56, 94, 132))
    a = math.radians(50); ux, uy = math.cos(a), -math.sin(a); nx, ny = -uy, ux
    q = lambda u, v: (120 + u * ux + v * nx, 75 + u * uy + v * ny)
    s += poly([q(0, -15), q(64, -15), q(64, 15), q(0, 15)], R) + poly([q(-64, -15), q(0, -15), q(0, 15), q(-64, 15)], C) + dot(120, 75, 5, "var(--paper)")
    arc = lambda a0: curve(sample(lambda g: (120 + 60 * math.cos(g), 75 + 60 * math.sin(g)), a0, a0 + 1.0, 30), P, 6.5, 19)
    return s + arc(math.radians(-32)) + arc(math.radians(148))
PICTURES["turned-or-pulled"] = t()
def t():      # Stern and Gerlach: two spots, and nothing where a little ball's spins would have smeared
    s = poly([(50, -4), (150, -4), (150, 22), (112, 22), (100, 46), (88, 22), (50, 22)], R)
    s += poly([(50, 154), (150, 154), (150, 112), (116, 112), (100, 126), (84, 112), (50, 112)], C)
    s += rect(194, 6, 26, 138, I, .14, 8) + "".join(dot(207, y, 3.2, P, .22) for y in (58, 66, 75, 84, 92))
    s += stroke("M-4 75H62", P, 8) + stroke("M62 75C110 75 140 42 207 34", P, 5.5) + stroke("M62 75C110 75 140 108 207 116", P, 5.5)
    return s + dot(207, 34, 12) + dot(207, 116, 12)
PICTURES["spin-has-two-answers"] = t()
def box(cx, cy, s_, turns):
    """A 2.0 x 1.2 x 0.5 box, turned by quarter turns about the room's axes ('x' to the right, 'y' up), seen from above and the right."""
    half = (1.0, .6, .25); faces = []
    def turn(v, axis):
        x, y, z = v
        return (x, -z, y) if axis == "x" else (z, y, -x)
    yaw, pit = math.radians(-32), math.radians(28)
    def view(v):
        x, y, z = v; x, z = x * math.cos(yaw) + z * math.sin(yaw), -x * math.sin(yaw) + z * math.cos(yaw)
        return x, y * math.cos(pit) - z * math.sin(pit), y * math.sin(pit) + z * math.cos(pit)
    out = ""
    for axis in range(3):
        for sign in (1, -1):
            u, v = [k for k in range(3) if k != axis]
            corners = []
            for du, dv in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
                c = [0, 0, 0]; c[axis] = sign * half[axis]; c[u] = du * half[u]; c[v] = dv * half[v]; corners.append(tuple(c))
            normal = tuple(sign if k == axis else 0 for k in range(3))
            for a in turns: corners = [turn(c, a) for c in corners]; normal = turn(normal, a)
            if view(normal)[2] > .01:
                pts = [(cx + s_ * view(c)[0], cy - s_ * view(c)[1]) for c in corners]
                out += poly(pts, (P, R, I)[axis], (1, 1, .8)[axis]) + stroke(line(pts) + "Z", "var(--paper)", 2)
    return out
def t():      # the same two quarter turns in the two orders
    s = box(46, 75, 32, "")
    s += arrow(84, 56, 116, 40, I, 4.5, 1, 13) + arrow(84, 94, 116, 110, I, 4.5, 1, 13)
    return s + box(178, 41, 29, "xy") + box(178, 111, 29, "yx")
PICTURES["turn-it-twice"] = t()
def t():      # a pair from one source: opposite answers, far apart
    det = lambda x, up: f'<circle cx="{x}" cy="75" r="40" fill="{I}" opacity=".13"/><circle cx="{x}" cy="75" r="40" fill="none" stroke="{I}" stroke-width="6"/>' + (arrow(x, 101, x, 47, P, 10, 1, 28) if up else arrow(x, 49, x, 103, P, 10, 1, 28))
    s = det(44, True) + det(196, False) + packet(101, 75, 0, 20, 8.5, 10, P, 4) + packet(139, 75, 0, 20, 8.5, 10, P, 4)
    return s + dot(120, 75, 8, R) + arrow(112, 122, 88, 122, I, 4, .6, 13) + arrow(128, 122, 152, 122, I, 4, .6, 13)
PICTURES["two-spins-one-answer"] = t()
def t():      # the ball of directions: the arrow, and its height on the axis
    X, Y, r, b = 120, 75, 68, 19
    th = math.radians(52); tip = (X + r * math.sin(th) * .93, Y - r * math.cos(th) + r * math.sin(th) * .12)
    s = f'<radialGradient id="the-quantum-bit-ball" cx=".36" cy=".3" r=".75"><stop offset="0" style="stop-color:{P};stop-opacity:.06"/><stop offset="1" style="stop-color:{P};stop-opacity:.34"/></radialGradient>'
    s += f'<circle cx="{X}" cy="{Y}" r="{r}" fill="url(#the-quantum-bit-ball)" stroke="{P}" stroke-width="2.500"/>'
    s += stroke(f"M{X-r} {Y}A{r} {b} 0 0 1 {X+r} {Y}", I, 2.5, .45, ' stroke-dasharray="5 7"') + stroke(f"M{X-r} {Y}A{r} {b} 0 0 0 {X+r} {Y}", I, 3, .75)
    s += stroke(f"M{X} -2V152", I, 3, .6)
    s += stroke(f"M{X} {Y}V{f(tip[1])}", P, 10, .4) + stroke(f"M{f(tip[0])} {f(tip[1])}L{X} {f(tip[1])}", I, 2.5, .7, ' stroke-dasharray="1 7"')
    return s + arrow(X, Y, tip[0], tip[1], P, 8, 1, 22) + dot(X, Y, 7)
PICTURES["the-quantum-bit"] = t()
# ---- follow the magnet ----
def ring(cx, cy, a, b, way, c=I, w=5, o=1):
    """A ring seen a little from above. way = +1: it goes anticlockwise seen from above, so its front runs to the right."""
    back = stroke(f"M{f(cx-a)} {f(cy)}A{a} {b} 0 0 1 {f(cx+a)} {f(cy)}", c, w * .6, .45 * o)
    front = stroke(f"M{f(cx-a)} {f(cy)}A{a} {b} 0 0 0 {f(cx+a)} {f(cy)}", c, w, o)
    return back + front + arrow(cx - 9 * way, cy + b, cx + 17 * way, cy + b - .5, c, 3, o, 19)
def t():      # magnet falls in copper: below it the current opposes the growing field, above it holds on (Lenz)
    s = rect(72, -4, 96, 158, P, .16) + rect(58, -4, 14, 158, P) + rect(168, -4, 14, 158, P)
    s += ring(120, 24, 46, 11, 1) + ring(120, 126, 46, 11, -1)
    s += rect(100, 50, 40, 25, R) + rect(100, 75, 40, 25, C)
    return s + arrow(208, 46, 208, 108, I, 6, 1, 20)
PICTURES["a-magnet-that-falls-slowly"] = t()
def t():      # field towards you; an electron turns anticlockwise, faster means a wider circle, same time per turn
    s = dots([(20 + 40 * i, 16 + 40 * j - 1) for i in range(6) for j in range(4)], I, 6, .4)
    x0, y0 = 108, 136      # both circles leave the same point to the right, bending upwards
    big, small = 62, 34
    s += f'<circle cx="{x0}" cy="{y0-small}" r="{small}" fill="none" stroke="{P}" stroke-width="4" opacity=".55"/><circle cx="{x0}" cy="{y0-big}" r="{big}" fill="none" stroke="{P}" stroke-width="5"/>'
    q = math.radians(-20)
    ex, ey = x0 + big * math.cos(q), (y0 - big) - big * math.sin(q)
    tx, ty = -math.sin(q), -math.cos(q)                          # anticlockwise on screen
    s += arrow(ex, ey, ex + 50 * tx, ey + 50 * ty, P, 6, 1, 18) + arrow(ex, ey, ex - 34 * math.cos(q), ey + 34 * math.sin(q), R, 6, 1, 17)
    sx, sy = x0 + small * math.cos(q), (y0 - small) - small * math.sin(q)
    return s + dot(sx, sy, 7, P, .6) + dot(ex, ey, 12)
PICTURES["a-force-that-only-turns"] = t()
def t():      # coil between two curved poles, on a split ring
    s = f'<path d="M-4 12H46Q22 66 46 120H-4Z" fill="{R}"/><path d="M244 12H194Q218 66 194 120H244Z" fill="{C}"/>'
    s += stroke("M120 -4V154", I, 4)
    top, bot, sk = 34, 96, 13
    coil = [(68, top + sk), (172, top - sk), (172, bot - sk), (68, bot + sk)]
    s += poly(coil, P, .16) + stroke(line(coil) + "Z", P, 8)
    s += stroke("M104 14Q120 24 144 17", I, 4.5) + arrow(138, 19, 158, 9, I, 4.5, 1, 14)
    s += rect(103, 116, 16, 24, P) + rect(121, 116, 16, 24, I) + rect(88, 121, 14, 14, I, .55, 2) + rect(138, 121, 14, 14, I, .55, 2)
    return s
PICTURES["one-machine-two-jobs"] = t()
def t():      # as in the lesson the magnet is below: its field crowds at the point; one thing is pushed up, one pulled down
    ax, ay = 120, 118
    s = ""
    for deg in (-72, -48, -24, 0, 24, 48, 72):
        q = math.radians(deg); ux, uy = math.sin(q), -math.cos(q)
        s += stroke(f"M{ax} {ay}Q{f(ax+55*ux)} {f(ay+55*uy)} {f(ax+170*math.sin(q*1.35))} {f(ay-170*math.cos(q*1.35))}", I, 2.5, .45)
    s += poly([(72, 154), (108, 122), (120, 114), (132, 122), (168, 154)], R)
    s += dot(120, 56, 17, P) + arrow(120, 33, 120, 3, P, 7, 1, 20)
    return s + dot(183, 77, 17, C) + arrow(167, 90, 143, 108, C, 7, 1, 19)
PICTURES["pulled-in-or-pushed-out"] = t()
def t():      # domains: neighbours agree inside each patch, walls between
    wall = lambda k: [(x0 + amp * math.sin(y / 27 + ph) + slope * (y - 75), y) for x0, amp, ph, slope in [((62, 11, .6, .22), (124, 14, 2.6, -.2), (184, 10, 4.4, .16))[k]] for y in range(-4, 164, 8)]
    walls = [[(-20, y) for y in range(-4, 164, 8)], wall(0), wall(1), wall(2), [(260, y) for y in range(-4, 164, 8)]]
    s = "".join(poly(walls[k] + walls[k + 1][::-1], P, .92 if k % 2 == 0 else .2) for k in range(4))
    for k in range(4):
        up = k % 2 == 0; c = "var(--paper)" if up else P
        for j, y in enumerate((26, 62, 98, 134)):
            for x in range(12 + (j % 2) * 13, 240, 27):
                i = min(range(len(walls[0])), key=lambda i: abs(walls[0][i][1] - y))
                if walls[k][i][0] + 9 < x < walls[k + 1][i][0] - 9: s += arrow(x, y + (12 if up else -12), x, y - (12 if up else -12), c, 4, 1, 11)
    return s + "".join(stroke(line(walls[k]), I, 4) for k in (1, 2, 3))
PICTURES["why-iron-remembers"] = t()
def t():      # spins turned from up to down: the rod must turn clockwise seen from above (Einstein and de Haas)
    s = stroke("M120 -4V20", I, 3) + rect(82, 18, 76, 136, P, .13, 14) + f'<rect x="82" y="18" width="76" height="136" rx="14" fill="none" stroke="{I}" stroke-width="5"/>'
    for j, y in enumerate((40, 67, 94)):
        for i, x in enumerate((101, 120, 139)):
            turned = (i + j) % 2 == 0
            s += arrow(x, y - 11, x, y + 11, P, 5, 1, 13) if turned else arrow(x, y + 11, x, y - 11, I, 4, .45, 12)
    s += stroke("M82 112C40 118 40 132 82 136", P, 8, .35) + stroke("M158 112C206 118 206 138 130 138", P, 9) + arrow(142, 138, 100, 137, P, 6, 1, 27)
    return s
PICTURES["flip-the-spins"] = t()
# ---- follow the light ----
def t():      # E upright, B lying flat (towards us when E is up, so that E x B points forward), in step
    x0, A, lam = 8, 58, 112
    s = stroke("M-4 75H244", I, 3, .7)
    env = lambda x: math.sin(2 * pi * (x - x0) / lam)
    E = sample(lambda x: (x, 75 - A * env(x)), x0, x0 + 2 * lam, 120)
    Bm = sample(lambda x: (x - .62 * A * env(x), 75 + .5 * A * env(x)), x0, x0 + 2 * lam, 120)
    def arrows(tip, c): return "".join(arrow(x, 75, *tip(x), c, 3, .85, 10) for x in (x0 + lam * k / 8 for k in (1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15)) if abs(env(x)) > .5)
    s += poly(Bm, C, .3) + stroke(line(Bm), C, 4.5) + arrows(lambda x: (x - .62 * A * env(x), 75 + .5 * A * env(x)), C)
    return s + poly(E, P, .3) + stroke(line(E), P, 4.5) + arrows(lambda x: (x, 75 - A * env(x)), P)
PICTURES["what-waves-in-light"] = t()
def t():      # sunlight into air: blue sent off to all sides, red goes on
    blue, red = "#2f7de8", "#e23b2e"
    s = f'<path d="M-4 118Q120 66 244 118V154H-4Z" fill="{C}" opacity=".22"/><path d="M-4 78Q120 8 244 78V118Q120 66 -4 118Z" fill="{C}" opacity=".12"/>'
    s += '<path d="M-4 132Q120 92 244 132V154H-4Z" fill="#8a6a3f"/>'
    s += dot(0, 52, 34, "#f5b50a") + stroke("M36 53L116 56", "#f5b50a", 9)
    s += stroke("M128 57L190 62", red, 7) + arrow(186, 62, 238, 66, red, 7, 1, 20)
    for deg, ln in ((-90, 40), (-142, 40), (-40, 42), (62, 34), (118, 36)):
        q = math.radians(deg); u, v = math.cos(q), math.sin(q)
        s += packet(122 + 28 * u, 56 + 28 * v, q, 7, 10, 9, blue, 3.5) + arrow(122 + 40 * u, 56 + 40 * v, 122 + (ln + 14) * u, 56 + (ln + 14) * v, blue, 3.5, 1, 11)
    return s + dot(122, 56, 8, I)
PICTURES["why-the-sky-is-blue"] = t()
def t():      # past the critical angle all of it turns back; above the surface only a glow that dies within a wavelength
    Y, lam, q = 76, 64, math.radians(54)                       # q from the upright; glass 1.5 turns everything back beyond 42 degrees
    dx, dy = math.sin(q), math.cos(q); depth = lam / (2 * pi * math.sqrt((1.5 * math.sin(q)) ** 2 - 1))
    s = rect(-4, Y, 248, 90, C, .25) + stroke(f"M-4 {Y}H244", C, 4)
    R_ = 56      # the glow's height: field squared falls by e every depth / 2
    stops = "".join(f'<stop offset="{k/8}" style="stop-color:{P};stop-opacity:{f(math.exp(-R_ * k / 8 / depth)) if k < 8 else 0}"/>' for k in range(9))
    s += f'<radialGradient id="light-that-cannot-get-out-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="{R_}" gradientTransform="translate(120 {Y}) scale(1.7 1)">{stops}</radialGradient>'
    s += f'<path d="M20 {Y}V{Y-R_}H220V{Y}Z" fill="url(#light-that-cannot-get-out-glow)"/>'
    L = 140; a = (120 - L * dx, Y + L * dy); b = (120 + L * dx, Y + L * dy)
    s += stroke(f"M{f(a[0])} {f(a[1])}L120 {Y+4}L{f(b[0])} {f(b[1])}", P, 14)
    return s + arrow(120 + 30 * dx, Y + 30 * dy + 3, 120 + 62 * dx, Y + 62 * dy + 3, P, 4, 1, 30)
PICTURES["light-that-cannot-get-out"] = t()
def t():      # a thin lens, u = 100, f = 42: the picture is upside down, v = 72, 0.72 times as tall
    X, Y, F, u, h = 130, 75, 42, 100, 54
    v = u * F / (u - F); hi = h * v / u; obj, img = (X - u, Y - h), (X + v, Y + hi)
    ray = lambda pts: stroke(line(pts), P, 3, .95)
    ext = lambda a, b, x: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))
    s = f'<path d="M{X} 4Q{X+24} 75 {X} 146Q{X-24} 75 {X} 4Z" fill="{C}" opacity=".5" stroke="{C}" stroke-width="3"/>' + stroke("M-4 75H244", I, 2, .4)
    s += ray([obj, (X, Y - h), img, ext((X, Y - h), img, 244)]) + ray([obj, img, ext(obj, img, 244)]) + ray([obj, (X, Y + hi), img, (244, Y + hi)])
    s += dot(X - F, Y, 3.5, I) + dot(X + F, Y, 3.5, I)
    return s + arrow(obj[0], Y, obj[0], obj[1] - 2, I, 8, 1, 20) + arrow(img[0], Y, img[0], img[1] + 2, I, 8, 1, 18)
PICTURES["how-a-lens-makes-a-picture"] = t()
def t():      # a gap one and a half waves wide or so: the true single-gap curve behind it
    Xw, gap, zero = 78, 15, 37                                # first dark places at +- zero
    s = "".join(stroke(f"M{x} -4V154", P, 4, .75) for x in (8, 26, 44, 62))
    I_ = lambda y: 1.0 if abs(y - 75) < 1e-6 else (math.sin(pi * (y - 75) / zero) / (pi * (y - 75) / zero)) ** 2
    s += "".join(f'<path d="M{Xw} {75-r}A{r} {r} 0 0 1 {Xw} {75+r}" fill="none" stroke="{P}" stroke-width="2.500" opacity="{f(.6 - r / 190)}"/>' for r in (20, 36, 52, 68))
    pts = sample(lambda y: (232 - 118 * I_(y), y), -4, 154, 158)
    s += f'<path d="M232 -4L{line(pts)[1:]}L232 154Z" fill="{P}"/>' + rect(232, -4, 12, 158, I, .8)
    return s + stroke(f"M{Xw} -4V{75-gap/2}M{Xw} {75+gap/2}V154", I, 10, 1, ' style="stroke-linecap:butt"')
PICTURES["squeeze-light-and-it-spreads"] = t()
def film_colour(d):
    """The colour of white light reflected by a water film d nm thick (reflected power goes as sin^2(2 pi n d / lambda))."""
    g = lambda x, m, s1, s2: math.exp(-.5 * ((x - m) / (s1 if x < m else s2)) ** 2)
    X = Y = Z = X0 = Y0 = Z0 = 0
    for lam in range(390, 721, 5):
        x = 1.056 * g(lam, 599.8, 37.9, 31) + .362 * g(lam, 442, 16, 26.7) - .065 * g(lam, 501.1, 20.4, 26.2)
        y = .821 * g(lam, 568.8, 46.9, 40.5) + .286 * g(lam, 530.9, 16.3, 31.1); z = 1.217 * g(lam, 437, 11.8, 36) + .681 * g(lam, 459, 26, 13.8)
        r = math.sin(2 * pi * 1.33 * d / lam) ** 2
        X += r * x; Y += r * y; Z += r * z; X0 += x; Y0 += y; Z0 += z
    X, Y, Z = .9505 * X / X0, Y / Y0, 1.089 * Z / Z0
    rgb = (3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z)
    gam = lambda c: 12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
    return "#" + "".join(f"{round(255 * gam(min(1, max(0, c * 1.05)))):02x}" for c in rgb)
def t():      # a film in a wire loop: thinnest (black) at the top, thicker downwards
    X, Y, r = 120, 62, 56
    stops = "".join(f'<stop offset="{f(k/48*100)}%" stop-color="{film_colour(620 * (k / 48) ** 1.25)}"/>' for k in range(49))
    s = f'<linearGradient id="colours-of-a-soap-film-bands" x1="0" y1="0" x2="0" y2="1">{stops}</linearGradient>'
    s += stroke(f"M{X} {Y+r}V156", I, 11) + f'<path d="M{X-13} {Y+r+2}H{X+13}" stroke="{I}" stroke-width="7" stroke-linecap="round"/><circle cx="{X}" cy="{Y}" r="{r}" fill="url(#colours-of-a-soap-film-bands)" stroke="{I}" stroke-width="7"/>'
    return s + stroke(f"M{X-41} {Y+8}A43 43 0 0 1 {X-20} {Y-35}", "#fff", 4, .5)
PICTURES["colours-of-a-soap-film"] = t()
def t():      # three filters at 0, 45 and 90 degrees: by Malus the beam keeps 1/2, 1/4, 1/8 of the light
    W, xs = 44, (56, 120, 184)
    s = "".join(stroke(f"M{a} 75H{b}", P, W * k, 1, ' style="stroke-linecap:butt"') for a, b, k in ((-4, 56, 1), (56, 120, .5), (120, 184, .25), (184, 244, .125)))
    for x, deg in zip(xs, (90, 45, 0)):
        r, sq, a = 58, .36, math.radians(deg); ca, sa = math.cos(a), math.sin(a)
        d = "".join(f"M{f(x + sq * (-o * sa - h * ca))} {f(75 + o * ca - h * sa)}L{f(x + sq * (-o * sa + h * ca))} {f(75 + o * ca + h * sa)}" for o in (-40, -20, 0, 20, 40) for h in [math.sqrt(r * r - o * o)])
        s += f'<ellipse cx="{x}" cy="75" rx="{f(r*sq)}" ry="{r}" fill="{C}" opacity=".28"/>' + stroke(d, I, 3) + f'<ellipse cx="{x}" cy="75" rx="{f(r*sq)}" ry="{r}" fill="none" stroke="{I}" stroke-width="4"/>'
    return s
PICTURES["a-filter-that-lets-more-through"] = t()
def t():      # a slanted crystal: one dot under it, two seen above; both rays leave parallel
    top, bot = 46, 108
    body = [(62, bot), (188, bot), (214, top), (88, top)]
    s = dot(122, 134, 11, I)
    s += stroke(f"M122 134V{bot}V{top}V30", P, 5) + stroke(f"M122 {bot}L156 {top}V30", P, 5)
    s += poly(body, C, .3) + stroke(line(body) + "Z", C, 5)
    s += stroke(f"M62 {bot}L80 {bot-12}H206L188 {bot}M80 {bot-12}L106 {top-12}M206 {bot-12}L232 {top-12}H106L88 {top}M232 {top-12}L214 {top}", C, 2, .7)
    return s + dot(122, 15, 11, I, .8) + dot(156, 15, 11, I, .8)
PICTURES["one-crystal-two-speeds"] = t()
def t():      # a Gaussian beam rising: w(z) = w0 sqrt(1 + (z/zR)^2); the bead sits just past the narrowest place
    y0, w0, zR = 98, 8, 22
    w = lambda y: w0 * math.sqrt(1 + ((y - y0) / zR) ** 2)
    side = lambda k: [(120 - k * w(y), y) for y in range(-4, 157, 8)] + [(120 + k * w(y), y) for y in range(156, -5, -8)]
    s = poly(side(2.1), P, .22) + poly(side(1.25), P, .35) + poly(side(.55), P, .7)
    s += f'<circle cx="120" cy="72" r="23" fill="{C}" opacity=".6"/><circle cx="120" cy="72" r="23" fill="none" stroke="{C}" stroke-width="5"/>' + stroke("M106 66A15 15 0 0 1 115 58", "#fff", 3.5, .8)
    return s + arrow(38, 140, 38, 88, P, 7, 1, 22) + arrow(202, 140, 202, 88, P, 7, 1, 22)
PICTURES["holding-a-bead"] = t()
# ---- follow the ring ----
def t():      # two mirrors, four half waves between them standing tall; small waves of equal height in and out
    a, b, A = 62, 178, 60
    wave = lambda s: sample(lambda x: (x, 75 - s * A * math.sin(4 * pi * (x - a) / (b - a))), a, b, 96)
    s = poly(wave(1) + wave(-1)[::-1], P, .22) + stroke(line(wave(-1)), P, 3, .45) + stroke(line(wave(1)), P, 4.5)
    for x0 in (-4, b + 5): s += stroke(line(sample(lambda x: (x, 75 - 13 * math.sin(2 * pi * (x - x0) / 40)), x0, x0 + 61, 60)), P, 4.5)
    return s + rect(a - 11, -4, 11, 158, C) + rect(b, -4, 11, 158, C) + arrow(12, 112, 44, 112, I, 4, .7, 13) + arrow(196, 112, 228, 112, I, 4, .7, 13)
PICTURES["light-between-two-mirrors"] = t()
def t():      # a fibre under a glass ring, a clear gap; at the best gap the light goes into the ring and the far end is dark
    X, Y, r, fy = 120, 62, 46, 134
    s = f'<circle cx="{X}" cy="{Y}" r="{r}" fill="none" stroke="{C}" stroke-width="22" opacity=".35"/><circle cx="{X}" cy="{Y}" r="{r+11}" fill="none" stroke="{C}" stroke-width="3"/><circle cx="{X}" cy="{Y}" r="{r-11}" fill="none" stroke="{C}" stroke-width="3"/>'
    s += stroke(f"M-4 {fy}H244", C, 15, .35) + stroke(f"M-4 {fy}H{X}", P, 6) + stroke(f"M{X} {fy}H244", P, 6, .18)
    s += f'{glow("getting-light-into-a-ring-glow", P, .9)}<ellipse cx="{X}" cy="{(Y+r+fy)//2+4}" rx="30" ry="17" fill="url(#getting-light-into-a-ring-glow)"/>'
    s += f'<circle cx="{X}" cy="{Y}" r="{r}" fill="none" stroke="{P}" stroke-width="7"/>'
    for q in (0, 180): a = math.radians(q); s += arrow(X + r * math.cos(a), Y - r * math.sin(a) + (12 if q == 0 else -12), X + r * math.cos(a), Y - r * math.sin(a) - (13 if q == 0 else -13), P, 3, 1, 21)
    return s + arrow(24, fy, 62, fy, P, 4, 1, 22)
PICTURES["getting-light-into-a-ring"] = t()
def t():      # the belt of light round the equator, a little inside the surface; the near half is the bright one
    X, Y, r = 120, 75, 68
    s = f'<radialGradient id="the-belt-of-light-ball" cx=".36" cy=".28" r=".8"><stop offset="0" style="stop-color:{C};stop-opacity:.08"/><stop offset="1" style="stop-color:{C};stop-opacity:.55"/></radialGradient><circle cx="{X}" cy="{Y}" r="{r}" fill="url(#the-belt-of-light-ball)" stroke="{C}" stroke-width="3"/>'
    a, b = r - 5, 20
    half = lambda flag: f"M{X-a} {Y}A{a} {b} 0 0 {flag} {X+a} {Y}"
    s += stroke(half(1), P, 6, .35) + stroke(half(0), P, 21, .25) + stroke(half(0), P, 10)
    return s + stroke(f"M{X-48} {Y-32}A58 58 0 0 1 {X-14} {Y-56}", "#fff", 4, .7)
PICTURES["the-belt-of-light"] = t()
def t():      # the leaning line: light in the ring against laser colour (longer waves to the right), power 4
    P0 = 4.0
    X = lambda x: 66 + 19 * x; Yv = lambda U: 140 - 126 * U
    up = [(P0 * U - math.sqrt(1 / U - 1), U) for U in (k / 400 for k in range(2, 401))]      # pushing side
    over = [(P0 * U + math.sqrt(1 / U - 1), U) for U in (1 - k / 400 for k in range(0, 399))]
    k = max(range(200), key=lambda i: over[i][0]); fold = over[k]                             # as far as the ring can follow
    low = [q for q in over[k:] if q[1] < .2]                                                  # the other stable branch
    xf = fold[0]; low = [(xf, low[0][1])] + [q for q in over if q[1] < low[0][1] and q[0] > xf]
    path = [(X(x), Yv(U)) for x, U in up + over[1:k + 1] + low if -12 < X(x) < 260]
    s = stroke(line(sample(lambda x: (X(x), Yv(1 / (1 + x * x))), -4, 9, 130)), I, 2.5, .55, ' stroke-dasharray="6 6"')
    s += area(path, 140, P, .3) + stroke(line(path), P, 5)
    return s + stroke("M-4 141H244", I, 4) + arrow(112, 122, 148, 122, P, 4.5, 1, 14)
PICTURES["a-ring-that-warms-itself"] = t()
def t():      # not in the briefs (a later lesson): one colour into a ring, evenly spaced teeth come out
    s = f'<circle cx="46" cy="58" r="27" fill="none" stroke="{C}" stroke-width="13" opacity=".4"/><circle cx="46" cy="58" r="27" fill="none" stroke="{P}" stroke-width="5"/>'
    s += stroke("M-4 101H96", C, 9, .5) + arrow(4, 101, 46, 101, P, 5, 1, 18)
    for k in range(-5, 6):
        h = 118 / math.cosh(k / 2.0) ** 1.2 + 6
        s += stroke(f"M{f(164+13.5*k)} 138V{f(138-h)}", P, 6.5 if k == 0 else 5, 1, ' style="stroke-linecap:butt"')
    return s + stroke("M88 140H244", I, 4)
PICTURES["a-ruler-made-of-light"] = t()
def t():      # seen from above: light both ways round stands still as lumps, and a speck sits on the rim at a crest
    X, Y, r, q0 = 114, 76, 54, math.radians(38)
    at = lambda q, d: (X + d * math.cos(q), Y - d * math.sin(q))
    s = f'<circle cx="{X}" cy="{Y}" r="{r+13}" fill="{C}" opacity=".16"/><circle cx="{X}" cy="{Y}" r="{r+13}" fill="none" stroke="{C}" stroke-width="3"/>'
    for k in range(16):
        q = q0 + 2 * pi * k / 16; x, y = at(q, r); turn = f(90 - math.degrees(q))
        s += f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="10" ry="12" fill="{P}" opacity=".25" transform="rotate({turn} {f(x)} {f(y)})"/><ellipse cx="{f(x)}" cy="{f(y)}" rx="7" ry="8.5" fill="{P}" transform="rotate({turn} {f(x)} {f(y)})"/>'
    x, y = at(q0, r + 15)
    return s + f'<circle cx="{f(x)}" cy="{f(y)}" r="11" fill="{I}"/>'
PICTURES["a-ring-that-feels-a-speck"] = t()
def t():      # a quake under the ground sends rings out, and they reach a house
    rings = "".join(stroke(f"M{f(62 + r * math.cos(math.radians(-88)))} {f(122 + r * math.sin(math.radians(-88)))}A{r} {r} 0 0 1 {f(62 + r * math.cos(math.radians(8)))} {f(122 + r * math.sin(math.radians(8)))}", P, 6, o) for r, o in ((30, 1), (58, .75), (86, .5)))
    star = "M" + " ".join(f"{f(62 + (7 if i % 2 else 17) * math.cos(i * pi / 8))} {f(122 + (7 if i % 2 else 17) * math.sin(i * pi / 8))}" for i in range(16)) + "Z"
    return stroke("M12 62H228", I, 6) + stroke("M158 62V36L184 16L210 36V62", I, 6) + rings + f'<path d="{star}" fill="{R}"/>'
PICTURES["what-waves-in-sound"] = t()
def t():      # a circle pulled into a leaning oval, its two directions, and the zigzag of a gauge
    ux, uy = math.cos(math.radians(-24)), math.sin(math.radians(-24))
    X, Y = 120, 75
    s = f'<circle cx="{X}" cy="{Y}" r="50" fill="none" stroke="{I}" stroke-width="3" stroke-dasharray="7 7" opacity=".6"/>'
    s += f'<ellipse cx="{X}" cy="{Y}" rx="84" ry="42" fill="{P}" opacity=".22" transform="rotate(-24 {X} {Y})"/><ellipse cx="{X}" cy="{Y}" rx="84" ry="42" fill="none" stroke="{P}" stroke-width="6" transform="rotate(-24 {X} {Y})"/>'
    s += stroke(f"M{f(X - 84 * ux)} {f(Y - 84 * uy)}L{f(X + 84 * ux)} {f(Y + 84 * uy)}M{f(X + 42 * uy)} {f(Y - 42 * ux)}L{f(X - 42 * uy)} {f(Y + 42 * ux)}", C, 3)
    return s + stroke("M96 65H144V75H96V85H144", I, 4)
PICTURES["stretch-squeeze-and-slide"] = t()
def t():      # an egg, tilted, with the round cut through its middle and the light going through
    X, Y = 120, 76
    s = f'<ellipse cx="{X}" cy="{Y}" rx="46" ry="68" fill="{P}" opacity=".16" transform="rotate(28 {X} {Y})"/><ellipse cx="{X}" cy="{Y}" rx="46" ry="68" fill="none" stroke="{P}" stroke-width="5" transform="rotate(28 {X} {Y})"/>'
    s += f'<ellipse cx="{X}" cy="{Y}" rx="52" ry="20" fill="{C}" opacity=".35"/><ellipse cx="{X}" cy="{Y}" rx="52" ry="20" fill="none" stroke="{C}" stroke-width="5"/>'
    return s + stroke(f"M{X} 146V{Y}M{X} 56V8M{X - 11} 22L{X} 8L{X + 11} 22", I, 6)
PICTURES["three-speeds-in-one-crystal"] = t()
def t():      # a bent bar between filters: coloured stripes, dark along the middle
    bend = lambda y, col, w: stroke(f"M20 {y + 16}Q120 {y - 20} 220 {y + 16}", col, w)
    s = bend(42, C, 14) + bend(58, P, 14) + bend(74, I, 8) + bend(90, P, 14) + bend(106, R, 14)
    return s + stroke("M20 44V136M220 44V136", I, 10)
PICTURES["squeezed-plastic-shows-colours"] = t()
def t():      # the table of a cube crystal: three colours, the rest empty
    s = ""
    for i in range(6):
        for j in range(6):
            x, y = 57 + 21 * j, 12 + 21 * i
            col = (P if i == j else C) if i < 3 and j < 3 else (R if i == j else None)
            box = f"M{x + 2} {y + 2}h17v17h-17Z"
            s += f'<path d="{box}" fill="{col}"/>' if col else stroke(box, I, 1)
    return s
PICTURES["how-few-numbers-a-crystal-needs"] = t()
def t():      # stripes of sound, a beam in, a straight beam and a bent one out
    s = "".join(stroke(f"M84 {y}H156", P, 7) for y in (26, 50, 74, 98, 122))
    return s + stroke("M14 44L120 74L226 104", R, 6) + stroke("M120 74L226 40", R, 6)
PICTURES["sound-that-bends-light"] = t()
def t():      # stripes of sound split a beam: the bent part comes on and off
    s = "".join(stroke(f"M84 {y}H156", P, 7) for y in (18, 40, 62, 84))
    s += stroke("M14 34L120 56L226 80", R, 6) + stroke("M120 56L226 14", R, 9, 1, ' stroke-dasharray="14 16"')
    return s + stroke("M20 136H58V110H96V136H134V110H172V136H220", C, 7)
PICTURES["light-switched-by-sound"] = t()
def t():      # a fibre with uneven spots, a flash coming back, and a walker above
    s = stroke("M16 94H224", I, 5) + stroke("M16 126H224", I, 5)
    s += "".join(stroke(f"M{x} {y}h2", P, 9) for x, y in ((52, 108), (88, 114), (120, 104), (150, 112), (196, 107)))
    return s + stroke("M150 68H62", R, 8) + stroke("M84 50L58 68L84 86", R, 8) + stroke("M180 16v40M162 72l18-16 18 16M166 34h28", I, 6)
PICTURES["a-fibre-that-listens"] = t()
def t():      # two peaks along a noisy line, one strong and one weak
    s = stroke("M16 110L34 106L46 113L58 108L64 24H96L102 110L116 104L130 114L142 108L150 72H174L180 112L194 106L208 113L224 108", P, 7)
    return s + stroke("M16 132H224", I, 4) + stroke("M70 143H92", R, 8)
PICTURES["how-well-a-fibre-hears"] = t()
def t():      # a flash on a drop, and the sound leaving it
    s = stroke("M82 12L104 48M120 8V44M158 12L136 48", R, 7)
    s += stroke("M120 66a24 24 0 1 0 .1 0z", R, 8)
    s += stroke("M80 66Q58 92 80 118M160 66Q182 92 160 118", P, 7) + stroke("M54 52Q22 92 54 132M186 52Q218 92 186 132", P, 5)
    return s + stroke("M30 138H90l12-10 16 14 14-4H214", I, 4)
PICTURES["light-you-can-hear"] = t()
def t():      # arcs from three sides crossing at one vessel
    s = stroke("M46 26Q112 62 124 138", P, 6) + stroke("M24 88Q120 96 204 56", P, 6) + stroke("M64 140Q114 72 190 22", P, 6)
    s += stroke("M113 80a9 9 0 1 0 .1 0z", R, 12)
    return s + "".join(stroke(f"M{x} {y}h12", I, 12) for x, y in ((28, 16), (10, 88), (48, 140)))
PICTURES["seeing-blood-with-sound"] = t()
def t():      # stripes of sound, light in and an echo back
    s = "".join(stroke(f"M{x} 22V128", P, 8) for x in (110, 140, 170, 200))
    s += stroke("M14 52q10 -18 20 0t20 0t20 0", R, 8) + stroke("M74 52l-12 -9M74 52l-12 9", R, 8)
    return s + stroke("M94 104q-10 -18 -20 0t-20 0t-20 0", C, 8) + stroke("M34 104l12 -9M34 104l12 9", C, 8)
PICTURES["light-that-bounces-off-sound"] = t()
def t():      # a loop with stripes of sound in it
    s = stroke("M120 18a57 57 0 1 1 -.1 0", P, 8) + "".join(stroke(f"M{x} 58v34", C, 10) for x in (98, 120, 142))
    return s + stroke("M120 18l-15 -11M120 18l-15 11", R, 8) + stroke("M120 132l15 -11M120 132l15 11", I, 8)
PICTURES["light-that-makes-its-own-sound"] = t()
def t():      # dots thinning out on their way through a block
    s = stroke("M60 14h120v122h-120Z", I, 7)
    for y, xs in ((34, (78, 100, 122, 144, 166)), (62, (84, 118, 140, 162)), (90, (96, 134)), (118, (118,))):
        s += "".join(stroke(f"M{x} {y}h.1", R, 16) for x in xs)
    return s
PICTURES["how-a-material-swallows-light"] = t()
def t():      # a steady wave and one whose beat wanders
    a = [(x, 46 + 24 * math.sin(x / 11)) for x in range(20, 222, 3)]
    b = [(x, 108 + 24 * math.sin(x / 11 + (0 if x < 80 else 2.2 if x < 150 else -1.4))) for x in range(20, 222, 3)]
    return stroke(line(a), P, 7) + stroke(line(b), R, 7)
PICTURES["how-long-light-remembers"] = t()
def t():      # a straight swing in, a crystal sheet, a circle out
    s = stroke("M46 40V110M34 52l12-14 12 14M34 98l12 14 12-14", R, 7)
    s += stroke("M104 22h32v106h-32Z", C, 8) + stroke("M192 39a36 36 0 1 0 .1 0z", P, 8)
    return s + stroke("M64 75H96M144 75H148", I, 6)
PICTURES["crystals-that-turn-light"] = t()
def t():      # two arms of light with a metal strip between them
    s = stroke("M16 75H60L90 42H150L180 75H224", R, 7) + stroke("M60 75L90 108H150L180 75", R, 7)
    return s + stroke("M94 75H146", P, 16) + stroke("M120 75V136", P, 6)
PICTURES["a-voltage-that-switches-light"] = t()
def t():      # an arrow through a ring, and one stopped on the way back
    s = stroke("M24 52H200M178 38l24 14-24 14", R, 8) + stroke("M108 20a14 32 0 1 0 .1 0z", P, 9)
    return s + stroke("M216 106H136M156 94l-22 12 22 12", R, 8) + stroke("M108 84v44", I, 12)
PICTURES["a-one-way-street-for-light"] = t()
def t():      # two slow waves in, one fast wave out
    w = lambda x0, y, n, a: line([(x0 + i, y - a * math.sin(n * i / 80 * 2 * math.pi)) for i in range(0, 81, 2)])
    s = stroke(w(16, 48, 2, 16), R, 7) + stroke(w(16, 102, 2, 16), R, 7)
    return s + stroke("M106 34h28v82h-28Z", I, 7) + stroke(w(144, 75, 4, 22), "#2fae4e", 7)      # green light
PICTURES["two-reds-make-a-green"] = t()
def t():      # arrows that curl round, and arrows that line up
    pts, x, y = [(46, 120)], 46, 120
    for i in range(9):
        a = i * 0.7; x += 20 * math.cos(a); y -= 20 * math.sin(a); pts.append((x, y))
    return stroke(line(pts), R, 8) + stroke("M108 122L208 30M184 32h24v24", P, 9)
PICTURES["keeping-in-step"] = t()
def t():      # many thin lines under one wide bell
    s = "".join(stroke(f"M{x} 128V{y}", I, 5) for x, y in ((66, 108), (90, 78), (120, 62), (150, 78), (174, 108)))
    s += stroke(line([(x, 128 - 112 * math.exp(-((x - 120) / 48) ** 2)) for x in range(16, 226, 4)]), P, 8)
    return s + stroke("M16 132H224", I, 5)
PICTURES["why-a-line-is-never-sharp"] = t()
def t():      # a bell of gain, a line of loss, and the comb teeth that rise above it
    g = lambda x: 132 - 116 * math.exp(-((x - 120) / 62) ** 2)
    s = "".join(stroke(f"M{x} 132V{f(g(x))}", P, 9) for x in (80, 120, 160)) + "".join(stroke(f"M{x} 132V118", I, 6) for x in (40, 200))
    return s + stroke(line([(x, g(x)) for x in range(16, 226, 4)]), R, 6) + stroke("M16 86H224", I, 5, 1, ' stroke-dasharray="14 10"') + stroke("M16 134H224", I, 4)
PICTURES["which-colours-a-laser-picks"] = t()
def t():      # a glass tube between two mirrors, small helium and large neon atoms, a red beam out
    s = stroke("M40 75H190", R, 8) + stroke("M190 75H236", R, 12)
    s += stroke("M46 45H184M46 105H184", I, 5) + stroke("M30 30V120M196 30V120", I, 13)
    s += "".join(stroke(f"M{x} {y}h0.1", P, 15) for x, y in ((66, 62), (98, 92), (128, 60), (162, 90))) + "".join(stroke(f"M{x} {y}h0.1", R, 26) for x, y in ((80, 88), (146, 66)))
    return s
PICTURES["a-laser-in-a-tube-of-gas"] = t()
def t():      # a rod between mirrors, a raised shutter, one tall narrow pulse
    s = stroke("M52 112H148", P, 20) + stroke("M36 90V134M186 90V134", I, 11) + stroke("M164 66V92", I, 11)
    s += stroke(line([(x, 70 - 56 * math.exp(-((x - 88) / 9) ** 2)) for x in range(36, 190, 2)]), R, 5)
    return s + stroke("M192 112H228", R, 9) + stroke("M36 70H190", I, 3, 0.35)
PICTURES["one-giant-flash"] = t()
def t():      # three waves with crests together above, one tall narrow peak below
    s = "".join(stroke(line([(x, y - 11 * math.cos((x - 120) / f)) for x in range(16, 226, 3)]), c, 4) for y, f, c in ((20, 9.0, R), (46, 7.5, P), (72, 6.2, C)))
    return s + stroke(line([(x, 140 - 56 * math.exp(-((x - 120) / 9) ** 2) - 3 * abs(math.sin((x - 120) / 7))) for x in range(16, 226, 2)]), R, 5)
PICTURES["the-shortest-flash"] = t()
def t():      # two layers of a chip on its block, light running between the ends and out as a widening beam
    s = stroke("M24 118H152", I, 22) + stroke("M36 66H140", P, 22) + stroke("M36 90H140", C, 22)
    s += stroke("M36 46V108M140 46V108", I, 8)
    s += stroke(line([(x, 78 + 9 * math.sin(x / 7)) for x in range(42, 136, 2)]), R, 5)
    return s + stroke("M146 78L228 44M146 78L228 112M146 78H228", R, 5)
PICTURES["a-laser-on-a-chip"] = t()
def t():      # three layers, charges in the thin middle one, the light's hump across it
    s = stroke("M20 34H150M20 116H150", P, 34, 0.45) + stroke("M20 75H150", R, 20, 0.55)
    s += "".join(stroke(f"M{x} 75h0.1", I, 13) for x in (44, 76, 108, 138))
    return s + stroke(line([(166 + 60 * math.exp(-((y - 75) / 26) ** 2), y) for y in range(14, 138, 2)]), R, 6) + stroke("M166 14V136", I, 4)
PICTURES["light-held-in-a-sandwich"] = t()
def t():      # a cable cut open, charged behind a front that runs to the right
    s = stroke("M16 34H224M16 116H224", I, 9) + stroke("M16 75H224", P, 13)
    s += "".join(stroke(f"M{x} 66V46M{x} 84V104", C, 6) for x in (34, 62, 90, 118))
    return s + stroke("M140 22V128", R, 6, 1, ' stroke-dasharray="12 8"') + stroke("M150 56H200M184 44L204 56L184 68", R, 6)
PICTURES["a-wave-on-a-wire"] = t()
def t():      # a pulse going right to a cut end, and its echo on the way back
    s = stroke("M14 116H196", I, 7) + stroke("M196 30V128", C, 5, 1, ' stroke-dasharray="8 8"')
    s += stroke("M30 112C52 112 52 44 70 44S88 112 110 112", R, 6) + stroke("M118 112C136 112 136 70 150 70S164 112 182 112", P, 5)
    return s + stroke("M46 26H94M80 16L96 26L80 36", R, 5) + stroke("M178 48H130M144 38L128 48L144 58", P, 5)
PICTURES["echoes-in-a-cable"] = t()
def t():      # the swing along a line with its echo: lobes and still places
    lobe = lambda sign: line([(20 + 2 * i, 75 + sign * 46 * abs(math.sin(math.pi * i / 30))) for i in range(91)])
    s = stroke("M20 75H200", I, 4) + stroke(lobe(-1), R, 6) + stroke(lobe(1), P, 4, .55)
    for k in range(4): s += dot(20 + 60 * k, 75, 8, C)
    return s + stroke("M212 46V104", I, 8)
PICTURES["waves-that-stand-on-a-line"] = t()
def t():      # two joints, two echoes half a wave apart
    s = stroke("M20 108H84", I, 6) + stroke("M84 108H148", C, 14) + stroke("M148 108H220", I, 22)
    wave = lambda y, sign: line([(30 + i, y + sign * 18 * math.sin(2 * math.pi * i / 72)) for i in range(0, 145, 3)])
    return s + stroke(wave(40, 1), R, 5) + stroke(wave(40, -1), P, 5)
PICTURES["getting-all-the-power-across"] = t()
def t():      # one step on three cables: sharp, spread, settled
    s = stroke("M16 126H224", I, 4) + stroke("M16 30H96V126", P, 5)
    s += stroke(line([(16 + 4 * i, 126 - 96 * math.erfc(4 * i / 110)) for i in range(53)]), R, 6)
    return s + stroke("M16 30L224 126", C, 4)
PICTURES["settle-spread-or-travel"] = t()
def t():      # a plucked corner and the round waves that build it
    wave = lambda n, a, y: line([(20 + 4 * i, y - a * math.sin(n * math.pi * i / 50)) for i in range(51)])
    s = stroke("M20 70L60 14L220 70", I, 6) + stroke(line([(20 + 4 * i, 70 - sum(2 * math.sin(n * math.pi * .2) / (n * n * math.pi ** 2 * .16) * math.sin(n * math.pi * i / 50) for n in (1, 2, 3)) * 56) for i in range(51)]), R, 4)
    return s + stroke(wave(1, 26, 122), P, 4) + stroke(wave(2, 14, 122), C, 4)
PICTURES["any-shape-from-simple-shapes"] = t()
def t():      # round waves leave a source and arrive nearly straight
    s = dot(26, 75, 8, I)
    for r in (30, 56, 84, 116):
        s += stroke(line([(26 + r * math.cos(a / 20), 75 + r * math.sin(a / 20)) for a in range(-14, 15)]), R, 4)
    return s + stroke("M178 20Q186 75 178 130", R, 4) + stroke("M208 20V130", R, 5) + stroke("M224 20V130", C, 3, .6)
PICTURES["waves-in-every-direction"] = t()
def t():      # light meets a surface: most goes through, some comes back
    s = f'<rect y="86" width="240" height="64" fill="{C}" opacity=".18"/>' + stroke("M0 86H240", I, 4)
    s += stroke("M38 16L118 86", P, 8) + stroke("M118 86L198 16", R, 3) + stroke("M118 86L160 150", P, 7)
    return s + stroke("M118 20V140", I, 2, .5, ' stroke-dasharray="4 7"')
PICTURES["how-much-comes-back"] = t()
def t():      # a short wave runs through a pipe, a long one dies at its mouth
    s = stroke("M10 34H230", I, 6) + stroke("M10 116H230", I, 6)
    s += stroke(line([(18 + i, 58 - 16 * math.sin(2 * math.pi * i / 48)) for i in range(0, 205, 3)]), R, 4)
    return s + stroke(line([(18 + i, 92 - 22 * math.exp(-i / 34) * math.cos(2 * math.pi * i / 150)) for i in range(0, 205, 4)]), C, 5)
PICTURES["waves-in-a-metal-pipe"] = t()
def t():      # three fibre ends: one round spot, two lobes, four lobes
    s = ""
    for x in (50, 120, 190):
        s += stroke(f"M{x-30} 75a30 30 0 1 0 60 0a30 30 0 1 0 -60 0", I, 5)
    s += dot(50, 75, 14, R) + dot(108, 75, 9, C) + dot(132, 75, 9, C)
    return s + dot(178, 63, 7, P) + dot(202, 63, 7, P) + dot(178, 87, 7, P) + dot(202, 87, 7, P)
PICTURES["shapes-that-travel"] = t()
def t():      # a narrow flash, and the same flash later: low, wide, its colours apart
    s = stroke("M12 124H228", I, 4)
    s += stroke(line([(18 + i, 124 - 96 * math.exp(-((i - 28) / 10) ** 2)) for i in range(0, 58, 2)]), I, 6)
    wide = lambda a, b: line([(i, 124 - 42 * math.exp(-((i - 158) / 40) ** 2)) for i in range(a, b + 1, 4)])
    return s + stroke(wide(94, 138), C, 7) + stroke(wide(138, 178), P, 7) + stroke(wide(178, 222), R, 7)
PICTURES["why-pulses-spread"] = t()
def t():      # a low wide flash with its colours apart, then a narrow tall one
    s = stroke("M12 124H228", I, 4)
    wide = lambda a, b: line([(i, 124 - 42 * math.exp(-((i - 72) / 36) ** 2)) for i in range(a, b + 1, 4)])
    s += stroke(wide(14, 56), C, 7) + stroke(wide(56, 92), P, 7) + stroke(wide(92, 134), R, 7)
    return s + stroke(line([(148 + i, 124 - 96 * math.exp(-((i - 34) / 11) ** 2)) for i in range(0, 70, 2)]), I, 6)
PICTURES["putting-a-pulse-back-together"] = t()
def t():      # light that fades along a fibre, some of it thrown aside
    s = stroke("M14 75H86", R, 12) + stroke("M86 75H158", R, 8) + stroke("M158 75H228", R, 4)
    for x, up in ((48, -1), (78, 1), (112, -1), (146, 1), (182, -1)):
        s += stroke(f"M{x} {75 + 14 * up}l16 {30 * up}", R, 4)
    return s + stroke("M14 62H228", I, 3) + stroke("M14 88H228", I, 3)
PICTURES["how-far-light-can-go"] = t()
def t():      # an eye pattern: flashes laid on top of each other
    def path(a, b):
        return "M14 " + str(a) + "C50 " + str(a) + " 50 " + str(b) + " 86 " + str(b) + "H156C192 " + str(b) + " 192 " + str(a) + " 228 " + str(a)
    s = stroke("M14 34H228", I, 4) + stroke("M14 116H228", I, 4)
    s += stroke(path(34, 116), R, 4) + stroke(path(116, 34), R, 4)
    return s + stroke("M121 44V106", I, 3)
PICTURES["how-many-bits-fit"] = t()
def t():      # a thin wave goes into a coil of fibre and comes out tall
    def wave(x0, x1, a):
        return line([(x0 + i, 75 + a * math.sin(i / 7.0)) for i in range(int(x1 - x0) + 1)])
    s = stroke(wave(10, 80, 8), R, 4) + stroke(wave(164, 232, 40), R, 4)
    for x in (108, 122, 136):
        s += f'<circle cx="{x}" cy="75" r="30" fill="none" stroke="{I}" stroke-width="4"/>'
    return s + dot(122, 130, 9, P)
PICTURES["a-fibre-that-feeds-the-light"] = t()
def t():      # a straight aerial and the waves leaving it
    s = stroke("M121 22V68", I, 6) + stroke("M121 82V128", I, 6)
    for r, c in ((30, R), (58, C), (86, R)):
        dx, dy = r * math.cos(0.6), r * math.sin(0.6)
        for side in (1, -1):
            s += stroke(f"M{121 + side * dx:.0f} {75 - dy:.0f}A{r} {r} 0 0 {1 if side > 0 else 0} {121 + side * dx:.0f} {75 + dy:.0f}", c, 4)
    return s
PICTURES["how-a-wire-sends-radio"] = t()
def t():      # a row of aerials and a slanted front
    s = ""
    for i in range(5):
        x = 44 + i * 38
        s += dot(x, 120, 7, I) + stroke(f"M{x} 120V{112 - 14 * i}", C, 4)
    return s + stroke("M28 116L216 46", R, 5) + stroke("M28 80L216 10", R, 3)
PICTURES["many-antennas-one-beam"] = t()
def t():      # a circle, a level line and two smaller circles touching at the right edge
    def o(x, r, c, w):
        return stroke(f"M{x - r} 75a{r} {r} 0 1 0 {2 * r} 0a{r} {r} 0 1 0 {-2 * r} 0", c, w)
    return o(120, 68, I, 5) + stroke("M52 75H188", I, 3) + o(144, 44, R, 4) + o(164, 24, C, 4) + dot(120, 75, 8, I)
PICTURES["how-to-use-a-smith-chart"] = t()
def t():      # a bar, an arrow, a pointed bracket
    return (stroke("M62 28V122", I, 7) + stroke("M92 108L146 46", R, 7) + stroke("M120 46H146V72", R, 7)
            + stroke("M164 28L194 75L164 122", I, 7))
PICTURES["a-name-for-a-state"] = t()
def t():      # four boxes, lettered s, p, d, f
    box = "".join(stroke(f"M{x} 50h44v52h-44z", I, 4) for x in (20, 72, 124, 176))
    s = stroke("M50 66C44 61 34 63 35 70C36 77 50 75 50 83C50 90 40 91 34 86", R, 5)
    p = stroke("M86 64V98M86 68C106 60 110 90 86 84", R, 5)
    d = stroke("M154 54V88M154 72C134 62 130 94 154 85", R, 5)
    f = stroke("M206 59C196 52 194 62 194 70V94M184 72H206", R, 5)
    return box + s + p + d + f
PICTURES["an-address-for-every-electron"] = t()
def t():      # a particle turned back by a nucleus, and one that only bends
    return (stroke("M12 66H104Q132 66 126 60Q116 50 12 34", C, 4) + stroke("M12 120C110 120 150 112 228 70", C, 4) +
            dot(162, 62, 17, P) + dot(12, 66, 6, C))
PICTURES["something-hard-in-the-middle"] = t()
def t():      # a tight heap of parts
    r, red = 17, P
    return "".join(dot(x, y, r, red) for x, y in ((104, 52), (136, 60), (120, 104), (90, 84))) + "".join(
        stroke(f"M{x-r} {y}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 {-2*r} 0Z", I, 4) for x, y in ((120, 78), (150, 90), (108, 26), (144, 30)))
PICTURES["the-glue-in-the-middle"] = t()
def t():      # a tipped balance: parts on the low pan, one atom on the high pan
    return (stroke("M120 50V128M92 130H148", I, 6) + stroke("M34 66L206 34", I, 6) + stroke("M34 66L12 108H56ZM206 34L184 76H228Z", C, 3) +
            dot(24, 97, 9, P) + dot(44, 97, 9, P) + dot(34, 82, 9, P) + dot(206, 64, 11, P))
PICTURES["lighter-than-its-parts"] = t()
def t():      # a box of atoms, half of them changed
    import random
    r = random.Random(4); gone = set(r.sample(range(28), 14))
    return "".join((stroke(f"M{x-10} {y}a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z", I, 3) if i in gone else dot(x, y, 11, P))
                   for i, (x, y) in enumerate((36 + 28 * c, 33 + 28 * d) for d in range(4) for c in range(7)))
PICTURES["nobody-knows-which-one-is-next"] = t()
def t():      # one source, three ways
    return (stroke("M45 75Q120 68 205 42", C, 4) + stroke("M45 75h160", I, 3) + stroke("M45 75Q125 82 165 128", P, 5)
            + stroke("M135 24v102", I, 4) + dot(40, 75, 14, P))
PICTURES["three-ways-to-fall-apart"] = t()
