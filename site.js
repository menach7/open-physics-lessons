/* Light/dark switch, search, and the ticks for finished lessons. All of it stays in the reader's browser. */
(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage may be blocked */ }
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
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
    document.addEventListener("toggle", (e) => {
      const d = e.target; if (!d.open || !d.matches(".quiz details")) return;
      const quiz = d.parentNode; quiz.dataset.tries = +(quiz.dataset.tries || 0) + 1; if ("ok" in d.dataset) right.add(quiz);
      const score = one("#score"); if (score && one("#hand").children.length) { const hand = all("#hand .quiz"), n = hand.filter((q) => right.has(q)).length; score.textContent = n + " of " + hand.length + " found" + (n === hand.length ? ", " + hand.filter((q) => q.dataset.tries === "1").length + " at the first try" : ""); }
      if (slug && right.size === all(".quiz").length) { done[slug] = 1; try { localStorage.setItem("done", JSON.stringify(done)); } catch (e) { /* not saved */ } }
    }, true);

    const find = one("#find"), items = all("[data-find]");
    if (find) find.addEventListener("input", () => {
      const want = find.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
      items.forEach((x) => { x.hidden = !want.every((w) => x.dataset.find.includes(w)); n += !x.hidden; });
      all("main section").forEach((x) => { x.hidden = !x.querySelector("[data-find]:not([hidden])"); });
      one("#found").textContent = !want.length ? "" : n ? n + " found" : "Nothing found. Try a shorter word.";
    });

    // Practice: five questions, no two from one lesson. Without this script the page simply lists them all.
    const deal = one("#deal"), stock = one("#stock"), hand = one("#hand");
    if (deal) {
      const homes = new Map(all(".quiz", stock).map((q) => [q, q.parentNode])), mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
      const give = (from) => {
        homes.forEach((h, q) => { h.append(q); delete q.dataset.tries; all("details", q).forEach((d) => { d.open = false; }); }); right.clear(); hand.textContent = ""; one("#score").textContent = "";
        stock.hidden = from !== "list"; if (from === "list") return;
        const from_ = mix(all("section", stock)).filter((s) => from === "all" || done[s.dataset.lesson]).slice(0, 5);
        from_.forEach((s) => { const q = mix(all(".quiz", s))[0], w = document.createElement("section"), a = s.querySelector("a").cloneNode(true), p = document.createElement("p"); p.className = "soft"; p.append("From ", a); w.append(q, p); hand.append(w); });
        if (!from_.length) hand.textContent = "No finished lessons yet. A lesson is finished when you have found the right answer to all its questions.";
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
    const wide = () => all("math").forEach((m) => {
      if (m.getAttribute("display") !== "block") { m.classList.remove("long"); const p = m.parentElement; if (!p.clientWidth || m.getBoundingClientRect().width <= p.clientWidth + 1) { m.removeAttribute("tabindex"); return; } m.classList.add("long"); }
      if (m.scrollWidth > m.clientWidth + 1) m.setAttribute("tabindex", "0"); else m.removeAttribute("tabindex");
    });
    wide(); addEventListener("resize", wide); document.addEventListener("toggle", wide, true);     // formulas in a folded answer have no width until it opens

    // The menu closes with Escape or a click elsewhere.
    const menu = one(".menu");
    addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
    addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  });
})();
