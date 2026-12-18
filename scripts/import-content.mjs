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
  "#ed1c24": "#ed1c24", "#c5151c": "#c5151c", "#fcebed": "#fef2f3", "#faf9f5": "#f7f7f7", "#f1eee9": "#f7f7f7",
  "#1c1c1c": "#272727", "#171717": "#1f1f1f", "#e7e3db": "#eaeaea", "#787772": "#727272", "#686660": "#727272",
  "#e9e7df": "#eaeaea", "#f3f1ea": "#f7f7f7", "#1a1916": "#1f1f1f", "#fffdf9": "#ffffff", "#f4f2ec": "#f7f7f7",
  "#e8e5df": "#eaeaea", "#f5f3ee": "#f7f7f7", "#e8e6e0": "#eaeaea", "#9c9f97": "#727272", "#878984": "#727272", "#b3b8ab": "#b4b4b4", "#c8ccc2": "#cbcbcb",
  "#0eca7b": "#ed1c24", "#09965c": "#c5151c", "#e0f8ee": "#feecec", "#d0f5e5": "#fee4e5", "#b0e8c8": "#fbcbcd", "#f2f5f0": "#f7f7f7", "#2a2a28": "#ffffff", "#8a756a": "#727272", "#c45a5a": "#919191", "#f5f0ee": "#f7f7f7", "#e0d8d4": "#eaeaea", "#a0887a": "#727272", "#edf8f0": "#feecec", "#c2e8cc": "#fbcbcd", "#f8faf8": "#f8f8f8", "#e4ece4": "#eaeaea",
};
const recolour = (s) => s
  .replace(/#[0-9a-f]{6}\b/gi, (c) => COLOURS[c.toLowerCase()] ?? c)
  .replace(/237,\s*28,\s*36|14,\s*202,\s*123/g, "23,70,234");

// Inline text colours that would be hard or impossible to read on the new backgrounds.
const legible = (style) => style
  .replace(/background:#ffffff;color:#fff\b/i, "background:#ffffff;color:#272727").replace("border:1px solid #444", "border:1px solid #e4e4e4")
  .replace(/background:#111\b(.*)color:#555\b/, "background:#111$1color:#b4b4b4")
  .replace(/(^|;|\s)color:(#727272|#888|#999|#aaa|#8b8a7b|#919191)\b/gi, "$1color:#646464").replace(/(^|;|\s)color:#d4a532\b/gi, "$1color:#8a6400")
  .replace(/color:#86c46e/gi, "color:#ed1c24").replace(/color:#cbcbcb/gi, "color:#ffffff").replace(/background:#25d366/gi, "background:#15803d");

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
