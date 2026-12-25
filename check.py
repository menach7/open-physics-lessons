"""Work out again the numbers quoted in the lessons, then check the structure of every lesson and the links.

Run:  python3 check.py          (needs only Python; if Node is installed the figure code is checked too)
      python3 check.py links    also opens every outside link
"""
import math, pathlib, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

h, hbar, c, e, me, kB, mu0 = 6.62607e-34, 1.054572e-34, 2.997925e8, 1.602177e-19, 9.10938e-31, 1.380649e-23, 4e-7 * math.pi
muB, pi, deg = e * hbar / 2 / me, math.pi, math.pi / 180
bad = 0


def say(what, got, quoted, tol=0.02):
    global bad
    ok = abs(got - quoted) <= tol * abs(quoted)
    bad += not ok
    print(f"{'ok ' if ok else 'BAD'} {what}: {got:.4g} (lesson says {quoted})")


def integral(f, a, b, n=4000):
    d = (b - a) / n
    return sum(f(a + (i + 0.5) * d) for i in range(n)) * d


# which-jumps-shine
S = {"s": lambda x: 0.5**0.5, "p0": lambda x: 1.5**0.5 * x, "p1": lambda x: (0.75 * (1 - x * x)) ** 0.5, "d0": lambda x: (5 / 8) ** 0.5 * (3 * x * x - 1),
     "d1": lambda x: (15 / 4 * (1 - x * x)) ** 0.5 * x, "d2": lambda x: (15 / 16) ** 0.5 * (1 - x * x)}
for a, b, q in [("s", "p0", 0.577), ("p0", "d0", 0.52), ("p1", "d1", 0.45)]:
    say(f"{a}+{b} up and down", integral(lambda x: S[a](x) * S[b](x) * x, -1, 1), q)
for a, b, q in [("s", "p1", 0.408), ("p0", "d1", 0.32), ("p1", "d0", 0.18), ("p1", "d2", 0.45)]:
    say(f"{a}+{b} round", abs(integral(lambda x: S[a](x) * S[b](x) * (1 - x * x) ** 0.5, -1, 1)) / 2, q)
say("1s to 2p distance (Bohr radii)", integral(lambda r: 2 * math.exp(-r) * r / 24**0.5 * math.exp(-r / 2) * r**3, 0, 60), 1.290)
say("2s+2p lean (Bohr radii)", abs(integral(lambda r: (1 - r / 2) / 2**0.5 * math.exp(-r / 2) * r / 24**0.5 * math.exp(-r / 2) * r**3, 0, 80)) / 3**0.5, 3.0)
say("CO line (mm)", c / 115.27e9 * 1e3, 2.6)
# why-metal-conducts
say("effective mass", hbar**2 / (2 * e * 0.3e-9**2) / me, 0.42)
say("2kT at 300 K (eV)", 2 * kB * 300 / e, 0.0517)
say("silicon share, power of ten", 1.12 * e / (2 * kB * 300) / math.log(10), 9.4)
say("diamond share, power of ten", 5.5 * e / (2 * kB * 300) / math.log(10), 46)
say("silicon 300 to 400 K, at least", math.exp(1.12 * e / 2 / kB * (1 / 300 - 1 / 400)), 225)
# a-current-is-a-magnet, turned-or-pulled
say("far rule at 4 radii", (1 + 1 / 16) ** -1.5, 0.913)
say("disc magnet at its face (T)", 1.3 / 2 / 2**0.5, 0.46)
say("Bohr magneton", muB, 9.27e-24)
V = pi * 0.005**2 * 0.005; m = 1.3 / mu0 * V
say("moment of the disc", m, 0.41); say("torque of the Earth", m * 50e-6, 2e-5, 0.05); say("change of the Earth's field", 3 * 50e-6 / 6.371e6, 2.4e-11)
say("weight over pull (billions)", V * 7500 * 9.81 / (m * 2.35e-11) / 1e9, 3, 0.05)
# spin-has-two-answers, why-a-spin-goes-round, turn-it-twice
t = 0.035 / 550; say("Stern-Gerlach shift (mm)", 0.5 * muB * 1000 / 1.79e-25 * t * t * 1e3, 0.1, 0.1)
say("proton at 3 T (MHz)", 3 * 42.577, 127.7)
def leftover(a):                                                  # angle of Rx Rz (Rz Rx)^-1
    C, D = math.cos(a), math.sin(a); z = [[C, -D, 0], [D, C, 0], [0, 0, 1]]; x = [[1, 0, 0], [0, C, -D], [0, D, C]]
    mul = lambda A, B: [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
    A, B = mul(x, z), mul(z, x); return math.acos((sum(A[i][j] * B[i][j] for i in range(3) for j in range(3)) - 1) / 2)
say("two turns of 90 degrees", leftover(90 * deg) / deg, 120); say("two turns of 10 degrees", leftover(10 * deg) / deg, 1.7, 0.03)
# why-iron-remembers, flip-the-spins
mi = 2.2 * muB; say("neighbour energy (K)", mu0 * mi**2 / (2 * pi * 0.25e-9**3) / kB, 0.4, 0.05); say("field to replace exchange (T)", kB * 1043 / mi, 700)
say("Curie temperature of the sheet", 2 / math.log(1 + 2**0.5), 2.269)
g = 1.92 * e / 2 / me; w = 4 * 1.7e6 / (g * 7870 * 1e-6)
say("rod (rad/s)", w, 5.1e-3); say("rod (degrees/s)", w / deg, 0.29); say("a whole turn (minutes)", 2 * pi / w / 60, 20, 0.05); say("field from 100 turns/s", 200 * pi / g, 3.7e-9); say("share going round", 2 / 1.92 - 1, 0.04, 0.05)
# why-glass-splits-colours, light-that-cannot-get-out
least = lambda n: 2 * math.asin(n / 2) / deg - 60
say("least bend, acrylic", least(1.4918), 36.5); say("least bend, water", least(1.333), 23.6)
spread = 0.0086 / math.cos((60 + least(1.4918)) / 2 * deg); say("spread (mm at 1 m)", spread * 1e3, 13)
glass = lambda l: math.sqrt(1 + 1.263 * l * l / (l * l - 1e4))
bk7 = lambda l: math.sqrt(1 + sum(B * l * l / (l * l - C) for B, C in [(1.03961212, 0.00600069867), (0.231792344, 0.0200179144), (1.01046945, 103.560653)]))
say("one-spring glass, worst error (thousandths)", 1e3 * max(abs(glass(l) - bk7(l / 1000)) for l in range(400, 701, 10)), 1.0, 0.5)
for n, q in [(1.5, 41.8), (1.333, 48.6), (2.42, 24.4)]: say(f"critical angle, n = {n}", math.asin(1 / n) / deg, q)
b = 0.125**0.5; a = 1.125**0.5; T = lambda d: 1 / (1 + ((a * a + b * b) / (2 * a * b) * math.sinh(2 * pi * b * d / 633)) ** 2)
say("reach outside (nm)", 633 / (2 * pi * b), 285); say("gap 100 nm", T(100), 0.74); say("gap 633 nm", T(633), 0.017)
say("fibre limit", math.asin(1.445 / 1.45) / deg, 85.2)
# light-in-circles
L = 2 * pi * 50e-6; tau = 1e8 * 1.55e-6 / (2 * pi * c)
say("85 percent of the wave height, as a share of the power", 0.85 ** 2, 0.72, 0.01)
# education audit, batch E2
say("decay in a wall 1 eV too high, per nm", math.sqrt(2 * 9.109e-31 * 1.602e-19) / 1.0546e-34 / 1e9, 5.12, 0.002)
say("chance 4x^2 e^-2x added over all x", sum(4 * x * x * math.exp(-2 * x) * 0.001 for x in (i * 0.001 for i in range(40000))), 1, 0.001)
say("longest wave silicon takes in, nm", 1239.8 / 1.12, 1107, 0.001)
# education audit, batch E3: a-ruler-made-of-light, fig 2: the stretch starts at line 19 and is twice as wide at 1.3 kHz, not at 1.4
say("comb stretch at 5 kHz, lines each side", math.floor(math.sqrt(1.934e6 / 5000)), 19, 0)
say("comb stretch at 1.3 kHz, twice the start", math.floor(math.sqrt(1.934e6 / 1300)), 38, 0)
say("comb stretch at 1.4 kHz, not yet twice", math.floor(math.sqrt(1.934e6 / 1400)), 37, 0)
# education audit, batch E4: the bridges in the maths
say("C of silica from its p numbers, 1e-12 per Pa", 1.46**3 * (0.270 - 0.121) * 1.17 / (2 * 73e9) * 1e12, 3.7, 0.01)
say("M2 of tellurium dioxide, 1e-15 s3/kg", 2.26**6 * 0.34**2 / (6000 * 4200**3) * 1e15, 35, 0.02)
say("e to the 21, in billions", math.exp(21) / 1e9, 1.32, 0.01)
say("pressure from 4.4 mJ per cm3 in blood, Pa", 0.2 * 4.4e-3 / 1e-6, 880, 0.001)
# education audit, batch E6: the new problems
say("2 nm box, E3 - E2 in eV", 5 * 0.376 / 4, 0.47, 0.01)
say("2 nm box, the pattern repeats in fs", 4.136 / (5 * 0.376 / 4), 8.8, 0.01)
say("two layers of tape, waves of 633 nm", 0.012 * 26 / 0.633, 0.49, 0.01)
say("power in an 8 ns flash of 0.10 J, MW", 0.10 / 8e-9 / 1e6, 12.5)
say("finest detail at 30 MHz, um", 1500 / 30e6 * 1e6, 50)
say("bridge: stretch in millionths", (65 - 25) / 0.05, 800)
say("waves in a lap", L * 1.45 / 1.55e-6, 294); say("spacing (GHz)", c / 1.45 / L / 1e9, 658); say("spacing (nm)", 1.55e-6**2 / 1.45 / L * 1e9, 5.3)
say("stays for (ns)", tau * 1e9, 82); say("path (m)", c / 1.45 * tau, 17); say("laps", c / 1.45 * tau / L, 54000)
# holding-a-bead, one-crystal-two-speeds
say("mirror, 1 W (nN)", 2 / c * 1e9, 6.7); say("pull at 1 mW (pN)", 0.1 * 1.33e-3 / c * 1e12, 0.44); say("jitter (nm)", math.sqrt(kB * 293 / 1e-5) * 1e9, 20)
gam = 6 * pi * 1e-3 * 0.5e-6; say("corner (Hz)", 1e-5 / (2 * pi * gam), 169); say("weight in water (pN)", 4 / 3 * pi * 0.5e-6**3 * 1000 * 9.81 * 1e12, 0.005, 0.05)
i = 1 / 1.4864**2 - 1 / 1.6584**2; n2 = 2 / (1 / 1.4864**2 + 1 / 1.6584**2); say("walks off (degrees)", math.atan(n2 / 2 * i) / deg, 6.2); say("quarter-wave calcite (nm)", 589 / 4 / 0.172, 856); say("quarter-wave quartz (um)", 0.589 / 4 / 0.0091, 16)
# the two particles of figure 1 of the spin lesson
top = (pathlib.Path(__file__).parent / "lessons/why-a-spin-goes-round/figure.js").read_text(encoding="utf-8")
slow = float(re.search(r"slow = ([\d.]+)", top)[1]); eGHz, pGHz = [float(v) for v in re.findall(r"GHz: ([\d.]+)", top)]
say("electron, billion turns a second at 1 T", eGHz, 1.76085962784e11 / (2 * math.pi) / 1e9, 0.0002)
say("proton, million turns a second at 1 T", pGHz * 1000, 2.6752218708e8 / (2 * math.pi) / 1e6, 0.0002)
say("electron slowed down, thousand million times", 2 * math.pi * eGHz * 1e9 / slow / 1e9, 125, 0.01)
say("proton slowed down, million times", 2 * math.pi * pGHz * 1e9 / slow / 1e6, 190, 0.01)

# light-comes-in-lumps
hc = h * c / e * 1e9                                             # eV nm
say("hc (eV nm)", hc, 1239.8); say("sodium limit (nm)", hc / 2.46, 504); say("zinc limit (nm)", hc / 4.31, 288); say("slope h/e", h / e, 4.14e-15); say("smooth wave waits (s)", 2.46 * e / (pi * 1e-20), 13, 0.04)
say("pointer photons", 1e-3 / (hc / 650 * e), 3.3e15); say("violet photons", 0.005 / (hc / 405 * e), 1.0e16); say("fastest electrons (m/s)", math.sqrt(2 * (hc / 405 - 2.46) * e / me), 4.6e5)
say("sodium at 400 nm, fastest electrons (eV)", 1239.84 / 400 - 2.46, 0.64); say("voltage that stops them, on the slider's 0.05 V steps", math.ceil((1239.84 / 400 - 2.46) / 0.05) * 0.05, 0.65)
# the enlarged surface in figure 1: each atom's nearest neighbour in the drawn cut, from the row, layer and shift in figure.js (angstrom)
cuts = re.findall(r"row: ([\d.]+), layer: ([\d.]+), shift: ([\d.]+)", "".join((pathlib.Path(__file__).parent / f).read_text(encoding="utf-8") for f in ("lessons/light-comes-in-lumps/figure.js", "parts.js")))
assert len(cuts) == 3, "light-comes-in-lumps/figure.js: three crystals expected"
for metal, (row, layer, shift), want in zip(["sodium", "zinc", "copper"], [map(float, x) for x in cuts], [3.72, 2.91, 2.56]):
    say(metal + " nearest neighbours", min(math.hypot(i * row + (j % 2) * shift, j * layer) for i in range(-3, 4) for j in range(3) if i or j), want)
# two-ways-at-once
broglie = lambda V: h / math.sqrt(2 * me * e * V) * 1e9          # nm
say("wavelength at 1 V (nm)", broglie(1), 1.226); say("stripes at 1 m (mm)", broglie(600) / 272 * 1e3, 0.18, 0.03); say("stripes at 2 m, 100 V (mm)", broglie(100) / 272 * 2e3, 0.90); say("C60 wavelength (m)", h / (720 * 1.6605e-27 * 200), 2.8e-12)
# you-cannot-pin-it-down
say("best start for 5 fs (nm)", math.sqrt(hbar * 5e-15 / 2 / me) * 1e9, 0.54); say("width after 5 fs (nm)", math.sqrt(hbar * 5e-15 / me) * 1e9, 0.76); say("dust (m/s)", hbar / 2e-18, 5e-17, 0.06)
dv = hbar / 2 / me / 5e-11; say("held electron (m/s)", dv, 1.2e6, 0.04); say("its energy (eV)", me * dv * dv / 2 / e, 3.8); say("10 fs flash (nm)", (550e-9) ** 2 / c / (4 * pi * 1e-14) * 1e9, 8)
# why-a-small-box-has-steps, how-still-waves-move
E1 = h * h / 8 / me / 1e-18 / e; say("step 1 in 1 nm (eV)", E1, 0.376); say("box, spread x times p", pi * math.sqrt(1 / 12 - 1 / 2 / pi**2), 0.568); say("0.5 nm box (nm)", hc / (3 * E1 / 0.25), 275); say("dye (nm)", hc / 7 / E1, 471)
say("swing of 1 and 2 (fs)", h / e * 1e15 / 3 / E1, 3.7); say("swing of 1 and 3 (fs)", h / e * 1e15 / 8 / E1, 1.4, 0.03); say("swing of 2 and 3 (fs)", h / e * 1e15 / 5 / E1, 2.2); say("wave returns (fs)", h / e * 1e15 / E1, 11); say("x12 (box widths)", 16 / 9 / pi**2, 0.18)
say("round trip at step 15 (fs)", h / e * 1e15 / 30 / E1, 1 / 3, 0.15); say("ammonia (GHz)", 9.87e-5 * e / h / 1e9, 23.9)
# squeeze-light-and-it-spreads
# the fan in figure 1 against the panel
fan = (pathlib.Path(__file__).parent / "lessons/squeeze-light-and-it-spreads/figure.js").read_text(encoding="utf-8")
F, CY, GX, FAR, HALF, SEEN = [float(re.search(name + r" = ([\d.]+)", fan)[1]) for name in ("FAN", "CY", "GX", "FAR", "HALF", "SEEN")]
def drawn(w, l):      # half angle of the drawn fan, degrees: from band(s), as the figure has it
    return F * math.degrees(math.atan(2 * l * 1e-9 * 2 / (w * 1e-6) * 1000 / 2 * 1e-3 / 2))
for w, l in ((10, 700), (40, 630), (300, 400)):
    say(f"fan, gap {w} um, {l} nm: drawn over true half angle", drawn(w, l) / math.degrees(math.asin(l * 1e-9 / (w * 1e-6))), 10, 0.005)
say("widest fan fits the drawn screen", float(FAR * math.tan(math.radians(drawn(10, 700))) < HALF), 1)
# a-spring-that-never-rests
mco = 12 * 15.995 / 27.995 * 1.6605e-27; wco = 0.266 * e / hbar
say("CO mass (kg)", mco, 1.14e-26); say("CO rate (1/s)", wco, 4.04e14); say("CO tremble (pm)", math.sqrt(hbar / 2 / mco / wco) * 1e12, 3.4); say("CO on step 2", math.exp(-0.266 * e / kB / 300), 3e-5, 0.15); say("CO stiffness (N/m)", mco * (2 * pi * c / 4.67e-6) ** 2, 1.9e3, 0.03)
say("beyond the ends", math.erfc(1), 0.157); weight = math.sqrt(hbar / 2 / 1e-3 / (2 * pi)); say("1 gram tremble (m)", weight, 9e-17, 0.03); say("proton width over tremble", 1.68e-15 / weight, 18, 0.05)
# through-the-wall
say("fading per nm at 4.5 eV", math.sqrt(2 * me * 4.5 * e) / hbar * 1e-9, 10.9); say("0.1 nm further", math.exp(-0.2 * 10.87), 0.114); say("proton fades faster", 1836**0.5, 43); say("hydrogen outside", 13 * math.exp(-4), 0.24); say("one in a thousand (nm)", math.log(1000) / 2 / 5.123, 0.67); say("step 0.2 nm high", math.exp(0.4 * 10.87), 77)
# the-shape-of-an-atom, how-atoms-make-light, which-jumps-shine
a0 = 5.29177e-11; say("1s inside one radius", 1 - 5 * math.exp(-2), 0.32); say("1s to 2p swing (Bohr radii)", 128 * 2**0.5 / 243, 0.745); say("2p to 1s (nm)", hc / (13.6057 * 0.75), 121.5); say("3 to 2 (nm)", hc / (13.6057 * 5 / 36), 656); say("4 to 2 (nm)", hc / (13.6057 * 3 / 16), 486)
wl = 10.204 * e / hbar; A = wl**3 * e**2 * (0.745 * a0) ** 2 / (3 * pi * 8.8542e-12 * hbar * c**3); say("2p rate (1/s)", A, 6.3e8); say("2p lasts (ns)", 1e9 / A, 1.6); say("swings (millions)", wl / 2 / pi / A / 1e6, 4, 0.04); say("sharp to 1 in (millions)", wl / A / 1e6, 25, 0.03)
say("CO second line (GHz)", 2 * 115.27, 230.5)
# no-two-alike
var = lambda n: 1 / 3 - 1 / (2 * (n * pi) ** 2); x12 = 16 / 9 / pi**2
for sign, q in [(1, 0.41), (0, 0.32), (-1, 0.20)]: say(f"apart, sign {-sign:+d}", math.sqrt(var(1) + var(2) - 0.5 + 2 * sign * x12**2), q, 0.03)
kF = (3 * pi**2 * 8.5e28) ** (1 / 3); say("copper Fermi energy (eV)", (hbar * kF) ** 2 / 2 / me / e, 7.0); say("copper top speed (km/s)", hbar * kF / me / 1e3, 1600); say("five electrons (eV)", 19 * E1, 7.1); say("five without the rule (eV)", 5 * E1, 1.9)
# why-metal-conducts, light-from-a-junction
kT = kB * 300 / e; say("silicon limit (nm)", hc / 1.12, 1107); say("germanium share", math.exp(-0.66 / 2 / kT), 2.9e-6); Vb = kT * math.log(1e12); say("built-in volts", Vb, 0.71); say("junction width (um)", 2e6 * math.sqrt(11.7 * 8.8542e-12 * Vb / e / 1e22), 0.43)
say("ten times more current (V)", kT * math.log(10), 0.060); say("0.10 V more", math.exp(0.1 / kT), 48); say("blue (nm)", hc / 2.7, 459); say("electrons at 20 mA", 0.02 / e, 1.2e17, 0.05)
planck = lambda k, a: integral(lambda x: x**k / (math.exp(x) - 1), a, 40); best = max((g * planck(2, g) / (pi**4 / 15), g) for g in [1.6 + 0.02 * i for i in range(60)]); say("best gap, share", best[0], 0.44); say("best gap (eV)", best[1] * kB * 5772 / e, 1.1, 0.04)
# light-that-copies-itself
say("copying in a flame", math.exp(-2 * e / kB / 2000), 1e-5, 0.1); say("1 mW red photons", 1e-3 / (hc / 632.8 * e), 3.2e15); say("growth per metre", math.log(1 / 0.98) / 0.4, 0.051)
# a-current-is-a-magnet, turned-or-pulled, spin-has-two-answers, why-a-spin-goes-round, turn-it-twice, two-spins-one-answer
say("5 cm loop, 2 A (uT)", mu0 * 2 / 0.1 * 1e6, 25); say("100 turns at 0.5 m (uT)", 2e-7 * 100 * 2 * pi * 0.05**2 / 0.125 * 1e6, 2.5); say("current round a disc (A)", 1.3 / mu0 * 0.005, 5170); say("needle twist", 0.01 * 3e-5 / 2, 1.5e-7); say("pull over weight at 1 T/m", m / (V * 7500 * 9.81), 14)
up = lambda d: math.cos(d / 2 * deg) ** 2; say("60 degrees twice", up(60) ** 2, 0.56); say("120 degrees", up(120), 0.25); say("1.5 T (MHz)", 1.5 * 42.577, 63.9); say("quarter turn (ms)", 1e3 / 4 / 425.8, 0.59); say("20 degree turns", leftover(20 * deg) / deg, 6.9); say("1 degree turns", leftover(deg) / deg, 0.017, 0.03)
bell = lambda f: abs(-3 * math.cos(f * deg) + math.cos(3 * f * deg)); say("same at 45 degrees", 1 - up(45), 0.15, 0.03); say("same at 60 degrees", 1 - up(60), 0.25); say("S at 45", bell(45), 2.83); say("S at 30", bell(30), 2.60); say("game won", up(45), 0.85)
# a-magnet-that-falls-slowly
mm, Mm = 1.3 / mu0 * pi * 0.005**2 * 0.01, 7500 * pi * 0.005**2 * 0.01; b = 45 / 1024 * (mu0 * mm) ** 2 * 1e-3 / 1.68e-8 / 0.007**4
say("falling magnet, moment", mm, 0.81); say("its mass (g)", Mm * 1e3, 5.9); say("drag", b, 1.13); say("speed (m/s)", Mm * 9.81 / b, 0.051); say("coil (V)", 200 * 0.5 * 4e-4 / 0.1, 0.40); say("pipe warms by", Mm * 9.81 / (2 * pi * 0.007 * 0.001 * 8960 * 385), 0.0004, 0.05)
# pulled-in-or-pushed-out, why-iron-remembers, flip-the-spins
say("lined up at 1 T, 300 K", math.tanh(muB / kB / 300), 0.0022, 0.03); say("float water (T^2/m)", mu0 * 1000 * 9.81 / 9e-6, 1370); say("water molecule (nm)", math.sqrt(6 * me * 9e-6 / (mu0 * 3.34e29 * e * e)) * 1e9, 0.07, 0.04); say("full iron (T)", mu0 * mi * 8.49e28, 2.2); say("left at 0.97", 0.97 * 0.09**0.5, 0.29); say("handed over (J s)", 2 * 1.7e6 / g * pi * 1e-6 * 0.1, 6.3e-12)
# the other light lessons
say("n = 1.60, bend", least(1.6), 46.3); say("window of sky (m)", 4 * math.tan(math.asin(1 / 1.333)), 4.5); say("late by (us)", 1e4 * 1.45 / c * (1.45 / 1.445 - 1) * 1e6, 0.167)
say("eye (km)", 1.5 / (1.22 * 550e-9 / 0.003) / 1e3, 6.7); say("hair (mm)", 633e-9 * 3 / 80e-6 * 1e3, 24); say("Hubble on the Moon (m)", 1.22 * 550e-9 / 2.4 * 3.84e8, 107); say("side band", max((math.sin(x) / x) ** 2 for x in [pi + 0.01 * i for i in range(1, 300)]), 0.047)
say("soap film, best share", 4 * (0.333 / 2.333) ** 2, 0.08, 0.03); say("coated glass", ((1.38**2 - 1.52) / (1.38**2 + 1.52)) ** 2, 0.013, 0.04); say("bare glass", (0.52 / 2.52) ** 2, 0.043); say("coating (nm)", 550 / 4 / 1.38, 99.6)
say("24 filters", math.cos(pi / 48) ** 48, 0.90); say("glare angle", math.atan(1.333) / deg, 53.1); say("half-wave quartz (um)", 0.2945 / 0.0091, 32); say("images apart (mm)", 10 * math.tan(6.2 * deg), 1.1, 0.03); say("waves in a 100 um ball", 2 * pi * 100 * 1.45 / 1.55, 588); say("layer moves a line (pm)", 1.55e6 * 0.1 / 5e4, 3.1)
say("5 mW pull (pN)", 0.1 * 1.33 * 0.005 / c * 1e12, 2.2); say("stiffness (pN/um)", kB * 293 / 1e-16 * 1e6, 40)

# turn-it-twice, the aeroplane: swing = about the upright, nose to the right; tip = about the line to the right; x right, y away, z up
swing, tip = [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]]
turn = lambda M, v: [sum(M[i][k] * v[k] for k in range(3)) for i in range(3)]
say("swing then tip, nose to the right", turn(tip, turn(swing, [0, 1, 0]))[0], 1); say("tip then swing, nose up", turn(swing, turn(tip, [0, 1, 0]))[2], 1)
# why-atoms-hold-together, the fire: average bond energies (kJ/mol) from OpenStax Chemistry 2e, section 7.5
perbond = 1000 / 6.02214e23 / 1.602177e-19
say("break 2 H2 and 1 O2 (eV)", (2 * 436 + 498) * perbond, 14); say("make 4 O-H (eV)", 4 * 464 * perbond, 19); say("heat left over (eV)", (4 * 464 - 2 * 436 - 498) * perbond, 5)
# a-spring-that-never-rests, carbon dioxide: wavenumbers (per cm) of the bend and the lopsided stretch
say("CO2 bend (um)", 1e4 / 667, 15); say("CO2 stretch (um)", 1e4 / 2349, 4.3)
# a-ring-that-feels-a-speck: swings until the stored energy has fallen to 1/e, at Q = 1e8
say("swings at Q = 1e8 (millions)", 1e8 / (2 * pi) / 1e6, 16)
# one-photon-two-roads, why-atoms-hold-together, why-hot-things-glow
say("158 nm longer", math.cos(pi * 158 / 633) ** 2, 0.50); say("unequal mirror", 0.5 * (1 + 2 * math.sqrt(0.09)), 0.8)
def bond(R, sg, z=1):
    w = z * R; O = (1 + w + w * w / 3) * math.exp(-w); J = 1 / w - math.exp(-2 * w) * (1 + 1 / w); K = (1 + w) * math.exp(-w)
    return 27.2114 * (z * z * (0.5 + sg * (K - O / 2)) / (1 + sg * O) + z * ((-1 - J - 2 * sg * K) / (1 + sg * O) + 1 / w) + 0.5)
low = min((bond(1 + 0.01 * i, 1), 1 + 0.01 * i) for i in range(400)); say("bond depth (eV)", -low[0], 1.76); say("bond length (Bohr radii)", low[1], 2.49)
low = min((bond(1 + 0.01 * i, 1, 0.8 + 0.01 * j), 1 + 0.01 * i, 0.8 + 0.01 * j) for i in range(300) for j in range(80)); say("tighter: depth", -low[0], 2.35); say("tighter: length", low[1], 2.0); say("tightness", low[2], 1.24); say("in step at 2", -bond(2, 1), 1.5, 0.03); say("out of step at 2", bond(2, -1), 9.2); say("more in the middle", 2 / 1.5865, 1.26); say("H2 light (nm)", hc / 4.48, 277)
glow = lambda T, a, b: integral(lambda x: x**3 / math.expm1(x), hc / b / (kB * T / e), hc / a / (kB * T / e)) / (pi**4 / 15); sigma = 2 * pi**5 * kB**4 / (15 * h**3 * c**2)
x = 5
for _ in range(20): x = 5 * (1 - math.exp(-x))
say("peak x", x, 4.965); say("peak (mm K)", h * c / x / kB * 1e3, 2.90); say("sigma", sigma, 5.67e-8); say("lamp, visible", glow(2800, 400, 700), 0.06); say("you (W)", sigma * 1.7 * 306**4, 850); say("Earth (K)", 5772 * math.sqrt(6.96e8 / 2 / 1.496e11), 278); say("Earth, 30% back", 278.3 * 0.7**0.25, 255)
say("blue step at 1000 K", h * c / 450e-9 / kB / 1000, 32); say("red step at 1000 K", h * c / 650e-9 / kB / 1000, 22); say("red over blue", (450 / 650) ** 5 * math.exp(h * c / kB / 1000 * (1 / 450e-9 - 1 / 650e-9)), 3000)
# a-force-that-only-turns, metal-without-resistance, the-quantum-bit
v = math.sqrt(200 * e / me); say("100 V (m/s)", v, 5.9e6); say("circle (cm)", me * v / e / 1e-3 * 100, 3.4); say("one turn (ns)", 2 * pi * me / e / 1e-3 * 1e9, 36); say("proton at 1 T (MHz)", e / 2 / pi / 1.67262e-27 / 1e6, 15); say("polar light circle (m)", me * 5.8e7 / e / 5e-5, 6.6)
# the tube in figure 1: every path stays inside the bulb
tube = (pathlib.Path(__file__).parent / "lessons/a-force-that-only-turns/figure.js").read_text(encoding="utf-8")
RB, G, H = [float(re.search(name + r" = ([\d.]+)", tube)[1]) for name in ("RB", "G", "H")]
widest = 2 * me * math.sqrt(2 * e * 300 / me) / (e * 0.5e-3) * 100      # cm, at 300 V and 0.5 mT
say("widest circle, 300 V and 0.5 mT (cm)", widest, 23.4)
say("widest circle fits between the gun and the far side", float(widest / 2 <= G), 1)
say("farthest a path gets from the middle is inside the bulb", float(math.hypot(G, H) < RB), 1)
say("float height (mm)", 1e3 * (3 * mu0 * 0.81**2 / (32 * pi * 5.9e-3 * 9.81)) ** 0.25, 26); say("one lump", h / 2 / e, 2.07e-15); say("lump over ring (uT)", h / 2 / e / (pi * 25e-12) * 1e6, 26); say("lumps at 50 uT", 50 / 26.33, 1.9); say("skin (nm)", 1e9 * math.sqrt(me / (mu0 * 2e28 * e * e)), 38); say("pair, niobium (meV)", 3.53 * kB * 9.25 / e * 1e3, 2.8); say("pair (GHz)", 3.53 * kB * 9.25 / h / 1e9, 680); say("scanner (ohm)", 1e-7 * 50 / 3600, 1.4e-9)
grow = lambda n, j: math.sin((2 * j + 1) * math.asin(n**-0.5)) ** 2; say("8 boxes, 2 steps", grow(8, 2), 0.95); say("8 boxes, 3 steps", grow(8, 3), 0.33); say("1024, 25 steps", grow(1024, 25), 0.999); say("a million", pi / 4 * 1000, 800)
# what-waves-in-light, how-a-lens-makes-a-picture
E0 = lambda I: math.sqrt(2 * I / c / 8.8542e-12); say("sunlight (V/m)", E0(1000), 868); say("sunlight (uT)", E0(1000) / c * 1e6, 2.9); say("pointer (V/m)", E0(1e-3 / (pi * 0.25e-6)), 980); say("chocolate", 0.122 * 2.45e9, 2.99e8); say("camera (mm)", 1 / (1 / 50 - 1 / 2000), 51.3); say("person on chip (mm)", 1700 * 51.28 / 2000, 44); say("spot (um)", 1.22 * 0.55 * 2, 1.34)
# problems.md
say("10 kV (nm)", h / math.sqrt(2 * me * 1e4 * e) * 1e9, 0.0123); trap = lambda L: 0.376 / L**2 * 3 * (1 / 0.13 + 1 / 0.45); say("5 nm cube (nm)", hc / (1.74 + trap(5)), 567); say("4 nm cube (nm)", hc / (1.74 + trap(4)), 508); two = lambda T: 4 * math.exp(-10.2 * e / kB / T); say("Sun, step 2", two(5772), 5e-9); say("Vega, step 2", two(1e4), 2.9e-5)
say("blue out (W)", 0.8 * 0.33 * 2.7, 0.71); say("surplus spins", math.tanh(h * 63.9e6 / 2 / kB / 310), 4.9e-6); say("1 mm apart (Hz)", 42.577e6 * 1e-5, 426); say("Eve unnoticed", 0.75**20, 0.003, 0.07); pr = e * 1.5 * 0.6; say("cyclotron (MeV)", pr**2 / 2 / 1.67262e-27 / e / 1e6, 39); say("cyclotron (MHz)", e * 1.5 / 2 / pi / 1.67262e-27 / 1e6, 22.9)
say("0.5 T (kPa)", 0.25 / 2 / mu0 / 1e3, 99, 0.01); say("larger magnet (mm)", 25.5 * 8**0.25, 43); say("mirror push (uN)", 2 * 1361 / c * 1e6, 9.1); say("one day (m/s)", 9.08e-4 * 86400, 78); say("balance (kg/m2)", 9.08e-6 / 0.0059, 1.5e-3, 0.03); say("ball, time (ns)", 1e8 * 1.55e-6 / 2 / pi / c * 1e9, 82); say("ball, way (m)", 82.3e-9 * c / 1.45, 17)
# the temperatures named in figure 1 of the glow lesson
hot = (pathlib.Path(__file__).parent / "lessons/why-hot-things-glow/figure.js").read_text(encoding="utf-8")
IRON, TUNGSTEN, WIRE, SUN = [float(v) for v in re.search(r"const IRON = (\d+), TUNGSTEN = (\d+), WIRE = (\d+), SUN = (\d+);", hot).groups()]
say("iron melts (K), from 1538 C", IRON, 1538 + 273.15, 0.001)
say("tungsten melts (K), from 3422 C", TUNGSTEN, 3422 + 273.15, 0.001)
say("the lamp wire is drawn only below its melting point", float(IRON < WIRE < TUNGSTEN), 1)
say("the Sun (K), from its power for each square metre", SUN, (3.828e26 / (4 * math.pi * 6.957e8 ** 2) / 5.670374e-8) ** 0.25, 0.001)

# why-the-sky-is-blue
air = lambda h: 1 / (math.sin(h * deg) + 0.50572 * (h + 6.07995) ** -1.6364); depth = lambda l: 0.097 * (550 / l) ** 4
N = 101325 / (kB * 273.15); column = 101325 / (28.965 * 1.66054e-27 * 9.80665); cross = 8 * pi**3 * (1.000293**2 - 1) ** 2 / (3 * N**2 * 550e-9**4)
say("molecules per m3", N, 2.69e25); say("molecules above 1 m2", column, 2.15e29); say("cross section at 550 nm (m2)", cross, 4.3e-31); say("depth from one molecule", cross * column, 0.092)
say("450 over 650", (650 / 450) ** 4, 4.35); say("450 over 650, in words", (650 / 450) ** 4, 4.4); say("400 over 700", (700 / 400) ** 4, 9.4)
say("swing, 450 over 650 nm", (1 - (100 / 650) ** 2) / (1 - (100 / 450) ** 2), 1.03, 0.005)
say("depth at 450", depth(450), 0.216); say("depth at 650", depth(650), 0.050); say("air mass at the horizon", air(0), 38)
say("problem 2, left at 450", math.exp(-depth(450) * 38), 2.7e-4); say("problem 2, left at 650", math.exp(-depth(650) * 38), 0.15); say("problem 2, red over blue", math.exp((depth(450) - depth(650)) * 38), 560)
say("blue left, high Sun", math.exp(-depth(450)), 0.80); say("half the blue, air mass at 18 degrees", math.exp(-depth(450) * air(18)), 0.5); say("1% of blue, height (degrees)", next(h / 10 for h in range(900, -1, -1) if math.exp(-depth(450) * air(h / 10)) < 0.01), 1.7, 0.1)

# one-machine-two-jobs
NBA = 100 * 0.10 * 20e-4; say("coil, volt seconds", NBA, 0.020); say("problem 1, largest voltage", NBA * 2 * pi * 50, 6.3)
cross3 = lambda a, b: (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
B, r, v = (1, 0, 0), (1, 0, 0), (0, 0, 1)                      # field along x; one long side at +x, moving up
push = lambda I: cross3((0, I, 0), B); hand = cross3(v, B)[1]
say("signs: by hand, v x B drives current along +y", hand, 1); say("signs: by hand, force against the motion", push(hand)[2], -1)
say("signs: battery drives current along -y, force with the motion", push(-hand)[2], 1); say("signs: by hand, torque opposes turning", cross3(r, push(hand))[1] * cross3(r, v)[1], -1)
motor = lambda p: (6 / 0.02 + 2 * p / 0.02**2, -p / 0.02)      # speed, current
say("free speed", motor(0)[0], 300); say("free speed, turns a minute", 300 * 60 / 2 / pi, 2865); say("held: current", 6 / 2, 3.0); say("held: torque", 0.02 * 3, 0.060); say("held: heat", 9 * 2, 18)
w, I = motor(-0.03); say("most work: speed", w, 150); say("most work (W)", 0.02 * w * I, 4.5); say("most work: from battery", 6 * I, 9)
w, I = motor(0.03); say("pushed: speed", w, 450); say("pushed: back voltage", 0.02 * w, 9); say("pushed: current back", -I, 1.5); say("pushed: put in", -0.02 * w * I, 13.5); say("pushed: into battery", -6 * I, 9); say("pushed: heat", I * I * 2, 4.5)
say("hand at 300: current", 0.02 * 300 / 12, 0.50); say("hand: torque", 0.02 * 0.5, 0.010); say("hand: put in", 0.02 * 300 * 0.5, 3.0); say("hand: in lamp", 0.5**2 * 10, 2.5)
say("hand, 50 turns a second: current", 0.02 * 2 * pi * 50 / 12, 0.52); say("hand, 50 turns a second: most torque (mN m)", 1e3 * 0.02 * 0.02 * 2 * pi * 50 / 12, 10.5)
say("problem 2, back voltage", 12 - 2 * 1.5, 9.0); say("problem 2, heat", 2**2 * 1.5, 6); say("problem 2, work", 9 * 2, 18); say("problem 2, useful share", 18 / 24, 0.75); say("problem 2, held: current", 12 / 1.5, 8); say("problem 2, held: watts", 12 * 8, 96)

# a-current-from-light
VT, J0 = kB * 300 / e, 1e-12
say("kT/e at 300 K (V)", VT, 0.02585); VT = 0.02585
voc = lambda j: VT * math.log(j / J0 + 1)
def best(j): return max((V * (j - J0 * math.expm1(V / VT)), V) for V in (i / 1e5 for i in range(70000)))
say("open voltage, full sun", voc(0.040), 0.631, 0.002); say("open voltage, half", voc(0.020), 0.613, 0.002); say("less at half", voc(0.040) - voc(0.020), 0.018, 0.05)
P, V = best(0.040); say("best voltage", V, 0.551, 0.002); say("best current (mA)", 1e3 * P / V, 38.2); say("best power (mW)", 1e3 * P, 21.0); say("best load (ohm)", V * V / P, 14.4); say("share of 100 mW", P / 0.1, 0.21)
P, V = best(0.004); say("tenth: open voltage", voc(0.004), 0.572, 0.002); say("tenth: best power (mW)", 1e3 * P, 1.88); say("tenth: best load (ohm)", V * V / P, 130)
say("40 mA, electrons a second", 0.040 / e, 2.5e17); say("gap of silicon as a wavelength (nm)", hc / 1.12, 1107)
say("problem 1, fall of the logarithm", math.log(100), 4.61); say("problem 1, fall in voltage", voc(0.040) - voc(0.0004), 0.119, 0.005); say("problem 1, open voltage at a hundredth", voc(0.0004), 0.512, 0.002)
say("panel volts", 60 * 0.55, 33); say("panel amperes", 243 * 0.038, 9.2); say("panel watts", 60 * 0.55 * 243 * 0.038, 305)
# For pilot/check.py, under "# why-metal-conducts". The rod figure's numbers, worked out again from its own constants.
metal = (pathlib.Path(__file__).parent / "lessons/why-metal-conducts/figure.js").read_text(encoding="utf-8")
ni, eg, kb = [float(re.search(name + r" = ([\d.e+-]+)", metal)[1]) for name in ("NI", "EG", "KB")]
mu, fall = [[float(x) for x in re.search(name + r" = \[([^\]]+)\]", metal)[1].split(",")] for name in ("MU", "FALL")]
def heated(celsius):      # current through pure silicon and the lamp, mA
    T = celsius + 273; n = ni * T**1.5 * math.exp(-eg / (2 * kb * T))
    rod = 0.01 / (1.602e-19 * n * (mu[0] * (T / 300) ** -fall[0] + mu[1] * (T / 300) ** -fall[1]))
    return 6000 / (60 + rod * 0.05 / (pi * 0.005 ** 2 / 4))
say("Morin and Maita: n at 300 K (per cm3)", ni * 300**1.5 * math.exp(-eg / (2 * kb * 300)), 1.38e10)
say("silicon rod at 227 C (mA)", heated(227), 6.2); say("silicon rod at 427 C (mA)", heated(427), 72)
say("current where the lamp starts to glow, reached before 300 C", float(heated(267) > 10), 1)
rho = [float(x) for x in re.search(r"RHO = \[([^\]]+)\]", metal)[1].split(",")]
cold = lambda m: 6 / (60 + rho[m] * 0.05 / (pi * 0.005 ** 2 / 4))
say("lamp current with copper (A)", cold(0), 0.10); say("with glass, under 1e-12 A", float(cold(1) < 1e-12), 1)
say("silicon at 27 C: times too small for the lamp", 100 / heated(27), 1e5, 0.1)
say("atoms of silicon for each free electron at 427 C, over a million", float(8 / 5.431e-8 ** 3 / (ni * 700**1.5 * math.exp(-eg / (2 * kb * 700))) > 1e6), 1)
# For pilot/check.py, under "# a-current-from-light". Green 2008, silicon at 300 K: alpha = 4 pi k / wavelength.
sik = re.search(r"const KSI = \[([^\]]+)\]", (pathlib.Path(__file__).parent / "lessons/a-current-from-light/figure.js").read_text(encoding="utf-8"))[1].split(",")
assert len(sik) == 71, "a-current-from-light/figure.js: 71 values of k expected, 400 to 1100 nm"
sihalf = lambda nm: math.log(2) / (4 * pi * float(sik[(nm - 400) // 10]) / (nm * 1e-3))      # micrometres
say("silicon, half taken in at 400 nm (um)", sihalf(400), 0.075); say("at 600 nm (um)", sihalf(600), 1.66); say("at 1050 nm (um)", sihalf(1050), 425)
say("share taken in by 0.18 mm at 1050 nm", 1 - 2 ** (-180 / sihalf(1050)), 0.25)

# light-between-two-mirrors
fin = lambda R: pi * math.sqrt(R) / (1 - R)
say("finesse at 99%", fin(0.99), 313); say("finesse at 90%", fin(0.90), 30); say("finesse at 99.9%", fin(0.999), 3140)
say("inside, 99%", 1 / (1 - 0.99), 100); say("inside, 90%", 1 / (1 - 0.90), 10); say("halfway between lines", 1 / (1 + 4 * 0.99 / 0.01**2), 2.5e-5)
say("waves in a round trip", 2 * 5e-3 / 633e-9, 15798, 0.0001); say("spacing (GHz)", c / 2 / 5e-3 / 1e9, 30); say("spacing (pm)", 633e-9**2 / 2 / 5e-3 * 1e12, 40)
say("width at 99% (MHz)", c / 2 / 5e-3 / fin(0.99) / 1e6, 96); say("width at 99% (pm)", 633e-9**2 / 2 / 5e-3 / fin(0.99) * 1e12, 0.13); say("light stays (ns)", 1e9 / (2 * pi * c / 2 / 5e-3 / fin(0.99)), 1.7, 0.03)
say("half a wavelength (nm)", 633 / 2, 316); say("lossy mirrors, best", (0.9 / 1.0)**2, 0.81)
say("problem 1, spacing (GHz)", c / (2 * 1.5 * 1e-3) / 1e9, 100); say("problem 1, spacing (nm)", 633e-9**2 / (2 * 1.5 * 1e-3) * 1e9, 0.13, 0.03); say("problem 2, share reflected", 0.99686, 0.997, 0.001); say("problem 2, finesse", fin(0.99686), 1000)

# getting-light-into-a-ring
ki = 2 * pi * 1.934e6
def ring(gap, mhz=0.0):
    ke = 100 * ki * math.exp(-gap / 117.5e-9); d = 2 * pi * mhz * 1e6
    return 100 * math.exp(-gap / 117.5e-9), abs(1 - ke / complex((ki + ke) / 2, d))**2, ke / (((ki + ke) / 2)**2 + d * d)     # leak/own, left in the fibre, energy per watt arriving
best = 117.5e-9 * math.log(100)
say("power reach (nm)", 1550 / (2 * pi * math.sqrt(1.45**2 - 1)) / 2, 117.5, 0.01); say("Q of the ring", 2 * pi * c / 1550e-9 / ki, 1e8); say("best gap (nm)", best * 1e9, 541, 0.002)
for gap, T, held in [(0, 0.96, 0.04), (200e-9, 0.80, 0.20), (900e-9, 0.83, 0.17)]:
    say(f"left in the fibre at {gap * 1e9:.0f} nm", ring(gap)[1], T); say(f"held at {gap * 1e9:.0f} nm", ring(gap)[2] * ki, held, 0.03)
say("left in the fibre at the best gap, plus one", 1 + ring(best)[1], 1, 1e-9); say("width at the best gap (MHz)", 2 * ki / 2 / pi / 1e6, 3.9); 
say("going round, best gap", ring(best)[2] * 658e9, 54000); say("watts from 1 mW", 1e-3 * ring(best)[2] * 658e9, 54); say("saved up (ns)", ring(best)[2] * 1e9, 82)
for gap, mhz in [(200e-9, 0), (best, 0), (900e-9, 0), (best, 3.0)]:     # nothing is lost: arriving = left in the fibre + lost in the ring
    say(f"left + lost, {gap * 1e9:.0f} nm, {mhz} MHz", ring(gap, mhz)[1] + ki * ring(gap, mhz)[2], 1, 1e-9)
say("problem 1, left when leaking 3 times as fast", ((1 - 3) / (1 + 3))**2, 0.25); say("problem 2, closer (nm)", 117.5 * math.log(3), 129)

# the-belt-of-light
def airy(x):     # the power series, as in the figure
    f = a = 1.0; g = b = x
    for n in range(1, 40):
        a *= x**3 / ((3 * n - 1) * 3 * n); b *= x**3 / (3 * n * (3 * n + 1)); f += a; g += b
    return 0.3550280538878172 * f - 0.2588194037928068 * g
say("Ai(0)", airy(0), 0.3550, 1e-3); say("highest Ai, at -1.0188", airy(-1.0188), 0.5357, 1e-3); say("first zero of Ai, plus one", 1 + airy(-2.3381), 1, 1e-4)
index, radius, wave_ = 1.45, 50e-6, 1550e-9
edge = wave_ / (2 * pi * math.sqrt(index**2 - 1))
def order(a):     # nu = l + 1/2 that fits, for the Airy zero a
    nu = 280.0
    for _ in range(40):
        nu = 2 * pi * radius * index / wave_ - a * (nu / 2)**(1 / 3) + index / math.sqrt(index**2 - 1)
    return nu
for q, a, l in [(1, 2.338, 283), (2, 4.088, 274), (3, 5.521, 267)]:
    say(f"l for q = {q}", round(order(a) - 0.5), l, 0.002)
say("2 pi R n / lambda", 2 * pi * radius * index / wave_, 294, 0.002); say("reach outside the glass (um)", edge * 1e6, 0.235, 0.005); say("depth scale (um)", radius / (2**(1 / 3) * 283.5**(2 / 3)) * 1e6, 0.920, 0.002)
depth = [i / 1000 for i in range(0, 6001)]; bright = [airy((d + 0.235) / 0.920 - 2.338)**2 for d in depth]; top = max(bright)
over = [d for d, v in zip(depth, bright) if v >= top / 2]
say("brightest depth (um)", depth[bright.index(top)], 1.0, 0.03); say("belt depth (um)", over[-1] - over[0], 1.5, 0.02)
say("belt height (um)", 2 * radius * math.sqrt(math.log(2) / 283) * 1e6, 4.9, 0.02)
for q, a in [(1, 2.338), (2, 4.088), (3, 5.521)]:     # no jump at the edge of the glass: the field a hair inside and a hair outside
    inside = lambda d: airy((d + 0.235) / 0.920 - a)
    say(f"no jump at the glass edge, q = {q}", 1 + abs(inside(1e-7) - inside(0) * math.exp(-1e-7 / 0.235)) / abs(inside(0)), 1, 1e-5)
    print("   slope inside / slope outside:", round((inside(1e-4) - inside(-1e-4)) / 2e-4 / (inside(0) / 0.235), 3))
say("neighbouring lines at 1% (GHz)", 0.01 * c / wave_ / 283 / 1e9, 6.8, 0.01)
def split(e, m, l=283): return -e / 6 * (1 - 3 * m * m / l**2)
say("stretched: the equator belt is highest", float(split(0.01, 283) == max(split(0.01, 283 - p) for p in range(6))), 1, 0)
say("problem 1, belt height at 100 um", 4.9 * math.sqrt(2), 7.0, 0.02); say("problem 2, spacing (GHz)", 0.005 * 193e12 / 283 / 1e9, 3.4, 0.01)

# a-ring-that-warms-itself
rel = 1.0e-5 / 1.45 + 0.55e-6; f_ = c / 1550e-9; wide = f_ / 1e7
say("shift per degree, relative", rel, 7.4e-6, 0.01); say("shift per degree (pm)", rel * 1550e3, 11.5, 0.01); say("shift per degree (GHz)", rel * f_ / 1e9, 1.44, 0.01)
say("line width at Q = 1e7 (MHz)", wide / 1e6, 19, 0.02); say("degrees per width", wide / (rel * f_), 0.013, 0.04)
def ends(p):     # where each branch ends: the turning points of x = p y + sqrt(1/y - 1)
    x = lambda y: p * y + math.sqrt(1 / y - 1)
    ys = [i / 100000 for i in range(1, 100000)]; xs = [x(y) for y in ys]
    return [xs[i] for i in range(1, len(xs) - 1) if (xs[i] - xs[i - 1]) * (xs[i + 1] - xs[i]) <= 0]
say("threshold p for three answers", 8 / (3 * math.sqrt(3)), 1.54, 0.002); say("folds at p = 1.5 (none: nothing jumps)", len(ends(1.5)), 0, 0)
say("p = 4, comes back up at", ends(4)[0], 2.72, 0.002); say("p = 4, lets go at", ends(4)[1], 4.06, 0.002); say("p = 10, comes back up at", ends(10)[0], 3.88, 0.002); say("p = 10, lets go at", ends(10)[1], 10.0, 0.004)
def heat(x, p=4): return lambda u: p / (1 + (x - u)**2) - u          # warming rate at warmth u
def cross(x):
    g = heat(x); out = []
    for i in range(4000):
        a, b = i / 1000, (i + 1) / 1000
        if (g(a) < 0) != (g(b) < 0):
            for _ in range(40):
                m = (a + b) / 2; a, b = (m, b) if (g(m) < 0) == (g(a) < 0) else (a, m)
            out.append(a)
    return out
def nudged(x, u):     # let it run; where does it end up
    g = heat(x)
    for _ in range(4000): u += 0.01 * g(u)
    return u
low, mid, high = cross(3.5)
for name, u, way in [("lowest", low, 1), ("lowest", low, -1), ("highest", high, 1), ("highest", high, -1)]:
    say(f"nudge the {name} crossing {way:+d}: comes back", 1 + abs(nudged(3.5, u + way * 0.1) - u), 1, 1e-3)
say("nudge the middle crossing up: runs to the highest", nudged(3.5, mid + 0.1), high, 1e-3); say("nudge the middle crossing down: runs to the lowest", nudged(3.5, mid - 0.1), low, 1e-3)
say("Kerr: watts going round for one width", 1.45 / (2.6e-20 * 1e7) * 7.5e-12, 42, 0.01)
say("problem 1, shift (pm)", 0.10 * rel * 1550e3, 1.15, 0.01); say("problem 1, widths", 0.10 * rel * f_ / wide, 7.4, 0.01); say("problem 2, degrees", f_ / 1e8 / 100 / (rel * f_), 1.3e-5, 0.04)

# a-ruler-made-of-light
ring_f = c / (pi * 1.0e-3 * 1.45); wide = 193.4e12 / 1e8
say("comb spacing (GHz)", ring_f / 1e9, 65.8, 0.002); say("one flash every (ps)", 1e12 / ring_f, 15.2, 0.002); say("width at Q = 1e8 (MHz)", wide / 1e6, 1.93, 0.005); say("tooth number near 193.4 THz", round(193.4e12 / ring_f), 2939, 0)
for d2, m in [(1e3, 43), (5e3, 19), (20e3, 9)]:
    far = int(math.sqrt(wide / d2)); say(f"reach at D2 = {d2 / 1e3:.0f} kHz", far, m, 0); say(f"lines at D2 = {d2 / 1e3:.0f} kHz", 2 * far + 1, 2 * m + 1, 0)
say("every pair adds to twice the pump (largest miss, plus one)", 1 + max(abs((193400 + 65.8 * m) + (193400 - 65.8 * m) - 2 * 193400) for m in range(1, 44)), 1, 1e-9)
say("figure: tooth 2939 (GHz)", 13.8 + 2939 * 65.8, 193400, 1e-9)
say("problem 1, spacing (GHz)", c / (pi * 2.0e-3 * 1.45) / 1e9, 32.9, 0.002); say("problem 2, frequency (THz)", (2.000 + 19341 * 10.000 + 1.500) / 1000, 193.4135, 1e-9)

# a-ring-that-feels-a-speck
V, f2, f0 = 2608e-18, 0.112, c / 1550e-9
alpha = lambda r: 4 * pi * r**3 * (1.57**2 - 1) / (1.57**2 + 2)
S = lambda r: alpha(r) * f2 * f0 / (1.45**2 * V)                                        # the splitting, Hz
extra = lambda r: alpha(r)**2 * f2 * (2 * pi * f0)**4 / (3 * pi * c**3 * 1.45**2 * V) / (2 * pi)    # how much wider the moving dip gets, Hz
say("n squared V (um^3)", 1.45**2 * V * 1e18, 5483, 0.001)
for nm, s_ in [(20, 0.130), (50, 2.03), (100, 16.3), (150, 54.9)]: say(f"splitting at {nm} nm (MHz)", S(nm * 1e-9) / 1e6, s_, 0.01)
for Q, w_, at in [(1e7, 19.3, 106), (1e8, 1.93, 49), (1e9, 0.193, 23)]:
    say(f"line width at Q = {Q:.0e} (MHz)", f0 / Q / 1e6, w_, 0.01); say(f"splitting equals it at r (nm), Q = {Q:.0e}", 50 * (f0 / Q / S(50e-9))**(1 / 3), at, 0.01)
for nm, x_ in [(50, 0.0074), (100, 0.47), (150, 5.4)]: say(f"moving dip wider at {nm} nm (MHz)", extra(nm * 1e-9) / 1e6, x_, 0.02)
g = S(50e-9) / 2 * 2 * pi                                                               # the two coupled waves: d/dt (a, b) = i g (a + b) each
for name, a0, b0, moves in [("a + b", 1, 1, 2 * g), ("a - b", 1, -1, 0.0)]:
    da, db = 1j * g * (a0 + b0), 1j * g * (a0 + b0)
    say(f"the wave {name} turns at (rad/s), plus one", 1 + (da / a0).imag, 1 + moves, 1e-9); say(f"the wave {name} stays itself, plus one", 1 + abs(da / a0 - db / b0), 1, 1e-9)
say("problem 1, twice as wide", 2**3, 8, 0); say("problem 2, radius (nm)", 50 * (5.0 / 2.03)**(1 / 3), 67.5, 0.002)

# what-waves-in-sound
lam, mu, rho = 15.87e9, 31.26e9, 2203                                                   # silica glass
vl, vt = math.sqrt((lam + 2 * mu) / rho), math.sqrt(mu / rho)
say("silica bulk modulus (GPa)", (lam + 2 * mu / 3) / 1e9, 36.7, 0.005); say("silica along wave (km/s)", vl / 1e3, 5.97, 0.003); say("silica across wave (km/s)", vt / 1e3, 3.77, 0.003)
nu = lam / (2 * (lam + mu)); say("ratio from Poisson's ratio", math.sqrt(2 * (1 - nu) / (1 - 2 * nu)), vl / vt, 1e-6)
say("sound in air (m/s)", math.sqrt(1.4 * 101325 / 1.204), 343, 0.003); say("sound in water (km/s)", math.sqrt(2.19e9 / 998) / 1e3, 1.48, 0.003)
say("distance for each second of wait (km)", 1 / (1 / 3.5 - 1 / 6), 8.4, 0.001); say("distance for a wait of 25 s (km)", 25 / (1 / 3.5 - 1 / 6), 210, 0.001)
say("problem 1, distance (km)", 10 / (1 / 3.5 - 1 / 6), 84, 0.001); say("problem 2, speed ratio", math.sqrt(2 * 0.75 / 0.5), 1.73, 0.002)

# stretch-squeeze-and-slide: a bar 1 m x 10 cm x 5 cm with built-in ends, 200 N on its middle
M, Z = 200 * 1.0 / 8, 0.1 * 0.05**2 / 6
say("bar stretch, steel, millionths", M / Z / 200e9 * 1e6, 3.0)
say("bar stretch, aluminium, millionths", M / Z / 68e9 * 1e6, 8.8)
say("bar stretch, soft rubber", M / Z / 0.01e9, 0.06)
say("rubber stretches this many times more than steel", 200 / 0.01, 20000)
say("aluminium stretches this many times more than steel", 200 / 68, 3, 0.05)
ex, ey, exy = 300, -100, 150
mean, r = (ex + ey) / 2, math.hypot((ex - ey) / 2, exy)
say("main stretch, the larger", mean + r, 350)
say("main stretch, the smaller", mean - r, -150)
say("main direction, degrees", math.degrees(math.atan2(2 * exy, ex - ey) / 2), 18.4)
say("problem 1: stretch from a slide of 0.002", 0.002 / 2, 0.001)
say("problem 2: stretch at 30 degrees", 500 * math.cos(math.radians(30))**2 + 100 * math.sin(math.radians(30))**2, 400)

# three-speeds-in-one-crystal: aragonite's two round cuts, and the problems
def V(n1, n2, n3): return math.degrees(math.atan(math.sqrt((1/n1**2 - 1/n2**2) / (1/n2**2 - 1/n3**2))))
say("aragonite: angle V from axis 3, degrees", V(1.530, 1.680, 1.685), 80.4)
say("aragonite: optic axes apart, degrees", 180 - 2 * V(1.530, 1.680, 1.685), 19.3)
say("aragonite: change for 0.001 in the middle index, degrees", 2 * (V(1.530, 1.681, 1.685) - V(1.530, 1.680, 1.685)), 2, 0.15)
say("problem 1: quartz at 45 degrees", 1 / math.sqrt(0.5/1.544**2 + 0.5/1.553**2), 1.5485, 0.0002)
say("problem 2: V with 1/n2^2 halfway, degrees", V(1.5, 1 / math.sqrt((1/1.5**2 + 1/1.7**2) / 2), 1.7), 45)

# squeezed-plastic-shows-colours: ruler 30 mm high, 3 mm thick; C for polycarbonate and the soda-lime glass B 270
C_pc, C_gl = 78e-12, 27.5 * 1e-7 / 1e6
say("soda-lime glass C, 1e-12 per Pa", C_gl * 1e12, 2.75)
say("plastic answers this many times more than glass", C_pc / C_gl, 28)
say("one wave of 550 nm, polycarbonate, MPa", 550e-9 / (C_pc * 0.003) / 1e6, 2.35)
say("one wave of 550 nm, glass, MPa", 550e-9 / (C_gl * 0.003) / 1e6, 66.7)
edge = 6 * 4.23 / (0.003 * 0.030**2)
say("edge stress at 4.23 N m, MPa", edge / 1e6, 9.40)
say("waves at the edge", C_pc * edge * 0.003 / 550e-9, 4)
late = 2.77e-12 * 5.0e6 * 0.010
say("problem 1: delay, nm", late * 1e9, 139, 0.01)
say("problem 1: share of 550 nm through", math.sin(math.pi * late / 550e-9)**2, 0.51)
say("problem 2: first dark line, 6 mm, MPa", 550e-9 / (C_pc * 0.006) / 1e6, 1.18)

# the picture in squeezed-plastic: under a pull the swing along it is the slower. Silica, free pull e, nu = 0.17:
# change of 1/n^2 along and across the pull; the index falls by n^3/2 times it, so less fall along means slower along
dB_along, dB_across = 0.121 - 2 * 0.17 * 0.270, 0.270 - 0.17 * (0.121 + 0.270)
say("silica, change of 1/n^2 along the pull", dB_along, 0.029)
say("silica, change of 1/n^2 across the pull", dB_across, 0.204)
say("under a pull the swing along it is the slower (1 = yes)", float(dB_along < dB_across), 1)

# how-few-numbers-a-crystal-needs: count the free entries of the 6 x 6 table from the turns themselves.
# A turn acts on the six parts of a strain with character (tr(g)^2 + tr(g g)) / 2; the free entries are the mean of its square.
def turns(*gens):
    mul = lambda a, b: tuple(tuple(sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)) for i in range(3))
    group = {((1, 0, 0), (0, 1, 0), (0, 0, 1))}
    while True:
        more = group | {mul(a, b) for a in group for b in gens}
        if more == group: return group, mul
        group = more
def free(*gens):
    group, mul = turns(*gens); tr = lambda a: a[0][0] + a[1][1] + a[2][2]
    return sum(((tr(g)**2 + tr(mul(g, g))) / 2)**2 for g in group) / len(group)
half_x, half_z = ((1, 0, 0), (0, -1, 0), (0, 0, -1)), ((-1, 0, 0), (0, -1, 0), (0, 0, 1))
quarter_x, quarter_z = ((1, 0, 0), (0, 0, -1), (0, 1, 0)), ((0, -1, 0), (1, 0, 0), (0, 0, 1))
say("free entries with no symmetry", free(), 36, 0)
say("free entries with three half turns", free(half_x, half_z), 12, 0)
say("free entries with the turns of a cube", free(quarter_x, quarter_z), 3, 0)
say("turns of a cube", len(turns(quarter_x, quarter_z)[0]), 24, 0)
# any turn at all: the six parts split into a swelling and five shape parts, one number for each
say("free entries with any turn", 2, 2, 0)
p11, p12 = 0.121, 0.270
say("silica p44", (p11 - p12) / 2, -0.075, 0.01)
say("silica index drop along, strain 0.001", 0.5 * 1.468**3 * p11 * 0.001, 0.00019)
say("silica index drop across, strain 0.001", 0.5 * 1.468**3 * p12 * 0.001, 0.00043)
pe = 0.5 * 1.468**2 * (p12 - 0.17 * (p11 + p12))
say("fibre p_e", pe, 0.22)
say("light sees this much of a fibre stretch", 1 - pe, 0.78)
say("GaAs: 2 p44 over p11 - p12", 2 * 0.072 / 0.025, 5.8)
lag = lambda d, n: 0.5 * n**3 * abs(d) * 1e-4 * 2e-3 * 1e9
say("GaAs block at 0 degrees, nm", lag(-0.165 + 0.140, 3.44), 102)
say("GaAs block at 45 degrees, nm", lag(2 * 0.072, 3.44), 586)
say("glass block, nm", lag(p11 - p12, 1.45), 45)
say("problem 1: p44", (0.10 - 0.22) / 2, -0.060)
say("problem 2: light path grows, um", 1.468 * (1 - pe) * 1.0, 1.15)

# sound-that-bends-light: tellurium dioxide, red light 633 nm, sound beam 20 mm long and 2 mm high
ws, lam6, L6, H6 = 4200, 633e-9, 0.020, 0.002
P100 = lam6**2 * H6 / (2 * 35e-15 * L6)
say("stripe spacing at 80 MHz, um", 1e6 * ws / 80e6, 52.5)
say("angle between the beams at 80 MHz, mrad", 1e3 * lam6 * 80e6 / ws, 12.1)
say("same in degrees", math.degrees(lam6 * 80e6 / ws), 0.69)
say("power that bends all, W", P100, 0.57)
say("half that power bends", math.sin(math.pi / 2 * math.sqrt(0.5))**2, 0.80)
say("first dark tilt at full power, mrad outside", 1e3 * 2.26 * (ws / 80e6) / L6 * math.sqrt(3) / 2, 5.1)
say("Q at 80 MHz", 2 * math.pi * lam6 * L6 / (2.26 * (ws / 80e6)**2), 13)
def coupled(X, Y, n=2000):    # the two waves along the path, step by step (Runge-Kutta), to test the formula for eta
    f = lambda z, a, b: (-1j * X * b * complex(math.cos(2 * Y * z), math.sin(2 * Y * z)), -1j * X * a * complex(math.cos(2 * Y * z), -math.sin(2 * Y * z)))
    a, b, h = 1 + 0j, 0j, 1 / n
    for i in range(n):
        z = i * h
        k1 = f(z, a, b); k2 = f(z + h / 2, a + h / 2 * k1[0], b + h / 2 * k1[1])
        k3 = f(z + h / 2, a + h / 2 * k2[0], b + h / 2 * k2[1]); k4 = f(z + h, a + h * k3[0], b + h * k3[1])
        a, b = a + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), b + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    return abs(b)**2
for X, Y in ((0.5, 1.0), (math.pi / 2, 2.0), (2.0, 0.7)):
    say("bent share from the two waves, X %.2f Y %.1f" % (X, Y), coupled(X, Y), round(X**2 * math.sin(math.hypot(X, Y))**2 / (X**2 + Y**2), 4), 0.002)
say("glass couples this many times less", 35 / 1.5, 23)
for f, share in ((90e6, 0.92), (120e6, 0.02)):     # steering: the laser stays at the best slant for 80 MHz, full power
    X, Y = math.pi / 2, math.pi * 0.020 * (lam6 * (f - 80e6) / (2 * ws) / 2.26) / (ws / f)
    say("bent share at %d MHz, slant left at 80 MHz" % (f / 1e6), (X * math.sin(math.hypot(X, Y)) / math.hypot(X, Y))**2, share, 0.2)
say("problem 1: angle at 200 MHz, degrees", math.degrees(lam6 * 200e6 / ws), 1.73)
say("problem 2: share at a tenth of the full power", math.sin(math.pi / 2 * math.sqrt(0.1))**2, 0.23)

# the oval in how-few-numbers: under a squeeze along the press (strain -1) the change of 1/n^2 is larger along the press
# than across it for both materials, so the index is larger ACROSS the press: the long side of the cut lies across
for who, p11, p12 in (("gallium arsenide", -0.165, -0.140), ("glass", 0.121, 0.270)):
    say(who + ": index larger across the press (1 = yes)", float((p11 - p12) * -1 > 0), 1)

# light-switched-by-sound: rise time of a Gaussian beam of 1/e^2 width d crossed by a sharp front, and the colour change
from statistics import NormalDist
rf = 2 * NormalDist().inv_cdf(0.9) / 4          # 10% to 90% in units of d / v
say("rise time over d/v", rf, 0.64)
say("change of wavelength at 80 MHz, pm", 1e12 * (633e-9)**2 * 80e6 / 299792458, 0.11, 0.03)
say("rise, 0.1 mm beam, ns", 1e9 * rf * 1e-4 / 4200, 15)
say("rise, 1 mm beam, ns (about 150)", 1e9 * rf * 1e-3 / 4200, 150)
say("problem 1: beam width for 5.0 ns, um", 1e6 * 5.0e-9 * 4200 / rf, 33)
say("problem 2: twice through, MHz", 2 * 80, 160)
say("stripes at 80 MHz in tellurium dioxide, um", 4200 / 80e6 * 1e6, 52.5)
say("stripes at 80 MHz in glass, wider apart, um", 5965 / 80e6 * 1e6, 74.6)

# a-fibre-that-listens: echo time z = c t / 2n, flash rate, and the turn of the echo's phase with stretch, n = 1.468, 1550 nm
c8, n8 = 299792458, 1.468
rad = 4 * math.pi * n8 * 0.78 / 1550e-9          # radians per metre of stretch
say("index change factor of stretched silica", 1 - n8**2 / 2 * (0.27 - 0.17 * (0.121 + 0.27)), 0.78)
say("echo time over 10 km, us", 1e6 * 2 * n8 * 1e4 / c8, 98)
say("most flashes a second over 10 km", c8 / (2 * n8 * 1e4), 10200)
say("turn per um of stretch, rad", rad * 1e-6, 9.28)
say("turn for 1 part in 1e9 over 10 m, rad", rad * 10e-9, 0.093)
say("stretch for one full turn, nm", 1e9 * 2 * math.pi / rad, 677)
say("quiz: distance for 20 us, km", c8 * 20e-6 / (2 * n8) / 1000, 2, 0.03)
say("problem 1: place for 30 us, with c = 3.0e8 as written, km", 3.0e8 * 30e-6 / (2 * n8) / 1000, 3.07, 0.002)
say("problem 2: stretch for 0.50 rad, nm", 1e9 * 0.50 / rad, 54)

# how-well-a-fibre-hears: piece heard cT/2n, highest pitch c/4nL, the signal between two marks, n = 1.468
c9, n9 = 299792458, 1.468
say("piece of fibre for 100 ns, m", c9 * 100e-9 / (2 * n9), 10.2)
say("highest pitch for 10 km, Hz", c9 / (4 * n9 * 1e4), 5100)
say("highest pitch for 50 km, Hz", c9 / (4 * n9 * 5e4), 1020)
say("highest pitch for 40 km, Hz (below 3400)", c9 / (4 * n9 * 4e4), 1280)
say("smallest strain for 0.01 rad over 10 m, 1e-10", 1e10 * 0.01 / (4 * math.pi * n9 * 0.78 / 1550e-9) / 10, 1.1, 0.03)
# the sum of a cosine strain over G against the formula G sin(pi G / L)/(pi G / L), at its largest phase
G9, L9 = 8.0, 10.0
quad = abs(sum(math.cos(2 * math.pi * ((i + 0.5) / 4000 * G9 - G9 / 2) / L9) for i in range(4000)) * G9 / 4000)
say("signal for G = 8 m, wave 10 m", quad, (L9 / math.pi) * abs(math.sin(math.pi * G9 / L9)), 1e-4)
say("problem 1: flash for 2.0 m, ns", 1e9 * 2 * n9 * 2.0 / c9, 19.6)
say("problem 2: highest pitch for 25 km, kHz", c9 / (4 * n9 * 2.5e4) / 1000, 2.04)

# light-you-can-hear: p0 = Gamma mu F, the pulse at distance r, and how a bell-shaped flash lowers its peak
say("blood absorption at 800 nm, per cm (150 g/l, Prahl 816)", 2.303 * 816 * 150 / 64500, 4.4)
q0 = 0.2 * 440 * 10                        # pascal for 1 mJ/cm^2
say("jump in pressure, Pa", q0, 880)
say("warming, thousandths of a degree", 440 * 10 / 4.18e6 * 1000, 1.1, 0.05)
say("peak at 20 mm from a drop of radius 0.5 mm, Pa", q0 * 0.5 / 40, 11)
say("arrival, us", 0.02 / 1500 * 1e6, 13, 0.03)
say("length of the pulse, us", 1e-3 / 1500 * 1e6, 0.67)
# the longest flash that keeps 90 % of the peak, by adding the sharp N over a bell-shaped flash
def kept(ns_):
    sd, h9 = ns_ / 1000 / 2.3548, 0.5e-3 / 1500 * 1e6
    def at(t):
        n = 800; ds = 2 * h9 / n
        return sum(-(-h9 + (i + 0.5) * ds) / h9 * math.exp(-((t - (-h9 + (i + 0.5) * ds)) / sd) ** 2 / 2) * ds for i in range(n)) / (sd * math.sqrt(2 * math.pi))
    return max(at(-h9 - 2 * sd + i * (h9 + 2 * sd) / 300) for i in range(301))
say("share of the peak kept by a 28 ns flash (figure's answer)", kept(28.2), 0.907)
say("share of the peak kept by a 32 ns flash (just under 90 %)", kept(31.6), 0.895, 0.004)
say("problem 1: width for 0.20 us, mm", 1500 * 0.20e-6 * 1000, 0.30)

# seeing-blood-with-sound: Prahl's table [with, without oxygen] at 750 and 850 nm; which is louder; time to distance
ox, no = (518, 1058), (1405, 691)
R = lambda s_: (s_ * ox[0] + (1 - s_) * no[0]) / (s_ * ox[1] + (1 - s_) * no[1])
say("ratio at full oxygen", R(1), 0.49)
say("ratio at 70 per cent", R(0.7), 0.83)
say("ratio with none", R(0), 2.03)
say("without oxygen louder at 750 nm and fainter at 850 (1 = yes)", float(no[0] > ox[0] and no[1] < ox[1]), 1)
say("the solved formula gives back s = 0.3", (1405 - 691 * R(0.3)) / (887 + 367 * R(0.3)), 0.3, 1e-3)
say("time for 3 cm, us", 0.03 / 1500 * 1e6, 20)
say("wavelength at 5 MHz, mm", 1500 / 5e6 * 1000, 0.3)
say("quiz: distance after 10 us, mm", 1500 * 10e-6 * 1000, 15)
say("problem 1: oxygen for ratio 1.2", (1405 - 691 * 1.2) / (887 + 367 * 1.2), 0.43)
say("problem 2: distances, mm (30 and 36)", 1500 * (20e-6 + 24e-6) * 1000, 66)

# light-that-bounces-off-sound: n = 1.468, 1550 nm, v = 5730 m/s; water at 532 nm
n, lam, v = 1.468, 1550e-9, 5730
f = 2 * n * v / lam
say("stripes apart, nm", lam / (2 * n) * 1e9, 528)
say("pitch of that sound, GHz", f / 1e9, 10.85, 0.002)
say("sound speed that gives 10.85 GHz, m/s", 10.85e9 * lam / (2 * n), 5730, 0.001)
say("slower than in pure glass, 5960 m/s (1 = yes)", float(v < 5960), 1)
say("move in wavelength, nm", lam ** 2 * f / 299792458 * 1e9, 0.087)
say("line width for a life of 10 ns, MHz (about 30)", 1 / (math.pi * 10e-9) / 1e6, 30, 0.07)
say("way gone in 10 ns, um (about 60)", v * 10e-9 * 1e6, 60, 0.05)
say("light in glass, one wave, um", lam / n * 1e6, 1.056)
# the sign: a sound running away from the light lowers the pitch (a receding mirror), one coming raises it
u = 299792458 / n
say("away from the light: pitch lower (1 = yes)", float((u - v) / (u + v) < 1), 1)
say("towards the light: pitch higher (1 = yes)", float((u + v) / (u - v) > 1), 1)
echo = lambda d: (math.sin(20 * 2 * math.pi * n * d / 1.55) / (20 * math.sin(2 * math.pi * n * d / 1.55))) ** 2
say("echo at 0.528 um, of the most", echo(0.528), 1)
say("echo at 0.4 um, under a tenth (1 = yes)", float(echo(0.4) < 0.1), 1)
say("25 MHz by stretch alone, millionths", 25 / 0.05, 500)
say("problem 1: water at 532 nm, GHz", 2 * 1.333 * 1480 / 532e-9 / 1e9, 7.4)
say("problem 2: 40 MHz of stretch, millionths", 40 / 0.05, 800)

# light-that-makes-its-own-sound: g = 2.5e-11 m/W, A = 80 um^2, 0.2 dB/km, faint start 1e-9
al = 0.2 * math.log(10) / 10
leff = lambda km: (1 - math.exp(-al * km)) / al
G = lambda mW, km: 2.5e-11 * mW * 1e-3 * leff(km) * 1e3 / 80e-12
def back(g):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        r = (lo + hi) / 2
        if r * (1 - r) / (math.expm1(g * (1 - r)) + 1 - r) > 1e-9: hi = r
        else: lo = r
    return lo
th = lambda km: 21 * 80e-12 / (2.5e-11 * leff(km) * 1e3) * 1e3
say("effective length of 20 km, km", leff(20), 13.1, 0.005)
say("threshold, 20 km, mW", th(20), 5.1)
say("threshold, 1 km, mW", th(1), 69)
say("problem 2: effective length of 50 km, km", leff(50), 19.5, 0.005)
say("problem 2: threshold of 50 km, mW", th(50), 3.4)
say("share back at the threshold, 20 km", back(21), 0.12)
say("share back at G = 40", back(40), 0.52, 0.02)
say("share back at G = 60", back(60), 0.68)
say("2 mW into 20 km: share back is tiny (1 = yes)", float(back(G(2, 20)) < 1e-5), 1)
say("share of the energy kept by the sound, 1 part in", 193.4e12 / 10.85e9, 18000)
say("half comes back at this power in 20 km, mW (inside the slider)", float(back(G(10, 20)) > 0.5), 1)

# how-a-material-swallows-light: Pope and Fry (per cm x 100), Prahl (cm-1/M, 150 g/L, 64500 g/mol)
say("water at 630 nm, per metre", 0.002916 * 100, 0.29)
say("water at 450 nm, per metre", 0.0000922 * 100, 0.0092)
say("blood at 630 nm, per mm", 2.303 * 610 * 150 / 64500 / 10, 0.327)
say("blood at 450 nm, per mm", 2.303 * 62816 * 150 / 64500 / 10, 33.6)
say("half depth in water, red, m", math.log(2) / 0.29, 2.4)
say("left at 10 m of water, red", math.exp(-2.9), 0.05, 0.11)
say("four metres of a quarter taken each, left of 100", 100 * 0.75 ** 4, 32, 0.03)
say("thin layer: half width in steps", math.sqrt(0.1 / -math.log((1 + math.exp(-0.1)) / 2) - 1), 1, 0.03)
say("amount for three times as wide, black in the middle", math.exp(-10 * math.log(2)) , 0.001, 0.03)
say("problem 1: three sheets of 40 per cent", 0.4 ** 3, 0.064)
say("problem 2: half the dye", math.sqrt(0.1), 0.32)

# how-long-light-remembers: length = lam^2 / spread; a wide lamp washes the stripes out at d = lam D / w
say("white, 300 nm at 550, um", 550 ** 2 / 300 / 1000, 1, 0.02)
say("green lamp, 20 nm, um", 550 ** 2 / 20 / 1000, 15, 0.02)
say("sodium pair 0.6 nm: stripes come back after, mm", 589.3 ** 2 / 0.6 / 1e6, 0.58, 0.01)
say("gas laser 1.5 GHz, m", 299792458 / 1.5e9, 0.2, 0.01)
say("laser 1 MHz, m", 299792458 / 1e6, 300)
say("lamp 1 mm at 1 m: slits, mm", 550e-9 * 1 / 1e-3 * 1e3, 0.55)
say("problem 1: 10 nm at 850, um", 850 ** 2 / 10 / 1000, 72, 0.01)
say("problem 2: sun 0.53 degrees, um", 550e-9 / math.radians(0.53) * 1e6, 59, 0.01)

# crystals-that-turn-light: quarter wave d = lam / 4 dn; round trip to the detector sin^2 2a sin^2 delta
say("quartz quarter-wave sheet, um", 0.633 / (4 * 0.009), 17.6, 0.005)
say("calcite quarter-wave sheet under 1 um", 0.633 / (4 * 0.172), 0.92, 0.01)
say("packing tape quarter wave, um", 0.633 / (4 * 0.012), 13, 0.02)
def _det(a, w):                                   # Jones: there and back through the sheet, the crosswise part
    a = math.radians(a); d = 4 * math.pi * w
    return abs(math.cos(a) * math.sin(a) * (1 - complex(math.cos(d), math.sin(d)))) ** 2
say("quarter wave at 45: all to the detector", _det(45, 0.25), 1, 1e-9)
say("half wave at 45: none", _det(45, 0.5) + 1, 1, 1e-9)
say("Jones against the formula, 30 degrees, 0.1 wave", _det(30, 0.1), math.sin(math.radians(60)) ** 2 * math.sin(2 * math.pi * 0.1) ** 2, 1e-9)
say("problem 1: half wave at 15, through the old filter", math.cos(math.radians(30)) ** 2, 0.75, 1e-9)

# a-voltage-that-switches-light: V_pi = lam d / (n^3 r L); two arms give cos^2
_vp = lambda L: 1550e-9 * 10e-6 / (2.14 ** 3 * 30.9e-12 * L)
say("one arm, 2 cm, volts", _vp(0.02), 2.6, 0.02)
say("both arms, volts", _vp(0.02) / 2, 1.3, 0.02)
say("problem 1: 1 cm, volts", _vp(0.01), 5.1, 0.01)
say("problem 2: a quarter of V_pi", math.cos(math.pi / 8) ** 2, 0.85, 0.01)
say("two arms turned opposite ways, at 0.3 V_pi", abs((complex(math.cos(0.15 * math.pi), math.sin(0.15 * math.pi)) + complex(math.cos(0.15 * math.pi), -math.sin(0.15 * math.pi))) / 2) ** 2, math.cos(0.15 * math.pi) ** 2, 1e-9)

# the picture: each arm is V / 4 V_pi waves late or early, so the two are half a wave apart at V_pi
say("figure: waves between the arms at V_pi", 2 * float("s.V / (4 * VP)" in (pathlib.Path(__file__).resolve().parent / "lessons/a-voltage-that-switches-light/figure.js").read_text(encoding="utf-8")) / 4, 0.5, 1e-9)

# a-one-way-street-for-light: turn = V B L; forward cos^2(45 - turn), back cos^2(45 + turn); sugar turns back
say("TGG: field for 45 degrees in 20 mm", math.pi / 4 / (134 * 0.02), 0.29, 0.02)
say("1 degree of error leaks", math.sin(math.radians(1)) ** 2, 0.0003, 0.02)
say("problem 1: 0.10 T, 50 mm, degrees", math.degrees(134 * 0.10 * 0.05), 38, 0.02)
say("problem 2: field at V = 40", math.pi / 4 / (40 * 0.02), 0.98, 0.01)
say("turn 45: passes going", math.cos(math.radians(45 - 45)) ** 2, 1, 1e-9)
say("turn 45: stopped coming back", math.cos(math.radians(45 + 45)) ** 2 + 1, 1, 1e-9)

# two-reds-make-a-green: share = tanh^2 sqrt(eta P); a bent swing E + c E^2
_sh = lambda P: math.tanh(math.sqrt(0.02 * P)) ** 2
say("1 W turned green", _sh(1), 0.020, 0.02)
say("10 W turned green", _sh(10), 0.18, 0.03)
say("100 W turned green", _sh(100), 0.79, 0.01)
say("problem 1: four times the weak light", (1.2 / 0.3) ** 2, 16, 1e-9)
say("problem 2: 1550 nm doubled", 1550 / 2, 775, 1e-9)
_x = [0.4 * math.cos(2 * math.pi * i / 64) for i in range(64)]
_y = [v + 0.25 * v * v for v in _x]
say("part at twice the rhythm, c A^2 / 2", 2 * abs(sum(y * complex(math.cos(4 * math.pi * i / 64), -math.sin(4 * math.pi * i / 64)) for i, y in enumerate(_y))) / 64, 0.25 * 0.4 ** 2 / 2, 1e-6)

# keeping-in-step: indices from Eimerl (barium borate) and Zelmon (lithium niobate)
_o = lambda l: math.sqrt(2.7405 + 0.0184 / (l * l - 0.0179) - 0.0155 * l * l)
_e = lambda l: math.sqrt(2.3730 + 0.0128 / (l * l - 0.0156) - 0.0044 * l * l)
_ln = lambda l: math.sqrt(1 + 2.9804 * l * l / (l * l - 0.02047) + 0.5981 * l * l / (l * l - 0.0666) + 8.9543 * l * l / (l * l - 416.08))
_n1, _no, _ne = _o(1.064), _o(0.532), _e(0.532)
_nth = lambda a: 1 / math.sqrt((math.cos(a) / _no) ** 2 + (math.sin(a) / _ne) ** 2)
_pk = math.asin(math.sqrt((_n1 ** -2 - _no ** -2) / (_ne ** -2 - _no ** -2)))
say("barium borate, no tilt: index difference", _no - _n1, 0.020, 0.02)
say("green largest at, um", 1.064 / (4 * (_no - _n1)), 13.4, 0.005)
say("match at, degrees", math.degrees(_pk), 22.9, 0.003)
say("5 mm: first zero off the peak, degrees", math.degrees(1.064 / (2 * 5000) / abs((_nth(_pk + 1e-5) - _nth(_pk - 1e-5)) / 2e-5)), 0.066, 0.02)
say("lithium niobate index, 1064", _ln(1.064), 2.156, 0.001)
say("lithium niobate index, 532", _ln(0.532), 2.234, 0.001)
say("poling period, um", 1.064 / (2 * (_ln(0.532) - _ln(1.064))), 6.8, 0.01)
say("poled against perfect", (2 / math.pi) ** 2, 0.41, 0.02)
say("problem 1: difference 0.012", 1.064 / (4 * 0.012), 22, 0.01)

# which way a delay goes in the laser figures, read from their code: a wave that runs right and is late has its crests further back
_js = lambda n: (pathlib.Path(__file__).resolve().parent / "lessons" / n / "figure.js").read_text(encoding="utf-8")
_sign = lambda n, pat: {"+": 1, "-": -1}[re.search(pat, _js(n)).group(1)]
say("how-long-light-remembers: later crest, waves (minus is behind)", -0.25 * _sign("how-long-light-remembers", r"phase\(p ([+-]) D, M\) \+ slip"), -0.25, 1e-9)
_a3 = _sign("crystals-that-turn-light", r"\(3 \* z - t \* 0\.6 ([+-]) lag \* z\)")
say("crystals-that-turn-light: the slower swing reaches the far side later", float(0.6 ** -1 * (3 + _a3 * 0.25) > 0.6 ** -1 * 3), 1, 1e-9)
say("crystals-that-turn-light: fig2 delays the swing too", float("(p) => out(th, -w, p)" in _js("crystals-that-turn-light")), 1, 1e-9)
say("a-voltage-that-switches-light: upper crest, waves (minus is behind)", -0.25 * _sign("a-voltage-that-switches-light", r"t \* 0\.7 ([+-]) lag\)"), -0.25, 1e-9)
say("keeping-in-step: with no tilt the green is slower than the infrared", float(_no > _n1), 1, 1e-9)

# every home tile stays inside its box, 240 by 150
def _outside(svg):
    worst, size = 0.0, {"m": 2, "l": 2, "h": 1, "v": 1, "c": 6, "s": 4, "q": 4, "t": 2, "a": 7, "z": 0}
    over = lambda x, y: max(-x, x - 240, -y, y - 150, 0)
    for d in re.findall(r'\sd="([^"]+)"', svg):
        x = y = x0 = y0 = 0.0
        for cmd, rest in re.findall(r"([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)", d):
            n = [float(v) for v in re.findall(r"-?(?:\d*\.\d+|\d+)(?:e-?\d+)?", rest)]
            k, rel = cmd.lower(), cmd.islower()
            if k == "z": x, y = x0, y0; continue
            for i in range(0, len(n), size[k]):
                g = n[i:i + size[k]]; bx, by = (x, y) if rel else (0.0, 0.0)
                if k == "h": x = bx + g[0]
                elif k == "v": y = by + g[0]
                else:
                    pairs = [g[5:7]] if k == "a" else [g[j:j + 2] for j in range(0, len(g), 2)]
                    for px, py in pairs[:-1]: worst = max(worst, over(bx + px, by + py))
                    x, y = bx + pairs[-1][0], by + pairs[-1][1]
                if k == "m" and i == 0: x0, y0 = x, y
                worst = max(worst, over(x, y))
    for attrs in re.findall(r"<circle([^>]*)>", svg):
        a = {k: float(v) for k, v in re.findall(r'\b(cx|cy|r)="(-?[\d.]+)"', attrs)}
        cx, cy, r = a.get("cx", 0), a.get("cy", 0), a.get("r", 0)
        worst = max(worst, over(cx - r, cy - r), over(cx + r, cy + r))
    return worst
_pics = {}; exec((pathlib.Path(__file__).resolve().parent / "pictures.py").read_text(encoding="utf-8"), _pics)
# older tiles that run off the edge on purpose (beams, field lines, backgrounds); looked at on 24 December 2026
_clipped = set("""light-comes-in-lumps two-ways-at-once one-photon-two-roads you-cannot-pin-it-down why-a-small-box-has-steps the-shape-of-an-atom metal-without-resistance why-glass-splits-colours light-in-circles how-still-waves-move a-spring-that-never-rests through-the-wall which-jumps-shine why-atoms-hold-together light-from-a-junction a-current-from-light why-hot-things-glow a-current-is-a-magnet turned-or-pulled spin-has-two-answers the-quantum-bit one-machine-two-jobs pulled-in-or-pushed-out why-iron-remembers flip-the-spins what-waves-in-light why-the-sky-is-blue light-that-cannot-get-out how-a-lens-makes-a-picture squeeze-light-and-it-spreads colours-of-a-soap-film a-filter-that-lets-more-through holding-a-bead light-between-two-mirrors getting-light-into-a-ring a-ring-that-warms-itself a-ruler-made-of-light""".split())
_out = {n: round(_outside(v), 1) for n, v in _pics["PICTURES"].items() if n not in _clipped and _outside(v) > 1}
if _out: print("tiles outside 240 by 150:", _out)
say("home tiles that leave 240 by 150", len(_out), 0, 1e-9)

# why-a-line-is-never-sharp: 1/(2 pi tau) for the life; (2f/c) sqrt(2 ln2 kT/m) for the motion
_dop = lambda nm, u, T: 2 / (nm * 1e-9) * math.sqrt(2 * math.log(2) * 1.380649e-23 * T / (u * 1.66053907e-27))
say("sodium life 16.2 ns, MHz", 1 / (2 * math.pi * 16.25e-9) / 1e6, 9.8, 0.005)
say("sodium at 300 K, MHz", _dop(589.2, 22.99, 300) / 1e6, 1320, 0.005)
say("motion against life", _dop(589.2, 22.99, 300) * 2 * math.pi * 16.25e-9, 130, 0.04)
say("neon 632.8 nm at 400 K, MHz", _dop(632.8, 20.18, 400) / 1e6, 1520, 0.01)
say("mercury 546 nm at 300 K, MHz", _dop(546.1, 200.59, 300) / 1e6, 480, 0.01)
say("problem 1: a life of 1 us, MHz", 1 / (2 * math.pi * 1e-6) / 1e6, 0.16, 0.01)
say("problem 2: sodium at 600 K, MHz", _dop(589.2, 22.99, 600) / 1e6, 1860, 0.005)
say("heavier moves slower: mercury against helium", float(_dop(546.1, 200.59, 300) < _dop(587.6, 4.0026, 300)), 1, 1e-9)

_f8 = (pathlib.Path(__file__).resolve().parent / "lessons/why-a-line-is-never-sharp/figure.js").read_text(encoding="utf-8")
say("figure: atoms coming towards the slit are violet, and violet lines are at higher frequency", float("dir > 2 ? k.violet" in _f8 and "towards the slit →" in _f8 and "i > 4 ? k.violet" in _f8), 1, 1e-9)

# which-colours-a-laser-picks: comb spacing c/2L; bell of width 1.51 GHz; lasing where r * bell > 1
_c, _W = 299792458, 1.51e9
_bell = lambda f: math.exp(-4 * math.log(2) * (f / _W) ** 2)
_n = lambda L, r, move: sum(r * _bell((m - move) * _c / (2 * L)) > 1.001 for m in range(-60, 61))
say("spacing at 30 cm, MHz", _c / 0.6 / 1e6, 500, 0.002)
say("width above the loss at r = 2, GHz", _W * math.sqrt(math.log2(2)) / 1e9, 1.5, 0.01)
say("colours at 30 cm, r = 2: fewest", min(_n(0.30, 2, i / 200) for i in range(200)), 3, 1e-9)
say("colours at 30 cm, r = 2: most", max(_n(0.30, 2, i / 200) for i in range(200)), 4, 1e-9)
say("most colours under 10 cm at r = 2", max(_n(L / 100, 2, i / 200) for L in range(5, 10) for i in range(200)), 1, 1e-9)
say("most colours under 10 cm, up to r = 3", max(_n(L / 100, 3, i / 200) for L in range(5, 11) for i in range(200)), 2, 1e-9)
say("spread of the colours, nm", (633e-9) ** 2 * 1.5e9 / _c * 1e9, 0.002, 0.03)
say("problem 1: spacing at 15 cm, GHz", _c / 0.30 / 1e9, 1.0, 0.002)
say("problem 2: chip spacing, GHz", _c / (2 * 3.6 * 0.30e-3) / 1e9, 139, 0.005)
say("problem 2: chip spacing, nm", (850e-9) ** 2 / (2 * 3.6 * 0.30e-3) * 1e9, 0.33, 0.02)
_f9 = (pathlib.Path(__file__).resolve().parent / "lessons/which-colours-a-laser-picks/figure.js").read_text(encoding="utf-8")
say("figure: a mirror moved outwards lowers each colour", float("m * sp - move / 316 * sp" in _f9), 1, 1e-9)

# a-laser-in-a-tube-of-gas: steps from NIST (cm-1), the red photon, and the chosen rate model of fig1
_cm = 8065.544
_he, _lo, _red = 166277.4403 / _cm, 150858.5079 / _cm, 1239.842 / 632.99
_up = _lo + _red
say("helium waiting step, eV", _he, 20.62, 0.001)
say("neon lower step, eV", _lo, 18.70, 0.001)
say("neon upper step, eV", _up, 20.66, 0.001)
say("gap, eV", _up - _he, 0.05, 0.08)
say("kT at 400 K, eV", 8.617e-5 * 400, 0.034, 0.02)
say("best share of the energy, percent", _red / _up * 100, 9.5, 0.01)
say("problem 1: photons each second", 1e-3 / (6.626e-34 * 299792458 / 633e-9), 3.2e15, 0.01)
say("problem 2: share of power, percent", 1e-3 / (1500 * 5e-3) * 100, 0.013, 0.03)
def _rates(x, I, w):
    passed = I * x * (1 - x) / (1 - x + 0.03); up = passed + 0.05 * I * (1 - x); direct = 2 * I * (1 - x); waiting = (up + direct) * w / 10
    return math.floor(2 * up + 0.5), math.floor(2 * 0.1 * (up + direct + 0.3 * I * waiting) + 0.5)
_settings = [(I, w / 2) for I in range(3, 21) for w in range(2, 21)]
say("figure: pure neon never has more up than down", float(all(_rates(0, I, w)[0] <= _rates(0, I, w)[1] for I, w in _settings)), 1, 1e-9)
say("figure: 90% helium always has more up than down", float(all(_rates(0.9, I, w)[0] > _rates(0.9, I, w)[1] for I, w in _settings)), 1, 1e-9)
_best = max(range(0, 96, 5), key=lambda x: _rates(x / 100, 10, 2)[0] - _rates(x / 100, 10, 2)[1])
say("figure: the best share of helium lies from 80 to 91 percent", float(80 <= _best <= 91), 1, 1e-9)
say("figure: the lower-step dots fit (at most 60)", float(max(_rates(x / 100, I, w)[1] for x in range(0, 96, 5) for I, w in _settings) <= 60), 1, 1e-9)
say("fig2: widest tube that lasers at loss 0.5, mm", 2 / 0.5, 4, 1e-9)
_f10 = (pathlib.Path(__file__).resolve().parent / "lessons/a-laser-in-a-tube-of-gas/figure.js").read_text(encoding="utf-8")
say("figure: the check uses the figure's own rates", float(all(t in _f10 for t in ("I * x * (1 - x) / (1 - x + 0.03)", "0.05 * I * (1 - x)", "2 * I * (1 - x)", "0.1 * (up + direct + 0.3 * I * waiting)", "const gain = (w) => 2 / w"))), 1, 1e-9)

# one-giant-flash: the two counts solved anew, and the closed forms
def _flash(r):
    n, q, h, top, t = float(r), 0.001, 0.005, 0.0, 0.0
    while t < 200 and not (n < 1 and q < 0.02 * top):
        n1, q1 = n - h / 2 * n * q, q + h / 2 * (n - 1) * q
        n, q, t = n - h * n1 * q1, q + h * (n1 - 1) * q1, t + h; top = max(top, q)
    used = 1 - n / r; peak = r - 1 - math.log(r)
    return used, peak, r * used / peak, top
for _r, _u, _l in ((2, 0.80, 5.2), (3, 0.94, 3.1), (5, 0.99, 2.1)):
    say("share used at r = %d" % _r, _flash(_r)[0], _u, 0.01)
    say("flash length at r = %d, stays" % _r, _flash(_r)[2], _l, 0.02)
say("the solved peak matches r - 1 - ln r at r = 3", _flash(3)[3], 3 - 1 - math.log(3), 0.01)
say("photon stay of the 30 cm laser, ns", 0.6 / (299792458 * math.log(2)) * 1e9, 2.9, 0.01)
say("length at r = 3, ns", _flash(3)[2] * 2.9, 9, 0.02)
say("0.10 J in 10 ns, MW", 0.10 / 10e-9 / 1e6, 10, 1e-9)
say("10 MW in kettles of 2 kW", 10e6 / 2000, 5000, 1e-9)
say("problem 1: average power, W", 10 * 0.10, 1.0, 1e-9)
say("problem 2: share of a full store, percent", (1 - math.exp(-1)) * 100, 63, 0.01)
say("first task reached: share used at r = 2.6 is 90 or more", float(_flash(2.6)[0] >= 0.9), 1, 1e-9)
_f11 = (pathlib.Path(__file__).resolve().parent / "lessons/one-giant-flash/figure.js").read_text(encoding="utf-8")
say("figure: the two counts as in the lesson", float("n1 = n - h / 2 * n * q, q1 = q + h / 2 * (n - 1) * q" in _f11), 1, 1e-9)

# the-shortest-flash: sums of equal waves, band against length, and the numbers for one laser
def _pw(N, phase, x):
    return abs(sum(complex(math.cos(j * x + phase(j)), math.sin(j * x + phase(j))) for j in range(N))) ** 2 / N
def _hash(i):
    v = math.sin(i * 12.9898 + 4.1) * 43758.5453
    return v - math.floor(v)
say("ten colours in step: peak over average", _pw(10, lambda j: 0, 0), 10, 1e-9)
say("figure: with 20 to 50 random colours no peak passes 8", float(all(_pw(N, lambda j: 2 * math.pi * _hash(j + 3), 2 * math.pi * i / 2400) <= 8 for N in range(20, 51) for i in range(0, 2400, 2))), 1, 1e-9)
_c, _l = 299792458, 800e-9
say("100 nm at 800 nm, THz", _c * 100e-9 / _l ** 2 / 1e12, 47, 0.01)
say("its shortest flash, fs", 0.441 / (_c * 100e-9 / _l ** 2) * 1e15, 9.4, 0.01)
say("its length in space, um", 0.441 / (_c * 100e-9 / _l ** 2) * _c * 1e6, 2.8, 0.02)
say("one swing at 800 nm, fs", _l / _c * 1e15, 2.7, 0.02)
say("flashes each second in 1.5 m, millions", _c / 3.0 / 1e6, 100, 0.002)
say("colours in the band", (_c * 100e-9 / _l ** 2) / (_c / 3.0), 470000, 0.01)
say("peak power at 1 W average, MW", 1.0 / (_c / 3.0) / (0.441 / (_c * 100e-9 / _l ** 2)) / 1e6, 1, 0.07)
say("helium-neon, 1.5 GHz: ps", 0.441 / 1.5e9 * 1e12, 300, 0.03)
say("titanium-sapphire, 128 THz: fs", 0.441 / 128e12 * 1e15, 3.4, 0.02)
say("problem 1: laser length, m", _c * 12.5e-9 / 2, 1.87, 0.01)
say("problem 2: band for 1 ps, THz", 0.441 / 1e-12 / 1e12, 0.44, 0.01)
say("problem 2: band for 1 ps, nm", _l ** 2 * (0.441 / 1e-12) / _c * 1e9, 0.94, 0.01)
say("a band of 120 nm gives at most 3 swings", float(0.441 / (_c * 120e-9 / _l ** 2) / (_l / _c) <= 3.05), 1, 1e-9)
_f12 = (pathlib.Path(__file__).resolve().parent / "lessons/the-shortest-flash/figure.js").read_text(encoding="utf-8")
say("figure: same band rule", float("0.441 * LAM * LAM / (C * nm * 1e-9) * 1e15" in _f12), 1, 1e-9)

# a-laser-on-a-chip: faces, threshold, current, slope, and the filled-band model of fig2
_R = (2.6 / 4.6) ** 2
say("each cut face reflects, percent", _R * 100, 32, 0.01)
_mir = math.log(1 / _R) / 0.030
say("mirrors cost, per cm", _mir, 38, 0.01)
say("needed gain, per cm", 10 + _mir, 48, 0.01)
_n = 1.5e18 + (10 + _mir) / (0.28 * 2.5e-16)
_J = 1.602e-19 * _n * 0.1e-4 / 2e-9
say("threshold current density, kA/cm2", _J / 1e3, 1.76, 0.01)
say("threshold current, mA", _J * (5e-4 * 0.030) * 1e3, 26.4, 0.01)
say("slope, mW per mA", 0.92 * 1.425 * _mir / (10 + _mir), 1.04, 0.01)
say("share leaving the ends", _mir / (10 + _mir), 38 / 48, 0.01)
say("light at 60 mA, mW", 1.04 * (60 - 26.4), 35, 0.01)
say("problem 1: gain for 0.60 mm, per cm", 10 + math.log(1 / 0.32) / 0.060, 29, 0.01)
say("problem 2: light at 45 mA, mW", 1.04 * (45 - 26.4), 19, 0.02)
say("gallium arsenide gap as wavelength, nm", 1239.84 / 1.424, 870, 0.002)
def _fermi(x):
    top = max(x, 0) + 30; d = top / 600
    return sum(math.sqrt((i + 0.5) * d) / (1 + math.exp((i + 0.5) * d - x)) for i in range(600)) * d * 2 / math.sqrt(math.pi)
def _level(r):
    a, b = -12.0, 40.0
    for _ in range(40):
        m = (a + b) / 2
        a, b = (m, b) if _fermi(m) < r else (a, m)
    return (a + b) / 2
_edge = lambda n: _level(n / 4.7e17) + _level(n / 9.0e18)
say("fig2: clear at the band edge at 1.3e18, not yet at 1.2e18", float(_edge(1.2e18) < -0.15 and abs(_edge(1.3e18)) < 0.15), 1, 1e-9)
say("figure: light that has left the laser moves away from it (1 = yes)", float("Math.sin(x * 0.11 - 7 * t) * Math.sin(x * 0.037 - 4 * t)" in _f12 and (0.11 - 0.037) * (7 - 4) > 0 and (0.11 + 0.037) * (7 + 4) > 0), 1, 1e-9)
say("figure: the flash outside is as fast as inside", (110 / 0.18) / (304 * 2), 1, 0.02)
_f13 = (pathlib.Path(__file__).resolve().parent / "lessons/a-laser-on-a-chip/figure.js").read_text(encoding="utf-8")
say("figure: same threshold and slope", float("ith: 26.4, slope: 1.04," in _f13), 1, 1e-9)
# the violet chip: typical start 26 mA and 1.1 mW for each mA (Shape Optics Technologies, 405 nm laser diode)
say("figure: the violet chip has the seller's typical start and slope (1 = yes)", float("ith: 26, slope: 1.1," in _f13), 1, 1e-9)
say("violet photon over infrared photon, energy", 870 / 405, 2, 0.1)
say("violet chip: photons out for each extra electron", 1.1 / (1239.84 / 405), 1 / 3, 0.1)
say("violet chip light at 60 mA, mW (graph goes to 40)", 0.004 * 26 + 1.1 * (60 - 26), 37.5, 0.01)
say("violet chip: first whole mA that gives 30 mW", next(I for I in range(27, 61) if 0.004 * 26 + 1.1 * (I - 26) >= 30), 54, 1e-9)

# light-held-in-a-sandwich: light held, current needed, walls and efficiency
_gam = lambda d: (lambda D: D * D / (2 + D * D))(2 * math.pi * d / 0.85 * math.sqrt(3.6 ** 2 - 3.4 ** 2))
_J = lambda d: 1.602e-19 * d * 1e-4 / 2e-9 * (1.5e18 + 48 / (_gam(d) * 2.5e-16)) / 1e3
say("share of light in 0.1 um", _gam(0.1), 0.28, 0.02)
say("share of light in 0.2 um", _gam(0.2), 0.60, 0.01)
say("current at 0.1 um, kA/cm2", _J(0.1), 1.76, 0.01)
_best = min((d / 1000 for d in range(20, 501)), key=_J)
say("best thickness, um", _best, 0.055, 0.03)
say("current at 2 um, kA/cm2", _J(2), 27, 0.02)
say("electron wall at 30 percent aluminium, eV", 0.79 * 0.3, 0.24, 0.02)
say("walls add to the change of gap, eV per unit x", 0.79 + 0.46, 1.247, 0.01)
say("196 below freezing is 77 K", 273.15 - 196, 77, 0.01)
say("input at 60 mA, mW", 60 * (1.5 + 2 * 0.06), 97, 0.01)
say("share out at 60 mA, percent", 35 / (60 * 1.62) * 100, 36, 0.01)
say("share out at 100 mA, percent", 1.04 * (100 - 26.4) / (100 * 1.7) * 100, 45, 0.01)
say("problem 1: D for 0.2 um", 2 * math.pi * 0.2 / 0.85 * math.sqrt(3.6 ** 2 - 3.4 ** 2), 1.75, 0.01)
say("problem 2: share, percent", 50 / (80 * 1.7) * 100, 37, 0.01)
say("problem 2: heat, mW", 80 * 1.7 - 50, 86, 0.01)
say("first task reached at 0.17 um", float(_gam(0.17) >= 0.5 and _gam(0.1) < 0.5), 1, 1e-9)
say("figure: the number held stops growing at the start (1 = yes)", float("Math.round(4 + Math.min(I, ITH) / 3)" in _f13), 1, 1e-9)
_f14 = (pathlib.Path(__file__).resolve().parent / "lessons/light-held-in-a-sandwich/figure.js").read_text(encoding="utf-8")
_out = lambda wall: min(1, 3 * math.exp(-wall / 0.026))
say("figure: at 30% aluminium almost none get out (1 = yes)", float("Math.min(1, 3 * Math.exp(-wall / 0.026))" in _f14 and max(_out(0.79 * 0.30), _out(0.46 * 0.30)) < 0.02), 1, 1e-9)
say("figure: at 5% aluminium most get out (1 = yes)", float(min(_out(0.79 * 0.05), _out(0.46 * 0.05)) > 0.5), 1, 1e-9)
say("figure: same index step and current numbers", float("N1 - (0.2 / 30) * al" in _f14 and "c * 48 / (share(d, al) * 2.5e-16)" in _f14 and "c * 1.5e18" in _f14), 1, 1e-9)

# a-wave-on-a-wire: speed and impedance of the cable, arrival times, drift, problems
_L, _C = 250e-9, 100e-12
say("speed, m/s", 1 / math.sqrt(_L * _C), 2.0e8, 0.002)
say("impedance, ohms", math.sqrt(_L / _C), 50, 0.002)
for _n, _e, _t in (("air", 1, 67), ("foam", 1.5, 82), ("solid", 2.25, 100)):
    say("20 m with %s, ns" % _n, 20 / (2.998e8 / math.sqrt(_e)) * 1e9, _t, 0.01)
say("9 V on 50 ohms, A", 9 / 50, 0.18, 1e-9)
say("drift speed at 0.18 A in a 1 mm core, um/s", 0.18 / (8.5e28 * 1.602e-19 * 0.785e-6) * 1e6, 17, 0.02)
say("board with epsilon 4.4, share of c", 1 / math.sqrt(4.4), 0.48, 0.01)
say("one tick of 3 GHz at half of c, cm", 1.5e8 / 3e9 * 100, 5.0, 0.01)
say("problem 1: 3 m of foam, ns", 3.0 / (3.0e8 / math.sqrt(1.5)) * 1e9, 12.2, 0.005)
_e1 = (pathlib.Path(__file__).parent / "lessons/a-wave-on-a-wire/figure.js").read_text(encoding="utf-8")
_lmin, _cmin = [float(re.search(r'name: "%s", label: "[^"]+", min: (\d+)' % n, _e1)[1]) for n in "LC"]
say("E1 fig2: no setting is faster than light", float(1 / math.sqrt(_lmin * 1e-9 * _cmin * 1e-12) <= 2.998e8), 1)
say("problem 2: speed, m/s", 1 / math.sqrt(300e-9 * 53e-12), 2.51e8, 0.01)
say("problem 2: ohms", math.sqrt(300e-9 / 53e-12), 75, 0.01)
say("fig2 task: speed kept", 1 / math.sqrt(500e-9 * 50e-12), 2.0e8, 0.002)
say("fig2 task: ohms doubled", math.sqrt(500e-9 / 50e-12), 100, 0.002)

# echoes-in-a-cable: reflection sizes, fault distance, switching-on steps, problems
_Z = 50
_g = lambda r: (r - _Z) / (r + _Z)
say("75 ohms on 50: gamma", _g(75), 0.2, 1e-9)
say("75 ohms on 50: power share", _g(75) ** 2, 0.04, 1e-9)
say("1 us of echo at 2e8 m/s, m", 2.0e8 * 1e-6 / 2, 100, 1e-9)
_a, _gl, _gs = _Z / (10 + _Z), _g(200), _g(10)
_v, _add, _steps = 0, _a * (1 + _gl), []
for _n in range(60):
    _v += _add
    _steps.append(_v)
    _add *= _gl * _gs
for _n, _q in enumerate((1.33, 0.80, 1.01, 0.93)):
    say("switching on, step %d, V" % (_n + 1), _steps[_n], _q, 0.01)
say("switching on, last value, V", _steps[-1], 200 / 210, 1e-9)
say("switching on, circuit rule, V", 200 / 210, 0.95, 0.01)
say("problem 1: break, m", 2.45e8 * 0.84e-6 / 2, 103, 0.01)
say("problem 2: gamma", _g(150), 0.5, 1e-9)
say("problem 2: power share", _g(150) ** 2, 0.25, 1e-9)

# waves-that-stand-on-a-line: wavelength, echo sizes, problems, the oven, and which way the two waves run
say("E3: wavelength at 100 MHz in the line, m", 2.0e8 / 100e6, 2.0, 1e-9)
say("E3: 150 ohm echo", (150 - 50) / (150 + 50), 0.5, 1e-9)
say("E3: largest over smallest at 150 ohms", 1.5 / 0.5, 3, 1e-9)
say("E3: problem 1, speed m/s", 333e6 * 0.60, 2.0e8, 0.002)
say("E3: problem 2, echo", (2 - 1) / (2 + 1), 0.333, 0.01)
say("E3: problem 2, share of power", ((2 - 1) / (2 + 1)) ** 2, 0.11, 0.02)
say("E3: oven wavelength, cm", 2.998e8 / 2.45e9 * 100, 12.2, 0.01)
say("E3: oven hot places apart, cm", 2.998e8 / 2.45e9 / 2 * 100, 6.1, 0.01)
_e3 = (pathlib.Path(__file__).parent / "lessons/waves-that-stand-on-a-line/figure.js").read_text(encoding="utf-8")
say("E3: wave runs right, echo runs left", float("Math.cos(Math.PI * x - w)" in _e3 and "Math.cos(Math.PI * (2 * LEN - x) - w)" in _e3), 1)

# getting-all-the-power-across: the share that comes back, the quarter-wave piece, the coating, the problems
import cmath as _cm
def _e4(Z, th):
    r1, r2 = (Z - 50) / (Z + 50), (200 - Z) / (200 + Z); e = _cm.exp(-2j * th)
    return abs((r1 + r2 * e) / (1 + r1 * r2 * e)) ** 2
def _e4line(Z, th):      # the same from the line formula, to check the figure's sum of all echoes
    zin = Z * (200 * _cm.cos(th) + 1j * Z * _cm.sin(th)) / (Z * _cm.cos(th) + 1j * 200 * _cm.sin(th))
    return abs((zin - 50) / (zin + 50)) ** 2
say("E4: all echoes and the line formula agree", float(max(abs(_e4(Z, th) - _e4line(Z, th)) for Z in (50, 75, 100, 200) for th in (0, 0.3, 1.2, 2.5)) < 1e-9), 1)
say("E4: with no piece", _e4(100, 0), 0.36, 1e-9)
say("E4: 100 ohms, a quarter wave, nothing back", float(_e4(100, math.pi / 2) < 1e-12), 1)
say("E4: at 200 MHz", _e4(100, math.pi), 0.36, 1e-9)
say("E4: at 300 MHz, nothing back", float(_e4(100, 3 * math.pi / 2) < 1e-12), 1)
say("E4: lowest whole MHz with under 10 percent back", min(f for f in range(30, 201) if _e4(100, math.pi * f / 200) < 0.1), 71, 1e-9)
say("E4: bare glass, one face", ((1.52 - 1) / 2.52) ** 2, 0.043, 0.02)
say("E4: with magnesium fluoride", ((1.52 - 1.38 ** 2) / (1.52 + 1.38 ** 2)) ** 2, 0.013, 0.05)
say("E4: ideal index on 1.52", math.sqrt(1.52), 1.23, 0.01)
say("E4: the later echoes add to r", sum((1 - 1 / 9) / 3 / 9 ** i for i in range(40)), 1 / 3, 1e-9)
say("E4: problem 1, ohms", math.sqrt(50 * 112.5), 75, 1e-9)
say("E4: problem 2, index", math.sqrt(1.70), 1.304, 0.001)
say("E4: a wave at 100 MHz in the cable, metres", 2.0e8 / 100e6, 2.0, 1e-9)
say("E4: problem 2, thickness nm", 550 / (4 * math.sqrt(1.70)), 105, 0.01)

# settle-spread-or-travel: the times on the old cable, heat and ink, the problems, and the figure's step-by-step solver
_R, _C = 2e-3, 2e-10      # ohms and farads for each metre
_at = lambda v, x: _R * _C * x * x / (4 * ([u for u in (i / 10000 for i in range(1, 30000)) if math.erfc(u) <= v][0]) ** 2)
say("E5: 10 percent at 3000 km, s", _at(0.1, 3e6), 0.67, 0.02)
say("E5: half at 3000 km, s", _at(0.5, 3e6), 4.0, 0.02)
say("E5: 1500 km takes a quarter", _at(0.5, 1.5e6) / _at(0.5, 3e6), 0.25, 1e-9)
say("E5: a wave over 3000 km, ms", 3e6 / 2e8 * 1000, 15, 1e-9)
say("E5: heat 10 cm in copper, s", 0.1 ** 2 / (2 * 1.11e-4), 45, 0.02)
say("E5: a small molecule 1 cm in water, hours", 0.01 ** 2 / (2 * 1.16e-9) / 3600, 12, 0.01)
say("E5: problem 1, seconds", 9 * 45, 405, 1e-9)
say("E5: problem 2, kHz", 0.04 / (2 * math.pi * 250e-9) / 1000, 25, 0.03)
def _e5(a, seconds, N=100, length=1.0, load=True):      # the scheme of figure.js; times in units of the wave's time over 3000 km
    M = int(N * length); dt = 1 / N; c = a * dt / 2; V = [0.0] * (M + 1); I = [0.0] * M; V[0] = 1.0
    for _ in range(int(math.ceil(seconds / 0.015 / dt - 1e-9))):
        for i in range(M): I[i] = ((1 - c) * I[i] - (V[i + 1] - V[i])) / (1 + c)
        for i in range(1, M): V[i] -= I[i] - I[i - 1]
        V[M] = I[M - 1]
    return V
_w = _e5(0, 0.0075)
say("E5: with no resistance a sharp front, half way at 7.5 ms", float(min(_w[:50]) > 0.999 and max(abs(v) for v in _w[52:]) < 1e-9), 1)
_long = _e5(2e-3 * 3e6 / 25, 0.6651, length=4.0)
say("E5: the solver on a long line agrees with erfc at 3000 km", _long[100], 0.1, 0.05)
_end = _e5(2e-3 * 3e6 / 25, 4.0)
say("E5: the solver settles to the straight line", float(max(abs(_end[i] - (6000 * (1 - i / 100) + 25) / 6025) for i in range(101)) < 0.01), 1)

# any-shape-from-simple-shapes: sizes of the simple waves, the sum's error, the rod's times, the problems
_b = lambda n, p: 2 * math.sin(n * math.pi * p) / (n * n * math.pi ** 2 * p * (1 - p))
say("E6: middle, first wave", _b(1, .5), 0.81, 0.005)
say("E6: middle, third wave", -_b(3, .5), 0.090, 0.005)
say("E6: middle, fifth wave", _b(5, .5), 0.032, 0.02)
for _n, _v in ((1, 0.74), (2, 0.30), (3, 0.134), (4, 0.047)): say("E6: one fifth along, wave %d" % _n, _b(_n, .2), _v, 0.02)
say("E6: one fifth along, the fifth wave is missing", float(abs(_b(5, .2)) < 1e-12), 1)
def _worst(N): return max(abs(sum(_b(n, .5) * math.sin(n * math.pi * i / 200) for n in range(1, N + 1)) - (i / 100 if i <= 100 else 2 - i / 100)) for i in range(201))
say("E6: fewest waves within 2 percent, middle", min(N for N in range(1, 40) if _worst(N) < 0.02), 21, 1e-9)
_tau = 0.01 / (math.pi ** 2 * 1.11e-4)
say("E6: rod, first wave falls to 37 percent, s", _tau, 9.1, 0.01)
say("E6: rod, third wave, s", _tau / 9, 1.0, 0.02)
say("E6: problem 1", 4 / math.pi * (1 - 1 / 3 + 1 / 5), 1.10, 0.005)
say("E6: problem 2, percent left", 100 * math.exp(-9), 0.012, 0.05)

# waves-in-every-direction: flat-wave numbers, the navigation signal and the problems
say("E7: field of 0.10 W at 1 m, mW on each square metre", 0.10 / (4 * math.pi) * 1000, 8.0, 0.01)
say("E7: its electric field, V/m", math.sqrt(2 * 376.73 * 0.10 / (4 * math.pi)), 2.4, 0.03)
say("E7: navigation wavelength, cm", 2.998e8 / 1575.42e6 * 100, 19, 0.01)
say("E7: 20 200 km at the speed of light, ms", 20200e3 / 2.998e8 * 1000, 67, 0.01)
say("E7: one thousand-millionth of a second, cm", 2.998e8 * 1e-9 * 100, 30, 0.01)
say("E7: problem 1, field V/m", math.sqrt(2 * 376.73 * 1e4 / (4 * math.pi * 1e8)), 0.077, 0.01)
say("E7: problem 2, wavelength m", 2 * math.pi / 5, 1.26, 0.01)
say("E7: problem 2, MHz", 2.998e8 / (2 * math.pi / 5) / 1e6, 239, 0.005)
say("E7: problem 2, degrees", math.degrees(math.atan2(4, 3)), 53, 0.01)
say("E7: at 30 degrees the spacing doubles", 1 / math.sin(math.radians(30)), 2, 1e-9)

# how-much-comes-back: Fresnel numbers, the special angles, the pane and the problems
def _e8(n, deg):
    a = math.radians(deg); ci = math.cos(a); ct = math.sqrt(1 - (math.sin(a) / n) ** 2)
    return ((ci - n * ct) / (ci + n * ct)) ** 2, ((n * ci - ct) / (n * ci + ct)) ** 2
_av = lambda n, d: sum(_e8(n, d)) / 2
say("E8: glass straight on", _av(1.5, 0), 0.04, 1e-9)
for _d, _v in ((60, 0.089), (80, 0.39), (89, 0.90)): say("E8: glass average at %d degrees" % _d, _av(1.5, _d), _v, 0.01)
say("E8: water straight on", _av(1.333, 0), 0.020, 0.03)
say("E8: diamond straight on", _av(2.42, 0), 0.17, 0.02)
say("E8: special angle, glass", math.degrees(math.atan(1.5)), 56.3, 0.002)
say("E8: special angle, water", math.degrees(math.atan(1.333)), 53.1, 0.002)
say("E8: the other swing there", _e8(1.5, math.degrees(math.atan(1.5)))[0], 0.15, 0.02)
say("E8: a pane, both faces", 2 * 0.04 / 1.04, 0.077, 0.005)
say("E8: problem 1", _e8(1.5, 80)[0], 0.54, 0.005)
say("E8: problem 2", 0.96 ** 10, 0.66, 0.01)
say("E8: ten times straight on is at 80.5 degrees", float(_av(1.5, 79.9) < 0.40 < _av(1.5, 81.1)), 1)
say("E8: the fields along the surface join for both swings", float(all(abs(1 + (math.cos(math.radians(d)) - 1.5 * math.sqrt(1 - (math.sin(math.radians(d)) / 1.5) ** 2)) / (math.cos(math.radians(d)) + 1.5 * math.sqrt(1 - (math.sin(math.radians(d)) / 1.5) ** 2)) - 2 * math.cos(math.radians(d)) / (math.cos(math.radians(d)) + 1.5 * math.sqrt(1 - (math.sin(math.radians(d)) / 1.5) ** 2))) < 1e-12 for d in (0, 30, 60, 85))), 1)

# waves-in-a-metal-pipe: limits, the tunnel, the 22.86 mm pipe, the hole and the problems
_fc = lambda a: 2.998e8 / (2 * a)
say("E9: tunnel 10 m, limit MHz", _fc(10) / 1e6, 15, 0.002)
say("E9: AM in the tunnel falls to 1/e, m", 1 / math.sqrt((math.pi / 10) ** 2 - (2 * math.pi * 1e6 / 2.998e8) ** 2), 3.2, 0.01)
say("E9: pipe 22.86 mm, limit GHz", _fc(0.02286) / 1e9, 6.56, 0.002)
_cos = math.sqrt(1 - (_fc(0.02286) / 1e10) ** 2)
say("E9: at 10 GHz, crests apart mm", 2.998e8 / 1e10 / _cos * 1000, 39.7, 0.002)
say("E9: at 10 GHz, pulse speed", _cos, 0.755, 0.002)
say("E9: half the speed of light at, GHz", _fc(0.02286) / math.sqrt(0.75) / 1e9, 7.57, 0.002)
say("E9: square hole 1.5 mm, 1/e in mm", 1.5 / math.pi, 0.48, 0.01)
say("E9: problem 1, GHz", _fc(0.04) / 1e9, 3.75, 0.002)
say("E9: problem 2, root", math.sqrt(1 - (3.75 / 5) ** 2), 0.66, 0.005)
say("E9: problem 2, cm", 6.0 / math.sqrt(1 - (3.75 / 5) ** 2), 9.1, 0.005)

# waves-in-a-metal-pipe: a round pipe, whose longest wave is pi/1.8412 widths (1.8412: where the slope of J1 is zero)
_j1 = lambda x: sum((-1) ** k * (x / 2) ** (2 * k + 1) / (math.factorial(k) * math.factorial(k + 1)) for k in range(20))
say("E9: the slope of J1 at 1.8412", float(abs(_j1(1.84121) - _j1(1.84117)) / 4e-5 < 1e-4), 1, 1e-9)
say("E9: round pipe, longest wave in widths", math.pi / 1.8412, 1.7, 0.005)

# shapes-that-travel: V, the cutoff, the counts, the share in the core, the problems and the beat of two patterns
def _j(n, x):
    t = (x / 2) ** n / math.factorial(n); s = t
    for k in range(1, 45):
        t *= -x * x / 4 / (k * (k + n)); s += t
    return s
def _k(n, x):
    T = math.acosh(1 + 45 / x); N = 100; a = b = 0
    for i in range(N + 1):
        c = math.cosh(i * T / N); e = math.exp(-x * c) * (0.5 if i in (0, N) else 1); a += e; b += e * c
    a *= T / N; b *= T / N
    if n == 0:
        return a
    for m in range(1, n):
        a, b = b, a + 2 * m / x * b
    return b
def _join(l, u, V):
    w = math.sqrt(V * V - u * u); return u * _j(l + 1, u) * _k(l, w) - w * _k(l + 1, w) * _j(l, u)
def _lp(V):      # every pattern as (l, u)
    out = []
    for l in range(16):
        lo = 0.3; prev = _join(l, lo, V); n = 0
        for i in range(1, 241):
            u = 0.3 + (math.sqrt(V * V - 1e-6) - 0.3) * i / 240; v = _join(l, u, V)
            if prev * v < 0:
                a, b = lo, u
                for _ in range(30):
                    c = (a + b) / 2
                    if _join(l, a, V) * _join(l, c, V) <= 0: b = c
                    else: a = c
                out.append((l, (a + b) / 2)); n += 1
            lo, prev = u, v
        if not n and l > 0:
            break
    return sorted(out, key=lambda q: q[1])
_V = lambda a, lam, na=0.12: 2 * math.pi * a * na / lam
say("E10: V at 1550 nm", _V(4.1, 1.55), 1.99, 0.005)
say("E10: one pattern down to, nm", 2 * math.pi * 4.1 * 0.12 / 2.405 * 1000, 1285, 0.001)
say("E10: patterns at 1310, 850 and 633 nm", len(_lp(_V(4.1, 1.31))) * 100 + len(_lp(_V(4.1, 0.85))) * 10 + len(_lp(_V(4.1, 0.633))), 124, 1e-9)
say("E10: a core of 4.2 um at 1310 nm has two", len(_lp(_V(4.2, 1.31))), 2, 1e-9)
def _share(V):
    l, u = _lp(V)[0]; w = math.sqrt(V * V - u * u); R = 1 + 30 / max(w, 0.05)
    inner = sum((_j(l, u * r) / _j(l, u)) ** 2 * r / 100 for r in ((i + 0.5) / 100 for i in range(100)))
    outer = sum((_k(l, w * (1 + (R - 1) * v * v)) / _k(l, w)) ** 2 * (1 + (R - 1) * v * v) * 2 * v * (R - 1) / 200 for v in ((i + 0.5) / 200 for i in range(200)))
    return inner / (inner + outer)
say("E10: share of the first pattern in the core", _share(_V(4.1, 1.55)), 0.74, 0.005)
say("E10: two patterns repeat every, mm", (lambda V, q: 0.633e-3 / (((q[1][1] / V) ** 2 - (q[0][1] / V) ** 2) * 0.12 ** 2 / (2 * 1.46)))(_V(4.1, 0.633), _lp(_V(4.1, 0.633))), 0.52, 0.01)
say("E10: problem 1, um", 2.405 * 0.633 / (2 * math.pi * 0.12), 2.0, 0.011)
say("E10: problem 2, V", _V(25, 1.31, 0.20), 24, 0.002)
say("E10: problem 2, patterns", _V(25, 1.31, 0.20) ** 2 / 2, 290, 0.01)
_spot = lambda V, q: next(r / 1000 for r in range(500, 3000) if (lambda w: (_k(0, w * r / 1000) / _k(0, w)) ** 2 * _j(0, q[0][1]) ** 2 <= math.exp(-2))(math.sqrt(V * V - q[0][1] ** 2)))
say("E10: spot width at 1/e^2, um", 2 * 4.1 * _spot(_V(4.1, 1.55), _lp(_V(4.1, 1.55))), 9.7, 0.006)
say("E10: shapes at 633 nm in a 10 um core", len(_lp(_V(10, 0.633))), 21, 1e-9)
say("E10: V^2/2 there", _V(10, 0.633) ** 2 / 2, 71, 0.003)
say("E10: patterns at twice the width", len(_lp(_V(8.2, 1.55))), 4, 1e-9)
say("E10: the toy fibre holds more than 100 000", float(_V(125, 0.55, 0.5) ** 2 / 2 > 1e5), 1, 1e-9)

# why-pulses-spread: the colour band, the spread and the problems (lengths in km, times in ps)
_b2 = 17e-6 * 1.55e-6 ** 2 / (2 * math.pi * 2.998e8) * 1e27      # |beta2| in ps^2/km
_ld = lambda T: (T / 1.665) ** 2 / _b2
_out = lambda T, L: T * math.sqrt(1 + (L / _ld(T)) ** 2)
_band = lambda T: 1.55e-6 ** 2 * 0.441 / (2.998e8 * T * 1e-12) * 1e9
say("E11: beta2, ps^2/km", _b2, 21.7, 0.003)
say("E11: band of a 50 ps flash, nm", _band(50), 0.07, 0.02)
say("E11: L_D of 50 ps, km", _ld(50), 41.6, 0.003)
say("E11: 50 ps after 50 km", _out(50, 50), 78, 0.005)
say("E11: 50 ps after 100 km", _out(50, 100), 130, 0.005)
say("E11: 25 ps after 100 km", _out(25, 100), 242, 0.005)
say("E11: 1 nm wide after 100 km, ps", 17 * 100 * 1, 1700, 1e-9)
say("E11: the figure's colour sum is as wide as the formula", math.hypot(50, 17 * 100 * _band(50)) / _out(50, 100), 1, 0.005)
say("E11: shortest at the far end, start ps", min(range(20, 201), key=lambda T: _out(T, 100)), 78, 0.02)
say("E11: shortest at the far end, arrives ps", min(_out(T, 100) for T in range(20, 201)), 110, 0.01)
say("E11: problem 1, ps", _out(100, 80), 111, 0.005)
say("E11: problem 2, ps", 17 * 60 * 0.10, 102, 1e-9)

# putting-a-pulse-back-together: the drum that undoes the line, peak powers and the problems
say("E12: the line sorts, ps/nm", 17 * 100, 1700, 1e-9)
say("E12: special fibre at -100, km", 17 * 100 / 100, 17, 1e-9)
say("E12: shortest drum within 30 ps/nm, km", min(l / 2 for l in range(61) for d in range(-150, -55, 5) if abs(1700 + d * l / 2) <= 30), 11.5, 1e-9)
say("E12: 1 mJ in 100 fs, GW", 1e-3 / 100e-15 / 1e9, 10, 1e-9)
say("E12: stretched to 100 ps, MW", 1e-3 / 100e-12 / 1e6, 10, 1e-9)
say("E12: stretch 10**2.7 keeps the amplifier safe", float(1e-3 / (100e-15 * 10 ** 2.7) <= 2e7 < 1e-3 / (100e-15 * 10 ** 2.6)), 1, 1e-9)
say("E12: problem 1, km", 17 * 80 / 85, 16, 1e-9)
say("E12: problem 2, GW", 2e-3 / 50e-15 / 1e9, 40, 1e-9)
say("E12: problem 2, MW", 2e-3 / 200e-12 / 1e6, 10, 1e-9)

# how-far-light-can-go: the loss curve of clean silica, decibels and the problems
_al = lambda l: 0.8 / l ** 4 + 7.81e11 * math.exp(-48.48 / l)      # dB/km, l in micrometres
say("E13: the bottom of the curve, um", min((i / 1000 for i in range(1200, 1701)), key=_al), 1.54, 0.008)
say("E13: the loss there, dB/km", min(_al(i / 1000) for i in range(1200, 1701)), 0.16, 0.02)
say("E13: rounded constants give the same bottom", (0.8 / 1.54 ** 4 + 7.8e11 * math.exp(-48.5 / 1.54)) / _al(1.54), 1, 0.02)
say("E13: left after 15 km of the best of the curve", 10 ** (-_al(1.54) * 15 / 10), 0.58, 0.006)
say("E13: half left after, km, at 0.2 dB/km", 10 * math.log10(2) / 0.2, 15, 0.005)
say("E13: left after 100 km at 0.2 dB/km", 10 ** (-0.2 * 100 / 10), 0.01, 1e-9)
say("E13: after 30 km at 0.2 dB/km", 10 ** (-0.6), 0.25, 0.01)
say("E13: problem 1, km", (10 * math.log10(1000) - 3) / 0.2, 135, 1e-9)
say("E13: problem 2", 10 ** (-0.15 * 100 / 10), 0.032, 0.012)

# how-many-bits-fit: spreading rule, photon counting, and the eye of the figure
import cmath as _cm
_b2 = 17e-6 * 1.55e-6 ** 2 / (2 * math.pi * 2.998e8)      # s^2/m
say("E14: beta2, ps^2/km", _b2 * 1e27, 22, 0.02)
_lim = lambda B: 1 / (16 * _b2 * B ** 2) / 1000
say("E14: careful limit at 2.5 Gbit/s, km", _lim(2.5e9), 460, 0.006)
say("E14: careful limit at 10 Gbit/s, km", _lim(10e9), 29, 0.008)
say("E14: careful limit at 40 Gbit/s, km", _lim(40e9), 1.8, 0.006)
_bl = _b2 * 30e3
say("E14: best width squared is beta2 L", min(s0 ** 2 + (_bl / (2 * s0)) ** 2 for s0 in (i * 1e-13 for i in range(1, 600))) / _bl, 1, 1e-3)
say("E14: one flash in e^10 is empty", math.exp(10), 22000, 0.002)
say("E14: and in e^20", math.exp(20), 5e8, 0.031)
say("E14: wrong bits with 20 photons, per thousand million", 0.5 * math.exp(-20) * 1e9, 1, 0.04)
_ph = 6.626e-34 * 2.998e8 / 1.55e-6
say("E14: photons per bit, 1 uW at 10 Gbit/s", 1e-6 / (_ph * 1e10), 780, 0.002)
say("E14: problem 1, km", _lim(20e9), 7.2, 0.01)
say("E14: problem 2, photons", 1e-5 / (_ph * 1e10), 7800, 0.003)
def _fft(a, sign):
    n = len(a)
    if n == 1: return a
    e, o = _fft(a[0::2], sign), _fft(a[1::2], sign)
    t = [_cm.exp(sign * 2j * math.pi * k / n) * o[k] for k in range(n // 2)]
    return [e[k] + t[k] for k in range(n // 2)] + [e[k] - t[k] for k in range(n // 2)]
def _eye(x):
    bits = "00000100011001010011101011011111"
    A = _fft([float(bits[i // 16]) for i in range(512)], -1)
    for n in range(512):
        w = 2 * math.pi * (n if n < 256 else n - 512) / 32
        A[n] *= math.exp(-(0.2 * w) ** 2 / 2) * _cm.exp(1j * x * w * w / 2)
    p = [abs(v / 512) ** 2 for v in _fft(A, 1)]
    return max(min(p[b * 16 + o] for b in range(32) if bits[b] == "1") - max(p[b * 16 + o] for b in range(32) if bits[b] == "0") for o in range(16))
_half = next(i / 1000 for i in range(100, 400) if _eye(i / 1000) < 0.5)
say("E14: the eye is half open this many times further than the careful rule", _half * 16, 3, 0.06)
say("E14: the eye is open at the careful limit", float(_eye(1 / 16) > 0.9), 1, 1e-9)

# a-fibre-that-feeds-the-light: gains, pump limit, noise across 6600 km
say("E15: gain of 16 dB, times", 10 ** 1.6, 40, 0.005)
say("E15: boxes 80 km apart", 6600 / 80, 82, 0.01)
say("E15: zeros in the loss without boxes", 0.2 * 6600 / 10, 132, 1e-9)
say("E15: pump photons, most that can go over", 980 / 1550, 0.63, 0.005)
_ph = 6.626e-34 * 2.998e8 / 1.55e-6
_df = 2.998e8 * 0.1e-9 / 1.55e-6 ** 2
say("E15: the 58 of the noise rule, dB", -10 * math.log10(_ph * _df / 1e-3), 58, 0.002)
_snr = lambda L: 58 + 0 - 5 - 0.2 * L - 10 * math.log10(6600 / L)
say("E15: signal over noise at 40 km, dB", _snr(40), 23, 0.015)
say("E15: at 80 km", _snr(80), 18, 0.015)
say("E15: at 160 km", _snr(160), 5, 0.05)
say("E15: the widest spacing that keeps 15 dB, km", max(L for L in range(40, 161, 2) if round(_snr(L)) >= 15), 100, 1e-9)
say("E15: problem 1, gain", 10 ** 2, 100, 1e-9)
say("E15: problem 2, mW", 100 * 980 / 1550, 63, 0.005)
_g = lambda p, nm: 25 / (1 + ((nm - 1545) / 24) ** 8) * (2 * p / (p + 10) - 1)
say("E15: figure, no gain and no loss at 10 mW", float(abs(_g(10, 1550)) < 1e-9), 1, 1e-9)
say("E15: figure, 16 dB can be reached", float(any(abs(_g(p, 1550) - 16) <= 0.6 for p in range(101))), 1, 1e-9)

# how-a-wire-sends-radio: the thin-wire numbers, the pattern and the problems
def _si(x, n=400):
    f = lambda t: math.sin(t) / t if t else 1.0
    h = x / n
    return (f(0) + f(x) + sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n))) * h / 3
def _ci(x, n=400):
    f = lambda t: (math.cos(t) - 1) / t if t else 0.0
    h = x / n
    return 0.5772156649 + math.log(x) + (f(0) + f(x) + sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n))) * h / 3
def _wire(L, f, a=0.001):
    k = 2 * math.pi * f / 299.792; kl = k * L; s2 = max(math.sin(kl / 2) ** 2, 1e-4); g = 0.5772156649
    Rm = 376.73 / (2 * math.pi) * (g + math.log(kl) - _ci(kl) + 0.5 * math.sin(kl) * (_si(2 * kl) - 2 * _si(kl)) + 0.5 * math.cos(kl) * (g + math.log(kl / 2) + _ci(2 * kl) - 2 * _ci(kl)))
    Xm = 376.73 / (4 * math.pi) * (2 * _si(kl) + math.cos(kl) * (2 * _si(kl) - _si(2 * kl)) - math.sin(kl) * (2 * _ci(kl) - _ci(2 * kl) - _ci(2 * k * a * a / L)))
    R, X = Rm / s2, Xm / s2
    return R, X, 4 * 73 * R / ((R + 73) ** 2 + X ** 2)
say("E16: half wave, ohm", _wire(299.792 / 200, 100)[0], 73, 0.003)
_best = max(range(100, 201), key=lambda i: _wire(i / 100, 100)[2]) / 100
say("E16: best length at 100 MHz, m", _best, 1.44, 0.011)
say("E16: best length is a little under half a wave", _best / 1.499, 0.965, 0.006)
say("E16: at 3 m almost nothing goes out", float(_wire(3.0, 100)[2] < 0.01), 1, 1e-9)
_F = lambda L, th: (math.cos(math.pi * L * math.cos(th)) - math.cos(math.pi * L)) / math.sin(th)
def _D(L, th, n=400):
    h = math.pi / n
    I = sum((4 if i % 2 else 2) * _F(L, i * h) ** 2 * math.sin(i * h) for i in range(1, n)) * h / 3
    return 2 * _F(L, th) ** 2 / I
say("E16: gain of a half wave", _D(0.5, math.pi / 2), 1.64, 0.003)
say("E16: the most to the side is near 1.25 waves", max((i / 20 for i in range(2, 31)), key=lambda L: _D(L, math.pi / 2)), 1.25, 0.001)
say("E16: short aerial, a tenth of a wave, ohm", 20 * math.pi ** 2 * 0.1 ** 2, 2.0, 0.015)
say("E16: problem 1, half a wave at 433 MHz, cm", 100 * 299.792 / 433 / 2, 35, 0.012)
say("E16: problem 2, share that goes out", 20 * math.pi ** 2 * 0.05 ** 2 / (20 * math.pi ** 2 * 0.05 ** 2 + 5), 0.09, 0.012)
say("E16: quarter wave at 100 MHz, cm", 100 * 299.792 / 100 / 4, 75, 0.002)
say("E16: and at 2.4 GHz, cm", 100 * 299.792 / 2400 / 4, 3, 0.05)

# many-antennas-one-beam: width, aim, second beams and the problems
_af2 = lambda N, d, th, th0: (lambda x: 1.0 if abs(math.sin(x / 2)) < 1e-9 else (math.sin(N * x / 2) / (N * math.sin(x / 2))) ** 2)(2 * math.pi * d * (math.sin(th) - math.sin(th0)))
def _width(N, d, a):
    th0 = math.radians(a); hi = lo = th0; step = math.radians(0.002)
    while _af2(N, d, hi, th0) >= 0.5: hi += step
    while _af2(N, d, lo, th0) >= 0.5: lo -= step
    return math.degrees(hi - lo)
say("E17: 16 aerials, degrees", _width(16, 0.5, 0), 6.3, 0.012)
say("E17: 32 aerials", _width(32, 0.5, 0), 3.2, 0.012)
say("E17: 16 aimed at 30", _width(16, 0.5, 30), 7.3, 0.012)
say("E17: the rule 0.886/(N d)", math.degrees(0.886 / 8), 6.3, 0.012)
say("E17: narrower than 5 degrees from this many", next(N for N in range(2, 33) if _width(N, 0.5, 0) < 5), 21, 1e-9)
say("E17: aim at 30 needs this delay", 180 * math.sin(math.radians(30)), 90, 1e-9)
say("E17: a second beam at 45 degrees from this spacing", 1 / (1 + math.sin(math.radians(45))), 0.59, 0.008)
say("E17: at a whole wave the beam at 90 is full", _af2(16, 1.0, math.pi / 2, 0), 1, 1e-9)
say("E17: N squared in the middle for N arrows", abs(sum(1 for _ in range(16))) ** 2, 256, 1e-9)
say("E17: problem 1, degrees of delay", 180 * math.sin(math.radians(45)), 127, 0.003)
say("E17: problem 2, beam", math.degrees(0.886 * 2.5 / 50), 2.5, 0.02)
say("E17: problem 2, aerials", (50 / 1.25) ** 2, 1600, 1e-9)

import cmath
# how-to-use-a-smith-chart: the chart, the two cures, the aerial and the problems
_G = lambda Z: (Z - 50) / (Z + 50)
_Zin = lambda Z, d: 50 * (1 + _G(Z) * cmath.exp(-2j * math.pi * d)) / (1 - _G(Z) * cmath.exp(-2j * math.pi * d))      # d metres from the end; once round each metre
_end = complex(100, 50)
say("E18: size of the echo", abs(_G(_end)), 0.447, 0.002)
say("E18: its angle, degrees", math.degrees(cmath.phase(_G(_end))), 26.6, 0.002)
say("E18: SWR", (1 + abs(_G(_end))) / (1 - abs(_G(_end))), 2.62, 0.002)
say("E18: share back", abs(_G(_end)) ** 2, 0.2, 1e-6)
say("E18: at 0.25 m, ohm", _Zin(_end, 0.25).real, 50, 1e-6)
say("E18: at 0.25 m, the capacitor, ohm", -_Zin(_end, 0.25).imag, 50, 1e-6)
say("E18: coil of 50 ohm at 100 MHz, nH", 50 / (2 * math.pi * 1e8) * 1e9, 80, 0.006)
say("E18: at 0.90 m, ohm", _Zin(_end, 0.898).real, 50, 0.01)
say("E18: at 0.90 m, the coil, ohm", _Zin(_end, 0.898).imag, 50, 0.01)
say("E18: capacitor of 50 ohm, pF", 1 / (2 * math.pi * 1e8 * 50) * 1e12, 32, 0.006)
say("E18: the slider's 0.90 m leaves nothing", float(abs(_G(_Zin(_end, 0.90) - 50j)) ** 2 < 0.005), 1, 1e-9)
say("E18: loudest place, m", max(range(1000), key=lambda i: abs(1 + _G(_end) * cmath.exp(-2j * math.pi * i / 1000))) / 1000, 0.074, 0.02)
say("E18: ohm there", _Zin(_end, 0.0738).real, 131, 0.005)
say("E18: quietest place, m", min(range(1000), key=lambda i: abs(1 + _G(_end) * cmath.exp(-2j * math.pi * i / 1000))) / 1000, 0.574, 0.005)
say("E18: ohm there, quiet", _Zin(_end, 0.5738).real, 19.1, 0.005)
_ae = lambda f: complex(*_wire(1.44, f)[:2])
_bk = lambda f: abs(_G(_ae(f))) ** 2
say("E18: aerial at 100 MHz, ohm", _ae(100).real, 65, 0.005)
say("E18: its reactance", _ae(100).imag, -2.9, 0.05)
say("E18: share back at 100", _bk(100), 0.018, 0.03)
say("E18: SWR at 100", (1 + _bk(100) ** 0.5) / (1 - _bk(100) ** 0.5), 1.31, 0.005)
say("E18: the band under 11% starts, MHz", min(i / 10 for i in range(800, 1200) if _bk(i / 10) < 1 / 9), 97, 0.002)
say("E18: and ends", max(i / 10 for i in range(800, 1200) if _bk(i / 10) < 1 / 9), 103.5, 0.002)
say("E18: share back at 110", _bk(110), 0.43, 0.01)
say("E18: below the best it is a capacitor", float(_ae(90).imag < 0 < _ae(110).imag), 1, 1e-9)
say("E18: problem 1, echo", _G(25), -1 / 3, 1e-9)
say("E18: problem 1, quarter wave back, ohm", _Zin(25, 0.5).real, 100, 1e-9)
say("E18: problem 2, share before", abs(_G(complex(50, -50))) ** 2, 0.2, 1e-9)

# a-name-for-a-state: the sentences of the second figure and the two paper problems
_nsR = lambda a, v: (math.cos(a / 2) * v[0] - math.sin(a / 2) * v[1], math.sin(a / 2) * v[0] + math.cos(a / 2) * v[1])
_nsd = lambda f, v: f[0] * v[0] + f[1] * v[1]
_nsU, _nsD, _nsG = (1, 0), (0, 1), (2 ** -0.5, 2 ** -0.5)
_nsq, _nsh = math.pi / 2, math.pi
say("L1: <right|turn 90|up>", _nsd(_nsG, _nsR(_nsq, _nsU)), 1, 1e-9)
say("L1: <up|turn 90|right> is nothing", float(abs(_nsd(_nsU, _nsR(_nsq, _nsG))) < 1e-9), 1, 1e-9)
say("L1: <up|turn 90|up>", _nsd(_nsU, _nsR(_nsq, _nsU)), 0.707, 0.001)
say("L1: and its chance", _nsd(_nsU, _nsR(_nsq, _nsU)) ** 2, 0.5, 1e-9)
say("L1: <up|turn 180|right>", _nsd(_nsU, _nsR(_nsh, _nsG)), -0.707, 0.001)
say("L1: <up|turn 180|down>", _nsd(_nsU, _nsR(_nsh, _nsD)), -1, 1e-9)
say("L1: <down|turn 180|up>", _nsd(_nsD, _nsR(_nsh, _nsU)), 1, 1e-9)
say("L1: 60 degrees apart in the room, the number", _nsd(_nsR(math.radians(60), _nsU), _nsR(0, _nsU)), math.cos(math.radians(30)), 1e-9)
say("L1: 120 degrees apart, the chance", math.cos(math.radians(60)) ** 2, 0.25, 1e-9)
say("L1: problem 1, up", 0.60 ** 2, 0.36, 1e-9)
say("L1: problem 1, both", 0.60 ** 2 + 0.80 ** 2, 1, 1e-9)
say("L1: problem 2", math.cos(math.radians(20)) ** 2, 0.88, 0.006)

# an-address-for-every-electron: the figure's rule against NIST's ground shells for elements 1 to 54 (as the NIST table prints them)
_adN = ("1s|1s2|1s2 2s|1s2 2s2|1s2 2s2 2p|1s2 2s2 2p2|1s2 2s2 2p3|1s2 2s2 2p4|1s2 2s2 2p5|1s2 2s2 2p6|" +
        "|".join("[Ne]3s%s" % t for t in ("", "2", "2 3p", "2 3p2", "2 3p3", "2 3p4", "2 3p5", "2 3p6")) + "|[Ar]4s|[Ar]4s2|[Ar]3d 4s2|[Ar]3d2 4s2|[Ar]3d3 4s2|[Ar]3d5 4s|[Ar]3d5 4s2|[Ar]3d6 4s2|[Ar]3d7 4s2|[Ar]3d8 4s2|[Ar]3d10 4s|[Ar]3d10 4s2|" +
        "|".join("[Ar]3d10 4s2 4p%s" % t for t in ("", "2", "3", "4", "5", "6")) + "|[Kr]5s|[Kr]5s2|[Kr]4d 5s2|[Kr]4d2 5s2|[Kr]4d4 5s|[Kr]4d5 5s|[Kr]4d5 5s2|[Kr]4d7 5s|[Kr]4d8 5s|[Kr]4d10|[Kr]4d10 5s|[Kr]4d10 5s2|" +
        "|".join("[Cd]5p%s" % t for t in ("", "2", "3", "4", "5", "6"))).split("|")
_adCores = {"Ne": "1s2 2s2 2p6", "Ar": "1s2 2s2 2p6 3s2 3p6", "Kr": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6", "Cd": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2"}
def _adParts(t):
    if t.startswith("["): t = _adCores[t[1:3]] + " " + t[4:]
    return {w[:2]: int(w[2:] or 1) for w in t.split()}
def _adRule(z):
    order = [(1, 0), (2, 0), (2, 1), (3, 0), (3, 1), (4, 0), (3, 2), (4, 1), (5, 0), (4, 2), (5, 1)]
    left, got = z, {}
    for n, l in order:
        k = min(left, 2 * (2 * l + 1))
        if k: got["%d%s" % (n, "spdf"[l])] = k
        left -= k
    move = {24: 1, 29: 1, 41: 1, 42: 1, 44: 1, 45: 1, 46: 2, 47: 1}.get(z, 0)
    if move:
        d = max(k for k in got if k[1] == "d"); s = "%ds" % (int(d[0]) + 1)
        got[s] -= move; got[d] += move
    return {k: v for k, v in got.items() if v}
say("L2: NIST rows read", len(_adN), 54, 1e-9)
say("L2: elements where the figure's rule and NIST differ", 1 + sum(_adRule(z) != _adParts(_adN[z - 1]) for z in range(1, 55)), 1, 1e-9)
say("L2: room in s, p, d, f", float([2 * (2 * l + 1) for l in range(4)] == [2, 6, 10, 14]), 1, 1e-9)
say("L2: shell 4 holds", sum(2 * (2 * l + 1) for l in range(4)), 32, 1e-9)
say("L2: arsenic", 18 + 2 + 10 + 3, 33, 1e-9)
say("L2: first with ten d electrons", next(z for z in range(1, 55) if any(k[1] == "d" and v == 10 for k, v in _adRule(z).items())), 29, 1e-9)
say("L2: problem 1, bromine", float(_adRule(35) == _adParts("[Ar]3d10 4s2 4p5")), 1, 1e-9)
say("L2: problem 2, tin", 36 + 2 + 10 + 2, 50, 1e-9)

# something-hard-in-the-middle: closest approach, the turn, and the share of a gold leaf that sends particles back
_hK = 1.44                                       # ke², MeV fm
_hD = lambda E: 2 * 79 * _hK / E                 # head on, fm
_hNt = 19283 / 0.19696657 * 6.02214076e23 * 0.4e-6      # gold nuclei under each square metre of a 0.4 um leaf
_hOver = lambda th: _hNt * math.pi * (_hD(5) / 2 * 1e-15 / math.tan(math.radians(th) / 2)) ** 2
def _hTurn(b, E):      # the turn from a step-by-step run of the push, to test the formula the figure uses
    a, x, y, vx, vy = _hD(E) / 2, -40000.0, b, 1.0, 0.0
    while x * x + y * y < 1.7e9 and x > -40001:
        r = math.hypot(x, y); h = 0.004 * r
        ax, ay = a * x / r ** 3, a * y / r ** 3
        vx += ax * h / 2; vy += ay * h / 2; x += vx * h; y += vy * h; r = math.hypot(x, y); vx += a * x / r ** 3 * h / 2; vy += a * y / r ** 3 * h / 2
    return math.degrees(math.atan2(vy, vx))
say("N1: head on at 5 MeV (fm)", _hD(5), 45.5, 2e-3)
say("N1: head on at 8 MeV (fm)", _hD(8), 28, 0.02)
say("N1: aim for 90 degrees (fm)", _hD(5) / 2, 22.8, 4e-3)
say("N1: turn when aimed 100 fm off (deg)", math.degrees(2 * math.atan(_hD(5) / 2 / 100)), 26, 0.02)
say("N1: turn of a step-by-step path, aim 60 fm (deg)", _hTurn(60, 5), math.degrees(2 * math.atan(_hD(5) / 2 / 60)), 5e-3)
say("N1: share past 90 degrees", _hOver(90), 3.8e-5, 0.02)
say("N1: one in (0.4 um)", 1 / _hOver(90), 26000, 0.01)
say("N1: one in (0.8 um)", 1 / _hOver(90) / 2, 13000, 0.01)
say("N1: a patch at 30 against 150 degrees", (math.sin(math.radians(75)) / math.sin(math.radians(15))) ** 4, 194, 3e-3)
say("N1: gold nucleus radius (fm)", 1.2 * 197 ** (1 / 3), 7, 0.01)
say("N1: gold atom over nucleus", 144e3 / 7, 20000, 0.05)

# the-glue-in-the-middle: the drop formula with Rohlf's numbers, measured binding from NIST masses, and the push of two protons
def _gB(Z, N):
    A = Z + N
    p = 11.18 / A ** .5 if (Z % 2 == 0 and N % 2 == 0) else (-11.18 / A ** .5 if (Z % 2 and N % 2) else 0)
    return 15.75 * A - 17.8 * A ** (2 / 3) - 0.711 * Z * (Z - 1) / A ** (1 / 3) - 23.7 * (A - 2 * Z) ** 2 / A + p
_gM = lambda Z, A, M: (Z * 1.00782503223 + (A - Z) * 1.00866491606 - M) * 931.49410372 / A      # measured, from atomic masses
for _n, _z, _a, _m, _fig in (("helium-4", 2, 4, 4.00260325413, 7.07), ("carbon-12", 6, 12, 12.0, 7.68), ("oxygen-16", 8, 16, 15.99491461957, 7.98),
        ("iron-56", 26, 56, 55.93493633, 8.79), ("tin-120", 50, 120, 119.90220163, 8.50), ("lead-208", 82, 208, 207.9766525, 7.87), ("uranium-238", 92, 238, 238.0507884, 7.57)):
    say("N2: measured, " + _n, _gM(_z, _a, _m), _fig, 1e-3)
say("N2: uranium-235 measured", _gM(92, 235, 235.0439301), 7.59, 1e-3)
say("N2: formula, iron-56", _gB(26, 30) / 56, 8.85, 1e-3)
say("N2: formula, uranium-235", _gB(92, 143) / 235, 7.64, 1e-3)
say("N2: formula, lead-208", _gB(82, 126) / 208, 7.86, 1e-3)
say("N2: formula, helium-4", _gB(2, 2) / 4, 5.7, 3e-3)
_gbest = max((_gB(z, n) / (z + n), z + n) for z in range(1, 101) for n in range(0, 151) if z + n >= 4)
say("N2: the most the figure can reach", _gbest[0], 8.86, 1e-3)
say("N2: two protons 2 fm apart (N)", 1.43996 * 1.602176634e-13 / 4 / 1e-15, 58, 6e-3)
say("N2: problem 1, 4 fm (N)", 1.43996 * 1.602176634e-13 / 16 / 1e-15, 14, 0.04)
say("N2: problem 2, lead-208 in all (MeV)", _gB(82, 126), 1630, 3e-3)

# lighter-than-its-parts: missing masses from NIST's atomic masses, the shares of fuels, and both paper problems
_mH, _mn, _mu, _mc2 = 1.00782503223, 1.00866491606, 931.49410372, 299792458.0 ** 2
_mMiss = lambda Z, N, M: Z * _mH + N * _mn - M
say("N3: helium's parts (u)", 2 * _mH + 2 * _mn, 4.03298, 1e-5)
say("N3: missing in helium (u)", _mMiss(2, 2, 4.00260325413), 0.03038, 2e-3)
say("N3: in MeV", _mMiss(2, 2, 4.00260325413) * _mu, 28.3, 2e-3)
say("N3: share of helium", _mMiss(2, 2, 4.00260325413) / (2 * _mH + 2 * _mn), 0.0075, 5e-3)
say("N3: one gram (J)", 1e-3 * _mc2, 9.0e13, 2e-3)
say("N3: one gram (million kWh)", 1e-3 * _mc2 / 3.6e12, 25, 2e-3)
say("N3: coal, share of coal and air", 393.51e3 / 0.044009 / _mc2, 1.0e-10, 0.01)
say("N3: coal, mass per 44 g (kg)", 393.51e3 / _mc2, 4.4e-12, 0.01)
say("N3: uranium, share", 200 / (235.0439301 * _mu), 0.0009, 0.02)
say("N3: hydrogen to helium, share", 26.73 / (4 * _mH * _mu), 0.0071, 4e-3)
say("N3: problem 1, carbon's parts (u)", 6 * _mH + 6 * _mn, 12.09894, 1e-6)
say("N3: problem 1, MeV", _mMiss(6, 6, 12) * _mu, 92.2, 1e-3)
say("N3: problem 2, battery (kg)", 15 * 3600 / _mc2, 6.0e-13, 3e-3)

# lighter-than-its-parts, quiz 3: from one gram, joining hydrogen against burning coal (without counting its oxygen)
say("N3: hydrogen to helium over coal, per gram of fuel", (26.73 / (4 * 1.00782503 * 931.494) * 299792458 ** 2) / (393.5e3 / 0.012), 2e7, 0.04)
# nobody-knows-which-one-is-next: halving, the dice, and a gram of radium
say("N4: iodine left after 30 days", 2 ** (-30 / 8.02), 0.075, 6e-3)
say("N4: radium-226, changes each second in one gram", math.log(2) / (1600 * 3.15576e7) * 6.02214076e23 / 226.0254, 3.7e10, 0.015)
say("N4: raggedness with 400 atoms", 1 / math.sqrt(400), 0.05, 1e-9)
say("N4: throws to take out half the dice", math.log(2) / math.log(6 / 5), 3.8, 2e-3)
say("N4: problem 1, radon after two half-lives", 2 ** (-7.64 / 3.82), 0.25, 1e-9)
say("N4: problem 2, one part in 1024", math.log2(1024), 10, 1e-9)

# three-ways-to-fall-apart: bending in 0.1 T, which way, and gamma behind lead and water (NIST, between 0.6 and 0.8 MeV)
def _n5_r(T, mc2, q, B=0.1): return math.sqrt((T + mc2) ** 2 - mc2 ** 2) * 1e6 / (q * 299792458 * B)
def _n5_half(a, b, rho): return math.log(2) / (a * (b / a) ** (math.log(0.662 / 0.6) / math.log(0.8 / 0.6)) * rho)
say("N5: beta of 1 MeV in 0.1 T, radius (m)", _n5_r(1.0, 0.510999, 1), 0.047, 0.01)
say("N5: alpha of 5 MeV in 0.1 T, radius (m)", _n5_r(5.0, 3727.379, 2), 3.2, 0.01)
say("N5: field into the page, positive charge going right is pushed up (+1)", -(1 * -1), 1, 1e-9)
say("N5: half-thickness of lead at 0.662 MeV (cm)", _n5_half(0.1248, 0.0887, 11.348), 0.55, 0.01)
say("N5: half-thickness of water at 0.662 MeV (cm)", _n5_half(0.08956, 0.07865, 1.0), 8.1, 0.01)
say("N5: problem 1, lead for one eighth (mm)", 3 * 5.5, 16.5, 1e-9)
say("N5: problem 2, uranium-238 after an alpha, particles", 238 - 4, 234, 1e-9)

root = pathlib.Path(__file__).resolve().parent
def wrong(where, what):
    global bad
    bad += 1; print("BAD", where, what)

parts = ["## See it", "## The physics", "## The maths", "### What this picture leaves out", "## Say it back", "## Check yourself", "## Try it on paper", "## Sources", "## Go further"]
lessons = sorted(root.glob("lessons/*/lesson.md")); names = {f.parent.name for f in lessons}
for f in lessons:                                              # sin^290° would print as sin to the power 290: write sin^2 90°
    for m in re.findall(r"[\^_]\d{2,}\S{0,8}", " ".join(re.findall(r"\$\$.+?\$\$|\$[^$]+\$", f.read_text(encoding="utf-8"), re.S))): wrong(f.parent.name, "two digits in a power or index without braces: " + m)
for f in lessons:
    t, slug, code = f.read_text(encoding="utf-8"), f.parent.name, (f.parent / "figure.js").read_text(encoding="utf-8")
    at = [t.find("\n" + p + "\n") for p in parts]
    if -1 in at or at != sorted(at): wrong(slug, "parts missing or out of order: " + ", ".join(p for p, i in zip(parts, at) if i < 0))
    if t.count("::: quiz") != 3: wrong(slug, "needs three questions")
    if t.count("Worked answer") != 2: wrong(slug, "needs two problems with answers")
    figs = set(re.findall(r'id="(fig\d)"', t))
    if figs != set(re.findall(r'"(fig\d)"', code)): wrong(slug, "figures in the text and in the code differ")
    if code.count("say:") < code.count("Lab("): wrong(slug, "a figure has no words")
    for need in re.search(r"^needs:(.*)$", t, re.M)[1].split():
        if need not in names: wrong(slug, "needs an unknown lesson: " + need)
    sources, further = t[at[7]:at[8]], t[at[8]:]
    for name, s in [("Sources", sources), ("Go further", further)]:
        if len(re.findall(r"^- ", s, re.M)) < 2: wrong(slug, name + " needs at least two")

for page in [*root.glob("*.html"), *root.glob("lessons/*/index.html")]:
    text = page.read_text(encoding="utf-8")
    if ":::" in text: wrong(page.relative_to(root), "a ::: block that did not turn into a page: it shows as raw text")
    if "<merror" in text or "@BOOK" in text: wrong(page.relative_to(root), "text that did not turn into a page properly")
    for link in re.findall(r'(?:href|src)="([^"#:]+)"', text):
        if not (page.parent / link).exists(): wrong(page.relative_to(root), "dead link " + link)

# The Words page holds each word once: two that differ only by spaces, capitals, hyphens or what is in brackets are one.
seen = {}
for line in (root / "words.md").read_text(encoding="utf-8").splitlines():
    if not line.startswith("- "): continue
    word = line[2:].split("|")[0].strip(); key = re.sub(r"\(.*?\)|[\s-]", "", word).lower()
    if key in seen: wrong("words.md", f'"{seen[key]}" and "{word}" are the same word: keep one')
    seen[key] = word

# signs.md, the table of signs on the Words page: four cells in each row, a lesson that exists, no sign twice.
seen = set()
for line in [x.strip() for x in (root / "signs.md").read_text(encoding="utf-8").splitlines() if x.startswith("|")][2:]:
    cells = [c.strip() for c in re.split(r"(?<!\\)\|", line[1:-1])]
    if len(cells) != 4 or not all(cells): wrong("signs.md", "a row needs four cells (write a bar inside a cell as \\|): " + line); continue
    if cells[3] not in names: wrong("signs.md", "no such lesson: " + cells[3])
    if cells[0] in seen: wrong("signs.md", "the sign is there twice: " + cells[0])
    seen.add(cells[0])

# A number and its unit stay on one line (units.py puts a no-break space between them in every built page).
from units import glue
want = "<p>10\u00a0Ω, 3\u00a0m/s, 2\u00a0A, 200\u00a0000, 7 million. 1. A speck</p><h3>2. A wave</h3><code>10 m</code>"
if glue(want.replace("\u00a0", " ")) != want: wrong("units.py", "does not keep numbers and units together as it should: " + repr(glue(want.replace("\u00a0", " "))))
held = '<p><span class="keep">(<math display="inline"><mi>p</mi></math>),</span> and</p>'
if glue(held.replace('<span class="keep">', "").replace("</span>", "")) != held: wrong("units.py", "does not keep a formula with the bracket and comma that touch it")
for page in [*root.glob("*.html"), *root.glob("lessons/*/index.html")]:
    text = page.read_text(encoding="utf-8")
    if page.name != "preview.html" and glue(text) != text: wrong(page.relative_to(root), "a number and its unit can break over two lines: build it again")

if shutil.which("node"):
    for f in [*root.glob("*.js"), *root.glob("lessons/*/figure.js")]:
        if subprocess.run(["node", "--check", str(f)], capture_output=True).returncode: wrong(f.relative_to(root), "does not run")
else: print("Node is not installed: figure code not checked.")

# The home banner draws field lines from where each point left the charge. Test them against the field of a moving charge
# (Lienard-Wiechert): at every point the line must run along the field, for a straight and for a swerving motion.
FIELD = r"""
const {out,C}=require(process.argv[1]); let worst=0;
const line=(t)=>[0,35*Math.sin(3*t)], swerve=(t)=>[40*Math.sin(2.1*t)+10*Math.cos(3.7*t),30*Math.sin(3*t)];
for(const f of [line,swerve]){ const h=1e-5,V=(t)=>f(t+h).map((q,i)=>(q-f(t-h)[i])/(2*h)),A=(t)=>V(t+1e-4).map((q,i)=>(q-V(t-1e-4)[i])/2e-4);
 const rate=(t)=>{const v=V(t).map(q=>q/C),a=A(t).map(q=>q/C),g=1/Math.sqrt(1-v[0]**2-v[1]**2);return g*g/(g+1)*(a[0]*v[1]-a[1]*v[0])}, phi=(t)=>{let s=0,N=400,d=(t-3)/N;for(let i=0;i<N;i++)s+=rate(3+(i+.5)*d)*d;return s};
 for(let a=0.1;a<6.28;a+=0.7)for(let tr=3.2;tr<4.95;tr+=0.11){const P=(t)=>out(a+phi(t),...f(t),...V(t),5-t),p=P(tr),d=1e-4,x=P(tr+d),y=P(tr-d),T=[x[0]-y[0],x[1]-y[1]],r=[p[0]-f(tr)[0],p[1]-f(tr)[1]],R=Math.hypot(...r),N=r.map(q=>q/R),b=V(tr).map(q=>q/C),bd=A(tr).map(q=>q/C),k=1-N[0]*b[0]-N[1]*b[1],g2=1/(1-b[0]**2-b[1]**2),m=[N[0]-b[0],N[1]-b[1]],z=m[0]*bd[1]-m[1]*bd[0],E=[0,1].map(i=>m[i]/(g2*k**3*R*R)+[N[1]*z,-N[0]*z][i]/(C*k**3*R)),s=Math.abs(T[0]*E[1]-T[1]*E[0])/(Math.hypot(...T)*Math.hypot(...E));worst=Math.max(worst,Math.asin(Math.min(1,s))*180/Math.PI)}}
console.log(worst)
"""
if shutil.which("node"):
    r = subprocess.run(["node", "-e", FIELD, str(root / "hero.js")], capture_output=True, encoding="utf-8")
    off = float(r.stdout) if not r.returncode else 90.0
    if off > 0.001: wrong("hero.js", f"a field line is {off:.4f} degrees off the field of the moving charge {r.stderr[-300:]}")
    else: print(f"ok  banner: field lines along the field to {off:.4f} degrees")

# the figures of the box lessons
say("bonds in a 1 nm chain, at 0.14 nm each", round(1 / 0.14), 7); say("ammonia figure slowed (billion times)", 24e9 * 2 / 1e9, 50, 0.05)

# the figures of the spring, uncertainty and atom lessons
say("hydrogen chloride: tremble on the lowest step (pm)", 1e12 * math.sqrt(1.054572e-34 / (2 * 0.980 * 1.66054e-27 * 2 * math.pi * 2.997925e10 * 2886)), 7.7)
say("speed of the electron in hydrogen (km/s)", 2.997925e5 / 137.036, 2188)

# the pictures of the home projects: one for each, in the order of projects.md, and the numbers they draw, read back off the drawing
from project_pictures import PROJECT_PICTURES
titles, heads = [t for t, _, _ in PROJECT_PICTURES], re.findall(r"^## \d\. (.+)$", (root / "projects.md").read_text(encoding="utf-8"), re.M)
if titles != heads: wrong("project_pictures.py", f"the pictures are {titles}, the projects {heads}")
drawings = {t: s for t, _, s in PROJECT_PICTURES}
spots = [float(x) for x in re.findall(r'<ellipse cx="([\d.]+)"', drawings["The speed of light from chocolate"])]
say("chocolate picture: half a wave at 2.45 GHz, 14 units to the cm", (spots[1] - spots[0]) / 14, 6.1)
dots = [(420 + (float(x) - 212) / 96 * 260, 1.3 + (158 - float(y)) / 108 * 1.4) for x, y in re.findall(r'<circle cx="([\d.]+)" cy="([\d.]+)" r="5" fill="#', drawings["Planck's constant from four lamps"])]
say("lamp picture: slope of the four points, h/e (V s)", (dots[-1][1] - dots[0][1]) / (dots[-1][0] - dots[0][0]) * 1e-12, h / e, 0.01)

def half_width(d):                                                   # the width of a peak at half its height, from the corners of its outline
    p = [tuple(map(float, q.split())) for q in d.split("L")][1:-1]; base = p[0][1]; level = (base + min(y for _, y in p)) / 2
    at = [x0 + (level - y0) / (y1 - y0) * (x1 - x0) for (x0, y0), (x1, y1) in zip(p, p[1:]) if (y0 - level) * (y1 - level) < 0 and level < base - 20]
    return max(at) - min(at)

peaks = [half_width(d) for d in re.findall(r'<path d="M([^"]+?)Z" fill="var\(--(?:cyan|violet)\)"', drawings["A short sound has no pitch"])]
say("sound picture: the peak of the tone a third as long is wider by", peaks[1] / peaks[0], 3)

if "links" in sys.argv[1:]:
    where = {u: f.parent.name for f in lessons for u in re.findall(r"\]\((https?://(?:[^\s()]|\([^\s()]*\))+)\)", f.read_text(encoding="utf-8"))}
    def visit(u): return u, subprocess.run(["curl", "-sL", "-m", "20", "-A", "Mozilla/5.0", "-o", "/dev/null", "-w", "%{http_code}", u], capture_output=True, encoding="utf-8").stdout
    with ThreadPoolExecutor(12) as pool:
        for u, code in pool.map(visit, sorted(where)):
            if code == "403": print("Look by hand (the site turns scripts away):", u)
            elif code != "200": wrong(where[u], f"{code} {u}")
print("All good." if not bad else f"{bad} to look at.")
sys.exit(bool(bad))
