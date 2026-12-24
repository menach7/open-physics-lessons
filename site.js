/* Light/dark switch, the paths on the home page, search, and the ticks for finished lessons. All of it stays in the reader's browser. */
(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage may be blocked */ }
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.classList.add("js");      // with scripts, a narrow screen folds the bar's entries behind a Menu button; without, they all show
  addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("theme");
    const label = () => { b.textContent = root.dataset.theme === "dark" ? "Light page" : "Dark page"; };
    label();
    b.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* not saved */ }
      label();
    });

    const all = (q, from = document) => [...from.querySelectorAll(q)], one = (q) => document.querySelector(q);
    let done = {}; try { done = JSON.parse(localStorage.getItem("done")) || {}; } catch (e) { /* storage may be blocked */ }
    all(".path li").forEach((li) => { if (done[li.dataset.lesson]) { li.className = "done"; li.querySelector("a").insertAdjacentHTML("beforeend", '<span class="hide"> (finished)</span>'); } });

    // A lesson is finished when the right answer to each of its questions has been opened.
    const slug = document.body.dataset.lesson, right = new Set();

    // The last lesson opened is remembered, and the home page offers it beside the way to the first one. A first visitor sees nothing new.
    if (slug) try { localStorage.setItem("last", slug); } catch (e) { /* not saved */ }
    const start = one(".go");
    const goOn = () => {
      let last = null; try { last = localStorage.getItem("last"); } catch (e) { return; }
      const at = all(".path li").find((li) => li.dataset.lesson === last)?.querySelector("a");
      one(".goon")?.remove();
      if (!at || at.getAttribute("href") === start.getAttribute("href")) return;
      const a = document.createElement("a"); a.className = "goon"; a.href = at.getAttribute("href"); a.textContent = "Go on: " + at.firstChild.textContent; start.after(a);
    };
    if (start) { goOn(); addEventListener("pageshow", goOn); }      // also on coming back with the Back button
    document.addEventListener("toggle", (e) => {
      const d = e.target; if (!d.open || !d.matches(".quiz details")) return;
      const quiz = d.parentNode; quiz.dataset.tries = +(quiz.dataset.tries || 0) + 1; if ("ok" in d.dataset) right.add(quiz);
      const score = one("#score"); if (score && one("#hand").children.length) { const hand = all("#hand .quiz"), n = hand.filter((q) => right.has(q)).length; score.textContent = n + " of " + hand.length + " found" + (n === hand.length ? ", " + hand.filter((q) => q.dataset.tries === "1").length + " at the first try" : ""); }
      if (slug && right.size === all(".quiz").length) { done[slug] = 1; try { localStorage.setItem("done", JSON.stringify(done)); } catch (e) { /* not saved */ } }
    }, true);

    // The home page shows one path at a time, named in the address (index.html#ring). Without this script every path shows.
    const box = one(".all"), cards = all(".cards a"), paths = box ? all("section", box) : [];
    const find = one("#find"), items = all(box ? ".path li" : "[data-find]");
    let chosen = "", want = [], course = null;      // course: the lessons of the short course that is chosen
    const named = () => { const h = location.hash.slice(1); if (paths.some((s) => s.id === h)) chosen = h; else if (!h) chosen = paths[0].id; chosen ||= paths[0].id; };
    const count = (n, one_, many) => n + " " + (n === 1 ? one_ : many);
    const show = () => {
      const some = want.length || course;
      box.classList.toggle("one", !some);      // a search, or a short course, looks through every path
      paths.forEach((s, i) => {
        const card = cards[i], total = all(".path li", s).length, found = all(".path li:not([hidden])", s).length, ticked = all(".path li.done", s).length;
        s.hidden = !found; s.classList.toggle("on", s.id === chosen);
        card.classList.toggle("none", !found);
        if (!some && s.id === chosen) card.setAttribute("aria-current", "true"); else card.removeAttribute("aria-current");
        const small = card.querySelector("small");
        small.textContent = course ? count(found, "lesson", "lessons") : want.length ? count(found, "match", "matches") : ticked ? ticked + " of " + total + " ✓" : count(total, "lesson", "lessons");
        if (!some && ticked) small.insertAdjacentHTML("beforeend", '<span class="hide"> done</span>');      // the tick is read out as a word
      });
    };
    if (box) {
      cards.forEach((card) => card.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;      // a new tab, as for any link
        e.preventDefault();
        const id = card.getAttribute("href").slice(1), s = document.getElementById(id);
        if (location.hash !== "#" + id) try { history.pushState(null, "", "#" + id); } catch (x) { /* the one-file preview has no address */ }
        chosen = id; show();
        // Beside the list, the page stays put while the panel's top is on the screen. Under 900 px (site.css) the panel is below the list.
        const top = s.getBoundingClientRect().top, low = matchMedia("(max-width: 900px)").matches ? innerHeight / 2 : innerHeight;
        if (!s.hidden && (top < 0 || top > low)) s.scrollIntoView();
      }));
      ["popstate", "hashchange"].forEach((what) => addEventListener(what, () => { named(); show(); }));
      named(); show();
      if (location.hash === "#" + chosen && performance.getEntriesByType("navigation")[0]?.type === "navigate") document.getElementById(chosen).scrollIntoView();
    }

    // Search. The home page's words are in a file of their own (find.js), fetched when the box is first used.
    if (find) {
      let asked = false, failed = false;
      const load = () => {
        const file = find.dataset.words; if (!file || window.FIND || asked) return; asked = true;
        const s = document.createElement("script"); s.src = file;
        s.onload = s.onerror = () => { failed = !window.FIND; search(); };
        document.head.append(s);
      };
      // If the file cannot be had, the words on the page are searched instead.
      const words = (x) => x.dataset.find ?? window.FIND?.[x.dataset.lesson] ?? x.textContent.toLowerCase();
      const sift = () => {      // shows the lessons of the course, or else those that have every word
        let n = 0;
        items.forEach((x) => { x.hidden = course ? !course.has(x.dataset.lesson) : !want.every((w) => words(x).includes(w)); n += !x.hidden; });
        const table = one("#signs-part"); if (table) table.hidden = !table.querySelector("tbody tr:not([hidden])");      // no heading over nothing
        if (box) show();
        return n;
      };
      // The short courses on the home page: one press shows a course's lessons; the same press, or "All lessons", brings all back.
      const courses = one(".courses"), every = one("#every"), ways = courses ? all("button", courses) : [];
      const pick = (b) => {
        course = b ? new Set(b.dataset.course.split(" ")) : null;
        ways.forEach((x) => x.setAttribute("aria-pressed", x === b));
        if (every) every.hidden = !b;
      };
      if (courses) {
        courses.hidden = false;
        [...ways, every].forEach((b) => b.addEventListener("click", () => {
          const on = b !== every && b.getAttribute("aria-pressed") !== "true";
          find.value = ""; want = []; pick(on ? b : null);
          const n = sift(); one("#found").textContent = on ? n + " lessons: " + b.dataset.name : "";
          if (b === every) ways[0].focus();      // the button that was pressed has gone
        }));
      }
      const search = () => {
        const q = find.value.toLowerCase().split(/\s+/).filter(Boolean);
        if (q.length && find.dataset.words && !window.FIND && !failed) { load(); one("#found").textContent = "Searching…"; return; }
        want = q; pick(null); const n = sift();
        one("#found").textContent = !want.length ? "" : n ? n + " found" : "Nothing found. Try a shorter word.";
      };
      find.addEventListener("focus", load);
      find.addEventListener("input", search);
      if (find.value) search();
    }

    // Practice: five questions, no two from one lesson. Without this script the page simply lists them all.
    const deal = one("#deal"), stock = one("#stock"), hand = one("#hand");
    if (deal) {
      const homes = new Map(all(".quiz", stock).map((q) => [q, q.parentNode])), mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
      const give = (from) => {
        homes.forEach((h, q) => { h.append(q); delete q.dataset.tries; all("details", q).forEach((d) => { d.open = false; }); }); right.clear(); hand.textContent = ""; one("#score").textContent = "";
        stock.hidden = from !== "list"; if (from === "list") return;
        const from_ = mix(all("section", stock)).filter((s) => from === "all" || done[s.dataset.lesson]).slice(0, 5);
        from_.forEach((s) => { const q = mix(all(".quiz", s))[0], w = document.createElement("section"), a = s.querySelector("a").cloneNode(true), p = document.createElement("p"); p.className = "soft"; p.append("From ", a); w.append(q, p); hand.append(w); });
        if (!from_.length) {
          const first = one(".paths a"), a = document.createElement("a"), p = document.createElement("p"); a.href = first.getAttribute("href"); a.textContent = first.textContent;
          p.append("No finished lessons yet. A lesson is finished when you have found the right answer to all its questions. The first one is ", a, "."); hand.append(p);
        }
      };
      deal.hidden = false; all("button", deal).forEach((b) => b.addEventListener("click", () => give(b.dataset.from))); give("all");
    }

    // A word with a dotted line opens its meaning, under it or, when there is no room, above it. Escape or a tap elsewhere closes it, and so does scrolling.
    all(".meaning").forEach((box) => {
      const word = one(`[popovertarget="${box.id}"]`);
      box.addEventListener("toggle", (e) => {
        word.setAttribute("aria-expanded", e.newState === "open");
        if (e.newState !== "open") { if (document.activeElement === document.body) word.focus({ preventScroll: true }); return; }
        const at = word.getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight;
        box.style.left = Math.max(12, Math.min(root.clientWidth - w - 12, at.left)) + "px";
        box.style.top = (at.bottom + h + 16 < innerHeight ? at.bottom + 8 : Math.max(8, at.top - h - 8)) + "px";
      });
    });
    addEventListener("scroll", () => all(".meaning").forEach((box) => { if (box.matches(":popover-open")) box.hidePopover(); }), { passive: true });

    // Long equations that slide sideways can be reached with the keyboard.
    // A formula inside a sentence cannot break, so one wider than its paragraph gets a line of its own that slides.
    // First it is cut before its later "=" signs, so that it takes several lines; what is held to it, such as its unit, stays with
    // the last piece. A piece that is still too wide slides, together with what is held to it.
    const block = (e) => { do e = e.parentElement; while (getComputedStyle(e).display === "inline"); return e; };
    const cut = (m) => {
      const row = m.querySelector("semantics > mrow") || m.querySelector("mrow"), parts = [[]]; if (!row || row.parentElement.closest("mrow")) return;
      let signs = 0; for (const kid of row.children) { if (kid.localName === "mo" && /^[=≈]$/.test(kid.textContent) && signs++) { parts.push([]); kid.setAttribute("form", "infix"); } parts.at(-1).push(kid); }
      if (parts.length < 2) return;
      const held = m.closest(".keep"), pieces = parts.map((kids) => { const piece = m.cloneNode(false), line = row.cloneNode(false); line.append(...kids); piece.append(line); return piece; }), last = pieces.pop();
      (held || m).before(...pieces.flatMap((piece) => [piece, " "])); m.replaceWith(last);
    };
    const fits = (e) => { const w = block(e).clientWidth; return !w || e.getBoundingClientRect().width <= w + 1; };
    const wide = () => {
      all('math[display="inline"]').forEach((m) => { const f = m.closest(".keep") || m; m.classList.remove("long"); f.classList.remove("long"); if (!fits(f)) cut(m); });
      all("math").forEach((m) => {
        let f = m;
        if (m.getAttribute("display") !== "block") { f = m.closest(".keep") || m; if (fits(f)) { f.removeAttribute("tabindex"); return; } f.classList.add("long"); }
        if (f.scrollWidth > f.clientWidth + 1) f.setAttribute("tabindex", "0"); else f.removeAttribute("tabindex");
      });
    };
    wide(); addEventListener("resize", wide); document.addEventListener("toggle", wide, true);     // formulas in a folded answer have no width until it opens

    // The menu closes with Escape or a click elsewhere. On a narrow screen Escape closes the list of entries behind "Menu" too.
    const menu = one(".menu"), burger = one(".burger"), bar = one(".bar");
    const unfold = (open) => { bar.classList.toggle("unfolded", open); burger.setAttribute("aria-expanded", open); if (!open) menu.open = false; };
    burger.addEventListener("click", () => unfold(!bar.classList.contains("unfolded")));
    addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (menu.open) { menu.open = false; menu.firstElementChild.focus(); } else if (bar.classList.contains("unfolded")) { unfold(false); burger.focus(); }
    });
    addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  });
})();
