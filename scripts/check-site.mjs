// Checks the built site. check.py stays for the physics.
//
//   node scripts/check-site.mjs              links, double words, a picture for every project, one start button to a figure
//   node scripts/check-site.mjs --browser    also opens every page: errors in the console, the menu in one row, no sideways
//                                            scroll on a phone, a name for every slider, typed values kept to the range,
//                                            something drawn in the banner at once
//
// Run python3 build.py first. The browser part needs Node 22 or later and a Chrome, Chromium or Edge (or Playwright's
// Chromium, if that package is there). Set CHROME to the program's path if it is somewhere else.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const slugs = fs.readdirSync(path.join(root, "lessons")).filter((s) => fs.existsSync(path.join(root, "lessons", s, "index.html"))).sort();
const pages = [...fs.readdirSync(root).filter((f) => f.endsWith(".html") && !f.startsWith("google") && f !== "404.html").sort(),      // 404.html has full addresses only
  ...slugs.map((s) => `lessons/${s}/index.html`)];
const problems = [];
const wrong = (where, what) => problems.push(`${where}: ${what}`);

/* ---- links: every address inside the site leads to a file, and every #name to a place in it ---- */
const source = new Map(pages.map((p) => [p, read(p)]));
const names = new Map();
function namesIn(file) {
  if (!names.has(file)) names.set(file, new Set([...(source.get(file) ?? read(file)).matchAll(/\s(?:id|name)="([^"]*)"/g)].map((m) => m[1])));
  return names.get(file);
}
for (const [page, text] of source) {
  const bare = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, (m) => m.slice(0, m.indexOf(">") + 1));
  for (const [, address] of bare.matchAll(/<[a-zA-Z][^>]*?\s(?:href|src)="([^"]*)"/g)) {
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(address)) continue;      // http, mailto, data: outside the site
    const [before, hash] = address.split("#");
    let file = before.split("?")[0];
    file = file ? path.posix.normalize(path.posix.join(path.posix.dirname(page), decodeURIComponent(file))) : page;
    if (file.endsWith("/") || file === ".") file = path.posix.join(file, "index.html");
    if (!fs.existsSync(path.join(root, file))) wrong(page, `link to ${address}: there is no ${file}`);
    else if (hash && file.endsWith(".html") && !namesIn(file).has(decodeURIComponent(hash))) wrong(page, `link to ${address}: ${file} has no "${hash}"`);
  }
}

/* ---- no word written twice in a row ---- */
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", "#39": "'" };
for (const [page, text] of source) {
  const prose = text.replace(/<(script|style|math|svg|code|pre|head)\b[\s\S]*?<\/\1>/g, "\u0001")
    .replace(/<\/?(em|strong|a|b|i|u|sub|sup|abbr|cite)\b[^>]*>/g, "")      // these run on in the sentence; any other tag ends it
    .replace(/<[^>]*>/g, "\u0001").replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, n) => entities[n]);
  for (const m of prose.matchAll(/(?<![\p{L}\p{N}’'\/.-])(\p{L}+)[ \t\r\n\u00a0]+\1(?![\p{L}\p{N}’'\/-])/giu)) {
    const [twice, word] = m;
    if (/^(million|billion|thousand|that|had)$/i.test(word) || (word === "out" && /^\s+of\b/.test(prose.slice(m.index + twice.length)))) continue;      // right as they stand: "a million million", "came out out of step"
    wrong(page, `"${twice.replace(/\s+/g, " ")}" in: …${prose.slice(Math.max(0, m.index - 40), m.index + 50).replace(/[\s\u0001]+/g, " ").trim()}…`);
  }
}

/* ---- every home project has its picture ---- */
const projects = read("projects.md").match(/^## \d+\. .+$/gm) ?? [];
const parts = read("projects.html").split(/<h2\b/).filter((part) => /^[^>]*>\s*\d+\.\s/.test(part));
if (parts.length !== projects.length) wrong("projects.html", `${projects.length} projects in projects.md, ${parts.length} on the page`);
for (const part of parts) if (!/<svg class="project"/.test(part)) wrong("projects.html", `no picture for "${part.replace(/^[^>]*>/, "").split("<")[0].replace(/\s+/g, " ")}"`);

/* ---- one start button to a figure: the kit gives one to every figure that has init, so such a figure adds none of its own ---- */
const starts = /^(start|restart|begin)\b|from the start/i;
for (const slug of slugs) {
  const code = read(`lessons/${slug}/figure.js`);
  if (!/\binit\s*[(:]/.test(code)) continue;
  for (const [, label] of code.matchAll(/label:\s*"([^"]*)"\s*,\s*press\b/g))
    if (starts.test(label)) wrong(`lessons/${slug}/figure.js`, `a button "${label}" beside the kit's own start button: use again: "…" instead`);
}

/* ---- in a browser ---- */
async function findBrowser() {
  const windows = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
  const places = [process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    ...windows.flatMap((d) => [path.join(d, "Google", "Chrome", "Application", "chrome.exe"), path.join(d, "Microsoft", "Edge", "Application", "msedge.exe")]),
    ...(process.env.PATH ?? "").split(path.delimiter).flatMap((d) => ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"].map((n) => path.join(d, n)))];
  const found = places.find((p) => p && fs.existsSync(p));
  if (found) return found;
  try { const p = (await import("playwright")).chromium.executablePath(); if (fs.existsSync(p)) return p; } catch {}
  return null;
}

async function inBrowser(program) {
  const kinds = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".png": "image/png", ".svg": "image/svg+xml" };
  const server = http.createServer((request, answer) => {
    const file = path.join(root, path.normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)));
    fs.readFile(file, (error, data) => {
      if (error) { answer.writeHead(404); answer.end(); return; }
      const kind = kinds[path.extname(file)];
      answer.writeHead(200, { "content-type": kind ? kind + (/text|json|xml/.test(kind) ? "; charset=utf-8" : "") : "application/octet-stream" }); answer.end(data);
    });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = `http://127.0.0.1:${server.address().port}`, profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const chrome = spawn(program, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: "ignore" });
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  try {
    let port = 0;
    for (let i = 0; i < 100 && !port; i++) { await sleep(150); try { port = +fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
    if (!port) throw new Error(`${program} did not start`);
    const queue = [...pages];
    await Promise.all([1, 2, 3, 4].map(async () => {
      const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
      const socket = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
      let id = 0, loaded = () => {}, errors = [];
      const waiting = new Map();
      socket.onmessage = (message) => {
        const d = JSON.parse(message.data);
        if (d.id) { waiting.get(d.id)?.(d); waiting.delete(d.id); }
        else if (d.method === "Page.loadEventFired") loaded();
        else if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
        else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push(d.params.args.map((a) => a.value ?? a.description).join(" "));
        else if (d.method === "Log.entryAdded" && d.params.entry.level === "error") errors.push(`${d.params.entry.text} ${d.params.entry.url ?? ""}`);
      };
      const send = (method, params = {}) => new Promise((done) => { waiting.set(++id, done); socket.send(JSON.stringify({ id, method, params })); });
      const run = async (code) => {
        const r = await send("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true });
        if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text);
        return r.result.result.value;
      };
      const width = async (w) => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 700 }); await run(`dispatchEvent(new Event("resize")); new Promise((r) => setTimeout(r, 60))`); };
      await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");
      for (let page; (page = queue.shift()); ) {
        errors = [];
        await width(1280);
        const done = new Promise((r) => { loaded = r; });
        await send("Page.navigate", { url: `${base}/${page}` }); await done;
        if (page === "index.html") {
          const drawn = await run(`(() => { const c = document.querySelector("#hero canvas"); if (!c || !c.width) return 0; const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n; })()`);
          if (!(drawn > 500)) wrong(page, "nothing is drawn in the banner when the page has loaded");
        }
        await sleep(150);
        for (const w of [1024, 900]) {
          await width(w);
          const rows = await run(`(() => { const at = [...document.querySelectorAll(".bar a, .bar summary, .bar button")].filter((e) => e.offsetParent && !e.closest(".paths")).map((e) => { const r = e.getBoundingClientRect(); return r.y + r.height / 2; }); return at.length ? Math.round(Math.max(...at) - Math.min(...at)) : -1; })()`);
          if (rows > 8 || rows < 0) wrong(page, `the menu is not in one row at ${w} px`);
          const across = await run(`document.documentElement.scrollWidth`);
          if (across > w) wrong(page, `the page is ${across} px wide in a window of ${w} px`);
        }
        await width(390);
        const wide = await run(`document.documentElement.scrollWidth`);
        if (wide > 390) wrong(page, `the page is ${wide} px wide on a screen of 390 px`);
        await width(1280);
        const found = await run(`(async () => {
          const out = [], pause = () => new Promise((r) => setTimeout(r, 30));
          document.querySelectorAll("main details").forEach((d) => { d.open = true; });
          for (const [n, figure] of [...document.querySelectorAll("main .fig")].entries()) {
            const here = "figure " + (n + 1);
            const starting = [...figure.querySelectorAll("button")].map((b) => b.textContent.trim()).filter((t) => ${starts}.test(t));
            if (starting.length > 1) out.push(here + " has two start buttons: " + starting.join(", "));
            for (const slider of figure.querySelectorAll('input[type="range"]')) {
              const by = slider.getAttribute("aria-labelledby"), name = slider.getAttribute("aria-label") || (by && document.getElementById(by)?.textContent) || slider.labels?.[0]?.textContent;
              if (!name?.trim()) { out.push(here + " has a slider without a name"); continue; }
              const field = slider.parentElement.querySelector("input.num");
              if (!field || slider.parentElement.hidden) continue;
              for (const typed of ["999999999", "-999999999"]) {
                field.focus(); field.value = typed; field.dispatchEvent(new Event("input", { bubbles: true })); field.blur(); field.dispatchEvent(new FocusEvent("blur")); await pause();      // a tab that is not in front gets no blur of its own
                const v = +slider.value, step = +slider.step || 0;
                if (field.value === typed || (Math.abs(v - +slider.min) > step + 1e-9 && Math.abs(v - +slider.max) > step + 1e-9))
                  out.push(here + ", " + name.trim() + ": typing " + typed + " gave " + field.value + " (slider " + v + ", range " + slider.min + " to " + slider.max + ")");
              }
            }
          }
          return out;
        })()`);
        for (const what of found) wrong(page, what);
        for (const error of new Set(errors)) wrong(page, `error in the console: ${String(error).slice(0, 160)}`);
      }
      socket.close();
    }));
  } finally {
    chrome.kill(); server.close(); await sleep(400);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  }
}

const browser = process.argv.includes("--browser");
let skipped = "";
if (browser) {
  const program = await findBrowser();
  if (typeof WebSocket === "undefined") skipped = `this Node (${process.version}) is older than 22`;
  else if (!program) skipped = "no Chrome, Chromium, Edge or Playwright was found (set CHROME to the program's path)";
  else await inBrowser(program);
}
for (const p of problems) console.log(p);
if (skipped) console.log(`The checks in a browser were NOT run: ${skipped}.`);
console.log(`${pages.length} pages, ${problems.length} problem${problems.length === 1 ? "" : "s"}${browser && !skipped ? ", in a browser too" : ""}.`);
process.exit(problems.length ? 1 : skipped ? 2 : 0);
