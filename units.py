"""Keep a number and its unit on one line: glue(page) puts a no-break space between them in the running text of a built page.
It also keeps a short formula on one line with the stop, comma or bracket that touches it.
Tags, their attributes (ids, links, the words a search looks in), formulas, figures, code and scripts stay as they are."""
import re

NBSP = "\u00a0"
# signs of units, then units written out; "A" is the ampere: it only counts straight after a digit, never after "3." in a heading
SIGNS = ("fm pm nm µm μm mm cm km m  fs ps ns µs μs ms s  Hz kHz MHz GHz THz  meV keV MeV GeV eV  mV kV V  µA μA mA kA A  µW μW mW kW MW GW W  "
         "pJ nJ µJ μJ mJ kJ J  K °C  nT µT μT mT T  kΩ MΩ Ω  pN nN µN μN mN kN N  kPa MPa GPa Pa  µg μg mg kg g  nH µH μH mH H  pF nF µF μF F  "
         "mrad µrad μrad rad  dB mol u").split()
WORDS = ("second seconds minute minutes hour hours day days year years metre metres millimetres micrometres nanometres picometres kilometres centimetres "
         "femtoseconds picoseconds nanoseconds microseconds milliseconds degree degrees volt volts watt watts milliwatt milliwatts ohm ohms tesla "
         "microtesla kelvin gram grams hertz megahertz piconewtons newtons joules radian radians percent").split()
ONE = "(?:" + "|".join(sorted(map(re.escape, SIGNS), key=len, reverse=True)) + ")[²³]?(?:⁻[¹²³])?"
UNIT = rf"(?:(?:{ONE})(?:[/·](?:{ONE}))*|(?:{'|'.join(sorted(WORDS, key=len, reverse=True))}))(?![\w°])"
END = r"[\d⁰¹²³⁴⁵⁶⁷⁸⁹½¼¾]"      # a number ends in a digit, never in a full stop or a comma
PAIR = re.compile(rf"({END})[ \n]+(?={UNIT})")
GROUP = re.compile(r"(?<=\d)[ ](?=\d{3}(?![\d]))")        # 200 000
AFTER = re.compile(rf"^[ \n]+({UNIT}[.,;:)]*)")      # the unit after a formula, with its stop
SKIP = {"head", "math", "script", "style", "svg", "code", "pre", "textarea"}
TAG = re.compile(r"<!--.*?-->|<(/?)([a-zA-Z][\w-]*)((?:\"[^\"]*\"|'[^']*'|[^'\">])*?)(/?)>", re.S)
STOP = re.compile(r"^(?:’s|-\w+)?[.,;:!?)\]”’]*")       # what may not be left alone at the start of a line after a formula
OPEN = re.compile(r"[(\[“]+$")                             # nor alone at the end of the line before one
HELD = re.compile(r'<span class="keep">[(\[“]*$')           # already held: glue() on a built page changes nothing
SHORT = 16      # signs in a formula that may be held to its neighbours; a longer one must stay free, so that site.js can let it scroll
NUMBER = re.compile(r"<mn>[^<]*</mn>(?:</m(?:row|sup|sub|style)>|\s)*(?:<annotation|</semantics>|</math>)")      # a formula that ends in a number

def short(math):
    return 'display="inline"' in math and len("".join(re.sub(r"<annotation.*?</annotation>|<[^>]+>", "", math, flags=re.S).split())) <= SHORT

def glue(page):
    out, at, inside, formula, first, number, held = [], 0, [], 0, 0, False, False
    for tag in [*TAG.finditer(page), None]:
        end = tag.start() if tag else len(page)
        text = page[at:end]
        if not inside:
            unit = number and AFTER.match(text)      # "2.0 × 10⁸" in a formula, then " m/s": a browser may break there despite a no-break space
            after = NBSP + unit[1] if unit else STOP.match(text)[0] if held else ""
            rest = text[unit.end() if unit else len(after):]
            before = OPEN.search(out[first - 1]) if held and first else None
            if unit or after or before:
                if before: out[first - 1] = out[first - 1][:before.start()]
                out.insert(first, '<span class="keep">' + (before[0] if before else "")); text = after + "</span>" + rest
            held = False      # only what comes straight after the formula, never across a tag
            text = GROUP.sub(NBSP, PAIR.sub(rf"\1{NBSP}", text))
        if end > at: number = False
        out.append(text)
        if not tag: return "".join(out)
        at = tag.end(); out.append(tag[0])
        close, name, _, empty = tag.groups()
        if name is None: continue
        name = name.lower()
        if close:
            if inside and inside[-1] == name:
                inside.pop()
                if name == "math" and not inside:
                    number = bool(NUMBER.search(page, formula, at))
                    held = short(page[formula:at]) and not HELD.search(page[max(0, formula - 40):formula])
            elif name in ("sup", "span", "strong", "em", "b"): number = bool(re.search(rf"{END}(?:</\w+>)+$", page[max(0, at - 40):at]))
        elif name in SKIP and not empty:
            if not inside: formula, first = tag.start(), len(out) - 1
            inside.append(name)
