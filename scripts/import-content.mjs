// One-time migration tool: turns saved copies of the previous site's HTML into
// content/pages/*.json. After the redesign is live, the JSON is the source of truth.
//
//   node scripts/import-content.mjs <folder-of-saved-html>
//
// File names encode the route: "services__ai-strategy.html" -> /services/ai-strategy/
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { load } from "cheerio";

const SITE = "https://www.velozityglobal.com";
const src = process.argv[2];
const out = "content/pages";
if (!src) throw new Error("Pass the folder of saved HTML pages.");

// Old palette -> new palette, for colours written into style="" attributes and SVGs.
const COLOURS = {
  "#ed1c24": "#1746ea", "#c5151c": "#1239c0", "#fcebed": "#eef2ff", "#faf9f5": "#f6f7fb", "#f1eee9": "#f6f7fb",
  "#1c1c1c": "#23272e", "#171717": "#1b1f2a", "#e7e3db": "#e6eaf2", "#787772": "#6b7280", "#686660": "#6b7280",
  "#e9e7df": "#e6eaf2", "#f3f1ea": "#f6f7fb", "#1a1916": "#1b1f2a", "#fffdf9": "#ffffff", "#f4f2ec": "#f6f7fb",
  "#e8e5df": "#e6eaf2", "#f5f3ee": "#f6f7fb", "#e8e6e0": "#e6eaf2", "#9c9f97": "#6b7280", "#878984": "#6b7280", "#b3b8ab": "#a9b4d0", "#c8ccc2": "#c3cbe0",
  "#0eca7b": "#1746ea", "#09965c": "#1239c0", "#e0f8ee": "#e5edff", "#d0f5e5": "#dbe6ff", "#b0e8c8": "#bccbfa", "#f2f5f0": "#f6f7fb", "#2a2a28": "#ffffff", "#8a756a": "#6b7280", "#c45a5a": "#8a91a3", "#f5f0ee": "#f6f7fb", "#e0d8d4": "#e6eaf2", "#a0887a": "#6b7280", "#edf8f0": "#e5edff", "#c2e8cc": "#bccbfa", "#f8faf8": "#f7f8ff", "#e4ece4": "#e6eaf2",
};
const recolour = (s) => s
  .replace(/#[0-9a-f]{6}\b/gi, (c) => COLOURS[c.toLowerCase()] ?? c)
  .replace(/237,\s*28,\s*36|14,\s*202,\s*123/g, "23,70,234");

// Inline text colours that would be hard or impossible to read on the new backgrounds.
const legible = (style) => style
  .replace(/background:#ffffff;color:#fff\b/i, "background:#ffffff;color:#23272e").replace("border:1px solid #444", "border:1px solid #dfe4ef")
  .replace(/background:#111\b(.*)color:#555\b/, "background:#111$1color:#a9b4d0")
  .replace(/(^|;|\s)color:(#6b7280|#888|#999|#aaa|#8b8a7b|#8a91a3)\b/gi, "$1color:#5b6475").replace(/(^|;|\s)color:#d4a532\b/gi, "$1color:#8a6400")
  .replace(/color:#86c46e/gi, "color:#1746ea").replace(/color:#c3cbe0/gi, "color:#ffffff").replace(/background:#25d366/gi, "background:#15803d");

function absolutise(url, route) {
  if (!url || /^(data:|mailto:|tel:|#|javascript:|sms:)/i.test(url)) return url;
  const u = new URL(url, SITE + route);
  return u.origin === SITE ? u.pathname.replace(/\/index\.html$/, "/") + u.search + u.hash : u.href;
}

function importPage(file) {
  const $ = load(readFileSync(join(src, file), "utf8"));
  const route = file === "index.html" ? "/" : `/${file.replace(/\.html$/, "").replaceAll("__", "/")}/`;

  const tags = {};
  $("head meta").each((_, m) => {
    const key = $(m).attr("property") ?? $(m).attr("name");
    if (key) tags[key] = $(m).attr("content") ?? "";
  });
  const canonical = $('head link[rel="canonical"]').attr("href") ?? null;
  const title = $("head title").text();
  const jsonLd = $('script[type="application/ld+json"]').map((_, s) => JSON.parse($(s).text())).get();

  const template = $("body").hasClass("blog-page") ? "guide" : route === "/studio/" ? "studio" : "page";
  const main = $("main").first();
  main.find("script, style, .cta-orbit").remove();

  main.find("*").each((_, node) => {
    const el = $(node);
    for (const a of ["href", "src", "poster", "data-src", "action"]) {
      const v = el.attr(a);
      if (v) el.attr(a, absolutise(v, route));
    }
    const set = el.attr("srcset");
    if (set) el.attr("srcset", set.split(",").map((p) => { const [u, d] = p.trim().split(/\s+/); return [absolutise(u, route), d].filter(Boolean).join(" "); }).join(", "));
    el.removeAttr("fetchpriority");
    const click = el.attr("onclick");
    if (click) {
      // Inline analytics calls become data attributes handled by components/layout/Analytics.tsx.
      const [, event, cta] = click.match(/gtag\('event','(\w+)',\{cta:'(\w+)'/) ?? [];
      if (event) el.attr("data-track", event).attr("data-cta", cta);
      el.removeAttr("onclick");
    }
    for (const a of ["style", "fill", "stroke"]) { const v = el.attr(a); if (v) el.attr(a, a === "style" ? legible(recolour(v)) : recolour(v)); }
    if (node.name === "select" && !el.attr("aria-label") && !el.closest("label").length && !(el.attr("id") && main.find(`label[for="${el.attr("id")}"]`).length)) el.attr("aria-label", el.children().first().text().replace(/\W+$/, ""));
  });

  // Breadcrumbs sat above the hero as a sibling; the new hero contains them.
  const hero = main.children(".page-hero, .article-hero").first();
  if (hero.length) {
    const crumbs = main.children(".breadcrumbs").first().removeClass("wrap");
    hero.removeClass("wrap").wrapInner('<div class="wrap"></div>').children(".wrap").prepend(crumbs);
  }

  // The homepage is hand-built in components/home, so only its head data is kept.
  return { route, template, meta: { title, canonical, tags }, jsonLd, html: route === "/" ? "" : main.html().trim() };
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const files = readdirSync(src).filter((f) => f.endsWith(".html"));
for (const f of files) writeFileSync(join(out, f.replace(/\.html$/, ".json")), JSON.stringify(importPage(f), null, 1));
console.log(`Imported ${files.length} pages`);
