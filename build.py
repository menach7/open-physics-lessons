#!/usr/bin/env python3
"""Build every page: python3 build.py   (needs pandoc)
   One-file copy for viewers that cannot follow links: python3 build.py preview.html"""
import html, json, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
from paths import COURSES, MARKS, PATHS
from pictures import PICTURES
from project_pictures import PROJECT_PICTURES, picture
from units import glue

ROOT = pathlib.Path(__file__).resolve().parent
REPO = "https://github.com/menach7/waving-at-photons"  # adds "Report a mistake" to every page
URL = "https://menach7.github.io/waving-at-photons/"  # where the site is published; used for the sitemap
AUTHOR = "Menachem Guttmann"
SITE = "Waving at Photons"
FULL = SITE + ": an open source lesson"
ICON = "data:image/svg+xml," + quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0c0f1f"/><path d="M3 16q3.25-13 6.5 0t6.5 0 6.5 0 6.5 0" fill="none" stroke="#a093ff" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="3.5" fill="#ffd166"/></svg>')
BOOK = ("A. Bahabad, *Quantum Physics of Atoms and Solid State*, course notes in Hebrew, School of Electrical Engineering, "
        "Tel Aviv University, abridged edition, 2021. ")
PAGES = [("words", "Words"), ("practice", "Practice"), ("problems", "Problems"), ("projects", "Do it yourself"), ("teach", "For teachers"), ("about", "About")]
PATHS = [(p, d, [x for x in L if (ROOT / "lessons" / x[0] / "lesson.md").exists()]) for p, d, L in PATHS]
ORDER = [s for _, _, L in PATHS for s, _ in L]
bare = [s for s in ORDER if s not in PICTURES]
if bare: sys.exit(f'pictures.py: no picture for {", ".join(bare)}. Add PICTURES["{bare[0]}"], see "A lesson\'s picture" in CONTRIBUTING.md.')
LINE = {s: line for _, _, L in PATHS for s, line in L}
for name, _, lessons_ in COURSES:
    if set(lessons_) - set(ORDER): sys.exit(f'paths.py: the course "{name}" names a lesson that is not there: {", ".join(sorted(set(lessons_) - set(ORDER)))}')
read = lambda f: f.read_text(encoding="utf-8")

for p, _, _ in PATHS:
    if p not in MARKS: sys.exit(f'paths.py: the path "{p}" has no colour and sign. Add its line to MARKS, at the top of paths.py.')
for x in (x for _, _, L in PATHS for x in L):
    if len(x) != 2: sys.exit(f"paths.py: {x[0]}: a lesson is its folder and one line, nothing more. Its picture goes in pictures.py.")
KEY = {p: p.split()[-1].lower() for p, _, _ in PATHS}      # "Follow the ring" is index.html#ring
if len(set(KEY.values())) < len(KEY): sys.exit("paths.py: two paths end in the same word, which is their address on the home page. Rename one.")
PATH = {s: p for p, _, L in PATHS for s, _ in L}

def colours(p):
    """The attributes that give an element its path's colours. site.css picks the light or the dark pair."""
    light, dark, panel, deep, _ = MARKS[p]
    return f'data-path="{KEY[p]}" style="--p-light:{light};--p-dark:{dark};--panel-light:{panel};--panel-dark:{deep}"'

sign = lambda p: f'<svg class="sign" viewBox="0 0 32 32" aria-hidden="true">{MARKS[p][4]}</svg>'

def facts(slug):
    """What the top of lesson.md says: title, time in minutes, needs (folders), colour (symbols drawn in the colour they have in the figures), goals."""
    head = read(ROOT / "lessons" / slug / "lesson.md").split("---")[1]
    one = lambda k: (re.search(rf"^{k}: *(.*)$", head, re.M) or ["", ""])[1].strip('" ')
    assert one("topic"), f"{slug}: add a topic: line, the physics name people would search for"
    return {"topic": one("topic"), "title": one("title"), "time": one("time"), "colour": dict(c.split("=") for c in one("colour").split()), "needs": [n for n in one("needs").split() if n in ORDER], "goals": re.findall(r"^- (.+)$", head, re.M)}
FACTS = {s: facts(s) for s in ORDER}
title = lambda s: FACTS[s]["title"]
topic = lambda s: FACTS[s]["topic"][0].upper() + FACTS[s]["topic"][1:]      # the physics term, as shown under the title

def pandoc(text, *more):
    return subprocess.run(["pandoc", "-f", "markdown", "--mathml", "--wrap=preserve", *more], input=text, encoding="utf-8", check=True, capture_output=True).stdout

def top(root, here=""):
    """The bar at the top of every page. root: the way back to the home page's folder."""
    now = lambda s: ' aria-current="page"' if s == here else ""
    shown = PATH.get(here, PATHS[0][0])      # the menu opens on the path of the lesson you are in
    groups = "".join(f'<details name="menu-path" {colours(p)}{" open" if p == shown else ""}><summary>{sign(p)}{p}</summary><div>'
                     + "".join(f'<a href="{root}lessons/{s}/index.html"{now(s)}>{title(s)}</a>' for s, _ in L) + "</div></details>" for p, _, L in PATHS if L)
    rows = (max(len(L) for _, _, L in PATHS) + 1) // 2
    return (f'<a class="skip" href="#main">Skip to the lesson</a>\n<nav class="bar" aria-label="Site"><button class="burger" type="button" aria-expanded="false" aria-controls="entries">Menu</button><div class="links" id="entries"><a href="{root}index.html"{now("home")}>Home</a>'
            f'<details class="menu"><summary>All lessons</summary><div class="paths" style="--rows:{rows}">{groups}</div></details>'
            + "".join(f'<a href="{root}{f}.html"{now(f)}>{n}</a>' for f, n in PAGES) + '</div><button id="theme" type="button">Light or dark</button></nav>')

def foot(root):
    report = f' <a href="{REPO}/issues">Report a mistake</a>' if REPO else ""
    return (f'<footer><p>For learning only; it may contain mistakes. <a href="{root}about.html#please-note">Please note</a></p>'
            f'<p>Free to use, share and change with credit: text and figures <a rel="license" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, code MIT. '
            f'{AUTHOR}. <a href="{root}about.html">How this was made</a>{report}</p></footer>')

def head(root, name, about, path, more=""):
    q = lambda t: html.escape(t, quote=True)
    return (f'<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{q(name if name == FULL else name + " | " + SITE)}</title>\n'
            f'<meta name="description" content="{q(about)}">\n<meta property="og:title" content="{q(name)}">\n<meta property="og:description" content="{q(about)}">\n'
            f'<link rel="canonical" href="{URL}{path}">\n<meta property="og:url" content="{URL}{path}">\n<meta property="og:type" content="website">\n'
            f'<meta property="og:image" content="{URL}share.png">\n<meta name="twitter:card" content="summary_large_image">\n'
            f'<link rel="icon" href="{ICON}">\n<link rel="stylesheet" href="{root}site.css">\n<script src="{root}site.js"></script>\n{more}</head>\n')

def space(t):
    """Thin gaps round sin, cos, ln and so on, which pandoc leaves out: n sin x, not nsinx."""
    gap, name = '<mspace width="0.17em"/>', r'<mi mathvariant="normal">(?:arc)?(?:sin|cos|tan|ln)h?</mi><mo>(?:&#8289;|\u2061)</mo>'
    t = re.sub(rf'((?:</m(?:i|n|sup|sub|subsup|row|frac|sqrt)>|postfix">[^<]</mo>)\s*(?:<msup>)?<mrow>)({name})', rf"\1{gap}\2", t)
    power = lambda m: f"{m[1]}\0</mrow><mrow>{m[2]}{'' if m[3] else gap}</mrow></msup>{m[3] or ''}"          # sin² x: the gap goes after the power
    t = re.sub(rf'({name})</mrow>(<mn>[^<]*</mn>|<mrow>(?:(?!</?mrow).)*</mrow>)</msup>(<mo[^>]*prefix)?', power, t)
    return re.sub(rf'({name})(</mrow><m(?:i|n|row|sub|sup|subsup|frac)[ >])', rf"\1{gap}\2", t).replace("\0", "")

def paint(t, colour):
    """Give symbols the colour they have in the figures, and say so where the maths begins."""
    t = re.sub(r"<mi([^>]*)>([^<]+)</mi>", lambda m: f'<mi class="{colour[m[2]]}"{m[1]}>{m[2]}</mi>' if m[2] in colour else m[0], t)
    t = t.replace('<mo accent="true">', '<mo accent="true" stretchy="false">')
    return t.replace('<h2 id="the-maths">The maths</h2>', '<h2 id="the-maths">The maths</h2>\n<p class="soft">A symbol in colour stands for the thing drawn in that colour in the figures.</p>') if colour else t

def quizzes(t):
    """::: quiz blocks: a question, then a list. "answer -> why not" is wrong, "answer => why" is right. Each answer opens to show its reason."""
    count = 0
    def one(m):
        nonlocal count; count += 1
        ask, answers = re.search(r"<p>(.*?)</p>", m[1], re.S)[1], re.findall(r"<li>(?:<p>)?(.*?)(?:</p>)?</li>", m[1], re.S)
        out = f'<div class="quiz" role="group" aria-labelledby="ask{count}"><p id="ask{count}">{count}. {ask}</p>'
        for a in answers:
            say, good, why = re.match(r"(.*?)\s(-|=)&gt;\s(.*)", a, re.S).groups()
            out += f'<details name="q{count}"{" data-ok" if good == "=" else ""}><summary>{say}</summary><p><strong>{"Yes." if good == "=" else "Not quite."}</strong> {why}</p></details>'
        assert out.count("data-ok") == 1 and len(answers) > 2, m[1][:200]
        return out + "</div>"
    return re.sub(r'<div class="quiz">(.*?)</ul>\s*</div>', one, t, flags=re.S)

VOID = {"area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
NOT_IN = {"h1", "h2", "h3", "h4", "h5", "h6", "a", "summary", "button", "math", "script", "style", "svg", "code", "pre"}

def texts(page):
    """The stretches of running text in a piece of a page where a word may become a button, as (start, end, folded). Left out:
    headings, links, summaries, maths, quizzes and figures. folded: the text sits in an answer that is closed at first."""
    open_, at = [], 0
    for tag in [*re.finditer(r"<(/?)([a-zA-Z][\w-]*)([^>]*?)(/?)>", page), None]:
        end = tag.start() if tag else len(page)
        if end > at and not any(out for _, out in open_): yield at, end, any(n == "details" for n, _ in open_)
        if not tag: return
        at = tag.end()
        close, name, attrs, empty = tag.groups()
        if close:
            while open_ and open_.pop()[0] != name: pass
        elif not empty and name not in VOID:
            open_.append((name, name in NOT_IN or bool(re.search(r'class="(?:quiz|fig)\b', attrs))))

def phrases(word, find):
    """What to look for in a lesson: the find: list, or else the word itself and what it has in brackets."""
    if find: return [] if find == ["-"] else find
    return [x for x in [re.sub(r"\s*\(.*?\)", "", word), *re.findall(r"\((.*?)\)", word)] if len(x) > 1]

def pattern(phrase):
    """The phrase as whole words, plural included. Capitals matter only for signs such as eV."""
    body = r"\s+".join(re.escape(x).replace("'", "['’]") for x in phrase.split())
    return re.compile(rf"(?<![\w-]){body}(?:s|es)?(?![\w-])", 0 if re.search(r"\B[A-Z]", phrase) else re.I)

def mark(body, slug):
    """Make the first use of each of a lesson's words a button that opens its meaning: the first that is visible at once, or
    else the first in a folded answer. Longer phrases go first, so that "band gap" is not taken by "band". Gives back the text,
    the boxes to put at the end of the page, and the words that were not found."""
    spots, rows = list(texts(body[:body.index('<h2 id="sources">')])), [r for r in ROWS if r[1] == slug]
    taken, lost = [], []
    for i, (word, _, meaning, find) in sorted(enumerate(rows), key=lambda r: -max(map(len, phrases(r[1][0], r[1][3])), default=0)):
        wanted = [pattern(x) for x in phrases(word, find)]
        if not wanted: continue
        hits = [(folded, a + h.start(), a + h.end()) for a, b, folded in spots for w in wanted for h in w.finditer(body[a:b])]
        hits = [h for h in hits if not any(h[1] < z and h[2] > a for a, z, _ in taken)]
        if not hits: lost.append(word); continue
        _, a, z = min(hits)
        taken.append((a, z, i))
    boxes = "".join(f'<div popover class="meaning" id="word-{i}"><b>{rows[i][0]}</b> <span>{short(rows[i][2])}</span> <a href="../../words.html">All words</a></div>\n' for _, _, i in sorted(taken))
    for a, z, i in sorted(taken, reverse=True):
        before, after = re.search(r"[^\w\s>;&]*$", body[:a])[0], re.match(r"(?:’s)?[^\w\s<&]*", body[z:])[0]      # brackets and stops stay on the word's line
        button = f'<button type="button" class="word" popovertarget="word-{i}">{body[a:z]}</button>'
        if before or after: button = f'<span class="keep">{before}{button}{after}</span>'
        body = body[:a - len(before)] + button + body[z + len(after):]
    return body, boxes, lost

def lesson(slug):
    i, folder, f, root = ORDER.index(slug), ROOT / "lessons" / slug, FACTS[slug], "../../"
    link = lambda j, before: f'<a href="../{ORDER[j]}/index.html">{before}{title(ORDER[j])}</a>' if 0 <= j < len(ORDER) else "<span></span>"
    body = quizzes(paint(space(pandoc(read(folder / "lesson.md").replace("@BOOK", BOOK))), f["colour"]))
    assert body.count('<h2 id="sources">') == 1, slug
    body, boxes, lost = mark(body, slug)
    if lost: LOST.append(f"{slug}: {', '.join(lost)}")
    needs = " and ".join(f'<a href="../{n}/index.html">{title(n)}</a>' for n in f["needs"])
    box = (f'<aside class="goals" aria-label="About this lesson"><p>Afterwards you can:</p><ul>'
           + "".join(f"<li>{g}</li>" for g in f["goals"]) + "</ul></aside>")
    when = f'<p class="soft">About {f["time"]} minutes. {"Best after " + needs + "." if needs else "You can start here."}</p>'
    leads = " and ".join(f'<a href="../{s}/index.html">{title(s)}</a>' for s in ORDER if slug in FACTS[s]["needs"]).replace(" and ", ", ", max(0, sum(slug in FACTS[s]["needs"] for s in ORDER) - 2))
    leads = f'<p class="leads">This lesson helps with {leads}.</p>\n' if leads else ""
    data = {"@context": "https://schema.org", "@type": "LearningResource", "name": f["title"], "description": LINE[slug], "keywords": f["topic"], "inLanguage": "en", "isAccessibleForFree": True, "timeRequired": f"PT{f['time']}M",
            "license": "https://creativecommons.org/licenses/by/4.0/", "educationalLevel": "Upper secondary to undergraduate", "teaches": f["goals"], "author": {"@type": "Person", "name": AUTHOR}}
    a, b = body.index('<h2 id="the-physics">'), body.index('<h2 id="the-maths">')
    body = body[:a] + flow(body[a:b]) + body[b:]
    cut = body.index("</div>", body.index('class="lead"')) + 6
    at = body.index('<h2 id="see-it">'); end = body.index("<h2", at + 5); see = body[at:end].strip(); wrap = '<h2 id="see-it">See it</h2>\n<div class="two">'
    assert see.startswith(wrap) and see.endswith("</div>"), slug
    parts = f'<script src="{root}parts.js"></script>\n' if "Lab.parts" in read(folder / "figure.js") else ""      # shared drawing parts, only where used
    (folder / "index.html").write_text(glue(head(root, f"{f['title']}: {f['topic']}", f"{topic(slug)}: {LINE[slug]} A free lesson with pictures you can move.", f"lessons/{slug}/index.html", f'<script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>\n')
        + f'<body data-lesson="{slug}">\n{top(root, slug)}\n<main id="main">\n<div class="name"><h1>{f["title"]}</h1><p class="topic" {colours(PATH[slug])}>{sign(PATH[slug])}{topic(slug)}</p>{when}</div>\n<div class="open">{body[:cut]}\n<h2 id="see-it">See it</h2>\n{see[len(wrap):-6]}\n{box}</div>\n{body[end:]}\n{leads}'
        + f'<nav class="next" aria-label="Before and next">{link(i - 1, "Before: ")}{link(i + 1, "Next: ")}</nav>\n{boxes}</main>\n{foot(root)}\n<script src="{root}lab.js"></script>\n{parts}<script src="figure.js"></script>\n</body>\n</html>\n'), encoding="utf-8")
    return "".join(re.findall(r'<div class="quiz".*?</details></div>', body, re.S))

# What the other pages are called in a browser tab and in search results
SEARCH = {"words": "Physics words in plain language", "practice": "Physics quiz questions with answers", "problems": "Physics problems with worked solutions",
          "projects": "Physics experiments to do at home", "teach": "Physics lessons for teachers"}

def page(name, about, body, here, kind="", script=""):
    (ROOT / f"{here}.html" if here != "home" else ROOT / "index.html").write_text(glue(
        head("", SEARCH.get(here, name), about, "" if here == "home" else f"{here}.html") + f'<body>\n{top("", here).replace("Skip to the lesson", "Skip to the page")}\n<main id="main"{kind}>\n{body}\n</main>\n{foot("")}\n{script}</body>\n</html>\n'), encoding="utf-8")

def words():
    """words.md: one line for each word, "- word | lesson folder | meaning". The word's first use in that lesson becomes a button
    that shows the meaning. If the lesson says it another way, add "| find: absorb, takes in light": those phrases are looked for
    instead of the word. "| find: -" leaves the word on the Words page only."""
    rows = []
    for line in read(ROOT / "words.md").splitlines():
        if not line.startswith("- "): continue
        line, *find = re.split(r"\|\s*find:", line[2:])
        w, s, m = (x.strip() for x in line.split("|", 2))
        assert s in ORDER, (w, s)
        rows.append((w, s, m, [x.strip() for x in ",".join(find).split(",") if x.strip()]))
    return sorted(rows, key=lambda r: r[0].lower())

ROWS = words()
MEANING = dict(zip([r[2] for r in ROWS], re.findall(r"<li>(.*?)</li>", pandoc("\n".join("- " + r[2] for r in ROWS)), re.S)))      # one pandoc run for all of them
short = MEANING.get
LOST = []      # words whose lesson does not say them: the build fails on these

def said(slug):
    """Every word of a lesson up to its sources, once each, so the home page search looks inside lessons."""
    whole = read(ROOT / "lessons" / slug / "lesson.md").split("---", 2)[2]
    text = whole.split("\n## Sources")[0] + " ".join(re.findall(r"^- \*\*Do:\*\* .+$", whole, re.M))             # the home experiments sit after the sources
    text = re.sub(r"\$\$.*?\$\$|\$[^$\n]*\$|\]\([^)]*\)|\{[^}\n]*\}", " ", text, flags=re.S)
    return set(re.findall(r"[^\W\d_]{3,}", text.lower()))

def home(rows):
    words = {s: " ".join([title(s), topic(s), LINE[s], *FACTS[s]["goals"], *(r[0] for r in rows if r[1] == s), *sorted(said(s))]).lower() for s in ORDER}
    (ROOT / "find.js").write_text("// What the home page's search looks in, for each lesson. Made by build.py; fetched when the search box is first used.\nwindow.FIND = "
                                  + json.dumps(words, ensure_ascii=False) + ";\n", encoding="utf-8")
    cards = "".join(f'<a href="#{KEY[p]}" {colours(p)}>{sign(p)}<span><b>{p.replace("Follow the ", "<i>Follow the </i>", 1)}</b><small>{len(L)} lessons</small></span></a>\n' for p, _, L in PATHS if L)
    body = "".join(f'<section id="{KEY[p]}" {colours(p)}><div class="head">{sign(p)}<div><h2>{p}</h2>\n<p>{d}</p></div><p class="count">{len(L)} lessons</p></div>\n<ol class="path">\n' + "\n".join(
        f'<li data-lesson="{s}"><svg viewBox="0 0 240 150" aria-hidden="true">{PICTURES[s]}</svg><a href="lessons/{s}/index.html">{title(s)}</a><p class="topic">{topic(s)}</p><p>{line}</p></li>' for s, line in L) + "\n</ol></section>\n" for p, d, L in PATHS if L)
    courses = ('<div class="courses" role="group" aria-labelledby="courses" hidden><span id="courses">Short courses:</span>'
               + "".join(f'<button type="button" data-course="{" ".join(L)}" data-name="{name}" aria-pressed="false">{name} <small>{len(L)}<span class="hide"> lessons</span></small></button>' for name, _, L in COURSES)
               + '</div>')      # shown by site.js
    page(FULL, "Free short lessons on quantum physics, magnetism and light, with pictures you can move.", f'''<div class="hero"><div class="welcome"><h1>{SITE}</h1><p class="sub">An open source lesson</p>
<p class="lead">Short lessons on quantum physics, magnetism and light, with pictures you can move. Each one starts with what you see, then the physics, then the maths.</p>
<p><a class="go" href="lessons/{ORDER[0]}/index.html">Start with the first lesson</a></p></div><div id="hero"></div></div>
<p class="search"><label for="find">Find a lesson</label> <input id="find" type="search" autocomplete="off" spellcheck="false" placeholder="laser, spin, rainbow" data-words="find.js"> <span id="found" role="status"></span> <button type="button" id="every" hidden>All lessons</button></p>
{courses}
<div class="all"><nav class="cards" aria-label="Paths">
{cards}</nav>
<div>
{body}</div></div>
<p class="soft">Start anywhere. Each path goes from left to right. Stop before the maths and you still have the idea. A tick means you got every question in that lesson right. Your ticks, and the last lesson you opened, are kept only in your browser.</p>''', "home", ' class="home"', '<script src="lab.js"></script>\n<script src="hero.js"></script>\n')

def signs():
    """The table of signs at the foot of the Words page, from the table in signs.md: sign, how to say it, meaning, lesson folder.
    "\\|" in a cell is a plain bar, "^( )" a raised part; a lone x, n or ℓ is slanted."""
    lines = [x.strip() for x in read(ROOT / "signs.md").splitlines() if x.startswith("|")][2:]      # without the head of the table
    rows = [[c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", x[1:-1])] for x in lines]
    said_ = re.findall(r"<li>(.*?)</li>", pandoc("\n".join("- " + c for _, say, meaning, _ in rows for c in (say, meaning))), re.S)      # one pandoc run: its quotes and dashes
    slant = lambda t: re.sub(r"(?<![^\W\d_])([xnℓ])(?![^\W\d_])", r"<i>\1</i>", t)
    out = ""
    for n, (sign, say, meaning, s) in enumerate(rows):
        assert s in ORDER, (sign, s)
        shown = slant(re.sub(r"\^\((.*?)\)", r"<sup>\1</sup>", html.escape(sign, quote=False)))
        mean = re.sub(r"([πφ])", r'<span class="math-font">\1</span>', slant(said_[2 * n + 1]))
        out += (f'<tr data-find="{html.escape(" ".join([sign, say, meaning]).lower(), quote=True)}"><th scope="row" class="sym">{shown}</th>'
                f'<td>{said_[2 * n]}</td><td>{mean} <a href="lessons/{s}/index.html">{title(s)}</a></td></tr>\n')
    return ('<section id="signs-part">\n<h2 id="signs">Signs, and how to say them</h2>\n<table class="signs"><thead><tr><th scope="col">Sign</th><th scope="col">Say</th>'
            f'<th scope="col">Meaning</th></tr></thead><tbody>\n{out}</tbody></table>\n</section>')

def flow(part):
    """Wraps each run of two or more paragraphs or lists that stand by themselves (not beside a figure, not in any box)
    in <div class="flow">, which site.css sets in two columns."""
    out, run, depth, start, done = [], [], 0, 0, 0
    def close():
        nonlocal done
        if len(run) > 1: out.append(part[done:run[0][0]] + '<div class="flow">\n' + part[run[0][0]:run[-1][1]] + "\n</div>"); done = run[-1][1]
        run.clear()
    for m in re.finditer(r"<(/?)(div|p|ul|ol|table|details|figure|aside|section|h[2-6])\b[^>]*>", part):
        end, tag = m[1], m[2]
        if not end:
            if depth == 0:
                start = m.start()
                if tag not in ("p", "ul", "ol"): close()
            depth += 1
        else:
            depth -= 1
            if depth == 0 and tag in ("p", "ul", "ol"):
                if run and part[run[-1][1]:start].strip(): close()
                run.append((start, m.end()))
    close()
    return "".join(out) + part[done:]

def drawn(body):
    """The page of home projects, with the picture of each under its title (project_pictures.py)."""
    body, n = re.subn(r"<h2[^>]*>(\d)\.\s.*?</h2>", lambda m: m[0] + "\n" + picture(int(m[1]) - 1), body, flags=re.S)
    assert n == len(PROJECT_PICTURES), ("projects.md and project_pictures.py differ in number", n)
    return body

def others(rows, quiz):
    letter, out = "", '<h1>Words</h1>\n<p class="lead">The words these lessons use, in plain language. Each one links to the lesson that shows it.</p>\n<p>For a sign such as ψ or Δ, see <a href="#signs">Signs, and how to say them</a>.</p>\n<p class="search"><label for="find">Find a word</label> <input id="find" type="search" autocomplete="off" spellcheck="false"> <span id="found" role="status"></span></p>\n<dl class="words">'
    for w, s, m, _ in rows:
        out += f'<div data-find="{html.escape((w + " " + m).lower(), quote=True)}"><dt>{w}</dt><dd>{short(m)} <a href="lessons/{s}/index.html">{title(s)}</a></dd></div>\n'
    page("Words", "A plain-language list of words in quantum physics, magnetism and optics.", out + "</dl>\n" + signs(), "words")
    blocks = "".join(f'<section data-lesson="{s}"><h2><a href="lessons/{s}/index.html">{title(s)}</a></h2>{quiz[s]}</section>\n' for s in ORDER)
    n = 0
    def fresh(m):
        nonlocal n; n += 1; return m[0].replace(re.search(r"ask\d+", m[0])[0], f"ask{n}").replace(re.search(r'name="q\d+"', m[0])[0], f'name="q{n}"')
    blocks = re.sub(r'<div class="quiz".*?</details></div>', fresh, blocks, flags=re.S); blocks = re.sub(r'(<p id="ask\d+">)\d+\. ', r"\1", blocks)
    page("Practice", "Mixed questions from all the lessons, with a reason for every answer.", f'''<h1>Practice</h1>
<p class="lead">Five questions from different lessons, in mixed order. Come back in a few days for five more. Remembering after a gap is what makes it last. For more work with a pencil, see <a href="problems.html">Problems</a>.</p>
<div id="deal" class="row" hidden><button type="button" data-from="all">Five from all lessons</button><button type="button" data-from="done">Five from lessons I finished</button><button type="button" data-from="list">Show every question</button><span id="score" role="status"></span></div>
<div id="hand"></div>
<div id="stock">{blocks}</div>''', "practice")
    book = lambda s: (re.search(r"\[(section [\d.]+)\]\((https://openstax\.org/books/university-physics-volume-(\d)[^)]*)\)", read(ROOT / "lessons" / s / "lesson.md")) or [""] * 4)
    table = "".join(f'<h3 {colours(p)}>{sign(p)}{p}</h3>\n<div class="wide" tabindex="0" role="group" aria-label="Table: {p}"><table><thead><tr><th scope="col">Lesson</th><th scope="col">Minutes</th><th scope="col">Best after</th><th scope="col">Afterwards students can</th><th scope="col">OpenStax book</th></tr></thead><tbody>'
        + "".join(f'<tr><th scope="row"><a href="lessons/{s}/index.html">{title(s)}</a></th><td>{FACTS[s]["time"]}</td><td>{", ".join(title(x) for x in FACTS[s]["needs"]) or "Nothing"}</td><td>{" ".join(FACTS[s]["goals"])}</td><td>' + (f'<a href="{book(s)[2]}">Volume {book(s)[3]}, {book(s)[1]}</a>' if book(s)[1] else "") + "</td></tr>" for s, _ in L)
        + "</tbody></table></div>\n" for p, _, L in PATHS if L)
    small = lambda s: "".join(f'<li>{x[0].upper() + x[1:]} <a href="lessons/{s}/index.html">{title(s)}</a></li>\n' for x in re.findall(r"^- \*\*Do:\*\* (.+)$", read(ROOT / "lessons" / s / "lesson.md"), re.M))
    tries = "".join(f'<h3 {colours(p)}>{sign(p)}{p}</h3>\n<ul class="tries">{"".join(small(s) for s, _ in L)}</ul>\n' for p, _, L in PATHS)
    courses = "\n\n".join(f"**{name} ({len(L)} lessons).** {note}\n" + ", ".join(f"[{title(s)}](lessons/{s}/index.html)" for s in L) + "." for name, note, L in COURSES)
    for f, about in [("problems", "Ten longer problems in quantum physics, magnetism and light, solved step by step."), ("projects", "Projects and small experiments in physics with things from home."), ("teach", "How to use these lessons in class, with times, goals and matching textbook sections."), ("about", "How these lessons were made, the research behind them, and what has not been tested.")]:
        text = read(ROOT / f"{f}.md"); body = space(pandoc(text.replace("@COUNT", str(len(ORDER))).replace("@EXPERIMENTS", tries).replace("@COURSES", courses).replace("@TABLE", "<!--TABLE-->"))).replace("<!--TABLE-->", table)
        page(dict(PAGES)[f], about, drawn(body) if f == "projects" else body, f)

def missing():
    """404.html, which GitHub shows for an address with no page. It can appear at any depth, so its links are full ones."""
    text = head(URL, "Page not found", "This page does not exist.", "404.html") + f'<body>\n{top(URL, "")}\n<main id="main">\n<h1>Page not found</h1>\n<p><a href="{URL}">Go to the home page</a> and pick a lesson.</p>\n</main>\n{foot(URL)}\n</body>\n</html>\n'
    (ROOT / "404.html").write_text(glue(text.replace("Skip to the lesson", "Skip to the page")), encoding="utf-8")

def site_pages():
    """Every built page. The google*.html file only proves to Google who owns the site."""
    return [f for f in sorted(ROOT.glob("*.html")) if not f.name.startswith(("google", "404"))] + sorted(ROOT.glob("lessons/*/index.html"))

def sitemap():
    """The list of pages that search engines read."""
    pages = [f.relative_to(ROOT).as_posix() for f in site_pages()]
    urls = "".join(f"<url><loc>{URL}{'' if p == 'index.html' else p}</loc></url>\n" for p in pages)
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')

def preview(out):
    """All pages in one file, for reading inside the Claude app. Not part of the site."""
    def inline(f):
        t = read(f)
        t = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>{read((f.parent / m[1]).resolve())}</style>", t)
        t = re.sub(r'<script src="([^"]+)"></script>', lambda m: f"<script>{read((f.parent / m[1]).resolve())}</script>", t)
        t = re.sub(r'<input id="find"[^>]*data-words="([^"]+)"[^>]*>', lambda m: f"{m[0]}<script>{read(f.parent / m[1])}</script>", t)      # no files to fetch in here
        return re.sub(r'href="(?!http|#|data:)([^"]+)"', lambda m: f'href="#" data-go="{(f.parent / m[1]).resolve().relative_to(ROOT).as_posix()}"', t)
    pages = {f.relative_to(ROOT).as_posix(): inline(f) for f in site_pages()}
    data = json.dumps(pages).replace("</", "<\\/")
    pathlib.Path(out).write_text(f'''<!DOCTYPE html><meta charset="utf-8"><title>{SITE}, one-file preview</title>
<style>html,body,iframe{{margin:0;width:100%;height:100%;border:0;display:block;overflow:hidden}}</style><iframe id="f" title="{SITE}"></iframe>
<script>const P={data},f=document.getElementById("f");let theme;
function go(p){{f.onload=()=>{{const d=f.contentDocument;if(theme)d.documentElement.dataset.theme=theme;
d.addEventListener("click",e=>{{const a=e.target.closest("[data-go]");if(a){{e.preventDefault();theme=d.documentElement.dataset.theme;go(a.dataset.go)}}}})}};f.srcdoc=P[p]}}go("index.html")</script>''', encoding="utf-8")

if __name__ == "__main__":
    with ThreadPoolExecutor(8) as pool: quiz = dict(zip(ORDER, pool.map(lesson, ORDER)))
    if LOST: sys.exit("words.md: not said in the lesson. Add '| find: the words it uses', or '| find: -' for none.\n" + "\n".join(sorted(LOST)))
    home(ROWS); others(ROWS, quiz); missing(); sitemap()
    if len(sys.argv) > 1: preview(sys.argv[1])
